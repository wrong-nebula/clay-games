(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const nu="186",Vm=0,zu=1,Gm=2,Dc=1,Wm=2,Zr=3,js=0,ti=1,fn=2,rs=0,oa=1,Zh=2,ku=3,Ou=4,Xm=5,sr=100,Ym=101,qm=102,Km=103,Zm=104,Jm=200,Qm=201,jm=202,$m=203,lp=204,hp=205,tg=206,eg=207,ng=208,ig=209,sg=210,og=211,rg=212,ag=213,cg=214,Jh=0,Qh=1,jh=2,da=3,$h=4,t0=5,e0=6,n0=7,up=0,lg=1,hg=2,as=0,fp=1,dp=2,pp=3,mp=4,gp=5,vp=6,xp=7,Mp=300,bo=301,vr=302,Il=303,Nl=304,_l=306,i0=1e3,is=1001,s0=1002,vn=1003,ug=1004,Ia=1005,Dn=1006,Ul=1007,ws=1008,yi=1009,bp=1010,yp=1011,pa=1012,iu=1013,Ui=1014,Vi=1015,In=1016,su=1017,ou=1018,ma=1020,_p=35902,Sp=35899,wp=1021,Tp=1022,Gi=1023,Ls=1026,po=1027,ru=1028,au=1029,yo=1030,cu=1031,lu=1033,Ic=33776,Nc=33777,Uc=33778,Fc=33779,o0=35840,r0=35841,a0=35842,c0=35843,l0=36196,h0=37492,u0=37496,f0=37488,d0=37489,Zc=37490,p0=37491,m0=37808,g0=37809,v0=37810,x0=37811,M0=37812,b0=37813,y0=37814,_0=37815,S0=37816,w0=37817,T0=37818,E0=37819,A0=37820,C0=37821,R0=36492,P0=36494,L0=36495,D0=36283,I0=36284,Jc=36285,N0=36286,fg=3200,Bu=0,dg=1,Ss="",ci="srgb",Qc="srgb-linear",jc="linear",Oe="srgb",Fl=7680,pg=519,mg=512,gg=513,vg=514,hu=515,xg=516,Mg=517,uu=518,bg=519,yg=35044,Ep=35048,wi="300 es",ss=2e3,$c=2001;function _g(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function tl(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Sg(){const i=tl("canvas");return i.style.display="block",i}const Hu={};function Vu(...i){const t="THREE."+i.shift();console.log(t,...i)}function Ap(i){const t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function fe(...i){i=Ap(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Pe(...i){i=Ap(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function fr(...i){const t=i.join(" ");t in Hu||(Hu[t]=!0,fe(...i))}function wg(i,t,e){return new Promise(function(n,s){function o(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}const Tg={[Jh]:Qh,[jh]:e0,[$h]:n0,[da]:t0,[Qh]:Jh,[e0]:jh,[n0]:$h,[t0]:da};class To{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,t);t.target=null}}}const Bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],zl=Math.PI/180,U0=180/Math.PI;function wr(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Bn[i&255]+Bn[i>>8&255]+Bn[i>>16&255]+Bn[i>>24&255]+"-"+Bn[t&255]+Bn[t>>8&255]+"-"+Bn[t>>16&15|64]+Bn[t>>24&255]+"-"+Bn[e&63|128]+Bn[e>>8&255]+"-"+Bn[e>>16&255]+Bn[e>>24&255]+Bn[n&255]+Bn[n>>8&255]+Bn[n>>16&255]+Bn[n>>24&255]).toLowerCase()}function Se(i,t,e){return Math.max(t,Math.min(e,i))}function Eg(i,t){return(i%t+t)%t}function kl(i,t,e){return(1-e)*i+e*t}function Pr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:case Uint8ClampedArray:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function ii(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}class bt{static{bt.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*n-r*s+t.x,this.y=o*s+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class qe{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,o,r,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=o[r+0],d=o[r+1],m=o[r+2],M=o[r+3];if(u!==M||c!==f||l!==d||h!==m){let g=c*f+l*d+h*m+u*M;g<0&&(f=-f,d=-d,m=-m,M=-M,g=-g);let p=1-a;if(g<.9995){const x=Math.acos(g),_=Math.sin(x);p=Math.sin(p*x)/_,a=Math.sin(a*x)/_,c=c*p+f*a,l=l*p+d*a,h=h*p+m*a,u=u*p+M*a}else{c=c*p+f*a,l=l*p+d*a,h=h*p+m*a,u=u*p+M*a;const x=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=x,l*=x,h*=x,u*=x}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,o,r){const a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=o[r],f=o[r+1],d=o[r+2],m=o[r+3];return t[e]=a*m+h*u+c*d-l*f,t[e+1]=c*m+h*f+l*u-a*d,t[e+2]=l*m+h*d+a*f-c*u,t[e+3]=h*m-a*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,o=t._z,r=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(o/2),f=c(n/2),d=c(s/2),m=c(o/2);switch(r){case"XYZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"YZX":this._x=f*h*u+l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u-f*d*m;break;case"XZY":this._x=f*h*u-l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u+f*d*m;break;default:fe("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],o=e[8],r=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(o-l)*d,this._z=(r-s)*d}else if(n>a&&n>u){const d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+r)/d,this._z=(o+l)/d}else if(a>u){const d=2*Math.sqrt(1+a-n-u);this._w=(o-l)/d,this._x=(s+r)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+u-n-a);this._w=(r-s)/d,this._x=(o+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Se(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,o=t._z,r=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+r*a+s*l-o*c,this._y=s*h+r*c+o*a-n*l,this._z=o*h+r*l+n*c-s*a,this._w=r*h-n*a-s*c-o*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,o=t._z,r=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,o=-o,r=-r,a=-a);let c=1-e;if(a<.9995){const l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+o*e,this._w=this._w*c+r*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+o*e,this._w=this._w*c+r*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{static{L.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Gu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Gu.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*s,this.y=o[1]*e+o[4]*n+o[7]*s,this.z=o[2]*e+o[5]*n+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=t.elements,r=1/(o[3]*e+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*s+o[12])*r,this.y=(o[1]*e+o[5]*n+o[9]*s+o[13])*r,this.z=(o[2]*e+o[6]*n+o[10]*s+o[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,o=t.x,r=t.y,a=t.z,c=t.w,l=2*(r*s-a*n),h=2*(a*e-o*s),u=2*(o*n-r*e);return this.x=e+c*l+r*u-a*h,this.y=n+c*h+a*l-o*u,this.z=s+c*u+o*h-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s,this.y=o[1]*e+o[5]*n+o[9]*s,this.z=o[2]*e+o[6]*n+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this.z=Se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this.z=Se(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,o=t.z,r=e.x,a=e.y,c=e.z;return this.x=s*c-o*a,this.y=o*r-n*c,this.z=n*a-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ol.copy(this).projectOnVector(t),this.sub(Ol)}reflect(t){return this.sub(Ol.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ol=new L,Gu=new qe;class pe{static{pe.prototype.isMatrix3=!0}constructor(t,e,n,s,o,r,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,c,l)}set(t,e,n,s,o,r,a,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=o,h[5]=c,h[6]=n,h[7]=r,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],M=s[0],g=s[3],p=s[6],x=s[1],_=s[4],v=s[7],y=s[2],S=s[5],E=s[8];return o[0]=r*M+a*x+c*y,o[3]=r*g+a*_+c*S,o[6]=r*p+a*v+c*E,o[1]=l*M+h*x+u*y,o[4]=l*g+h*_+u*S,o[7]=l*p+h*v+u*E,o[2]=f*M+d*x+m*y,o[5]=f*g+d*_+m*S,o[8]=f*p+d*v+m*E,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*r*h-e*a*l-n*o*h+n*a*c+s*o*l-s*r*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*r-a*l,f=a*c-h*o,d=l*o-r*c,m=e*u+n*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/m;return t[0]=u*M,t[1]=(s*l-h*n)*M,t[2]=(a*n-s*r)*M,t[3]=f*M,t[4]=(h*e-s*c)*M,t[5]=(s*o-a*e)*M,t[6]=d*M,t[7]=(n*c-l*e)*M,t[8]=(r*e-n*o)*M,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,o,r,a){const c=Math.cos(o),l=Math.sin(o);return this.set(n*c,n*l,-n*(c*r+l*a)+r+t,-s*l,s*c,-s*(-l*r+c*a)+a+e,0,0,1),this}scale(t,e){return fr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Bl.makeScale(t,e)),this}rotate(t){return fr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Bl.makeRotation(-t)),this}translate(t,e){return fr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Bl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Bl=new pe,Wu=new pe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xu=new pe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ag(){const i={enabled:!0,workingColorSpace:Qc,spaces:{},convert:function(s,o,r){return this.enabled===!1||o===r||!o||!r||(this.spaces[o].transfer===Oe&&(s.r=As(s.r),s.g=As(s.g),s.b=As(s.b)),this.spaces[o].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Oe&&(s.r=dr(s.r),s.g=dr(s.g),s.b=dr(s.b))),s},workingToColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},colorSpaceToWorking:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ss?jc:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,r){return s.copy(this.spaces[o].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,o){return fr("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,o)},toWorkingColorSpace:function(s,o){return fr("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,o)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Qc]:{primaries:t,whitePoint:n,transfer:jc,toXYZ:Wu,fromXYZ:Xu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ci},outputColorSpaceConfig:{drawingBufferColorSpace:ci}},[ci]:{primaries:t,whitePoint:n,transfer:Oe,toXYZ:Wu,fromXYZ:Xu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ci}}}),i}const Ce=Ag();function As(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function dr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Lo;class Cg{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Lo===void 0&&(Lo=tl("canvas")),Lo.width=t.width,Lo.height=t.height;const s=Lo.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Lo}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=tl("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=As(o[r]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(As(e[n]/255)*255):e[n]=As(e[n]);return{data:e,width:t.width,height:t.height}}else return fe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Rg=0;class fu{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Rg++}),this.uuid=wr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(Hl(s[r].image)):o.push(Hl(s[r]))}else o=Hl(s);n.url=o}return e||(t.images[this.uuid]=n),n}}function Hl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Cg.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(fe("Texture: Unable to serialize Texture."),{})}let Pg=0;const Vl=new L;class Nn extends To{constructor(t=Nn.DEFAULT_IMAGE,e=Nn.DEFAULT_MAPPING,n=is,s=is,o=Dn,r=ws,a=Gi,c=yi,l=Nn.DEFAULT_ANISOTROPY,h=Ss){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pg++}),this.uuid=wr(),this.name="",this.source=new fu(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new bt(0,0),this.repeat=new bt(1,1),this.center=new bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Vl).x}get height(){return this.source.getSize(Vl).y}get depth(){return this.source.getSize(Vl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){fe(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){fe(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Mp)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case i0:t.x=t.x-Math.floor(t.x);break;case is:t.x=t.x<0?0:1;break;case s0:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case i0:t.y=t.y-Math.floor(t.y);break;case is:t.y=t.y<0?0:1;break;case s0:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Nn.DEFAULT_IMAGE=null;Nn.DEFAULT_MAPPING=Mp;Nn.DEFAULT_ANISOTROPY=1;class en{static{en.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s+r[12]*o,this.y=r[1]*e+r[5]*n+r[9]*s+r[13]*o,this.z=r[2]*e+r[6]*n+r[10]*s+r[14]*o,this.w=r[3]*e+r[7]*n+r[11]*s+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,o;const c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],m=c[9],M=c[2],g=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-M)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+M)<.1&&Math.abs(m+g)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const _=(l+1)/2,v=(d+1)/2,y=(p+1)/2,S=(h+f)/4,E=(u+M)/4,b=(m+g)/4;return _>v&&_>y?_<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(_),s=S/n,o=E/n):v>y?v<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(v),n=S/s,o=b/s):y<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(y),n=E/o,s=b/o),this.set(n,s,o,e),this}let x=Math.sqrt((g-m)*(g-m)+(u-M)*(u-M)+(f-h)*(f-h));return Math.abs(x)<.001&&(x=1),this.x=(g-m)/x,this.y=(u-M)/x,this.z=(f-h)/x,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this.z=Se(this.z,t.z,e.z),this.w=Se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this.z=Se(this.z,t,e),this.w=Se(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Lg extends To{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Dn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new en(0,0,t,e),this.scissorTest=!1,this.viewport=new en(0,0,t,e),this.textures=[];const s={width:t,height:e,depth:n.depth},o=new Nn(s),r=n.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:Dn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new fu(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class _n extends Lg{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Cp extends Nn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=vn,this.minFilter=vn,this.wrapR=is,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Dg extends Nn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=vn,this.minFilter=vn,this.wrapR=is,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}class ge{static{ge.prototype.isMatrix4=!0}constructor(t,e,n,s,o,r,a,c,l,h,u,f,d,m,M,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,c,l,h,u,f,d,m,M,g)}set(t,e,n,s,o,r,a,c,l,h,u,f,d,m,M,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=o,p[5]=r,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=M,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ge().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,n=t.elements,s=1/Do.setFromMatrixColumn(t,0).length(),o=1/Do.setFromMatrixColumn(t,1).length(),r=1/Do.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,o=t.z,r=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(o),u=Math.sin(o);if(t.order==="XYZ"){const f=r*h,d=r*u,m=a*h,M=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+m*l,e[5]=f-M*l,e[9]=-a*c,e[2]=M-f*l,e[6]=m+d*l,e[10]=r*c}else if(t.order==="YXZ"){const f=c*h,d=c*u,m=l*h,M=l*u;e[0]=f+M*a,e[4]=m*a-d,e[8]=r*l,e[1]=r*u,e[5]=r*h,e[9]=-a,e[2]=d*a-m,e[6]=M+f*a,e[10]=r*c}else if(t.order==="ZXY"){const f=c*h,d=c*u,m=l*h,M=l*u;e[0]=f-M*a,e[4]=-r*u,e[8]=m+d*a,e[1]=d+m*a,e[5]=r*h,e[9]=M-f*a,e[2]=-r*l,e[6]=a,e[10]=r*c}else if(t.order==="ZYX"){const f=r*h,d=r*u,m=a*h,M=a*u;e[0]=c*h,e[4]=m*l-d,e[8]=f*l+M,e[1]=c*u,e[5]=M*l+f,e[9]=d*l-m,e[2]=-l,e[6]=a*c,e[10]=r*c}else if(t.order==="YZX"){const f=r*c,d=r*l,m=a*c,M=a*l;e[0]=c*h,e[4]=M-f*u,e[8]=m*u+d,e[1]=u,e[5]=r*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*u+m,e[10]=f-M*u}else if(t.order==="XZY"){const f=r*c,d=r*l,m=a*c,M=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+M,e[5]=r*h,e[9]=d*u-m,e[2]=m*u-d,e[6]=a*h,e[10]=M*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ig,t,Ng)}lookAt(t,e,n){const s=this.elements;return fi.subVectors(t,e),fi.lengthSq()===0&&(fi.z=1),fi.normalize(),Fs.crossVectors(n,fi),Fs.lengthSq()===0&&(Math.abs(n.z)===1?fi.x+=1e-4:fi.z+=1e-4,fi.normalize(),Fs.crossVectors(n,fi)),Fs.normalize(),Na.crossVectors(fi,Fs),s[0]=Fs.x,s[4]=Na.x,s[8]=fi.x,s[1]=Fs.y,s[5]=Na.y,s[9]=fi.y,s[2]=Fs.z,s[6]=Na.z,s[10]=fi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],M=n[6],g=n[10],p=n[14],x=n[3],_=n[7],v=n[11],y=n[15],S=s[0],E=s[4],b=s[8],T=s[12],C=s[1],P=s[5],z=s[9],N=s[13],I=s[2],O=s[6],B=s[10],V=s[14],rt=s[3],Q=s[7],j=s[11],lt=s[15];return o[0]=r*S+a*C+c*I+l*rt,o[4]=r*E+a*P+c*O+l*Q,o[8]=r*b+a*z+c*B+l*j,o[12]=r*T+a*N+c*V+l*lt,o[1]=h*S+u*C+f*I+d*rt,o[5]=h*E+u*P+f*O+d*Q,o[9]=h*b+u*z+f*B+d*j,o[13]=h*T+u*N+f*V+d*lt,o[2]=m*S+M*C+g*I+p*rt,o[6]=m*E+M*P+g*O+p*Q,o[10]=m*b+M*z+g*B+p*j,o[14]=m*T+M*N+g*V+p*lt,o[3]=x*S+_*C+v*I+y*rt,o[7]=x*E+_*P+v*O+y*Q,o[11]=x*b+_*z+v*B+y*j,o[15]=x*T+_*N+v*V+y*lt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],o=t[12],r=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],m=t[3],M=t[7],g=t[11],p=t[15],x=c*d-l*f,_=a*d-l*u,v=a*f-c*u,y=r*d-l*h,S=r*f-c*h,E=r*u-a*h;return e*(M*x-g*_+p*v)-n*(m*x-g*y+p*S)+s*(m*_-M*y+p*E)-o*(m*v-M*S+g*E)}determinantAffine(){const t=this.elements,e=t[0],n=t[4],s=t[8],o=t[1],r=t[5],a=t[9],c=t[2],l=t[6],h=t[10];return e*(r*h-a*l)-n*(o*h-a*c)+s*(o*l-r*c)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],m=t[12],M=t[13],g=t[14],p=t[15],x=e*a-n*r,_=e*c-s*r,v=e*l-o*r,y=n*c-s*a,S=n*l-o*a,E=s*l-o*c,b=h*M-u*m,T=h*g-f*m,C=h*p-d*m,P=u*g-f*M,z=u*p-d*M,N=f*p-d*g,I=x*N-_*z+v*P+y*C-S*T+E*b;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const O=1/I;return t[0]=(a*N-c*z+l*P)*O,t[1]=(s*z-n*N-o*P)*O,t[2]=(M*E-g*S+p*y)*O,t[3]=(f*S-u*E-d*y)*O,t[4]=(c*C-r*N-l*T)*O,t[5]=(e*N-s*C+o*T)*O,t[6]=(g*v-m*E-p*_)*O,t[7]=(h*E-f*v+d*_)*O,t[8]=(r*z-a*C+l*b)*O,t[9]=(n*C-e*z-o*b)*O,t[10]=(m*S-M*v+p*x)*O,t[11]=(u*v-h*S-d*x)*O,t[12]=(a*T-r*P-c*b)*O,t[13]=(e*P-n*T+s*b)*O,t[14]=(M*_-m*y-g*x)*O,t[15]=(h*y-u*_+f*x)*O,this}scale(t){const e=this.elements,n=t.x,s=t.y,o=t.z;return e[0]*=n,e[4]*=s,e[8]*=o,e[1]*=n,e[5]*=s,e[9]*=o,e[2]*=n,e[6]*=s,e[10]*=o,e[3]*=n,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),o=1-n,r=t.x,a=t.y,c=t.z,l=o*r,h=o*a;return this.set(l*r+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*r,0,l*c-s*a,h*c+s*r,o*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,o,r){return this.set(1,n,o,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,o=e._x,r=e._y,a=e._z,c=e._w,l=o+o,h=r+r,u=a+a,f=o*l,d=o*h,m=o*u,M=r*h,g=r*u,p=a*u,x=c*l,_=c*h,v=c*u,y=n.x,S=n.y,E=n.z;return s[0]=(1-(M+p))*y,s[1]=(d+v)*y,s[2]=(m-_)*y,s[3]=0,s[4]=(d-v)*S,s[5]=(1-(f+p))*S,s[6]=(g+x)*S,s[7]=0,s[8]=(m+_)*E,s[9]=(g-x)*E,s[10]=(1-(f+M))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const o=this.determinantAffine();if(o===0)return n.set(1,1,1),e.identity(),this;let r=Do.set(s[0],s[1],s[2]).length();const a=Do.set(s[4],s[5],s[6]).length(),c=Do.set(s[8],s[9],s[10]).length();o<0&&(r=-r),zi.copy(this);const l=1/r,h=1/a,u=1/c;return zi.elements[0]*=l,zi.elements[1]*=l,zi.elements[2]*=l,zi.elements[4]*=h,zi.elements[5]*=h,zi.elements[6]*=h,zi.elements[8]*=u,zi.elements[9]*=u,zi.elements[10]*=u,e.setFromRotationMatrix(zi),n.x=r,n.y=a,n.z=c,this}makePerspective(t,e,n,s,o,r,a=ss,c=!1){const l=this.elements,h=2*o/(e-t),u=2*o/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s);let m,M;if(c)m=o/(r-o),M=r*o/(r-o);else if(a===ss)m=-(r+o)/(r-o),M=-2*r*o/(r-o);else if(a===$c)m=-r/(r-o),M=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=M,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,o,r,a=ss,c=!1){const l=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s);let m,M;if(c)m=1/(r-o),M=r/(r-o);else if(a===ss)m=-2/(r-o),M=-(r+o)/(r-o);else if(a===$c)m=-1/(r-o),M=-o/(r-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=M,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Do=new L,zi=new ge,Ig=new L(0,0,0),Ng=new L(1,1,1),Fs=new L,Na=new L,fi=new L,Yu=new ge,qu=new qe;class Yi{constructor(t=0,e=0,n=0,s=Yi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,o=s[0],r=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,o),this._z=0);break;case"ZXY":this._x=Math.asin(Se(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-Se(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(Se(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,o)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Se(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-h,d),this._y=0);break;default:fe("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Yu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Yu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return qu.setFromEuler(this),this.setFromQuaternion(qu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Yi.DEFAULT_ORDER="XYZ";class Rp{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Ug=0;const Ku=new L,Io=new qe,ls=new ge,Ua=new L,Lr=new L,Fg=new L,zg=new qe,Zu=new L(1,0,0),Ju=new L(0,1,0),Qu=new L(0,0,1),ju={type:"added"},kg={type:"removed"},No={type:"childadded",child:null},Gl={type:"childremoved",child:null};class hi extends To{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ug++}),this.uuid=wr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=hi.DEFAULT_UP.clone();const t=new L,e=new Yi,n=new qe,s=new L(1,1,1);function o(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ge},normalMatrix:{value:new pe}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=hi.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=hi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Rp,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Io.setFromAxisAngle(t,e),this.quaternion.multiply(Io),this}rotateOnWorldAxis(t,e){return Io.setFromAxisAngle(t,e),this.quaternion.premultiply(Io),this}rotateX(t){return this.rotateOnAxis(Zu,t)}rotateY(t){return this.rotateOnAxis(Ju,t)}rotateZ(t){return this.rotateOnAxis(Qu,t)}translateOnAxis(t,e){return Ku.copy(t).applyQuaternion(this.quaternion),this.position.add(Ku.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Zu,t)}translateY(t){return this.translateOnAxis(Ju,t)}translateZ(t){return this.translateOnAxis(Qu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ls.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ua.copy(t):Ua.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Lr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ls.lookAt(Lr,Ua,this.up):ls.lookAt(Ua,Lr,this.up),this.quaternion.setFromRotationMatrix(ls),s&&(ls.extractRotation(s.matrixWorld),Io.setFromRotationMatrix(ls),this.quaternion.premultiply(Io.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Pe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ju),No.child=t,this.dispatchEvent(No),No.child=null):Pe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(kg),Gl.child=t,this.dispatchEvent(Gl),Gl.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ls.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ls.multiply(t.parent.matrixWorld)),t.applyMatrix4(ls),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ju),No.child=t,this.dispatchEvent(No),No.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lr,t,Fg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lr,zg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,s=t.z,o=this.matrix.elements;o[12]+=e-o[0]*e-o[4]*n-o[8]*s,o[13]+=n-o[1]*e-o[5]*n-o[9]*s,o[14]+=s-o[2]*e-o[6]*n-o[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){const o=this.children;for(let r=0,a=o.length;r<a;r++)o[r].updateWorldMatrix(!1,!0,n)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function o(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];o(t.shapes,u)}else o(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(o(t.materials,this.material[c]));s.material=a}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(o(t.animations,c))}}if(e){const a=r(t.geometries),c=r(t.materials),l=r(t.textures),h=r(t.images),u=r(t.shapes),f=r(t.skeletons),d=r(t.animations),m=r(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function r(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}hi.DEFAULT_UP=new L(0,1,0);hi.DEFAULT_MATRIX_AUTO_UPDATE=!0;hi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class me extends hi{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Og={type:"move"};class Wl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new me,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new me,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new me,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,o=null,r=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(const M of t.hand.values()){const g=e.getJointPose(M,n),p=this._getHandJoint(l,M);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;l.inputState.pinching&&f>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Og)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=o!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new me;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Pp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zs={h:0,s:0,l:0},Fa={h:0,s:0,l:0};function Xl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Zt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ci){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ce.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ce.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Ce.workingColorSpace){if(t=Eg(t,1),e=Se(e,0,1),n=Se(n,0,1),e===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+e):n+e-n*e,r=2*n-o;this.r=Xl(r,o,t+1/3),this.g=Xl(r,o,t),this.b=Xl(r,o,t-1/3)}return Ce.colorSpaceToWorking(this,s),this}setStyle(t,e=ci){function n(o){o!==void 0&&parseFloat(o)<1&&fe("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:fe("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);fe("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ci){const n=Pp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):fe("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=As(t.r),this.g=As(t.g),this.b=As(t.b),this}copyLinearToSRGB(t){return this.r=dr(t.r),this.g=dr(t.g),this.b=dr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ci){return Ce.workingToColorSpace(Hn.copy(this),t),Math.round(Se(Hn.r*255,0,255))*65536+Math.round(Se(Hn.g*255,0,255))*256+Math.round(Se(Hn.b*255,0,255))}getHexString(t=ci){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ce.workingColorSpace){Ce.workingToColorSpace(Hn.copy(this),e);const n=Hn.r,s=Hn.g,o=Hn.b,r=Math.max(n,s,o),a=Math.min(n,s,o);let c,l;const h=(a+r)/2;if(a===r)c=0,l=0;else{const u=r-a;switch(l=h<=.5?u/(r+a):u/(2-r-a),r){case n:c=(s-o)/u+(s<o?6:0);break;case s:c=(o-n)/u+2;break;case o:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Ce.workingColorSpace){return Ce.workingToColorSpace(Hn.copy(this),e),t.r=Hn.r,t.g=Hn.g,t.b=Hn.b,t}getStyle(t=ci){Ce.workingToColorSpace(Hn.copy(this),t);const e=Hn.r,n=Hn.g,s=Hn.b;return t!==ci?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(zs),this.setHSL(zs.h+t,zs.s+e,zs.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(zs),t.getHSL(Fa);const n=kl(zs.h,Fa.h,e),s=kl(zs.s,Fa.s,e),o=kl(zs.l,Fa.l,e);return this.setHSL(n,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*s,this.g=o[1]*e+o[4]*n+o[7]*s,this.b=o[2]*e+o[5]*n+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Hn=new Zt;Zt.NAMES=Pp;class Lp extends hi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yi,this.environmentIntensity=1,this.environmentRotation=new Yi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const ki=new L,hs=new L,Yl=new L,us=new L,Uo=new L,Fo=new L,$u=new L,ql=new L,Kl=new L,Zl=new L,Jl=new en,Ql=new en,jl=new en;class Bi{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ki.subVectors(t,e),s.cross(ki);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,n,s,o){ki.subVectors(s,e),hs.subVectors(n,e),Yl.subVectors(t,e);const r=ki.dot(ki),a=ki.dot(hs),c=ki.dot(Yl),l=hs.dot(hs),h=hs.dot(Yl),u=r*l-a*a;if(u===0)return o.set(0,0,0),null;const f=1/u,d=(l*c-a*h)*f,m=(r*h-a*c)*f;return o.set(1-d-m,m,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,us)===null?!1:us.x>=0&&us.y>=0&&us.x+us.y<=1}static getInterpolation(t,e,n,s,o,r,a,c){return this.getBarycoord(t,e,n,s,us)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(o,us.x),c.addScaledVector(r,us.y),c.addScaledVector(a,us.z),c)}static getInterpolatedAttribute(t,e,n,s,o,r){return Jl.setScalar(0),Ql.setScalar(0),jl.setScalar(0),Jl.fromBufferAttribute(t,e),Ql.fromBufferAttribute(t,n),jl.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(Jl,o.x),r.addScaledVector(Ql,o.y),r.addScaledVector(jl,o.z),r}static isFrontFacing(t,e,n,s){return ki.subVectors(n,e),hs.subVectors(t,e),ki.cross(hs).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ki.subVectors(this.c,this.b),hs.subVectors(this.a,this.b),ki.cross(hs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Bi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Bi.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,o){return Bi.getInterpolation(t,this.a,this.b,this.c,e,n,s,o)}containsPoint(t){return Bi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Bi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,o=this.c;let r,a;Uo.subVectors(s,n),Fo.subVectors(o,n),ql.subVectors(t,n);const c=Uo.dot(ql),l=Fo.dot(ql);if(c<=0&&l<=0)return e.copy(n);Kl.subVectors(t,s);const h=Uo.dot(Kl),u=Fo.dot(Kl);if(h>=0&&u<=h)return e.copy(s);const f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return r=c/(c-h),e.copy(n).addScaledVector(Uo,r);Zl.subVectors(t,o);const d=Uo.dot(Zl),m=Fo.dot(Zl);if(m>=0&&d<=m)return e.copy(o);const M=d*l-c*m;if(M<=0&&l>=0&&m<=0)return a=l/(l-m),e.copy(n).addScaledVector(Fo,a);const g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return $u.subVectors(o,s),a=(u-h)/(u-h+(d-m)),e.copy(s).addScaledVector($u,a);const p=1/(g+M+f);return r=M*p,a=f*p,e.copy(n).addScaledVector(Uo,r).addScaledVector(Fo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Eo{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Oi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Oi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Oi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,Oi):Oi.fromBufferAttribute(o,r),Oi.applyMatrix4(t.matrixWorld),this.expandByPoint(Oi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),za.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),za.copy(n.boundingBox)),za.applyMatrix4(t.matrixWorld),this.union(za)}const s=t.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Oi),Oi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Dr),ka.subVectors(this.max,Dr),zo.subVectors(t.a,Dr),ko.subVectors(t.b,Dr),Oo.subVectors(t.c,Dr),ks.subVectors(ko,zo),Os.subVectors(Oo,ko),to.subVectors(zo,Oo);let e=[0,-ks.z,ks.y,0,-Os.z,Os.y,0,-to.z,to.y,ks.z,0,-ks.x,Os.z,0,-Os.x,to.z,0,-to.x,-ks.y,ks.x,0,-Os.y,Os.x,0,-to.y,to.x,0];return!$l(e,zo,ko,Oo,ka)||(e=[1,0,0,0,1,0,0,0,1],!$l(e,zo,ko,Oo,ka))?!1:(Oa.crossVectors(ks,Os),e=[Oa.x,Oa.y,Oa.z],$l(e,zo,ko,Oo,ka))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Oi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Oi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(fs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),fs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),fs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),fs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),fs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),fs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),fs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),fs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(fs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const fs=[new L,new L,new L,new L,new L,new L,new L,new L],Oi=new L,za=new Eo,zo=new L,ko=new L,Oo=new L,ks=new L,Os=new L,to=new L,Dr=new L,ka=new L,Oa=new L,eo=new L;function $l(i,t,e,n,s){for(let o=0,r=i.length-3;o<=r;o+=3){eo.fromArray(i,o);const a=s.x*Math.abs(eo.x)+s.y*Math.abs(eo.y)+s.z*Math.abs(eo.z),c=t.dot(eo),l=e.dot(eo),h=n.dot(eo);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const bn=new L,Ba=new bt;let Bg=0;class nn extends To{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Bg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=yg,this.updateRanges=[],this.gpuType=Vi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ba.fromBufferAttribute(this,e),Ba.applyMatrix3(t),this.setXY(e,Ba.x,Ba.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)bn.fromBufferAttribute(this,e),bn.applyMatrix3(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)bn.fromBufferAttribute(this,e),bn.applyMatrix4(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)bn.fromBufferAttribute(this,e),bn.applyNormalMatrix(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)bn.fromBufferAttribute(this,e),bn.transformDirection(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Pr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ii(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Pr(e,this.array)),e}setX(t,e){return this.normalized&&(e=ii(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Pr(e,this.array)),e}setY(t,e){return this.normalized&&(e=ii(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Pr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ii(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Pr(e,this.array)),e}setW(t,e){return this.normalized&&(e=ii(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ii(e,this.array),n=ii(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ii(e,this.array),n=ii(n,this.array),s=ii(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t*=this.itemSize,this.normalized&&(e=ii(e,this.array),n=ii(n,this.array),s=ii(s,this.array),o=ii(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}}class Dp extends nn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Ip extends nn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ne extends nn{constructor(t,e,n){super(new Float32Array(t),e,n)}}const Hg=new Eo,Ir=new L,th=new L;class _a{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Hg.setFromPoints(t).getCenter(n);let s=0;for(let o=0,r=t.length;o<r;o++)s=Math.max(s,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ir.subVectors(t,this.center);const e=Ir.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ir,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(th.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ir.copy(t.center).add(th)),this.expandByPoint(Ir.copy(t.center).sub(th))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let Vg=0;const Ei=new ge,eh=new hi,Bo=new L,di=new Eo,Nr=new Eo,Rn=new L;class Te extends To{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vg++}),this.uuid=wr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(_g(t)?Ip:Dp)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new pe().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ei.makeRotationFromQuaternion(t),this.applyMatrix4(Ei),this}rotateX(t){return Ei.makeRotationX(t),this.applyMatrix4(Ei),this}rotateY(t){return Ei.makeRotationY(t),this.applyMatrix4(Ei),this}rotateZ(t){return Ei.makeRotationZ(t),this.applyMatrix4(Ei),this}translate(t,e,n){return Ei.makeTranslation(t,e,n),this.applyMatrix4(Ei),this}scale(t,e,n){return Ei.makeScale(t,e,n),this.applyMatrix4(Ei),this}lookAt(t){return eh.lookAt(t),eh.updateMatrix(),this.applyMatrix4(eh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Bo).negate(),this.translate(Bo.x,Bo.y,Bo.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,o=t.length;s<o;s++){const r=t[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new ne(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const o=t[s];e.setXYZ(s,o.x,o.y,o.z||0)}t.length>e.count&&fe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Eo);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Pe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const o=e[n];di.setFromBufferAttribute(o),this.morphTargetsRelative?(Rn.addVectors(this.boundingBox.min,di.min),this.boundingBox.expandByPoint(Rn),Rn.addVectors(this.boundingBox.max,di.max),this.boundingBox.expandByPoint(Rn)):(this.boundingBox.expandByPoint(di.min),this.boundingBox.expandByPoint(di.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Pe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _a);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Pe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){const n=this.boundingSphere.center;if(di.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];Nr.setFromBufferAttribute(a),this.morphTargetsRelative?(Rn.addVectors(di.min,Nr.min),di.expandByPoint(Rn),Rn.addVectors(di.max,Nr.max),di.expandByPoint(Rn)):(di.expandByPoint(Nr.min),di.expandByPoint(Nr.max))}di.getCenter(n);let s=0;for(let o=0,r=t.count;o<r;o++)Rn.fromBufferAttribute(t,o),s=Math.max(s,n.distanceToSquared(Rn));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Rn.fromBufferAttribute(a,l),c&&(Bo.fromBufferAttribute(t,l),Rn.add(Bo)),s=Math.max(s,n.distanceToSquared(Rn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Pe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Pe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,o=e.uv;let r=this.getAttribute("tangent");(r===void 0||r.count!==n.count)&&(r=new nn(new Float32Array(4*n.count),4),this.setAttribute("tangent",r));const a=[],c=[];for(let b=0;b<n.count;b++)a[b]=new L,c[b]=new L;const l=new L,h=new L,u=new L,f=new bt,d=new bt,m=new bt,M=new L,g=new L;function p(b,T,C){l.fromBufferAttribute(n,b),h.fromBufferAttribute(n,T),u.fromBufferAttribute(n,C),f.fromBufferAttribute(o,b),d.fromBufferAttribute(o,T),m.fromBufferAttribute(o,C),h.sub(l),u.sub(l),d.sub(f),m.sub(f);const P=1/(d.x*m.y-m.x*d.y);isFinite(P)&&(M.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(P),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(P),a[b].add(M),a[T].add(M),a[C].add(M),c[b].add(g),c[T].add(g),c[C].add(g))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let b=0,T=x.length;b<T;++b){const C=x[b],P=C.start,z=C.count;for(let N=P,I=P+z;N<I;N+=3)p(t.getX(N+0),t.getX(N+1),t.getX(N+2))}const _=new L,v=new L,y=new L,S=new L;function E(b){y.fromBufferAttribute(s,b),S.copy(y);const T=a[b];_.copy(T),_.sub(y.multiplyScalar(y.dot(T))).normalize(),v.crossVectors(S,T);const P=v.dot(c[b])<0?-1:1;r.setXYZW(b,_.x,_.y,_.z,P)}for(let b=0,T=x.length;b<T;++b){const C=x[b],P=C.start,z=C.count;for(let N=P,I=P+z;N<I;N+=3)E(t.getX(N+0)),E(t.getX(N+1)),E(t.getX(N+2))}this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new nn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new L,o=new L,r=new L,a=new L,c=new L,l=new L,h=new L,u=new L;if(t)for(let f=0,d=t.count;f<d;f+=3){const m=t.getX(f+0),M=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,m),o.fromBufferAttribute(e,M),r.fromBufferAttribute(e,g),h.subVectors(r,o),u.subVectors(s,o),h.cross(u),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,M),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(M,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),o.fromBufferAttribute(e,f+1),r.fromBufferAttribute(e,f+2),h.subVectors(r,o),u.subVectors(s,o),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Rn.fromBufferAttribute(t,e),Rn.normalize(),t.setXYZ(e,Rn.x,Rn.y,Rn.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h);let d=0,m=0;for(let M=0,g=c.length;M<g;M++){a.isInterleavedBufferAttribute?d=c[M]*a.data.stride+a.offset:d=c[M]*h;for(let p=0;p<h;p++)f[m++]=l[d++]}return new nn(f,h,u)}if(this.index===null)return fe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Te,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const o=this.morphAttributes;for(const a in o){const c=[],l=o[a];for(let h=0,u=l.length;h<u;h++){const f=l[h],d=t(f,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,c=r.length;a<c;a++){const l=r[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let o=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){const d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const o=t.morphAttributes;for(const l in o){const h=[],u=o[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let l=0,h=r.length;l<h;l++){const u=r[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const nh=new L,Gg=new L,Wg=new pe;class _s{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=nh.subVectors(n,e).cross(Gg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const s=t.delta(nh),o=this.normal.dot(s);if(o===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/o;return n===!0&&(r<0||r>1)?null:e.copy(t.start).addScaledVector(s,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Wg.getNormalMatrix(t),s=this.coplanarPoint(nh).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let Xg=0;class Sa extends To{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xg++}),this.uuid=wr(),this.name="",this.type="Material",this.blending=oa,this.side=js,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=lp,this.blendDst=hp,this.blendEquation=sr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zt(0,0,0),this.blendAlpha=0,this.depthFunc=da,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=pg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fl,this.stencilZFail=Fl,this.stencilZPass=Fl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){fe(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){fe(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(o=>o.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){const r=[];for(const a in o){const c=o[a];delete c.metadata,r.push(c)}return r}if(e){const o=s(t.textures),r=s(t.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Zt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new _s().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new bt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new bt().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const ds=new L,ih=new L,Ha=new L,Va=new L;class Yg{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ds)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ds.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ds.copy(this.origin).addScaledVector(this.direction,e),ds.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ih.copy(t).add(e).multiplyScalar(.5),Ha.copy(e).sub(t).normalize(),Va.copy(this.origin).sub(ih);const o=t.distanceTo(e)*.5,r=-this.direction.dot(Ha),a=Va.dot(this.direction),c=-Va.dot(Ha),l=Va.lengthSq(),h=Math.abs(1-r*r);let u,f,d,m;if(h>0)if(u=r*c-a,f=r*a-c,m=o*h,u>=0)if(f>=-m)if(f<=m){const M=1/h;u*=M,f*=M,d=u*(u+r*f+2*a)+f*(r*u+f+2*c)+l}else f=o,u=Math.max(0,-(r*f+a)),d=-u*u+f*(f+2*c)+l;else f=-o,u=Math.max(0,-(r*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-m?(u=Math.max(0,-(-r*o+a)),f=u>0?-o:Math.min(Math.max(-o,-c),o),d=-u*u+f*(f+2*c)+l):f<=m?(u=0,f=Math.min(Math.max(-o,-c),o),d=f*(f+2*c)+l):(u=Math.max(0,-(r*o+a)),f=u>0?o:Math.min(Math.max(-o,-c),o),d=-u*u+f*(f+2*c)+l);else f=r>0?-o:o,u=Math.max(0,-(r*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ih).addScaledVector(Ha,f),d}intersectSphere(t,e){if(t.radius<0)return null;ds.subVectors(t.center,this.origin);const n=ds.dot(this.direction),s=ds.dot(ds)-n*n,o=t.radius*t.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=n-r,c=n+r;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,o,r,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(o=(t.min.y-f.y)*h,r=(t.max.y-f.y)*h):(o=(t.max.y-f.y)*h,r=(t.min.y-f.y)*h),n>r||o>s||((o>n||isNaN(n))&&(n=o),(r<s||isNaN(s))&&(s=r),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ds)!==null}intersectTriangle(t,e,n,s,o){const r=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,u=t.x-r.x,f=t.y-r.y,d=t.z-r.z,m=e.x-r.x,M=e.y-r.y,g=e.z-r.z,p=n.x-r.x,x=n.y-r.y,_=n.z-r.z,v=Math.abs(c),y=Math.abs(l),S=Math.abs(h);let E,b,T,C,P,z,N,I,O,B,V,rt;if(v>=y&&v>=S?(T=c,z=u,O=m,rt=p,c>=0?(E=l,b=h,C=f,P=d,N=M,I=g,B=x,V=_):(E=h,b=l,C=d,P=f,N=g,I=M,B=_,V=x)):y>=S?(T=l,z=f,O=M,rt=x,l>=0?(E=h,b=c,C=d,P=u,N=g,I=m,B=_,V=p):(E=c,b=h,C=u,P=d,N=m,I=g,B=p,V=_)):(T=h,z=d,O=g,rt=_,h>=0?(E=c,b=l,C=u,P=f,N=m,I=M,B=p,V=x):(E=l,b=c,C=f,P=u,N=M,I=m,B=x,V=p)),T===0)return null;const Q=E/T,j=b/T,lt=1/T,Et=C-Q*z,W=P-j*z,at=N-Q*O,xt=I-j*O,Tt=B-Q*rt,G=V-j*rt,J=Tt*xt-G*at,tt=Et*G-W*Tt,Rt=at*W-xt*Et;if(s){if(J<0||tt<0||Rt<0)return null}else if((J<0||tt<0||Rt<0)&&(J>0||tt>0||Rt>0))return null;const wt=J+tt+Rt;if(wt===0)return null;const Pt=lt*(J*z+tt*O+Rt*rt);return(wt>0?Pt<0:Pt>0)?null:this.at(Pt/wt,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class du extends Sa{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yi,this.combine=up,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const tf=new ge,no=new Yg,Ga=new _a,ef=new L,Wa=new L,Xa=new L,Ya=new L,sh=new L,qa=new L,nf=new L,Ka=new L;class Ht extends hi{constructor(t=new Te,e=new du){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(o&&a){qa.set(0,0,0);for(let c=0,l=o.length;c<l;c++){const h=a[c],u=o[c];h!==0&&(sh.fromBufferAttribute(u,t),r?qa.addScaledVector(sh,h):qa.addScaledVector(sh.sub(e),h))}e.add(qa)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ga.copy(n.boundingSphere),Ga.applyMatrix4(o),no.copy(t.ray).recast(t.near),!(Ga.containsPoint(no.origin)===!1&&(no.intersectSphere(Ga,ef)===null||no.origin.distanceToSquared(ef)>(t.far-t.near)**2))&&(tf.copy(o).invert(),no.copy(t.ray).applyMatrix4(tf),!(n.boundingBox!==null&&no.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,no)))}_computeIntersections(t,e,n){let s;const o=this.geometry,r=this.material,a=o.index,c=o.attributes.position,l=o.attributes.uv,h=o.attributes.uv1,u=o.attributes.normal,f=o.groups,d=o.drawRange;if(a!==null)if(Array.isArray(r))for(let m=0,M=f.length;m<M;m++){const g=f[m],p=r[g.materialIndex],x=Math.max(g.start,d.start),_=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let v=x,y=_;v<y;v+=3){const S=a.getX(v),E=a.getX(v+1),b=a.getX(v+2);s=Za(this,p,t,n,l,h,u,S,E,b),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,d.start),M=Math.min(a.count,d.start+d.count);for(let g=m,p=M;g<p;g+=3){const x=a.getX(g),_=a.getX(g+1),v=a.getX(g+2);s=Za(this,r,t,n,l,h,u,x,_,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(r))for(let m=0,M=f.length;m<M;m++){const g=f[m],p=r[g.materialIndex],x=Math.max(g.start,d.start),_=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let v=x,y=_;v<y;v+=3){const S=v,E=v+1,b=v+2;s=Za(this,p,t,n,l,h,u,S,E,b),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,d.start),M=Math.min(c.count,d.start+d.count);for(let g=m,p=M;g<p;g+=3){const x=g,_=g+1,v=g+2;s=Za(this,r,t,n,l,h,u,x,_,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function qg(i,t,e,n,s,o,r,a){let c;if(t.side===ti?c=n.intersectTriangle(r,o,s,!0,a):c=n.intersectTriangle(s,o,r,t.side===js,a),c===null)return null;Ka.copy(a),Ka.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Ka);return l<e.near||l>e.far?null:{distance:l,point:Ka.clone(),object:i}}function Za(i,t,e,n,s,o,r,a,c,l){i.getVertexPosition(a,Wa),i.getVertexPosition(c,Xa),i.getVertexPosition(l,Ya);const h=qg(i,t,e,n,Wa,Xa,Ya,nf);if(h){const u=new L;Bi.getBarycoord(nf,Wa,Xa,Ya,u),s&&(h.uv=Bi.getInterpolatedAttribute(s,a,c,l,u,new bt)),o&&(h.uv1=Bi.getInterpolatedAttribute(o,a,c,l,u,new bt)),r&&(h.normal=Bi.getInterpolatedAttribute(r,a,c,l,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new L,materialIndex:0};Bi.getNormal(Wa,Xa,Ya,f.normal),h.face=f,h.barycoord=u}return h}class Np extends Nn{constructor(t=null,e=1,n=1,s,o,r,a,c,l=vn,h=vn,u,f){super(null,r,a,c,l,h,s,o,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class F0 extends nn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ho=new ge,sf=new ge,Ja=[],of=new Eo,Kg=new ge,Ur=new Ht,Fr=new _a;class el extends Ht{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new F0(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Kg)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Eo),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ho),of.copy(t.boundingBox).applyMatrix4(Ho),this.boundingBox.union(of)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new _a),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ho),Fr.copy(t.boundingSphere).applyMatrix4(Ho),this.boundingSphere.union(Fr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,o=n.length+1,r=t*o+1;for(let a=0;a<n.length;a++)n[a]=s[r+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Ur.geometry=this.geometry,Ur.material=this.material,Ur.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fr.copy(this.boundingSphere),Fr.applyMatrix4(n),t.ray.intersectsSphere(Fr)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,Ho),sf.multiplyMatrices(n,Ho),Ur.matrixWorld=sf,Ur.raycast(t,Ja);for(let r=0,a=Ja.length;r<a;r++){const c=Ja[r];c.instanceId=o,c.object=this,e.push(c)}Ja.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new F0(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Np(new Float32Array(s*this.count),s,this.count,ru,Vi));const o=this.morphTexture.source.data.data;let r=0;for(let l=0;l<n.length;l++)r+=n[l];const a=this.geometry.morphTargetsRelative?1:1-r,c=s*t;return o[c]=a,o.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const io=new _a,Zg=new bt(.5,.5),Qa=new L;class Up{constructor(t=new _s,e=new _s,n=new _s,s=new _s,o=new _s,r=new _s){this.planes=[t,e,n,s,o,r]}set(t,e,n,s,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ss,n=!1){const s=this.planes,o=t.elements,r=o[0],a=o[1],c=o[2],l=o[3],h=o[4],u=o[5],f=o[6],d=o[7],m=o[8],M=o[9],g=o[10],p=o[11],x=o[12],_=o[13],v=o[14],y=o[15];if(s[0].setComponents(l-r,d-h,p-m,y-x).normalize(),s[1].setComponents(l+r,d+h,p+m,y+x).normalize(),s[2].setComponents(l+a,d+u,p+M,y+_).normalize(),s[3].setComponents(l-a,d-u,p-M,y-_).normalize(),n)s[4].setComponents(c,f,g,v).normalize(),s[5].setComponents(l-c,d-f,p-g,y-v).normalize();else if(s[4].setComponents(l-c,d-f,p-g,y-v).normalize(),e===ss)s[5].setComponents(l+c,d+f,p+g,y+v).normalize();else if(e===$c)s[5].setComponents(c,f,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),io.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),io.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(io)}intersectsSprite(t){io.center.set(0,0,0);const e=Zg.distanceTo(t.center);return io.radius=.7071067811865476+e,io.applyMatrix4(t.matrixWorld),this.intersectsSphere(io)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Qa.x=s.normal.x>0?t.max.x:t.min.x,Qa.y=s.normal.y>0?t.max.y:t.min.y,Qa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Qa)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Fp extends Nn{constructor(t=[],e=bo,n,s,o,r,a,c,l,h){super(t,e,n,s,o,r,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class zp extends Nn{constructor(t,e,n,s,o,r,a,c,l){super(t,e,n,s,o,r,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class _o extends Nn{constructor(t,e,n=Ui,s,o,r,a=vn,c=vn,l,h=Ls,u=1){if(h!==Ls&&h!==po)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:u};super(f,s,o,r,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new fu(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class Jg extends _o{constructor(t,e=Ui,n=bo,s,o,r=vn,a=vn,c,l=Ls){const h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,o,r,a,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class kp extends Nn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class We extends Te{constructor(t=1,e=1,n=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const c=[],l=[],h=[],u=[];let f=0,d=0;m("z","y","x",-1,-1,n,e,t,r,o,0),m("z","y","x",1,-1,n,e,-t,r,o,1),m("x","z","y",1,1,t,n,e,s,r,2),m("x","z","y",1,-1,t,n,-e,s,r,3),m("x","y","z",1,-1,t,e,n,s,o,4),m("x","y","z",-1,-1,t,e,-n,s,o,5),this.setIndex(c),this.setAttribute("position",new ne(l,3)),this.setAttribute("normal",new ne(h,3)),this.setAttribute("uv",new ne(u,2));function m(M,g,p,x,_,v,y,S,E,b,T){const C=v/E,P=y/b,z=v/2,N=y/2,I=S/2,O=E+1,B=b+1;let V=0,rt=0;const Q=new L;for(let j=0;j<B;j++){const lt=j*P-N;for(let Et=0;Et<O;Et++){const W=Et*C-z;Q[M]=W*x,Q[g]=lt*_,Q[p]=I,l.push(Q.x,Q.y,Q.z),Q[M]=0,Q[g]=0,Q[p]=S>0?1:-1,h.push(Q.x,Q.y,Q.z),u.push(Et/E),u.push(1-j/b),V+=1}}for(let j=0;j<b;j++)for(let lt=0;lt<E;lt++){const Et=f+lt+O*j,W=f+lt+O*(j+1),at=f+(lt+1)+O*(j+1),xt=f+(lt+1)+O*j;c.push(Et,W,xt),c.push(W,at,xt),rt+=6}a.addGroup(d,rt,T),d+=rt,f+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new We(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Li extends Te{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const o=[],r=[],a=[],c=[],l=new L,h=new bt;r.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=n+u/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),r.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(r[f]/t+1)/2,h.y=(r[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)o.push(u,u+1,0);this.setIndex(o),this.setAttribute("position",new ne(r,3)),this.setAttribute("normal",new ne(a,3)),this.setAttribute("uv",new ne(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Li(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Le extends Te{constructor(t=1,e=1,n=1,s=32,o=1,r=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),o=Math.floor(o);const h=[],u=[],f=[],d=[];let m=0;const M=[],g=n/2;let p=0;x(),r===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new ne(u,3)),this.setAttribute("normal",new ne(f,3)),this.setAttribute("uv",new ne(d,2));function x(){const v=new L,y=new L;let S=0;const E=(e-t)/n;for(let b=0;b<=o;b++){const T=[],C=b/o,P=C*(e-t)+t;for(let z=0;z<=s;z++){const N=z/s,I=N*c+a,O=Math.sin(I),B=Math.cos(I);y.x=P*O,y.y=-C*n+g,y.z=P*B,u.push(y.x,y.y,y.z),v.set(O,E,B).normalize(),f.push(v.x,v.y,v.z),d.push(N,1-C),T.push(m++)}M.push(T)}for(let b=0;b<s;b++)for(let T=0;T<o;T++){const C=M[T][b],P=M[T+1][b],z=M[T+1][b+1],N=M[T][b+1];(t>0||T!==0)&&(h.push(C,P,N),S+=3),(e>0||T!==o-1)&&(h.push(P,z,N),S+=3)}l.addGroup(p,S,0),p+=S}function _(v){const y=m,S=new bt,E=new L;let b=0;const T=v===!0?t:e,C=v===!0?1:-1;for(let z=1;z<=s;z++)u.push(0,g*C,0),f.push(0,C,0),d.push(.5,.5),m++;const P=m;for(let z=0;z<=s;z++){const I=z/s*c+a,O=Math.cos(I),B=Math.sin(I);E.x=T*B,E.y=g*C,E.z=T*O,u.push(E.x,E.y,E.z),f.push(0,C,0),S.x=O*.5+.5,S.y=B*.5*C+.5,d.push(S.x,S.y),m++}for(let z=0;z<s;z++){const N=y+z,I=P+z;v===!0?h.push(I,I+1,N):h.push(I+1,I,N),b+=3}l.addGroup(p,b,v===!0?1:2),p+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Le(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ao extends Le{constructor(t=1,e=1,n=32,s=1,o=!1,r=0,a=Math.PI*2){super(0,t,e,n,s,o,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(t){return new Ao(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class pu extends Te{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const o=[],r=[];a(s),l(n),h(),this.setAttribute("position",new ne(o,3)),this.setAttribute("normal",new ne(o.slice(),3)),this.setAttribute("uv",new ne(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){const _=new L,v=new L,y=new L;for(let S=0;S<e.length;S+=3)d(e[S+0],_),d(e[S+1],v),d(e[S+2],y),c(_,v,y,x)}function c(x,_,v,y){const S=y+1,E=[];for(let b=0;b<=S;b++){E[b]=[];const T=x.clone().lerp(v,b/S),C=_.clone().lerp(v,b/S),P=S-b;for(let z=0;z<=P;z++)z===0&&b===S?E[b][z]=T:E[b][z]=T.clone().lerp(C,z/P)}for(let b=0;b<S;b++)for(let T=0;T<2*(S-b)-1;T++){const C=Math.floor(T/2);T%2===0?(f(E[b][C+1]),f(E[b+1][C]),f(E[b][C])):(f(E[b][C+1]),f(E[b+1][C+1]),f(E[b+1][C]))}}function l(x){const _=new L;for(let v=0;v<o.length;v+=3)_.x=o[v+0],_.y=o[v+1],_.z=o[v+2],_.normalize().multiplyScalar(x),o[v+0]=_.x,o[v+1]=_.y,o[v+2]=_.z}function h(){const x=new L;for(let _=0;_<o.length;_+=3){x.x=o[_+0],x.y=o[_+1],x.z=o[_+2];const v=g(x)/2/Math.PI+.5,y=p(x)/Math.PI+.5;r.push(v,1-y)}m(),u()}function u(){for(let x=0;x<r.length;x+=6){const _=r[x+0],v=r[x+2],y=r[x+4],S=Math.max(_,v,y),E=Math.min(_,v,y);S>.9&&E<.1&&(_<.2&&(r[x+0]+=1),v<.2&&(r[x+2]+=1),y<.2&&(r[x+4]+=1))}}function f(x){o.push(x.x,x.y,x.z)}function d(x,_){const v=x*3;_.x=t[v+0],_.y=t[v+1],_.z=t[v+2]}function m(){const x=new L,_=new L,v=new L,y=new L,S=new bt,E=new bt,b=new bt;for(let T=0,C=0;T<o.length;T+=9,C+=6){x.set(o[T+0],o[T+1],o[T+2]),_.set(o[T+3],o[T+4],o[T+5]),v.set(o[T+6],o[T+7],o[T+8]),S.set(r[C+0],r[C+1]),E.set(r[C+2],r[C+3]),b.set(r[C+4],r[C+5]),y.copy(x).add(_).add(v).divideScalar(3);const P=g(y);M(S,C+0,x,P),M(E,C+2,_,P),M(b,C+4,v,P)}}function M(x,_,v,y){y<0&&x.x===1&&(r[_]=x.x-1),v.x===0&&v.z===0&&(r[_]=y/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pu(t.vertices,t.indices,t.radius,t.detail)}}class cs{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){fe("Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),o=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),o+=n.distanceTo(s),e.push(o),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const o=n.length;let r;e?r=e:r=t*n[o-1];let a=0,c=o-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-r,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===r)return s/(o-1);const h=n[s],f=n[s+1]-h,d=(r-h)/f;return(s+d)/(o-1)}getTangent(t,e){let s=t-1e-4,o=t+1e-4;s<0&&(s=0),o>1&&(o=1);const r=this.getPoint(s),a=this.getPoint(o),c=e||(r.isVector2?new bt:new L);return c.copy(a).sub(r).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new L,s=[],o=[],r=[],a=new L,c=new ge;for(let d=0;d<=t;d++){const m=d/t;s[d]=this.getTangentAt(m,new L)}o[0]=new L,r[0]=new L;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),o[0].crossVectors(s[0],a),r[0].crossVectors(s[0],o[0]);for(let d=1;d<=t;d++){if(o[d]=o[d-1].clone(),r[d]=r[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(Se(s[d-1].dot(s[d]),-1,1));o[d].applyMatrix4(c.makeRotationAxis(a,m))}r[d].crossVectors(s[d],o[d])}if(e===!0){let d=Math.acos(Se(o[0].dot(o[t]),-1,1));d/=t,s[0].dot(a.crossVectors(o[0],o[t]))>0&&(d=-d);for(let m=1;m<=t;m++)o[m].applyMatrix4(c.makeRotationAxis(s[m],d*m)),r[m].crossVectors(s[m],o[m])}return{tangents:s,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class mu extends cs{constructor(t=0,e=0,n=1,s=1,o=0,r=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new bt){const n=e,s=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(r?o=0:o=s),this.aClockwise===!0&&!r&&(o===s?o=-s:o=o-s);const a=this.aStartAngle+t*o;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Qg extends mu{constructor(t,e,n,s,o,r){super(t,e,n,n,s,o,r),this.isArcCurve=!0,this.type="ArcCurve"}}function gu(){let i=0,t=0,e=0,n=0;function s(o,r,a,c){i=o,t=a,e=-3*o+3*r-2*a-c,n=2*o-2*r+a+c}return{initCatmullRom:function(o,r,a,c,l){s(r,a,l*(a-o),l*(c-r))},initNonuniformCatmullRom:function(o,r,a,c,l,h,u){let f=(r-o)/l-(a-o)/(l+h)+(a-r)/h,d=(a-r)/h-(c-r)/(h+u)+(c-a)/u;f*=h,d*=h,s(r,a,f,d)},calc:function(o){const r=o*o,a=r*o;return i+t*o+e*r+n*a}}}const rf=new L,af=new L,oh=new gu,rh=new gu,ah=new gu;class Op extends cs{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){const n=e,s=this.points,o=s.length,r=(o-(this.closed?0:1))*t;let a=Math.floor(r),c=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:c===0&&a===o-1&&(a=o-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%o]:(af.subVectors(s[0],s[1]).add(s[0]),l=af);const u=s[a%o],f=s[(a+1)%o];if(this.closed||a+2<o?h=s[(a+2)%o]:(rf.subVectors(s[o-1],s[o-2]).add(s[o-1]),h=rf),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let m=Math.pow(l.distanceToSquared(u),d),M=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);M<1e-4&&(M=1),m<1e-4&&(m=M),g<1e-4&&(g=M),oh.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,m,M,g),rh.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,m,M,g),ah.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,m,M,g)}else this.curveType==="catmullrom"&&(oh.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),rh.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),ah.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(oh.calc(c),rh.calc(c),ah.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function cf(i,t,e,n,s){const o=(n-t)*.5,r=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+o+r)*c+(-3*e+3*n-2*o-r)*a+o*i+e}function jg(i,t){const e=1-i;return e*e*t}function $g(i,t){return 2*(1-i)*i*t}function t1(i,t){return i*i*t}function ra(i,t,e,n){return jg(i,t)+$g(i,e)+t1(i,n)}function e1(i,t){const e=1-i;return e*e*e*t}function n1(i,t){const e=1-i;return 3*e*e*i*t}function i1(i,t){return 3*(1-i)*i*i*t}function s1(i,t){return i*i*i*t}function aa(i,t,e,n,s){return e1(i,t)+n1(i,e)+i1(i,n)+s1(i,s)}class Bp extends cs{constructor(t=new bt,e=new bt,n=new bt,s=new bt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new bt){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(aa(t,s.x,o.x,r.x,a.x),aa(t,s.y,o.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class o1 extends cs{constructor(t=new L,e=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new L){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(aa(t,s.x,o.x,r.x,a.x),aa(t,s.y,o.y,r.y,a.y),aa(t,s.z,o.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Hp extends cs{constructor(t=new bt,e=new bt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new bt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new bt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Vp extends cs{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Gp extends cs{constructor(t=new bt,e=new bt,n=new bt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new bt){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(ra(t,s.x,o.x,r.x),ra(t,s.y,o.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class r1 extends cs{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(ra(t,s.x,o.x,r.x),ra(t,s.y,o.y,r.y),ra(t,s.z,o.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Wp extends cs{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new bt){const n=e,s=this.points,o=(s.length-1)*t,r=Math.floor(o),a=o-r,c=s[r===0?r:r-1],l=s[r],h=s[r>s.length-2?s.length-1:r+1],u=s[r>s.length-3?s.length-1:r+2];return n.set(cf(a,c.x,l.x,h.x,u.x),cf(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new bt().fromArray(s))}return this}}var z0=Object.freeze({__proto__:null,ArcCurve:Qg,CatmullRomCurve3:Op,CubicBezierCurve:Bp,CubicBezierCurve3:o1,EllipseCurve:mu,LineCurve:Hp,LineCurve3:Vp,QuadraticBezierCurve:Gp,QuadraticBezierCurve3:r1,SplineCurve:Wp});class a1 extends cs{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new z0[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let o=0;for(;o<s.length;){if(s[o]>=n){const r=s[o]-n,a=this.curves[o],c=a.getLength(),l=c===0?0:1-r/c;return a.getPointAt(l,e)}o++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,o=this.curves;s<o.length;s++){const r=o[s],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,c=r.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new z0[s.type]().fromJSON(s))}return this}}class nl extends a1{constructor(t){super(),this.type="Path",this.currentPoint=new bt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Hp(this.currentPoint.clone(),new bt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const o=new Gp(this.currentPoint.clone(),new bt(t,e),new bt(n,s));return this.curves.push(o),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,o,r){const a=new Bp(this.currentPoint.clone(),new bt(t,e),new bt(n,s),new bt(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Wp(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,o,r){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,o,r),this}absarc(t,e,n,s,o,r){return this.absellipse(t,e,n,n,s,o,r),this}ellipse(t,e,n,s,o,r,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,o,r,a,c),this}absellipse(t,e,n,s,o,r,a,c){const l=new mu(t,e,n,s,o,r,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Wi extends nl{constructor(t){super(t),this.uuid=wr(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new nl().fromJSON(s))}return this}}function c1(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let o=Xp(i,0,s,e,!0);const r=[];if(!o||o.next===o.prev)return r;let a,c,l;if(n&&(o=d1(i,t,o,e)),i.length>80*e){a=i[0],c=i[1];let h=a,u=c;for(let f=e;f<s;f+=e){const d=i[f],m=i[f+1];d<a&&(a=d),m<c&&(c=m),d>h&&(h=d),m>u&&(u=m)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return ga(o,r,e,a,c,l,0),r}function Xp(i,t,e,n,s){let o;if(s===w1(i,t,e,n)>0)for(let r=t;r<e;r+=n)o=lf(r/n|0,i[r],i[r+1],o);else for(let r=e-n;r>=t;r-=n)o=lf(r/n|0,i[r],i[r+1],o);return o&&xr(o,o.next)&&(xa(o),o=o.next),o}function So(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(xr(e,e.next)||ln(e.prev,e,e.next)===0)){if(xa(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ga(i,t,e,n,s,o,r){if(!i)return;!r&&o&&x1(i,n,s,o);let a=i;for(;i.prev!==i.next;){const c=i.prev,l=i.next;if(o?h1(i,n,s,o):l1(i)){t.push(c.i,i.i,l.i),xa(i),i=l.next,a=l.next;continue}if(i=l,i===a){r?r===1?(i=u1(So(i),t),ga(i,t,e,n,s,o,2)):r===2&&f1(i,t,e,n,s,o):ga(So(i),t,e,n,s,o,1);break}}}function l1(i){const t=i.prev,e=i,n=i.next;if(ln(t,e,n)>=0)return!1;const s=t.x,o=e.x,r=n.x,a=t.y,c=e.y,l=n.y,h=Math.min(s,o,r),u=Math.min(a,c,l),f=Math.max(s,o,r),d=Math.max(a,c,l);let m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&Jr(s,a,o,c,r,l,m.x,m.y)&&ln(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function h1(i,t,e,n){const s=i.prev,o=i,r=i.next;if(ln(s,o,r)>=0)return!1;const a=s.x,c=o.x,l=r.x,h=s.y,u=o.y,f=r.y,d=Math.min(a,c,l),m=Math.min(h,u,f),M=Math.max(a,c,l),g=Math.max(h,u,f),p=k0(d,m,t,e,n),x=k0(M,g,t,e,n);let _=i.prevZ,v=i.nextZ;for(;_&&_.z>=p&&v&&v.z<=x;){if(_.x>=d&&_.x<=M&&_.y>=m&&_.y<=g&&_!==s&&_!==r&&Jr(a,h,c,u,l,f,_.x,_.y)&&ln(_.prev,_,_.next)>=0||(_=_.prevZ,v.x>=d&&v.x<=M&&v.y>=m&&v.y<=g&&v!==s&&v!==r&&Jr(a,h,c,u,l,f,v.x,v.y)&&ln(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;_&&_.z>=p;){if(_.x>=d&&_.x<=M&&_.y>=m&&_.y<=g&&_!==s&&_!==r&&Jr(a,h,c,u,l,f,_.x,_.y)&&ln(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;v&&v.z<=x;){if(v.x>=d&&v.x<=M&&v.y>=m&&v.y<=g&&v!==s&&v!==r&&Jr(a,h,c,u,l,f,v.x,v.y)&&ln(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function u1(i,t){let e=i;do{const n=e.prev,s=e.next.next;!xr(n,s)&&qp(n,e,e.next,s)&&va(n,s)&&va(s,n)&&(t.push(n.i,e.i,s.i),xa(e),xa(e.next),e=i=s),e=e.next}while(e!==i);return So(e)}function f1(i,t,e,n,s,o){let r=i;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&y1(r,a)){let c=Kp(r,a);r=So(r,r.next),c=So(c,c.next),ga(r,t,e,n,s,o,0),ga(c,t,e,n,s,o,0);return}a=a.next}r=r.next}while(r!==i)}function d1(i,t,e,n){const s=[];for(let o=0,r=t.length;o<r;o++){const a=t[o]*n,c=o<r-1?t[o+1]*n:i.length,l=Xp(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(b1(l))}s.sort(p1);for(let o=0;o<s.length;o++)e=m1(s[o],e);return e}function p1(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function m1(i,t){const e=g1(i,t);if(!e)return t;const n=Kp(e,i);return So(n,n.next),So(e,e.next)}function g1(i,t){let e=t;const n=i.x,s=i.y;let o=-1/0,r;if(xr(i,e))return e;do{if(xr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>o&&(o=u,r=e.x<e.next.x?e:e.next,u===n))return r}e=e.next}while(e!==t);if(!r)return null;const a=r,c=r.x,l=r.y;let h=1/0;e=r;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Yp(s<l?n:o,s,c,l,s<l?o:n,s,e.x,e.y)){const u=Math.abs(s-e.y)/(n-e.x);va(e,i)&&(u<h||u===h&&(e.x>r.x||e.x===r.x&&v1(r,e)))&&(r=e,h=u)}e=e.next}while(e!==a);return r}function v1(i,t){return ln(i.prev,i,t.prev)<0&&ln(t.next,i,i.next)<0}function x1(i,t,e,n){let s=i;do s.z===0&&(s.z=k0(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,M1(s)}function M1(i){let t,e=1;do{let n=i,s;i=null;let o=null;for(t=0;n;){t++;let r=n,a=0;for(let l=0;l<e&&(a++,r=r.nextZ,!!r);l++);let c=e;for(;a>0||c>0&&r;)a!==0&&(c===0||!r||n.z<=r.z)?(s=n,n=n.nextZ,a--):(s=r,r=r.nextZ,c--),o?o.nextZ=s:i=s,s.prevZ=o,o=s;n=r}o.nextZ=null,e*=2}while(t>1);return i}function k0(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function b1(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Yp(i,t,e,n,s,o,r,a){return(s-r)*(t-a)>=(i-r)*(o-a)&&(i-r)*(n-a)>=(e-r)*(t-a)&&(e-r)*(o-a)>=(s-r)*(n-a)}function Jr(i,t,e,n,s,o,r,a){return!(i===r&&t===a)&&Yp(i,t,e,n,s,o,r,a)}function y1(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!_1(i,t)&&(va(i,t)&&va(t,i)&&S1(i,t)&&(ln(i.prev,i,t.prev)||ln(i,t.prev,t))||xr(i,t)&&ln(i.prev,i,i.next)>0&&ln(t.prev,t,t.next)>0)}function ln(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function xr(i,t){return i.x===t.x&&i.y===t.y}function qp(i,t,e,n){const s=$a(ln(i,t,e)),o=$a(ln(i,t,n)),r=$a(ln(e,n,i)),a=$a(ln(e,n,t));return!!(s!==o&&r!==a||s===0&&ja(i,e,t)||o===0&&ja(i,n,t)||r===0&&ja(e,i,n)||a===0&&ja(e,t,n))}function ja(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function $a(i){return i>0?1:i<0?-1:0}function _1(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&qp(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function va(i,t){return ln(i.prev,i,i.next)<0?ln(i,t,i.next)>=0&&ln(i,i.prev,t)>=0:ln(i,t,i.prev)<0||ln(i,i.next,t)<0}function S1(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,o=(i.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&s<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Kp(i,t){const e=O0(i.i,i.x,i.y),n=O0(t.i,t.x,t.y),s=i.next,o=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,o.next=n,n.prev=o,n}function lf(i,t,e,n){const s=O0(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function xa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function O0(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function w1(i,t,e,n){let s=0;for(let o=t,r=e-n;o<e;o+=n)s+=(i[r]-i[o])*(i[o+1]+i[r+1]),r=o;return s}class T1{static triangulate(t,e,n=2){return c1(t,e,n)}}class Ts{static area(t){const e=t.length;let n=0;for(let s=e-1,o=0;o<e;s=o++)n+=t[s].x*t[o].y-t[o].x*t[s].y;return n*.5}static isClockWise(t){return Ts.area(t)<0}static triangulateShape(t,e){const n=[],s=[],o=[];hf(t),uf(n,t);let r=t.length;e.forEach(hf);for(let c=0;c<e.length;c++)s.push(r),r+=e[c].length,uf(n,e[c]);const a=T1.triangulate(n,s);for(let c=0;c<a.length;c+=3)o.push(a.slice(c,c+3));return o}}function hf(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function uf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Hi extends Te{constructor(t=new Wi([new bt(.5,.5),new bt(-.5,.5),new bt(-.5,-.5),new bt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],o=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];r(l)}this.setAttribute("position",new ne(s,3)),this.setAttribute("uv",new ne(o,2)),this.computeVertexNormals();function r(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:d-.1,M=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:E1;let _,v=!1,y,S,E,b;if(p){_=p.getSpacedPoints(h),v=!0,f=!1;const ft=p.isCatmullRomCurve3?p.closed:!1;y=p.computeFrenetFrames(h,ft),S=new L,E=new L,b=new L}f||(g=0,d=0,m=0,M=0);const T=a.extractPoints(l);let C=T.shape;const P=T.holes;if(!Ts.isClockWise(C)){C=C.reverse();for(let ft=0,dt=P.length;ft<dt;ft++){const mt=P[ft];Ts.isClockWise(mt)&&(P[ft]=mt.reverse())}}function N(ft){const mt=10000000000000001e-36;let gt=ft[0];for(let _t=1;_t<=ft.length;_t++){const Lt=_t%ft.length,Vt=ft[Lt],Wt=Vt.x-gt.x,le=Vt.y-gt.y,X=Wt*Wt+le*le,U=Math.max(Math.abs(Vt.x),Math.abs(Vt.y),Math.abs(gt.x),Math.abs(gt.y)),et=mt*U*U;if(X<=et){ft.splice(Lt,1),_t--;continue}gt=Vt}}N(C),P.forEach(N);const I=P.length,O=C;for(let ft=0;ft<I;ft++){const dt=P[ft];C=C.concat(dt)}function B(ft,dt,mt){return dt||Pe("ExtrudeGeometry: vec does not exist"),ft.clone().addScaledVector(dt,mt)}const V=C.length;function rt(ft,dt,mt){let gt,_t,Lt;const Vt=ft.x-dt.x,Wt=ft.y-dt.y,le=mt.x-ft.x,X=mt.y-ft.y,U=Vt*Vt+Wt*Wt,et=Vt*X-Wt*le;if(Math.abs(et)>Number.EPSILON){const A=Math.sqrt(U),w=Math.sqrt(le*le+X*X),H=dt.x-Wt/A,Y=dt.y+Vt/A,it=mt.x-X/w,yt=mt.y+le/w,Mt=((it-H)*X-(yt-Y)*le)/(Vt*X-Wt*le);gt=H+Vt*Mt-ft.x,_t=Y+Wt*Mt-ft.y;const ct=gt*gt+_t*_t;if(ct<=2)return new bt(gt,_t);Lt=Math.sqrt(ct/2)}else{let A=!1;Vt>Number.EPSILON?le>Number.EPSILON&&(A=!0):Vt<-Number.EPSILON?le<-Number.EPSILON&&(A=!0):Math.sign(Wt)===Math.sign(X)&&(A=!0),A?(gt=-Wt,_t=Vt,Lt=Math.sqrt(U)):(gt=Vt,_t=Wt,Lt=Math.sqrt(U/2))}return new bt(gt/Lt,_t/Lt)}const Q=[];for(let ft=0,dt=O.length,mt=dt-1,gt=ft+1;ft<dt;ft++,mt++,gt++)mt===dt&&(mt=0),gt===dt&&(gt=0),Q[ft]=rt(O[ft],O[mt],O[gt]);const j=[];let lt,Et=Q.concat();for(let ft=0,dt=I;ft<dt;ft++){const mt=P[ft];lt=[];for(let gt=0,_t=mt.length,Lt=_t-1,Vt=gt+1;gt<_t;gt++,Lt++,Vt++)Lt===_t&&(Lt=0),Vt===_t&&(Vt=0),lt[gt]=rt(mt[gt],mt[Lt],mt[Vt]);j.push(lt),Et=Et.concat(lt)}let W;if(g===0)W=Ts.triangulateShape(O,P);else{const ft=[],dt=[];for(let mt=0;mt<g;mt++){const gt=mt/g,_t=d*Math.cos(gt*Math.PI/2),Lt=m*Math.sin(gt*Math.PI/2)+M;for(let Vt=0,Wt=O.length;Vt<Wt;Vt++){const le=B(O[Vt],Q[Vt],Lt);tt(le.x,le.y,-_t),gt===0&&ft.push(le)}for(let Vt=0,Wt=I;Vt<Wt;Vt++){const le=P[Vt];lt=j[Vt];const X=[];for(let U=0,et=le.length;U<et;U++){const A=B(le[U],lt[U],Lt);tt(A.x,A.y,-_t),gt===0&&X.push(A)}gt===0&&dt.push(X)}}W=Ts.triangulateShape(ft,dt)}const at=W.length,xt=m+M;for(let ft=0;ft<V;ft++){const dt=f?B(C[ft],Et[ft],xt):C[ft];v?(E.copy(y.normals[0]).multiplyScalar(dt.x),S.copy(y.binormals[0]).multiplyScalar(dt.y),b.copy(_[0]).add(E).add(S),tt(b.x,b.y,b.z)):tt(dt.x,dt.y,0)}for(let ft=1;ft<=h;ft++)for(let dt=0;dt<V;dt++){const mt=f?B(C[dt],Et[dt],xt):C[dt];v?(E.copy(y.normals[ft]).multiplyScalar(mt.x),S.copy(y.binormals[ft]).multiplyScalar(mt.y),b.copy(_[ft]).add(E).add(S),tt(b.x,b.y,b.z)):tt(mt.x,mt.y,u/h*ft)}for(let ft=g-1;ft>=0;ft--){const dt=ft/g,mt=d*Math.cos(dt*Math.PI/2),gt=m*Math.sin(dt*Math.PI/2)+M;for(let _t=0,Lt=O.length;_t<Lt;_t++){const Vt=B(O[_t],Q[_t],gt);tt(Vt.x,Vt.y,u+mt)}for(let _t=0,Lt=P.length;_t<Lt;_t++){const Vt=P[_t];lt=j[_t];for(let Wt=0,le=Vt.length;Wt<le;Wt++){const X=B(Vt[Wt],lt[Wt],gt);v?tt(X.x,X.y+_[h-1].y,_[h-1].x+mt):tt(X.x,X.y,u+mt)}}}Tt(),G();function Tt(){const ft=s.length/3;if(f){let dt=0,mt=V*dt;for(let gt=0;gt<at;gt++){const _t=W[gt];Rt(_t[2]+mt,_t[1]+mt,_t[0]+mt)}dt=h+g*2,mt=V*dt;for(let gt=0;gt<at;gt++){const _t=W[gt];Rt(_t[0]+mt,_t[1]+mt,_t[2]+mt)}}else{for(let dt=0;dt<at;dt++){const mt=W[dt];Rt(mt[2],mt[1],mt[0])}for(let dt=0;dt<at;dt++){const mt=W[dt];Rt(mt[0]+V*h,mt[1]+V*h,mt[2]+V*h)}}n.addGroup(ft,s.length/3-ft,0)}function G(){const ft=s.length/3;let dt=0;J(O,dt),dt+=O.length;for(let mt=0,gt=P.length;mt<gt;mt++){const _t=P[mt];J(_t,dt),dt+=_t.length}n.addGroup(ft,s.length/3-ft,1)}function J(ft,dt){let mt=ft.length;for(;--mt>=0;){const gt=mt;let _t=mt-1;_t<0&&(_t=ft.length-1);for(let Lt=0,Vt=h+g*2;Lt<Vt;Lt++){const Wt=V*Lt,le=V*(Lt+1),X=dt+gt+Wt,U=dt+_t+Wt,et=dt+_t+le,A=dt+gt+le;wt(X,U,et,A)}}}function tt(ft,dt,mt){c.push(ft),c.push(dt),c.push(mt)}function Rt(ft,dt,mt){Pt(ft),Pt(dt),Pt(mt);const gt=s.length/3,_t=x.generateTopUV(n,s,gt-3,gt-2,gt-1);se(_t[0]),se(_t[1]),se(_t[2])}function wt(ft,dt,mt,gt){Pt(ft),Pt(dt),Pt(gt),Pt(dt),Pt(mt),Pt(gt);const _t=s.length/3,Lt=x.generateSideWallUV(n,s,_t-6,_t-3,_t-2,_t-1);se(Lt[0]),se(Lt[1]),se(Lt[3]),se(Lt[1]),se(Lt[2]),se(Lt[3])}function Pt(ft){s.push(c[ft*3+0]),s.push(c[ft*3+1]),s.push(c[ft*3+2])}function se(ft){o.push(ft.x),o.push(ft.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return A1(e,n,t)}static fromJSON(t,e){const n=[];for(let o=0,r=t.shapes.length;o<r;o++){const a=e[t.shapes[o]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new z0[s.type]().fromJSON(s)),new Hi(n,t.options)}}const E1={generateTopUV:function(i,t,e,n,s){const o=t[e*3],r=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new bt(o,r),new bt(a,c),new bt(l,h)]},generateSideWallUV:function(i,t,e,n,s,o){const r=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],m=t[s*3+2],M=t[o*3],g=t[o*3+1],p=t[o*3+2];return Math.abs(a-h)<Math.abs(r-l)?[new bt(r,1-c),new bt(l,1-u),new bt(f,1-m),new bt(M,1-p)]:[new bt(a,1-c),new bt(h,1-u),new bt(d,1-m),new bt(g,1-p)]}};function A1(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const o=i[n];e.shapes.push(o.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Sl extends pu{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Sl(t.radius,t.detail)}}class il extends Te{constructor(t=[new bt(0,-.5),new bt(.5,0),new bt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Se(s,0,Math.PI*2);const o=[],r=[],a=[],c=[],l=[],h=1/e,u=new L,f=new bt,d=new L,m=new L,M=new L;let g=0,p=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:g=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,d.x=p*1,d.y=-g,d.z=p*0,M.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(M.x,M.y,M.z);break;default:g=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=M.x,d.y+=M.y,d.z+=M.z,d.normalize(),c.push(d.x,d.y,d.z),M.copy(m)}for(let x=0;x<=e;x++){const _=n+x*h*s,v=Math.sin(_),y=Math.cos(_);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*v,u.y=t[S].y,u.z=t[S].x*y,r.push(u.x,u.y,u.z),f.x=x/e,f.y=S/(t.length-1),a.push(f.x,f.y);const E=c[3*S+0]*v,b=c[3*S+1],T=c[3*S+0]*y;l.push(E,b,T)}}for(let x=0;x<e;x++)for(let _=0;_<t.length-1;_++){const v=_+x*t.length,y=v,S=v+t.length,E=v+t.length+1,b=v+1;o.push(y,S,b),o.push(E,b,S)}this.setIndex(o),this.setAttribute("position",new ne(r,3)),this.setAttribute("uv",new ne(a,2)),this.setAttribute("normal",new ne(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new il(t.points,t.segments,t.phiStart,t.phiLength)}}class Zn extends Te{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const o=t/2,r=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,f=e/c,d=[],m=[],M=[],g=[];for(let p=0;p<h;p++){const x=p*f-r;for(let _=0;_<l;_++){const v=_*u-o;m.push(v,-x,0),M.push(0,0,1),g.push(_/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let x=0;x<a;x++){const _=x+l*p,v=x+l*(p+1),y=x+1+l*(p+1),S=x+1+l*p;d.push(_,v,S),d.push(v,y,S)}this.setIndex(d),this.setAttribute("position",new ne(m,3)),this.setAttribute("normal",new ne(M,3)),this.setAttribute("uv",new ne(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zn(t.width,t.height,t.widthSegments,t.heightSegments)}}class wl extends Te{constructor(t=.5,e=1,n=32,s=1,o=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:o,thetaLength:r},n=Math.max(3,n),s=Math.max(1,s);const a=[],c=[],l=[],h=[];let u=t;const f=(e-t)/s,d=new L,m=new bt;for(let M=0;M<=s;M++){for(let g=0;g<=n;g++){const p=o+g/n*r;d.x=u*Math.cos(p),d.y=u*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),m.x=(d.x/e+1)/2,m.y=(d.y/e+1)/2,h.push(m.x,m.y)}u+=f}for(let M=0;M<s;M++){const g=M*(n+1);for(let p=0;p<n;p++){const x=p+g,_=x,v=x+n+1,y=x+n+2,S=x+1;a.push(_,v,S),a.push(v,y,S)}}this.setIndex(a),this.setAttribute("position",new ne(c,3)),this.setAttribute("normal",new ne(l,3)),this.setAttribute("uv",new ne(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wl(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Tl extends Te{constructor(t=new Wi([new bt(0,.5),new bt(-.5,-.5),new bt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],o=[],r=[];let a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new ne(s,3)),this.setAttribute("normal",new ne(o,3)),this.setAttribute("uv",new ne(r,2));function l(h){const u=s.length/3,f=h.extractPoints(e);let d=f.shape;const m=f.holes;Ts.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,p=m.length;g<p;g++){const x=m[g];Ts.isClockWise(x)===!0&&(m[g]=x.reverse())}const M=Ts.triangulateShape(d,m);for(let g=0,p=m.length;g<p;g++){const x=m[g];d=d.concat(x)}for(let g=0,p=d.length;g<p;g++){const x=d[g];s.push(x.x,x.y,0),o.push(0,0,1),r.push(x.x,x.y)}for(let g=0,p=M.length;g<p;g++){const x=M[g],_=x[0]+u,v=x[1]+u,y=x[2]+u;n.push(_,v,y),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return C1(e,t)}static fromJSON(t,e){const n=[];for(let s=0,o=t.shapes.length;s<o;s++){const r=e[t.shapes[s]];n.push(r)}return new Tl(n,t.curveSegments)}}function C1(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}class ni extends Te{constructor(t=1,e=32,n=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(r+a,Math.PI);let l=0;const h=[],u=new L,f=new L,d=[],m=[],M=[],g=[];for(let p=0;p<=n;p++){const x=[],_=p/n,v=r+_*a,y=t*Math.cos(v),S=Math.sqrt(t*t-y*y);let E=0;p===0&&r===0?E=.5/e:p===n&&c===Math.PI&&(E=-.5/e);for(let b=0;b<=e;b++){const T=b/e,C=s+T*o;u.x=-S*Math.cos(C),u.y=y,u.z=S*Math.sin(C),m.push(u.x,u.y,u.z),f.copy(u).normalize(),M.push(f.x,f.y,f.z),g.push(T+E,1-_),x.push(l++)}h.push(x)}for(let p=0;p<n;p++)for(let x=0;x<e;x++){const _=h[p][x+1],v=h[p][x],y=h[p+1][x],S=h[p+1][x+1];(p!==0||r>0)&&d.push(_,v,S),(p!==n-1||c<Math.PI)&&d.push(v,y,S)}this.setIndex(d),this.setAttribute("position",new ne(m,3)),this.setAttribute("normal",new ne(M,3)),this.setAttribute("uv",new ne(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ni(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Cs extends Te{constructor(t=1,e=.4,n=12,s=48,o=Math.PI*2,r=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:o,thetaStart:r,thetaLength:a},n=Math.floor(n),s=Math.floor(s);const c=[],l=[],h=[],u=[],f=new L,d=new L,m=new L;for(let M=0;M<=n;M++){const g=r+M/n*a;for(let p=0;p<=s;p++){const x=p/s*o;d.x=(t+e*Math.cos(g))*Math.cos(x),d.y=(t+e*Math.cos(g))*Math.sin(x),d.z=e*Math.sin(g),l.push(d.x,d.y,d.z),f.x=t*Math.cos(x),f.y=t*Math.sin(x),m.subVectors(d,f).normalize(),h.push(m.x,m.y,m.z),u.push(p/s),u.push(M/n)}}for(let M=1;M<=n;M++)for(let g=1;g<=s;g++){const p=(s+1)*M+g-1,x=(s+1)*(M-1)+g-1,_=(s+1)*(M-1)+g,v=(s+1)*M+g;c.push(p,x,v),c.push(x,_,v)}this.setIndex(c),this.setAttribute("position",new ne(l,3)),this.setAttribute("normal",new ne(h,3)),this.setAttribute("uv",new ne(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Cs(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}function Mr(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];if(ff(s))s.isRenderTargetTexture?(fe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(ff(s[0])){const o=[];for(let r=0,a=s.length;r<a;r++)o[r]=s[r].clone();t[e][n]=o}else t[e][n]=s.slice();else t[e][n]=s}}return t}function jn(i){const t={};for(let e=0;e<i.length;e++){const n=Mr(i[e]);for(const s in n)t[s]=n[s]}return t}function ff(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function R1(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Zp(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ce.workingColorSpace}const vo={clone:Mr,merge:jn};var P1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,L1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ke extends Sa{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=P1,this.fragmentShader=L1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Mr(t.uniforms),this.uniformsGroups=R1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const n in t.uniforms){const s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Zt().setHex(s.value);break;case"v2":this.uniforms[n].value=new bt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new L().fromArray(s.value);break;case"v4":this.uniforms[n].value=new en().fromArray(s.value);break;case"m3":this.uniforms[n].value=new pe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ge().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class D1 extends ke{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class I1 extends Sa{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=fg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class N1 extends Sa{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const tc=new L,ec=new qe,Zi=new L;class Jp extends hi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=ss,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(tc,ec,Zi),Zi.x===1&&Zi.y===1&&Zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tc,ec,Zi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(tc,ec,Zi),Zi.x===1&&Zi.y===1&&Zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tc,ec,Zi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Bs=new L,df=new bt,pf=new bt;class bi extends Jp{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=U0*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(zl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return U0*2*Math.atan(Math.tan(zl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Bs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Bs.x,Bs.y).multiplyScalar(-t/Bs.z),Bs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Bs.x,Bs.y).multiplyScalar(-t/Bs.z)}getViewSize(t,e){return this.getViewBounds(t,df,pf),e.subVectors(pf,df)}setViewOffset(t,e,n,s,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(zl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;o+=r.offsetX*s/c,e-=r.offsetY*n/l,s*=r.width/c,n*=r.height/l}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class wa extends Jp{constructor(t=-1,e=1,n=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=n-t,r=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=l*this.view.offsetX,r=o+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class U1 extends Te{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}const Vo=-90,Go=1;class F1 extends hi{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new bi(Vo,Go,t,e);s.layers=this.layers,this.add(s);const o=new bi(Vo,Go,t,e);o.layers=this.layers,this.add(o);const r=new bi(Vo,Go,t,e);r.layers=this.layers,this.add(r);const a=new bi(Vo,Go,t,e);a.layers=this.layers,this.add(a);const c=new bi(Vo,Go,t,e);c.layers=this.layers,this.add(c);const l=new bi(Vo,Go,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,o,r,a,c]=e;for(const l of e)this.remove(l);if(t===ss)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===$c)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const M=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.generateMipmaps=M,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class z1 extends bi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class k1{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=O1.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function O1(){this._document.hidden===!1&&this.reset()}class Qp{static{Qp.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){const o=this.elements;return o[0]=t,o[2]=e,o[1]=n,o[3]=s,this}}function mf(i,t,e,n){const s=B1(n);switch(e){case wp:return i*t;case ru:return i*t/s.components*s.byteLength;case au:return i*t/s.components*s.byteLength;case yo:return i*t*2/s.components*s.byteLength;case cu:return i*t*2/s.components*s.byteLength;case Tp:return i*t*3/s.components*s.byteLength;case Gi:return i*t*4/s.components*s.byteLength;case lu:return i*t*4/s.components*s.byteLength;case Ic:case Nc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Uc:case Fc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case r0:case c0:return Math.max(i,16)*Math.max(t,8)/4;case o0:case a0:return Math.max(i,8)*Math.max(t,8)/2;case l0:case h0:case f0:case d0:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case u0:case Zc:case p0:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case m0:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case g0:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case v0:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case x0:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case M0:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case b0:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case y0:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case _0:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case S0:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case w0:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case T0:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case E0:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case A0:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case C0:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case R0:case P0:case L0:return Math.ceil(i/4)*Math.ceil(t/4)*16;case D0:case I0:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Jc:case N0:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function B1(i){switch(i){case yi:case bp:return{byteLength:1,components:1};case pa:case yp:case In:return{byteLength:2,components:1};case su:case ou:return{byteLength:2,components:4};case Ui:case iu:case Vi:return{byteLength:4,components:1};case _p:case Sp:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:nu}}));typeof window<"u"&&(window.__THREE__?fe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=nu);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function jp(){let i=null,t=!1,e=null,n=null;function s(o,r){n=i.requestAnimationFrame(s),e(o,r)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){i=o}}}function H1(i){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){const h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){const m=u[f],M=u[d];M.start<=m.start+m.count+1?m.count=Math.max(m.count,M.start+M.count-m.start):(++f,u[f]=M)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){const M=u[d];i.bufferSubData(l,M.start*h.BYTES_PER_ELEMENT,h,M.start,M.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function r(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:o,update:r}}var V1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,G1=`#ifdef USE_ALPHAHASH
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
#endif`,W1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,X1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Y1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,q1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,K1=`#ifdef USE_AOMAP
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
#endif`,Z1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,J1=`#ifdef USE_BATCHING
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
#endif`,Q1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,j1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ev=`#ifdef USE_IRIDESCENCE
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
#endif`,nv=`#ifdef USE_BUMPMAP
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
#endif`,iv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,sv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ov=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,av=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,cv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,lv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,hv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,uv=`#define PI 3.141592653589793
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
} // validated`,fv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,dv=`vec3 transformedNormal = objectNormal;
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
#endif`,pv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,mv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,gv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Mv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,bv=`#ifdef USE_ENVMAP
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
#endif`,yv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,_v=`#ifdef USE_ENVMAP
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
#endif`,Sv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wv=`#ifdef USE_ENVMAP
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
#endif`,Tv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ev=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Av=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rv=`#ifdef USE_GRADIENTMAP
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
}`,Pv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Lv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Dv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Iv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Nv=`#ifdef USE_ENVMAP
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
#endif`,Uv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Fv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,kv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ov=`PhysicalMaterial material;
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
#endif`,Bv=`uniform sampler2D dfgLUT;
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
}`,Hv=`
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
#endif`,Vv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Gv=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Wv=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,Xv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Yv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Zv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,jv=`#if defined( USE_POINTS_UV )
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
#endif`,$v=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,tx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ex=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,nx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ix=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sx=`#ifdef USE_MORPHTARGETS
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
#endif`,ox=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ax=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,cx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ux=`#ifdef USE_NORMALMAP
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
#endif`,fx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,dx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,px=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,mx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,xx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Mx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,yx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_x=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Sx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ex=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ax=`float getShadowMask() {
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
}`,Cx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Rx=`#ifdef USE_SKINNING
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
#endif`,Px=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Lx=`#ifdef USE_SKINNING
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
#endif`,Dx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ix=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Nx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ux=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Fx=`#ifdef USE_TRANSMISSION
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
#endif`,zx=`#ifdef USE_TRANSMISSION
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
#endif`,kx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ox=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Vx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gx=`uniform sampler2D t2D;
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
}`,Wx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Yx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kx=`#include <common>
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
}`,Zx=`#if DEPTH_PACKING == 3200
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
}`,Jx=`#define DISTANCE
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
}`,Qx=`#define DISTANCE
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
}`,jx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$x=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,t2=`uniform float scale;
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
}`,e2=`uniform vec3 diffuse;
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
}`,n2=`#include <common>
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
}`,i2=`uniform vec3 diffuse;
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
}`,s2=`#define LAMBERT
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
}`,o2=`#define LAMBERT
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
}`,r2=`#define MATCAP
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
}`,a2=`#define MATCAP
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
}`,c2=`#define NORMAL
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
}`,l2=`#define NORMAL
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
}`,h2=`#define PHONG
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
}`,u2=`#define PHONG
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
}`,f2=`#define STANDARD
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
}`,d2=`#define STANDARD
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
}`,p2=`#define TOON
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
}`,m2=`#define TOON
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
}`,g2=`uniform float size;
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
}`,v2=`uniform vec3 diffuse;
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
}`,x2=`#include <common>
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
}`,M2=`uniform vec3 color;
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
}`,b2=`uniform float rotation;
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
}`,y2=`uniform vec3 diffuse;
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
}`,be={alphahash_fragment:V1,alphahash_pars_fragment:G1,alphamap_fragment:W1,alphamap_pars_fragment:X1,alphatest_fragment:Y1,alphatest_pars_fragment:q1,aomap_fragment:K1,aomap_pars_fragment:Z1,batching_pars_vertex:J1,batching_vertex:Q1,begin_vertex:j1,beginnormal_vertex:$1,bsdfs:tv,iridescence_fragment:ev,bumpmap_pars_fragment:nv,clipping_planes_fragment:iv,clipping_planes_pars_fragment:sv,clipping_planes_pars_vertex:ov,clipping_planes_vertex:rv,color_fragment:av,color_pars_fragment:cv,color_pars_vertex:lv,color_vertex:hv,common:uv,cube_uv_reflection_fragment:fv,defaultnormal_vertex:dv,displacementmap_pars_vertex:pv,displacementmap_vertex:mv,emissivemap_fragment:gv,emissivemap_pars_fragment:vv,colorspace_fragment:xv,colorspace_pars_fragment:Mv,envmap_fragment:bv,envmap_common_pars_fragment:yv,envmap_pars_fragment:_v,envmap_pars_vertex:Sv,envmap_physical_pars_fragment:Nv,envmap_vertex:wv,fog_vertex:Tv,fog_pars_vertex:Ev,fog_fragment:Av,fog_pars_fragment:Cv,gradientmap_pars_fragment:Rv,lightmap_pars_fragment:Pv,lights_lambert_fragment:Lv,lights_lambert_pars_fragment:Dv,lights_pars_begin:Iv,lights_toon_fragment:Uv,lights_toon_pars_fragment:Fv,lights_phong_fragment:zv,lights_phong_pars_fragment:kv,lights_physical_fragment:Ov,lights_physical_pars_fragment:Bv,lights_fragment_begin:Hv,lights_fragment_maps:Vv,lights_fragment_end:Gv,lightprobes_pars_fragment:Wv,logdepthbuf_fragment:Xv,logdepthbuf_pars_fragment:Yv,logdepthbuf_pars_vertex:qv,logdepthbuf_vertex:Kv,map_fragment:Zv,map_pars_fragment:Jv,map_particle_fragment:Qv,map_particle_pars_fragment:jv,metalnessmap_fragment:$v,metalnessmap_pars_fragment:tx,morphinstance_vertex:ex,morphcolor_vertex:nx,morphnormal_vertex:ix,morphtarget_pars_vertex:sx,morphtarget_vertex:ox,normal_fragment_begin:rx,normal_fragment_maps:ax,normal_pars_fragment:cx,normal_pars_vertex:lx,normal_vertex:hx,normalmap_pars_fragment:ux,clearcoat_normal_fragment_begin:fx,clearcoat_normal_fragment_maps:dx,clearcoat_pars_fragment:px,iridescence_pars_fragment:mx,opaque_fragment:gx,packing:vx,premultiplied_alpha_fragment:xx,project_vertex:Mx,dithering_fragment:bx,dithering_pars_fragment:yx,roughnessmap_fragment:_x,roughnessmap_pars_fragment:Sx,shadowmap_pars_fragment:wx,shadowmap_pars_vertex:Tx,shadowmap_vertex:Ex,shadowmask_pars_fragment:Ax,skinbase_vertex:Cx,skinning_pars_vertex:Rx,skinning_vertex:Px,skinnormal_vertex:Lx,specularmap_fragment:Dx,specularmap_pars_fragment:Ix,tonemapping_fragment:Nx,tonemapping_pars_fragment:Ux,transmission_fragment:Fx,transmission_pars_fragment:zx,uv_pars_fragment:kx,uv_pars_vertex:Ox,uv_vertex:Bx,worldpos_vertex:Hx,background_vert:Vx,background_frag:Gx,backgroundCube_vert:Wx,backgroundCube_frag:Xx,cube_vert:Yx,cube_frag:qx,depth_vert:Kx,depth_frag:Zx,distance_vert:Jx,distance_frag:Qx,equirect_vert:jx,equirect_frag:$x,linedashed_vert:t2,linedashed_frag:e2,meshbasic_vert:n2,meshbasic_frag:i2,meshlambert_vert:s2,meshlambert_frag:o2,meshmatcap_vert:r2,meshmatcap_frag:a2,meshnormal_vert:c2,meshnormal_frag:l2,meshphong_vert:h2,meshphong_frag:u2,meshphysical_vert:f2,meshphysical_frag:d2,meshtoon_vert:p2,meshtoon_frag:m2,points_vert:g2,points_frag:v2,shadow_vert:x2,shadow_frag:M2,sprite_vert:b2,sprite_frag:y2},zt={common:{diffuse:{value:new Zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pe}},envmap:{envMap:{value:null},envMapRotation:{value:new pe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pe},normalScale:{value:new bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new L},probesMax:{value:new L},probesResolution:{value:new L}},points:{diffuse:{value:new Zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0},uvTransform:{value:new pe}},sprite:{diffuse:{value:new Zt(16777215)},opacity:{value:1},center:{value:new bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}}},ts={basic:{uniforms:jn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.fog]),vertexShader:be.meshbasic_vert,fragmentShader:be.meshbasic_frag},lambert:{uniforms:jn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new Zt(0)},envMapIntensity:{value:1}}]),vertexShader:be.meshlambert_vert,fragmentShader:be.meshlambert_frag},phong:{uniforms:jn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:be.meshphong_vert,fragmentShader:be.meshphong_frag},standard:{uniforms:jn([zt.common,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.roughnessmap,zt.metalnessmap,zt.fog,zt.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:be.meshphysical_vert,fragmentShader:be.meshphysical_frag},toon:{uniforms:jn([zt.common,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.gradientmap,zt.fog,zt.lights,{emissive:{value:new Zt(0)}}]),vertexShader:be.meshtoon_vert,fragmentShader:be.meshtoon_frag},matcap:{uniforms:jn([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,{matcap:{value:null}}]),vertexShader:be.meshmatcap_vert,fragmentShader:be.meshmatcap_frag},points:{uniforms:jn([zt.points,zt.fog]),vertexShader:be.points_vert,fragmentShader:be.points_frag},dashed:{uniforms:jn([zt.common,zt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:be.linedashed_vert,fragmentShader:be.linedashed_frag},depth:{uniforms:jn([zt.common,zt.displacementmap]),vertexShader:be.depth_vert,fragmentShader:be.depth_frag},normal:{uniforms:jn([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,{opacity:{value:1}}]),vertexShader:be.meshnormal_vert,fragmentShader:be.meshnormal_frag},sprite:{uniforms:jn([zt.sprite,zt.fog]),vertexShader:be.sprite_vert,fragmentShader:be.sprite_frag},background:{uniforms:{uvTransform:{value:new pe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:be.background_vert,fragmentShader:be.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pe}},vertexShader:be.backgroundCube_vert,fragmentShader:be.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:be.cube_vert,fragmentShader:be.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:be.equirect_vert,fragmentShader:be.equirect_frag},distance:{uniforms:jn([zt.common,zt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:be.distance_vert,fragmentShader:be.distance_frag},shadow:{uniforms:jn([zt.lights,zt.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:be.shadow_vert,fragmentShader:be.shadow_frag}};ts.physical={uniforms:jn([ts.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pe},clearcoatNormalScale:{value:new bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pe},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pe},transmissionSamplerSize:{value:new bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pe},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pe},anisotropyVector:{value:new bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pe}}]),vertexShader:be.meshphysical_vert,fragmentShader:be.meshphysical_frag};const nc={r:0,b:0,g:0},_2=new ge,$p=new pe;$p.set(-1,0,0,0,1,0,0,0,1);function S2(i,t,e,n,s,o){const r=new Zt(0);let a=s===!0?0:1,c,l,h=null,u=0,f=null;function d(x){let _=x.isScene===!0?x.background:null;if(_&&_.isTexture){const v=x.backgroundBlurriness>0;_=t.get(_,v)}return _}function m(x){let _=!1;const v=d(x);v===null?g(r,a):v&&v.isColor&&(g(v,1),_=!0);const y=i.xr.getEnvironmentBlendMode();y==="additive"?e.buffers.color.setClear(0,0,0,1,o):y==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(x,_){const v=d(_);v&&(v.isCubeTexture||v.mapping===_l)?(l===void 0&&(l=new Ht(new We(1,1,1),new ke({name:"BackgroundCubeMaterial",uniforms:Mr(ts.backgroundCube.uniforms),vertexShader:ts.backgroundCube.vertexShader,fragmentShader:ts.backgroundCube.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(y,S,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=v,l.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(_2.makeRotationFromEuler(_.backgroundRotation)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply($p),l.material.toneMapped=Ce.getTransfer(v.colorSpace)!==Oe,(h!==v||u!==v.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,u=v.version,f=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Ht(new Zn(2,2),new ke({name:"BackgroundMaterial",uniforms:Mr(ts.background.uniforms),vertexShader:ts.background.vertexShader,fragmentShader:ts.background.fragmentShader,side:js,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=Ce.getTransfer(v.colorSpace)!==Oe,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,f=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function g(x,_){x.getRGB(nc,Zp(i)),e.buffers.color.setClear(nc.r,nc.g,nc.b,_,o)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return r},setClearColor:function(x,_=1){r.set(x),a=_,g(r,a)},getClearAlpha:function(){return a},setClearAlpha:function(x){a=x,g(r,a)},render:m,addToRenderList:M,dispose:p}}function w2(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let o=s,r=!1;function a(P,z,N,I,O){let B=!1;const V=u(P,I,N,z);o!==V&&(o=V,l(o.object)),B=d(P,I,N,O),B&&m(P,I,N,O),O!==null&&t.update(O,i.ELEMENT_ARRAY_BUFFER),(B||r)&&(r=!1,v(P,z,N,I),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function c(){return i.createVertexArray()}function l(P){return i.bindVertexArray(P)}function h(P){return i.deleteVertexArray(P)}function u(P,z,N,I){const O=I.wireframe===!0;let B=n[z.id];B===void 0&&(B={},n[z.id]=B);const V=P.isInstancedMesh===!0?P.id:0;let rt=B[V];rt===void 0&&(rt={},B[V]=rt);let Q=rt[N.id];Q===void 0&&(Q={},rt[N.id]=Q);let j=Q[O];return j===void 0&&(j=f(c()),Q[O]=j),j}function f(P){const z=[],N=[],I=[];for(let O=0;O<e;O++)z[O]=0,N[O]=0,I[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:N,attributeDivisors:I,object:P,attributes:{},index:null}}function d(P,z,N,I){const O=o.attributes,B=z.attributes;let V=0;const rt=N.getAttributes();for(const Q in rt)if(rt[Q].location>=0){const lt=O[Q];let Et=B[Q];if(Et===void 0&&(Q==="instanceMatrix"&&P.instanceMatrix&&(Et=P.instanceMatrix),Q==="instanceColor"&&P.instanceColor&&(Et=P.instanceColor)),lt===void 0||lt.attribute!==Et||Et&&lt.data!==Et.data)return!0;V++}return o.attributesNum!==V||o.index!==I}function m(P,z,N,I){const O={},B=z.attributes;let V=0;const rt=N.getAttributes();for(const Q in rt)if(rt[Q].location>=0){let lt=B[Q];lt===void 0&&(Q==="instanceMatrix"&&P.instanceMatrix&&(lt=P.instanceMatrix),Q==="instanceColor"&&P.instanceColor&&(lt=P.instanceColor));const Et={};Et.attribute=lt,lt&&lt.data&&(Et.data=lt.data),O[Q]=Et,V++}o.attributes=O,o.attributesNum=V,o.index=I}function M(){const P=o.newAttributes;for(let z=0,N=P.length;z<N;z++)P[z]=0}function g(P){p(P,0)}function p(P,z){const N=o.newAttributes,I=o.enabledAttributes,O=o.attributeDivisors;N[P]=1,I[P]===0&&(i.enableVertexAttribArray(P),I[P]=1),O[P]!==z&&(i.vertexAttribDivisor(P,z),O[P]=z)}function x(){const P=o.newAttributes,z=o.enabledAttributes;for(let N=0,I=z.length;N<I;N++)z[N]!==P[N]&&(i.disableVertexAttribArray(N),z[N]=0)}function _(P,z,N,I,O,B,V){V===!0?i.vertexAttribIPointer(P,z,N,O,B):i.vertexAttribPointer(P,z,N,I,O,B)}function v(P,z,N,I){M();const O=I.attributes,B=N.getAttributes(),V=z.defaultAttributeValues;for(const rt in B){const Q=B[rt];if(Q.location>=0){let j=O[rt];if(j===void 0&&(rt==="instanceMatrix"&&P.instanceMatrix&&(j=P.instanceMatrix),rt==="instanceColor"&&P.instanceColor&&(j=P.instanceColor)),j!==void 0){const lt=j.normalized,Et=j.itemSize,W=t.get(j);if(W===void 0)continue;const at=W.buffer,xt=W.type,Tt=W.bytesPerElement,G=xt===i.INT||xt===i.UNSIGNED_INT||j.gpuType===iu;if(j.isInterleavedBufferAttribute){const J=j.data,tt=J.stride,Rt=j.offset;if(J.isInstancedInterleavedBuffer){for(let wt=0;wt<Q.locationSize;wt++)p(Q.location+wt,J.meshPerAttribute);P.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let wt=0;wt<Q.locationSize;wt++)g(Q.location+wt);i.bindBuffer(i.ARRAY_BUFFER,at);for(let wt=0;wt<Q.locationSize;wt++)_(Q.location+wt,Et/Q.locationSize,xt,lt,tt*Tt,(Rt+Et/Q.locationSize*wt)*Tt,G)}else{if(j.isInstancedBufferAttribute){for(let J=0;J<Q.locationSize;J++)p(Q.location+J,j.meshPerAttribute);P.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let J=0;J<Q.locationSize;J++)g(Q.location+J);i.bindBuffer(i.ARRAY_BUFFER,at);for(let J=0;J<Q.locationSize;J++)_(Q.location+J,Et/Q.locationSize,xt,lt,Et*Tt,Et/Q.locationSize*J*Tt,G)}}else if(V!==void 0){const lt=V[rt];if(lt!==void 0)switch(lt.length){case 2:i.vertexAttrib2fv(Q.location,lt);break;case 3:i.vertexAttrib3fv(Q.location,lt);break;case 4:i.vertexAttrib4fv(Q.location,lt);break;default:i.vertexAttrib1fv(Q.location,lt)}}}}x()}function y(){T();for(const P in n){const z=n[P];for(const N in z){const I=z[N];for(const O in I){const B=I[O];for(const V in B)h(B[V].object),delete B[V];delete I[O]}}delete n[P]}}function S(P){if(n[P.id]===void 0)return;const z=n[P.id];for(const N in z){const I=z[N];for(const O in I){const B=I[O];for(const V in B)h(B[V].object),delete B[V];delete I[O]}}delete n[P.id]}function E(P){for(const z in n){const N=n[z];for(const I in N){const O=N[I];if(O[P.id]===void 0)continue;const B=O[P.id];for(const V in B)h(B[V].object),delete B[V];delete O[P.id]}}}function b(P){for(const z in n){const N=n[z],I=P.isInstancedMesh===!0?P.id:0,O=N[I];if(O!==void 0){for(const B in O){const V=O[B];for(const rt in V)h(V[rt].object),delete V[rt];delete O[B]}delete N[I],Object.keys(N).length===0&&delete n[z]}}}function T(){C(),r=!0,o!==s&&(o=s,l(o.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:T,resetDefaultState:C,dispose:y,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:E,initAttributes:M,enableAttribute:g,disableUnusedAttributes:x}}function T2(i,t,e){let n;function s(c){n=c}function o(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function r(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function a(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let f=0;for(let d=0;d<h;d++)f+=l[d];e.update(f,n,1)}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a}function E2(i,t,e,n){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const E=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(E){return!(E!==Gi&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){const b=E===In&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==yi&&E!==Vi&&!b&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(fe("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&f===!1&&fe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),y=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:M,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:x,maxVaryings:_,maxFragmentUniforms:v,maxSamples:y,samples:S}}function A2(i){const t=this;let e=null,n=0,s=!1,o=!1;const r=new _s,a=new pe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const m=u.clippingPlanes,M=u.clipIntersection,g=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||o&&!g)o?h(null):l();else{const x=o?0:n,_=x*4;let v=p.clippingState||null;c.value=v,v=h(m,f,_,d);for(let y=0;y!==_;++y)v[y]=e[y];p.clippingState=v,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,m){const M=u!==null?u.length:0;let g=null;if(M!==0){if(g=c.value,m!==!0||g===null){const p=d+M*4,x=f.matrixWorldInverse;a.getNormalMatrix(x),(g===null||g.length<p)&&(g=new Float32Array(p));for(let _=0,v=d;_!==M;++_,v+=4)r.copy(u[_]).applyMatrix4(x,a),r.normal.toArray(g,v),g[v+3]=r.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,g}}const lr=4,C2=6,R2=20,P2=256,zr=new wa,gf=new Zt;let ch=null,lh=0,hh=0,uh=!1;const L2=new L,so=new L;class vf{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,s=100,o={}){const{size:r=256,position:a=L2}=o;ch=this._renderer.getRenderTarget(),lh=this._renderer.getActiveCubeFace(),hh=this._renderer.getActiveMipmapLevel(),uh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Mf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(ch,lh,hh),this._renderer.xr.enabled=uh,t.scissorTest=!1,Wo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===bo||t.mapping===vr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ch=this._renderer.getRenderTarget(),lh=this._renderer.getActiveCubeFace(),hh=this._renderer.getActiveMipmapLevel(),uh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Dn,minFilter:Dn,generateMipmaps:!1,type:In,format:Gi,colorSpace:Qc,depthBuffer:!1},s=xf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=xf(t,e,n);const{_lodMax:o}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=D2(o)),this._blurMaterial=N2(o,t,e),this._ggxMaterial=I2(o,t,e)}return s}_compileMaterial(t){const e=new Ht(new Te,t);this._renderer.compile(e,zr)}_sceneToCubeUV(t,e,n,s,o){const c=new bi(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(gf),u.toneMapping=as,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Ht(new We,new du({name:"PMREM.Background",side:ti,depthWrite:!1,depthTest:!1})));const M=this._backgroundBox,g=M.material;let p=!1;const x=t.background;x?x.isColor&&(g.color.copy(x),t.background=null,p=!0):(g.color.copy(gf),p=!0);for(let _=0;_<6;_++){const v=_%3;v===0?(c.up.set(0,l[_],0),c.position.set(o.x,o.y,o.z),c.lookAt(o.x+h[_],o.y,o.z)):v===1?(c.up.set(0,0,l[_]),c.position.set(o.x,o.y,o.z),c.lookAt(o.x,o.y+h[_],o.z)):(c.up.set(0,l[_],0),c.position.set(o.x,o.y,o.z),c.lookAt(o.x,o.y,o.z+h[_]));const y=this._cubeSize;Wo(s,v*y,_>2?y:0,y,y),u.setRenderTarget(s),p&&u.render(M,c),u.render(t,c)}u.toneMapping=d,u.autoClear=f,t.background=x}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===bo||t.mapping===vr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=bf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Mf());const o=s?this._cubemapMaterial:this._equirectMaterial,r=this._lodMeshes[0];r.material=o;const a=o.uniforms;a.envMap.value=t;const c=this._cubeSize;Wo(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(r,zr)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodMeshes.length;for(let o=1;o<s;o++)this._applyGGXFilter(t,o-1,o);e.autoClear=n}_applyGGXFilter(t,e,n){const s=this._renderer,o=this._pingPongRenderTarget,r=this._ggxMaterial,a=this._lodMeshes[n];a.material=r;const c=r.uniforms,l=n/(this._lodMeshes.length-1),h=e/(this._lodMeshes.length-1),u=Math.sqrt(l*l-h*h),f=l*1.25,d=u*f,{_lodMax:m}=this,M=this._sizeLods[n],g=3*M*(n>m-lr?n-m+lr:0),p=4*(this._cubeSize-M);c.envMap.value=t.texture,c.roughness.value=d,c.mipInt.value=m-e,Wo(o,g,p,3*M,2*M),s.setRenderTarget(o),s.render(a,zr),c.envMap.value=o.texture,c.roughness.value=0,c.mipInt.value=m-n,Wo(t,g,p,3*M,2*M),s.setRenderTarget(t),s.render(a,zr)}_blur(t,e,n,s){const o=this._pingPongRenderTarget,r=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(t,o,e,n,r),this._blurPass(o,t,n,n,r)}_blurPass(t,e,n,s,o){const r=this._renderer,a=this._blurMaterial,c=this._lodMeshes[s];c.material=a;const l=a.uniforms;l.envMap.value=t.texture,l.sigma.value=o,l.mipInt.value=this._lodMax-n;const h=this._sizeLods[s],u=3*h*(s>this._lodMax-lr?s-this._lodMax+lr:0),f=4*(this._cubeSize-h);Wo(e,u,f,3*h,2*h),r.setRenderTarget(e),r.render(c,zr)}}function D2(i){const t=[],e=[];let n=i;const s=i-lr+1+C2;for(let o=0;o<s;o++){const r=Math.pow(2,n);t.push(r);const a=1/(r-2),c=-a,l=1+a,h=[c,c,l,c,l,l,c,c,l,l,c,l],u=6,f=6,d=3,m=new Float32Array(d*f*u),M=new Float32Array(d*f*u);for(let p=0;p<u;p++){const x=p%3*2/3-1,_=p>2?0:-1,v=[x,_,0,x+2/3,_,0,x+2/3,_+1,0,x,_,0,x+2/3,_+1,0,x,_+1,0];m.set(v,d*f*p);for(let y=0;y<f;y++){const S=h[y*2]*2-1,E=h[y*2+1]*2-1;p===0?so.set(1,E,S):p===1?so.set(-S,1,-E):p===2?so.set(-S,E,1):p===3?so.set(-1,E,-S):p===4?so.set(-S,-1,E):so.set(S,E,-1),so.toArray(M,(p*f+y)*d)}}const g=new Te;g.setAttribute("position",new nn(m,d)),g.setAttribute("outputDirection",new nn(M,d)),e.push(new Ht(g,null)),n>lr&&n--}return{lodMeshes:e,sizeLods:t}}function xf(i,t,e){const n=new _n(i,t,e);return n.texture.mapping=_l,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Wo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function I2(i,t,e){return new ke({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:P2,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:El(),fragmentShader:`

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
		`,blending:rs,depthTest:!1,depthWrite:!1})}function N2(i,t,e){return new ke({name:"SphericalGaussianBlur",defines:{SAMPLES:R2,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:El(),fragmentShader:`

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
		`,blending:rs,depthTest:!1,depthWrite:!1})}function Mf(){return new ke({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:El(),fragmentShader:`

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
		`,blending:rs,depthTest:!1,depthWrite:!1})}function bf(){return new ke({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:El(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:rs,depthTest:!1,depthWrite:!1})}function El(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}class tm extends _n{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Fp(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new We(5,5,5),o=new ke({name:"CubemapFromEquirect",uniforms:Mr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ti,blending:rs});o.uniforms.tEquirect.value=e;const r=new Ht(s,o),a=e.minFilter;return e.minFilter===ws&&(e.minFilter=Dn),new F1(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,s);t.setRenderTarget(o)}}function U2(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?r(f):o(f)}function o(f){if(f&&f.isTexture){const d=f.mapping;if(d===Il||d===Nl)if(t.has(f)){const m=t.get(f).texture;return a(m,f.mapping)}else{const m=f.image;if(m&&m.height>0){const M=new tm(m.height);return M.fromEquirectangularTexture(i,f),t.set(f,M),f.addEventListener("dispose",l),a(M.texture,f.mapping)}else return null}}return f}function r(f){if(f&&f.isTexture){const d=f.mapping,m=d===Il||d===Nl,M=d===bo||d===vr;if(m||M){let g=e.get(f);const p=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return n===null&&(n=new vf(i)),g=m?n.fromEquirectangular(f,g):n.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),g.texture;if(g!==void 0)return g.texture;{const x=f.image;return m&&x&&x.height>0||M&&x&&c(x)?(n===null&&(n=new vf(i)),g=m?n.fromEquirectangular(f):n.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),f.addEventListener("dispose",h),g.texture):null}}}return f}function a(f,d){return d===Il?f.mapping=bo:d===Nl&&(f.mapping=vr),f}function c(f){let d=0;const m=6;for(let M=0;M<m;M++)f[M]!==void 0&&d++;return d===m}function l(f){const d=f.target;d.removeEventListener("dispose",l);const m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function h(f){const d=f.target;d.removeEventListener("dispose",h);const m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function F2(i){const t={};function e(n){if(t[n]!==void 0)return t[n];const s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&fr("WebGLRenderer: "+n+" extension not supported."),s}}}function z2(i,t,e,n){const s={},o=new WeakMap;function r(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const m in f.attributes)t.remove(f.attributes[m]);f.removeEventListener("dispose",r),delete s[f.id];const d=o.get(f);d&&(t.remove(d),o.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",r),s[f.id]=!0,e.memory.geometries++),f}function c(u){const f=u.attributes;for(const d in f)t.update(f[d],i.ARRAY_BUFFER)}function l(u){const f=[],d=u.index,m=u.attributes.position;let M=0;if(m===void 0)return;if(d!==null){const x=d.array;M=d.version;for(let _=0,v=x.length;_<v;_+=3){const y=x[_+0],S=x[_+1],E=x[_+2];f.push(y,S,S,E,E,y)}}else{const x=m.array;M=m.version;for(let _=0,v=x.length/3-1;_<v;_+=3){const y=_+0,S=_+1,E=_+2;f.push(y,S,S,E,E,y)}}const g=new(m.count>=65535?Ip:Dp)(f,1);g.version=M;const p=o.get(u);p&&t.remove(p),o.set(u,g)}function h(u){const f=o.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return o.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function k2(i,t,e){let n;function s(u){n=u}let o,r;function a(u){o=u.type,r=u.bytesPerElement}function c(u,f){i.drawElements(n,f,o,u*r),e.update(f,n,1)}function l(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,o,u*r,d),e.update(f,n,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,o,u,0,d);let M=0;for(let g=0;g<d;g++)M+=f[g];e.update(M,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function O2(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=a*(o/3);break;case i.LINES:e.lines+=a*(o/2);break;case i.LINE_STRIP:e.lines+=a*(o-1);break;case i.LINE_LOOP:e.lines+=a*o;break;case i.POINTS:e.points+=a*o;break;default:Pe("WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function B2(i,t,e){const n=new WeakMap,s=new en;function o(r,a,c){const l=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==u){let T=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",T)};f!==void 0&&f.texture.dispose();const d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,M=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let _=0;d===!0&&(_=1),m===!0&&(_=2),M===!0&&(_=3);let v=a.attributes.position.count*_,y=1;v>t.maxTextureSize&&(y=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);const S=new Float32Array(v*y*4*u),E=new Cp(S,v,y,u);E.type=Vi,E.needsUpdate=!0;const b=_*4;for(let C=0;C<u;C++){const P=g[C],z=p[C],N=x[C],I=v*y*4*C;for(let O=0;O<P.count;O++){const B=O*b;d===!0&&(s.fromBufferAttribute(P,O),S[I+B+0]=s.x,S[I+B+1]=s.y,S[I+B+2]=s.z,S[I+B+3]=0),m===!0&&(s.fromBufferAttribute(z,O),S[I+B+4]=s.x,S[I+B+5]=s.y,S[I+B+6]=s.z,S[I+B+7]=0),M===!0&&(s.fromBufferAttribute(N,O),S[I+B+8]=s.x,S[I+B+9]=s.y,S[I+B+10]=s.z,S[I+B+11]=N.itemSize===4?s.w:1)}}f={count:u,texture:E,size:new bt(v,y)},n.set(a,f),a.addEventListener("dispose",T)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let d=0;for(let M=0;M<l.length;M++)d+=l[M];const m=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:o}}function H2(i,t,e,n,s){let o=new WeakMap;function r(l){const h=s.render.frame,u=l.geometry,f=t.get(l,u);if(o.get(f)!==h&&(t.update(f),o.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),o.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),o.set(l,h))),l.isSkinnedMesh){const d=l.skeleton;o.get(d)!==h&&(d.update(),o.set(d,h))}return f}function a(){o=new WeakMap}function c(l){const h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:a}}const V2={[fp]:"LINEAR_TONE_MAPPING",[dp]:"REINHARD_TONE_MAPPING",[pp]:"CINEON_TONE_MAPPING",[mp]:"ACES_FILMIC_TONE_MAPPING",[vp]:"AGX_TONE_MAPPING",[xp]:"NEUTRAL_TONE_MAPPING",[gp]:"CUSTOM_TONE_MAPPING"};function G2(i,t,e,n,s,o){const r=new _n(t,e,{type:i,depthBuffer:s,stencilBuffer:o,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,c=null;const l=new Te;l.setAttribute("position",new ne([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new ne([0,2,0,0,2,0],2));const h=new D1({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ht(l,h),f=new wa(-1,1,1,-1,0,1);let d=null,m=null,M=!1,g,p=null,x=[],_=!1;this.setSize=function(v,y){r.setSize(v,y),a!==null&&a.setSize(v,y),c!==null&&c.setSize(v,y);for(let S=0;S<x.length;S++){const E=x[S];E.setSize&&E.setSize(v,y)}},this.setEffects=function(v){x=v,_=x.length>0&&x[0].isRenderPass===!0;const y=r.width,S=r.height;x.length>0&&a===null&&(a=new _n(y,S,{type:In,depthBuffer:!1,stencilBuffer:!1}),c=new _n(y,S,{type:In,depthBuffer:!1,stencilBuffer:!1}));for(let E=0;E<x.length;E++){const b=x[E];b.setSize&&b.setSize(y,S)}},this.begin=function(v,y){if(M||v.toneMapping===as&&x.length===0)return!1;if(p=y,y!==null){const S=y.width,E=y.height;(r.width!==S||r.height!==E)&&this.setSize(S,E)}return _===!1&&v.setRenderTarget(r),g=v.toneMapping,v.toneMapping=as,!0},this.hasRenderPass=function(){return _},this.end=function(v,y){v.toneMapping=g,M=!0;let S=r,E=a;for(let b=0;b<x.length;b++){const T=x[b];T.enabled!==!1&&(T.render(v,E,S,y),T.needsSwap!==!1&&(S=E,E=E===a?c:a))}if(d!==v.outputColorSpace||m!==v.toneMapping){d=v.outputColorSpace,m=v.toneMapping,h.defines={},Ce.getTransfer(d)===Oe&&(h.defines.SRGB_TRANSFER="");const b=V2[m];b&&(h.defines[b]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=S.texture,v.setRenderTarget(p),v.render(u,f),p=null,M=!1},this.isCompositing=function(){return M},this.dispose=function(){r.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),l.dispose(),h.dispose()}}const em=new Nn,B0=new _o(1,1),nm=new Cp,im=new Dg,sm=new Fp,yf=[],_f=[],Sf=new Float32Array(16),wf=new Float32Array(9),Tf=new Float32Array(4);function Tr(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let o=yf[s];if(o===void 0&&(o=new Float32Array(s),yf[s]=o),t!==0){n.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,i[r].toArray(o,a)}return o}function An(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Cn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Al(i,t){let e=_f[t];e===void 0&&(e=new Int32Array(t),_f[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function W2(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function X2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(An(e,t))return;i.uniform2fv(this.addr,t),Cn(e,t)}}function Y2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(An(e,t))return;i.uniform3fv(this.addr,t),Cn(e,t)}}function q2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(An(e,t))return;i.uniform4fv(this.addr,t),Cn(e,t)}}function K2(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(An(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Cn(e,t)}else{if(An(e,n))return;Tf.set(n),i.uniformMatrix2fv(this.addr,!1,Tf),Cn(e,n)}}function Z2(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(An(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Cn(e,t)}else{if(An(e,n))return;wf.set(n),i.uniformMatrix3fv(this.addr,!1,wf),Cn(e,n)}}function J2(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(An(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Cn(e,t)}else{if(An(e,n))return;Sf.set(n),i.uniformMatrix4fv(this.addr,!1,Sf),Cn(e,n)}}function Q2(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function j2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(An(e,t))return;i.uniform2iv(this.addr,t),Cn(e,t)}}function $2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(An(e,t))return;i.uniform3iv(this.addr,t),Cn(e,t)}}function tM(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(An(e,t))return;i.uniform4iv(this.addr,t),Cn(e,t)}}function eM(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function nM(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(An(e,t))return;i.uniform2uiv(this.addr,t),Cn(e,t)}}function iM(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(An(e,t))return;i.uniform3uiv(this.addr,t),Cn(e,t)}}function sM(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(An(e,t))return;i.uniform4uiv(this.addr,t),Cn(e,t)}}function oM(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_2D_SHADOW?(B0.compareFunction=e.isReversedDepthBuffer()?uu:hu,o=B0):o=em,e.setTexture2D(t||o,s)}function rM(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||im,s)}function aM(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||sm,s)}function cM(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||nm,s)}function lM(i){switch(i){case 5126:return W2;case 35664:return X2;case 35665:return Y2;case 35666:return q2;case 35674:return K2;case 35675:return Z2;case 35676:return J2;case 5124:case 35670:return Q2;case 35667:case 35671:return j2;case 35668:case 35672:return $2;case 35669:case 35673:return tM;case 5125:return eM;case 36294:return nM;case 36295:return iM;case 36296:return sM;case 35678:case 36198:case 36298:case 36306:case 35682:return oM;case 35679:case 36299:case 36307:return rM;case 35680:case 36300:case 36308:case 36293:return aM;case 36289:case 36303:case 36311:case 36292:return cM}}function hM(i,t){i.uniform1fv(this.addr,t)}function uM(i,t){const e=Tr(t,this.size,2);i.uniform2fv(this.addr,e)}function fM(i,t){const e=Tr(t,this.size,3);i.uniform3fv(this.addr,e)}function dM(i,t){const e=Tr(t,this.size,4);i.uniform4fv(this.addr,e)}function pM(i,t){const e=Tr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function mM(i,t){const e=Tr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function gM(i,t){const e=Tr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function vM(i,t){i.uniform1iv(this.addr,t)}function xM(i,t){i.uniform2iv(this.addr,t)}function MM(i,t){i.uniform3iv(this.addr,t)}function bM(i,t){i.uniform4iv(this.addr,t)}function yM(i,t){i.uniform1uiv(this.addr,t)}function _M(i,t){i.uniform2uiv(this.addr,t)}function SM(i,t){i.uniform3uiv(this.addr,t)}function wM(i,t){i.uniform4uiv(this.addr,t)}function TM(i,t,e){const n=this.cache,s=t.length,o=Al(e,s);An(n,o)||(i.uniform1iv(this.addr,o),Cn(n,o));let r;this.type===i.SAMPLER_2D_SHADOW?r=B0:r=em;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||r,o[a])}function EM(i,t,e){const n=this.cache,s=t.length,o=Al(e,s);An(n,o)||(i.uniform1iv(this.addr,o),Cn(n,o));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||im,o[r])}function AM(i,t,e){const n=this.cache,s=t.length,o=Al(e,s);An(n,o)||(i.uniform1iv(this.addr,o),Cn(n,o));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||sm,o[r])}function CM(i,t,e){const n=this.cache,s=t.length,o=Al(e,s);An(n,o)||(i.uniform1iv(this.addr,o),Cn(n,o));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||nm,o[r])}function RM(i){switch(i){case 5126:return hM;case 35664:return uM;case 35665:return fM;case 35666:return dM;case 35674:return pM;case 35675:return mM;case 35676:return gM;case 5124:case 35670:return vM;case 35667:case 35671:return xM;case 35668:case 35672:return MM;case 35669:case 35673:return bM;case 5125:return yM;case 36294:return _M;case 36295:return SM;case 36296:return wM;case 35678:case 36198:case 36298:case 36306:case 35682:return TM;case 35679:case 36299:case 36307:return EM;case 35680:case 36300:case 36308:case 36293:return AM;case 36289:case 36303:case 36311:case 36292:return CM}}class PM{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=lM(e.type)}}class LM{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=RM(e.type)}}class DM{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(t,e[a.id],n)}}}const fh=/(\w+)(\])?(\[|\.)?/g;function Ef(i,t){i.seq.push(t),i.map[t.id]=t}function IM(i,t,e){const n=i.name,s=n.length;for(fh.lastIndex=0;;){const o=fh.exec(n),r=fh.lastIndex;let a=o[1];const c=o[2]==="]",l=o[3];if(c&&(a=a|0),l===void 0||l==="["&&r+2===s){Ef(e,l===void 0?new PM(a,i,t):new LM(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new DM(a),Ef(e,u)),e=u}}}class zc{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const a=t.getActiveUniform(e,r),c=t.getUniformLocation(e,a.name);IM(a,c,this)}const s=[],o=[];for(const r of this.seq)r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(r):o.push(r);s.length>0&&(this.seq=s.concat(o))}setValue(t,e,n,s){const o=this.map[e];o!==void 0&&o.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let o=0,r=e.length;o!==r;++o){const a=e[o],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,o=t.length;s!==o;++s){const r=t[s];r.id in e&&n.push(r)}return n}}function Af(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const NM=37297;let UM=0;function FM(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=s;r<o;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}const Cf=new pe;function zM(i){Ce._getMatrix(Cf,Ce.workingColorSpace,i);const t=`mat3( ${Cf.elements.map(e=>e.toFixed(4))} )`;switch(Ce.getTransfer(i)){case jc:return[t,"LinearTransferOETF"];case Oe:return[t,"sRGBTransferOETF"];default:return fe("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Rf(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),o=(i.getShaderInfoLog(t)||"").trim();if(n&&o==="")return"";const r=/ERROR: 0:(\d+)/.exec(o);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+o+`

`+FM(i.getShaderSource(t),a)}else return o}function kM(i,t){const e=zM(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}const OM={[fp]:"Linear",[dp]:"Reinhard",[pp]:"Cineon",[mp]:"ACESFilmic",[vp]:"AgX",[xp]:"Neutral",[gp]:"Custom"};function BM(i,t){const e=OM[t];return e===void 0?(fe("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const ic=new L;function HM(){Ce.getLuminanceCoefficients(ic);const i=ic.x.toFixed(4),t=ic.y.toFixed(4),e=ic.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function VM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qr).join(`
`)}function GM(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function WM(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const o=i.getActiveAttrib(t,s),r=o.name;let a=1;o.type===i.FLOAT_MAT2&&(a=2),o.type===i.FLOAT_MAT3&&(a=3),o.type===i.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:i.getAttribLocation(t,r),locationSize:a}}return e}function Qr(i){return i!==""}function Pf(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Lf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const XM=/^[ \t]*#include +<([\w\d./]+)>/gm;function H0(i){return i.replace(XM,qM)}const YM=new Map;function qM(i,t){let e=be[t];if(e===void 0){const n=YM.get(t);if(n!==void 0)e=be[n],fe('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return H0(e)}const KM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Df(i){return i.replace(KM,ZM)}function ZM(i,t,e,n){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function If(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}const JM={[Dc]:"SHADOWMAP_TYPE_PCF",[Zr]:"SHADOWMAP_TYPE_VSM"};function QM(i){return JM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const jM={[bo]:"ENVMAP_TYPE_CUBE",[vr]:"ENVMAP_TYPE_CUBE",[_l]:"ENVMAP_TYPE_CUBE_UV"};function $M(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":jM[i.envMapMode]||"ENVMAP_TYPE_CUBE"}const t3={[vr]:"ENVMAP_MODE_REFRACTION"};function e3(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":t3[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const n3={[up]:"ENVMAP_BLENDING_MULTIPLY",[lg]:"ENVMAP_BLENDING_MIX",[hg]:"ENVMAP_BLENDING_ADD"};function i3(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":n3[i.combine]||"ENVMAP_BLENDING_NONE"}function s3(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function o3(i,t,e,n){const s=i.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const c=QM(e),l=$M(e),h=e3(e),u=i3(e),f=s3(e),d=VM(e),m=GM(o),M=s.createProgram();let g,p,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Qr).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Qr).join(`
`),p.length>0&&(p+=`
`)):(g=[If(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qr).join(`
`),p=[If(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==as?"#define TONE_MAPPING":"",e.toneMapping!==as?be.tonemapping_pars_fragment:"",e.toneMapping!==as?BM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",be.colorspace_pars_fragment,kM("linearToOutputTexel",e.outputColorSpace),HM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Qr).join(`
`)),r=H0(r),r=Pf(r,e),r=Lf(r,e),a=H0(a),a=Pf(a,e),a=Lf(a,e),r=Df(r),a=Df(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===wi?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===wi?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const _=x+g+r,v=x+p+a,y=Af(s,s.VERTEX_SHADER,_),S=Af(s,s.FRAGMENT_SHADER,v);s.attachShader(M,y),s.attachShader(M,S),e.index0AttributeName!==void 0?s.bindAttribLocation(M,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(M,0,"position"),s.linkProgram(M);function E(P){if(i.debug.checkShaderErrors){const z=s.getProgramInfoLog(M)||"",N=s.getShaderInfoLog(y)||"",I=s.getShaderInfoLog(S)||"",O=z.trim(),B=N.trim(),V=I.trim();let rt=!0,Q=!0;if(s.getProgramParameter(M,s.LINK_STATUS)===!1)if(rt=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,M,y,S);else{const j=Rf(s,y,"vertex"),lt=Rf(s,S,"fragment");Pe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(M,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+O+`
`+j+`
`+lt)}else O!==""?fe("WebGLProgram: Program Info Log:",O):(B===""||V==="")&&(Q=!1);Q&&(P.diagnostics={runnable:rt,programLog:O,vertexShader:{log:B,prefix:g},fragmentShader:{log:V,prefix:p}})}s.deleteShader(y),s.deleteShader(S),b=new zc(s,M),T=WM(s,M)}let b;this.getUniforms=function(){return b===void 0&&E(this),b};let T;this.getAttributes=function(){return T===void 0&&E(this),T};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(M,NM)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(M),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=UM++,this.cacheKey=t,this.usedTimes=1,this.program=M,this.vertexShader=y,this.fragmentShader=S,this}let r3=0;class a3{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){const s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new c3(t),e.set(t,n)),n}}class c3{constructor(t){this.id=r3++,this.code=t,this.usedTimes=0}}function l3(i){return i===yo||i===Zc||i===Jc}function h3(i,t,e,n,s,o){const r=new Rp,a=new a3,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer;let f=n.precision;const d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(b){return c.add(b),b===0?"uv":`uv${b}`}function M(b,T,C,P,z,N){const I=P.fog,O=z.geometry,B=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?P.environment:null,V=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,rt=t.get(b.envMap||B,V),Q=rt&&rt.mapping===_l?rt.image.height:null,j=d[b.type];b.precision!==null&&(f=n.getMaxPrecision(b.precision),f!==b.precision&&fe("WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));const lt=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,Et=lt!==void 0?lt.length:0;let W=0;O.morphAttributes.position!==void 0&&(W=1),O.morphAttributes.normal!==void 0&&(W=2),O.morphAttributes.color!==void 0&&(W=3);let at,xt,Tt,G;if(j){const Ke=ts[j];at=Ke.vertexShader,xt=Ke.fragmentShader}else{at=b.vertexShader,xt=b.fragmentShader;const Ke=a.getVertexShaderStage(b),Ue=a.getFragmentShaderStage(b);a.update(b,Ke,Ue),Tt=Ke.id,G=Ue.id}const J=i.getRenderTarget(),tt=i.state.buffers.depth.getReversed(),Rt=z.isInstancedMesh===!0,wt=z.isBatchedMesh===!0,Pt=!!b.map,se=!!b.matcap,ft=!!rt,dt=!!b.aoMap,mt=!!b.lightMap,gt=!!b.bumpMap&&b.wireframe===!1,_t=!!b.normalMap,Lt=!!b.displacementMap,Vt=!!b.emissiveMap,Wt=!!b.metalnessMap,le=!!b.roughnessMap,X=b.anisotropy>0,U=b.clearcoat>0,et=b.dispersion>0,A=b.retroreflectivity>0,w=b.iridescence>0,H=b.sheen>0,Y=b.transmission>0,it=X&&!!b.anisotropyMap,yt=U&&!!b.clearcoatMap,Mt=U&&!!b.clearcoatNormalMap,ct=U&&!!b.clearcoatRoughnessMap,ut=w&&!!b.iridescenceMap,At=w&&!!b.iridescenceThicknessMap,Gt=H&&!!b.sheenColorMap,Nt=H&&!!b.sheenRoughnessMap,Dt=!!b.specularMap,ee=!!b.specularColorMap,he=!!b.specularIntensityMap,ve=Y&&!!b.transmissionMap,Z=Y&&!!b.thicknessMap,Ut=!!b.gradientMap,vt=!!b.alphaMap,Ft=b.alphaTest>0,Bt=!!b.alphaHash,St=!!b.extensions;let ie=as;b.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(ie=i.toneMapping);const jt={shaderID:j,shaderType:b.type,shaderName:b.name,vertexShader:at,fragmentShader:xt,defines:b.defines,customVertexShaderID:Tt,customFragmentShaderID:G,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:wt,batchingColor:wt&&z._colorsTexture!==null,instancing:Rt,instancingColor:Rt&&z.instanceColor!==null,instancingMorph:Rt&&z.morphTexture!==null,outputColorSpace:J===null?i.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Ce.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:Pt,matcap:se,envMap:ft,envMapMode:ft&&rt.mapping,envMapCubeUVHeight:Q,aoMap:dt,lightMap:mt,bumpMap:gt,normalMap:_t,displacementMap:Lt,emissiveMap:Vt,normalMapObjectSpace:_t&&b.normalMapType===dg,normalMapTangentSpace:_t&&b.normalMapType===Bu,packedNormalMap:_t&&b.normalMapType===Bu&&l3(b.normalMap.format),metalnessMap:Wt,roughnessMap:le,anisotropy:X,anisotropyMap:it,clearcoat:U,clearcoatMap:yt,clearcoatNormalMap:Mt,clearcoatRoughnessMap:ct,dispersion:et,retroreflection:A,iridescence:w,iridescenceMap:ut,iridescenceThicknessMap:At,sheen:H,sheenColorMap:Gt,sheenRoughnessMap:Nt,specularMap:Dt,specularColorMap:ee,specularIntensityMap:he,transmission:Y,transmissionMap:ve,thicknessMap:Z,gradientMap:Ut,opaque:b.transparent===!1&&b.blending===oa&&b.alphaToCoverage===!1,alphaMap:vt,alphaTest:Ft,alphaHash:Bt,combine:b.combine,mapUv:Pt&&m(b.map.channel),aoMapUv:dt&&m(b.aoMap.channel),lightMapUv:mt&&m(b.lightMap.channel),bumpMapUv:gt&&m(b.bumpMap.channel),normalMapUv:_t&&m(b.normalMap.channel),displacementMapUv:Lt&&m(b.displacementMap.channel),emissiveMapUv:Vt&&m(b.emissiveMap.channel),metalnessMapUv:Wt&&m(b.metalnessMap.channel),roughnessMapUv:le&&m(b.roughnessMap.channel),anisotropyMapUv:it&&m(b.anisotropyMap.channel),clearcoatMapUv:yt&&m(b.clearcoatMap.channel),clearcoatNormalMapUv:Mt&&m(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ct&&m(b.clearcoatRoughnessMap.channel),iridescenceMapUv:ut&&m(b.iridescenceMap.channel),iridescenceThicknessMapUv:At&&m(b.iridescenceThicknessMap.channel),sheenColorMapUv:Gt&&m(b.sheenColorMap.channel),sheenRoughnessMapUv:Nt&&m(b.sheenRoughnessMap.channel),specularMapUv:Dt&&m(b.specularMap.channel),specularColorMapUv:ee&&m(b.specularColorMap.channel),specularIntensityMapUv:he&&m(b.specularIntensityMap.channel),transmissionMapUv:ve&&m(b.transmissionMap.channel),thicknessMapUv:Z&&m(b.thicknessMap.channel),alphaMapUv:vt&&m(b.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(_t||X),vertexNormals:!!O.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!O.attributes.uv&&(Pt||vt),fog:!!I,useFog:b.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||O.attributes.normal===void 0&&_t===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:tt,skinning:z.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:Et,morphTextureStride:W,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:N.length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:ie,decodeVideoTexture:Pt&&b.map.isVideoTexture===!0&&Ce.getTransfer(b.map.colorSpace)===Oe,decodeVideoTextureEmissive:Vt&&b.emissiveMap.isVideoTexture===!0&&Ce.getTransfer(b.emissiveMap.colorSpace)===Oe,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===fn,flipSided:b.side===ti,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:St&&b.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(St&&b.extensions.multiDraw===!0||wt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return jt.vertexUv1s=c.has(1),jt.vertexUv2s=c.has(2),jt.vertexUv3s=c.has(3),c.clear(),jt}function g(b){const T=[];if(b.shaderID?T.push(b.shaderID):(T.push(b.customVertexShaderID),T.push(b.customFragmentShaderID)),b.defines!==void 0)for(const C in b.defines)T.push(C),T.push(b.defines[C]);return b.isRawShaderMaterial===!1&&(p(T,b),x(T,b),T.push(i.outputColorSpace)),T.push(b.customProgramCacheKey),T.join()}function p(b,T){b.push(T.precision),b.push(T.outputColorSpace),b.push(T.envMapMode),b.push(T.envMapCubeUVHeight),b.push(T.mapUv),b.push(T.alphaMapUv),b.push(T.lightMapUv),b.push(T.aoMapUv),b.push(T.bumpMapUv),b.push(T.normalMapUv),b.push(T.displacementMapUv),b.push(T.emissiveMapUv),b.push(T.metalnessMapUv),b.push(T.roughnessMapUv),b.push(T.anisotropyMapUv),b.push(T.clearcoatMapUv),b.push(T.clearcoatNormalMapUv),b.push(T.clearcoatRoughnessMapUv),b.push(T.iridescenceMapUv),b.push(T.iridescenceThicknessMapUv),b.push(T.sheenColorMapUv),b.push(T.sheenRoughnessMapUv),b.push(T.specularMapUv),b.push(T.specularColorMapUv),b.push(T.specularIntensityMapUv),b.push(T.transmissionMapUv),b.push(T.thicknessMapUv),b.push(T.combine),b.push(T.fogExp2),b.push(T.sizeAttenuation),b.push(T.morphTargetsCount),b.push(T.morphAttributeCount),b.push(T.numSunLights),b.push(T.numDirLights),b.push(T.numPointLights),b.push(T.numSpotLights),b.push(T.numSpotLightMaps),b.push(T.numHemiLights),b.push(T.numRectAreaLights),b.push(T.numSunLightShadows),b.push(T.numDirLightShadows),b.push(T.numPointLightShadows),b.push(T.numSpotLightShadows),b.push(T.numSpotLightShadowsWithMaps),b.push(T.numLightProbes),b.push(T.shadowMapType),b.push(T.toneMapping),b.push(T.numClippingPlanes),b.push(T.numClipIntersection),b.push(T.depthPacking)}function x(b,T){r.disableAll(),T.instancing&&r.enable(0),T.instancingColor&&r.enable(1),T.instancingMorph&&r.enable(2),T.matcap&&r.enable(3),T.envMap&&r.enable(4),T.normalMapObjectSpace&&r.enable(5),T.normalMapTangentSpace&&r.enable(6),T.clearcoat&&r.enable(7),T.iridescence&&r.enable(8),T.alphaTest&&r.enable(9),T.vertexColors&&r.enable(10),T.vertexAlphas&&r.enable(11),T.vertexUv1s&&r.enable(12),T.vertexUv2s&&r.enable(13),T.vertexUv3s&&r.enable(14),T.vertexTangents&&r.enable(15),T.anisotropy&&r.enable(16),T.alphaHash&&r.enable(17),T.batching&&r.enable(18),T.dispersion&&r.enable(19),T.retroreflection&&r.enable(24),T.batchingColor&&r.enable(20),T.gradientMap&&r.enable(21),T.packedNormalMap&&r.enable(22),T.vertexNormals&&r.enable(23),b.push(r.mask),r.disableAll(),T.fog&&r.enable(0),T.useFog&&r.enable(1),T.flatShading&&r.enable(2),T.logarithmicDepthBuffer&&r.enable(3),T.reversedDepthBuffer&&r.enable(4),T.skinning&&r.enable(5),T.morphTargets&&r.enable(6),T.morphNormals&&r.enable(7),T.morphColors&&r.enable(8),T.premultipliedAlpha&&r.enable(9),T.shadowMapEnabled&&r.enable(10),T.doubleSided&&r.enable(11),T.flipSided&&r.enable(12),T.useDepthPacking&&r.enable(13),T.dithering&&r.enable(14),T.transmission&&r.enable(15),T.sheen&&r.enable(16),T.opaque&&r.enable(17),T.pointsUvs&&r.enable(18),T.decodeVideoTexture&&r.enable(19),T.decodeVideoTextureEmissive&&r.enable(20),T.alphaToCoverage&&r.enable(21),T.numLightProbeGrids>0&&r.enable(22),T.hasPositionAttribute&&r.enable(23),b.push(r.mask)}function _(b){const T=d[b.type];let C;if(T){const P=ts[T];C=vo.clone(P.uniforms)}else C=b.uniforms;return C}function v(b,T){let C=h.get(T);return C!==void 0?++C.usedTimes:(C=new o3(i,T,b,s),l.push(C),h.set(T,C)),C}function y(b){if(--b.usedTimes===0){const T=l.indexOf(b);l[T]=l[l.length-1],l.pop(),h.delete(b.cacheKey),b.destroy()}}function S(b){a.remove(b)}function E(){a.dispose()}return{getParameters:M,getProgramCacheKey:g,getUniforms:_,acquireProgram:v,releaseProgram:y,releaseShaderCache:S,programs:l,dispose:E}}function u3(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function n(r){i.delete(r)}function s(r,a,c){i.get(r)[a]=c}function o(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:o}}function f3(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Nf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Uf(){const i=[];let t=0;const e=[],n=[],s=[];function o(){t=0,e.length=0,n.length=0,s.length=0}function r(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,m,M,g,p){let x=i[t];return x===void 0?(x={id:f.id,object:f,geometry:d,material:m,materialVariant:r(f),groupOrder:M,renderOrder:f.renderOrder,z:g,group:p},i[t]=x):(x.id=f.id,x.object=f,x.geometry=d,x.material=m,x.materialVariant=r(f),x.groupOrder=M,x.renderOrder=f.renderOrder,x.z=g,x.group=p),t++,x}function c(f,d,m,M,g,p,x){x.reversedDepth===!0&&(g=-g);const _=a(f,d,m,M,g,p);m.transmission>0?n.push(_):m.transparent===!0?s.push(_):e.push(_)}function l(f,d,m,M,g,p){const x=a(f,d,m,M,g,p);m.transmission>0?n.unshift(x):m.transparent===!0?s.unshift(x):e.unshift(x)}function h(f,d){e.length>1&&e.sort(f||f3),n.length>1&&n.sort(d||Nf),s.length>1&&s.sort(d||Nf)}function u(){for(let f=t,d=i.length;f<d;f++){const m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:o,push:c,unshift:l,finish:u,sort:h}}function d3(){let i=new WeakMap;function t(n,s){const o=i.get(n);let r;return o===void 0?(r=new Uf,i.set(n,[r])):s>=o.length?(r=new Uf,o.push(r)):r=o[s],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function p3(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new L,color:new Zt};break;case"SpotLight":e={position:new L,direction:new L,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Zt,groundColor:new Zt};break;case"RectAreaLight":e={color:new Zt,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function m3(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let g3=0;function v3(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function x3(i){const t=new p3,e=m3(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new L);const s=new L,o=new ge,r=new ge;function a(l){let h=0,u=0,f=0;for(let z=0;z<9;z++)n.probe[z].set(0,0,0);let d=0,m=0,M=0,g=0,p=0,x=0,_=0,v=0,y=0,S=0,E=0,b=0,T=0,C=0;l.sort(v3);for(let z=0,N=l.length;z<N;z++){const I=l[z],O=I.color,B=I.intensity,V=I.distance;let rt=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===yo?rt=I.shadow.map.texture:rt=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=O.r*B,u+=O.g*B,f+=O.b*B;else if(I.isLightProbe){for(let Q=0;Q<9;Q++)n.probe[Q].addScaledVector(I.sh.coefficients[Q],B);C++}else if(I.isSunLight){const Q=t.get(I);if(Q.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const j=I.shadow,lt=e.get(I);lt.shadowIntensity=j.intensity,lt.shadowBias=j.bias,lt.shadowNormalBias=j.normalBias,lt.shadowRadius=j.radius,lt.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),n.sunShadow[m]=lt,n.sunShadowMap[m]=rt;const Et=j.getViewportCount();for(let W=0;W<Et;W++)n.sunShadowMatrix[M+W]=j.getMatrix(W),n.sunShadowCascade[M+W]=j._cascadeData[W];M+=Et,m++}n.sun[d]=Q,d++}else if(I.isDirectionalLight){const Q=t.get(I);if(Q.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const j=I.shadow,lt=e.get(I);lt.shadowIntensity=j.intensity,lt.shadowBias=j.bias,lt.shadowNormalBias=j.normalBias,lt.shadowRadius=j.radius,lt.shadowMapSize=j.mapSize,n.directionalShadow[g]=lt,n.directionalShadowMap[g]=rt,n.directionalShadowMatrix[g]=I.shadow.matrix,y++}n.directional[g]=Q,g++}else if(I.isSpotLight){const Q=t.get(I);Q.position.setFromMatrixPosition(I.matrixWorld),Q.color.copy(O).multiplyScalar(B),Q.distance=V,Q.coneCos=Math.cos(I.angle),Q.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),Q.decay=I.decay,n.spot[x]=Q;const j=I.shadow;if(I.map&&(n.spotLightMap[b]=I.map,b++,j.updateMatrices(I),I.castShadow&&T++),n.spotLightMatrix[x]=j.matrix,I.castShadow){const lt=e.get(I);lt.shadowIntensity=j.intensity,lt.shadowBias=j.bias,lt.shadowNormalBias=j.normalBias,lt.shadowRadius=j.radius,lt.shadowMapSize=j.mapSize,n.spotShadow[x]=lt,n.spotShadowMap[x]=rt,E++}x++}else if(I.isRectAreaLight){const Q=t.get(I);Q.color.copy(O).multiplyScalar(B),Q.halfWidth.set(I.width*.5,0,0),Q.halfHeight.set(0,I.height*.5,0),n.rectArea[_]=Q,_++}else if(I.isPointLight){const Q=t.get(I);if(Q.color.copy(I.color).multiplyScalar(I.intensity),Q.distance=I.distance,Q.decay=I.decay,I.castShadow){const j=I.shadow,lt=e.get(I);lt.shadowIntensity=j.intensity,lt.shadowBias=j.bias,lt.shadowNormalBias=j.normalBias,lt.shadowRadius=j.radius,lt.shadowMapSize=j.mapSize,lt.shadowCameraNear=j.camera.near,lt.shadowCameraFar=j.camera.far,n.pointShadow[p]=lt,n.pointShadowMap[p]=rt,n.pointShadowMatrix[p]=I.shadow.matrix,S++}n.point[p]=Q,p++}else if(I.isHemisphereLight){const Q=t.get(I);Q.skyColor.copy(I.color).multiplyScalar(B),Q.groundColor.copy(I.groundColor).multiplyScalar(B),n.hemi[v]=Q,v++}}_>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=zt.LTC_FLOAT_1,n.rectAreaLTC2=zt.LTC_FLOAT_2):(n.rectAreaLTC1=zt.LTC_HALF_1,n.rectAreaLTC2=zt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const P=n.hash;(P.sunLength!==d||P.directionalLength!==g||P.pointLength!==p||P.spotLength!==x||P.rectAreaLength!==_||P.hemiLength!==v||P.numSunShadows!==m||P.numDirectionalShadows!==y||P.numPointShadows!==S||P.numSpotShadows!==E||P.numSpotMaps!==b||P.numLightProbes!==C)&&(n.sun.length=d,n.directional.length=g,n.spot.length=x,n.rectArea.length=_,n.point.length=p,n.hemi.length=v,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.directionalShadowMatrix.length=y,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=E,n.spotShadowMap.length=E,n.spotLightMatrix.length=E+b-T,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=C,P.sunLength=d,P.directionalLength=g,P.pointLength=p,P.spotLength=x,P.rectAreaLength=_,P.hemiLength=v,P.numSunShadows=m,P.numDirectionalShadows=y,P.numPointShadows=S,P.numSpotShadows=E,P.numSpotMaps=b,P.numLightProbes=C,n.version=g3++)}function c(l,h){let u=0,f=0,d=0,m=0,M=0,g=0;const p=h.matrixWorldInverse;for(let x=0,_=l.length;x<_;x++){const v=l[x];if(v.isSunLight){const y=n.sun[u];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(p),u++}else if(v.isDirectionalLight){const y=n.directional[f];y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(p),f++}else if(v.isSpotLight){const y=n.spot[m];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(p),y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(p),m++}else if(v.isRectAreaLight){const y=n.rectArea[M];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(p),r.identity(),o.copy(v.matrixWorld),o.premultiply(p),r.extractRotation(o),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(r),y.halfHeight.applyMatrix4(r),M++}else if(v.isPointLight){const y=n.point[d];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(p),d++}else if(v.isHemisphereLight){const y=n.hemi[g];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(p),g++}}}return{setup:a,setupView:c,state:n}}function Ff(i){const t=new x3(i),e=[],n=[],s=[];function o(f){u.camera=f,e.length=0,n.length=0,s.length=0}function r(f){e.push(f)}function a(f){n.push(f)}function c(f){s.push(f)}function l(){t.setup(e)}function h(f){t.setupView(e,f)}const u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:o,state:u,setupLights:l,setupLightsView:h,pushLight:r,pushShadow:a,pushLightProbeGrid:c}}function M3(i){let t=new WeakMap;function e(s,o=0){const r=t.get(s);let a;return r===void 0?(a=new Ff(i),t.set(s,[a])):o>=r.length?(a=new Ff(i),r.push(a)):a=r[o],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const b3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,y3=`uniform sampler2D shadow_pass;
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
}`,_3=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],S3=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],zf=new ge,kr=new L,dh=new L;function w3(i,t,e){let n=new Up;const s=new bt,o=new bt,r=new en,a=new I1,c=new N1,l={},h=e.maxTextureSize,u={[js]:ti,[ti]:js,[fn]:fn},f=new ke({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new bt},radius:{value:4}},vertexShader:b3,fragmentShader:y3}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const m=new Te;m.setAttribute("position",new nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new Ht(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Dc;let p=this.type;this.render=function(S,E,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===Wm&&(fe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Dc);const T=i.getRenderTarget(),C=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),z=i.state;z.setBlending(rs),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const N=p!==this.type;N&&E.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(O=>O.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,O=S.length;I<O;I++){const B=S[I],V=B.shadow;if(V===void 0){fe("WebGLShadowMap:",B,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);const rt=V.getFrameExtents();s.multiply(rt),o.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(o.x=Math.floor(h/rt.x),s.x=o.x*rt.x,V.mapSize.x=o.x),s.y>h&&(o.y=Math.floor(h/rt.y),s.y=o.y*rt.y,V.mapSize.y=o.y));const Q=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=Q,V.map===null||N===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Zr){if(B.isPointLight){fe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new _n(s.x,s.y,{format:yo,type:In,minFilter:Dn,magFilter:Dn,generateMipmaps:!1}),V.map.texture.name=B.name+".shadowMap",V.map.depthTexture=new _o(s.x,s.y,Vi),V.map.depthTexture.name=B.name+".shadowMapDepth",V.map.depthTexture.format=Ls,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=vn,V.map.depthTexture.magFilter=vn}else B.isPointLight?(V.map=new tm(s.x),V.map.depthTexture=new Jg(s.x,Ui)):(V.map=new _n(s.x,s.y),V.map.depthTexture=new _o(s.x,s.y,Ui)),V.map.depthTexture.name=B.name+".shadowMap",V.map.depthTexture.format=Ls,this.type===Dc?(V.map.depthTexture.compareFunction=Q?uu:hu,V.map.depthTexture.minFilter=Dn,V.map.depthTexture.magFilter=Dn):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=vn,V.map.depthTexture.magFilter=vn);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);const j=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();B.isPointLight!==!0&&V.updateMatrices(B,b);for(let lt=0;lt<j;lt++){const Et=V.getCamera(lt);if(B.isPointLight){const W=V.camera,at=V.matrix,xt=B.distance||W.far;xt!==W.far&&(W.far=xt,W.updateProjectionMatrix()),kr.setFromMatrixPosition(B.matrixWorld),W.position.copy(kr),dh.copy(W.position),dh.add(_3[lt]),W.up.copy(S3[lt]),W.lookAt(dh),W.updateMatrixWorld(),at.makeTranslation(-kr.x,-kr.y,-kr.z),zf.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),V._frustum.setFromProjectionMatrix(zf,W.coordinateSystem,W.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,lt),i.clear();else{lt===0&&(i.setRenderTarget(V.map),i.clear());const W=V.getViewport(lt);r.set(o.x*W.x,o.y*W.y,o.x*W.z,o.y*W.w),z.viewport(r)}n=V.getFrustum(lt),v(E,b,Et,B,this.type)}V.isPointLightShadow!==!0&&this.type===Zr&&x(V,b),V.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(T,C,P)};function x(S,E){const b=t.update(M);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new _n(s.x,s.y,{format:yo,type:In}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),f.uniforms.shadow_pass.value=S.map.depthTexture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(E,null,b,f,M,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(E,null,b,d,M,null)}function _(S,E,b,T){let C=null;const P=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(P!==void 0)C=P;else if(C=b.isPointLight===!0?c:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){const z=C.uuid,N=E.uuid;let I=l[z];I===void 0&&(I={},l[z]=I);let O=I[N];O===void 0&&(O=C.clone(),I[N]=O,E.addEventListener("dispose",y)),C=O}if(C.visible=E.visible,C.wireframe=E.wireframe,T===Zr?C.side=E.shadowSide!==null?E.shadowSide:E.side:C.side=E.shadowSide!==null?E.shadowSide:u[E.side],C.alphaMap=E.alphaMap,C.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,C.map=E.map,C.clipShadows=E.clipShadows,C.clippingPlanes=E.clippingPlanes,C.clipIntersection=E.clipIntersection,C.displacementMap=E.displacementMap,C.displacementScale=E.displacementScale,C.displacementBias=E.displacementBias,C.wireframeLinewidth=E.wireframeLinewidth,C.linewidth=E.linewidth,b.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const z=i.properties.get(C);z.light=b}return C}function v(S,E,b,T,C){if(S.visible===!1)return;if(S.layers.test(E.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&C===Zr)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);const N=t.update(S),I=S.material;if(Array.isArray(I)){const O=N.groups;for(let B=0,V=O.length;B<V;B++){const rt=O[B],Q=I[rt.materialIndex];if(Q&&Q.visible){const j=_(S,Q,T,C);S.onBeforeShadow(i,S,E,b,N,j,rt),i.renderBufferDirect(b,null,N,j,S,rt),S.onAfterShadow(i,S,E,b,N,j,rt)}}}else if(I.visible){const O=_(S,I,T,C);S.onBeforeShadow(i,S,E,b,N,O,null),i.renderBufferDirect(b,null,N,O,S,null),S.onAfterShadow(i,S,E,b,N,O,null)}}const z=S.children;for(let N=0,I=z.length;N<I;N++)v(z[N],E,b,T,C)}function y(S){S.target.removeEventListener("dispose",y);for(const b in l){const T=l[b],C=S.target.uuid;C in T&&(T[C].dispose(),delete T[C])}}}function T3(i,t){function e(){let Z=!1;const Ut=new en;let vt=null;const Ft=new en(0,0,0,0);return{setMask:function(Bt){vt!==Bt&&!Z&&(i.colorMask(Bt,Bt,Bt,Bt),vt=Bt)},setLocked:function(Bt){Z=Bt},setClear:function(Bt,St,ie,jt,Ke){Ke===!0&&(Bt*=jt,St*=jt,ie*=jt),Ut.set(Bt,St,ie,jt),Ft.equals(Ut)===!1&&(i.clearColor(Bt,St,ie,jt),Ft.copy(Ut))},reset:function(){Z=!1,vt=null,Ft.set(-1,0,0,0)}}}function n(){let Z=!1,Ut=!1,vt=null,Ft=null,Bt=null;return{setReversed:function(St){if(Ut!==St){const ie=t.get("EXT_clip_control");St?ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.ZERO_TO_ONE_EXT):ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.NEGATIVE_ONE_TO_ONE_EXT),Ut=St;const jt=Bt;Bt=null,this.setClear(jt)}},getReversed:function(){return Ut},setTest:function(St){St?J(i.DEPTH_TEST):tt(i.DEPTH_TEST)},setMask:function(St){vt!==St&&!Z&&(i.depthMask(St),vt=St)},setFunc:function(St){if(Ut&&(St=Tg[St]),Ft!==St){switch(St){case Jh:i.depthFunc(i.NEVER);break;case Qh:i.depthFunc(i.ALWAYS);break;case jh:i.depthFunc(i.LESS);break;case da:i.depthFunc(i.LEQUAL);break;case $h:i.depthFunc(i.EQUAL);break;case t0:i.depthFunc(i.GEQUAL);break;case e0:i.depthFunc(i.GREATER);break;case n0:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ft=St}},setLocked:function(St){Z=St},setClear:function(St){Bt!==St&&(Bt=St,Ut&&(St=1-St),i.clearDepth(St))},reset:function(){Z=!1,vt=null,Ft=null,Bt=null,Ut=!1}}}function s(){let Z=!1,Ut=null,vt=null,Ft=null,Bt=null,St=null,ie=null,jt=null,Ke=null;return{setTest:function(Ue){Z||(Ue?J(i.STENCIL_TEST):tt(i.STENCIL_TEST))},setMask:function(Ue){Ut!==Ue&&!Z&&(i.stencilMask(Ue),Ut=Ue)},setFunc:function(Ue,Fi,qi){(vt!==Ue||Ft!==Fi||Bt!==qi)&&(i.stencilFunc(Ue,Fi,qi),vt=Ue,Ft=Fi,Bt=qi)},setOp:function(Ue,Fi,qi){(St!==Ue||ie!==Fi||jt!==qi)&&(i.stencilOp(Ue,Fi,qi),St=Ue,ie=Fi,jt=qi)},setLocked:function(Ue){Z=Ue},setClear:function(Ue){Ke!==Ue&&(i.clearStencil(Ue),Ke=Ue)},reset:function(){Z=!1,Ut=null,vt=null,Ft=null,Bt=null,St=null,ie=null,jt=null,Ke=null}}}const o=new e,r=new n,a=new s,c=new WeakMap,l=new WeakMap;let h={},u={},f={},d=new WeakMap,m=[],M=null,g=!1,p=null,x=null,_=null,v=null,y=null,S=null,E=null,b=new Zt(0,0,0),T=0,C=!1,P=null,z=null,N=null,I=null,O=null;const B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,rt=0;const Q=i.getParameter(i.VERSION);Q.indexOf("WebGL")!==-1?(rt=parseFloat(/^WebGL (\d)/.exec(Q)[1]),V=rt>=1):Q.indexOf("OpenGL ES")!==-1&&(rt=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),V=rt>=2);let j=null,lt={};const Et=i.getParameter(i.SCISSOR_BOX),W=i.getParameter(i.VIEWPORT),at=new en().fromArray(Et),xt=new en().fromArray(W);function Tt(Z,Ut,vt,Ft){const Bt=new Uint8Array(4),St=i.createTexture();i.bindTexture(Z,St),i.texParameteri(Z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ie=0;ie<vt;ie++)Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY?i.texImage3D(Ut,0,i.RGBA,1,1,Ft,0,i.RGBA,i.UNSIGNED_BYTE,Bt):i.texImage2D(Ut+ie,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Bt);return St}const G={};G[i.TEXTURE_2D]=Tt(i.TEXTURE_2D,i.TEXTURE_2D,1),G[i.TEXTURE_CUBE_MAP]=Tt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),G[i.TEXTURE_2D_ARRAY]=Tt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),G[i.TEXTURE_3D]=Tt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),J(i.DEPTH_TEST),r.setFunc(da),gt(!1),_t(zu),J(i.CULL_FACE),dt(rs);function J(Z){h[Z]!==!0&&(i.enable(Z),h[Z]=!0)}function tt(Z){h[Z]!==!1&&(i.disable(Z),h[Z]=!1)}function Rt(Z,Ut){return f[Z]!==Ut?(i.bindFramebuffer(Z,Ut),f[Z]=Ut,Z===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=Ut),Z===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=Ut),!0):!1}function wt(Z,Ut){let vt=m,Ft=!1;if(Z){vt=d.get(Ut),vt===void 0&&(vt=[],d.set(Ut,vt));const Bt=Z.textures;if(vt.length!==Bt.length||vt[0]!==i.COLOR_ATTACHMENT0){for(let St=0,ie=Bt.length;St<ie;St++)vt[St]=i.COLOR_ATTACHMENT0+St;vt.length=Bt.length,Ft=!0}}else vt[0]!==i.BACK&&(vt[0]=i.BACK,Ft=!0);Ft&&i.drawBuffers(vt)}function Pt(Z){return M!==Z?(i.useProgram(Z),M=Z,!0):!1}const se={[sr]:i.FUNC_ADD,[Ym]:i.FUNC_SUBTRACT,[qm]:i.FUNC_REVERSE_SUBTRACT};se[Km]=i.MIN,se[Zm]=i.MAX;const ft={[Jm]:i.ZERO,[Qm]:i.ONE,[jm]:i.SRC_COLOR,[lp]:i.SRC_ALPHA,[sg]:i.SRC_ALPHA_SATURATE,[ng]:i.DST_COLOR,[tg]:i.DST_ALPHA,[$m]:i.ONE_MINUS_SRC_COLOR,[hp]:i.ONE_MINUS_SRC_ALPHA,[ig]:i.ONE_MINUS_DST_COLOR,[eg]:i.ONE_MINUS_DST_ALPHA,[og]:i.CONSTANT_COLOR,[rg]:i.ONE_MINUS_CONSTANT_COLOR,[ag]:i.CONSTANT_ALPHA,[cg]:i.ONE_MINUS_CONSTANT_ALPHA};function dt(Z,Ut,vt,Ft,Bt,St,ie,jt,Ke,Ue){if(Z===rs){g===!0&&(tt(i.BLEND),g=!1);return}if(g===!1&&(J(i.BLEND),g=!0),Z!==Xm){if(Z!==p||Ue!==C){if((x!==sr||y!==sr)&&(i.blendEquation(i.FUNC_ADD),x=sr,y=sr),Ue)switch(Z){case oa:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zh:i.blendFunc(i.ONE,i.ONE);break;case ku:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ou:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Pe("WebGLState: Invalid blending: ",Z);break}else switch(Z){case oa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ku:Pe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ou:Pe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Pe("WebGLState: Invalid blending: ",Z);break}_=null,v=null,S=null,E=null,b.set(0,0,0),T=0,p=Z,C=Ue}return}Bt=Bt||Ut,St=St||vt,ie=ie||Ft,(Ut!==x||Bt!==y)&&(i.blendEquationSeparate(se[Ut],se[Bt]),x=Ut,y=Bt),(vt!==_||Ft!==v||St!==S||ie!==E)&&(i.blendFuncSeparate(ft[vt],ft[Ft],ft[St],ft[ie]),_=vt,v=Ft,S=St,E=ie),(jt.equals(b)===!1||Ke!==T)&&(i.blendColor(jt.r,jt.g,jt.b,Ke),b.copy(jt),T=Ke),p=Z,C=!1}function mt(Z,Ut){Z.side===fn?tt(i.CULL_FACE):J(i.CULL_FACE);let vt=Z.side===ti;Ut&&(vt=!vt),gt(vt),Z.blending===oa&&Z.transparent===!1?dt(rs):dt(Z.blending,Z.blendEquation,Z.blendSrc,Z.blendDst,Z.blendEquationAlpha,Z.blendSrcAlpha,Z.blendDstAlpha,Z.blendColor,Z.blendAlpha,Z.premultipliedAlpha),r.setFunc(Z.depthFunc),r.setTest(Z.depthTest),r.setMask(Z.depthWrite),o.setMask(Z.colorWrite);const Ft=Z.stencilWrite;a.setTest(Ft),Ft&&(a.setMask(Z.stencilWriteMask),a.setFunc(Z.stencilFunc,Z.stencilRef,Z.stencilFuncMask),a.setOp(Z.stencilFail,Z.stencilZFail,Z.stencilZPass)),Vt(Z.polygonOffset,Z.polygonOffsetFactor,Z.polygonOffsetUnits),Z.alphaToCoverage===!0?J(i.SAMPLE_ALPHA_TO_COVERAGE):tt(i.SAMPLE_ALPHA_TO_COVERAGE)}function gt(Z){P!==Z&&(Z?i.frontFace(i.CW):i.frontFace(i.CCW),P=Z)}function _t(Z){Z!==Vm?(J(i.CULL_FACE),Z!==z&&(Z===zu?i.cullFace(i.BACK):Z===Gm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):tt(i.CULL_FACE),z=Z}function Lt(Z){Z!==N&&(V&&i.lineWidth(Z),N=Z)}function Vt(Z,Ut,vt){Z?(J(i.POLYGON_OFFSET_FILL),(I!==Ut||O!==vt)&&(I=Ut,O=vt,r.getReversed()&&(Ut=-Ut),i.polygonOffset(Ut,vt))):tt(i.POLYGON_OFFSET_FILL)}function Wt(Z){Z?J(i.SCISSOR_TEST):tt(i.SCISSOR_TEST)}function le(Z){Z===void 0&&(Z=i.TEXTURE0+B-1),j!==Z&&(i.activeTexture(Z),j=Z)}function X(Z,Ut,vt){vt===void 0&&(j===null?vt=i.TEXTURE0+B-1:vt=j);let Ft=lt[vt];Ft===void 0&&(Ft={type:void 0,texture:void 0},lt[vt]=Ft),(Ft.type!==Z||Ft.texture!==Ut)&&(j!==vt&&(i.activeTexture(vt),j=vt),i.bindTexture(Z,Ut||G[Z]),Ft.type=Z,Ft.texture=Ut)}function U(){const Z=lt[j];Z!==void 0&&Z.type!==void 0&&(i.bindTexture(Z.type,null),Z.type=void 0,Z.texture=void 0)}function et(){try{i.compressedTexImage2D(...arguments)}catch(Z){Pe("WebGLState:",Z)}}function A(){try{i.compressedTexImage3D(...arguments)}catch(Z){Pe("WebGLState:",Z)}}function w(){try{i.texSubImage2D(...arguments)}catch(Z){Pe("WebGLState:",Z)}}function H(){try{i.texSubImage3D(...arguments)}catch(Z){Pe("WebGLState:",Z)}}function Y(){try{i.compressedTexSubImage2D(...arguments)}catch(Z){Pe("WebGLState:",Z)}}function it(){try{i.compressedTexSubImage3D(...arguments)}catch(Z){Pe("WebGLState:",Z)}}function yt(){try{i.texStorage2D(...arguments)}catch(Z){Pe("WebGLState:",Z)}}function Mt(){try{i.texStorage3D(...arguments)}catch(Z){Pe("WebGLState:",Z)}}function ct(){try{i.texImage2D(...arguments)}catch(Z){Pe("WebGLState:",Z)}}function ut(){try{i.texImage3D(...arguments)}catch(Z){Pe("WebGLState:",Z)}}function At(Z){return u[Z]!==void 0?u[Z]:i.getParameter(Z)}function Gt(Z,Ut){u[Z]!==Ut&&(i.pixelStorei(Z,Ut),u[Z]=Ut)}function Nt(Z){at.equals(Z)===!1&&(i.scissor(Z.x,Z.y,Z.z,Z.w),at.copy(Z))}function Dt(Z){xt.equals(Z)===!1&&(i.viewport(Z.x,Z.y,Z.z,Z.w),xt.copy(Z))}function ee(Z,Ut){let vt=l.get(Ut);vt===void 0&&(vt=new WeakMap,l.set(Ut,vt));let Ft=vt.get(Z);Ft===void 0&&(Ft=i.getUniformBlockIndex(Ut,Z.name),vt.set(Z,Ft))}function he(Z,Ut){const Ft=l.get(Ut).get(Z);c.get(Ut)!==Ft&&(i.uniformBlockBinding(Ut,Ft,Z.__bindingPointIndex),c.set(Ut,Ft))}function ve(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},j=null,lt={},f={},d=new WeakMap,m=[],M=null,g=!1,p=null,x=null,_=null,v=null,y=null,S=null,E=null,b=new Zt(0,0,0),T=0,C=!1,P=null,z=null,N=null,I=null,O=null,at.set(0,0,i.canvas.width,i.canvas.height),xt.set(0,0,i.canvas.width,i.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:J,disable:tt,bindFramebuffer:Rt,drawBuffers:wt,useProgram:Pt,setBlending:dt,setMaterial:mt,setFlipSided:gt,setCullFace:_t,setLineWidth:Lt,setPolygonOffset:Vt,setScissorTest:Wt,activeTexture:le,bindTexture:X,unbindTexture:U,compressedTexImage2D:et,compressedTexImage3D:A,texImage2D:ct,texImage3D:ut,pixelStorei:Gt,getParameter:At,updateUBOMapping:ee,uniformBlockBinding:he,texStorage2D:yt,texStorage3D:Mt,texSubImage2D:w,texSubImage3D:H,compressedTexSubImage2D:Y,compressedTexSubImage3D:it,scissor:Nt,viewport:Dt,reset:ve}}function E3(i,t,e,n,s,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new bt,h=new WeakMap,u=new Set;let f;const d=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(A,w){return m?new OffscreenCanvas(A,w):tl("canvas")}function g(A,w,H){let Y=1;const it=et(A);if((it.width>H||it.height>H)&&(Y=H/Math.max(it.width,it.height)),Y<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const yt=Math.floor(Y*it.width),Mt=Math.floor(Y*it.height);f===void 0&&(f=M(yt,Mt));const ct=w?M(yt,Mt):f;return ct.width=yt,ct.height=Mt,ct.getContext("2d").drawImage(A,0,0,yt,Mt),fe("WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+yt+"x"+Mt+")."),ct}else return"data"in A&&fe("WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),A;return A}function p(A){return A.generateMipmaps}function x(A){i.generateMipmap(A)}function _(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(A,w,H,Y,it,yt=!1){if(A!==null){if(i[A]!==void 0)return i[A];fe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Mt;Y&&(Mt=t.get("EXT_texture_norm16"),Mt||fe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ct=w;if(w===i.RED&&(H===i.FLOAT&&(ct=i.R32F),H===i.HALF_FLOAT&&(ct=i.R16F),H===i.UNSIGNED_BYTE&&(ct=i.R8),H===i.UNSIGNED_SHORT&&Mt&&(ct=Mt.R16_EXT),H===i.SHORT&&Mt&&(ct=Mt.R16_SNORM_EXT)),w===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(ct=i.R8UI),H===i.UNSIGNED_SHORT&&(ct=i.R16UI),H===i.UNSIGNED_INT&&(ct=i.R32UI),H===i.BYTE&&(ct=i.R8I),H===i.SHORT&&(ct=i.R16I),H===i.INT&&(ct=i.R32I)),w===i.RG&&(H===i.FLOAT&&(ct=i.RG32F),H===i.HALF_FLOAT&&(ct=i.RG16F),H===i.UNSIGNED_BYTE&&(ct=i.RG8),H===i.UNSIGNED_SHORT&&Mt&&(ct=Mt.RG16_EXT),H===i.SHORT&&Mt&&(ct=Mt.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(ct=i.RG8UI),H===i.UNSIGNED_SHORT&&(ct=i.RG16UI),H===i.UNSIGNED_INT&&(ct=i.RG32UI),H===i.BYTE&&(ct=i.RG8I),H===i.SHORT&&(ct=i.RG16I),H===i.INT&&(ct=i.RG32I)),w===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(ct=i.RGB8UI),H===i.UNSIGNED_SHORT&&(ct=i.RGB16UI),H===i.UNSIGNED_INT&&(ct=i.RGB32UI),H===i.BYTE&&(ct=i.RGB8I),H===i.SHORT&&(ct=i.RGB16I),H===i.INT&&(ct=i.RGB32I)),w===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(ct=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(ct=i.RGBA16UI),H===i.UNSIGNED_INT&&(ct=i.RGBA32UI),H===i.BYTE&&(ct=i.RGBA8I),H===i.SHORT&&(ct=i.RGBA16I),H===i.INT&&(ct=i.RGBA32I)),w===i.RGB&&(H===i.UNSIGNED_SHORT&&Mt&&(ct=Mt.RGB16_EXT),H===i.SHORT&&Mt&&(ct=Mt.RGB16_SNORM_EXT),H===i.UNSIGNED_INT_5_9_9_9_REV&&(ct=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(ct=i.R11F_G11F_B10F)),w===i.RGBA){const ut=yt?jc:Ce.getTransfer(it);H===i.FLOAT&&(ct=i.RGBA32F),H===i.HALF_FLOAT&&(ct=i.RGBA16F),H===i.UNSIGNED_BYTE&&(ct=ut===Oe?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT&&Mt&&(ct=Mt.RGBA16_EXT),H===i.SHORT&&Mt&&(ct=Mt.RGBA16_SNORM_EXT),H===i.UNSIGNED_SHORT_4_4_4_4&&(ct=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(ct=i.RGB5_A1)}return(ct===i.R16F||ct===i.R32F||ct===i.RG16F||ct===i.RG32F||ct===i.RGBA16F||ct===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ct}function y(A,w){let H;return A?w===null||w===Ui||w===ma?H=i.DEPTH24_STENCIL8:w===Vi?H=i.DEPTH32F_STENCIL8:w===pa&&(H=i.DEPTH24_STENCIL8,fe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Ui||w===ma?H=i.DEPTH_COMPONENT24:w===Vi?H=i.DEPTH_COMPONENT32F:w===pa&&(H=i.DEPTH_COMPONENT16),H}function S(A,w){return p(A)===!0||A.isFramebufferTexture&&A.minFilter!==vn&&A.minFilter!==Dn?Math.log2(Math.max(w.width,w.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?w.mipmaps.length:1}function E(A){const w=A.target;w.removeEventListener("dispose",E),T(w),w.isVideoTexture&&h.delete(w),w.isHTMLTexture&&u.delete(w)}function b(A){const w=A.target;w.removeEventListener("dispose",b),P(w)}function T(A){const w=n.get(A);if(w.__webglInit===void 0)return;const H=A.source,Y=d.get(H);if(Y){const it=Y[w.__cacheKey];it.usedTimes--,it.usedTimes===0&&C(A),Object.keys(Y).length===0&&d.delete(H)}n.remove(A)}function C(A){const w=n.get(A);i.deleteTexture(w.__webglTexture);const H=A.source,Y=d.get(H);delete Y[w.__cacheKey],r.memory.textures--}function P(A){const w=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(w.__webglFramebuffer[Y]))for(let it=0;it<w.__webglFramebuffer[Y].length;it++)i.deleteFramebuffer(w.__webglFramebuffer[Y][it]);else i.deleteFramebuffer(w.__webglFramebuffer[Y]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[Y])}else{if(Array.isArray(w.__webglFramebuffer))for(let Y=0;Y<w.__webglFramebuffer.length;Y++)i.deleteFramebuffer(w.__webglFramebuffer[Y]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let Y=0;Y<w.__webglColorRenderbuffer.length;Y++)w.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[Y]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const H=A.textures;for(let Y=0,it=H.length;Y<it;Y++){const yt=n.get(H[Y]);yt.__webglTexture&&(i.deleteTexture(yt.__webglTexture),r.memory.textures--),n.remove(H[Y])}n.remove(A)}let z=0;function N(){z=0}function I(){return z}function O(A){z=A}function B(){const A=z;return A>=s.maxTextures&&fe("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),z+=1,A}function V(A){const w=[];return w.push(A.wrapS),w.push(A.wrapT),w.push(A.wrapR||0),w.push(A.magFilter),w.push(A.minFilter),w.push(A.anisotropy),w.push(A.internalFormat),w.push(A.format),w.push(A.type),w.push(A.generateMipmaps),w.push(A.premultiplyAlpha),w.push(A.flipY),w.push(A.unpackAlignment),w.push(A.colorSpace),w.join()}function rt(A,w){const H=n.get(A);if(A.isVideoTexture&&X(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&H.__version!==A.version){const Y=A.image;if(Y===null)fe("WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)fe("WebGLRenderer: Texture marked for update but image is incomplete");else{tt(H,A,w);return}}else A.isExternalTexture&&(H.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+w)}function Q(A,w){const H=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&H.__version!==A.version){tt(H,A,w);return}else A.isExternalTexture&&(H.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+w)}function j(A,w){const H=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&H.__version!==A.version){tt(H,A,w);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+w)}function lt(A,w){const H=n.get(A);if(A.isCubeDepthTexture!==!0&&A.version>0&&H.__version!==A.version){Rt(H,A,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+w)}const Et={[i0]:i.REPEAT,[is]:i.CLAMP_TO_EDGE,[s0]:i.MIRRORED_REPEAT},W={[vn]:i.NEAREST,[ug]:i.NEAREST_MIPMAP_NEAREST,[Ia]:i.NEAREST_MIPMAP_LINEAR,[Dn]:i.LINEAR,[Ul]:i.LINEAR_MIPMAP_NEAREST,[ws]:i.LINEAR_MIPMAP_LINEAR},at={[mg]:i.NEVER,[bg]:i.ALWAYS,[gg]:i.LESS,[hu]:i.LEQUAL,[vg]:i.EQUAL,[uu]:i.GEQUAL,[xg]:i.GREATER,[Mg]:i.NOTEQUAL};function xt(A,w){if(w.type===Vi&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===Dn||w.magFilter===Ul||w.magFilter===Ia||w.magFilter===ws||w.minFilter===Dn||w.minFilter===Ul||w.minFilter===Ia||w.minFilter===ws)&&fe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,Et[w.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,Et[w.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,Et[w.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,W[w.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,W[w.minFilter]),w.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,at[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===vn||w.minFilter!==Ia&&w.minFilter!==ws||w.type===Vi&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const H=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Tt(A,w){let H=!1;A.__webglInit===void 0&&(A.__webglInit=!0,w.addEventListener("dispose",E));const Y=w.source;let it=d.get(Y);it===void 0&&(it={},d.set(Y,it));const yt=V(w);if(yt!==A.__cacheKey){it[yt]===void 0&&(it[yt]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,H=!0),it[yt].usedTimes++;const Mt=it[A.__cacheKey];Mt!==void 0&&(it[A.__cacheKey].usedTimes--,Mt.usedTimes===0&&C(w)),A.__cacheKey=yt,A.__webglTexture=it[yt].texture}return H}function G(A,w,H){return Math.floor(Math.floor(A/H)/w)}function J(A,w,H,Y){const yt=A.updateRanges;if(yt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,H,Y,w.data);else{yt.sort((Gt,Nt)=>Gt.start-Nt.start);let Mt=0;for(let Gt=1;Gt<yt.length;Gt++){const Nt=yt[Mt],Dt=yt[Gt],ee=Nt.start+Nt.count,he=G(Dt.start,w.width,4),ve=G(Nt.start,w.width,4);Dt.start<=ee+1&&he===ve&&G(Dt.start+Dt.count-1,w.width,4)===he?Nt.count=Math.max(Nt.count,Dt.start+Dt.count-Nt.start):(++Mt,yt[Mt]=Dt)}yt.length=Mt+1;const ct=e.getParameter(i.UNPACK_ROW_LENGTH),ut=e.getParameter(i.UNPACK_SKIP_PIXELS),At=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let Gt=0,Nt=yt.length;Gt<Nt;Gt++){const Dt=yt[Gt],ee=Math.floor(Dt.start/4),he=Math.ceil(Dt.count/4),ve=ee%w.width,Z=Math.floor(ee/w.width),Ut=he,vt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ve),e.pixelStorei(i.UNPACK_SKIP_ROWS,Z),e.texSubImage2D(i.TEXTURE_2D,0,ve,Z,Ut,vt,H,Y,w.data)}A.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,ct),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ut),e.pixelStorei(i.UNPACK_SKIP_ROWS,At)}}function tt(A,w,H){let Y=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(Y=i.TEXTURE_3D);const it=Tt(A,w),yt=w.source;e.bindTexture(Y,A.__webglTexture,i.TEXTURE0+H);const Mt=n.get(yt);if(yt.version!==Mt.__version||it===!0){if(e.activeTexture(i.TEXTURE0+H),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){const vt=Ce.getPrimaries(Ce.workingColorSpace),Ft=w.colorSpace===Ss?null:Ce.getPrimaries(w.colorSpace),Bt=w.colorSpace===Ss||vt===Ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt)}e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let ut=g(w.image,!1,s.maxTextureSize);ut=U(w,ut);const At=o.convert(w.format,w.colorSpace),Gt=o.convert(w.type);let Nt=v(w.internalFormat,At,Gt,w.normalized,w.colorSpace,w.isVideoTexture);xt(Y,w);let Dt;const ee=w.mipmaps,he=w.isVideoTexture!==!0,ve=Mt.__version===void 0||it===!0,Z=yt.dataReady,Ut=S(w,ut);if(w.isDepthTexture)Nt=y(w.format===po,w.type),ve&&(he?e.texStorage2D(i.TEXTURE_2D,1,Nt,ut.width,ut.height):e.texImage2D(i.TEXTURE_2D,0,Nt,ut.width,ut.height,0,At,Gt,null));else if(w.isDataTexture)if(ee.length>0){he&&ve&&e.texStorage2D(i.TEXTURE_2D,Ut,Nt,ee[0].width,ee[0].height);for(let vt=0,Ft=ee.length;vt<Ft;vt++)Dt=ee[vt],he?Z&&e.texSubImage2D(i.TEXTURE_2D,vt,0,0,Dt.width,Dt.height,At,Gt,Dt.data):e.texImage2D(i.TEXTURE_2D,vt,Nt,Dt.width,Dt.height,0,At,Gt,Dt.data);w.generateMipmaps=!1}else he?(ve&&e.texStorage2D(i.TEXTURE_2D,Ut,Nt,ut.width,ut.height),Z&&J(w,ut,At,Gt)):e.texImage2D(i.TEXTURE_2D,0,Nt,ut.width,ut.height,0,At,Gt,ut.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){he&&ve&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ut,Nt,ee[0].width,ee[0].height,ut.depth);for(let vt=0,Ft=ee.length;vt<Ft;vt++)if(Dt=ee[vt],w.format!==Gi)if(At!==null)if(he){if(Z)if(w.layerUpdates.size>0){const Bt=mf(Dt.width,Dt.height,w.format,w.type);for(const St of w.layerUpdates){const ie=Dt.data.subarray(St*Bt/Dt.data.BYTES_PER_ELEMENT,(St+1)*Bt/Dt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,vt,0,0,St,Dt.width,Dt.height,1,At,ie)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,vt,0,0,0,Dt.width,Dt.height,ut.depth,At,Dt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,vt,Nt,Dt.width,Dt.height,ut.depth,0,Dt.data,0,0);else fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else he?Z&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,vt,0,0,0,Dt.width,Dt.height,ut.depth,At,Gt,Dt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,vt,Nt,Dt.width,Dt.height,ut.depth,0,At,Gt,Dt.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{he&&ve&&e.texStorage2D(i.TEXTURE_2D,Ut,Nt,ee[0].width,ee[0].height);for(let vt=0,Ft=ee.length;vt<Ft;vt++)Dt=ee[vt],w.format!==Gi?At!==null?he?Z&&e.compressedTexSubImage2D(i.TEXTURE_2D,vt,0,0,Dt.width,Dt.height,At,Dt.data):e.compressedTexImage2D(i.TEXTURE_2D,vt,Nt,Dt.width,Dt.height,0,Dt.data):fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):he?Z&&e.texSubImage2D(i.TEXTURE_2D,vt,0,0,Dt.width,Dt.height,At,Gt,Dt.data):e.texImage2D(i.TEXTURE_2D,vt,Nt,Dt.width,Dt.height,0,At,Gt,Dt.data)}else if(w.isDataArrayTexture)if(he){if(ve&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ut,Nt,ut.width,ut.height,ut.depth),Z)if(w.layerUpdates.size>0){const vt=mf(ut.width,ut.height,w.format,w.type);for(const Ft of w.layerUpdates){const Bt=ut.data.subarray(Ft*vt/ut.data.BYTES_PER_ELEMENT,(Ft+1)*vt/ut.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ft,ut.width,ut.height,1,At,Gt,Bt)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ut.width,ut.height,ut.depth,At,Gt,ut.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Nt,ut.width,ut.height,ut.depth,0,At,Gt,ut.data);else if(w.isData3DTexture)he?(ve&&e.texStorage3D(i.TEXTURE_3D,Ut,Nt,ut.width,ut.height,ut.depth),Z&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ut.width,ut.height,ut.depth,At,Gt,ut.data)):e.texImage3D(i.TEXTURE_3D,0,Nt,ut.width,ut.height,ut.depth,0,At,Gt,ut.data);else if(w.isFramebufferTexture){if(ve)if(he)e.texStorage2D(i.TEXTURE_2D,Ut,Nt,ut.width,ut.height);else{let vt=ut.width,Ft=ut.height;for(let Bt=0;Bt<Ut;Bt++)e.texImage2D(i.TEXTURE_2D,Bt,Nt,vt,Ft,0,At,Gt,null),vt>>=1,Ft>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in i){const vt=i.canvas;if(vt.hasAttribute("layoutsubtree")||vt.setAttribute("layoutsubtree","true"),ut.parentNode!==vt){vt.appendChild(ut),u.add(w),vt.onpaint=Ft=>{const Bt=Ft.changedElements;for(const St of u)Bt.includes(St.image)&&(St.needsUpdate=!0)},vt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ut);else{const Bt=i.RGBA,St=i.RGBA,ie=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Bt,St,ie,ut)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ee.length>0){if(he&&ve){const vt=et(ee[0]);e.texStorage2D(i.TEXTURE_2D,Ut,Nt,vt.width,vt.height)}for(let vt=0,Ft=ee.length;vt<Ft;vt++)Dt=ee[vt],he?Z&&e.texSubImage2D(i.TEXTURE_2D,vt,0,0,At,Gt,Dt):e.texImage2D(i.TEXTURE_2D,vt,Nt,At,Gt,Dt);w.generateMipmaps=!1}else if(he){if(ve){const vt=et(ut);e.texStorage2D(i.TEXTURE_2D,Ut,Nt,vt.width,vt.height)}Z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,At,Gt,ut)}else e.texImage2D(i.TEXTURE_2D,0,Nt,At,Gt,ut);p(w)&&x(Y),Mt.__version=yt.version,w.onUpdate&&w.onUpdate(w)}A.__version=w.version}function Rt(A,w,H){if(w.image.length!==6)return;const Y=Tt(A,w),it=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+H);const yt=n.get(it);if(it.version!==yt.__version||Y===!0){e.activeTexture(i.TEXTURE0+H);const Mt=Ce.getPrimaries(Ce.workingColorSpace),ct=w.colorSpace===Ss?null:Ce.getPrimaries(w.colorSpace),ut=w.colorSpace===Ss||Mt===ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut);const At=w.isCompressedTexture||w.image[0].isCompressedTexture,Gt=w.image[0]&&w.image[0].isDataTexture,Nt=[];for(let St=0;St<6;St++)!At&&!Gt?Nt[St]=g(w.image[St],!0,s.maxCubemapSize):Nt[St]=Gt?w.image[St].image:w.image[St],Nt[St]=U(w,Nt[St]);const Dt=Nt[0],ee=o.convert(w.format,w.colorSpace),he=o.convert(w.type),ve=v(w.internalFormat,ee,he,w.normalized,w.colorSpace),Z=w.isVideoTexture!==!0,Ut=yt.__version===void 0||Y===!0,vt=it.dataReady;let Ft=S(w,Dt);xt(i.TEXTURE_CUBE_MAP,w);let Bt;if(At){Z&&Ut&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ft,ve,Dt.width,Dt.height);for(let St=0;St<6;St++){Bt=Nt[St].mipmaps;for(let ie=0;ie<Bt.length;ie++){const jt=Bt[ie];w.format!==Gi?ee!==null?Z?vt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,ie,0,0,jt.width,jt.height,ee,jt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,ie,ve,jt.width,jt.height,0,jt.data):fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Z?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,ie,0,0,jt.width,jt.height,ee,he,jt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,ie,ve,jt.width,jt.height,0,ee,he,jt.data)}}}else{if(Bt=w.mipmaps,Z&&Ut){Bt.length>0&&Ft++;const St=et(Nt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ft,ve,St.width,St.height)}for(let St=0;St<6;St++)if(Gt){Z?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,Nt[St].width,Nt[St].height,ee,he,Nt[St].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,ve,Nt[St].width,Nt[St].height,0,ee,he,Nt[St].data);for(let ie=0;ie<Bt.length;ie++){const Ke=Bt[ie].image[St].image;Z?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,ie+1,0,0,Ke.width,Ke.height,ee,he,Ke.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,ie+1,ve,Ke.width,Ke.height,0,ee,he,Ke.data)}}else{Z?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,ee,he,Nt[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,ve,ee,he,Nt[St]);for(let ie=0;ie<Bt.length;ie++){const jt=Bt[ie];Z?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,ie+1,0,0,ee,he,jt.image[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,ie+1,ve,ee,he,jt.image[St])}}}p(w)&&x(i.TEXTURE_CUBE_MAP),yt.__version=it.version,w.onUpdate&&w.onUpdate(w)}A.__version=w.version}function wt(A,w,H,Y,it,yt){const Mt=o.convert(H.format,H.colorSpace),ct=o.convert(H.type),ut=v(H.internalFormat,Mt,ct,H.normalized,H.colorSpace),At=n.get(w),Gt=n.get(H);if(Gt.__renderTarget=w,!At.__hasExternalTextures){const Nt=Math.max(1,w.width>>yt),Dt=Math.max(1,w.height>>yt);it===i.TEXTURE_3D||it===i.TEXTURE_2D_ARRAY?e.texImage3D(it,yt,ut,Nt,Dt,w.depth,0,Mt,ct,null):e.texImage2D(it,yt,ut,Nt,Dt,0,Mt,ct,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),le(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,it,Gt.__webglTexture,0,Wt(w)):(it===i.TEXTURE_2D||it>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,it,Gt.__webglTexture,yt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Pt(A,w,H){if(i.bindRenderbuffer(i.RENDERBUFFER,A),w.depthBuffer){const Y=w.depthTexture,it=Y&&Y.isDepthTexture?Y.type:null,yt=y(w.stencilBuffer,it),Mt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;le(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Wt(w),yt,w.width,w.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,Wt(w),yt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,yt,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Mt,i.RENDERBUFFER,A)}else{const Y=w.textures;for(let it=0;it<Y.length;it++){const yt=Y[it],Mt=o.convert(yt.format,yt.colorSpace),ct=o.convert(yt.type),ut=v(yt.internalFormat,Mt,ct,yt.normalized,yt.colorSpace);le(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Wt(w),ut,w.width,w.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,Wt(w),ut,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ut,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function se(A,w,H){const Y=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const it=n.get(w.depthTexture);if(it.__renderTarget=w,(!it.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),Y){if(it.__webglInit===void 0&&(it.__webglInit=!0,w.depthTexture.addEventListener("dispose",E)),it.__webglTexture===void 0){it.__webglTexture=i.createTexture(),e.bindTexture(i.TEXTURE_CUBE_MAP,it.__webglTexture),xt(i.TEXTURE_CUBE_MAP,w.depthTexture);const At=o.convert(w.depthTexture.format),Gt=o.convert(w.depthTexture.type);let Nt;w.depthTexture.format===Ls?Nt=i.DEPTH_COMPONENT24:w.depthTexture.format===po&&(Nt=i.DEPTH24_STENCIL8);for(let Dt=0;Dt<6;Dt++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,Nt,w.width,w.height,0,At,Gt,null)}}else rt(w.depthTexture,0);const yt=it.__webglTexture,Mt=Wt(w),ct=Y?i.TEXTURE_CUBE_MAP_POSITIVE_X+H:i.TEXTURE_2D,ut=w.depthTexture.format===po?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===Ls)le(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ut,ct,yt,0,Mt):i.framebufferTexture2D(i.FRAMEBUFFER,ut,ct,yt,0);else if(w.depthTexture.format===po)le(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ut,ct,yt,0,Mt):i.framebufferTexture2D(i.FRAMEBUFFER,ut,ct,yt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ft(A){const w=n.get(A),H=A.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==A.depthTexture){const Y=A.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),Y){const it=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,Y.removeEventListener("dispose",it)};Y.addEventListener("dispose",it),w.__depthDisposeCallback=it}w.__boundDepthTexture=Y}if(A.depthTexture&&!w.__autoAllocateDepthBuffer)if(H)for(let Y=0;Y<6;Y++)se(w.__webglFramebuffer[Y],A,Y);else{const Y=A.texture.mipmaps;Y&&Y.length>0?se(w.__webglFramebuffer[0],A,0):se(w.__webglFramebuffer,A,0)}else if(H){w.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[Y]),w.__webglDepthbuffer[Y]===void 0)w.__webglDepthbuffer[Y]=i.createRenderbuffer(),Pt(w.__webglDepthbuffer[Y],A,!1);else{const it=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=w.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,yt),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,yt)}}else{const Y=A.texture.mipmaps;if(Y&&Y.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),Pt(w.__webglDepthbuffer,A,!1);else{const it=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,yt),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,yt)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function dt(A,w,H){const Y=n.get(A);w!==void 0&&wt(Y.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&ft(A)}function mt(A){const w=A.texture,H=n.get(A),Y=n.get(w);A.addEventListener("dispose",b);const it=A.textures,yt=A.isWebGLCubeRenderTarget===!0,Mt=it.length>1;if(Mt||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=w.version,r.memory.textures++),yt){H.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(w.mipmaps&&w.mipmaps.length>0){H.__webglFramebuffer[ct]=[];for(let ut=0;ut<w.mipmaps.length;ut++)H.__webglFramebuffer[ct][ut]=i.createFramebuffer()}else H.__webglFramebuffer[ct]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){H.__webglFramebuffer=[];for(let ct=0;ct<w.mipmaps.length;ct++)H.__webglFramebuffer[ct]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(Mt)for(let ct=0,ut=it.length;ct<ut;ct++){const At=n.get(it[ct]);At.__webglTexture===void 0&&(At.__webglTexture=i.createTexture(),r.memory.textures++)}if(A.samples>0&&le(A)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let ct=0;ct<it.length;ct++){const ut=it[ct];H.__webglColorRenderbuffer[ct]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[ct]);const At=o.convert(ut.format,ut.colorSpace),Gt=o.convert(ut.type),Nt=v(ut.internalFormat,At,Gt,ut.normalized,ut.colorSpace,A.isXRRenderTarget===!0),Dt=Wt(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Dt,Nt,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,H.__webglColorRenderbuffer[ct])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),Pt(H.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(yt){e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),xt(i.TEXTURE_CUBE_MAP,w);for(let ct=0;ct<6;ct++)if(w.mipmaps&&w.mipmaps.length>0)for(let ut=0;ut<w.mipmaps.length;ut++)wt(H.__webglFramebuffer[ct][ut],A,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,ut);else wt(H.__webglFramebuffer[ct],A,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);p(w)&&x(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Mt){for(let ct=0,ut=it.length;ct<ut;ct++){const At=it[ct],Gt=n.get(At);let Nt=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Nt=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Nt,Gt.__webglTexture),xt(Nt,At),wt(H.__webglFramebuffer,A,At,i.COLOR_ATTACHMENT0+ct,Nt,0),p(At)&&x(Nt)}e.unbindTexture()}else{let ct=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ct=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ct,Y.__webglTexture),xt(ct,w),w.mipmaps&&w.mipmaps.length>0)for(let ut=0;ut<w.mipmaps.length;ut++)wt(H.__webglFramebuffer[ut],A,w,i.COLOR_ATTACHMENT0,ct,ut);else wt(H.__webglFramebuffer,A,w,i.COLOR_ATTACHMENT0,ct,0);p(w)&&x(ct),e.unbindTexture()}A.depthBuffer&&ft(A)}function gt(A){const w=A.textures;for(let H=0,Y=w.length;H<Y;H++){const it=w[H];if(p(it)){const yt=_(A),Mt=n.get(it).__webglTexture;e.bindTexture(yt,Mt),x(yt),e.unbindTexture()}}}const _t=[],Lt=[];function Vt(A){if(A.samples>0){if(le(A)===!1){const w=A.textures,H=A.width,Y=A.height;let it=i.COLOR_BUFFER_BIT;const yt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=n.get(A),ct=w.length>1;if(ct)for(let At=0;At<w.length;At++)e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer);const ut=A.texture.mipmaps;ut&&ut.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let At=0;At<w.length;At++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(it|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(it|=i.STENCIL_BUFFER_BIT)),ct){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[At]);const Gt=n.get(w[At]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Gt,0)}i.blitFramebuffer(0,0,H,Y,0,0,H,Y,it,i.NEAREST),c===!0&&(_t.length=0,Lt.length=0,_t.push(i.COLOR_ATTACHMENT0+At),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&(_t.push(yt),Lt.push(yt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Lt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,_t))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ct)for(let At=0;At<w.length;At++){e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[At]);const Gt=n.get(w[At]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,Gt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&c){const w=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Wt(A){return Math.min(s.maxSamples,A.samples)}function le(A){const w=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function X(A){const w=r.render.frame;h.get(A)!==w&&(h.set(A,w),A.update())}function U(A,w){const H=A.colorSpace,Y=A.format,it=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||H!==Qc&&H!==Ss&&(Ce.getTransfer(H)===Oe?(Y!==Gi||it!==yi)&&fe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Pe("WebGLTextures: Unsupported texture color space:",H)),w}function et(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=B,this.resetTextureUnits=N,this.getTextureUnits=I,this.setTextureUnits=O,this.setTexture2D=rt,this.setTexture2DArray=Q,this.setTexture3D=j,this.setTextureCube=lt,this.rebindTextures=dt,this.setupRenderTarget=mt,this.updateRenderTargetMipmap=gt,this.updateMultisampleRenderTarget=Vt,this.setupDepthRenderbuffer=ft,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=le,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function A3(i,t){function e(n,s=Ss){let o;const r=Ce.getTransfer(s);if(n===yi)return i.UNSIGNED_BYTE;if(n===su)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ou)return i.UNSIGNED_SHORT_5_5_5_1;if(n===_p)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Sp)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===bp)return i.BYTE;if(n===yp)return i.SHORT;if(n===pa)return i.UNSIGNED_SHORT;if(n===iu)return i.INT;if(n===Ui)return i.UNSIGNED_INT;if(n===Vi)return i.FLOAT;if(n===In)return i.HALF_FLOAT;if(n===wp)return i.ALPHA;if(n===Tp)return i.RGB;if(n===Gi)return i.RGBA;if(n===Ls)return i.DEPTH_COMPONENT;if(n===po)return i.DEPTH_STENCIL;if(n===ru)return i.RED;if(n===au)return i.RED_INTEGER;if(n===yo)return i.RG;if(n===cu)return i.RG_INTEGER;if(n===lu)return i.RGBA_INTEGER;if(n===Ic||n===Nc||n===Uc||n===Fc)if(r===Oe)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===Ic)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Nc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Uc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Fc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===Ic)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Nc)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Uc)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Fc)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===o0||n===r0||n===a0||n===c0)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===o0)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===r0)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===a0)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===c0)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===l0||n===h0||n===u0||n===f0||n===d0||n===Zc||n===p0)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===l0||n===h0)return r===Oe?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===u0)return r===Oe?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC;if(n===f0)return o.COMPRESSED_R11_EAC;if(n===d0)return o.COMPRESSED_SIGNED_R11_EAC;if(n===Zc)return o.COMPRESSED_RG11_EAC;if(n===p0)return o.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===m0||n===g0||n===v0||n===x0||n===M0||n===b0||n===y0||n===_0||n===S0||n===w0||n===T0||n===E0||n===A0||n===C0)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===m0)return r===Oe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===g0)return r===Oe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===v0)return r===Oe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===x0)return r===Oe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===M0)return r===Oe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===b0)return r===Oe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===y0)return r===Oe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===_0)return r===Oe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===S0)return r===Oe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===w0)return r===Oe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===T0)return r===Oe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===E0)return r===Oe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===A0)return r===Oe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===C0)return r===Oe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===R0||n===P0||n===L0)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===R0)return r===Oe?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===P0)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===L0)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===D0||n===I0||n===Jc||n===N0)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===D0)return o.COMPRESSED_RED_RGTC1_EXT;if(n===I0)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Jc)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===N0)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ma?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const C3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,R3=`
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

}`;class P3{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new kp(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new ke({vertexShader:C3,fragmentShader:R3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ht(new Zn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class L3 extends To{constructor(t,e){super();const n=this;let s=null,o=1,r=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,m=null;const M=typeof XRWebGLBinding<"u",g=new P3,p={},x=e.getContextAttributes();let _=null,v=null;const y=[],S=[],E=new bt;let b=null,T=null;const C=new bi;C.viewport=new en;const P=new bi;P.viewport=new en;const z=[C,P],N=new z1;let I=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let J=y[G];return J===void 0&&(J=new Wl,y[G]=J),J.getTargetRaySpace()},this.getControllerGrip=function(G){let J=y[G];return J===void 0&&(J=new Wl,y[G]=J),J.getGripSpace()},this.getHand=function(G){let J=y[G];return J===void 0&&(J=new Wl,y[G]=J),J.getHandSpace()};function B(G){const J=S.indexOf(G.inputSource);if(J===-1)return;const tt=y[J];tt!==void 0&&(tt.update(G.inputSource,G.frame,l||r),tt.dispatchEvent({type:G.type,data:G.inputSource}))}function V(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",rt);for(let G=0;G<y.length;G++){const J=S[G];J!==null&&(S[G]=null,y[G].disconnect(J))}I=null,O=null,g.reset();for(const G in p)delete p[G];if(t.setRenderTarget(_),d=null,f=null,u=null,s=null,v=null,Tt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(E.width,E.height,!1),T!==null){const G=T.camera;G.fov=T.fov,G.zoom=T.zoom,G.updateProjectionMatrix(),T=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){o=G,n.isPresenting===!0&&fe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){a=G,n.isPresenting===!0&&fe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(G){l=G},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&M&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",V),s.addEventListener("inputsourceschange",rt),x.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(E),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let tt=null,Rt=null,wt=null;x.depth&&(wt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,tt=x.stencil?po:Ls,Rt=x.stencil?ma:Ui);const Pt={colorFormat:e.RGBA8,depthFormat:wt,scaleFactor:o};u=this.getBinding(),f=u.createProjectionLayer(Pt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new _n(f.textureWidth,f.textureHeight,{format:Gi,type:yi,depthTexture:new _o(f.textureWidth,f.textureHeight,Rt,void 0,void 0,void 0,void 0,void 0,void 0,tt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const tt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:o};d=new XRWebGLLayer(s,e,tt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new _n(d.framebufferWidth,d.framebufferHeight,{format:Gi,type:yi,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await s.requestReferenceSpace(a),Tt.setContext(s),Tt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function rt(G){for(let J=0;J<G.removed.length;J++){const tt=G.removed[J],Rt=S.indexOf(tt);Rt>=0&&(S[Rt]=null,y[Rt].disconnect(tt))}for(let J=0;J<G.added.length;J++){const tt=G.added[J];let Rt=S.indexOf(tt);if(Rt===-1){for(let Pt=0;Pt<y.length;Pt++)if(Pt>=S.length){S.push(tt),Rt=Pt;break}else if(S[Pt]===null){S[Pt]=tt,Rt=Pt;break}if(Rt===-1)break}const wt=y[Rt];wt&&wt.connect(tt)}}const Q=new L,j=new L;function lt(G,J,tt){Q.setFromMatrixPosition(J.matrixWorld),j.setFromMatrixPosition(tt.matrixWorld);const Rt=Q.distanceTo(j),wt=J.projectionMatrix.elements,Pt=tt.projectionMatrix.elements,se=wt[14]/(wt[10]-1),ft=wt[14]/(wt[10]+1),dt=(wt[9]+1)/wt[5],mt=(wt[9]-1)/wt[5],gt=(wt[8]-1)/wt[0],_t=(Pt[8]+1)/Pt[0],Lt=se*gt,Vt=se*_t,Wt=Rt/(-gt+_t),le=Wt*-gt;if(J.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(le),G.translateZ(Wt),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),wt[10]===-1)G.projectionMatrix.copy(J.projectionMatrix),G.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{const X=se+Wt,U=ft+Wt,et=Lt-le,A=Vt+(Rt-le),w=dt*ft/U*X,H=mt*ft/U*X;G.projectionMatrix.makePerspective(et,A,w,H,X,U),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function Et(G,J){J===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(J.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let J=G.near,tt=G.far;g.texture!==null&&(g.depthNear>0&&(J=g.depthNear),g.depthFar>0&&(tt=g.depthFar)),N.near=P.near=C.near=J,N.far=P.far=C.far=tt,(I!==N.near||O!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),I=N.near,O=N.far),N.layers.mask=G.layers.mask|6,C.layers.mask=N.layers.mask&-5,P.layers.mask=N.layers.mask&-3;const Rt=G.parent,wt=N.cameras;Et(N,Rt);for(let Pt=0;Pt<wt.length;Pt++)Et(wt[Pt],Rt);wt.length===2?lt(N,C,P):N.projectionMatrix.copy(C.projectionMatrix),T===null&&G.isPerspectiveCamera&&(T={camera:G,fov:G.fov,zoom:G.zoom}),W(G,N,Rt)};function W(G,J,tt){tt===null?G.matrix.copy(J.matrixWorld):(G.matrix.copy(tt.matrixWorld),G.matrix.invert(),G.matrix.multiply(J.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(J.projectionMatrix),G.projectionMatrixInverse.copy(J.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=U0*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(G){c=G,f!==null&&(f.fixedFoveation=G),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=G)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(N)},this.getCameraTexture=function(G){return p[G]};let at=null;function xt(G,J){if(h=J.getViewerPose(l||r),m=J,h!==null){const tt=h.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let Rt=!1;tt.length!==N.cameras.length&&(N.cameras.length=0,Rt=!0);for(let ft=0;ft<tt.length;ft++){const dt=tt[ft];let mt=null;if(d!==null)mt=d.getViewport(dt);else{const _t=u.getViewSubImage(f,dt);mt=_t.viewport,ft===0&&(t.setRenderTargetTextures(v,_t.colorTexture,_t.depthStencilTexture),t.setRenderTarget(v))}let gt=z[ft];gt===void 0&&(gt=new bi,gt.layers.enable(ft),gt.viewport=new en,z[ft]=gt),gt.matrix.fromArray(dt.transform.matrix),gt.matrix.decompose(gt.position,gt.quaternion,gt.scale),gt.projectionMatrix.fromArray(dt.projectionMatrix),gt.projectionMatrixInverse.copy(gt.projectionMatrix).invert(),gt.viewport.set(mt.x,mt.y,mt.width,mt.height),ft===0&&(N.matrix.copy(gt.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Rt===!0&&N.cameras.push(gt)}const wt=s.enabledFeatures;if(wt&&wt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){u=n.getBinding();const ft=u.getDepthInformation(tt[0]);ft&&ft.isValid&&ft.texture&&g.init(ft,s.renderState)}if(wt&&wt.includes("camera-access")&&M){t.state.unbindTexture(),u=n.getBinding();for(let ft=0;ft<tt.length;ft++){const dt=tt[ft].camera;if(dt){let mt=p[dt];mt||(mt=new kp,p[dt]=mt);const gt=u.getCameraImage(dt);mt.sourceTexture=gt}}}}for(let tt=0;tt<y.length;tt++){const Rt=S[tt],wt=y[tt];Rt!==null&&wt!==void 0&&wt.update(Rt,J,l||r)}at&&at(G,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),m=null}const Tt=new jp;Tt.setAnimationLoop(xt),this.setAnimationLoop=function(G){at=G},this.dispose=function(){}}}const D3=new ge,om=new pe;om.set(-1,0,0,0,1,0,0,0,1);function I3(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Zp(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,x,_,v){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?o(g,p):p.isMeshLambertMaterial?(o(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(o(g,p),u(g,p)):p.isMeshPhongMaterial?(o(g,p),h(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(o(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,v)):p.isMeshMatcapMaterial?(o(g,p),m(g,p)):p.isMeshDepthMaterial?o(g,p):p.isMeshDistanceMaterial?(o(g,p),M(g,p)):p.isMeshNormalMaterial?o(g,p):p.isLineBasicMaterial?(r(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,x,_):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function o(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===ti&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===ti&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const x=t.get(p),_=x.envMap,v=x.envMapRotation;_&&(g.envMap.value=_,g.envMapRotation.value.setFromMatrix4(D3.makeRotationFromEuler(v)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(om),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function r(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,x,_){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*x,g.scale.value=_*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,x){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ti&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function M(g,p){const x=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function N3(i,t,e,n){let s={},o={},r=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,y){const S=y.program;n.uniformBlockBinding(v,S)}function l(v,y){let S=s[v.id];S===void 0&&(g(v),S=h(v),s[v.id]=S,v.addEventListener("dispose",x));const E=y.program;n.updateUBOMapping(v,E);const b=t.render.frame;o[v.id]!==b&&(f(v),o[v.id]=b)}function h(v){const y=u();v.__bindingPointIndex=y;const S=i.createBuffer(),E=v.__size,b=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,E,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,S),S}function u(){for(let v=0;v<a;v++)if(r.indexOf(v)===-1)return r.push(v),v;return Pe("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){const y=s[v.id],S=v.uniforms,E=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let b=0,T=S.length;b<T;b++){const C=S[b];if(Array.isArray(C))for(let P=0,z=C.length;P<z;P++)d(C[P],b,P,E);else d(C,b,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(v,y,S,E){if(M(v,y,S,E)===!0){const b=v.__offset,T=v.value;if(Array.isArray(T)){let C=0;for(let P=0;P<T.length;P++){const z=T[P],N=p(z);m(z,v.__data,C),typeof z!="number"&&typeof z!="boolean"&&!z.isMatrix3&&!ArrayBuffer.isView(z)&&(C+=N.storage/Float32Array.BYTES_PER_ELEMENT)}}else m(T,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,v.__data)}}function m(v,y,S){typeof v=="number"||typeof v=="boolean"?y[0]=v:v.isMatrix3?(y[0]=v.elements[0],y[1]=v.elements[1],y[2]=v.elements[2],y[3]=0,y[4]=v.elements[3],y[5]=v.elements[4],y[6]=v.elements[5],y[7]=0,y[8]=v.elements[6],y[9]=v.elements[7],y[10]=v.elements[8],y[11]=0):ArrayBuffer.isView(v)?y.set(new v.constructor(v.buffer,v.byteOffset,y.length)):v.toArray(y,S)}function M(v,y,S,E){const b=v.value,T=y+"_"+S;if(E[T]===void 0)return typeof b=="number"||typeof b=="boolean"?E[T]=b:ArrayBuffer.isView(b)?E[T]=b.slice():E[T]=b.clone(),!0;{const C=E[T];if(typeof b=="number"||typeof b=="boolean"){if(C!==b)return E[T]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(C.equals(b)===!1)return C.copy(b),!0}}return!1}function g(v){const y=v.uniforms;let S=0;const E=16;for(let T=0,C=y.length;T<C;T++){const P=Array.isArray(y[T])?y[T]:[y[T]];for(let z=0,N=P.length;z<N;z++){const I=P[z],O=Array.isArray(I.value)?I.value:[I.value];for(let B=0,V=O.length;B<V;B++){const rt=O[B],Q=p(rt),j=S%E,lt=j%Q.boundary,Et=j+lt;S+=lt,Et!==0&&E-Et<Q.storage&&(S+=E-Et),I.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=S,S+=Q.storage}}}const b=S%E;return b>0&&(S+=E-b),v.__size=S,v.__cache={},this}function p(v){const y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?fe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):fe("WebGLRenderer: Unsupported uniform value type.",v),y}function x(v){const y=v.target;y.removeEventListener("dispose",x);const S=r.indexOf(y.__bindingPointIndex);r.splice(S,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete o[y.id]}function _(){for(const v in s)i.deleteBuffer(s[v]);r=[],s={},o={}}return{bind:c,update:l,dispose:_}}const U3=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Ji=null;function F3(){return Ji===null&&(Ji=new Np(U3,16,16,yo,In),Ji.name="DFG_LUT",Ji.minFilter=Dn,Ji.magFilter=Dn,Ji.wrapS=is,Ji.wrapT=is,Ji.generateMipmaps=!1,Ji.needsUpdate=!0),Ji}class z3{constructor(t={}){const{canvas:e=Sg(),context:n=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=yi}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=r;const M=d,g=new Set([lu,cu,au]),p=new Set([yi,Ui,pa,ma,su,ou]),x=new Uint32Array(4),_=new Int32Array(4),v=new L;let y=null,S=null;const E=[],b=[];let T=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=as,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const C=this;let P=!1,z=null,N=null,I=null,O=null;this._outputColorSpace=ci;let B=0,V=0,rt=null,Q=-1,j=null;const lt=new en,Et=new en;let W=null;const at=new Zt(0);let xt=0,Tt=e.width,G=e.height,J=1,tt=null,Rt=null;const wt=new en(0,0,Tt,G),Pt=new en(0,0,Tt,G);let se=!1;const ft=new Up;let dt=!1,mt=!1;const gt=new ge,_t=new L,Lt=new en,Vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Wt=!1;function le(){return rt===null?J:1}let X=n;function U(D,K){return e.getContext(D,K)}let et,A,w,H,Y,it,yt,Mt,ct,ut,At,Gt,Nt,Dt,ee,he,ve,Z,Ut,vt,Ft,Bt,St;try{const D={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${nu}`),e.addEventListener("webglcontextlost",Ke,!1),e.addEventListener("webglcontextrestored",Ue,!1),e.addEventListener("webglcontextcreationerror",Fi,!1),X===null){const K="webgl2";if(X=U(K,D),X===null)throw U(K)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ie()}catch(D){throw e.removeEventListener("webglcontextlost",Ke,!1),e.removeEventListener("webglcontextrestored",Ue,!1),e.removeEventListener("webglcontextcreationerror",Fi,!1),Pe("WebGLRenderer: "+D.message),D}function ie(){et=new F2(X),et.init(),Ft=new A3(X,et),A=new E2(X,et,t,Ft),w=new T3(X,et),A.reversedDepthBuffer&&f&&w.buffers.depth.setReversed(!0),N=X.createFramebuffer(),I=X.createFramebuffer(),O=X.createFramebuffer(),H=new O2(X),Y=new u3,it=new E3(X,et,w,Y,A,Ft,H),yt=new U2(C),Mt=new H1(X),Bt=new w2(X,Mt),ct=new z2(X,Mt,H,Bt),ut=new H2(X,ct,Mt,Bt,H),Z=new B2(X,A,it),ee=new A2(Y),At=new h3(C,yt,et,A,Bt,ee),Gt=new I3(C,Y),Nt=new d3,Dt=new M3(et),ve=new S2(C,yt,w,ut,m,c),he=new w3(C,ut,A),St=new N3(X,H,A,w),Ut=new T2(X,et,H),vt=new k2(X,et,H),H.programs=At.programs,C.capabilities=A,C.extensions=et,C.properties=Y,C.renderLists=Nt,C.shadowMap=he,C.state=w,C.info=H}M!==yi&&(T=new G2(M,e.width,e.height,a,s,o));const jt=new L3(C,X);this.xr=jt,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){const D=et.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){const D=et.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(D){D!==void 0&&(J=D,this.setSize(Tt,G,!1))},this.getSize=function(D){return D.set(Tt,G)},this.setSize=function(D,K,ht=!0){if(jt.isPresenting){fe("WebGLRenderer: Can't change size while VR device is presenting.");return}Tt=D,G=K,e.width=Math.floor(D*J),e.height=Math.floor(K*J),ht===!0&&(e.style.width=D+"px",e.style.height=K+"px"),T!==null&&T.setSize(e.width,e.height),this.setViewport(0,0,D,K)},this.getDrawingBufferSize=function(D){return D.set(Tt*J,G*J).floor()},this.setDrawingBufferSize=function(D,K,ht){Tt=D,G=K,J=ht,e.width=Math.floor(D*ht),e.height=Math.floor(K*ht),this.setViewport(0,0,D,K)},this.setEffects=function(D){if(M===yi){Pe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(D){for(let K=0;K<D.length;K++)if(D[K].isOutputPass===!0){fe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(D||[])},this.getCurrentViewport=function(D){return D.copy(lt)},this.getViewport=function(D){return D.copy(wt)},this.setViewport=function(D,K,ht,st){D.isVector4?wt.set(D.x,D.y,D.z,D.w):wt.set(D,K,ht,st),w.viewport(lt.copy(wt).multiplyScalar(J).round())},this.getScissor=function(D){return D.copy(Pt)},this.setScissor=function(D,K,ht,st){D.isVector4?Pt.set(D.x,D.y,D.z,D.w):Pt.set(D,K,ht,st),w.scissor(Et.copy(Pt).multiplyScalar(J).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(D){w.setScissorTest(se=D)},this.setOpaqueSort=function(D){tt=D},this.setTransparentSort=function(D){Rt=D},this.getClearColor=function(D){return D.copy(ve.getClearColor())},this.setClearColor=function(){ve.setClearColor(...arguments)},this.getClearAlpha=function(){return ve.getClearAlpha()},this.setClearAlpha=function(){ve.setClearAlpha(...arguments)},this.clear=function(D=!0,K=!0,ht=!0){let st=0;if(D){let ot=!1;if(rt!==null){const Ot=rt.texture.format;ot=g.has(Ot)}if(ot){const Ot=rt.texture.type,Yt=p.has(Ot),kt=ve.getClearColor(),Jt=ve.getClearAlpha(),te=kt.r,Me=kt.g,we=kt.b;Yt?(x[0]=te,x[1]=Me,x[2]=we,x[3]=Jt,X.clearBufferuiv(X.COLOR,0,x)):(_[0]=te,_[1]=Me,_[2]=we,_[3]=Jt,X.clearBufferiv(X.COLOR,0,_))}else st|=X.COLOR_BUFFER_BIT}K&&(st|=X.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ht&&(st|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),st!==0&&X.clear(st)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(D){D.setRenderer(this),z=D},this.dispose=function(){e.removeEventListener("webglcontextlost",Ke,!1),e.removeEventListener("webglcontextrestored",Ue,!1),e.removeEventListener("webglcontextcreationerror",Fi,!1),ve.dispose(),Nt.dispose(),Dt.dispose(),Y.dispose(),yt.dispose(),ut.dispose(),Bt.dispose(),St.dispose(),At.dispose(),jt.dispose(),jt.removeEventListener("sessionstart",Cu),jt.removeEventListener("sessionend",Ru),$s.stop()};function Ke(D){D.preventDefault(),Vu("WebGLRenderer: Context Lost."),P=!0}function Ue(){Vu("WebGLRenderer: Context Restored."),P=!1;const D=H.autoReset,K=he.enabled,ht=he.autoUpdate,st=he.needsUpdate,ot=he.type;ie(),H.autoReset=D,he.enabled=K,he.autoUpdate=ht,he.needsUpdate=st,he.type=ot}function Fi(D){Pe("WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function qi(D){const K=D.target;K.removeEventListener("dispose",qi),Um(K)}function Um(D){Fm(D),Y.remove(D)}function Fm(D){const K=Y.get(D).programs;K!==void 0&&(K.forEach(function(ht){At.releaseProgram(ht)}),D.isShaderMaterial&&At.releaseShaderCache(D))}this.renderBufferDirect=function(D,K,ht,st,ot,Ot){K===null&&(K=Vt);const Yt=ot.isMesh&&ot.matrixWorld.determinantAffine()<0,kt=Om(D,K,ht,st,ot);w.setMaterial(st,Yt);let Jt=ht.index,te=1;if(st.wireframe===!0){if(Jt=ct.getWireframeAttribute(ht),Jt===void 0)return;te=2}const Me=ht.drawRange,we=ht.attributes.position;let Qt=Me.start*te,Fe=(Me.start+Me.count)*te;Ot!==null&&(Qt=Math.max(Qt,Ot.start*te),Fe=Math.min(Fe,(Ot.start+Ot.count)*te)),Jt!==null?(Qt=Math.max(Qt,0),Fe=Math.min(Fe,Jt.count)):we!=null&&(Qt=Math.max(Qt,0),Fe=Math.min(Fe,we.count));const Mn=Fe-Qt;if(Mn<0||Mn===1/0)return;Bt.setup(ot,st,kt,ht,Jt);let Qe,Ye=Ut;if(Jt!==null&&(Qe=Mt.get(Jt),Ye=vt,Ye.setIndex(Qe)),ot.isMesh)st.wireframe===!0?(w.setLineWidth(st.wireframeLinewidth*le()),Ye.setMode(X.LINES)):Ye.setMode(X.TRIANGLES);else if(ot.isLine){let On=st.linewidth;On===void 0&&(On=1),w.setLineWidth(On*le()),ot.isLineSegments?Ye.setMode(X.LINES):ot.isLineLoop?Ye.setMode(X.LINE_LOOP):Ye.setMode(X.LINE_STRIP)}else ot.isPoints?Ye.setMode(X.POINTS):ot.isSprite&&Ye.setMode(X.TRIANGLES);if(ot.isBatchedMesh)if(et.get("WEBGL_multi_draw"))Ye.renderMultiDraw(ot._multiDrawStarts,ot._multiDrawCounts,ot._multiDrawCount);else{const On=ot._multiDrawStarts,Xt=ot._multiDrawCounts,Jn=ot._multiDrawCount,Re=Jt?Mt.get(Jt).bytesPerElement:1,Ti=Y.get(st).currentProgram.getUniforms();for(let Ki=0;Ki<Jn;Ki++)Ti.setValue(X,"_gl_DrawID",Ki),Ye.render(On[Ki]/Re,Xt[Ki])}else if(ot.isInstancedMesh)Ye.renderInstances(Qt,Mn,ot.count);else if(ht.isInstancedBufferGeometry){const On=ht._maxInstanceCount!==void 0?ht._maxInstanceCount:1/0,Xt=Math.min(ht.instanceCount,On);Ye.renderInstances(Qt,Mn,Xt)}else Ye.render(Qt,Mn)};function Au(D,K,ht,st){z!==null&&D.isNodeMaterial&&z.setObject(st,D),dt===!0&&ee.setState(D,ht,!1),D.transparent===!0&&D.side===fn&&D.forceSinglePass===!1?(D.side=ti,D.needsUpdate=!0,Da(D,K,st),D.side=js,D.needsUpdate=!0,Da(D,K,st),D.side=fn):Da(D,K,st)}this.compile=function(D,K,ht=null){ht===null&&(ht=D),z!==null&&z.renderStart(D,K,ht),S=Dt.get(ht),S.init(K),b.push(S),ht.traverseVisible(function(ot){ot.isLight&&ot.layers.test(K.layers)&&(S.pushLight(ot),ot.castShadow&&S.pushShadow(ot))}),D!==ht&&D.traverseVisible(function(ot){ot.isLight&&ot.layers.test(K.layers)&&(S.pushLight(ot),ot.castShadow&&S.pushShadow(ot))}),S.setupLights(),z!==null&&z.updateLights(S.state.lightsArray),mt=this.localClippingEnabled,dt=ee.init(this.clippingPlanes,mt),dt===!0&&ee.setGlobalState(this.clippingPlanes,K),z!==null&&he.render(S.state.shadowsArray,ht,K);const st=new Set;return D.traverse(function(ot){if(!(ot.isMesh||ot.isPoints||ot.isLine||ot.isSprite))return;const Ot=ot.material;if(Ot)if(Array.isArray(Ot))for(let Yt=0;Yt<Ot.length;Yt++){const kt=Ot[Yt];Au(kt,ht,K,ot),st.add(kt)}else Au(Ot,ht,K,ot),st.add(Ot)}),S=b.pop(),z!==null&&z.renderEnd(),st},this.compileAsync=function(D,K,ht=null){const st=this.compile(D,K,ht);return new Promise(ot=>{function Ot(){if(st.forEach(function(Yt){const Jt=Y.get(Yt).currentProgram;(Jt===void 0||Jt.isReady())&&st.delete(Yt)}),st.size===0){ot(D);return}setTimeout(Ot,10)}et.get("KHR_parallel_shader_compile")!==null?Ot():setTimeout(Ot,10)})};let Ll=null;function zm(D){Ll&&Ll(D)}function Cu(){$s.stop()}function Ru(){$s.start()}const $s=new jp;$s.setAnimationLoop(zm),typeof self<"u"&&$s.setContext(self),this.setAnimationLoop=function(D){Ll=D,jt.setAnimationLoop(D),D===null?$s.stop():$s.start()},jt.addEventListener("sessionstart",Cu),jt.addEventListener("sessionend",Ru),this.render=function(D,K){if(K!==void 0&&K.isCamera!==!0){Pe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;z!==null&&z.renderStart(D,K);const ht=jt.enabled===!0&&jt.isPresenting===!0,st=T!==null&&(rt===null||ht)&&T.begin(C,rt);if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),jt.enabled===!0&&jt.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(jt.cameraAutoUpdate===!0&&jt.updateCamera(K),K=jt.getCamera()),D.isScene===!0&&D.onBeforeRender(C,D,K,rt),S=Dt.get(D,b.length),S.init(K),S.state.textureUnits=it.getTextureUnits(),b.push(S),gt.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),ft.setFromProjectionMatrix(gt,ss,K.reversedDepth),mt=this.localClippingEnabled,dt=ee.init(this.clippingPlanes,mt),y=Nt.get(D,E.length),y.init(),E.push(y),jt.enabled===!0&&jt.isPresenting===!0){const Yt=C.xr.getDepthSensingMesh();Yt!==null&&Dl(Yt,K,-1/0,C.sortObjects)}Dl(D,K,0,C.sortObjects),y.finish(),z!==null&&z.updateLights(S.state.lightsArray),C.sortObjects===!0&&y.sort(tt,Rt),Wt=jt.enabled===!1||jt.isPresenting===!1||jt.hasDepthSensing()===!1,Wt&&ve.addToRenderList(y,D),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),dt===!0&&ee.beginShadows();const ot=S.state.shadowsArray;if(he.render(ot,D,K),dt===!0&&ee.endShadows(),(st&&T.hasRenderPass())===!1){const Yt=y.opaque,kt=y.transmissive;if(S.setupLights(),K.isArrayCamera){const Jt=K.cameras;if(kt.length>0)for(let te=0,Me=Jt.length;te<Me;te++){const we=Jt[te];Lu(Yt,kt,D,we)}Wt&&ve.render(D);for(let te=0,Me=Jt.length;te<Me;te++){const we=Jt[te];Pu(y,D,we,we.viewport)}}else kt.length>0&&Lu(Yt,kt,D,K),Wt&&ve.render(D),Pu(y,D,K)}rt!==null&&V===0&&(it.updateMultisampleRenderTarget(rt),it.updateRenderTargetMipmap(rt)),st&&T.end(C),D.isScene===!0&&D.onAfterRender(C,D,K),Bt.resetDefaultState(),Q=-1,j=null,b.pop(),b.length>0?(S=b[b.length-1],it.setTextureUnits(S.state.textureUnits),dt===!0&&ee.setGlobalState(C.clippingPlanes,S.state.camera)):S=null,E.pop(),E.length>0?y=E[E.length-1]:y=null,z!==null&&z.renderEnd()};function Dl(D,K,ht,st){if(D.visible===!1)return;if(D.layers.test(K.layers)){if(D.isGroup)ht=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(K);else if(D.isLightProbeGrid)S.pushLightProbeGrid(D);else if(D.isLight)S.pushLight(D),D.castShadow&&S.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||D.intersectsFrustum(ft)){st&&Lt.setFromMatrixPosition(D.matrixWorld).applyMatrix4(gt);const Yt=ut.update(D),kt=D.material;kt.visible&&y.push(D,Yt,kt,ht,Lt.z,null,K)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||D.intersectsFrustum(ft))){const Yt=ut.update(D),kt=D.material;if(st&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),Lt.copy(D.boundingSphere.center)):(Yt.boundingSphere===null&&Yt.computeBoundingSphere(),Lt.copy(Yt.boundingSphere.center)),Lt.applyMatrix4(D.matrixWorld).applyMatrix4(gt)),Array.isArray(kt)){const Jt=Yt.groups;for(let te=0,Me=Jt.length;te<Me;te++){const we=Jt[te],Qt=kt[we.materialIndex];Qt&&Qt.visible&&y.push(D,Yt,Qt,ht,Lt.z,we,K)}}else kt.visible&&y.push(D,Yt,kt,ht,Lt.z,null,K)}}const Ot=D.children;for(let Yt=0,kt=Ot.length;Yt<kt;Yt++)Dl(Ot[Yt],K,ht,st)}function Pu(D,K,ht,st){const{opaque:ot,transmissive:Ot,transparent:Yt}=D;S.setupLightsView(ht),dt===!0&&ee.setGlobalState(C.clippingPlanes,ht),st&&w.viewport(lt.copy(st)),ot.length>0&&La(ot,K,ht),Ot.length>0&&La(Ot,K,ht),Yt.length>0&&La(Yt,K,ht),w.buffers.depth.setTest(!0),w.buffers.depth.setMask(!0),w.buffers.color.setMask(!0),w.setPolygonOffset(!1)}function Lu(D,K,ht,st){if((ht.isScene===!0?ht.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[st.id]===void 0){const Qt=et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[st.id]=new _n(1,1,{generateMipmaps:!0,type:Qt?In:yi,minFilter:ws,samples:Math.max(4,A.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ce.workingColorSpace})}const Ot=S.state.transmissionRenderTarget[st.id],Yt=st.viewport||lt;Ot.setSize(Yt.z*C.transmissionResolutionScale,Yt.w*C.transmissionResolutionScale);const kt=C.getRenderTarget(),Jt=C.getActiveCubeFace(),te=C.getActiveMipmapLevel();C.setRenderTarget(Ot),C.getClearColor(at),xt=C.getClearAlpha(),xt<1&&C.setClearColor(16777215,.5),C.clear(),Wt&&ve.render(ht);const Me=C.toneMapping;C.toneMapping=as;const we=st.viewport;if(st.viewport!==void 0&&(st.viewport=void 0),S.setupLightsView(st),dt===!0&&ee.setGlobalState(C.clippingPlanes,st),La(D,ht,st),it.updateMultisampleRenderTarget(Ot),it.updateRenderTargetMipmap(Ot),et.has("WEBGL_multisampled_render_to_texture")===!1){let Qt=!1;for(let Fe=0,Mn=K.length;Fe<Mn;Fe++){const Qe=K[Fe],{object:Ye,geometry:On,material:Xt,group:Jn}=Qe;if(Xt.side===fn&&Ye.layers.test(st.layers)){const Re=Xt.side;Xt.side=ti,Xt.needsUpdate=!0,Du(Ye,ht,st,On,Xt,Jn),Xt.side=Re,Xt.needsUpdate=!0,Qt=!0}}Qt===!0&&(it.updateMultisampleRenderTarget(Ot),it.updateRenderTargetMipmap(Ot))}C.setRenderTarget(kt,Jt,te),C.setClearColor(at,xt),we!==void 0&&(st.viewport=we),C.toneMapping=Me}function La(D,K,ht){const st=K.isScene===!0?K.overrideMaterial:null;for(let ot=0,Ot=D.length;ot<Ot;ot++){const Yt=D[ot],{object:kt,geometry:Jt,group:te}=Yt;let Me=Yt.material;Me.allowOverride===!0&&st!==null&&(Me=st),kt.layers.test(ht.layers)&&Du(kt,K,ht,Jt,Me,te)}}function Du(D,K,ht,st,ot,Ot){z!==null&&ot.isNodeMaterial&&z.setObject(D,ot),D.onBeforeRender(C,K,ht,st,ot,Ot),D.modelViewMatrix.multiplyMatrices(ht.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),ot.onBeforeRender(C,K,ht,st,D,Ot),ot.transparent===!0&&ot.side===fn&&ot.forceSinglePass===!1?(ot.side=ti,ot.needsUpdate=!0,C.renderBufferDirect(ht,K,st,ot,D,Ot),ot.side=js,ot.needsUpdate=!0,C.renderBufferDirect(ht,K,st,ot,D,Ot),ot.side=fn):C.renderBufferDirect(ht,K,st,ot,D,Ot),D.onAfterRender(C,K,ht,st,ot,Ot)}function Da(D,K,ht){K.isScene!==!0&&(K=Vt);const st=Y.get(D),ot=S.state.lights,Ot=S.state.shadowsArray,Yt=ot.state.version,kt=At.getParameters(D,ot.state,Ot,K,ht,S.state.lightProbeGridArray),Jt=At.getProgramCacheKey(kt);let te=st.programs;st.environment=D.isMeshStandardMaterial||D.isMeshLambertMaterial||D.isMeshPhongMaterial?K.environment:null,st.fog=K.fog;const Me=D.isMeshStandardMaterial||D.isMeshLambertMaterial&&!D.envMap||D.isMeshPhongMaterial&&!D.envMap;st.envMap=yt.get(D.envMap||st.environment,Me),st.envMapRotation=st.environment!==null&&D.envMap===null?K.environmentRotation:D.envMapRotation,te===void 0&&(D.addEventListener("dispose",qi),te=new Map,st.programs=te);let we=te.get(Jt);if(we!==void 0){if(st.currentProgram===we&&st.lightsStateVersion===Yt)return Nu(D,kt),we}else kt.uniforms=At.getUniforms(D),z!==null&&D.isNodeMaterial&&z.build(D,ht,kt),D.onBeforeCompile(kt,C),we=At.acquireProgram(kt,Jt),te.set(Jt,we),st.uniforms=kt.uniforms;const Qt=st.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(Qt.clippingPlanes=ee.uniform),Nu(D,kt),st.needsLights=Hm(D),st.lightsStateVersion=Yt,st.needsLights&&(Qt.ambientLightColor.value=ot.state.ambient,Qt.lightProbe.value=ot.state.probe,Qt.sunLights.value=ot.state.sun,Qt.sunLightShadows.value=ot.state.sunShadow,Qt.directionalLights.value=ot.state.directional,Qt.directionalLightShadows.value=ot.state.directionalShadow,Qt.spotLights.value=ot.state.spot,Qt.spotLightShadows.value=ot.state.spotShadow,Qt.rectAreaLights.value=ot.state.rectArea,Qt.ltc_1.value=ot.state.rectAreaLTC1,Qt.ltc_2.value=ot.state.rectAreaLTC2,Qt.pointLights.value=ot.state.point,Qt.pointLightShadows.value=ot.state.pointShadow,Qt.hemisphereLights.value=ot.state.hemi,Qt.sunShadowMatrix.value=ot.state.sunShadowMatrix,Qt.sunShadowCascade.value=ot.state.sunShadowCascade,Qt.directionalShadowMatrix.value=ot.state.directionalShadowMatrix,Qt.spotLightMatrix.value=ot.state.spotLightMatrix,Qt.spotLightMap.value=ot.state.spotLightMap,Qt.pointShadowMatrix.value=ot.state.pointShadowMatrix),st.lightProbeGrid=S.state.lightProbeGridArray.length>0,st.currentProgram=we,st.uniformsList=null,we}function Iu(D){if(D.uniformsList===null){const K=D.currentProgram.getUniforms();D.uniformsList=zc.seqWithValue(K.seq,D.uniforms)}return D.uniformsList}function Nu(D,K){const ht=Y.get(D);ht.outputColorSpace=K.outputColorSpace,ht.batching=K.batching,ht.batchingColor=K.batchingColor,ht.instancing=K.instancing,ht.instancingColor=K.instancingColor,ht.instancingMorph=K.instancingMorph,ht.skinning=K.skinning,ht.morphTargets=K.morphTargets,ht.morphNormals=K.morphNormals,ht.morphColors=K.morphColors,ht.morphTargetsCount=K.morphTargetsCount,ht.numClippingPlanes=K.numClippingPlanes,ht.numIntersection=K.numClipIntersection,ht.vertexAlphas=K.vertexAlphas,ht.vertexTangents=K.vertexTangents,ht.toneMapping=K.toneMapping}function km(D,K){if(D.length===0)return null;if(D.length===1)return D[0].texture!==null?D[0]:null;v.setFromMatrixPosition(K.matrixWorld);for(let ht=0,st=D.length;ht<st;ht++){const ot=D[ht];if(ot.texture!==null&&ot.boundingBox.containsPoint(v))return ot}return null}function Om(D,K,ht,st,ot){K.isScene!==!0&&(K=Vt),it.resetTextureUnits();const Ot=K.fog,Yt=st.isMeshStandardMaterial||st.isMeshLambertMaterial||st.isMeshPhongMaterial?K.environment:null,kt=rt===null?C.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:Ce.workingColorSpace,Jt=st.isMeshStandardMaterial||st.isMeshLambertMaterial&&!st.envMap||st.isMeshPhongMaterial&&!st.envMap,te=yt.get(st.envMap||Yt,Jt),Me=st.vertexColors===!0&&!!ht.attributes.color&&ht.attributes.color.itemSize===4,we=!!ht.attributes.tangent&&(!!st.normalMap||st.anisotropy>0),Qt=!!ht.morphAttributes.position,Fe=!!ht.morphAttributes.normal,Mn=!!ht.morphAttributes.color;let Qe=as;st.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(Qe=C.toneMapping);const Ye=ht.morphAttributes.position||ht.morphAttributes.normal||ht.morphAttributes.color,On=Ye!==void 0?Ye.length:0,Xt=Y.get(st),Jn=S.state.lights;if(dt===!0&&(mt===!0||D!==j)){const Ze=D===j&&st.id===Q;ee.setState(st,D,Ze)}let Re=!1;st.version===Xt.__version?(Xt.needsLights&&Xt.lightsStateVersion!==Jn.state.version||Xt.outputColorSpace!==kt||ot.isBatchedMesh&&Xt.batching===!1||!ot.isBatchedMesh&&Xt.batching===!0||ot.isBatchedMesh&&Xt.batchingColor===!0&&ot._colorsTexture===null||ot.isBatchedMesh&&Xt.batchingColor===!1&&ot._colorsTexture!==null||ot.isInstancedMesh&&Xt.instancing===!1||!ot.isInstancedMesh&&Xt.instancing===!0||ot.isSkinnedMesh&&Xt.skinning===!1||!ot.isSkinnedMesh&&Xt.skinning===!0||ot.isInstancedMesh&&Xt.instancingColor===!0&&ot.instanceColor===null||ot.isInstancedMesh&&Xt.instancingColor===!1&&ot.instanceColor!==null||ot.isInstancedMesh&&Xt.instancingMorph===!0&&ot.morphTexture===null||ot.isInstancedMesh&&Xt.instancingMorph===!1&&ot.morphTexture!==null||Xt.envMap!==te||st.fog===!0&&Xt.fog!==Ot||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==ee.numPlanes||Xt.numIntersection!==ee.numIntersection)||Xt.vertexAlphas!==Me||Xt.vertexTangents!==we||Xt.morphTargets!==Qt||Xt.morphNormals!==Fe||Xt.morphColors!==Mn||Xt.toneMapping!==Qe||Xt.morphTargetsCount!==On||!!Xt.lightProbeGrid!=S.state.lightProbeGridArray.length>0)&&(Re=!0):(Re=!0,Xt.__version=st.version);let Ti=Xt.currentProgram;Re===!0&&(Ti=Da(st,K,ot),z&&st.isNodeMaterial&&z.onUpdateProgram(st,Ti,Xt));let Ki=!1,Is=!1,Ro=!1;const Ge=Ti.getUniforms(),dn=Xt.uniforms;if(w.useProgram(Ti.program)&&(Ki=!0,Is=!0,Ro=!0),st.id!==Q&&(Q=st.id,Is=!0),Xt.needsLights){const Ze=km(S.state.lightProbeGridArray,ot);Xt.lightProbeGrid!==Ze&&(Xt.lightProbeGrid=Ze,Is=!0)}if(Ki||j!==D){w.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),Ge.setValue(X,"projectionMatrix",D.projectionMatrix),Ge.setValue(X,"viewMatrix",D.matrixWorldInverse);const Us=Ge.map.cameraPosition;Us!==void 0&&Us.setValue(X,_t.setFromMatrixPosition(D.matrixWorld)),A.logarithmicDepthBuffer&&Ge.setValue(X,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(st.isMeshPhongMaterial||st.isMeshToonMaterial||st.isMeshLambertMaterial||st.isMeshBasicMaterial||st.isMeshStandardMaterial||st.isShaderMaterial)&&Ge.setValue(X,"isOrthographic",D.isOrthographicCamera===!0),j!==D&&(j=D,Is=!0,Ro=!0)}if(Xt.needsLights&&(Jn.state.sunShadowMap.length>0&&Ge.setValue(X,"sunShadowMap",Jn.state.sunShadowMap,it),Jn.state.directionalShadowMap.length>0&&Ge.setValue(X,"directionalShadowMap",Jn.state.directionalShadowMap,it),Jn.state.spotShadowMap.length>0&&Ge.setValue(X,"spotShadowMap",Jn.state.spotShadowMap,it),Jn.state.pointShadowMap.length>0&&Ge.setValue(X,"pointShadowMap",Jn.state.pointShadowMap,it)),ot.isSkinnedMesh){Ge.setOptional(X,ot,"bindMatrix"),Ge.setOptional(X,ot,"bindMatrixInverse");const Ze=ot.skeleton;Ze&&(Ze.boneTexture===null&&Ze.computeBoneTexture(),Ge.setValue(X,"boneTexture",Ze.boneTexture,it))}ot.isBatchedMesh&&(Ge.setOptional(X,ot,"batchingTexture"),Ge.setValue(X,"batchingTexture",ot._matricesTexture,it),Ge.setOptional(X,ot,"batchingIdTexture"),Ge.setValue(X,"batchingIdTexture",ot._indirectTexture,it),Ge.setOptional(X,ot,"batchingColorTexture"),ot._colorsTexture!==null&&Ge.setValue(X,"batchingColorTexture",ot._colorsTexture,it));const Ns=ht.morphAttributes;if((Ns.position!==void 0||Ns.normal!==void 0||Ns.color!==void 0)&&Z.update(ot,ht,Ti),(Is||Xt.receiveShadow!==ot.receiveShadow)&&(Xt.receiveShadow=ot.receiveShadow,Ge.setValue(X,"receiveShadow",ot.receiveShadow)),(st.isMeshStandardMaterial||st.isMeshLambertMaterial||st.isMeshPhongMaterial)&&st.envMap===null&&K.environment!==null&&(dn.envMapIntensity.value=K.environmentIntensity),dn.dfgLUT!==void 0&&(dn.dfgLUT.value=F3()),Is){if(Ge.setValue(X,"toneMappingExposure",C.toneMappingExposure),Xt.needsLights&&Bm(dn,Ro),Ot&&st.fog===!0&&Gt.refreshFogUniforms(dn,Ot),Gt.refreshMaterialUniforms(dn,st,J,G,S.state.transmissionRenderTarget[D.id]),Xt.needsLights&&Xt.lightProbeGrid){const Ze=Xt.lightProbeGrid;dn.probesSH.value=Ze.texture,dn.probesMin.value.copy(Ze.boundingBox.min),dn.probesMax.value.copy(Ze.boundingBox.max),dn.probesResolution.value.copy(Ze.resolution)}zc.upload(X,Iu(Xt),dn,it)}if(st.isShaderMaterial&&st.uniformsNeedUpdate===!0&&(zc.upload(X,Iu(Xt),dn,it),st.uniformsNeedUpdate=!1),st.isSpriteMaterial&&Ge.setValue(X,"center",ot.center),Ge.setValue(X,"modelViewMatrix",ot.modelViewMatrix),Ge.setValue(X,"normalMatrix",ot.normalMatrix),Ge.setValue(X,"modelMatrix",ot.matrixWorld),st.uniformsGroups!==void 0){const Ze=st.uniformsGroups;for(let Us=0,Po=Ze.length;Us<Po;Us++){const Fu=Ze[Us];St.update(Fu,Ti),St.bind(Fu,Ti)}}return Ti}function Bm(D,K){D.ambientLightColor.needsUpdate=K,D.lightProbe.needsUpdate=K,D.sunLights.needsUpdate=K,D.sunLightShadows.needsUpdate=K,D.directionalLights.needsUpdate=K,D.directionalLightShadows.needsUpdate=K,D.pointLights.needsUpdate=K,D.pointLightShadows.needsUpdate=K,D.spotLights.needsUpdate=K,D.spotLightShadows.needsUpdate=K,D.rectAreaLights.needsUpdate=K,D.hemisphereLights.needsUpdate=K}function Hm(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return rt},this.setRenderTargetTextures=function(D,K,ht){const st=Y.get(D);st.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,st.__autoAllocateDepthBuffer===!1&&(st.__useRenderToTexture=!1),Y.get(D.texture).__webglTexture=K,Y.get(D.depthTexture).__webglTexture=st.__autoAllocateDepthBuffer?void 0:ht,st.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,K){const ht=Y.get(D);ht.__webglFramebuffer=K,ht.__useDefaultFramebuffer=K===void 0},this.setRenderTarget=function(D,K=0,ht=0){rt=D,B=K,V=ht;let st=null,ot=!1,Ot=!1;if(D){const kt=Y.get(D);if(kt.__useDefaultFramebuffer!==void 0){w.bindFramebuffer(X.FRAMEBUFFER,kt.__webglFramebuffer),lt.copy(D.viewport),Et.copy(D.scissor),W=D.scissorTest,w.viewport(lt),w.scissor(Et),w.setScissorTest(W),Q=-1;return}else if(kt.__webglFramebuffer===void 0)it.setupRenderTarget(D);else if(kt.__hasExternalTextures)it.rebindTextures(D,Y.get(D.texture).__webglTexture,Y.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){const Me=D.depthTexture;if(kt.__boundDepthTexture!==Me){if(Me!==null&&Y.has(Me)&&(D.width!==Me.image.width||D.height!==Me.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");it.setupDepthRenderbuffer(D)}}const Jt=D.texture;(Jt.isData3DTexture||Jt.isDataArrayTexture||Jt.isCompressedArrayTexture)&&(Ot=!0);const te=Y.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(te[K])?st=te[K][ht]:st=te[K],ot=!0):D.samples>0&&it.useMultisampledRTT(D)===!1?st=Y.get(D).__webglMultisampledFramebuffer:Array.isArray(te)?st=te[ht]:st=te,lt.copy(D.viewport),Et.copy(D.scissor),W=D.scissorTest}else lt.copy(wt).multiplyScalar(J).floor(),Et.copy(Pt).multiplyScalar(J).floor(),W=se;if(ht!==0&&(st=N),w.bindFramebuffer(X.FRAMEBUFFER,st)&&w.drawBuffers(D,st),w.viewport(lt),w.scissor(Et),w.setScissorTest(W),ot){const kt=Y.get(D.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+K,kt.__webglTexture,ht)}else if(Ot){const kt=K;for(let Jt=0;Jt<D.textures.length;Jt++){const te=Y.get(D.textures[Jt]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+Jt,te.__webglTexture,ht,kt)}}else if(D!==null&&ht!==0){const kt=Y.get(D.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,kt.__webglTexture,ht)}Q=-1};function Uu(D){const K=Y.get(D);return(K.__readFormat!==D.format||K.__readType!==D.type)&&(K.__readFormat=D.format,K.__readType=D.type,K.__formatReadable=A.textureFormatReadable(D.format),K.__typeReadable=A.textureTypeReadable(D.type)),K}this.readRenderTargetPixels=function(D,K,ht,st,ot,Ot,Yt,kt=0){if(!(D&&D.isWebGLRenderTarget)){Pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Jt=Y.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Yt!==void 0&&(Jt=Jt[Yt]),Jt){w.bindFramebuffer(X.FRAMEBUFFER,Jt);try{const te=D.textures[kt],Me=te.format,we=te.type;D.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+kt);const Qt=Uu(te);if(Qt.__formatReadable===!1){Pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Qt.__typeReadable===!1){Pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=D.width-st&&ht>=0&&ht<=D.height-ot&&X.readPixels(K,ht,st,ot,Ft.convert(Me),Ft.convert(we),Ot)}finally{const te=rt!==null?Y.get(rt).__webglFramebuffer:null;w.bindFramebuffer(X.FRAMEBUFFER,te)}}},this.readRenderTargetPixelsAsync=async function(D,K,ht,st,ot,Ot,Yt,kt=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Jt=Y.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Yt!==void 0&&(Jt=Jt[Yt]),Jt)if(K>=0&&K<=D.width-st&&ht>=0&&ht<=D.height-ot){w.bindFramebuffer(X.FRAMEBUFFER,Jt);const te=D.textures[kt],Me=te.format,we=te.type;D.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+kt);const Qt=Uu(te);if(Qt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Qt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Fe=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,Fe),X.bufferData(X.PIXEL_PACK_BUFFER,Ot.byteLength,X.STREAM_READ),X.readPixels(K,ht,st,ot,Ft.convert(Me),Ft.convert(we),0),X.bindBuffer(X.PIXEL_PACK_BUFFER,null);const Mn=rt!==null?Y.get(rt).__webglFramebuffer:null;w.bindFramebuffer(X.FRAMEBUFFER,Mn);const Qe=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await wg(X,Qe,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,Fe),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,Ot),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),X.deleteBuffer(Fe),X.deleteSync(Qe),Ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,K=null,ht=0){const st=Math.pow(2,-ht),ot=Math.floor(D.image.width*st),Ot=Math.floor(D.image.height*st),Yt=K!==null?K.x:0,kt=K!==null?K.y:0;it.setTexture2D(D,0),X.copyTexSubImage2D(X.TEXTURE_2D,ht,0,0,Yt,kt,ot,Ot),w.unbindTexture()},this.copyTextureToTexture=function(D,K,ht=null,st=null,ot=0,Ot=0){let Yt,kt,Jt,te,Me,we,Qt,Fe,Mn;const Qe=D.isCompressedTexture?D.mipmaps[Ot]:D.image;if(ht!==null)Yt=ht.max.x-ht.min.x,kt=ht.max.y-ht.min.y,Jt=ht.isBox3?ht.max.z-ht.min.z:1,te=ht.min.x,Me=ht.min.y,we=ht.isBox3?ht.min.z:0;else{const dn=Math.pow(2,-ot);Yt=Math.floor(Qe.width*dn),kt=Math.floor(Qe.height*dn),D.isDataArrayTexture?Jt=Qe.depth:D.isData3DTexture?Jt=Math.floor(Qe.depth*dn):Jt=1,te=0,Me=0,we=0}st!==null?(Qt=st.x,Fe=st.y,Mn=st.z):(Qt=0,Fe=0,Mn=0);const Ye=Ft.convert(K.format),On=Ft.convert(K.type);let Xt;K.isData3DTexture?(it.setTexture3D(K,0),Xt=X.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(it.setTexture2DArray(K,0),Xt=X.TEXTURE_2D_ARRAY):(it.setTexture2D(K,0),Xt=X.TEXTURE_2D),w.activeTexture(X.TEXTURE0),w.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,K.flipY),w.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),w.pixelStorei(X.UNPACK_ALIGNMENT,K.unpackAlignment);const Jn=w.getParameter(X.UNPACK_ROW_LENGTH),Re=w.getParameter(X.UNPACK_IMAGE_HEIGHT),Ti=w.getParameter(X.UNPACK_SKIP_PIXELS),Ki=w.getParameter(X.UNPACK_SKIP_ROWS),Is=w.getParameter(X.UNPACK_SKIP_IMAGES);w.pixelStorei(X.UNPACK_ROW_LENGTH,Qe.width),w.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Qe.height),w.pixelStorei(X.UNPACK_SKIP_PIXELS,te),w.pixelStorei(X.UNPACK_SKIP_ROWS,Me),w.pixelStorei(X.UNPACK_SKIP_IMAGES,we);const Ro=D.isDataArrayTexture||D.isData3DTexture,Ge=K.isDataArrayTexture||K.isData3DTexture;if(D.isDepthTexture){const dn=Y.get(D),Ns=Y.get(K),Ze=Y.get(dn.__renderTarget),Us=Y.get(Ns.__renderTarget);w.bindFramebuffer(X.READ_FRAMEBUFFER,Ze.__webglFramebuffer),w.bindFramebuffer(X.DRAW_FRAMEBUFFER,Us.__webglFramebuffer);for(let Po=0;Po<Jt;Po++)Ro&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Y.get(D).__webglTexture,ot,we+Po),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Y.get(K).__webglTexture,Ot,Mn+Po)),X.blitFramebuffer(te,Me,Yt,kt,Qt,Fe,Yt,kt,X.DEPTH_BUFFER_BIT,X.NEAREST);w.bindFramebuffer(X.READ_FRAMEBUFFER,null),w.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if(ot!==0||D.isRenderTargetTexture||Y.has(D)){const dn=Y.get(D),Ns=Y.get(K);w.bindFramebuffer(X.READ_FRAMEBUFFER,I),w.bindFramebuffer(X.DRAW_FRAMEBUFFER,O);for(let Ze=0;Ze<Jt;Ze++)Ro?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,dn.__webglTexture,ot,we+Ze):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,dn.__webglTexture,ot),Ge?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Ns.__webglTexture,Ot,Mn+Ze):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Ns.__webglTexture,Ot),ot!==0?X.blitFramebuffer(te,Me,Yt,kt,Qt,Fe,Yt,kt,X.COLOR_BUFFER_BIT,X.NEAREST):Ge?X.copyTexSubImage3D(Xt,Ot,Qt,Fe,Mn+Ze,te,Me,Yt,kt):X.copyTexSubImage2D(Xt,Ot,Qt,Fe,te,Me,Yt,kt);w.bindFramebuffer(X.READ_FRAMEBUFFER,null),w.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else Ge?D.isDataTexture||D.isData3DTexture?X.texSubImage3D(Xt,Ot,Qt,Fe,Mn,Yt,kt,Jt,Ye,On,Qe.data):K.isCompressedArrayTexture?X.compressedTexSubImage3D(Xt,Ot,Qt,Fe,Mn,Yt,kt,Jt,Ye,Qe.data):X.texSubImage3D(Xt,Ot,Qt,Fe,Mn,Yt,kt,Jt,Ye,On,Qe):D.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,Ot,Qt,Fe,Yt,kt,Ye,On,Qe.data):D.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,Ot,Qt,Fe,Qe.width,Qe.height,Ye,Qe.data):X.texSubImage2D(X.TEXTURE_2D,Ot,Qt,Fe,Yt,kt,Ye,On,Qe);w.pixelStorei(X.UNPACK_ROW_LENGTH,Jn),w.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Re),w.pixelStorei(X.UNPACK_SKIP_PIXELS,Ti),w.pixelStorei(X.UNPACK_SKIP_ROWS,Ki),w.pixelStorei(X.UNPACK_SKIP_IMAGES,Is),Ot===0&&K.generateMipmaps&&X.generateMipmap(Xt),w.unbindTexture()},this.initRenderTarget=function(D){Y.get(D).__webglFramebuffer===void 0&&it.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?it.setTextureCube(D,0):D.isData3DTexture?it.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?it.setTexture2DArray(D,0):it.setTexture2D(D,0),w.unbindTexture()},this.resetState=function(){B=0,V=0,rt=null,w.reset(),Bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ss}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=Ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ce._getUnpackColorSpace()}}const vi=(i,t,e)=>new Zt(i,t,e),k3={uSkySun:{value:new L(-.55,.42,.72).normalize()},uSunGlow:{value:vi(1,.8,.5)},uSunGlowAmt:{value:new bt(.16,.3)},uHaze:{value:vi(.86,.84,.72)},uHazeAmt:{value:.45},uHorizGlow:{value:vi(1,.6,.4)},uHorizGlowK:{value:new bt(0,6)},uCloudTop:{value:vi(1,.955,.871)},uCloudMid:{value:vi(.791,.799,.863)},uCloudLow:{value:vi(.392,.423,.597)},uCloudRim:{value:vi(1,.96,.86)},uCloudK:{value:new L(.5,0,0)},uCloudUnder:{value:vi(1,.6,.4)},uWisp:{value:vi(.95,.96,.98)},uSunDisk:{value:vi(0,0,0)},uStars:{value:0},uNight:{value:0},uWorldTint:{value:vi(1,1,1)},uFarTint:{value:vi(1,1,1)},uFarHaze:{value:0},uGlint:{value:0}},O3=`
uniform vec3 uSkySun;
uniform vec3 uSunGlow;
uniform vec2 uSunGlowAmt;
uniform vec3 uHaze;
uniform float uHazeAmt;
uniform vec3 uHorizGlow;
uniform vec2 uHorizGlowK;
uniform vec3 uCloudTop;
uniform vec3 uCloudMid;
uniform vec3 uCloudLow;
uniform vec3 uCloudRim;
uniform vec3 uCloudK;
uniform vec3 uCloudUnder;
uniform vec3 uWisp;
uniform vec3 uSunDisk;
uniform float uStars;
uniform float uNight;
uniform vec3 uWorldTint;
uniform vec3 uFarTint;
uniform float uFarHaze;
uniform float uGlint;
// Emission added after lighting (not tinted by uWorldTint), set by lamp/window/lantern surfaces.
vec3 gEmit = vec3(0.0);
`,Ma={uGradeMul:{value:vi(1,1,1)},uSat:{value:1.05}},oo=i=>new Zt(i),Ct={uTime:{value:0},uSunDir:{value:new L(-.55,.42,.72).normalize()},uSunColor:{value:oo("#fff1dc")},uShadowTint:{value:oo("#8a90b0")},uSkyZenith:{value:oo("#0f6f7d")},uSkyMid:{value:oo("#2fa3c0")},uSkyHorizon:{value:oo("#bfe3e6")},uFogColor:{value:oo("#c6ddd8")},uFogDensity:{value:95e-5},uRimColor:{value:oo("#fff1d0")},uWindDir:{value:new bt(.8,-.6).normalize()},uShadowMap:{value:null},uShadowMat:{value:new ge},uShadowOn:{value:0},uShadowTexel:{value:new bt(1/2048,1/2048)},uShadowRange:{value:300},uShadowCenter:{value:new L},uShadowHalf:{value:55},uNoFringe:{value:0},uLeafTex:{value:null},uSignTex:{value:null},uDither:{value:0},uPush:{value:new en(0,0,.8,0)},...k3},Er=`
uniform float uTime;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform vec3 uShadowTint;
uniform vec3 uSkyZenith;
uniform vec3 uSkyMid;
uniform vec3 uSkyHorizon;
uniform vec3 uFogColor;
uniform float uFogDensity;
uniform vec3 uRimColor;
uniform vec2 uWindDir;
uniform float uNoFringe;
uniform sampler2D uLeafTex;
uniform sampler2D uSignTex;
uniform float uDither;
uniform vec4 uPush;
uniform sampler2D uShadowMap;
uniform mat4 uShadowMat;
uniform float uShadowOn;
uniform vec2 uShadowTexel;
uniform float uShadowRange;
uniform vec3 uShadowCenter;
uniform float uShadowHalf;
${O3}

float hash12(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
float hash13(vec3 p3){ p3 = fract(p3 * 0.1031); p3 += dot(p3, p3.zyx + 31.32); return fract((p3.x + p3.y) * p3.z); }
float vnoise(vec2 p){
  vec2 i = floor(p), f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash12(i), hash12(i + vec2(1.0, 0.0)), u.x), mix(hash12(i + vec2(0.0, 1.0)), hash12(i + vec2(1.0, 1.0)), u.x), u.y);
}
float vnoise3(vec3 p){
  vec3 i = floor(p), f = fract(p); vec3 u = f * f * (3.0 - 2.0 * f);
  float a = mix(mix(hash13(i), hash13(i + vec3(1,0,0)), u.x), mix(hash13(i + vec3(0,1,0)), hash13(i + vec3(1,1,0)), u.x), u.y);
  float b = mix(mix(hash13(i + vec3(0,0,1)), hash13(i + vec3(1,0,1)), u.x), mix(hash13(i + vec3(0,1,1)), hash13(i + vec3(1,1,1)), u.x), u.y);
  return mix(a, b, u.z);
}
float fbm2(vec2 p){ float a = 0.5, s = 0.0; for (int i = 0; i < 4; i++){ s += a * vnoise(p); p = p * 2.03 + 17.1; a *= 0.5; } return s; }

vec3 skyColor(vec3 dir){
  float h = clamp(dir.y, 0.0, 1.0);
  vec3 col = mix(uSkyHorizon, uSkyMid, smoothstep(0.0, 0.2, h));
  col = mix(col, uSkyZenith, smoothstep(0.14, 0.7, h));
  float sd = max(dot(dir, uSkySun), 0.0);
  col += uSunGlow * (pow(sd, 5.0) * uSunGlowAmt.x + pow(sd, 48.0) * uSunGlowAmt.y);
  if (uHorizGlowK.x > 0.0) {
    // Low sun: the horizon glows warm toward it (sunset band), fading around the sky.
    float az = dot(normalize(dir.xz + 1e-5), normalize(uSkySun.xz + 1e-5)) * 0.5 + 0.5;
    col = mix(col, uHorizGlow, clamp(exp(-h * uHorizGlowK.y) * az * az * uHorizGlowK.x, 0.0, 1.0));
  }
  // Warm aerial haze hugging the horizon.
  col = mix(col, uHaze, exp(-h * 26.0) * uHazeAmt);
  return col;
}

vec3 applyFog(vec3 col, vec3 wpos){
  col = col * uWorldTint + gEmit;
  vec3 d = wpos - cameraPosition;
  float dist = length(d);
  float f = 1.0 - exp(-max(dist - 70.0, 0.0) * uFogDensity);
  vec3 dir = d / max(dist, 0.001);
  vec3 fc = mix(uFogColor, skyColor(normalize(vec3(dir.x, 0.03, dir.z))), 0.45);
  fc *= vec3(1.03, 1.0, 0.95);
  return mix(col, fc, f * 0.9);
}

// Directional brush strokes that stick to the surface (world space, planar by dominant normal).
float brush(vec3 wp, vec3 n){
  vec3 an = abs(n);
  vec2 p = an.y > max(an.x, an.z) ? wp.xz : (an.x > an.z ? wp.zy : wp.xy);
  float ang = vnoise(p * 0.12) * 3.14159;
  float c = cos(ang), s = sin(ang);
  vec2 q = mat2(c, -s, s, c) * p;
  // Band-limited by pixel footprint: stroke octaves fade to their mean before they can alias.
  float fp = length(wp - cameraPosition) * 0.0011;
  float k1 = 1.0 - smoothstep(0.25, 0.6, fp * 6.0), k2 = 1.0 - smoothstep(0.25, 0.6, fp * 13.0);
  return 0.5 + (vnoise(q * vec2(1.1, 6.0)) - 0.5) * 0.6 * k1 + (vnoise(q * vec2(2.3, 13.0)) - 0.5) * 0.4 * k2;
}

// Toon-thresholded shadow map: 1 = sunlit, 0 = in shadow. Canopy shadows get sun flecks.
bool gFastShadow = false;
float shadowVis(vec3 wpos, vec3 N){
  if (uShadowOn < 0.5) return 1.0;
  vec2 rel = abs(wpos.xz - uShadowCenter.xz);
  float edge = smoothstep(uShadowHalf * 0.82, uShadowHalf * 0.98, max(rel.x, rel.y));
  if (edge >= 1.0) return 1.0;
  vec3 p = wpos + N * 0.05 + uSunDir * 0.04;
  vec4 sc = uShadowMat * vec4(p, 1.0);
  vec3 s = sc.xyz / sc.w;
  if (s.x <= 0.0 || s.x >= 1.0 || s.y <= 0.0 || s.y >= 1.0 || s.z >= 1.0) return 1.0;
  vec2 tc = s.xy / uShadowTexel - 0.5;
  vec2 f = fract(tc);
  vec2 b0 = (floor(tc) + 0.5) * uShadowTexel;
  if (gFastShadow) {
    // Foliage: one bilinear 2x2 tap is plenty under the leaf texture (and far cheaper on canopies).
    float l00 = step(s.z - 0.0008, texture(uShadowMap, b0).r);
    float l10 = step(s.z - 0.0008, texture(uShadowMap, b0 + vec2(uShadowTexel.x, 0.0)).r);
    float l01 = step(s.z - 0.0008, texture(uShadowMap, b0 + vec2(0.0, uShadowTexel.y)).r);
    float l11 = step(s.z - 0.0008, texture(uShadowMap, b0 + uShadowTexel).r);
    return mix(mix(mix(l00, l10, f.x), mix(l01, l11, f.x), f.y), 1.0, edge);
  }
  // 3x3 bilinear PCF from a 4x4 texel footprint: smooth, stair-free edges.
  float L[16];
  float gap = 0.0, n = 0.0;
  for (int j = 0; j < 4; j++) for (int i = 0; i < 4; i++) {
    float d = texture(uShadowMap, b0 + vec2(float(i - 1), float(j - 1)) * uShadowTexel).r;
    float lit = step(s.z - 0.0008, d);
    L[j * 4 + i] = lit;
    gap += (1.0 - lit) * (s.z - d);
    n += 1.0 - lit;
  }
  float vis = 0.0;
  for (int j = 0; j < 3; j++) for (int i = 0; i < 3; i++) {
    float a = mix(L[j * 4 + i], L[j * 4 + i + 1], f.x);
    float c = mix(L[(j + 1) * 4 + i], L[(j + 1) * 4 + i + 1], f.x);
    vis += mix(a, c, f.y);
  }
  vis /= 9.0;
  float g = n > 0.0 ? gap / n * uShadowRange : 0.0;
  // Dappled sunlight through leaves: only when the occluder is high above (canopy).
  float fl = vnoise(wpos.xz * 1.1 + vec2(uTime * 0.12, 0.0)) * 0.65 + vnoise(wpos.xz * 2.7) * 0.35;
  float fleck = smoothstep(0.62, 0.7, fl) * smoothstep(3.0, 5.0, g);
  vis = max(smoothstep(0.35, 0.65, vis), fleck);
  return mix(vis, 1.0, edge);
}

// Three-step cel lighting (lit / shadow / dark shadow), painterly terminator, rim light.
// Set by the skin branch: one crisp cel step on the form, but cast shadows (hair) stay soft.
float gSoftCast = 0.0;
// Rider cloth: gentle form shade where the blouse turns away from the camera.
float gForm = 0.0;
vec3 toonT(vec3 base, vec3 N, vec3 wpos, float jitter, float paint, float rimAmt, float soft, vec3 shTint){
  float br = brush(wpos, N);
  float t = dot(N, uSunDir) + (br - 0.5) * 0.32 * paint + jitter;
  float sv = shadowVis(wpos, N);
  // Skin (the only very soft material): cast shadows from hair/cap fall softly, no hard seams.
  if (soft > 0.12 || gSoftCast > 0.5) sv = mix(sv, 1.0, 0.45);
  float lit = smoothstep(0.02 - soft, 0.06 + soft, t) * sv;
  float mid = smoothstep(-0.5 - soft, -0.44 + soft, t);
  vec3 cLit = base * uSunColor;
  // High-albedo surfaces (blouse, plaster, socks) shade to a light, less saturated blue-grey so
  // they read as white-in-shade, never as holes or sky.
  float al = dot(base, vec3(0.2126, 0.7152, 0.0722));
  float chroma = max(base.r, max(base.g, base.b)) - min(base.r, min(base.g, base.b));
  float whiteK = smoothstep(0.35, 0.75, al) * (1.0 - smoothstep(0.12, 0.3, chroma));
  vec3 cSh = base * mix(shTint, vec3(0.37, 0.4, 0.52), whiteK);
  vec3 cDk = cSh * vec3(0.7, 0.72, 0.84);
  vec3 col = mix(cDk, cSh, max(mid, 1.0 - sv));
  col = mix(col, cLit, lit);
  col += base * uSkyMid * 0.1 * (N.y * 0.5 + 0.5);
  // Warm bounce light from the sunlit ground (the golden-hour warmth, without yellowing whites).
  col += base * vec3(0.07, 0.045, 0.02) * (0.5 - N.y * 0.5) * (1.0 - lit);
  vec3 V = normalize(cameraPosition - wpos);
  float fr = 1.0 - max(dot(N, V), 0.0);
  float rim = smoothstep(0.58, 0.72, fr) * rimAmt;
  float sunSide = smoothstep(-0.3, 0.3, dot(N, uSunDir) + 0.2) * (0.3 + 0.7 * sv);
  col += uRimColor * base * rim * (0.2 + 0.8 * sunSide) * 0.8;
  // Skin turning away from the camera takes one soft cel shade (far cheek in 3/4, jaw edges).
  if (gSoftCast > 0.5) col = mix(col, cSh, smoothstep(0.46, 0.6, fr) * 0.75);
  if (gForm > 0.0) col = mix(col, cSh, smoothstep(0.42, 0.62, fr) * gForm);
  col *= 1.0 + (br - 0.5) * 0.14 * paint;
  return min(col, vec3(0.97));
}
vec3 toon(vec3 base, vec3 N, vec3 wpos, float jitter, float paint, float rimAmt, float soft){
  return toonT(base, N, wpos, jitter, paint, rimAmt, soft, uShadowTint);
}
`,Ta=`
layout(location = 0) out vec4 gColor;
layout(location = 1) out vec4 gNormal;
uniform float uId;
uniform float uMask;
// Coverage for alpha-cut cards: with MSAA + alphaToCoverage this becomes a per-sample mask, so
// blade and leaf edges resolve smoothly instead of crawling as the camera moves.
float gAlpha = 1.0;
// Without MSAA, alpha-to-coverage has a single sample and turns partial alpha fully opaque
// (spoke blur disc, near leaf cards). Then a screen-fixed 4x4 ordered dither stands in for it.
const float BAYER4[16] = float[16](0.0, 8.0, 2.0, 10.0, 12.0, 4.0, 14.0, 6.0, 3.0, 11.0, 1.0, 9.0, 15.0, 7.0, 13.0, 5.0);
void writeOut(vec3 col, vec3 wN, float mask){
  if (uDither > 0.5 && gAlpha < 0.999) {
    ivec2 q = ivec2(gl_FragCoord.xy) & 3;
    if (gAlpha * 16.0 <= BAYER4[q.y * 4 + q.x] + 0.5) discard;
    gAlpha = 1.0;
  }
  vec3 vn = normalize((viewMatrix * vec4(wN, 0.0)).xyz);
  gColor = vec4(col, gAlpha);
  gNormal = vec4(vn.xy * 0.5 + 0.5, uId / 32.0, mask);
}
`,B3=`
float leafShape(vec2 uv){
  vec2 q = uv - 0.5;
  if (dot(q, q) < 0.15 * 0.15) return 1.0;
  // Seven pointed leaves (vesica outlines) of uneven length radiating from a small core: the
  // card edge reads as a serrated leaf cluster even when a near canopy fills the screen.
  for (int i = 0; i < 7; i++) {
    float fi = float(i);
    float ang = fi * 0.8976 + 0.3 + 0.25 * sin(fi * 2.7);
    vec2 dv = vec2(cos(ang), sin(ang));
    float L = 0.12 + 0.075 * fract(sin(fi * 12.9898) * 43758.5453);
    vec2 d = q - dv * (0.08 + L);
    float along = dot(d, dv), across = dot(d, vec2(-dv.y, dv.x));
    float k = 1.0 - along * along / (L * L);
    if (k > 0.0 && abs(across) < 0.062 * k) return 1.0;
  }
  return 0.0;
}
`,rm=`
${Er}
in float aMat;
in float aWind;
out vec3 vWPos;
out vec3 vN;
out vec3 vCol;
out vec2 vUv;
out vec3 vObj;
flat out int vMat;

vec3 windOffset(vec3 wp, float w){
  // Coherent wind: every blade leans the same way, and gust bands travel downwind.
  vec2 d = uWindDir;
  float along = dot(wp.xz, d);
  float wave = sin(along * 0.22 - uTime * 2.1) * 0.5 + 0.5;
  wave = wave * wave;
  float flutter = sin(uTime * 3.3 + dot(wp.xz, vec2(1.7, 2.3))) * 0.12;
  float gust = vnoise(wp.xz * 0.03 - d * uTime * 0.35);
  float k = 0.22 + wave * 0.55 + gust * 0.35 + flutter;
  vec3 o = vec3(d.x, 0.0, d.y) * k * w * 0.34;
  o.y = -w * k * k * 0.08;
  return o;
}

void main(){
  vec3 pos = position;
  mat4 m = modelMatrix;
#ifdef USE_INSTANCING
  m = modelMatrix * instanceMatrix;
#endif
  int mt = int(aMat + 0.5);
  vec3 ipos = m[3].xyz;
  float ph = hash12(floor(ipos.xz * 3.0)) * 6.2831;
  if (mt == 12) {
    float flap = sin(uTime * 16.0 + ph * 3.0) * 1.1;
    float ax = abs(pos.x);
    pos = vec3(sign(pos.x) * ax * cos(flap), pos.y + ax * sin(flap), pos.z);
  }
  vec4 wp = m * vec4(pos, 1.0);
  if (mt == 12) {
    float t = uTime * 0.8;
    wp.xyz += vec3(sin(t * 0.7 + ph) * 1.4 + sin(t * 1.9 + ph * 2.0) * 0.35,
                   sin(t * 1.3 + ph) * 0.3 + sin(t * 3.7 + ph) * 0.08,
                   cos(t * 0.5 + ph) * 1.4);
  }
  if (mt == 18) {
    // Drifting light motes / seed fluff in a box that wraps around the camera.
    vec3 base = ipos;
    base.xz += uWindDir * uTime * 0.6;
    base.y += sin(uTime * 0.4 + ph) * 0.6;
    vec3 rel = base - cameraPosition;
    rel.xz = mod(rel.xz + 18.0, 36.0) - 18.0;
    rel.y = mod(rel.y + 1.0, 7.0) - 1.0;
    vec3 c = cameraPosition + rel + vec3(0.0, 0.2, 0.0);
    // Camera-facing billboard; motes closer than ~5 m collapse (never big blobs on the lens).
    float near = smoothstep(4.0, 8.0, length(rel)) * (0.55 + 0.9 * hash12(ipos.xz * 7.1));
    vec3 right = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
    vec3 up = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
    wp = vec4(c + (right * position.x + up * position.y) * near, 1.0);
  }
  if (aWind > 0.0) wp.xyz += windOffset(wp.xyz, aWind);
  if (aWind > 0.0 && uPush.w > 0.0) {
    vec2 pd = wp.xz - uPush.xy;
    float pl = length(pd);
    float pf = (1.0 - smoothstep(uPush.z * 0.35, uPush.z, pl)) * uPush.w;
    wp.xz += pd / max(pl, 1e-3) * pf * min(aWind, 1.0) * 0.45;
    wp.y -= pf * min(aWind, 1.0) * 0.12;
  }
  vWPos = wp.xyz;
  vN = normalize(mat3(m) * normal);
  vCol = color;
#ifdef USE_INSTANCING_COLOR
  vCol *= instanceColor;
#endif
  vUv = uv;
  vObj = position;
  vMat = mt;
  gl_Position = projectionMatrix * viewMatrix * wp;
  if (mt == 21 && uNoFringe > 0.5) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
}
`,am=`
// Compile-time material set: branches for ids the mesh never carries fold away (smaller program,
// fewer registers, better occupancy). Default: every branch.
#ifndef MT_MASK_V
#define MT_MASK_V 0xFFFFFFFFu
#endif
const uint MT_MASK = MT_MASK_V;
#define HAS(x) ((MT_MASK & (1u << uint(x))) != 0u)
${Er}
${Ta}
${B3}
in vec3 vWPos;
in vec3 vN;
in vec3 vCol;
in vec2 vUv;
in vec3 vObj;
flat in int vMat;
// Per-material extras (see uberWith): bike lamp glow, spoke motion blur.
uniform float uLamp;
uniform float uBlur;

vec2 cellular(vec2 p){
  vec2 i = floor(p), f = fract(p); float d = 8.0; vec2 best = vec2(0.0);
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec2 g = vec2(float(x), float(y));
    vec2 o = vec2(hash12(i + g), hash12(i + g + 17.3));
    vec2 r = g + o - f; float dd = dot(r, r);
    if (dd < d) { d = dd; best = g; }
  }
  return vec2(sqrt(d), hash12(i + best + 41.7));
}

// Anti-aliased periodic line of half-width hw (cell units) on every integer of x. Once cells shrink
// below a few pixels it fades to its average coverage instead of crawling (moiré / shimmer).
float aaLine(float x, float hw){
  float w = fwidth(x);
  float d = abs(fract(x + 0.5) - 0.5);
  float l = 1.0 - smoothstep(hw - w, hw + w, d);
  return mix(l, 2.0 * hw, smoothstep(0.2, 0.5, w));
}
float aaStep(float e, float x){ float w = fwidth(x) * 0.7 + 1e-5; return smoothstep(e - w, e + w, x); }
// Fine-detail fade: 1 while the pattern of frequency x is resolvable, 0 when it would alias.
float aaKeep(float x){ return 1.0 - smoothstep(0.15, 0.45, fwidth(x)); }

void main(){
  vec3 N = normalize(vN);
  if (!gl_FrontFacing && vMat != 17 && vMat != 21) N = -N;
  vec3 base = vCol;
  float paint = 1.0, rim = 0.55, soft = 0.03, jit = 0.0, leafHi = 0.0;
  bool card = false;
  vec3 emis = vec3(0.0);
  float mask = uMask;
  int mt = vMat;

  if ((HAS(20) && mt == 20)) {           // flower card: five rounded petals + a golden eye, alpha-cut
    vec2 d = vUv - 0.5;
    float r = length(d), th = atan(d.y, d.x);
    float petal = 0.3 + 0.16 * cos(th * 5.0);
    float edge = petal - r;
    float fa = clamp(edge / max(fwidth(edge), 1e-4) + 0.5, 0.0, 1.0);
    if (fa < 0.02) discard;
    gAlpha = fa;
    base = mix(vec3(0.95, 0.62, 0.08), base, smoothstep(0.08, 0.11, r)) * (0.85 + 0.3 * r / petal);
    N = normalize(mix(N, vec3(0.0, 1.0, 0.0), 0.5));
    mask = -1.0; paint = 0.3; rim = 0.3;
  }
  float leafTone = -1.0, leafVar = 0.5;
  if ((HAS(17) && mt == 17) || (HAS(21) && mt == 21)) { // leaf card: painted leaf cluster from the atlas (uv already in the atlas)
    vec4 lt = texture(uLeafTex, vUv);
    // Sharpen the mipmapped coverage to ~1 px, then hand it to alpha-to-coverage.
    float a = clamp((lt.a - 0.5) / max(fwidth(lt.a), 1e-3) + 0.5, 0.0, 1.0);
    if (a < 0.02) discard;
    gAlpha = a;
    leafTone = lt.r; leafVar = lt.g;
    mt = 1;
    mask = -1.0;
    card = true;
  }
  if ((HAS(1) && mt == 1)) {            // foliage: painted leaf clumps
    gFastShadow = true;
    vec3 an = abs(N);
    // Close to the camera the leaf cells get smaller and softer so they read as foliage, not facets.
    float nearK = 1.0 - smoothstep(5.0, 16.0, distance(vWPos, cameraPosition));
    vec2 p = (an.y > 0.55 ? vWPos.xz : (an.x > an.z ? vWPos.zy : vWPos.xy)) * mix(1.9, 4.2, nearK);
    // Second octave from cheap value noise (a second cellular lookup cost ~10% fps under canopies).
    float n2 = vnoise(p * 2.6 + 5.0);
    if (card) {
      // Cards already carry a leaf silhouette: value noise alone is enough (and cheap: they overlap).
      float n1 = vnoise(p * 1.1);
      jit = ((n1 - 0.5) * 0.8 + (n2 - 0.5) * 0.3) * mix(1.0, 0.6, nearK);
      leafHi = smoothstep(0.62, 0.9, n2) * 0.6;
    } else {
      vec2 c = cellular(p);
      jit = ((c.y - 0.5) * 0.7 + (n2 - 0.5) * 0.3 - smoothstep(0.5, 0.95, c.x) * 0.3) * mix(1.0, 0.6, nearK);
      leafHi = smoothstep(0.62, 0.9, n2) * (1.0 - smoothstep(0.3, 0.8, c.x));
      // Canopy surface painted with atlas leaves in two overlapping world-space layers (textureGrad
      // keeps the mip choice continuous across the fract() wrap: no seam lines).
      vec2 wp = (an.y > 0.55 ? vWPos.xz : (an.x > an.z ? vWPos.zy : vWPos.xy)) * 1.35;
      vec2 wq = mat2(0.8, -0.6, 0.6, 0.8) * wp * 1.6 + 3.7;
      vec2 cA = vec2(0.0, 0.5), cB = vec2(0.5, 0.0); // ovate + small-leaf cells
      vec4 la = textureGrad(uLeafTex, cA + fract(wp) * 0.5, dFdx(wp) * 0.5, dFdy(wp) * 0.5);
      vec4 lb = textureGrad(uLeafTex, cB + fract(wq) * 0.5, dFdx(wq) * 0.5, dFdy(wq) * 0.5);
      float ka = smoothstep(0.35, 0.65, la.a), kb = smoothstep(0.35, 0.65, lb.a);
      leafTone = mix(mix(0.1, lb.r * 0.85, kb), la.r, ka);
      leafVar = mix(lb.g, la.g, ka);
    }
    // Grey light probe: the canopy palette is applied to the toon light response below.
    base = vec3(0.25);
    // Low paint/jitter: thresholding smooth noise draws its isolines, which read as concentric
    // contour rings on a near bush. The painted leaves carry the texture instead.
    if (!card) jit *= 0.55;
    paint = card ? 0.25 : 0.4; rim = 0.5;
    // Cards brushing past the lens fade out through coverage instead of popping at the near plane.
    if (card) gAlpha *= smoothstep(0.25, 0.9, distance(vWPos, cameraPosition));
  } else if ((HAS(2) && mt == 2)) {     // dark stained vertical wall boards
    vec2 tg = normalize(vec2(-N.z, N.x) + 1e-4);
    float s = dot(vWPos.xz, tg);
    float bx = s / 0.21;
    float board = floor(bx);
    // Per-board tone, seams, fine vertical grain and the odd knot (all fade before they alias).
    float tone = 0.88 + 0.2 * hash12(vec2(board, 3.7));
    float grain = (vnoise(vec2(s * 55.0, vWPos.y * 1.6 + board * 7.0)) - 0.5) * 0.22 * aaKeep(s * 55.0);
    vec2 kp = vec2(fract(bx) - 0.5, fract(vWPos.y * 0.6 + hash12(vec2(board, 9.1))) - 0.5) * vec2(0.21, 1.66);
    float knot = (1.0 - smoothstep(0.012, 0.03, length(kp))) * step(0.7, hash12(vec2(board, floor(vWPos.y * 0.6))));
    base *= tone * (1.0 + grain) * (1.0 - 0.45 * aaLine(bx, 0.045)) * (1.0 - knot * 0.35 * aaKeep(bx * 8.0));
    // Weathering: darker and mossier toward the stone footing.
    base = mix(base, base * vec3(0.8, 0.9, 0.7), (1.0 - smoothstep(0.3, 1.0, vWPos.y)) * 0.6);
    paint = 0.5;
  } else if ((HAS(3) && mt == 3)) {     // kawara roof tiles (uv in metres): ribs down the slope, course lines
    vec2 t = vec2(vUv.x / 0.25, vUv.y / 0.28);
    vec2 id = floor(t);
    float cu = fract(t.x);
    float rib = 0.5 + 0.5 * sin(cu * 6.2831);
    float var = 0.85 + 0.3 * hash12(id);
    base = mix(vec3(0.0144, 0.0185, 0.0203), vec3(0.0409, 0.0529, 0.0612), rib) * (vCol.r > 0.5 ? 1.0 : 0.9) * var;
    // Each course's lower lip: dark gap then a lit rounded edge, anti-aliased.
    float lip = aaLine(t.y, 0.06);
    float edge = aaLine(t.y - 0.1, 0.05);
    base *= (1.0 - 0.55 * lip) * (1.0 + 0.7 * edge * rib);
    // Lichen / weathering blooms, stronger toward the eaves (low uv.y is the gutter edge).
    float lich = smoothstep(0.62, 0.8, vnoise(vUv * 3.1 + 11.0)) * (1.0 - smoothstep(0.0, 2.2, vUv.y) * 0.6);
    base = mix(base, vec3(0.12, 0.13, 0.07), lich * 0.5);
    paint = 0.4; rim = 1.2;
  } else if ((HAS(4) && mt == 4)) {     // shoji: matte cream paper in a wooden lattice (daylight, no glow)
    float frame = max(aaLine(vUv.x * 5.0, 0.045), aaLine(vUv.y * 4.0, 0.04));
    frame = max(frame, 1.0 - aaStep(0.03, vUv.x) * aaStep(0.03, vUv.y) * (1.0 - aaStep(0.97, vUv.x)) * (1.0 - aaStep(0.97, vUv.y)));
    float fib = (vnoise(vUv * vec2(40.0, 90.0)) - 0.5) * 0.08 * aaKeep(vUv.y * 90.0);
    base = mix(vec3(0.8, 0.72, 0.53) * (1.0 + fib), vec3(0.08, 0.05, 0.03), frame);
    paint = 0.3;
    gEmit = vec3(1.0, 0.64, 0.32) * (1.0 - frame) * uNight * step(0.3, hash12(floor(vWPos.xz / 6.0))) * 0.9;
  } else if ((HAS(5) && mt == 5)) {     // glass: dark interior, sky sheen streak, faint warm depth
    float frame = max(aaLine(vUv.x * 3.0, 0.03), aaLine(vUv.y * 2.0, 0.025));
    frame = max(frame, 1.0 - aaStep(0.04, vUv.x) * (1.0 - aaStep(0.96, vUv.x)));
    // One broad soft sheen (a sharp repeating stripe shimmered as the camera moved).
    float streak = 1.0 - smoothstep(0.0, 0.35, abs(vUv.x * 0.8 + vUv.y * 0.6 - 0.75));
    vec3 glass = vec3(0.03, 0.045, 0.05) + uSkyMid * 0.16 * streak + vec3(0.12, 0.07, 0.03) * (1.0 - vUv.y) * 0.5;
    base = mix(glass, vec3(0.06, 0.04, 0.025), frame);
    paint = 0.2; rim = 0.0;
    gEmit = vec3(1.0, 0.6, 0.3) * (1.0 - frame) * uNight * step(0.45, hash12(floor(vWPos.xz / 6.0) + 3.1)) * 0.7;
  } else if ((HAS(6) && mt == 6)) {     // grass blades: soft up-facing normals, no ink
    N = normalize(mix(N, vec3(0.0, 1.0, 0.0), 0.7));
    // Cool dense grass: offset the warm sun so lit tips land near the authored #6f9a3e.
    base *= vec3(1.0, 1.22, 1.75);
    // Wind-sway bands: tips brighten where the travelling gust wave (same as windOffset) leans them.
    float wv = sin(dot(vWPos.xz, uWindDir) * 0.22 - uTime * 2.1) * 0.5 + 0.5;
    base *= 1.0 + smoothstep(0.5, 1.0, wv) * clamp(vObj.y * 1.3 - 0.25, 0.0, 1.0) * 0.28;
    paint = 0.8; rim = 0.7; soft = 0.06;
    mask = -1.0;
  } else if ((HAS(7) && mt == 7)) {     // skin: a single clean cel step, soft cast shadows
    paint = 0.0; soft = 0.065; rim = 0.5; gSoftCast = 1.0;
  } else if ((HAS(22) && mt == 22)) {    // glasses acetate: flat, clean, no brush strokes
    paint = 0.0; soft = 0.02; rim = 0.0;
  } else if ((HAS(8) && mt == 8)) {     // cloth
    paint = 0.6; rim = 0.7;
    if (uId == 13.0) gForm = 0.45;
  } else if ((HAS(9) && mt == 9)) {     // bark / weathered wood
    base *= 0.85 + 0.25 * vnoise(vec2(atan(vObj.x, vObj.z) * 3.0, vWPos.y * 0.7) * 2.0);
    paint = 1.2;
  } else if ((HAS(10) && mt == 10)) {    // painted metal / signs
    paint = 0.3; rim = 0.5;
  } else if ((HAS(26) && mt == 26) || (HAS(29) && mt == 29)) { // chrome / glossy enamel: finished after the toon pass
    paint = (HAS(26) && mt == 26) ? 0.0 : 0.2; rim = 0.3; soft = 0.02;
  } else if ((HAS(27) && mt == 27)) {    // lamp lens: glassy by day, glows with uLamp
    float fr = 1.0 - max(dot(N, normalize(cameraPosition - vWPos)), 0.0);
    base = mix(base, vec3(0.92, 0.93, 0.9), 0.25 + 0.5 * fr * fr);
    emis = vec3(1.0, 0.84, 0.55) * uLamp * 2.6;
    paint = 0.0; rim = 0.0;
  } else if ((HAS(28) && mt == 28)) {    // spokes (uv.y 0) giving way to a soft motion-blur disc (uv.y 1) with speed
    if (vUv.y > 0.5) {
      float r = length(vObj.yz);
      gAlpha = uBlur * (0.24 + 0.05 * smoothstep(0.08, 0.26, r));
      N = normalize(mix(N, vec3(0.0, 1.0, 0.0), 0.5));
      mask = -1.0;
    } else gAlpha = 1.0 - uBlur;
    if (gAlpha < 0.03) discard;
    paint = 0.0; rim = 0.4; soft = 0.02;
  } else if ((HAS(11) && mt == 11)) {    // ground: grass meadow paint
    float n = fbm2(vWPos.xz * 0.11);
    float fl = hash12(floor(vWPos.xz * 2.3));
    base *= 0.82 + 0.36 * n;
    base = mix(base, base * vec3(1.2, 1.2, 0.8), step(0.93, fl) * 0.5);
    paint = 1.6; rim = 0.0;
  } else if ((HAS(12) && mt == 12)) {    // butterfly (bright, unshaded)
    gColor = vec4(applyFog(base * 0.92, vWPos), 1.0);
    gNormal = vec4(0.5, 0.5, uId / 32.0, -1.0);
    return;
  } else if ((HAS(13) && mt == 13)) {    // stone
    base *= 0.8 + 0.35 * vnoise(vWPos.xz * 4.0 + vWPos.y * 3.0);
    paint = 1.4;
  } else if ((HAS(23) && mt == 23) || (HAS(24) && mt == 24)) { // painted signage from the atlas; 24 = lit (vending, phone)
    vec4 sg = texture(uSignTex, vUv);
    if (sg.a < 0.5) discard;
    base = sg.rgb * vCol;
    paint = 0.12; rim = 0.3; soft = 0.05;
    if ((HAS(24) && mt == 24)) emis = base * 0.28;
    // Dusk: lit panels (vending, phone) glow; painted shop signs catch a little lamplight.
    gEmit = base * uNight * ((HAS(24) && mt == 24) ? 0.7 : 0.18);
  } else if ((HAS(25) && mt == 25)) {    // plaster: rain streaks under the eaves, grime toward the ground
    vec2 tg = normalize(vec2(-N.z, N.x) + 1e-4);
    float sx = dot(vWPos.xz, tg);
    float st = vnoise(vec2(sx * 7.0, vWPos.y * 0.35)) * vnoise(vec2(sx * 2.3 + 4.0, 1.0));
    base *= 1.0 - 0.16 * smoothstep(0.3, 0.6, st) * aaKeep(sx * 7.0);
    base *= mix(0.84, 1.0, smoothstep(0.2, 1.4, vObj.y));
    paint = 0.7;
  } else if ((HAS(14) && mt == 14)) {    // paper lantern (soft, never a lamp in daylight)
    emis = base * 0.18;
    // Albedo-driven: paper lanterns bloom, dark shop interiors stay a warm dim glow.
    gEmit = (base * 2.2 + vec3(0.26, 0.14, 0.05)) * uNight;
    paint = 0.3;
  } else if ((HAS(15) && mt == 15)) {    // hair: strand highlights
    float s = vnoise(vec2(atan(vObj.x, vObj.z) * 9.0, vObj.y * 3.0));
    base *= 0.85 + 0.3 * s;
    paint = 0.3; rim = 1.4; soft = 0.02;
  } else if ((HAS(16) && mt == 16)) {    // yellow/black pole guard
    float st = aaStep(0.5, fract(vWPos.y * 2.2 + atan(vObj.x, vObj.z) * 0.16));
    base = mix(vec3(0.02, 0.02, 0.02), vec3(0.9, 0.62, 0.04), st);
    paint = 0.3;
  } else if ((HAS(18) && mt == 18)) {    // light mote
    vec2 d = vUv - 0.5;
    float a = 1.0 - smoothstep(0.2, 0.5, length(d));
    if (a < 0.5) discard;
    // Only float in the shade under canopies and eaves, low down: sunbeam dust, never sky specks.
    float shade = 1.0 - shadowVis(vec3(vWPos.x, 0.0, vWPos.z), vec3(0.0, 1.0, 0.0));
    if (shade < 0.5 || vWPos.y > 5.0) discard;
    // ~60% coverage (the Kuwahara pass melts the dither into a soft glow).
    if (hash12(floor(gl_FragCoord.xy)) > 0.6) discard;
    gColor = vec4(vec3(1.0, 0.9, 0.62) * 1.02 * uWorldTint, 1.0);
    gNormal = vec4(0.5, 0.5, uId / 32.0, -1.0);
    return;
  } else if ((HAS(31) && mt == 31)) {    // stone-lantern fire box: dark by day, a warm flame at dusk
    gEmit = vec3(1.0, 0.58, 0.24) * uNight * 2.2;
  } else if ((HAS(30) && mt == 30)) {    // lamp / vending / sign panel: plain paint by day, lit at night
    paint = 0.3; rim = 0.5;
    gEmit = mix(base, vec3(1.0, 0.93, 0.8), 0.35) * uNight * 1.3;
  } else if ((HAS(19) && mt == 19)) {    // painted distant mountains: authored colour, soft top-lit gradient
    float h = clamp(vObj.y / 160.0, 0.0, 1.0);
    vec3 c = base * (0.9 + 0.18 * h) * (0.94 + 0.12 * brush(vWPos * 0.05, N));
    vec3 V = normalize(vWPos - cameraPosition);
    c = mix(c * uFarTint, skyColor(normalize(vec3(V.x, 0.02, V.z))), 0.25 * (1.0 - h) + uFarHaze * (1.0 - 0.5 * h));
    gColor = vec4(c, 1.0);
    gNormal = vec4(0.5, 0.5, uId / 32.0, uMask);
    return;
  }

  // Skin shades warm (peach/rose) instead of the cool environment shadow.
  // Skin shades to a soft pink-lavender instead of the cool environment shadow.
  vec3 shT = (HAS(7) && mt == 7) ? vec3(0.9, 0.75, 0.7) : (HAS(15) && mt == 15) ? vec3(0.42, 0.4, 0.38) : uShadowTint;
  if ((HAS(7) && mt == 7)) jit += 0.34;
  vec3 col = toonT(base, N, vWPos, jit, paint, rim, soft, shT) + emis;
  if ((HAS(26) && mt == 26) || (HAS(29) && mt == 29)) {
    // Faked reflections: no env map, just the sky gradient over a dark ground with a crisp horizon
    // (chrome), or a sun-and-sky highlight streak (enamel). Bands thinner than a pixel fade out
    // instead of sparkling along thin tubes.
    vec3 V = normalize(cameraPosition - vWPos);
    vec3 R = reflect(-V, N);
    float lumB = dot(base * uSunColor, vec3(0.2126, 0.7152, 0.0722));
    float L = clamp(dot(col, vec3(0.2126, 0.7152, 0.0722)) / max(lumB, 1e-4), 0.0, 1.0);
    float fw = max(fwidth(R.y), 1e-4);
    float keep = clamp(0.05 / fw, 0.0, 1.0);
    if ((HAS(26) && mt == 26)) {
      vec3 sky = mix(uSkyHorizon, uSkyMid, smoothstep(0.08, 0.6, R.y));
      sky = mix(sky, uSkyZenith, smoothstep(0.6, 1.0, R.y));
      // Silver, not teal: the sky only tints the reflection.
      sky = mix(vec3(dot(sky, vec3(0.2126, 0.7152, 0.0722))), sky, 0.45) * 1.08;
      vec3 env = mix(vec3(0.2, 0.175, 0.15) * (0.75 + 0.25 * smoothstep(-0.8, 0.0, R.y)), sky, smoothstep(-fw, fw, R.y + 0.02));
      float band = 1.0 - smoothstep(0.045, 0.045 + fw * 1.5, abs(R.y - 0.09));
      env += vec3(1.0, 0.97, 0.9) * band * keep * 0.7;
      col = env * base * mix(0.5, 1.0, L);
      float sd = dot(R, uSunDir);
      float sfw = max(fwidth(sd), 1e-4);
      col += vec3(1.0, 0.95, 0.85) * smoothstep(0.975 - sfw, 0.975 + sfw, sd) * L * keep * 0.8;
    } else {
      vec3 S = normalize(uSunDir + vec3(0.0, 0.7, 0.0));
      float sd = dot(R, S);
      float sfw = max(fwidth(sd), 1e-4);
      float hi = smoothstep(0.93 - sfw, 0.93 + sfw, sd) * clamp(0.04 / sfw, 0.0, 1.0);
      col += base * uSkyMid * 0.35 * smoothstep(0.1, 0.9, R.y);
      col = mix(col, vec3(0.97, 0.93, 0.88), hi * mix(0.35, 0.8, L));
    }
  }
  if ((HAS(1) && mt == 1)) {
    // Canopy palette over the probe's light response: deep blue-green core (#1b3a2a), near-black
    // band on the far side (#10211d), sunlit clusters (#4f7d3a) only on the sun-facing upper shell.
    vec3 Lr = col * 4.0;
    float sunLit = smoothstep(0.35, 0.8, (Lr.r - uShadowTint.r) / max(uSunColor.r - uShadowTint.r, 0.05));
    float ndl = dot(N, uSunDir);
    vec3 cCore = vec3(0.0103, 0.0423, 0.0232);
    vec3 tintK = mix(vec3(1.0), clamp(vCol / cCore, 0.5, 1.8), 0.6);
    float v = 0.86 + jit * 0.3;
    vec3 core = cCore * tintK * v;
    vec3 band = vec3(0.0056, 0.0152, 0.0122) * tintK;
    vec3 sunC = vec3(0.078, 0.205, 0.042) * tintK * (1.02 + jit * 0.25);
    float farSide = max(smoothstep(-0.2, -0.55, ndl + jit * 0.35), smoothstep(-0.3, -0.8, N.y + jit * 0.25) * 0.2);
    float upper = smoothstep(0.05, 0.5, N.y + ndl * 0.3 + jit * 0.35);
    float clump = smoothstep(0.42, 0.62, vnoise(vWPos.xz * 0.55 + vWPos.y * 0.45) * 0.7 + (jit + 0.5) * 0.3);
    float litC = sunLit * upper * clump;
    vec3 c = mix(core, band, farSide);
    c += core * uSkyMid * 0.5 * max(N.y, 0.0) * (1.0 - litC);
    // Undersides seen from the road: clumpy variation + faint warm ground bounce, never a flat void.
    float under = smoothstep(-0.1, -0.7, N.y);
    c *= 1.0 + under * (clump * 0.6 - 0.1);
    c += vec3(0.012, 0.02, 0.008) * under * (0.5 + jit);
    c = mix(c, sunC, litC);
    c = mix(c, vec3(0.12, 0.25, 0.055), leafHi * litC * 0.45);
    if (leafTone >= 0.0) {
      // Painted leaves: 3-4 tones per leaf (dark core, shaded half, lit half, sunlit edge), with a
      // little hue drift per leaf. Shade + sun response stays from the canopy model above.
      c *= mix(0.5, 1.45, leafTone) * (0.9 + 0.22 * leafVar);
      c = mix(c, sunC * vec3(1.18, 1.12, 0.9), litC * smoothstep(0.62, 0.92, leafTone) * 0.55);
      c = mix(c, c * vec3(1.05, 1.1, 0.72), (leafVar - 0.5) * 0.35);
    }
    col = c;
  }
  col = applyFog(col, vWPos);
  writeOut(col, N, mask);
}
`,kf=new Map;function Of(i,t,e){return new ke({glslVersion:wi,uniforms:{...Ct,uId:{value:i},uMask:{value:t},...e},vertexShader:rm,fragmentShader:am,vertexColors:!0,alphaToCoverage:!0})}function ae(i,t=1,e=js,n=0){const s=`${i}|${t}|${e}|${n>>>0}`;let o=kf.get(s);return o||(o=new ke({glslVersion:wi,uniforms:{...Ct,uId:{value:i},uMask:{value:t}},vertexShader:rm,fragmentShader:am,defines:n?{MT_MASK_V:`0x${(n>>>0).toString(16)}u`}:{},vertexColors:!0,side:e,alphaToCoverage:!0}),o.userData.uber={id:i,mask:t,side:e},kf.set(s,o)),o}function Bf(i){const t=i.attributes.aMat;if(!t)return 4294967295;let e=0;for(let n=0;n<t.count;n++)e|=1<<Math.round(t.getX(n));return e>>>0}function cm(i,t){const e=new Map;i.traverse(n=>{const s=n;if(!s.isMesh)return;const o=s.material;if(!o?.userData?.uber||o.defines?.MT_MASK_V)return;const r=e.get(o)??{bits:0,meshes:[]};r.bits|=Bf(s.geometry);for(const a of t?.(s)??[])r.bits|=Bf(a);r.meshes.push(s),e.set(o,r)});for(const[n,s]of e){const{id:o,mask:r,side:a}=n.userData.uber;s.bits&(1<<17|1<<21)&&(s.bits|=2);const c=ae(o,r,a,s.bits|1);for(const l of s.meshes)l.material=c}return e.size}function H3(){return new ke({glslVersion:wi,side:fn,uniforms:{uLeafTex:Ct.uLeafTex},vertexShader:`
      in float aMat;
      out vec2 vUv; flat out int vMat;
      void main(){
        mat4 m = modelMatrix;
      #ifdef USE_INSTANCING
        m = modelMatrix * instanceMatrix;
      #endif
        vUv = uv; vMat = int(aMat + 0.5);
        gl_Position = projectionMatrix * viewMatrix * m * vec4(position, 1.0);
        if (vMat == 21) gl_Position = vec4(2.0, 2.0, 2.0, 1.0); // fringe cards: no shadow, clipped
      }`,fragmentShader:`
      uniform sampler2D uLeafTex;
      in vec2 vUv; flat in int vMat;
      layout(location = 0) out vec4 o;
      void main(){
        if (vMat == 17 && texture(uLeafTex, vUv).a < 0.5) discard;
        if (vMat == 28 && vUv.y > 0.5) discard; // spoke motion-blur disc casts no shadow
        o = vec4(1.0);
      }`})}function V3(){return new ke({glslVersion:wi,uniforms:{...Ct,uId:{value:0},uMask:{value:0}},side:ti,depthWrite:!1,vertexShader:`
      out vec3 vWPos;
      void main(){ vec4 wp = modelMatrix * vec4(position, 1.0); vWPos = wp.xyz; gl_Position = projectionMatrix * viewMatrix * wp; }`,fragmentShader:`
      ${Er}
      ${Ta}
      in vec3 vWPos;
      void main(){
        vec3 dir = normalize(vWPos - cameraPosition);
        vec3 col = skyColor(dir);
        // Thin cirrus wisps high up.
        float h = max(dir.y, 0.02);
        vec2 p = dir.xz / h * 0.6;
        float w = fbm2(p * vec2(0.5, 2.6) + vec2(uTime * 0.004, 0.0));
        float wisp = smoothstep(0.6, 0.8, w) * smoothstep(0.12, 0.3, dir.y) * (1.0 - smoothstep(0.55, 0.95, dir.y));
        col = mix(col, uWisp, wisp * 0.5);
        float cd = dot(dir, uSkySun);
        if (cd > 0.9) {
          // Sun disk with a soft halo (HDR: the bloom pass turns it into a glow).
          float disk = smoothstep(0.99972, 0.99982, cd);
          col += uSunDisk * (disk + pow(cd, 1400.0) * 0.45 + pow(cd, 160.0) * 0.1);
        }
        if (uStars > 0.0 && dir.y > 0.04) {
          // Soft painted stars (big enough to survive the paint filter), twinkling slowly.
          vec2 sp = dir.xz / (1.0 + dir.y) * 70.0;
          vec2 ci = floor(sp);
          float hs = hash12(ci);
          vec2 off = vec2(hash12(ci + 3.1), hash12(ci + 7.7)) * 0.6 + 0.2;
          float d = length(fract(sp) - off);
          float tw = 0.65 + 0.35 * sin(uTime * (0.8 + hs * 2.5) + hs * 40.0);
          float star = step(0.94, hs) * (1.0 - smoothstep(0.03, 0.11 + 0.08 * fract(hs * 17.0), d)) * tw;
          col += vec3(0.95, 0.95, 1.0) * star * uStars * smoothstep(0.04, 0.3, dir.y) * (1.0 - wisp * 0.8);
        }
        gColor = vec4(col, 1.0);
        gNormal = vec4(0.5, 0.5, 0.0, 0.0);
      }`})}function G3(){return new ke({glslVersion:wi,uniforms:{...Ct,uId:{value:0},uMask:{value:0}},vertexShader:`
      in float aH;
      in vec3 aLobe;
      out vec3 vWPos; out vec3 vN; out vec3 vL; out float vH;
      void main(){
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWPos = wp.xyz; vN = normalize(mat3(modelMatrix) * normal); vH = aH;
        vL = mat3(modelMatrix) * (position - aLobe);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }`,fragmentShader:`
      ${Er}
      ${Ta}
      in vec3 vWPos; in vec3 vN; in vec3 vL; in float vH;
      void main(){
        // Per-lobe shading: each puff is lit like its own ball, blended with the merged normal.
        vec3 N = normalize(mix(normalize(vN), normalize(vL), 0.55));
        float n = vnoise3(vWPos * 0.02) * 0.6 + vnoise3(vWPos * 0.06) * 0.4;
        float t = dot(N, uSkySun) * 0.5 + 0.5 + (n - 0.5) * 0.3 + (vH - 0.4) * 0.25;
        float lit = smoothstep(0.5, 0.54, t);
        float mid = smoothstep(0.3, 0.34, t);
        vec3 cTop = uCloudTop, cMid = uCloudMid, cLow = uCloudLow;
        // Underside (facing down or low in the cloud) always sits in the cool tone.
        float under = smoothstep(0.15, -0.35, N.y) * (1.0 - smoothstep(0.1, 0.35, vH));
        vec3 col = mix(cLow, cMid, mid);
        col = mix(col, cTop, lit);
        col = mix(col, cLow, under * 0.85);
        vec3 V = normalize(cameraPosition - vWPos);
        if (uCloudK.z > 0.0) {
          // Low sun: undersides and low flanks catch warm light, strongest on the sunward side.
          float sAz = dot(normalize(-V.xz + 1e-5), normalize(uSkySun.xz + 1e-5)) * 0.5 + 0.5;
          float low = clamp(under + (1.0 - smoothstep(0.0, 0.55, vH)) * 0.6, 0.0, 1.0);
          col = mix(col, uCloudUnder, uCloudK.z * low * (0.3 + 0.7 * sAz));
        }
        float fr = pow(1.0 - abs(dot(N, V)), 3.0);
        float sunSide = smoothstep(-0.2, 0.4, dot(N, uSkySun));
        col = mix(col, uCloudRim, fr * uCloudK.x * sunSide);   // #fff6e0 rim
        // Backlit silver lining toward a low sun.
        col += uCloudRim * fr * uCloudK.y * pow(max(dot(-V, uSkySun), 0.0), 3.0);
        vec3 dir = -V;
        col = mix(col, skyColor(dir), smoothstep(0.1, 0.0, dir.y) * 0.7 + 0.05);
        gColor = vec4(col, 1.0);
        gNormal = vec4(0.5, 0.5, 0.0, 0.0);
      }`})}const jr={uRefl:{value:null},uReflMat:{value:new ge},uReflOn:{value:0},uReflY:{value:-.25}};function W3(){return new ke({glslVersion:wi,uniforms:{...Ct,...jr,uId:{value:2},uMask:{value:0}},vertexShader:`
      in float aP;
      out vec3 vWPos; out vec2 vUv; out float vP;
      void main(){
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWPos = wp.xyz; vUv = uv; vP = aP;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }`,fragmentShader:`
      ${Er}
      ${Ta}
      uniform sampler2D uRefl; uniform mat4 uReflMat; uniform float uReflOn; uniform float uReflY;
      in vec3 vWPos; in vec2 vUv; in float vP;
      // Young rice tuft in its vertical sheet: three tapering blades from one root, the centre
      // upright and two leaning out (V). x = lateral metres from the root, y = height above water.
      float riceBlades(float x, float y, float H, vec2 rnd, float aa){
        float cov = 0.0;
        for (int k = 0; k < 3; k++){
          float fk = float(k) - 1.0;
          float bh = H * (k == 1 ? 1.0 : 0.72 + 0.2 * rnd.x);
          float t = y / bh;
          if (t > 1.0) continue;
          float lean = fk * (0.36 + 0.24 * rnd.y) + (rnd.x - 0.5) * 0.14;
          float xc = lean * bh * t * (0.5 + 0.5 * t);
          float w = 0.013 * (1.0 - t * 0.88) + 0.0012;
          float we = max(w, aa);
          cov = max(cov, clamp((we - abs(x - xc)) / aa + 0.5, 0.0, 1.0) * (w / we));
        }
        return cov;
      }
      // Walk one family of vertical tuft sheets (planes a = (k+.5)*pa, tufts every pb along b) from
      // the camera side of the view ray down to the water. Returns (coverage, mean height fraction).
      vec2 riceSheet(float a0, float b0, float Da, float Db, float vy, float tmax, float H, float pa, float pb, bool swap, float aa){
        if (abs(Da) < 1e-4) return vec2(0.0);
        float s = sign(Da);
        float a1 = a0 + Da * tmax;
        float k = s > 0.0 ? floor(a1 / pa - 0.5) : ceil(a1 / pa - 0.5);
        float acc = 0.0, yf = 0.0;
        for (int n = 0; n < 8; n++){
          float t = ((k + 0.5) * pa - a0) / Da;
          if (t < 0.0) break;
          float y = t * vy;
          float b = b0 + Db * t;
          float i = floor(b / pb);
          vec2 cell = swap ? vec2(k, i) : vec2(i, k);
          vec2 rnd = vec2(hash12(cell + 7.3), hash12(cell + 19.1));
          float h = H * (0.85 + 0.3 * rnd.y);
          float cov = hash12(cell + 3.7) < 0.1 ? 0.0 : riceBlades(b - (i + 0.5) * pb, y, h, rnd, aa);
          float w = (1.0 - acc) * cov;
          yf += w * min(y / h, 1.0);
          acc += w;
          if (acc > 0.97) break;
          k -= s;
        }
        return vec2(acc, acc > 0.0 ? yf / acc : 0.0);
      }
      void main(){
        vec3 V = normalize(vWPos - cameraPosition);
        vec2 q = vWPos.xz;
        float r1 = vnoise(q * 1.1 + vec2(uTime * 0.3, uTime * 0.2));
        float r2 = vnoise(q * 2.7 - vec2(uTime * 0.25, -uTime * 0.33));
        vec2 rip = vec2(r1 - 0.5, r2 - 0.5);
        vec3 Nw = normalize(vec3(rip.x * 0.07, 1.0, rip.y * 0.07));
        vec3 R = reflect(V, Nw);
        R.y = max(R.y, 0.015);
        vec3 refl = skyColor(normalize(R));
        if (uReflOn > 0.5) {
          // Planar mirror of the real scene (sky, clouds, trees, poles, fences), ripple-distorted.
          vec4 pc = uReflMat * vec4(vWPos.x, uReflY, vWPos.z, 1.0);
          vec2 uv = pc.xy / pc.w + rip * 0.012;
          refl = texture(uRefl, clamp(uv, 0.001, 0.999)).rgb;
        }
        float cosT = max(-V.y, 0.0);
        float fres = 0.3 + 0.7 * pow(1.0 - cosT, 5.0);
        vec3 mud = vec3(0.05, 0.065, 0.04);
        vec3 col = mix(mud, refl * 0.9, fres);
        // Sparkle on ripple crests.
        float sp = smoothstep(0.86, 0.95, vnoise(q * 6.0 + uTime * 0.8)) * fres;
        col += vec3(1.0, 0.95, 0.8) * sp * 0.25;
        if (uGlint > 0.0) {
          // Low sun on the water: a bright streak toward the sun, broken up by the ripples.
          float g = max(dot(R, uSkySun), 0.0);
          float br = 0.3 + 1.7 * smoothstep(0.5, 0.85, vnoise(q * vec2(2.2, 7.0) + vec2(uTime * 0.7, 0.0)));
          col += uSunDisk * (pow(g, 90.0) * br + pow(g, 12.0) * 0.04) * uGlint;
        }

        // Young rice on a 0.6 x 0.45 m grid: V-shaped three-blade tufts drawn as crossed vertical
        // sheets intersected along the view ray (real parallax, no geometry). The rows nearest the
        // road (u > -10.8) are 3D instanced rice; far away the tufts resolve into an average carpet.
        float growth = vP;
        float dist = length(vWPos - cameraPosition);
        float sv = shadowVis(vWPos, vec3(0.0, 1.0, 0.0));
        float H = 0.2 + 0.24 * growth;
        float farK = smoothstep(32.0, 70.0, dist);
        float drawn = step(vUv.x, -10.8);
        // uv.x = u = x - roadX(z): slope of that shear, so world ray offsets map into paddy uv.
        float e = vUv.x - vWPos.x;
        vec2 dzs = vec2(dFdx(vWPos.z), dFdy(vWPos.z));
        float sl = dot(vec2(dFdx(e), dFdy(e)), dzs) / max(dot(dzs, dzs), 1e-6);
        vec2 riceR = vec2(0.0);
        if (drawn > 0.5 && farK < 1.0) {
          vec2 D = vec2(-V.x - sl * V.z, -V.z);
          vec2 Dn = normalize(D + 1e-5);
          float vy = max(-V.y, 0.02);
          float tmax = H * 1.15 / vy;
          float aa = max(dist * 0.0011, 0.002);
          vec2 ra = riceSheet(vUv.y, vUv.x, D.y, D.x, vy, tmax, H, 0.45, 0.6, false, aa);
          vec2 rb = riceSheet(vUv.x, vUv.y, D.x, D.y, vy, tmax, H, 0.6, 0.45, true, aa);
          float cA = ra.x * smoothstep(0.2, 0.5, abs(Dn.y));
          float cB = rb.x * smoothstep(0.2, 0.5, abs(Dn.x));
          riceR = vec2(1.0 - (1.0 - cA) * (1.0 - cB), (cA * ra.y + cB * rb.y) / max(cA + cB, 1e-4));
        }
        float cov = mix(riceR.x, (0.32 + 0.3 * growth) * drawn, farK);
        float yf = mix(riceR.y, 0.55, farK);
        vec3 riceCol = mix(vec3(0.028, 0.072, 0.016), vec3(0.05, 0.147, 0.023), smoothstep(0.0, 0.4, yf));
        riceCol = mix(riceCol, vec3(0.2, 0.34, 0.075), smoothstep(0.55, 1.0, yf));
        riceCol *= (0.9 + 0.2 * vnoise(vWPos.xz * 0.9)) * mix(uShadowTint * 1.1, vec3(1.0, 0.97, 0.9), sv);
        col = mix(col * mix(0.75, 1.0, sv), riceCol, clamp(cov, 0.0, 0.95));
        col = applyFog(col, vWPos);
        writeOut(col, vec3(0.0, 1.0, 0.0), 0.0);
      }`})}function X3(){return new ke({glslVersion:wi,uniforms:{...Ct,uId:{value:1},uMask:{value:.3}},vertexShader:`
      out vec3 vWPos; out vec2 vUv;
      void main(){
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWPos = wp.xyz; vUv = uv;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }`,fragmentShader:`
      ${Er}
      ${Ta}
      in vec3 vWPos; in vec2 vUv;
      vec2 cell(vec2 p){
        vec2 i = floor(p), f = fract(p); float d = 8.0, d2 = 8.0; float h = 0.0;
        for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
          vec2 g = vec2(float(x), float(y));
          vec2 o = vec2(hash12(i + g), hash12(i + g + 17.3));
          float dd = length(g + o - f);
          if (dd < d) { d2 = d; d = dd; h = hash12(i + g + 41.7); } else if (dd < d2) d2 = dd;
        }
        return vec2(d2 - d, h);
      }
      void main(){
        float u = vUv.x, v = vUv.y;
        float n = fbm2(vec2(u * 0.9, v * 0.3));
        float jag = (vnoise(vec2(v * 0.55, 3.0 + sign(u) * 9.0)) - 0.5) * 0.55 + (vnoise(vec2(v * 2.6, 7.0 + sign(u) * 5.0)) - 0.5) * 0.22;
        float au = abs(u) + jag;
        // Warm weathered asphalt.
        // Low-frequency warm/cool drift (#6c5e51 <-> #7a6a55) so the slab never reads as flat grey.
        float lf = fbm2(vec2(u * 0.18, v * 0.045) + 3.7);
        vec3 asph = mix(vec3(0.15, 0.114, 0.092), vec3(0.19, 0.145, 0.1), smoothstep(0.3, 0.7, lf));
        asph *= 0.9 + 0.2 * n;
        float sp = vnoise(vec2(u, v) * 6.0) * 0.6 + vnoise(vec2(u, v) * 17.0) * 0.4;
        asph *= 0.94 + 0.1 * sp;
        // Faint polished tyre tracks (slightly lighter, wavering).
        float tw = (vnoise(vec2(v * 0.08, 1.0)) - 0.5) * 0.3;
        float track = smoothstep(0.22, 0.0, abs(abs(u + tw) - 0.95)) * (0.6 + 0.4 * vnoise(vec2(u * 3.0, v * 0.5)));
        asph *= 1.0 + 0.09 * track;
        // Repair patches: soft-edged, subtle, irregular (no hard polygon facets).
        vec2 pc = cell(vec2(u * 0.7, v * 0.2) + vec2(vnoise(vec2(v * 0.3, u)) * 0.6, 0.0));
        float patchy = step(0.8, pc.y) * step(abs(u), 2.2) * smoothstep(0.02, 0.12, pc.x);
        asph *= mix(1.0, pc.y > 0.9 ? 0.9 : 1.06, patchy);
        float seam = (1.0 - smoothstep(0.0, 0.025, pc.x)) * step(0.8, pc.y) * step(abs(u), 2.2);
        asph *= 1.0 - seam * 0.18;
        // Darker worn/oily edges before the crumbling margin.
        asph *= 1.0 - 0.18 * smoothstep(1.5, 2.25, abs(u) + jag * 0.5);
        // Cracks: thin network, denser toward the crumbling edges.
        float cr = abs(vnoise(vec2(u * 2.4, v * 0.8) * 2.2) - 0.5);
        float edgeK = smoothstep(1.2, 2.3, abs(u));
        float crack = (1.0 - smoothstep(0.0, 0.01 + 0.01 * edgeK, cr)) * step(0.62 - 0.3 * edgeK, vnoise(vec2(u, v) * 0.35 + 4.0));
        asph *= 1.0 - crack * 0.35;
        // Faded, broken edge line remnant.
        float line = (1.0 - smoothstep(0.05, 0.08, abs(abs(u) - 2.05))) * step(0.45, vnoise(vec2(v * 0.25, sign(u) * 3.0)));
        line *= 0.16 * (0.4 + 0.6 * vnoise(vec2(u * 20.0, v * 3.0))) * step(0.5, vnoise(vec2(v * 1.7, u)));
        asph = mix(asph, vec3(0.62, 0.6, 0.55), line);
        vec3 dirt = mix(vec3(0.24, 0.19, 0.11), vec3(0.33, 0.27, 0.17), vnoise(vec2(u, v) * 1.8));
        vec3 grass = mix(vec3(0.04, 0.12, 0.035), vec3(0.07, 0.18, 0.045), fbm2(vWPos.xz * 0.11));
        vec3 base = asph;
        base = mix(base, dirt, smoothstep(2.3, 2.45, au));
        base = mix(base, grass, smoothstep(2.6, 2.95, au + (n - 0.5) * 0.4));
        vec3 N = vec3(0.0, 1.0, 0.0);
        vec3 col = toon(base, N, vWPos, 0.0, 1.0, 0.0, 0.03);
        if (uNight > 0.0) {
          // Warm pools under the pole lamps (every 40 m, hanging over the right lane).
          float dz = mod(vWPos.z + 32.0, 40.0) - 20.0, du = u - 2.8;
          gEmit = base * vec3(1.0, 0.72, 0.42) * exp(-(du * du * 0.35 + dz * dz * 0.12)) * uNight * 3.0;
        }
        col = applyFog(col, vWPos);
        writeOut(col, N, uMask * smoothstep(2.6, 3.2, au));
      }`})}const kc={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Ea{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Y3=new wa(-1,1,1,-1,0,1);class q3 extends Te{constructor(){super(),this.setAttribute("position",new ne([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ne([0,2,0,0,2,0],2))}}const K3=new q3;class vu{constructor(t){this._mesh=new Ht(K3,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Y3)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class Oc extends Ea{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof ke?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=vo.clone(t.uniforms),this.material=new ke({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new vu(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Hf extends Ea{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const s=t.getContext(),o=t.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0);let r,a;this.inverse?(r=0,a=1):(r=1,a=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),o.buffers.stencil.setFunc(s.ALWAYS,r,4294967295),o.buffers.stencil.setClear(a),o.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(s.EQUAL,1,4294967295),o.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),o.buffers.stencil.setLocked(!0)}}class Z3 extends Ea{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class J3{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new bt);this._width=n.width,this._height=n.height,e=new _n(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:In}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Oc(kc),this.copyPass.material.blending=rs,this.timer=new k1}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let s=0,o=this.passes.length;s<o;s++){const r=this.passes[s];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),r.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),r.needsSwap){if(n){const a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Hf!==void 0&&(r instanceof Hf?n=!0:r instanceof Z3&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new bt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let o=0;o<this.passes.length;o++)this.passes[o].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const Q3={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Zt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class br extends Ea{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new bt(t.x,t.y):new bt(256,256),this.clearColor=new Zt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new _n(o,r,{type:In,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const u=new _n(o,r,{type:In,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const f=new _n(o,r,{type:In,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),o=Math.round(o/2),r=Math.round(r/2)}const a=Q3;this.highPassUniforms=vo.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ke({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const c=[6,10,14,18,22];o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new bt(1/o,1/r),o=Math.round(o/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=vo.clone(kc.uniforms),this.blendMaterial=new ke({uniforms:this.copyUniforms,vertexShader:kc.vertexShader,fragmentShader:kc.fragmentShader,premultipliedAlpha:!0,blending:Zh,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Zt,this._oldClearAlpha=1,this._basic=new du,this._fsQuad=new vu(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let o=0;o<this.nMips;o++)this.renderTargetsHorizontal[o].setSize(n,s),this.renderTargetsVertical[o].setSize(n,s),this.separableBlurMaterials[o].uniforms.invSize.value=new bt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,o){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const r=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),o&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=br.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=br.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,o&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=r}_getSeparableBlurMaterial(t){const e=[],n=t/3;for(let r=0;r<t;r++)e.push(.39894*Math.exp(-.5*r*r/(n*n))/n);const s=[],o=[];for(let r=1;r<t;r+=2){const a=e[r],c=r+1<t?e[r+1]:0,l=a+c;s.push((r*a+(r+1)*c)/l),o.push(l)}return new ke({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new bt(.5,.5)},direction:{value:new bt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:o}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new ke({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}br.BlurDirectionX=new bt(1,0);br.BlurDirectionY=new bt(0,1);const sc={defines:{SMAA_THRESHOLD:"0.1"},uniforms:{tDiffuse:{value:null},resolution:{value:new bt(1/1024,1/512)}},vertexShader:`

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

		}`},oc={defines:{SMAA_MAX_SEARCH_STEPS:"8",SMAA_AREATEX_MAX_DISTANCE:"16",SMAA_AREATEX_PIXEL_SIZE:"( 1.0 / vec2( 160.0, 560.0 ) )",SMAA_AREATEX_SUBTEX_SIZE:"( 1.0 / 7.0 )"},uniforms:{tDiffuse:{value:null},tArea:{value:null},tSearch:{value:null},resolution:{value:new bt(1/1024,1/512)}},vertexShader:`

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

		}`},ph={uniforms:{tDiffuse:{value:null},tColor:{value:null},resolution:{value:new bt(1/1024,1/512)}},vertexShader:`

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

		}`};class j3 extends Ea{constructor(){super(),this._edgesRT=new _n(1,1,{depthBuffer:!1,type:In}),this._edgesRT.texture.name="SMAAPass.edges",this._weightsRT=new _n(1,1,{depthBuffer:!1,type:In}),this._weightsRT.texture.name="SMAAPass.weights";const t=this,e=new Image;e.src=this._getAreaTexture(),e.onload=function(){t._areaTexture.needsUpdate=!0},this._areaTexture=new Nn,this._areaTexture.name="SMAAPass.area",this._areaTexture.image=e,this._areaTexture.minFilter=Dn,this._areaTexture.generateMipmaps=!1,this._areaTexture.flipY=!1;const n=new Image;n.src=this._getSearchTexture(),n.onload=function(){t._searchTexture.needsUpdate=!0},this._searchTexture=new Nn,this._searchTexture.name="SMAAPass.search",this._searchTexture.image=n,this._searchTexture.magFilter=vn,this._searchTexture.minFilter=vn,this._searchTexture.generateMipmaps=!1,this._searchTexture.flipY=!1,this._uniformsEdges=vo.clone(sc.uniforms),this._materialEdges=new ke({defines:Object.assign({},sc.defines),uniforms:this._uniformsEdges,vertexShader:sc.vertexShader,fragmentShader:sc.fragmentShader}),this._uniformsWeights=vo.clone(oc.uniforms),this._uniformsWeights.tDiffuse.value=this._edgesRT.texture,this._uniformsWeights.tArea.value=this._areaTexture,this._uniformsWeights.tSearch.value=this._searchTexture,this._materialWeights=new ke({defines:Object.assign({},oc.defines),uniforms:this._uniformsWeights,vertexShader:oc.vertexShader,fragmentShader:oc.fragmentShader}),this._uniformsBlend=vo.clone(ph.uniforms),this._uniformsBlend.tDiffuse.value=this._weightsRT.texture,this._materialBlend=new ke({uniforms:this._uniformsBlend,vertexShader:ph.vertexShader,fragmentShader:ph.fragmentShader}),this._fsQuad=new vu(null)}render(t,e,n){this._uniformsEdges.tDiffuse.value=n.texture,this._fsQuad.material=this._materialEdges,t.setRenderTarget(this._edgesRT),this.clear&&t.clear(),this._fsQuad.render(t),this._fsQuad.material=this._materialWeights,t.setRenderTarget(this._weightsRT),this.clear&&t.clear(),this._fsQuad.render(t),this._uniformsBlend.tColor.value=n.texture,this._fsQuad.material=this._materialBlend,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(),this._fsQuad.render(t))}setSize(t,e){this._edgesRT.setSize(t,e),this._weightsRT.setSize(t,e),this._materialEdges.uniforms.resolution.value.set(1/t,1/e),this._materialWeights.uniforms.resolution.value.set(1/t,1/e),this._materialBlend.uniforms.resolution.value.set(1/t,1/e)}dispose(){this._edgesRT.dispose(),this._weightsRT.dispose(),this._areaTexture.dispose(),this._searchTexture.dispose(),this._materialEdges.dispose(),this._materialWeights.dispose(),this._materialBlend.dispose(),this._fsQuad.dispose()}_getAreaTexture(){return"data:image/png;base64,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"}_getSearchTexture(){return"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEIAAAAhCAAAAABIXyLAAAAAOElEQVRIx2NgGAWjYBSMglEwEICREYRgFBZBqDCSLA2MGPUIVQETE9iNUAqLR5gIeoQKRgwXjwAAGn4AtaFeYLEAAAAASUVORK5CYII="}}const mh="varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }";class $3{constructor(t,e,n,s){this.renderer=t;const o=t.getPixelRatio(),r=Math.floor(e*o),a=Math.floor(n*o);this.mrt=new _n(r,a,{count:2,type:In,depthTexture:new _o(r,a,Ui),samples:s.msaa??4}),this.mrt.textures[0].name="color",this.mrt.textures[1].name="normal",this.composer=new J3(t),this.composer.setPixelRatio(o),this.composer.setSize(e,n),this.ink=new Oc({uniforms:{tDiffuse:{value:null},tColor:{value:null},tNormal:{value:null},tDepth:{value:null},uRes:{value:new bt(r,a)},uNear:{value:.15},uFar:{value:4200},uWidth:{value:Math.max(1,a/1080)*1.35},uKuwa:{value:s.kuwahara?1:0},uInk:{value:new Zt("#1c1418")}},vertexShader:mh,fragmentShader:`
        uniform sampler2D tColor, tNormal, tDepth;
        uniform vec2 uRes; uniform float uNear, uFar, uWidth, uKuwa; uniform vec3 uInk;
        varying vec2 vUv;
        float linz(float d){ float z = d * 2.0 - 1.0; return 2.0 * uNear * uFar / (uFar + uNear - z * (uFar - uNear)); }
        float lum(vec3 c){ return dot(c, vec3(0.299, 0.587, 0.114)); }

        // 4-sector Kuwahara (radius 2): flattens texture into gouache-like patches, keeps edges.
        vec4 kuwahara(vec2 uv){
          vec2 px = 1.0 / uRes;
          vec3 m[4]; float s[4];
          for (int k = 0; k < 4; k++){
            vec2 dir = vec2(k == 1 || k == 2 ? -1.0 : 1.0, k >= 2 ? -1.0 : 1.0);
            vec3 sum = vec3(0.0); float sq = 0.0;
            for (int j = 0; j <= 2; j++) for (int i = 0; i <= 2; i++){
              vec3 c = texture2D(tColor, uv + vec2(float(i), float(j)) * dir * px).rgb;
              sum += c; float l = lum(c); sq += l * l;
            }
            vec3 mean = sum / 9.0; float lm = lum(mean);
            m[k] = mean; s[k] = sq / 9.0 - lm * lm;
          }
          vec3 best = m[0]; float bs = s[0];
          for (int k = 1; k < 4; k++) if (s[k] < bs) { bs = s[k]; best = m[k]; }
          // Even the calmest sector is busy: this is real detail (lattice, leaves, tiles), keep it.
          return vec4(best, bs);
        }

        void main(){
          vec2 px = uWidth / uRes;
          vec3 col = texture2D(tColor, vUv).rgb;
          // Eye features (irises, catch-lights, lashes, brows, glasses) stay crisp: no paint filter.
          bool crisp = abs(texture2D(tNormal, vUv).z * 32.0 - 19.0) < 0.5;
          float dC = linz(texture2D(tDepth, vUv).r);
          float iC = 1.0 / dC;
          vec4 nC = texture2D(tNormal, vUv);
          float eD = 0.0, eN = 0.0, eI = 0.0, mask = max(nC.a, 0.0);
          vec2 offs[4];
          offs[0] = vec2(1.0, 0.0); offs[1] = vec2(0.0, 1.0); offs[2] = vec2(0.7071, 0.7071); offs[3] = vec2(0.7071, -0.7071);
          for (int i = 0; i < 4; i++){
            vec2 o = offs[i] * px;
            vec4 n1 = texture2D(tNormal, vUv + o), n2 = texture2D(tNormal, vUv - o);
            // Excluded surfaces (mask < 0: grass, leaf cards, motes) never ink or induce ink.
            if (n1.a < 0.0 || n2.a < 0.0) continue;
            float i1 = 1.0 / linz(texture2D(tDepth, vUv + o).r);
            float i2 = 1.0 / linz(texture2D(tDepth, vUv - o).r);
            // Laplacian of 1/z is zero on planes: only creases and silhouettes light up.
            eD = max(eD, abs(i1 + i2 - 2.0 * iC) / iC);
            eN = max(eN, length(n1.xy - nC.xy) + length(n2.xy - nC.xy));
            eI = max(eI, step(0.01, abs(n1.z - nC.z)) + step(0.01, abs(n2.z - nC.z)));
            mask = max(mask, max(n1.a, n2.a));
          }
          if (nC.a < 0.0) mask = 0.0;
          float e = max(smoothstep(0.05, 0.16, eD), smoothstep(0.55, 1.0, eN));
          e = max(e, min(eI, 1.0));
          // Paint filter: a light gouache flattening on calm mid/far surfaces only. It stays off
          // near the camera, on ink edges and on fine detail (it boils frame to frame there).
          if (uKuwa > 0.5 && !crisp) {
            float wK = 0.5 * smoothstep(6.0, 40.0, dC) * (1.0 - clamp(max(e, min(eI, 1.0)) * 1.5, 0.0, 1.0));
            if (wK > 0.02) {
              vec4 k = kuwahara(vUv);
              wK *= 1.0 - smoothstep(0.0015, 0.012, k.a);
              col = mix(col, k.rgb, wK);
            }
          }
          float fade = 1.0 - smoothstep(60.0, 420.0, dC) * 0.75;
          e *= clamp(mask, 0.0, 1.0) * fade;
          // The rider (body 13, hair 14, skin 18, eye 19) is inked in warm dark brown.
          float idC = floor(nC.z * 32.0 + 0.5);
          float chr = (idC == 13.0 || idC == 14.0 || idC == 18.0 || idC == 19.0) ? 1.0 : 0.0;
          vec3 inkCol = mix(mix(col * 0.22, uInk, 0.55), vec3(0.042, 0.023, 0.016), chr * 0.85);
          col = mix(col, inkCol, clamp(e, 0.0, 1.0) * 0.92);
          gl_FragColor = vec4(col, 1.0);
        }`}),this.ink.uniforms.tColor.value=this.mrt.textures[0],this.ink.uniforms.tNormal.value=this.mrt.textures[1],this.ink.uniforms.tDepth.value=this.mrt.depthTexture,this.composer.addPass(this.ink),this.bloom=new br(new bt(e/2,n/2),.28,.5,1),this.composer.addPass(this.bloom),this.grade=new Oc({uniforms:{tDiffuse:{value:null},uRes:{value:new bt(r,a)},uTime:{value:0}},vertexShader:mh,fragmentShader:`
        uniform sampler2D tDiffuse; uniform vec2 uRes; uniform float uTime;
        uniform vec3 uGradeMul; uniform float uSat;
        varying vec2 vUv;
        float h12(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
        float vn(vec2 p){ vec2 i = floor(p), f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);
          return mix(mix(h12(i), h12(i + vec2(1, 0)), u.x), mix(h12(i + vec2(0, 1)), h12(i + vec2(1, 1)), u.x), u.y); }
        vec3 toSRGB(vec3 c){ c = max(c, 0.0); return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c)); }
        void main(){
          vec3 c = texture2D(tDiffuse, vUv).rgb * uGradeMul;
          float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
          c = mix(vec3(l), c, uSat);
          // Split tone: cool teal shadows, warm (#fff1d8) highlight lift.
          c *= mix(vec3(0.96, 1.0, 1.04), vec3(1.0, 0.945, 0.85) * 1.04, smoothstep(0.08, 0.75, l));
          // Soft shoulder.
          c = c / (1.0 + max(c - 0.85, 0.0) * 0.8);
          vec3 s = toSRGB(c);
          // Vignette.
          vec2 q = vUv - 0.5; q.x *= uRes.x / uRes.y;
          s *= mix(1.0, 0.8, smoothstep(0.45, 1.05, length(q)));
          // Paper / brush grain (screen space, very subtle).
          vec2 fc = gl_FragCoord.xy;
          float paper = vn(fc * 0.35) * 0.5 + vn(fc * 0.09 + 7.0) * 0.5;
          float fib = vn(vec2(fc.x * 0.02, fc.y * 0.6));
          s *= 0.975 + paper * 0.04 + fib * 0.012;
          s += (h12(fc) - 0.5) * 0.01;
          gl_FragColor = vec4(clamp(s, 0.0, 1.0), 1.0);
        }`}),Object.assign(this.grade.uniforms,Ma),this.composer.addPass(this.grade),this.smaa=new j3,this.smaa.enabled=!(s.msaa??4),this.composer.addPass(this.smaa),this.sharpen=new Oc({uniforms:{tDiffuse:{value:null},uTexel:{value:new bt(1/r,1/a)},uAmount:{value:.45}},vertexShader:mh,fragmentShader:`
        uniform sampler2D tDiffuse; uniform vec2 uTexel; uniform float uAmount;
        varying vec2 vUv;
        void main(){
          vec3 c = texture2D(tDiffuse, vUv).rgb;
          vec3 n = texture2D(tDiffuse, vUv + vec2(0.0, uTexel.y)).rgb;
          vec3 s = texture2D(tDiffuse, vUv - vec2(0.0, uTexel.y)).rgb;
          vec3 e = texture2D(tDiffuse, vUv + vec2(uTexel.x, 0.0)).rgb;
          vec3 w = texture2D(tDiffuse, vUv - vec2(uTexel.x, 0.0)).rgb;
          vec3 mn = min(c, min(min(n, s), min(e, w))), mx = max(c, max(max(n, s), max(e, w)));
          // Less sharpening where local contrast is already high (edges), more on soft texture.
          vec3 amp = sqrt(clamp(min(mn, 1.0 - mx) / max(mx, 1e-4), 0.0, 1.0));
          vec3 wgt = -amp * mix(0.125, 0.2, uAmount);
          vec3 o = (c + (n + s + e + w) * wgt) / (1.0 + 4.0 * wgt);
          gl_FragColor = vec4(clamp(o, 0.0, 1.0), 1.0);
        }`}),this.composer.addPass(this.sharpen)}mrt;composer;ink;grade;smaa;sharpen;bloom;prof=null;wrapped=!1;sceneCalls=0;sceneTris=0;get msaa(){return this.mrt.samples}setMsaa(t){this.mrt.samples!==t&&(this.mrt.samples=t,this.mrt.dispose(),this.smaa.enabled=t===0)}warmSmaa(){const t=this.smaa.enabled;this.smaa.enabled=!0,this.composer.render(),this.smaa.enabled=t}setNear(t){this.ink.uniforms.uNear.value=t}setSize(t,e){const n=this.renderer.getPixelRatio(),s=Math.floor(t*n),o=Math.floor(e*n);this.mrt.setSize(s,o),this.composer.setSize(t,e),this.ink.uniforms.uRes.value.set(s,o),this.ink.uniforms.uWidth.value=Math.max(1,o/1080)*1.35,this.grade.uniforms.uRes.value.set(s,o),this.sharpen.uniforms.uTexel.value.set(1/s,1/o)}render(t,e,n){const s=this.renderer.info.render.calls,o=this.renderer.info.render.triangles,r=this.prof?.on?this.prof:null;if(r&&!this.wrapped){this.wrapped=!0;const c=["ink+kuwahara","bloom","grade","smaa","sharpen"];this.composer.passes.forEach((l,h)=>{const u=l.render.bind(l);l.render=(...f)=>{r.begin(c[h]??`pass${h}`,this.renderer),u(...f),r.end(c[h]??`pass${h}`,this.renderer)}})}r?.begin("scene",this.renderer);const a=this.renderer;a.setRenderTarget(this.mrt),a.clear(),Ct.uDither.value=this.mrt.samples===0?1:0,a.render(t,e),Ct.uDither.value=0,r?.end("scene",this.renderer),this.sceneCalls=this.renderer.info.render.calls-s,this.sceneTris=this.renderer.info.render.triangles-o,this.renderer.setRenderTarget(null),this.grade.uniforms.uTime.value=n,this.composer.render()}}const Aa=1,Ar=2;function Cl(i,...t){i.traverse(e=>{for(const n of t)e.layers.enable(n)})}class tb{rt;cam;mat=H3();size;half;dir=null;bias=new ge().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1);constructor(t=2048,e=55){this.size=t,this.half=e,this.rt=new _n(t,t,{depthTexture:new _o(t,t,Ui),type:yi}),this.rt.depthTexture.minFilter=vn,this.rt.depthTexture.magFilter=vn,this.cam=new wa(-e,e,e,-e,1,320),this.cam.layers.set(Aa),Ct.uShadowMap.value=this.rt.depthTexture,Ct.uShadowTexel.value.set(1/t,1/t),Ct.uShadowRange.value=319,Ct.uShadowHalf.value=e}update(t,e,n){const s=this.dir??Ct.uSunDir.value,o=this.half*2/this.size,r=new ge().lookAt(s,new L,new L(0,1,0)),a=r.clone().invert(),c=n.clone().applyMatrix4(a);c.x=Math.round(c.x/o)*o,c.y=Math.round(c.y/o)*o,c.applyMatrix4(r),this.cam.position.copy(c).addScaledVector(s,160),this.cam.up.set(0,1,0),this.cam.lookAt(c),this.cam.updateMatrixWorld(),this.cam.updateProjectionMatrix(),Ct.uShadowMat.value.copy(this.bias).multiply(this.cam.projectionMatrix).multiply(this.cam.matrixWorldInverse),Ct.uShadowCenter.value.copy(n),Ct.uShadowOn.value=1;const l=e.overrideMaterial;e.overrideMaterial=this.mat,t.setRenderTarget(this.rt),t.clear(),t.render(e,this.cam),e.overrideMaterial=l,t.setRenderTarget(null)}}class eb{rt;cam=new bi;tex=new ge;normal=new L(0,1,0);constructor(t,e){this.rt=new _n(t,e,{type:In,count:2}),this.cam.layers.set(Ar),jr.uRefl.value=this.rt.textures[0],jr.uReflOn.value=1}setSize(t,e){this.rt.setSize(t,e)}every=2;tick=0;update(t,e,n,s){if(this.tick++%this.every!==0)return!1;const o=this.normal,r=new L(0,s,0);r.x=n.position.x,r.z=n.position.z;const a=new L().setFromMatrixPosition(n.matrixWorld),c=new L().subVectors(r,a);if(c.dot(o)>0)return!1;c.reflect(o).negate().add(r);const l=new ge().extractRotation(n.matrixWorld),h=new L(0,0,-1).applyMatrix4(l).add(a),u=new L().subVectors(r,h).reflect(o).negate().add(r),f=this.cam;f.position.copy(c),f.up.set(0,1,0).applyMatrix4(l).reflect(o),f.lookAt(u),f.far=n.far,f.near=n.near,f.updateMatrixWorld(),f.projectionMatrix.copy(n.projectionMatrix),this.tex.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),this.tex.multiply(f.projectionMatrix).multiply(f.matrixWorldInverse),jr.uReflMat.value.copy(this.tex),jr.uReflY.value=s;const d=new _s().setFromNormalAndCoplanarPoint(o,r);d.applyMatrix4(f.matrixWorldInverse);const m=new en(d.normal.x,d.normal.y,d.normal.z,d.constant),M=f.projectionMatrix.elements,g=new en((Math.sign(m.x)+M[8])/M[0],(Math.sign(m.y)+M[9])/M[5],-1,(1+M[10])/M[14]);return m.multiplyScalar(2/m.dot(g)),M[2]=m.x,M[6]=m.y,M[10]=m.z+1-.003,M[14]=m.w,f.projectionMatrixInverse.copy(f.projectionMatrix).invert(),t.setRenderTarget(this.rt),t.clear(),Ct.uNoFringe.value=1,t.render(e,f),Ct.uNoFringe.value=0,t.setRenderTarget(null),!0}}const an=640,xo=80,Vf=an/xo,nb=2.4,V0=3.6,Gf=2.75,ib=Math.PI*2,ba=ib/an;function qt(i){const t=ba*i;return 7*Math.sin(t)+3*Math.sin(3*t+1.3)+1.2*Math.sin(5*t+.4)}function lm(i){const t=ba*i;return ba*(7*Math.cos(t)+9*Math.cos(3*t+1.3)+6*Math.cos(5*t+.4))}function Ie(i){return Math.atan(lm(i))}function rc(i){return Math.atan2(-1,-lm(i))}function Xn(i,t){if(i<3.4&&i>-4.6)return-.04;if(i<=-4.6)return-.3;const e=ba*t,n=(Math.sin(i*.23+e*13)+Math.sin(i*.08-e*21+1.7))*.12,s=Math.sin(e*3+i*.021)*.5+Math.sin(e*7-i*.034+2.1)*.35+Math.sin(e*17+i*.05+.6)*.2,o=es(34,150,i)*(9+7*s);return n*es(3.4,8,i)+o}function sl(i,t,e=0){const n=ba*t;return(Math.sin(n*11+i*.3+e*1.7)*.5+Math.sin(n*29-i*.51+e*3.1)*.3+Math.sin(n*53+i*.9+e)*.2)*.5+.5}function es(i,t,e){const n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)}function xu(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),o={},r={},a=i[0].morphTargetsRelative,c=new Te;let l=0;for(let h=0;h<i.length;++h){const u=i[h];let f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(e){let h=0;const u=[];for(let f=0;f<i.length;++f){const d=i[f].index;for(let m=0;m<d.count;++m)u.push(d.getX(m)+h);h+=i[f].attributes.position.count}c.setIndex(u)}for(const h in o){const u=Wf(o[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(const h in r){const u=r[h][0].length;if(u!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let M=0;M<r[h].length;++M)d.push(r[h][M][f]);const m=Wf(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}}return c}function Wf(i){let t,e,n,s=-1,o=0;for(let l=0;l<i.length;++l){const h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=h.count*e}const r=new t(o),a=new nn(r,e,n);let c=0;for(let l=0;l<i.length;++l){const h=i[l];if(h.isInterleavedBufferAttribute){const u=c/e;for(let f=0,d=h.count;f<d;f++)for(let m=0;m<e;m++){const M=h.getComponent(f,m);a.setComponent(f+u,m,M)}}else r.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}function Mu(i,t=1e-4){t=Math.max(t,Number.EPSILON);const e={},n=i.getIndex(),s=i.getAttribute("position"),o=n?n.count:s.count;let r=0;const a=Object.keys(i.attributes),c={},l={},h=[],u=["getX","getY","getZ","getW"],f=["setX","setY","setZ","setW"];for(let x=0,_=a.length;x<_;x++){const v=a[x],y=i.attributes[v];c[v]=new y.constructor(new y.array.constructor(y.count*y.itemSize),y.itemSize,y.normalized);const S=i.morphAttributes[v];S&&(l[v]||(l[v]=[]),S.forEach((E,b)=>{const T=new E.array.constructor(E.count*E.itemSize);l[v][b]=new E.constructor(T,E.itemSize,E.normalized)}))}const d=t*.5,m=Math.log10(1/t),M=Math.pow(10,m),g=d*M;for(let x=0;x<o;x++){const _=n?n.getX(x):x;let v="";for(let y=0,S=a.length;y<S;y++){const E=a[y],b=i.getAttribute(E),T=b.itemSize;for(let C=0;C<T;C++)v+=`${Math.trunc(b[u[C]](_)*M+g)},`}if(v in e)h.push(e[v]);else{for(let y=0,S=a.length;y<S;y++){const E=a[y],b=i.getAttribute(E),T=i.morphAttributes[E],C=b.itemSize,P=c[E],z=l[E];for(let N=0;N<C;N++){const I=u[N],O=f[N];if(P[O](r,b[I](_)),T)for(let B=0,V=T.length;B<V;B++)z[B][O](r,T[B][I](_))}}e[v]=r,h.push(r),r++}}const p=i.clone();for(const x in i.attributes){const _=c[x];if(p.setAttribute(x,new _.constructor(_.array.slice(0,r*_.itemSize),_.itemSize,_.normalized)),x in l)for(let v=0;v<l[x].length;v++){const y=l[x][v];p.morphAttributes[x][v]=new y.constructor(y.array.slice(0,r*y.itemSize),y.itemSize,y.normalized)}}return p.setIndex(h),p}const R={plain:0,foliage:1,planks:2,roof:3,shoji:4,glass:5,grass:6,skin:7,cloth:8,bark:9,metal:10,ground:11,butterfly:12,stone:13,lantern:14,hair:15,guard:16,leafCard:17,mote:18,distant:19,flower:20,fringeCard:21,lacquer:22,sign:23,signGlow:24,plaster:25,glow:30,fire:31},It={sky:0,ground:1,berm:3,grass:4,rice:5,tree:6,house:7,pole:8,wire:9,fence:10,bike:12,rider:13,hair:14,hills:15,flower:16,butterfly:17,skin:18,eye:19},ac=new Zt;function pt(i,t,e=0,n=0){const s=i.attributes.position.count;if(!i.index){const o=new Uint32Array(s);for(let r=0;r<s;r++)o[r]=r;i.setIndex(new nn(o,1))}for(const o of Object.keys(i.attributes))o==="position"||o==="normal"||o==="uv"||o==="color"&&t===null||i.deleteAttribute(o);if(i.attributes.normal||i.computeVertexNormals(),i.attributes.uv||i.setAttribute("uv",new nn(new Float32Array(s*2),2)),t!==null){ac.set(t);const o=new Float32Array(s*3);for(let r=0;r<s;r++)o[r*3]=ac.r,o[r*3+1]=ac.g,o[r*3+2]=ac.b;i.setAttribute("color",new nn(o,3))}return i.setAttribute("aMat",new nn(new Float32Array(s).fill(e),1)),i.setAttribute("aWind",new nn(new Float32Array(s).fill(n),1)),i.clearGroups(),i.morphAttributes={},i}function Ca(i,t,e,n,s=2){const o=i.attributes.position,r=i.attributes.aWind;for(let a=0;a<o.count;a++){const c=Math.min(1,Math.max(0,(o.getY(a)-t)/(e-t)));r.setX(a,Math.pow(c,s)*n)}return i}const ol=new ge,rl=new qe,Xf=new Yi,sb=new L,hm=new L;function k(i,t,e,n,s=0,o=0,r=0,a=1,c=a,l=a){return Xf.set(s,o,r,"YXZ"),rl.setFromEuler(Xf),ol.compose(sb.set(t,e,n),rl,hm.set(a,c,l)),i.applyMatrix4(ol),i}function q(i,t,e,n,s=0){return pt(new We(i,t,e),n,s)}function um(i,t,e,n,s=0){const o=new We(i,t,e),r=o.attributes.uv,a=o.attributes.normal;for(let c=0;c<r.count;c++){const l=Math.abs(a.getX(c)),h=Math.abs(a.getY(c)),u=l>.5?e:i,f=h>.5?e:t;r.setXY(c,r.getX(c)*u,r.getY(c)*f)}return pt(o,n,s)}function ye(i,t,e,n,s=0,o=8){return pt(new Le(i,t,e,o,1),n,s)}function Ne(i,t,e=0,n=12,s=8){return pt(new ni(i,n,s),t,e)}const ob=new L(0,1,0),gh=new L;function Ee(i,t,e,n,s=0,o=6,r=e){gh.subVectors(t,i);const a=gh.length(),c=new Le(r,e,a,o,1);return c.translate(0,a/2,0),rl.setFromUnitVectors(ob,gh.normalize()),ol.compose(i,rl,hm.set(1,1,1)),c.applyMatrix4(ol),pt(c,n,s)}function cc(i,t,e,n,s,o=12){const r=[],a=new L,c=new L;for(let l=0;l<o;l++){const h=l/o,u=(l+1)/o;a.lerpVectors(i,t,h).y-=e*4*h*(1-h),c.lerpVectors(i,t,u).y-=e*4*u*(1-u),r.push(Ee(a.clone(),c.clone(),n,s,R.metal,4))}return r}function ue(i){const t=xu(i,!1);if(!t)throw new Error("mergeGeometries failed (attribute mismatch)");for(const e of i)e.dispose();return t}function mo(i){const t=i.attributes.position;for(let e=0;e<t.count;e++)t.setX(e,t.getX(e)+qt(t.getZ(e)));return i.computeVertexNormals(),i}function Xi(i,t,e,n){let s=new Sl(i,t);s.deleteAttribute("uv"),s.deleteAttribute("normal"),s=Mu(s);const o=s.attributes.position,r=new L;for(let a=0;a<o.count;a++){r.fromBufferAttribute(o,a);const c=Math.sin(r.x*1.7/i+n)*Math.sin(r.y*2.3/i+n*1.3)*Math.sin(r.z*1.9/i+n*.7),l=Math.sin(r.x*4.1/i+n*2.1)*Math.sin(r.z*3.7/i-n);r.multiplyScalar(1+e*(c*.7+l*.3)),o.setXYZ(a,r.x,r.y,r.z)}return s.computeVertexNormals(),s}function qs(i,t,e,n=1){const s=i.attributes.position,o=i.attributes.normal,r=new L,a=new L;for(let c=0;c<s.count;c++)r.fromBufferAttribute(s,c).sub(t),r.y*=n,r.normalize(),a.fromBufferAttribute(o,c).lerp(r,e).normalize(),o.setXYZ(c,a.x,a.y,a.z);return i}const al=2048,cl=1024,ll='"Yu Gothic UI", "Yu Gothic", "Meiryo", "Hiragino Sans", "Noto Sans CJK JP", "Noto Sans JP", sans-serif',Xo='"Yu Mincho", "Hiragino Mincho ProN", "MS Mincho", "Noto Serif CJK JP", serif';function Pn(i,t,e,n,s,o,r=ll,a=700){i.font=`${a} ${s}px ${r}`,i.fillStyle=o,i.textAlign="center",i.textBaseline="middle",i.fillText(t,e,n)}function Yf(i,t,e,n,s,o,r,a=ll){[...t].forEach((c,l)=>Pn(i,c,e,n+l*s,o,r,a))}function Yo(i,t,e,n=1){const s=i.createLinearGradient(0,0,0,e);s.addColorStop(0,`rgba(60,45,30,${.1*n})`),s.addColorStop(.2,"rgba(60,45,30,0)"),s.addColorStop(.85,"rgba(60,45,30,0)"),s.addColorStop(1,`rgba(60,45,30,${.18*n})`),i.fillStyle=s,i.fillRect(0,0,t,e);let o=7;const r=()=>(o=o*16807%2147483647)/2147483647;for(let a=0;a<6*n;a++){const c=r()*t,l=e*(.2+r()*.5),h=i.createLinearGradient(0,0,0,l);h.addColorStop(0,`rgba(70,55,40,${.18*n})`),h.addColorStop(1,"rgba(70,55,40,0)"),i.fillStyle=h,i.fillRect(c,0,2+r()*5,l)}}const fm={dagashi:[0,0,512,160,(i,t,e)=>{i.fillStyle="#f4ede0",i.fillRect(0,0,t,e),i.strokeStyle="#b8302c",i.lineWidth=10,i.strokeRect(8,8,t-16,e-16),Pn(i,"だがし",t*.42,e*.52,96,"#c0302a"),Pn(i,"やまだ屋",t*.84,e*.52,34,"#3a3230",Xo),Yo(i,t,e)}],ramen:[512,0,512,160,(i,t,e)=>{i.fillStyle="#b82a26",i.fillRect(0,0,t,e),Pn(i,"ラーメン",t*.5,e*.5,100,"#fff6e6"),Yo(i,t,e,.7)}],closed:[1024,0,512,160,(i,t,e)=>{i.fillStyle="#8fa3ad",i.fillRect(0,0,t,e),Pn(i,"たなか商店",t*.5,e*.5,88,"rgba(240,236,226,0.8)",Xo),i.fillStyle="rgba(150,110,70,0.35)",i.fillRect(0,0,t,e),Yo(i,t,e,2)}],tabako:[1536,0,256,160,(i,t,e)=>{i.fillStyle="#c83a32",i.fillRect(0,0,t,e),Pn(i,"たばこ",t*.5,e*.5,64,"#ffffff")}],kori:[1792,0,256,256,(i,t,e)=>{i.fillStyle="#fbfaf4",i.fillRect(0,0,t,e),i.fillStyle="#3a6fc0",i.beginPath(),i.moveTo(0,e*.78);for(let n=0;n<=t;n+=8)i.lineTo(n,e*.78+Math.sin(n/18)*10);i.lineTo(t,e),i.lineTo(0,e),i.fill(),Pn(i,"氷",t*.5,e*.42,150,"#d4302c",Xo,900)}],noren:[0,160,512,256,(i,t,e)=>{i.fillStyle="#2a3558",i.fillRect(0,0,t,e),i.fillStyle="#1f2846";for(let n=1;n<4;n++)i.fillRect(t*n/4-3,e*.25,6,e);Pn(i,"そば",t*.5,e*.55,150,"#f4efe4",Xo,900)}],tomare:[512,160,256,256,(i,t,e)=>{i.fillStyle="rgba(0,0,0,0)",i.clearRect(0,0,t,e),i.fillStyle="#f4f2ee",i.beginPath(),i.moveTo(8,10),i.lineTo(t-8,10),i.lineTo(t/2,e-10),i.closePath(),i.fill(),i.fillStyle="#c8262a",i.beginPath(),i.moveTo(26,22),i.lineTo(t-26,22),i.lineTo(t/2,e-36),i.closePath(),i.fill(),Pn(i,"止まれ",t/2,e*.3,50,"#ffffff")}],bus:[768,160,256,256,(i,t,e)=>{i.fillStyle="#e8e6e0",i.fillRect(0,0,t,e),i.fillStyle="#ffffff",i.beginPath(),i.arc(t/2,e/2,t*.47,0,7),i.fill(),i.strokeStyle="#2a5aa8",i.lineWidth=16,i.beginPath(),i.arc(t/2,e/2,t*.42,0,7),i.stroke(),Pn(i,"バス停",t/2,e*.4,50,"#2a5aa8"),Pn(i,"田中口",t/2,e*.63,40,"#303030")}],phone:[1024,160,512,96,(i,t,e)=>{i.fillStyle="#3c8a52",i.fillRect(0,0,t,e),Pn(i,"公衆電話",t*.5,e*.52,64,"#ffffff")}],yasai:[1024,256,512,160,(i,t,e)=>{i.fillStyle="#c9a776",i.fillRect(0,0,t,e),Pn(i,"やさい",t*.36,e*.5,84,"#2d5a2a",ll,800),Pn(i,"100円",t*.78,e*.5,58,"#b3302a",ll,800),Yo(i,t,e,1.2)}],sake:[1536,160,128,512,(i,t,e)=>{i.fillStyle="#f2ece0",i.fillRect(0,0,t,e),Yf(i,"酒たばこ",t/2,70,118,96,"#2a2624",Xo),Yo(i,t,e)}],shrine:[1664,256,128,384,(i,t,e)=>{i.fillStyle="#2c2a26",i.fillRect(0,0,t,e),i.strokeStyle="#c8a64a",i.lineWidth=6,i.strokeRect(8,8,t-16,e-16),Yf(i,"稲荷社",t/2,80,110,88,"#e9d59a",Xo)}],shutter:[0,416,512,384,(i,t,e)=>{i.fillStyle="#a9adae",i.fillRect(0,0,t,e);for(let n=0;n<e;n+=16)i.fillStyle="#8d9294",i.fillRect(0,n,t,3),i.fillStyle="#c4c7c6",i.fillRect(0,n+4,t,2);i.fillStyle="rgba(140,80,40,0.25)",i.fillRect(0,e*.8,t,e*.2),Pn(i,"準備中",t*.5,e*.4,64,"rgba(60,60,64,0.55)"),Yo(i,t,e,2)}],vendDrink:[512,416,256,512,(i,t,e)=>{i.fillStyle="#f2f4f6",i.fillRect(0,0,t,e);const n=["#d8342c","#2a64c0","#f0b02a","#2c9a5a","#8a3aa8","#e8e2d0","#e05a2a","#20a0c0"];for(let s=0;s<3;s++){i.fillStyle="#e0e8ef",i.fillRect(12,20+s*100,t-24,88);for(let o=0;o<6;o++)i.fillStyle=n[(s*3+o)%n.length],i.fillRect(22+o*37,30+s*100,26,56),i.fillStyle="rgba(255,255,255,0.6)",i.fillRect(24+o*37,34+s*100,5,46),i.fillStyle=s===2?"#d8342c":"#2a64c0",i.fillRect(22+o*37,92+s*100,26,8)}Pn(i,"つめたい",t*.5,332,30,"#2a64c0"),i.fillStyle="#2a2e34",i.fillRect(40,380,t-80,70),i.fillStyle="#c8ccd0",i.fillRect(t-70,350,30,20)}],vendIce:[768,416,256,512,(i,t,e)=>{i.fillStyle="#f7f0f4",i.fillRect(0,0,t,e),i.fillStyle="#e8508a",i.fillRect(0,0,t,90),Pn(i,"アイス",t*.5,46,60,"#ffffff");const n=["#f7d2e0","#c8e6f6","#fbe7a8","#d6f0c8","#f4c0a8"];for(let s=0;s<3;s++)for(let o=0;o<4;o++)i.fillStyle=n[(s+o)%n.length],i.fillRect(20+o*56,110+s*88,44,70),i.fillStyle="#b03a6a",i.fillRect(20+o*56,170+s*88,44,8);i.fillStyle="#2a2e34",i.fillRect(40,400,t-80,60)}],jizoBib:[1024,416,128,128,(i,t,e)=>{i.fillStyle="#d2322c",i.fillRect(0,0,t,e),i.fillStyle="rgba(255,255,255,0.12)";for(let n=0;n<e;n+=10)i.fillRect(0,n,t,3)}],awning:[1152,416,256,128,(i,t,e)=>{for(let n=0;n<8;n++)i.fillStyle=n%2?"#f4ede2":"#c8302a",i.fillRect(n*t/8,0,t/8,e);i.fillStyle="rgba(60,40,30,0.18)",i.fillRect(0,e*.8,t,e*.2)}],plate:[1408,416,128,128,(i,t,e)=>{i.fillStyle="#f2f0e8",i.fillRect(0,0,t,e),i.strokeStyle="#306a3a",i.lineWidth=6,i.strokeRect(6,6,t-12,e-12),Pn(i,"軽",t/2,e/2,70,"#306a3a")}]};let ps=null;function rb(i){if(ps)return ps;const t=document.createElement("canvas");t.width=al,t.height=cl;const e=t.getContext("2d");e.fillStyle="#808080",e.fillRect(0,0,al,cl);for(const[n,s,o,r,a]of Object.values(fm))e.save(),e.translate(n,s),e.beginPath(),e.rect(0,0,o,r),e.clip(),a(e,o,r),e.restore();return ps=new zp(t),ps.colorSpace=ci,ps.generateMipmaps=!0,ps.minFilter=ws,ps.anisotropy=i.capabilities.getMaxAnisotropy(),ps.needsUpdate=!0,ps}function ab(i,t,e){const[n,s,o,r]=fm[i],a=(n+1.5)/al,c=(n+o-1.5)/al,l=1-(s+r-1.5)/cl,h=1-(s+1.5)/cl;return[a+(c-a)*t,l+(h-l)*e]}function Xe(i){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}const F=(i,t,e)=>t+(e-t)*i(),pi=(i,t)=>t[Math.floor(i()*t.length)%t.length],Ln=(i,t,e)=>i<t?t:i>e?e:i,_e=(i,t,e,n)=>t+(i-t)*Math.exp(-e*n),xi=(i,t,e)=>new L(i,t,e),ca="#5c4230",dm="#33241a",lo="#9a948a",bu="#a8a49a";function Tn(i,t,e,n=!1,s=1){const o=new Zn(t,e,1,s),r=o.attributes.uv;for(let a=0;a<r.count;a++)r.setXY(a,...ab(i,r.getX(a),r.getY(a)));return pt(o,"#ffffff",n?R.signGlow:R.sign)}function pm(i,t,e){const n=Tn(i,t,e),s=Tn(i,t,e);return s.rotateY(Math.PI),s.translate(0,0,-.012),[n,s]}function vh(i){const t=[],e=i==="vendDrink"?"#e8e8e4":"#f2e6ec";t.push(k(q(.95,1.83,.72,e,R.metal),0,.915,0)),t.push(k(q(.99,.08,.76,"#5a5e62",R.metal),0,.04,0)),t.push(k(q(.97,.06,.74,e,R.metal),0,1.86,0));const n=Tn(i,.82,1.64,!0);return n.translate(0,.98,.362),t.push(n),t.push(k(q(.52,.12,.08,"#2a2e34",R.metal),0,.3,.38)),ue(t)}function cb(){const i=[];i.push(k(q(.95,.12,.95,bu,R.stone),0,.06,0));for(const[t,e]of[[-.42,-.42],[.42,-.42],[-.42,.42],[.42,.42]])i.push(k(q(.06,2.05,.06,"#e8e4d8",R.metal),t,1.1,e));for(const[t,e,n]of[[0,.42,0],[0,-.42,0],[.42,0,Math.PI/2],[-.42,0,Math.PI/2]]){const s=pt(new We(.8,1.7,.02),"#ffffff",R.glass);s.rotateY(n),s.translate(t,1.05,e),i.push(s)}i.push(k(q(1,.22,1,"#3c8a52",R.metal),0,2.2,0));for(const t of[1,-1]){const e=Tn("phone",.84,.16,!0);t<0&&e.rotateY(Math.PI),e.translate(0,2.2,t*.505),i.push(e)}return i.push(k(q(.34,.42,.22,"#58a86a",R.metal),0,1.3,-.28)),i.push(k(q(.5,.04,.3,"#d8d2c4"),0,1.06,-.26)),ue(i)}function lb(){const i=[];for(const a of[-2.4/2,2.4/2])for(const c of[-1.1/2,1.1/2])i.push(k(q(.1,2.2,.1,ca,R.bark),a,2.2/2,c));i.push(k(q(2.4,2.2*.8,.05,ca,R.planks),0,2.2*.45,-1.1/2));for(const a of[-2.4/2,2.4/2])i.push(k(q(.05,2.2*.8,1.1,ca,R.planks),a,2.2*.45,0));const s=q(2.4+.5,.08,1.1+.6,"#6a5a4a",R.metal);s.rotateX(-.14),s.translate(0,2.2+.12,.05),i.push(s),i.push(k(q(2.4-.2,.06,.36,"#9a7650"),0,.45,-1.1/2+.25));for(const a of[-.9,.9])i.push(k(q(.06,.42,.3,dm),a,.22,-1.1/2+.25));i.push(k(q(.5,.6,.02,"#f2f0e8"),.7,1.4,-1.1/2+.04));const o=-2.4/2-.6,r=1.1/2+.5;i.push(k(ye(.3,.32,.18,bu,R.stone,12),o,.09,r)),i.push(k(ye(.035,.035,2.2,"#dcdcd4",R.metal,8),o,1.2,r));for(const a of pm("bus",.56,.56))i.push(a.translate(o,2.1,r+.05));return ue(i)}function hb(i){const t=Xe(i),e=[],n=1.5,s=.7;for(const c of[-n/2,n/2])for(const l of[-s/2,s/2])e.push(k(q(.07,l<0?1.95:1.75,.07,ca,R.bark),c,(l<0?1.95:1.75)/2,l));const o=q(n+.35,.05,s+.45,"#5a6a74",R.metal);o.rotateX(.26),o.translate(0,1.9,.02),e.push(o);for(const[c,l]of[[.55,.05],[.95,-.12]])e.push(k(q(n,.04,s*.62,"#9a7650",R.planks),0,c,l));e.push(k(q(n,.5,.03,ca,R.planks),0,.28,s/2));const r=(c,l,h,u)=>{if(u===0){const f=pt(Xi(.1,1,.2,i+c*9),"#8cc05a",R.plain);f.translate(c,l+.09,h),e.push(f)}else u===1?e.push(k(Ne(.055,"#d2402a",R.plain,8,6),c,l+.05,h)):e.push(k(ye(.025,.025,.2,"#3f7a30",R.plain,6),c,l+.03,h,0,0,Math.PI/2))};for(let c=0;c<4;c++){const l=-.55+c*.37;e.push(k(ye(.15,.12,.08,"#b8935a",R.plain,10),l,.61,.05));const h=c%3;for(let u=0;u<(h===0?2:4);u++)r(l+F(t,-.06,.06),.62,.05+F(t,-.06,.06),h);e.push(k(ye(.13,.11,.07,"#b8935a",R.plain,10),l,1,-.12));for(let u=0;u<3;u++)r(l+F(t,-.05,.05),1.01,-.12+F(t,-.05,.05),(h+1)%3)}e.push(k(q(.14,.18,.12,"#6a4a30",R.planks),n/2-.12,1.25,s/2-.08)),e.push(k(q(.08,.01,.01,"#1a1410"),n/2-.12,1.33,s/2-.015));const a=Tn("yasai",.8,.25);return a.translate(0,1.58,s/2+.02),e.push(a),ue(e)}function ub(){const i=[],t="#c8402c";for(const f of[-2.6/2,2.6/2])i.push(k(ye(.15,.17,3.6,t,R.plain,12),f,3.6/2,0)),i.push(k(ye(.21,.21,.35,"#2a2624",R.plain,12),f,.17,0));i.push(k(q(2.6+.5,.18,.24,t),0,3.6-.55,0));const s=q(2.6+1.3,.22,.34,"#2a2624");s.translate(0,3.6+.05,0),i.push(s),i.push(k(q(2.6+1.1,.16,.3,t),0,3.6-.14,0));const o=Tn("shrine",.28,.8);o.translate(0,3.6-.2,.13),i.push(o);const r=9,a=.19,c=.42;for(let f=0;f<r;f++)i.push(k(q(1.7,a,c+.04,f%2?"#a19b90":lo,R.stone),0,a*(f+.5),-.9-f*c));const l=a*r,h=-.9-r*c-1.3;i.push(k(q(3.2,l,2.8,"#7f7c6c",R.stone),0,l/2,h)),i.push(k(q(3.3,.06,2.9,"#4f6a38",R.ground),0,l+.02,h));const u=h-.4;i.push(k(q(.9,.3,.8,lo,R.stone),0,l+.15,u)),i.push(k(q(.7,.8,.6,"#6a4a30",R.planks),0,l+.7,u));for(const f of[-1,1]){const d=q(1.1,.06,.62,"#4f8a7a",R.metal);d.rotateX(f*.55),d.translate(0,l+1.28,u+f*.26),i.push(d)}i.push(k(q(.36,.5,.02,"#e8dcc0",R.shoji),0,l+.72,u+.31)),i.push(k(ye(.035,.035,2.6,"#d8c890",R.cloth,6),0,3.6-.9,.05,0,0,Math.PI/2));for(const f of[-.6,0,.6])i.push(k(q(.08,.26,.01,"#f6f4ee",R.cloth),f,3.6-1.08,.08));return{geo:ue(i),steps:r,depth:-h+1.4}}function fb(i){const t=Xe(i),e=F(t,.85,1.05),n=[];n.push(k(q(.42,.18,.36,"#8d877c",R.stone),0,.09,0));const s=pt(new Le(.13*e,.17*e,.46*e,12,1),"#a8a298",R.stone);s.translate(0,.18+.23*e,0),n.push(s),n.push(k(Ne(.12*e,"#aaa49a",R.stone,12,8),0,.18+.56*e,0));const o=Tn("jizoBib",.3*e,.22*e);o.rotateX(-.25),o.translate(0,.18+.36*e,.155*e),n.push(o);const r=pt(new ni(.125*e,12,6,0,Math.PI*2,0,Math.PI/2),"#c8302a",R.cloth);return r.translate(0,.18+.58*e,0),n.push(r),ue(n)}function db(){const i=[];i.push(k(q(.5,.14,.5,lo,R.stone),0,.07,0)),i.push(k(ye(.09,.11,.7,lo,R.stone,8),0,.49,0)),i.push(k(q(.42,.1,.42,lo,R.stone),0,.89,0)),i.push(k(q(.3,.3,.3,"#8d877c",R.stone),0,1.09,0)),i.push(k(q(.14,.14,.32,"#2a2622",R.fire),0,1.09,0));const t=pt(new Ao(.36,.26,6),lo,R.stone);return t.translate(0,1.37,0),i.push(t),i.push(k(Ne(.06,lo,R.stone,8,6),0,1.52,0)),ue(i)}function pb(i,t=1){const e=(s,o,r,a)=>pt(new We(s,o,i,1,1,t),r,a),n=[];for(const s of[-.32,.32])n.push(k(e(.12,.55,bu,R.stone),s,-.2,-i/2));return n.push(k(e(.6,.06,"#3c4a44",R.plain),0,-.4,-i/2)),n.push(k(e(.52,.02,"#4f6a70",R.glass),0,-.3,-i/2)),ue(n)}function mb(){const i=q(.95,.1,1.3,"#9d998f",R.stone);return i.translate(0,.07,0),ue([i,k(q(.9,.02,.04,"#7a766e"),0,.125,.35),k(q(.9,.02,.04,"#7a766e"),0,.125,-.35)])}function qf(){const i=[];i.push(k(ye(.045,.05,3,"#e8762a",R.metal,8),0,1.5,0)),i.push(Ee(xi(0,2.9,0),xi(0,3,.3),.03,"#e8762a",R.metal,6));const t=pt(new Cs(.4,.05,6,20),"#e8762a",R.metal);t.translate(0,3.05,.34),i.push(t);const e=pt(new ni(.83,18,6,0,Math.PI*2,0,.5),"#c8d8e0",R.glass);return e.rotateX(Math.PI/2),e.translate(0,3.05,.34-.83*Math.cos(.5)),i.push(e),ue(i)}function gb(){const i=[k(ye(.035,.035,2.3,"#d8d8d0",R.metal,8),0,1.15,0)],t=Tn("tomare",.8,.8);return t.translate(0,2.05,.05),i.push(t),i.push(k(q(.7,.62,.02,"#b8bab6",R.metal),0,2.15,.03)),ue(i)}function vb(){const i=[],t="#eeece6";i.push(k(q(1.4,.3,3.3,"#3a3c40",R.metal),0,.42,0)),i.push(k(q(1.42,1,1.15,t,R.metal),0,1.02,1.05));const e=q(1.38,.5,.95,t,R.metal);e.translate(0,1.75,.95),i.push(e);const n=pt(new We(1.25,.5,.02),"#ffffff",R.glass);n.rotateX(-.2),n.translate(0,1.72,1.45),i.push(n);for(const o of[-1,1])i.push(k(pt(new We(.02,.42,.7),"#ffffff",R.glass),o*.7,1.72,.95));i.push(k(q(1.44,.14,.06,"#c8c6c0",R.metal),0,.65,1.64));for(const o of[-1,1])i.push(k(q(.22,.1,.03,"#f4e6a0",R.lantern),o*.5,.88,1.64));const s=Tn("plate",.3,.16);s.translate(0,.62,1.68),i.push(s),i.push(k(q(1.4,.06,1.95,"#9a9c98",R.metal),0,.62,-.62));for(const o of[-1,1])i.push(k(q(.04,.34,1.95,t,R.metal),o*.69,.82,-.62));i.push(k(q(1.4,.34,.04,t,R.metal),0,.82,-1.6)),i.push(k(q(1.4,.34,.04,t,R.metal),0,.82,.36));for(let o=0;o<3;o++)i.push(k(q(.45,.28,.35,o===1?"#3a6a9a":"#c8a060",R.planks),-.35+o*.35,.8,-.9+o%2*.4));for(const o of[1.05,-1])for(const r of[-1,1]){const a=pt(new Le(.26,.26,.18,14,1),"#1e1f22",R.plain);a.rotateZ(Math.PI/2),a.translate(r*.64,.26,o),i.push(a);const c=pt(new Le(.12,.12,.19,10,1),"#b8bab6",R.metal);c.rotateZ(Math.PI/2),c.translate(r*.65,.26,o),i.push(c)}return ue(i)}function lc(i){const t=[];for(const e of[.52,-.52]){const n=pt(new Cs(.31,.022,5,18),"#222226",R.plain);n.rotateY(Math.PI/2),n.translate(0,.33,e),t.push(n)}return t.push(Ee(xi(0,.33,-.52),xi(0,.8,-.1),.02,i,R.metal,5)),t.push(Ee(xi(0,.33,-.52),xi(0,.4,.05),.02,i,R.metal,5)),t.push(Ee(xi(0,.4,.05),xi(0,.95,.42),.022,i,R.metal,5)),t.push(Ee(xi(0,.33,.52),xi(0,.95,.42),.02,i,R.metal,5)),t.push(k(q(.12,.05,.24,"#2a2222"),0,.84,-.12)),t.push(Ee(xi(-.28,1,.38),xi(.28,1,.38),.015,"#9a9c9e",R.metal,5)),t.push(k(q(.34,.24,.28,"#9a9c9e",R.metal),0,.88,.62)),ue(t)}function Kf(i){const t=Xe(i),e=[],n=2.6;for(const r of[-n/2,n/2])e.push(k(ye(.03,.03,1.9,"#c8ccd0",R.metal,6),r,.95,0)),e.push(k(q(.5,.04,.04,"#c8ccd0",R.metal),r,.02,0));e.push(k(ye(.025,.025,n+.3,"#8ac0d8",R.metal,6),0,1.85,0,0,0,Math.PI/2));const s=["#f4f2ec","#8fb4d8","#e8a0a0","#f4f2ec","#d8d0a8","#6a8ab8"];let o=-n/2+.3;for(;o<n/2-.3;){const r=F(t,.35,.6),a=F(t,.45,.75),c=pt(new We(r,a,.015,1,3,1),s[Math.floor(t()*s.length)],R.cloth),l=c.attributes.position,h=c.attributes.aWind;for(let u=0;u<l.count;u++)h.setX(u,Math.pow((a/2-l.getY(u))/a,2)*.25);c.translate(o+r/2,1.83-a/2,0),e.push(c),o+=r+F(t,.08,.2)}return ue(e)}function G0(i,t){const e=Xe(i),n=[];for(let s=0;s<t;s++){const o=F(e,.1,.18),r=s*.36;n.push(k(ye(o,o*.75,o*1.4,["#8f5236","#6a6e72","#b86a3a"][s%3],R.plain,10),r,o*.7,0));const a=pt(Xi(o*1.25,1,.3,i+s),"#264a2c",R.foliage);if(qs(a,xi(0,0,0),.6),a.translate(r,o*1.4+o*.8,0),n.push(a),e()>.4)for(let c=0;c<4;c++)n.push(k(Ne(.035,["#e8506a","#f4d040","#f4f0f8","#b070d0"][s%4],R.plain,6,4),r+F(e,-o,o),o*2.3+F(e,0,.1),F(e,-o,o)*.7))}return ue(n)}function xb(i){const t=Xe(i),e=[];e.push(k(q(1.6,.06,.6,"#9a7650",R.planks),0,.78,0));for(const s of[-.72,.72])for(const o of[-.25,.25])e.push(k(q(.06,.76,.06,dm),s,.38,o));e.push(k(q(1.5,.04,.5,"#9a7650",R.planks),0,.35,0));const n=["#e8506a","#f4d040","#6ab0e8","#f0a040","#8ad070","#f4f0f8","#c060c0"];for(let s=0;s<6;s++){const o=-.62+s*.25,r=s%2?-.1:.12,a=pt(new Le(.09,.09,.24,12,1),"#ffffff",R.glass);a.translate(o,.93,r),e.push(a),e.push(k(ye(.085,.085,.1,n[s%n.length],R.plain,10),o,.87,r)),e.push(k(ye(.07,.095,.04,s%2?"#d8342c":"#e8c040",R.metal,12),o,1.07,r))}for(let s=0;s<10;s++)e.push(k(q(.12,.03,.08,n[Math.floor(t()*n.length)],R.plain),F(t,-.7,.7),.4,F(t,-.2,.2)));return ue(e)}function Mb(){const i=[];for(let t=0;t<2;t++){const e=t*.46;i.push(k(q(.4,.62,.36,t?"#3a7ac8":"#d8342c",R.metal),e,.31,0)),i.push(k(q(.4,.4,.36,"#ffffff",R.glass),e,.82,0));for(let n=0;n<5;n++)i.push(k(Ne(.05,["#f4d040","#e8506a","#6ab0e8","#8ad070","#f4f0f8"][n],R.plain,6,4),e-.1+n%3*.1,.7+Math.floor(n/3)*.1,.02));i.push(k(q(.42,.06,.38,t?"#3a7ac8":"#d8342c",R.metal),e,1.05,0))}return ue(i)}function bb(){const i=[k(ye(.02,.02,1.8,"#c8ccd0",R.metal,6),0,.9,0)];for(const t of pm("kori",.5,.5))i.push(t.translate(.27,1.45,0));return i.push(k(ye(.012,.012,.56,"#c8ccd0",R.metal,4),.27,1.72,0,0,0,Math.PI/2)),ue(i)}const Di={ovate:0,broad:1,lance:2,small:3},Bc=1024,hr=Bc/2,yb=[{count:11,len:[150,215],ratio:.44,fan:[-1.5,1.5],base:[.5,.62],spread:40,tipCurl:.15},{count:7,len:[170,230],ratio:.66,fan:[-1.35,1.35],base:[.5,.66],spread:30,tipCurl:.1},{count:7,len:[300,440],ratio:.16,fan:[-.55,.55],base:[.5,.97],spread:22,tipCurl:.35},{count:22,len:[80,120],ratio:.5,fan:[-3.1,3.1],base:[.5,.5],spread:95,tipCurl:.1}];function Zf(i,t,e,n,s){const o=n*t*.25;i.beginPath(),i.moveTo(0,0),s<=0?i.bezierCurveTo(-e*.62,-t*.18,-e*.52,-t*.72,o,-t):i.bezierCurveTo(0,-t*.3,o*.5,-t*.7,o,-t),s>=0?i.bezierCurveTo(e*.52,-t*.72,e*.62,-t*.18,0,0):i.bezierCurveTo(o*.5,-t*.7,0,-t*.3,0,0),i.closePath()}function _b(i,t,e,n,s){const o=Xe(s),r=Array.from({length:n.count},()=>{const a=F(o,n.fan[0],n.fan[1]);return{a,L:F(o,n.len[0],n.len[1])*(1-Math.abs(a)*.12),ox:F(o,-n.spread,n.spread),oy:F(o,-n.spread,n.spread)*.6,v:o(),curl:F(o,-n.tipCurl,n.tipCurl),depth:o()}});r.sort((a,c)=>a.depth-c.depth),i.save(),i.beginPath(),i.rect(t,e,hr,hr),i.clip();for(const a of r){const c=a.L*n.ratio,l=.72+.28*a.depth,h=Math.round(a.v*255);i.save(),i.translate(t+hr*n.base[0]+a.ox,e+hr*n.base[1]+a.oy),i.rotate(a.a);for(const u of[-1,1]){const f=u<0,d=i.createLinearGradient(0,0,0,-a.L),m=(f?.5:.24)*l,M=(f?.98:.56)*l;d.addColorStop(0,`rgb(${Math.round(m*255)},${h},0)`),d.addColorStop(.75,`rgb(${Math.round(M*255)},${h},0)`),d.addColorStop(1,`rgb(${Math.round(M*.9*255)},${h},0)`),i.fillStyle=d,Zf(i,a.L,c,a.curl,u),i.fill()}i.lineJoin="round",i.strokeStyle=`rgb(${Math.round(.14*255)},${h},0)`,i.lineWidth=Math.max(2,c*.035),Zf(i,a.L,c,a.curl,0),i.stroke(),i.strokeStyle=`rgb(${Math.round(.2*l*255)},${h},0)`,i.lineWidth=Math.max(1.5,c*.03),i.beginPath(),i.moveTo(0,0),i.quadraticCurveTo(a.curl*a.L*.25*.4,-a.L*.6,a.curl*a.L*.25,-a.L*.96),i.stroke(),i.lineWidth=Math.max(2,c*.05),i.beginPath(),i.moveTo(0,0),i.lineTo(0,c*.22),i.stroke(),i.restore()}i.restore()}let Ai=null;function Sb(i){if(Ai)return Ai;const t=document.createElement("canvas");t.width=t.height=Bc;const e=t.getContext("2d");return e.clearRect(0,0,Bc,Bc),yb.forEach((n,s)=>_b(e,s%2*hr,Math.floor(s/2)*hr,n,101+s*17)),Ai=new zp(t),Ai.colorSpace=Ss,Ai.generateMipmaps=!0,Ai.minFilter=ws,Ai.magFilter=Dn,Ai.anisotropy=i.capabilities.getMaxAnisotropy(),Ai.wrapS=Ai.wrapT=is,Ai.needsUpdate=!0,Ai}function wb(i,t,e){const n=i%2,s=Math.floor(i/2);return[(t+n)/2,(e+(1-s))/2]}const $t=(i,t,e)=>new L(i,t,e),W0="#4a3526",ze="#33241a",yu="#5c4230",Jf="#9a7650",hl="#e6ddc8",ul="#2a3134",$r="#1f2629",mm="#9a948a";function gm(i,t,e,n,s){const o=new Wi;o.moveTo(-i/2,0),o.lineTo(i/2,0),o.lineTo(0,t),o.lineTo(-i/2,0);const r=new Hi(o,{depth:e,bevelEnabled:!1});return r.translate(0,0,-e/2),pt(r,n,s)}function Qf(i,t,e,n,s){const o=[],r=t/2+s,a=r/Math.cos(n),c=t/2*Math.tan(n);for(const h of[-1,1]){const u=um(i+s*2,.16,a,ul,R.roof);u.rotateX(h*n),u.translate(0,e+c-r*Math.tan(n)/2+.08,h*r/2),o.push(u);const f=q(i+s*2+.02,.12,.2,$r,R.plain);k(f,0,e+c-r*Math.tan(n)+.06,h*(r-.08)),o.push(f);const d=Math.round((i+s*2)/.3),m=Math.cos(h*n),M=Math.sin(h*n);for(let p=0;p<=d;p++){const x=q(.08,.07,a-.1,p%2?ul:$r,R.plain);x.rotateX(h*n),x.translate(-i/2-s+p*((i+s*2)/d),e+c-r*Math.tan(n)/2+.08+m*.11,h*r/2+M*.11),o.push(x)}const g=ye(.075,.075,i+s*2,"#6b6f70",R.metal,8);g.rotateZ(Math.PI/2),g.translate(0,e+c-r*Math.tan(n)-.05,h*(r+.02)),o.push(g)}const l=q(i+s*2+.1,.26,.36,$r,R.plain);k(l,0,e+c+.14,0),o.push(l);for(const h of[-1,1]){const u=q(.26,.46,.46,$r,R.plain);k(u,h*(i/2+s+.05),e+c+.22,0),o.push(u);for(const f of[-1,1]){const d=q(.1,.16,a,ze);d.rotateX(f*n),d.translate(h*(i/2+s),e+c-r*Math.tan(n)/2,f*r/2),o.push(d)}}for(const h of[-1,1]){const u=gm(t,c,.1,hl,R.plaster);u.rotateY(Math.PI/2),u.translate(h*i/2-h*.05,e,0),o.push(u),o.push(k(q(.12,.14,t+.2,ze),h*i/2+h*.02,e+c*.4,0)),o.push(k(q(.12,c*.9,.12,ze),h*i/2+h*.02,e+c*.45,0))}return o}function jf(i,t,e,n){const s=um(i,.12,t,ul,R.roof);s.rotateX(.36),s.translate(0,e,n+t/2-.05);const o=q(i+.02,.1,.16,$r,R.plain);k(o,0,e-Math.sin(.36)*t*.5,n+t*Math.cos(.36)-.06);const r=[s,o],a=Math.max(2,Math.round(i/1.4));for(let c=0;c<=a;c++)r.push(k(q(.08,.08,t*.8,ze),-i/2+.2+c*(i-.4)/a,e-.28,n+t*.4,-.5));return r}const ys=(i,t,e)=>pt(new We(i,t,.05),"#ffffff",e);function xh(i,t,e=[1,1]){const n=[];n.push(k(q(i+.07*2,.07,.09,ze),0,t/2+.07/2,.03)),n.push(k(q(i+.07*2+.1,.06,.16,ze),0,-t/2-.03,.06));for(const o of[-1,1])n.push(k(q(.07,t,.09,ze),o*(i/2+.07/2),0,.03));for(let o=1;o<=e[0];o++)n.push(k(q(.025,t,.04,ze),-i/2+o*i/(e[0]+1),0,.035));for(let o=1;o<=e[1];o++)n.push(k(q(i,.025,.04,ze),0,-t/2+o*t/(e[1]+1),.035));return n}function or(i,t){const e=[];e.push(k(q(i+.08,.07,.07,ze),0,t/2,0)),e.push(k(q(i+.08,.07,.07,ze),0,-t/2,0));for(let n=-i/2;n<=i/2+.001;n+=.06)e.push(k(q(.024,t,.035,"#3b2a1e"),n,0,.02));return e.push(k(q(i,.03,.03,"#3b2a1e"),0,t*.18,.04)),e}function fl(i,t){const e=[];for(const n of[-1,1]){e.push(k(ys(i/2-.02,t,R.glass),n*i/4,0,0));for(const s of[-.17,.17])e.push(k(q(i/2-.04,.03,.05,ze),n*i/4,s*t,.03));e.push(k(q(.03,t*.66,.05,ze),n*i/4,.17*t,.03)),e.push(k(q(i/2-.04,t*.18,.04,yu,R.planks),n*i/4,-t*.41,.025)),e.push(k(q(.04,.14,.03,"#1a1410"),n*i/4-n*(i/4-.08),.02,.05))}e.push(k(q(i+.1,.1,.08,ze),0,t/2+.05,.02)),e.push(k(q(i+.1,.06,.08,ze),0,-t/2,.02));for(const n of[-i/2,0,i/2])e.push(k(q(.06,t,.07,ze),n,0,.02));return e}function Tb(i,t){const e=[];e.push(k(q(i,.07,.08,ze),0,t,0)),e.push(k(q(i,.05,.06,ze),0,.08,0));for(let n=-i/2+.06;n<=i/2;n+=.11)e.push(k(q(.035,t,.035,yu),n,t/2,0));return e}function $f(){const i=[];i.push(q(.8,.56,.28,"#d6d4ca",R.metal));const t=ye(.19,.19,.03,"#4c4e52",R.metal,16);t.rotateX(Math.PI/2),t.translate(.12,0,.145),i.push(t);for(let e=-2;e<=2;e++)i.push(k(q(.36,.012,.01,"#9a9c9e"),.12,e*.06,.165));return i.push(k(q(.06,.9,.06,"#e0ddd0"),-.32,.6,-.08)),i}function Eb(i,t){const e=ye(i*.8,i*.6,i*1.2,"#8f5236",R.plain,10);e.translate(0,i*.6,0);const n=pt(Xi(i*1.2,1,.25,t),"#22442b",R.foliage);return qs(n,$t(0,0,0),.6),n.translate(0,i*1.9,0),[e,n]}function ns(i,t,e,n,s,o,r=R.leafCard,a=Di.ovate){const c=new Zn(e,e),l=c.attributes.uv;for(let f=0;f<l.count;f++)l.setXY(f,...wb(a,l.getX(f),l.getY(f)));c.rotateZ(o);const h=new qe().setFromUnitVectors($t(0,0,1),t.clone().normalize());c.applyQuaternion(h),c.translate(i.x,i.y,i.z);const u=c.attributes.normal;for(let f=0;f<u.count;f++)u.setXYZ(f,s.x,s.y,s.z);return pt(c,n,r)}function Ab(i,t,e){const n=Xe(e),s=[];for(let o=0;o<Math.round(i*t*14);o++){const r=Math.pow(n(),.7)*i,a=F(n,-t/2,t/2)*(1-r/i*.5),c=$t(F(n,-.4,.4),F(n,-.2,.5),1).normalize();s.push(ns($t(a,r,.04),c,F(n,.22,.36),n()>.5?"#1c3b28":"#24462b",$t(0,.3,1).normalize(),n()*6.28))}return s}function Cb(i){const t=Xe(i.seed),{w:e,d:n}=i,s=[],o=2.75,r=2.45,a=.35;s.push(k(q(e+.15,a,n+.15,mm,R.stone),0,a/2,0)),s.push(k(q(e,o-.4,n,W0,R.planks),0,a+(o-.4)/2,0)),s.push(k(q(e+.02,.4,n+.02,hl,R.plaster),0,a+o-.2,0));for(const h of[-1,1])for(const u of[-1,1])s.push(k(q(.14,o,.14,ze),h*e/2,a+o/2,u*n/2));const c=n/2+.03;if(i.kind)s.push(...Rb(i.kind,e,n,a,c,i.seed));else if(i.shop){for(const d of fl(e*.5,2))s.push(k(d,-e*.15,a+1,c));s.push(k(pt(new We(e*.48,1.9,.02),"#6a4a2a",R.lantern),-e*.15,a+.98,c-.03));const h=4,u=e*.5/h;for(let d=0;d<h;d++){const m=pt(new We(u-.03,.72,.025,1,4,1),"#253566",R.cloth),M=m.attributes.position,g=m.attributes.aWind;for(let p=0;p<M.count;p++)g.setX(p,Math.pow((.36-M.getY(p))/.72,2)*.1);if(k(m,-e*.4+u*(d+.5),a+1.72,c+.14),s.push(m),d===1||d===2){const p=ye(.11,.11,.03,"#f2eee4",R.cloth,12);p.rotateX(Math.PI/2),p.translate(-e*.4+u*(d+.5)+(d===1?u/2-.05:-u/2+.05),a+1.78,c+.16),s.push(p)}}s.push(k(q(e*.52,.05,.05,ze),-e*.15,a+2.1,c+.14));for(const d of or(e*.32,1.5))s.push(k(d,e*.28,a+1.25,c+.02));const f=e/2-.3;s.push(k(q(.42,1.7,.08,"#d24e76",R.metal),f,a+3.3,c+.5)),s.push(k(Tn("sake",.34,1.5),f,a+3.3,c+.545)),s.push(k(q(.9,1.8,.7,"#e2e0da",R.metal),-e/2-.6,.9,n/2-.5)),s.push(k(q(.72,.8,.06,"#c43a36",R.glow),-e/2-.6,1.25,n/2-.13));for(let d=0;d<3;d++)s.push(k(q(.16,.26,.06,["#e7c44a","#4a86c4","#e25c4a"][d],R.glow),-e/2-.85+d*.25,1.35,n/2-.09));s.push(k(q(1.6,.08,.4,Jf),e*.2,.45,n/2+.9));for(const d of[-.65,.65])s.push(k(q(.07,.42,.34,ze),e*.2+d,.21,n/2+.9));s.push(k(q(.5,.3,.35,"#3a6a9a",R.metal),e*.2+1.2,.15,n/2+.7))}else{for(const h of fl(e*.34,1.95))s.push(k(h,-e*.25,a+.98,c));for(const h of or(e*.4,1.3))s.push(k(h,e*.2,a+1.35,c+.02));s.push(k(ys(e*.4,1.3,R.shoji),e*.2,a+1.35,c-.01)),s.push(k(q(e*.5,.12,.6,Jf),-e*.18,a+.1,n/2+.3))}for(const h of i.shop?[-e*.45,e*.08]:[-e*.45]){const u=pt(new ni(.2,12,8),t()>.5?"#f2ede0":"#d8453a",R.lantern);u.scale(1,1.3,1),u.translate(h,a+2.3,c+.75),s.push(u),s.push(k(q(.22,.05,.22,"#2a2220"),h,a+2.57,c+.75))}{const h=[];for(const u of or(1.6,1))h.push(k(u,-n*.18,a+1.55,.02));h.push(k(ys(1.6,1,R.shoji),-n*.18,a+1.55,-.01)),h.push(k(ys(.9,1.6,R.glass),n*.28,a+1.1,0));for(const u of xh(.9,1.6,[1,2]))h.push(k(u,n*.28,a+1.1,0));h.push(k(q(.3,.4,.12,"#c8cac4",R.metal),-n*.42,a+1.35,.06)),h.push(k(ye(.07,.07,.02,"#f2f0e8",R.plain,12),-n*.42,a+1.42,.13,Math.PI/2)),h.push(k(q(.05,1.2,.05,"#5e5a52",R.metal),-n*.42,a+2.15,.04));for(const u of h)u.rotateY(-Math.PI/2),u.translate(-e/2-.03,0,0),s.push(u)}{const h=F(t,-n*.2,n*.2);for(const u of[ys(1.2,.9,R.shoji),...xh(1.2,.9,[0,0])])u.rotateY(Math.PI/2),u.translate(e/2+.03,a+1.6,h),s.push(u)}let l=a+o;s.push(...jf(e+.6,1.2,l+.25,n/2));for(const h of jf(n*.7,.9,l+.2,e/2-.05))h.rotateY(-Math.PI/2),s.push(h);if(i.floors===2){const h=e-.3,u=n-.6,f=-.1;s.push(k(q(h,r-.45,u,W0,R.planks),0,l+(r-.45)/2,f)),s.push(k(q(h+.02,.45,u+.02,hl,R.plaster),0,l+r-.225,f));const d=f+u/2+.03;for(const m of or(h*.3,.95))s.push(k(m,-h*.25,l+1.3,d+.02));s.push(k(ys(h*.3,.95,R.shoji),-h*.25,l+1.3,d-.01)),s.push(k(ys(h*.28,1.1,R.shoji),h*.22,l+1.25,d));for(const m of xh(h*.28,1.1,[1,0]))s.push(k(m,h*.22,l+1.25,d));for(const m of[-h/2+.05,h/2-.05])s.push(k(q(.12,r,.12,ze),m,l+r/2,d));s.push(k(q(h,.1,.06,ze),0,l+r-.45,d+.01));{const m=ys(1.4,.9,R.shoji);m.rotateY(-Math.PI/2),m.translate(-h/2-.03,l+1.3,f),s.push(m);for(const M of or(1.4,.9))M.rotateY(-Math.PI/2),M.translate(-h/2-.06,l+1.3,f),s.push(M)}if(i.balcony!==!1){const m=h*.5,M=h*.2;s.push(k(q(m,.1,.85,ze),M,l+.62,d+.42));for(const g of Tb(m,.85))s.push(k(g,M,l+.67,d+.82));for(const g of[-1,1])s.push(k(q(.08,.7,.08,ze),M+g*m/2,l+.3,d+.8));s.push(k(q(m*.4,.55,.04,t()>.5?"#e8e2d4":"#d9a3a0",R.cloth),M-m*.15,l+1.3,d+.86))}l+=r;for(const m of Qf(h,u,l,.5,.95))s.push(m.translate(0,0,f))}else s.push(...Qf(e,n,l,.5,.95));if(i.ac){for(const h of $f())s.push(k(h,-e/2-.16,a+.42,n*.3,0,-Math.PI/2));if(i.floors===2)for(const h of $f())s.push(k(h,e*.3,a+o+.62,n/2+.1))}for(let h=0;h<3;h++)for(const u of Eb(F(t,.14,.22),i.seed+h))s.push(k(u,-e/2+.3+h*.45,0,n/2+.35));for(const h of Ab(F(t,2.2,3.4),1,i.seed*3))h.rotateY(-Math.PI/2),h.translate(-e/2-.02,0,n/2-.7),s.push(h);s.push(k(ye(.04,.04,l,"#5e5a52",R.metal,6),-e/2-.08,l/2,n/2-.1));{const h=e/2+.75,u=n/2+.9,f=l-.25;s.push(Ee($t(h,f,u),$t(e/2+.08,f-.6,n/2+.08),.04,"#5e5a52",R.metal,6)),s.push(k(ye(.04,.04,f-.6,"#5e5a52",R.metal,6),e/2+.08,(f-.6)/2,n/2+.08))}return ue(s)}function Rb(i,t,e,n,s,o){const r=[],a=n;if(i==="dagashi"){r.push(k(pt(new We(t*.7,2,.02),"#5a3e24",R.lantern),-t*.08,a+1,s-.03));for(const u of fl(t*.3,2))r.push(k(u,t*.3,a+1,s+.01));for(let u=0;u<3;u++)r.push(k(q(t*.55,.04,.3,"#9a7650"),-t*.12,a+.5+u*.5,s-.2));for(let u=0;u<18;u++)r.push(k(q(.14,.16,.1,["#e8506a","#f4d040","#6ab0e8","#f0a040","#8ad070"][u%5],R.plain),-t*.37+u%6*(t*.1),a+.6+Math.floor(u/6)*.5,s-.2));const c=Tn("awning",t*.92,1.25);c.rotateX(-Math.PI/2+.42),c.translate(0,a+2.45,s+.55),r.push(c);const l=Tn("awning",t*.92,.22);l.translate(0,a+2.12,s+1.13),r.push(l);for(const u of[-1,1])r.push(Ee($t(u*t*.44,a+2.2,s+1.1),$t(u*t*.44,a+2.7,s+.02),.02,"#5a5e62",R.metal,4));const h=[q(2.7,.82,.08,"#e8e0d0"),Tn("dagashi",2.6,.72).translate(0,0,.045)];for(const u of[-1.1,1.1])h.push(q(.06,.9,.06,ze).translate(u,-.6,-.06));for(const u of h)r.push(k(u,0,a+3.95,s+.75,-.12));r.push(k(xb(o),-t*.18,0,s+.75)),r.push(k(Mb(),-t/2+.25,0,s+.55)),r.push(k(bb(),t*.38,0,s+1.35)),r.push(k(q(.7,.5,.45,"#f4f4f0",R.metal),t*.3,.25,s+.5)),r.push(k(q(.72,.06,.47,"#3a7ac8",R.metal),t*.3,.52,s+.5)),r.push(k(Tn("tabako",.5,.3),-t/2+.3,a+2,s+.02))}else if(i==="ramen"){for(const f of fl(t*.42,2))r.push(k(f,-t*.12,a+1,s));r.push(k(pt(new We(t*.4,1.9,.02),"#6a4a2a",R.lantern),-t*.12,a+.98,s-.03));const c=Tn("noren",t*.46,.85,!1,4),l=c.attributes.position,h=c.attributes.aWind;for(let f=0;f<l.count;f++)h.setX(f,Math.pow((.425-l.getY(f))/.85,2)*.12);c.translate(-t*.12,a+1.7,s+.16),r.push(c),r.push(k(q(t*.5,.05,.05,ze),-t*.12,a+2.14,s+.16));const u=pt(new ni(.26,14,10),"#d23a2e",R.lantern);u.scale(1,1.45,1),u.translate(t*.2,a+1.75,s+.35),r.push(u);for(let f=-2;f<=2;f++){const d=.268*Math.sqrt(1-Math.pow(f/3,2));r.push(k(ye(d,d,.012,"#9a2a22",R.plain,14),t*.2,a+1.75+f*.12,s+.35))}for(const f of[-.4,.4])r.push(k(ye(.16,.16,.06,"#2a2220",R.plain,12),t*.2,a+1.75+f,s+.35));r.push(k(q(.03,.3,.03,"#2a2220"),t*.2,a+2.3,s+.35)),r.push(k(q(2.4,.74,.08,"#8a2a22"),0,a+2.62,s+.06)),r.push(k(Tn("ramen",2.3,.68),0,a+2.62,s+.105));for(const f of or(t*.25,1.2))r.push(k(f,t*.34,a+1.3,s+.02));r.push(k(ys(t*.25,1.2,R.shoji),t*.34,a+1.3,s-.01)),r.push(k(q(1.4,.07,.35,"#9a7650"),t*.28,.44,s+.7));for(const f of[-.55,.55])r.push(k(q(.06,.42,.3,ze),t*.28+f,.21,s+.7))}else{r.push(k(Tn("shutter",t*.78,2.15),-t*.04,a+1.08,s+.02)),r.push(k(q(t*.82,.3,.3,"#9a9ea0",R.metal),-t*.04,a+2.3,s+.12));for(const c of[-1,1])r.push(k(q(.06,2.15,.08,"#8a8e90",R.metal),-t*.04+c*t*.39,a+1.08,s+.03));r.push(k(q(2.8,.78,.08,"#7a8a92"),0,a+2.85,s+.06)),r.push(k(Tn("closed",2.7,.7),0,a+2.85,s+.105)),r.push(k(Tn("tabako",.45,.28),t*.42,a+1.7,s+.02))}return r.push(k(G0(o+5,3),-t/2+.2,0,s+.3)),r}const Vn=["#1b3a2a","#1e3f2a","#183628","#21422b","#1c3c2e"];function Pb(i,t,e=0){const n=Xe(t),s=[],o=e?1:2,r=(a,c,l=o)=>{const h=pt(Xi(c,l,.16,t+a.x*3+a.y*7),Vn[Math.floor(n()*Vn.length)],R.foliage,0);return h.translate(a.x,a.y,a.z),h};if(i==="round"||i==="tall"){const a=i==="round"?F(n,3.2,4.2):F(n,5.5,6.5),c=$t(F(n,-.3,.3),a,F(n,-.3,.3));s.push(Ee($t(0,-.3,0),c,.34,"#5b4331",R.bark,7,.2));const l=i==="round"?F(n,3.6,4.4):F(n,3,3.6),h=$t(c.x,a+l*.55,c.z),u=i==="tall"?1.15:.82;for(let p=0;p<4;p++){const x=p/4*Math.PI*2+n();s.push(Ee($t(c.x*.6,a*.7,c.z*.6),$t(Math.cos(x)*l*.6,a+F(n,.4,1.4),Math.sin(x)*l*.6),.12,"#5b4331",R.bark,5,.06))}const f=[],d=[],m=p=>{let x=1/0;for(const _ of d)x=Math.min(x,p.distanceTo(_.c)-_.rad*.92);return x},M=e?11:13,g=Array.from({length:3+Math.floor(n()*3)},(p,x)=>{const _=n()*Math.PI*2,v=x===0?0:l*F(n,.45,.8);return $t(h.x+Math.cos(_)*v,h.y+F(n,-.45,.35)*l*(i==="tall"?1.4:1),h.z+Math.sin(_)*v*.8)});for(let p=0;p<M;p++){const x=n()*Math.PI*2,_=F(n,-.35,1);let v,y;if(e){const S=g[p%g.length],E=l*F(n,.15,.4);v=$t(S.x+Math.cos(x)*E*Math.cos(_),S.y+Math.sin(_)*E*.7,S.z+Math.sin(x)*E*Math.cos(_)),y=l*F(n,.3,.46)}else{const S=l*F(n,.45,.8);v=$t(h.x+Math.cos(x)*S*Math.cos(_),h.y+Math.sin(_)*S*(i==="tall"?1.2:.75),h.z+Math.sin(x)*S*Math.cos(_)),y=l*F(n,.42,.62)}f.push(r(v,y,e||y<l*.52?o:3)),d.push({c:v,rad:y})}if(!e)f.push(r(h,l*.75,3)),d.push({c:h,rad:l*.75});else for(const p of g)s.push(Ee($t(c.x*.7,a*.8,c.z*.7),p.clone().multiplyScalar(.9).setY(p.y-l*.2),.1,"#5b4331",R.bark,4,.05));for(const p of f)qs(p,h,e?.45:.72,i==="tall"?.8:1.2),s.push(p);if(e){const p=i==="tall"?Di.small:Di.ovate;for(let x=0;x<44;x++){const _=d[Math.floor(n()*d.length)],v=hc(n);if(v.y<-.3)continue;const y=_.c.clone().addScaledVector(v,_.rad*.95);m(y)>.2||s.push(ns(y,v,l*F(n,.26,.38),Vn[Math.floor(n()*Vn.length)],v,n()*6.28,R.fringeCard,p))}}if(!e){for(let x=0;x<16;x++){const _=hc(n);let v=l*F(n,.88,1);const y=h.clone().add($t(_.x*v,_.y*v*u,_.z*v));for(let E=0;E<24&&m(y)>0;E++)v*=.95,y.copy(h).add($t(_.x*v,_.y*v*u,_.z*v));const S=r(y,l*F(n,.16,.24));qs(S,h,.7,1.2),s.push(S)}const p=i==="tall"?Di.small:Di.ovate;for(let x=0;x<105;x++){const _=hc(n);let v=l*F(n,.98,1.16);const y=h.clone().add($t(_.x*v,_.y*v*u,_.z*v));for(let b=0;b<24&&m(y)>.12;b++)v*=.95,y.copy(h).add($t(_.x*v,_.y*v*u,_.z*v));if(m(y)>.3)continue;const S=_.clone().normalize(),E=_.clone().add($t(F(n,-.5,.5),F(n,-.3,.5),F(n,-.5,.5))).normalize();s.push(ns(y,E,l*F(n,.16,.24),Vn[Math.floor(n()*Vn.length)],S,n()*6.28,R.leafCard,n()<.8?p:Di.small))}for(let x=0;x<70;x++){const _=n()*Math.PI*2,v=F(n,-.9,.3),y=$t(Math.cos(_)*Math.sqrt(1-v*v),v,Math.sin(_)*Math.sqrt(1-v*v));let S=l*1.6;const E=h.clone().add($t(y.x*S,y.y*S*u,y.z*S)),b=F(n,.45,.75);for(let C=0;C<40&&m(E)>b;C++)S*=.96,E.copy(h).add($t(y.x*S,y.y*S*u,y.z*S));if(m(E)>b+.2)continue;const T=y.clone().add($t(F(n,-.6,.6),F(n,-.6,.2),F(n,-.6,.6))).normalize();s.push(ns(E,T,l*F(n,.2,.3),Vn[Math.floor(n()*Vn.length)],y,n()*6.28,R.fringeCard,p))}}}else if(i==="bush"){const a=$t(0,.7,0);for(let l=0;l<5;l++){const h=n()*Math.PI*2,u=$t(Math.cos(h)*.5,F(n,.45,.85),Math.sin(h)*.5),f=pt(Xi(F(n,.42,.6),1,.16,t+l*5),"#10241a",R.foliage,0);f.translate(u.x,u.y,u.z),qs(f,a,.6),s.push(f)}for(let l=0;l<6;l++){const h=n()*Math.PI*2;s.push(Ee($t(0,0,0),$t(Math.cos(h)*1,F(n,.7,1.3),Math.sin(h)*1),.025,"#4a3a2a",R.bark,4,.01))}const c=e?50:100;for(let l=0;l<c;l++){const h=hc(n);if(h.y<-.35)continue;const u=F(n,.85,1.4),f=a.clone().add($t(h.x*u,h.y*.75*u+.15,h.z*u)),d=h.clone().add($t(F(n,-.5,.5),F(n,-.2,.5),F(n,-.5,.5))).normalize(),m=n()<.7?Di.broad:Di.ovate;s.push(ns(f,d,F(n,.45,.7)*(e?1.3:1),Vn[Math.floor(n()*Vn.length)],h,n()*6.28,R.leafCard,m))}}else{const a=F(n,9,12);s.push(Ee($t(0,-.3,0),$t(0,a*.9,0),.3,"#4e3a2a",R.bark,6,.08));const c=a*.3,l=a*1.02,h=f=>2.1*(1-(f-c)/(l-c))+.35,u=e?4:5;for(let f=0;f<u;f++){const d=f/(u-1),m=c+.4+d*(l-c-1),M=h(m)*.95+.25,g=pt(Xi(M,1,.2,t+f*11),Vn[f%Vn.length],R.foliage);g.scale(1,1.25,1),g.translate(F(n,-.12,.12),m,F(n,-.12,.12)),qs(g,$t(0,m-.6,0),.6,.7),s.push(g)}for(let f=0;f<(e?3:8);f++){const d=c+.3+n()*(l-c-1.4),m=n()*Math.PI*2,M=h(d)*.85,g=pt(Xi(M*F(n,.4,.6)+.2,1,.2,t+100+f),Vn[Math.floor(n()*Vn.length)],R.foliage);g.scale(1,1.1,1),g.translate(Math.cos(m)*M,d,Math.sin(m)*M),qs(g,$t(0,d-.6,0),.6,.7),s.push(g)}for(let f=0;f<(e?40:90);f++){const d=c+.2+Math.pow(n(),.8)*(l-c-.2),m=n()*Math.PI*2,M=h(d)*F(n,.95,1.2),g=$t(Math.cos(m),F(n,-.3,.4),Math.sin(m)).normalize();s.push(ns($t(Math.cos(m)*M,d,Math.sin(m)*M),g,F(n,.9,1.4),Vn[Math.floor(n()*Vn.length)],g,n()*6.28,R.fringeCard,Di.small))}}return ue(s)}function hc(i){const t=i()*2-1,e=i()*Math.PI*2,n=Math.sqrt(1-t*t);return $t(n*Math.cos(e),t*.85+.12,n*Math.sin(e)).normalize()}function Or(i,t){const e=[];e.push(Ee($t(0,-.3,0),$t(0,i,0),.15,"#6e5d49",R.bark,8,.12));const n=ye(.17,.17,1.8,"#ffffff",R.guard,10);n.translate(0,.9,0),e.push(n),e.push(k(q(1.7,.12,.12,"#4a3d30"),0,i-.5,0)),e.push(k(q(1.1,.1,.1,"#4a3d30"),0,i-1.3,0));const s=[];for(const o of[-.7,0,.7])e.push(k(ye(.05,.06,.16,"#dcdcd4",R.metal,6),o,i-.36,0)),s.push($t(o,i-.28,0));for(const o of[-.45,.45])e.push(k(ye(.04,.05,.12,"#dcdcd4",R.metal,6),o,i-1.18,0)),s.push($t(o,i-1.12,0));e.push(Ee($t(-.6,i-.55,0),$t(0,i-1.1,0),.03,"#4a4a4a",R.metal,4)),e.push(Ee($t(.6,i-.55,0),$t(0,i-1.1,0),.03,"#4a4a4a",R.metal,4)),t&&(e.push(k(ye(.28,.28,.8,"#8f959a",R.metal,12),.38,i-2.6,0)),e.push(k(ye(.3,.3,.06,"#747a7e",R.metal,12),.38,i-2.18,0)));for(let o=2.2;o<i-1.5;o+=.45)e.push(k(q(.22,.03,.03,"#555"),0,o,0,0,o*2));return{geo:ue(e),tips:s}}function Lb(i){const t=[];t.push(k(ye(.035,.035,2.4,"#b8bcc0",R.metal,6),0,1.2,-.03));const e=q(.62,.62,.03,"#eeb622",R.metal);k(e,0,2.25,.02,0,0,Math.PI/4),t.push(e);const n=q(.7,.7,.02,"#1e1a16",R.metal);k(n,0,2.25,-.005,0,0,Math.PI/4),t.push(n);const s="#1b1814";if(i===0)t.push(k(q(.07,.3,.02,s),-.02,2.13,.045)),t.push(k(q(.07,.22,.02,s),.06,2.34,.045,0,0,-.6)),t.push(k(q(.16,.05,.02,s),.12,2.43,.045,0,0,-.6));else if(i===1)for(const o of[-.09,.09])t.push(k(ye(.035,.035,.02,s,R.metal,10),o,2.4,.045,Math.PI/2)),t.push(k(q(.06,.2,.02,s),o,2.24,.045)),t.push(k(q(.04,.14,.02,s),o-.03,2.09,.045,0,0,.3)),t.push(k(q(.04,.14,.02,s),o+.03,2.09,.045,0,0,-.3));else t.push(k(q(.07,.26,.02,s),0,2.12,.045)),t.push(k(q(.06,.2,.02,s),-.07,2.32,.045,0,0,.55)),t.push(k(q(.06,.2,.02,s),.07,2.32,.045,0,0,-.55));return ue(t)}function Db(){const i="#c42e28",t=[];t.push(k(ye(.09,.11,.35,"#3a3432",R.metal,8),0,.17,0)),t.push(k(ye(.26,.26,.95,i,R.metal,16),0,.82,0));const e=pt(new ni(.26,16,8,0,Math.PI*2,0,Math.PI/2),i,R.metal);return e.scale(1,.45,1),e.translate(0,1.29,0),t.push(e),t.push(k(q(.26,.05,.05,"#1a1412"),0,1.08,.25)),t.push(k(q(.18,.12,.02,"#f4eee2"),0,.72,.26)),t.push(k(q(.06,.12,.02,i),0,.72,.27)),ue(t)}function td(i,t,e,n,s){const o=Xe(n),r=[],a=Math.max(1,Math.round(i/1.8));for(let c=0;c<=a;c++){const l=c/a*i;r.push(k(q(.1,t+.1,.1,e,R.bark),l,(t+.1)/2-.05,0,0,F(o,-.1,.1),F(o,-.04,.04)))}for(const c of[t*.45,t*.92]){const l=pt(new We(i,.07,.05,Math.max(1,Math.round(i/2)),1,1),e,R.bark);k(l,i/2,c,.06),r.push(l)}if(s){const c=[t*.45,t*.92],l=(h,u,f)=>{const d=$t(F(o,-.35,.35),F(o,-.15,.4),1).normalize();r.push(ns($t(h,u,.1),d,f,o()>.5?"#1c3b28":"#24462b",$t(0,.4,1).normalize(),o()*6.28))};for(let h=0;h<=a;h++){if(o()<.55)continue;const u=h/a*i,f=F(o,.35,1)*(t+.05);for(let M=.05;M<f;M+=F(o,.09,.15))l(u+F(o,-.07,.07),M,F(o,.13,.2));const d=c[o()<.5?0:1];if(d>f)continue;const m=F(o,.2,.9)*(o()<.5?-1:1);for(let M=0;M<7;M++){const g=u+m*M/6;if(g<0||g>i)break;l(g,d+F(o,-.05,.05),F(o,.12,.19))}}}return r}function ed(){const i=[];i.push(k(q(.34,.12,.34,mm,R.stone),0,.06,0));const t=Ne(.14,"#a39d92",R.stone,10,8);return t.scale(1,2.2,.8),t.translate(0,.42,0),i.push(t),i.push(k(q(.2,.14,.12,"#c9302a",R.cloth),0,.42,.08)),ue(i)}function Ib(i){const t=Xe(i),e=[],n=F(t,6,10),s=F(t,5,7),o=t()>.6?F(t,4.6,5.4):F(t,2.6,3.2),r=t()>.45?hl:W0,a=t()>.7,c=a?t()>.5?"#8a4a34":"#4f6878":ul,l=(h,u,f,d,m,M)=>{e.push(k(q(h,f,u,r,R.plain),d,f/2,m)),e.push(k(q(h+.1,.5,u+.05,ze),d,.25,m));const g=u/2+.7,p=g/Math.cos(M);for(const x of[-1,1]){const _=q(h+1.2,.2,p,c,a?R.metal:R.roof);_.rotateX(x*M),_.translate(d,f+u/2*Math.tan(M)-g*Math.tan(M)/2+.1,m+x*g/2),e.push(_)}for(const x of[-1,1]){const _=gm(u,u/2*Math.tan(M),.1,r,R.plain);_.rotateY(Math.PI/2),_.translate(d+x*h/2-x*.05,f,m),e.push(_)}for(const x of[-1,1])e.push(k(q(h*.7,.9,.06,"#e8dcc0",R.plain),d,f*.55,m+x*(u/2+.02)))};return l(n,s,o,0,0,F(t,.45,.6)),t()>.45&&l(n*F(t,.4,.6),s*.8,o>4?o*.55:o*.9,n*.5+1.5,F(t,-1,1),.5),ue(e)}function Nb(){const i=[];i.push(k(q(34,10.5,9,"#e9e4d6",R.plain),0,10.5/2,0)),i.push(k(q(34+.4,.5,9+.4,"#b9b4a8",R.plain),0,10.5+.25,0));for(let a=0;a<3;a++){i.push(k(q(32,1.5,.08,"#5f7488",R.plain),0,1.6+a*3.3,9/2+.04)),i.push(k(q(33,.18,.5,"#cfc9ba",R.plain),0,.7+a*3.3,9/2+.25));for(let c=0;c<=12;c++)i.push(k(q(.14,1.5,.12,"#e9e4d6",R.plain),-34/2+1+c*32/12,1.6+a*3.3,9/2+.08))}i.push(k(q(5,10.5+3,5,"#e3ddcd",R.plain),34/2-4,(10.5+3)/2,.8));const s=pt(new Li(1.25,20),"#f6f2e6",R.plain);s.translate(34/2-4,10.5+1,3.33),i.push(s);const o=pt(new wl(1.25,1.45,20),"#2a2622",R.plain);o.translate(34/2-4,10.5+1,3.34),i.push(o),i.push(k(q(.14,.95,.05,"#2a2622"),34/2-4,10.5+1.4,3.37)),i.push(k(q(.7,.14,.05,"#2a2622"),34/2-4+.32,10.5+1,3.37));const r=pt(new Le(9,9,20,16,1,!1,0,Math.PI),"#6f8494",R.metal);return r.rotateZ(Math.PI/2),r.rotateY(Math.PI/2),r.scale(1,.32,1),r.translate(-34/2-12,6,0),i.push(r),i.push(k(q(18,6,20,"#e2dccb",R.plain),-34/2-12,3,0)),ue(i)}function Ub(){const i=[];for(const[e,n]of[[-2,-2],[2,-2],[-2,2],[2,2]])i.push(Ee($t(e*1.3,0,n*1.3),$t(e*.8,16,n*.8),.18,"#8c9290",R.metal,5));for(let e=4;e<16;e+=4)i.push(k(q(4.2,.15,4.2,"#8c9290",R.metal),0,e,0));return i.push(k(ye(3,3,4.2,"#c4c8c2",R.metal,16),0,16+2.1,0)),i.push(k(ye(.2,3.1,1.2,"#aeb3ad",R.metal,16),0,16+4.8,0)),ue(i)}function Fb(i){const t=Xe(i),e=F(t,2.4,3.6),n=F(t,2,2.8),s=F(t,2,2.5),o=[k(q(e,s,n,t()>.5?yu:"#6a5a48",R.planks),0,s/2,0)],r=q(e+.5,.08,n+.7,t()>.5?"#8a553a":"#6f7f86",R.metal);return r.rotateX(.2),r.translate(0,s+.25,0),o.push(r),o.push(k(q(.9,1.7,.05,ze),e*.2,.85,n/2+.03)),ue(o)}function zb(i){const t=Xe(i),e=["#5f7ea0","#a8584a","#c8b890"][Math.floor(t()*3)],n=[Ee($t(0,-.3,0),$t(0,1.9,0),.04,"#6e5d49",R.bark,5),Ee($t(-.75,1.35,0),$t(.75,1.4,0),.03,"#6e5d49",R.bark,5),k(q(.5,.6,.22,e,R.cloth),0,1.2,0),k(q(1.3,.16,.18,e,R.cloth),0,1.38,0),k(Ne(.16,"#e8e0c8"),0,1.72,0)],s=pt(new Ao(.36,.2,10),"#d8c078",R.plain);return s.translate(0,1.9,0),n.push(s),ue(n)}function kb(i){const t=Xe(i),e=[];for(let n=0;n<26;n++){const s=t()*Math.PI*2,o=Math.sqrt(t())*3.2,r=$t(Math.cos(s)*o,-.2,Math.sin(s)*o),a=F(t,9,14),c=$t(Math.cos(s)*F(t,.6,2.2),a,Math.sin(s)*F(t,.6,2.2)),l=r.clone().add(c);e.push(Ee(r,l,.07,n%3?"#7e9a50":"#93a860",R.plain,5,.035));for(let h=0;h<7;h++){const u=F(t,.45,1),f=r.clone().lerp(l,u),d=$t(F(t,-1,1),F(t,-.2,.5),F(t,-1,1)).normalize();e.push(ns(f.addScaledVector(d,.5),d,F(t,1.4,2.1),["#3f6a34","#4f7a3a","#35602e"][h%3],d,t()*6.28,R.fringeCard,Di.lance))}}return ue(e)}const Mh=new Zt,qo=new Zt,bh=new Zt,Ob=new Zt("#a8c860");function Co(i,t,e,n,s,o,r,a,c,l=3){const h=Xe(r),u=[],f=[],d=[];Mh.set(s),qo.set(o);const m=new Zt;for(let g=0;g<i;g++){const p=h()*Math.PI*2,x=t*F(h,.65,1.1),_=e*F(h,.7,1.2),v=Math.cos(p)*a*h(),y=Math.sin(p)*a*h(),S=Math.cos(p+F(h,-.6,.6)),E=Math.sin(p+F(h,-.6,.6)),b=n*F(h,.5,1.3),T=-E,C=S,P=u.length/3,z=h();qo.set(o),z>.72?qo.lerp(Ob,.55):z<.25&&qo.multiplyScalar(.72);for(let N=0;N<=l;N++){const I=N/l,O=x*I,B=b*I*I*x,V=_*(1-I*.92)*.5,rt=v+S*B,Q=y+E*B;u.push(rt-T*V,O,Q-C*V,rt+T*V,O,Q+C*V),c?(bh.set(c),I<.5?m.copy(Mh).lerp(bh,I*2):m.copy(bh).lerp(qo,Math.pow((I-.5)*2,.9))):m.copy(Mh).lerp(qo,Math.pow(I,.8)),f.push(m.r,m.g,m.b,m.r,m.g,m.b)}for(let N=0;N<l;N++){const I=P+N*2;d.push(I,I+1,I+2,I+1,I+3,I+2)}}const M=new Te;return M.setAttribute("position",new ne(u,3)),M.setAttribute("color",new ne(f,3)),M.setIndex(d),M.computeVertexNormals(),pt(M,null,R.grass),Ca(M,0,t,1,1.6),M}const yh=i=>Co(10,.85,.036,.12,"#1f3d22","#6f9a3e",i,.14,"#33602c",2),_h=i=>Co(13,1,.038,.17,"#1f3d22","#6f9a3e",i,.18,"#30592a",2),Bb=i=>Co(7,.4,.034,.2,"#22412a","#6f9a3e",i,.1,"#386530"),Hb=i=>Co(5,.32,.036,.3,"#2a4a24","#7a9c44",i,.1,"#436a2e",2);function Vb(i){const t=Xe(i),e=3,n=[],s=[],o=[],r=new Zt("#2c4d20"),a=new Zt("#3f6b2a"),c=new Zt("#8fb05a"),l=new Zt;for(let u=0;u<3;u++){const f=u-1,d=.42*(f===0?F(t,.95,1.05):F(t,.72,.88)),m=f*F(t,.34,.5)+F(t,-.06,.06),M=Math.cos(m)*.7,g=.7,p=F(t,.022,.03),x=n.length/3;for(let _=0;_<=e;_++){const v=_/e,y=d*v*(1-Math.abs(m)*.25*v),S=Math.sin(m)*d*v*(.55+.45*v),E=p*(1-v*.9)*.5;n.push(S-M*E,y,-g*E,S+M*E,y,g*E),v<.45?l.copy(r).lerp(a,v/.45):l.copy(a).lerp(c,Math.pow((v-.45)/.55,1.3)),s.push(l.r,l.g,l.b,l.r,l.g,l.b)}for(let _=0;_<e;_++){const v=x+_*2;o.push(v,v+1,v+2,v+1,v+3,v+2)}}const h=new Te;return h.setAttribute("position",new ne(n,3)),h.setAttribute("color",new ne(s,3)),h.setIndex(o),h.computeVertexNormals(),pt(h,null,R.grass),Ca(h,0,.42,.6,1.6),h}function Gb(){const i=new Zn(.13,.13);i.rotateX(-Math.PI/2+.55);const t=new Le(.005,.008,.7,3,1);t.translate(0,-.35,0);const e=Co(5,.26,.035,.35,"#24452a","#5f8a3a",71,.05,"#35602c",2);return e.translate(0,-.64,0),ue([pt(i,"#ffffff",R.flower),pt(t,"#3f6a2a",R.plain,.6),e])}function uc(i,t){const e=Xe(i),n=[],s=["#1e3f2a","#244a2c","#2a5230","#1b3a28"];if(t==="lance")for(let r=0;r<4;r++){const a=e()*Math.PI*2,c=F(e,.7,1.15),l=new L(Math.cos(a)*c*.18,c,Math.sin(a)*c*.18);n.push(Ee(new L(Math.cos(a)*.04,0,Math.sin(a)*.04),l,.009,"#3f6a2c",R.plain,3,.004));for(let h=0;h<5;h++){const u=.25+h*.16,f=l.clone().multiplyScalar(u),d=new L(Math.cos(a+h*2.2),.55,Math.sin(a+h*2.2)).normalize();n.push(ns(f.clone().addScaledVector(d,.14),d,F(e,.36,.5),s[h%4],new L(d.x,.8,d.z).normalize(),F(e,-.5,.5),R.leafCard,Di.lance))}}else for(let r=0;r<9;r++){const a=r/9*Math.PI*2+e()*.5,c=new L(Math.cos(a),F(e,.6,1.1),Math.sin(a)).normalize(),l=new L(Math.cos(a)*.18,F(e,.18,.36),Math.sin(a)*.18);n.push(ns(l,c,F(e,.42,.6),s[r%4],new L(c.x*.4,1,c.z*.4).normalize(),F(e,-.4,.4),R.leafCard,Di.broad))}const o=ue(n);return Ca(o,0,1.1,.6,1.5),o}function Br(i,t,e,n){const s=Xe(i),o=[Co(7,e*.45,.04,.3,"#22412a","#5f8a3a",i+3,.08,"#35602c",2)],r=5;for(let c=0;c<r;c++){const l=c/r*Math.PI*2+s(),h=new L(Math.cos(l)*F(s,.05,.16),e*F(s,.75,1),Math.sin(l)*F(s,.05,.16));o.push(Ee(new L(0,0,0),h,.006,"#3e6a2c",R.plain,3,.003));for(let u=0;u<t/r;u++){const f=h.clone().add(new L(F(s,-1,1),F(s,-.8,.5),F(s,-1,1)).multiplyScalar(e*.14)),d=new Zn(n,n);d.rotateX(-Math.PI/2+F(s,.3,.9)),d.rotateY(s()*Math.PI*2),d.translate(f.x,f.y,f.z),o.push(pt(d,u%7===0?"#e8e0f0":"#ffffff",R.flower))}}const a=ue(o);return Ca(a,0,e,.7,1.4),a}function Wb(){return pt(new Zn(.06,.06),"#ffffff",R.mote)}function Xb(i){const t=Xe(i),e=[],n=new Le(.007,.011,.8,4,1);n.translate(0,.4,0),e.push(pt(n,"#4d7a2c",R.plain)),e.push(Co(8,.3,.05,.45,"#22412a","#5f8a3a",i+5,.06,"#35602c",2));for(let o=0;o<26;o++){const r=o/25,a=.42+r*.38,c=o*2.4+t(),l=.035*(1-r*.6),h=new Zn(.045*(1-r*.4),.045*(1-r*.4));h.rotateX(-.4),h.rotateY(c),h.translate(Math.cos(c)*l,a,Math.sin(c)*l),e.push(pt(h,o%5===0?"#f0eaf6":"#ffffff",R.flower))}const s=ue(e);return Ca(s,0,.8,.5,1.5),s}function nd(i){let t=new Sl(1,2);t.deleteAttribute("uv"),t.deleteAttribute("normal"),t=Mu(t);const e=t.attributes.position,n=new L;for(let u=0;u<e.count;u++){n.fromBufferAttribute(e,u);const f=Math.sin(n.x*2.1+i)*Math.sin(n.y*2.7+i*1.3)*Math.sin(n.z*2.3+i*.7);n.multiplyScalar(1+.22*f),n.y=n.y>0?n.y*.62:n.y*.3,e.setXYZ(u,n.x*1.2,n.y,n.z)}t.computeVertexNormals();const s=new Float32Array(e.count*3),o=new Zt("#5f5b62"),r=new Zt("#3e3a42"),a=new Zt("#3f6a30"),c=new Zt("#5a8438"),l=new Zt,h=t.attributes.normal;for(let u=0;u<e.count;u++){const f=h.getY(u),d=e.getX(u),m=e.getY(u),M=e.getZ(u),g=.5+.5*Math.sin(d*5.3+i)*Math.sin(M*4.7-i)*Math.sin(m*6.1+1.3);l.copy(o).lerp(r,.4+.6*(1-g)*(f<0?1:.5));const p=Math.max(0,Math.min(1,(f-.1+(g-.5)*.7)*2.2));l.lerp(a.clone().lerp(c,g*Math.max(0,f)),p),s[u*3]=l.r,s[u*3+1]=l.g,s[u*3+2]=l.b}return t.setAttribute("color",new nn(s,3)),pt(t,null,R.stone)}function Yb(){const i=[],t=[];for(const n of[1,-1])for(const[s,o,r,a]of[[-.012,.062,.042,7],[.022,.042,.03,6]]){const c=i.length/3;i.push(0,0,s);for(let l=0;l<=a;l++){const h=-Math.PI/2+l/a*Math.PI;i.push(n*Math.cos(h)*o,0,s+Math.sin(h)*r*(s<0?1.1:1))}for(let l=0;l<a;l++)t.push(c,c+1+l,c+2+l)}const e=new Te;return e.setAttribute("position",new ne(i,3)),e.setIndex(t),e.computeVertexNormals(),pt(e,"#ffffff",R.butterfly)}function qb(i=5.4){const t=(n,s)=>new L(n,s,0),e=[k(q(.2,.16,.2,"#4a4a46",R.metal),-.12,i,0),Ee(t(-.15,i),t(-.7,i+.28),.025,"#4a4a46",R.metal,5),Ee(t(-.7,i+.28),t(-1.12,i+.22),.025,"#4a4a46",R.metal,5),k(q(.44,.08,.24,"#5a5c58",R.metal),-1.2,i+.17,0),k(q(.38,.04,.18,"#fff4dc",R.glow),-1.2,i+.115,0)];return ue(e)}let Sh=130;const ta=14.6,rr=20,Hc=6,Vc=-4.9,wh=40,Ko=3.95,Qs=[{z:-40,w:7.2,d:6.2,floors:2,u:7.6,ac:!0,seed:11,tilt:-.22},{z:-53,w:6.6,d:6,floors:2,shop:!0,u:6.4,ac:!0,balcony:!1,seed:23,tilt:-.45},{z:-67,w:7.6,d:6.6,floors:2,u:8.2,seed:37,tilt:-.15},{z:-82,w:6.8,d:6,floors:1,u:7.4,ac:!0,seed:41,tilt:-.3},{z:-104,w:5.6,d:5.2,floors:1,u:6.3,seed:83,tilt:-.35,kind:"dagashi"},{z:-113,w:5.2,d:5,floors:2,u:6.5,seed:89,tilt:-.3,kind:"closed",balcony:!1,ac:!0},{z:-122.5,w:6,d:5.6,floors:1,u:6.4,seed:97,tilt:-.3,kind:"ramen",ac:!0},{z:-228,w:8.2,d:7,floors:2,u:8.6,ac:!0,seed:53,tilt:-.2},{z:-244,w:6,d:5.4,floors:1,u:7.8,seed:67,tilt:-.35},{z:-505,w:7.4,d:6.6,floors:2,u:8.4,seed:79,ac:!0,tilt:-.25}],Kb=[{z:-28,kind:2},{z:-150,kind:0},{z:-262,kind:1},{z:-420,kind:0},{z:-560,kind:2}],vm=[[-6,-118],[-176,-252],[-398,-470],[-590,-628]],xm=[[-156,-180],[-452,-486]],fc=i=>Qs.some(t=>i<t.z+t.d/2+5&&i>t.z-t.d/2-2.5),id=i=>Qs.some(t=>i-t.z<42&&i-t.z>-t.d),dl=-53,Th=i=>i<dl+7&&i>dl-2,sd=(i,t)=>{for(const e of Qs)if(t<e.z+e.d/2+4.5&&t>e.z-e.d/2-1&&i>3.5&&i<e.u+e.w+1)return!0;return!1},Zb=[{z0:-96,z1:-140,u0:3,u1:6.2},{z0:-184,z1:-209,u0:3,u1:14.5},{z0:-230,z1:-253,u0:3,u1:6.4}],ms=(i,t,e=.8)=>{for(const n of Qs)if(Math.abs(t-n.z)<n.d/2+e+1.4&&i>n.u-e-.8&&i<n.u+n.w+e)return!0;for(const n of Zb)if(t<n.z0&&t>n.z1&&i>n.u0&&i<n.u1+e*.5)return!0;return!1};function Gc(i,t){return-.42+i*.19+.09*Math.sin(t*1.7+i*2.3)}let Eh=null;const od=new Map,$e=(i,t)=>()=>{let e=od.get(i);return e||od.set(i,e=t()),e},Un=(i,t,e)=>$e(`${i}${t}:${e??0}`,()=>Pb(i,t,e)),Fn={trees:{round:[Un("round",1),Un("round",2),Un("round",3)],tall:[Un("tall",4),Un("tall",5)],bush:[Un("bush",6),Un("bush",7)],cedar:[Un("cedar",8),Un("cedar",9)]},far:{round:[Un("round",11,1),Un("round",12,1),Un("round",13,1)],tall:[Un("tall",14,1),Un("tall",15,1)],bush:[Un("bush",16,1)],cedar:[Un("cedar",18,1),Un("cedar",19,1)]},grass:[$e("g1",()=>yh(1)),$e("g2",()=>yh(2)),$e("g3",()=>yh(3))],verge:[$e("v21",()=>_h(21)),$e("v22",()=>_h(22)),$e("v23",()=>_h(23))],short:$e("short",()=>Bb(4)),fringe:$e("fringe",()=>Hb(6)),rice:$e("rice",()=>Vb(5)),flower:$e("flower",()=>Gb()),fly:$e("fly",()=>Yb()),spike:$e("spike",()=>Xb(9)),rocks:[$e("r1",()=>nd(1)),$e("r2",()=>nd(2.7))],lance:[$e("l1",()=>uc(31,"lance")),$e("l2",()=>uc(32,"lance"))],broad:[$e("b1",()=>uc(41,"broad")),$e("b2",()=>uc(42,"broad"))],florets:[$e("f1",()=>Br(51,44,.75,.034)),$e("f2",()=>Br(52,30,.55,.03)),$e("f3",()=>Br(53,24,.5,.04)),$e("f4",()=>Br(54,36,.95,.03))],hydrangea:$e("hy",()=>Br(61,90,.95,.075)),bamboo:$e("bam",()=>kb(71))};function Jb(){const i=[],t=e=>{if(typeof e=="function")i.push(e);else if(e&&typeof e=="object")for(const n of Object.values(e))t(n)};return t(Fn),i}function Qb(){if(!Eh){const i=t=>Object.fromEntries(Object.entries(t).map(([e,n])=>[e,n.map(s=>s())]));Eh={trees:i(Fn.trees),far:i(Fn.far),grass:Fn.grass.map(t=>t()),verge:Fn.verge.map(t=>t()),short:Fn.short(),fringe:Fn.fringe(),rice:Fn.rice(),flower:Fn.flower(),fly:Fn.fly(),spike:Fn.spike(),rocks:Fn.rocks.map(t=>t()),lance:Fn.lance.map(t=>t()),broad:Fn.broad.map(t=>t()),florets:Fn.florets.map(t=>t()),hydrangea:Fn.hydrangea(),bamboo:Fn.bamboo()}}return Eh}const rd=new ge,pl=new qe,ml=new Yi,Mm=new L,bm=new L,je=()=>({m:[],c:[]});function Sn(i,t,e,n,s,o,r=o,a,c=0,l=0){ml.set(c,s,l,"YXZ"),pl.setFromEuler(ml),i.m.push(new ge().compose(Mm.set(t,e,n),pl,bm.set(o,r,o))),i.c.push(a??new Zt(1,1,1))}function Gn(i,t,e){if(!e.m.length)return null;const n=new el(i,t,e.m.length);for(let s=0;s<e.m.length;s++)n.setMatrixAt(s,e.m[s]),n.setColorAt(s,e.c[s]);return n.instanceMatrix.needsUpdate=!0,n.instanceColor&&(n.instanceColor.needsUpdate=!0),n.computeBoundingSphere(),n.computeBoundingBox(),n}function gs(i,t){const e=new Ht(i,t);return e.matrixAutoUpdate=!1,e.updateMatrix(),e}function mi(i,t,e,n,s=0){return ml.set(0,n,0,"YXZ"),pl.setFromEuler(ml),rd.compose(Mm.set(qt(e)+t,s,e),pl,bm.set(1,1,1)),i.applyMatrix4(rd)}const Be=i=>new Zt(i),Qi=(i,t,e,n,s)=>{const o=i.clone();return o.offsetHSL(F(t,-e,e),F(t,-n,n),F(t,-s,s)),o},ad=[-5.4,-4.6,-4,-3.4,-2.6,0,2.6,3.4,4.2,5.2,6.4,8,10,12.5,15.5,19,23,28,34,41,49,58,68,80,94,110,130,155,185,220,260];function X0(i,t,e,n){const s=Math.round(an/e),o=i/e,r=-t/an*s,a=Math.floor(o),c=Math.floor(r),l=o-a,h=r-c,u=(x,_)=>{const v=Math.sin(x*127.1+(_%s+s)%s*311.7+n*74.7)*43758.5453;return v-Math.floor(v)},f=l*l*(3-2*l),d=h*h*(3-2*h),m=u(a,c),M=u(a+1,c),g=u(a,c+1),p=u(a+1,c+1);return m+(M-m)*f+(g-m)*d+(m-M-g+p)*f*d}const ym=(i,t)=>es(.25,.5,X0(i,t,3.2,1)*.72+X0(i,t,1.1,2)*.28),jb=Be("#3b3826"),$b=Be("#524630"),ty=Be("#2a4524");function ey(i,t,e){const n=sl(i,t,3);if(i<-3.2)return e.set("#4a7c34").offsetHSL(0,0,(n-.5)*.06);if(i<3.3)return e.set("#4b7c35");if(i<7.5){e.copy(jb).lerp($b,X0(i,t,1.7,5)*.7).lerp(ty,es(.15,.7,ym(i,t)));const o=Be("#5b8f3a").lerp(Be("#3f7232"),.3);return sd(i,t)?e.lerp(Be("#a88f62"),.85):e.lerp(o,es(5.8,7.5,i))}e.set("#5b8f3a");const s=sl(i*.5,t,7);return e.lerp(Be("#86a04a"),es(.62,.85,s)*.5),e.lerp(Be("#4f8a38"),es(40,90,i)),e.lerp(Be("#3b7236"),es(110,200,i)*.8),sd(i,t)&&e.lerp(Be("#a88f62"),.85),e}function ny(i,t){const e=Math.round((i-t)/2)+1,n=ad.length,s=new Float32Array(e*n*3),o=new Float32Array(e*n*3),r=new Zt;for(let l=0;l<e;l++){const h=i-l/(e-1)*(i-t);for(let u=0;u<n;u++){const f=ad[u],d=(l*n+u)*3;s[d]=qt(h)+f,s[d+1]=Xn(f,h),s[d+2]=h,ey(f,h,r),o[d]=r.r,o[d+1]=r.g,o[d+2]=r.b}}const a=[];for(let l=0;l<e-1;l++)for(let h=0;h<n-1;h++){const u=l*n+h,f=u+1,d=u+n,m=d+1;a.push(u,f,d,f,m,d)}const c=new Te;return c.setAttribute("position",new nn(s,3)),c.setAttribute("color",new nn(o,3)),c.setIndex(a),c.computeVertexNormals(),pt(c,null,R.ground)}function iy(i,t){const e=[-V0,-3,-2.4,-1.2,0,1.2,2.4,3,V0],n=Math.round(i-t)+1,s=[],o=[];for(let l=0;l<n;l++){const h=i-l;for(const u of e)s.push(qt(h)+u,.02,h),o.push(u,-h)}const r=[],a=e.length;for(let l=0;l<n-1;l++)for(let h=0;h<a-1;h++){const u=l*a+h,f=u+1,d=u+a,m=d+1;r.push(u,f,d,f,m,d)}const c=new Te;return c.setAttribute("position",new ne(s,3)),c.setAttribute("uv",new ne(o,2)),c.setIndex(r),c}function cd(i,t,e,n,s,o){const r=Math.max(1,Math.round(Math.abs(e-n)/2.5)),a=new Zn(Math.abs(t-i),Math.abs(e-n),1,r);a.rotateX(-Math.PI/2),a.translate((i+t)/2,s,(e+n)/2);const c=a.attributes.position,l=a.attributes.uv;for(let h=0;h<c.count;h++)l.setXY(h,c.getX(h),c.getZ(h));return mo(a),a.deleteAttribute("normal"),a.setAttribute("aP",new nn(new Float32Array(c.count).fill(o),1)),a}const sy=Be("#66763a"),oy=Be("#4a7431");function _m(i){const t=i.attributes.normal,e=i.attributes.color;for(let n=0;n<t.count;n++){const s=t.getY(n)>.5?oy:sy;e.setXYZ(n,s.r,s.g,s.b)}return i}function Ah(i,t,e,n,s=.75){const o=Math.abs(t-e),r=_m(pt(new We(s,n+.9,o,1,1,Math.max(1,Math.round(o/2.5))),"#ffffff",R.ground));return r.translate(i,(n-.9)/2,(t+e)/2),mo(r)}function ld(i,t,e,n){const s=_m(pt(new We(Math.abs(t-e),n+.9,.6,3,1,1),"#ffffff",R.ground));return s.translate((t+e)/2,(n-.9)/2,i),mo(s)}function ry(i){const t=Qb(),e=Xe(1e3+i*7919),n=-i*xo,s=-(i+1)*xo,o=U=>U<=n&&U>s,r=new me;r.name=`chunk${i}`;const a=[],c=[],l=[],h=[],u=[],f=[],d=[];r.add(gs(ny(n,s),ae(It.ground,.45))),r.add(gs(iy(n,s),X3()));const m=je(),M=je(),g=Math.round(-n/rr),p=Math.round(-s/rr);for(let U=g;U<p;U++){const et=-U*rr,A=-(U+1)*rr;for(let w=0;w<Hc;w++){const H=Vc-w*ta,Y=H-ta,it=Gc(w,U),yt=.45+.55*((Math.sin(U*2.1+w*1.3)*.5+.5)*.7+.3*e());d.push(cd(H,Y,et,A,it,yt));const Mt=w===0?0:Math.max(Gc(w-1,U),it)+.24;f.push(Ah(H,et+.3,A-.3,Mt,w===0?.8:.7));const ct=Math.max(Gc(w,U-1),it)+.2;if(f.push(ld(et,H-.3,Y+.3,ct)),w===0)for(let ut=-5.7;ut>-10.8;ut-=.6)for(let At=et-.55;At>A+.5;At-=.45){if(e()<.12)continue;const Gt=(.55+yt*.4)*F(e,.85,1.15);Sn(m,qt(At)+ut+F(e,-.04,.04),it-.02,At+F(e,-.04,.04),F(e,-.5,.5)+(e()>.5?0:Math.PI/2),Gt,Gt*F(e,.9,1.2),Qi(Be("#ffffff"),e,.02,0,.06))}if(w<=1){const ut=(w===0?.8:.7)/2-.08;for(let At=et;At>A;At-=.45)for(const Gt of[-ut,ut])e()<.7&&Sn(M,qt(At)+H+Gt+F(e,-.06,.06),Mt,At,e()*6.28,F(e,.7,1.25),void 0,Qi(Be("#ffffff"),e,.02,.05,.08))}if(w<=1)for(let ut=H-.4;ut>Y+.4;ut-=.5)for(const At of[-.22,.22]){if(e()>.6)continue;const Gt=et+At;Sn(M,qt(Gt)+ut,ct,Gt,e()*6.28,F(e,.7,1.2),void 0,Qi(Be("#ffffff"),e,.02,.05,.08))}if(w===1&&sl(0,et,11)>.6)for(const ut of td(rr-2,.9,"#b4a068",U*13+w,!1))ut.rotateY(Math.PI/2),ut.translate(H,Mt,et-1),u.push(mo(ut))}}const x=Vc-Hc*ta,_=[];f.push(Ah(x,n,s,.95,1));{const U=Xe(Math.round(n)*7+3);let et=n;for(;et>s+1;){const A=Math.max(s,et-F(U,16,48));let w=x;for(;w>x-330;){const H=Math.max(x-330,w-F(U,16,58)),Y=.66+U()*.16;d.push(cd(w,H,et,A,Y,F(U,.35,1))),H>x-330&&f.push(Ah(H,et,A,.95,U()>.85?2.4:F(U,.6,1)));const it=(w+H)/2,yt=(et+A)/2;U()>.93&&_.push(mi(zb(Math.floor(U()*1e4)),it+F(U,-4,4),yt,U()*6.28,Y-.2)),U()>.94&&_.push(mi(Fb(Math.floor(U()*1e4)),H+2,A+2,Ie(yt)+F(U,-.3,.3),.9)),w=H}A>s&&f.push(ld(A,x,x-330,.95)),et=A}}for(const U of Qs){if(!o(U.z))continue;const et=Cb({w:U.w,d:U.d,floors:U.floors,shop:U.shop,seed:U.seed,ac:U.ac,balcony:U.balcony,kind:U.kind});c.push(mi(et,U.u+U.w/2,U.z,Ie(U.z)+(U.tilt??-.25),Xn(U.u+1,U.z)+.02)),a.push({x:qt(U.z)+U.u+U.w/2,z:U.z,r:Math.max(U.w,U.d)*.55})}const v=(U,et,A,w,H)=>{o(A)&&(l.push(mi(U,et,A,w)),a.push({x:qt(A)+et,z:A,r:H}))};if(v(Db(),2.55,dl+5.5,rc(dl+5.5),.45),v(ed(),2.5,-140,rc(-140),.3),v(ed(),-4.05,-205,rc(-205)+Math.PI,.3),o(-300)){const U=Or(8.2,!1);v(U.geo,2.6,-300,Ie(-300),.26)}if(o(-380)){const U=Or(8.2,!0);v(U.geo,-2.65,-380,Ie(-380),.26)}const y=[],S=(U,et,A,w,H=[])=>{if(!o(A))return;l.push(mi(U,et,A,w,Xn(et,A)));const Y=Math.cos(w),it=Math.sin(w);for(const[yt,Mt,ct]of H)a.push({x:qt(A)+et+yt*Y+Mt*it,z:A-yt*it+Mt*Y,r:ct})},E=rc;if(n>-140&&s<-96){const A=pb(36,Math.round(18));A.translate(3.55,0,-97),l.push(mo(A));for(const w of[-100.8,-110.4,-119.6])S(mb(),3.55,w,Ie(w))}S(lc("#3a7ac8"),4.35,-102.3,E(-102.3),[[0,.3,.3],[0,-.3,.3]]),S(lc("#d8d4c8"),4.45,-103.2,E(-103.2)+.15,[[0,.3,.3],[0,-.3,.3]]),S(vh("vendDrink"),4.6,-108.4,E(-108.4),[[0,0,.55]]),S(vh("vendIce"),4.6,-109.45,E(-109.45),[[0,0,.55]]),S(cb(),4.55,-117.2,E(-117.2),[[0,0,.6]]),S(G0(301,4),4.2,-121.8,E(-121.8)),S(lb(),4.95,-137.6,E(-137.6),[[-.8,-.1,.6],[.4,-.1,.6],[1.1,-.1,.5],[-1.8,1.05,.3]]),S(gb(),3.35,-186,Ie(-186)-.2,[[0,0,.2]]),S(qf(),3.3,-191,Ie(-191)+.5,[[0,0,.2]]);for(let U=0;U<3;U++)S(fb(400+U),4.25,-193.6-U*.62,E(-194),[[0,0,.3]]);for(const U of[-197.3,-202.7])S(db(),4.9,U,E(U),[[0,0,.32]]);{const U=ub(),et=[[-1.3,0,.27],[1.3,0,.27]];for(let A=1.2;A<U.depth;A+=.8)for(const w of[-.55,.55])et.push([w,-A,.55]);if(S(U.geo,5.6,-200,E(-200),et),o(-200)){const A=Xe(777);for(const[w,H,Y]of[[9.5,-195.5,"cedar"],[10.5,-204.8,"cedar"],[13.8,-196.8,"round"],[14.5,-203.5,"tall"],[16.5,-200.5,"cedar"],[12,-208,"round"]])y.push([Y,w,H,F(A,.9,1.2)])}}S(hb(501),4.8,-235.5,E(-235.5),[[-.45,0,.45],[.45,0,.45]]),S(vh("vendDrink"),4.6,-231.4,E(-231.4),[[0,0,.55]]),S(vb(),5.35,-250.6,Ie(-250.6),[[0,1.1,.75],[0,0,.75],[0,-1.1,.75]]),S(Kf(503),11.5,-222.3,Ie(-222.3)-.3,[[-1.3,0,.2],[1.3,0,.2]]),S(lc("#c84a3a"),7.2,-240.4,Ie(-240.4)+1.2,[[0,.3,.3],[0,-.3,.3]]),S(G0(505,5),5.4,-242.2,E(-242.2)),S(qf(),3.3,-246.6,Ie(-246.6)+.5,[[0,0,.2]]),S(Kf(507),13.5,-62.6,Ie(-62.6)-.4,[[-1.3,0,.2],[1.3,0,.2]]),S(lc("#e8e0cc"),5.25,-50.9,E(-50.9)+.35,[[0,.3,.3],[0,-.3,.3]]);const b=an/wh;for(let U=0;U<b;U++){const et=-12-U*wh;if(!o(et))continue;const w=Or(8.6,U%4===2),H=Ie(et),Y=(Mt,ct,ut,At)=>Mt.clone().applyAxisAngle(new L(0,1,0),At).add(new L(qt(ct)+ut,0,ct));l.push(mi(w.geo,Ko,et,H)),l.push(mi(qb(),Ko,et,H)),a.push({x:qt(et)+Ko,z:et,r:.3});const it=et-wh,yt=Ie(it);for(let Mt=0;Mt<5;Mt++){const ct=Y(w.tips[Mt],et,Ko,H),ut=Y(w.tips[Mt],it,Ko,yt);h.push(...cc(ct,ut,Mt<3?.55:.75,Mt<3?.022:.03,"#2a2622",14))}if(U%3===1){const Mt=et-13,ct=Or(7.6,!1),ut=Ie(Mt);l.push(mi(ct.geo,-4.35,Mt,ut)),a.push({x:qt(Mt)-4.35,z:Mt,r:.3});for(const Gt of[3,4]){const Nt=Y(w.tips[Gt],et,Ko,H),Dt=Y(ct.tips[Gt-3===0?0:2],Mt,-4.35,ut);h.push(...cc(Nt,Dt,.7,.024,"#2a2622",14))}const At=new L(qt(Mt-30)-60,6.5,Mt-30);h.push(...cc(Y(ct.tips[1],Mt,-4.35,ut),At,1.4,.024,"#2a2622",14))}}for(const U of Kb)o(U.z)&&(l.push(mi(Lb(U.kind),3.3,U.z,Ie(U.z))),a.push({x:qt(U.z)+3.3,z:U.z,r:.15}));for(const[U,et]of vm){const A=Math.min(n,U),w=Math.max(s,et);if(!(A<=w))for(const H of td(A-w,1.05,"#8a7254",Math.round(A),!0))H.rotateY(Math.PI/2),H.translate(-4.3,0,A),u.push(mo(H))}for(const[U,et]of xm){const A=Math.min(n,U),w=Math.max(s,et);if(A<=w)continue;const H=A-w,Y=Math.round(H/2);for(let yt=0;yt<=Y;yt++){const Mt=A-yt/Y*H;l.push(k(pt(new Le(.06,.06,.85,8),"#a2a098",R.metal),qt(Mt)+3.25,.42,Mt))}const it=pt(new We(.06,.32,H,1,2,Math.max(1,Math.round(H/2))),"#a8a69e",R.metal);it.translate(3.18,.66,A-H/2),l.push(mo(it))}const T={},C={},P=(U,et,A,w,H=!1,Y=e)=>{const it=H?t.far[U]:t.trees[U],yt=Math.floor(Y()*it.length),Mt=`${U}${yt}`,ct=H?C:T;ct[Mt]??=je(),Sn(ct[Mt],qt(A)+et,Xn(et,A)-.1,A,Y()*6.28,w,w*F(Y,.9,1.1),Qi(Be("#ffffff"),Y,.015,.05,.05)),Math.abs(et)<46&&a.push({x:qt(A)+et,z:A,r:.5*w})};for(const[U,et,A,w]of y)P(U,et,A,w);for(const U of Qs)o(U.z)&&(P(pi(e,["round","round","tall"]),U.u+U.w+F(e,3,7),U.z+F(e,-4,2),F(e,1.35,1.7)),P("round",U.u+U.w+F(e,9,14),U.z+F(e,-6,6),F(e,1.3,1.8)),e()>.3&&P("bush",U.u-.2,U.z+U.d/2+2.6,F(e,.7,1)));for(const U of[-.5,-26,-118,-170,-262,-330,-445,-520,-600]){if(!o(U))continue;const et=U===-.5?"round":pi(e,["round","tall"]),A=F(e,1,1.25);P(et,U===-.5?-6.6:-5.3,U,U===-.5?1:A)}const z=Xe(9001);for(const[U,et]of[[-43,1.2],[-48.5,1.1]])o(U)&&P("tall",-5.6,U,et,!1,z);for(let U=n-F(e,2,10);U>s;U-=F(e,9,22)){if(!fc(U)&&!id(U)){const A=F(e,7,12);!ms(A,U)&&e()>.4&&P(e()>.35?"round":"tall",A,U,F(e,.7,1.05)),e()>.5&&P("bush",F(e,4.8,6.2),U+F(e,-3,3),F(e,.6,1))}const et=F(e,id(U)?26:16,44);ms(et,U)||P(pi(e,["round","tall","round","bush"]),et,U+F(e,-5,5),F(e,.9,1.5))}for(let U=0;U<70;U++){const et=F(e,s,n),A=F(e,46,250);P(e()>.45?"cedar":"round",A,et,F(e,1.1,1.9),A>70)}for(let U=0;U<4;U++){const et=F(e,s,n),A=Vc-Math.floor(F(e,2,Hc))*ta;P(pi(e,["round","tall","bush"]),A,et,F(e,.8,1.3))}const N=je(),I=(U,et,A)=>{const w=Ie(et)+F(e,-.5,.5);for(let Y=0;Y<A;Y++){const it=U+F(e,-16,16),yt=et+F(e,-14,14);_.push(mi(Ib(Math.floor(e()*1e5)),it,yt,w+(e()>.5?Math.PI/2:0)+F(e,-.15,.15),.75))}for(let Y=0;Y<10;Y++)P(pi(e,["round","round","tall"]),U+F(e,-22,22),et+F(e,-18,18),F(e,.9,1.6),!0);const H=e()>.5?1:-1;for(let Y=0;Y<9;Y++)P("cedar",U+H*22+F(e,-1.5,1.5),et-20+Y*5+F(e,-1,1),F(e,1,1.4),!0);for(let Y=0;Y<2;Y++){const it=et+F(e,-16,16);Sn(N,qt(it)+U-H*F(e,16,26),.6,it,e()*6.28,F(e,.9,1.3),void 0,Qi(Be("#ffffff"),e,.02,.05,.06))}};I(F(e,x-70,x-150),F(e,s+30,n-30),4+Math.floor(e()*3)),e()>.4&&I(F(e,x-170,x-280),F(e,s+30,n-30),3+Math.floor(e()*3));for(let U=0;U<2;U++){const et=F(e,x-40,x-300),A=F(e,s,n),w=F(e,40,90);for(let H=A;H>A-w&&H>s;H-=F(e,4,7))P(e()>.3?"round":"tall",et+F(e,-1.5,1.5),H,F(e,.7,1.1),!0)}if(o(-260)){_.push(mi(Nb(),x-200,-260,Ie(-260)+Math.PI/2+.3,.75)),_.push(mi(Ub(),x-150,-300,0,.75));for(let U=0;U<8;U++)P("round",x-200+F(e,-30,30),-260+F(e,-35,35),F(e,1,1.6),!0)}if(o(-150))for(let U=0;U<7;U++){const et=x-10-U*42,A=-150-U*9,w=Or(8.5,!1);if(_.push(mi(w.geo,et,A,Ie(A)+.2,.7)),U>0){const H=et+42,Y=A+9,it=new L(qt(Y)+H,8.5,Y),yt=new L(qt(A)+et,8.5,A);for(const Mt of[-.7,.7])h.push(...cc(it.clone().setX(it.x+Mt*.2),yt.clone().setX(yt.x+Mt*.2),1.2,.03,"#2a2622",10))}}const O=[je(),je(),je()],B=je(),V=je(),rt=Be("#ffffff"),Q=(U,et,A)=>{ms(U,et,.3)||Sn(O[Math.floor(e()*3)],qt(et)+U,Xn(U,et)-.03,et,e()*6.28,A,A*F(e,.8,1.25),Qi(rt,e,.02,.08,.07))},j=xo,lt=[je(),je(),je()];for(let U=0;U<j*3.45*5;U++){const et=F(e,s,n),A=F(e,2.75,6.2);if(fc(et)&&(A>4.2||Th(et))||ms(A,et,.3))continue;const w=ym(A,et),H=es(2.75,3.25,A);if(e()>w*(.2+.8*H))continue;const Y=(.4+.9*Math.min(1,Math.pow(e(),.85)*(.5+.65*w)))*(.55+.45*H),it=F(e,.8,1.2);Sn(lt[Math.floor(e()*3)],qt(et)+A,Xn(A,et)-.03,et,e()*6.28,it,Y,Qi(rt,e,.015,.06,.06))}for(let U=0;U<j*1.7*6;U++){const et=F(e,s,n),A=-2.8-e()*1.75;Q(A,et,F(e,.3,.5)*es(-2.7,-3.4,A)+.12)}for(let U=0;U<j*24*.42;U++){const et=F(e,s,n),A=F(e,5.8,30);fc(et)&&A<20||Q(A,et,F(e,.7,1.3))}const Et=je();for(let U=n;U>s;U-=F(e,.6,2.2)){const A=(e()>.5?1:-1)*F(e,2.15,2.5);Sn(Et,qt(U)+A,0,U,e()*6.28,F(e,.35,.7),void 0,Qi(rt,e,.02,.05,.06))}const W=["#f7f3ea","#f7f3ea","#f3d23c","#f3d23c","#ec8fb6","#b09ae0","#f39a3c"].map(Be),at=(U,et)=>{if(ms(U,et,.2))return;const A=F(e,.6,1.3);Sn(B,qt(et)+U,Xn(U,et)+.62*A-.03,et,e()*6.28,A,void 0,pi(e,W))},xt=[je(),je()],Tt=[je(),je()],G=[je(),je(),je(),je()],J=[["#b7a4ec","#c9b8f4","#a893e4"],["#f6f3ea","#fbf6e6"],["#e8503e","#f07a4a","#e0443a"],["#f2c93a","#f6d860"]].map(U=>U.map(Be)),tt=(U,et)=>{if(ms(U,et,.3)||fc(et)&&U>3.4&&U<7&&Th(et))return;const A=Xn(U,et)-.02,w=qt(et)+U,H=e();if(H<.3)Sn(xt[Math.floor(e()*2)],w,A,et,e()*6.28,F(e,.7,1.2),void 0,Qi(rt,e,.02,.06,.06));else if(H<.55)Sn(Tt[Math.floor(e()*2)],w,A,et,e()*6.28,F(e,.7,1.1),void 0,Qi(rt,e,.02,.06,.06));else{const Y=Math.floor(e()*4);Sn(G[Y],w,A,et,e()*6.28,F(e,.75,1.25),void 0,pi(e,J[Y]))}};for(let U=0;U<190;U++)tt(F(e,2.95,6.4),F(e,s,n));for(let U=0;U<70;U++)tt(F(e,-4.5,-2.95),F(e,s,n));for(let U=0;U<40;U++)tt(F(e,6.4,22),F(e,s,n));for(let U=0;U<260;U++)at(F(e,2.9,5.8),F(e,s,n));for(let U=0;U<130;U++)at(F(e,-4.5,-2.9),F(e,s,n));for(let U=0;U<120;U++)at(F(e,6,26),F(e,s,n));const Rt=je(),wt=[je(),je()],Pt=["#a898e2","#a898e2","#b9a8ee","#e06a6a","#f09ab8"].map(Be),se=[Be("#f2d04a"),Be("#f2d04a"),Be("#f6dc5a"),Be("#fff4c0"),Be("#fff4c0"),Be("#f7f7ef"),Be("#f39a3c")],ft=[];for(let U=0;U<9;U++){const et=e()<.35;ft.push({u:et?F(e,-4.3,-3.2):F(e,3.4,6.5),z:F(e,s+4,n-4)})}for(const U of ft){if(ms(U.u,U.z,.5)||Th(U.z))continue;const et=pi(e,Pt);for(let A=0;A<16;A++){const w=U.u+F(e,-1.1,1.1)*(U.u<0?.6:1),H=U.z+F(e,-2.2,2.2);Sn(Rt,qt(H)+w,Xn(w,H)-.05,H,e()*6.28,F(e,.8,1.35),void 0,e()>.25?et:pi(e,Pt))}for(let A=0;A<12;A++){const w=U.z+F(e,-2.5,2.5);Sn(V,qt(w)+U.u+F(e,-1.4,1.4),F(e,.5,1.5),w,e()*6.28,F(e,.3,.5),void 0,pi(e,se))}for(let A=0;A<10;A++){const w=Math.floor(e()*4),H=U.z+F(e,-2.4,2.4),Y=U.u+F(e,-1.2,1.2)*(U.u<0?.6:1);ms(Y,H,.3)||Sn(G[w],qt(H)+Y,Xn(Y,H)-.02,H,e()*6.28,F(e,.8,1.3),void 0,pi(e,J[w]))}if(e()>.35){const A=U.u+(U.u>0?F(e,.8,2):-.6);Sn(wt[Math.floor(e()*2)],qt(U.z)+A,Xn(A,U.z)-.1,U.z+F(e,-1,1),e()*6.28,F(e,.45,.9))}}for(let U=0;U<46;U++){const et=e()>.35?F(e,3,12):F(e,-4.6,-2.9),A=F(e,s,n);Sn(V,qt(A)+et,F(e,.4,1.4),A,e()*6.28,F(e,.28,.45),void 0,pi(e,se))}const dt=je(),mt=["#6f8ee6","#8f84e0","#a79ae8","#7aa6e8"].map(Be);for(const U of Qs)if(o(U.z))for(let et=0;et<4;et++){const A=U.u-F(e,.2,1),w=U.z+U.d/2+F(e,.6,3.6);Sn(dt,qt(w)+A,Xn(A,w)-.05,w,e()*6.28,F(e,.8,1.1),void 0,pi(e,mt)),P("bush",A+F(e,-.3,.3),w+F(e,-.4,.4),F(e,.45,.6))}for(let U=0;U<6;U++){const et=F(e,6,30),A=F(e,s,n);if(ms(et,A,1))continue;const w=F(e,.5,1.2);Sn(wt[Math.floor(e()*2)],qt(A)+et,Xn(et,A)-.25*w,A,e()*6.28,w)}const gt=Aa,_t=Ar,Lt=(U,...et)=>{U&&(Cl(U,...et),r.add(U))};c.length&&Lt(gs(ue(c),ae(It.house,1)),gt,_t),_.length&&Lt(gs(ue(_),ae(It.house,1))),Lt(Gn(t.bamboo,ae(It.tree,-1,fn),N)),l.length&&Lt(gs(ue(l),ae(It.pole,1)),gt,_t),h.length&&Lt(gs(ue(h),ae(It.wire,.8)),gt,_t),u.length&&Lt(gs(ue(u),ae(It.fence,1,fn)),gt,_t),f.length&&Lt(gs(ue(f),ae(It.berm,.6)),_t),d.length&&Lt(gs(ue(d),W3()));const Vt=fn,Wt=(U,et,...A)=>{U&&(U.userData.cull=et),Lt(U,...A)};Wt(Gn(t.rice,ae(It.rice,-1,Vt),m),170),Wt(Gn(t.fringe,ae(It.grass,-1,Vt),M),170),Wt(Gn(t.short,ae(It.grass,-1,Vt),Et),130);for(let U=0;U<3;U++)Wt(Gn(t.grass[U],ae(It.grass,-1,Vt),O[U]),170);for(let U=0;U<3;U++)Wt(Gn(t.verge[U],ae(It.grass,-1,Vt),lt[U]),170);Wt(Gn(t.flower,ae(It.flower,-1,Vt),B),120),Wt(Gn(t.fly,ae(It.butterfly,-1,Vt),V),120),Wt(Gn(t.spike,ae(It.flower,-1,Vt),Rt),120);const le=ae(It.tree,-1,Vt);for(let U=0;U<2;U++)Wt(Gn(t.lance[U],le,xt[U]),150,gt);for(let U=0;U<2;U++)Wt(Gn(t.broad[U],le,Tt[U]),150,gt);for(let U=0;U<4;U++)Wt(Gn(t.florets[U],ae(It.flower,-1,Vt),G[U]),120);Wt(Gn(t.hydrangea,ae(It.flower,-1,Vt),dt),150);for(let U=0;U<2;U++)Lt(Gn(t.rocks[U],ae(It.fence,1),wt[U]),gt);const X=ae(It.tree,.8,Vt);for(const[U,et]of Object.entries(T)){const A=U.slice(0,-1),w=Number(U.slice(-1)),H=Gn(t.trees[A][w],X,et);H&&(H.userData.near=H.geometry,H.userData.far=t.far[A][w%t.far[A].length]),Lt(H,gt,_t)}for(const[U,et]of Object.entries(C)){const A=U.slice(0,-1),w=Number(U.slice(-1));Lt(Gn(t.far[A][w],X,et),_t)}return{k:i,group:r,colliders:a}}class Wc{chunks=[];root=new me;static CHUNKS=Vf;constructor(t=!0){if(t)for(let e=0;e<Vf;e++)this.addChunk(e)}addChunk(t){const e=ry(t);this.chunks.push(e),this.root.add(e.group)}update(t,e=110){const n=t+e;for(const s of this.chunks){const o=-(s.k+.5)*xo,r=Math.ceil((o-n)/an);s.group.position.z=-r*an;const a=-s.k*xo-r*an,c=a-xo,l=t<c?c-t:t>a?t-a:0;if(l!==s.lodD){s.lodD=l;for(const h of s.group.children){const u=h.userData;u.cull!==void 0?h.visible=l<u.cull:u.far&&(h.geometry=l>Sh?u.far:u.near)}}}}specialize(){return cm(this.root,t=>t.userData.far?[t.userData.far]:[])}setTreeFar(t){Sh=t;for(const e of this.chunks)e.lodD=void 0}reflectLod(t){for(const e of this.chunks)for(const n of e.group.children){const s=n.userData;s.far&&(n.geometry=t||(e.lodD??0)>Sh?s.far:s.near)}}hit(t,e,n){return this.contact(t,e,n).pen}contact(t,e,n){const s={pen:0,nx:0,nz:0};for(const o of this.chunks){const r=o.group.position.z;for(const a of o.colliders){const c=t-a.x,l=e-(a.z+r),h=n+a.r,u=c*c+l*l;if(u<h*h){const f=Math.sqrt(u);h-f>s.pen&&(s.pen=h-f,s.nx=f>1e-5?c/f:1,s.nz=f>1e-5?l/f:0)}}}return s}closeness(t,e){let n=1/0,s=1/0;for(const o of this.chunks){const r=o.group.position.z;for(const a of o.colliders){const c=t-a.x,l=e-(a.z+r),h=Math.sqrt(c*c+l*l)-a.r;a.r>1.2?s=Math.min(s,h):a.r>=.35&&(n=Math.min(n,h))}}return{trees:Math.max(0,Math.min(1,1-(n-2)/16)),houses:Math.max(0,Math.min(1,1-(s-3)/30))}}obstacles(){const t=[];for(const e of this.chunks)for(const n of e.colliders)Math.abs(n.x-qt(n.z))<2.8&&t.push({x:n.x,z:n.z+e.group.position.z,r:n.r});return t}}const ay={ROW_P:ta,COL_P:rr,NROWS:Hc,BERM0:Vc,HOUSES:Qs,FENCES_LEFT:vm,GUARDRAIL_RIGHT:xm,paddyLevel:Gc};class cy{group=new me;constructor(){const t=new Ht(new ni(2600,48,24),V3());t.frustumCulled=!1,t.renderOrder=-10,this.group.add(t);const e=G3(),n=Xe(77),s=[[.28,2300,560,2.3],[-.42,1450,290,1.1],[.75,1350,280,1.2],[-1.15,1300,220,.9],[1.25,1400,260,1.1],[-.12,2e3,170,.6],[1.9,1500,180,.9],[-1.9,1500,170,.85],[2.7,1400,200,1],[-2.6,1500,190,.9],[3.14,1600,170,.8]];for(const[h,u,f,d]of s){const m=ly(f,d,Math.floor(n()*1e6)),M=new Ht(m,e);M.position.set(Math.sin(h)*u,F(n,110,150),-Math.cos(h)*u),M.rotation.y=n()*6.28,M.frustumCulled=!1,this.group.add(M)}[[430,46,1,"#24503a",R.foliage],[640,88,4,"#3a6656",R.foliage],[950,150,2,"#6c90a8",R.distant],[1350,235,3,"#90aec2",R.distant],[1900,390,6,"#b3c8d6",R.distant]].forEach(([h,u,f,d,m],M)=>{const g=hy(h,u,f*13+5,d,m,M<2,M===4),p=new Ht(g,ae(It.hills,M<2?.5:0,fn));p.frustumCulled=!1,this.group.add(p)});const r=new Ht(pt(new Li(2400,48).rotateX(-Math.PI/2),"#3f7a36",R.ground),ae(It.ground,0));r.position.y=-.7,r.frustumCulled=!1,this.group.add(r),Cl(this.group,Ar);const a=160,c=new el(Wb(),ae(It.sky,-1,fn),a),l=new ge;for(let h=0;h<a;h++){const u=F(n,.6,1.4);l.makeScale(u,u,u).setPosition(F(n,-18,18),F(n,.3,5),F(n,-18,18)),c.setMatrixAt(h,l)}c.frustumCulled=!1,this.motes=c}motes;follow(t){this.group.position.set(t.x,0,t.z)}}function ly(i,t,e){const n=Xe(e),s=[],o=24+Math.round(t*6),r=i*(.5+t*.55),a=[],c=(M,g,p,x)=>{const _=new Float32Array(M.attributes.position.count*3);for(let v=0;v<_.length;v+=3)_[v]=g,_[v+1]=p,_[v+2]=x;M.setAttribute("aLobe",new nn(_,3))};for(let M=0;M<o;M++){const g=M/o,p=n()*Math.PI*2,x=i*(1-g*.72)*F(n,.3,.95)*(.7+.3*Math.min(1,g*4)),_=g*r*F(n,.72,1),v=i*F(n,.22,.36)*(1-g*.35),y=Math.cos(p)*x,S=Math.sin(p)*x*.55,E=Xi(v,2,.12,e+M*3.7),b=_+v*.5;E.translate(y,b,S),c(E,y,b,S),s.push(E),a.push({x:y,y:b,z:S,rad:v})}for(let M=0;M<34;M++){const g=a[Math.floor(n()*a.length)],p=F(n,.15,1),x=n()*Math.PI*2,_=Math.sqrt(1-p*p),v=g.rad*F(n,.22,.38),y=Xi(v,1,.15,e+100+M),S=g.x+Math.cos(x)*_*g.rad*.92,E=g.y+p*g.rad*.92,b=g.z+Math.sin(x)*_*g.rad*.92;y.translate(S,E,b),c(y,S,E,b),s.push(y)}for(let M=0;M<22;M++){let g=a[Math.floor(n()*a.length)];for(let T=0;T<2;T++){const C=a[Math.floor(n()*a.length)];Math.hypot(C.x,C.z)>Math.hypot(g.x,g.z)&&(g=C)}const p=Math.atan2(g.z,g.x)+F(n,-.9,.9),x=F(n,-.25,.4),_=Math.sqrt(1-x*x),v=g.rad*F(n,.2,.34),y=Xi(v,1,.15,e+300+M),S=g.x+Math.cos(p)*_*g.rad*.9,E=g.y+x*g.rad*.9,b=g.z+Math.sin(p)*_*g.rad*.9;y.translate(S,E,b),c(y,S,E,b),s.push(y)}const l=xu(s,!1),h=l.attributes.position;let u=1/0,f=-1/0;const d=i*.14;for(let M=0;M<h.count;M++){let g=h.getY(M);if(g<d+i*.04){const p=d+i*.04-g;g=d+i*.04-i*.04*(1-Math.exp(-p/(i*.04)))}h.setY(M,g),u=Math.min(u,g),f=Math.max(f,g)}l.computeVertexNormals(),qs(l,new L(0,r*.35,0),.3,.8);const m=new Float32Array(h.count);for(let M=0;M<h.count;M++)m[M]=(h.getY(M)-u)/(f-u);return l.setAttribute("aH",new nn(m,1)),l}function hy(i,t,e,n,s,o,r){const a=o?360:200,c=o?10:5,l=[],h=[],u=e,f=N=>{if(r){const O=Math.pow(Math.abs(Math.sin(N*2.5+u)),2.2)*.55+Math.pow(Math.abs(Math.sin(N*5+u*1.3)),3)*.3+Math.sin(N*17+u)*.03;return t*Math.max(.1,.12+O)}const I=Math.sin(N*3+u)*.35+Math.sin(N*7+u*1.7)*.25+Math.sin(N*13+u*.3)*.15+Math.sin(N*29+u)*.06;return t*Math.max(.12,.5+I)},d=(N,I)=>Math.sin(N*61+u+I*2)*.5+Math.sin(N*23+u*2.3-I)*.5;for(let N=0;N<=a;N++){const I=N/a*Math.PI*2,O=f(I);for(let B=0;B<=c;B++){const V=B/c,rt=-6+(O+6)*Math.sin(V*Math.PI/2),Q=i+(1-V)*i*.08+(o?d(I,V)*i*.012*Math.sin(V*Math.PI):0);l.push(Math.sin(I)*Q,rt,-Math.cos(I)*Q)}}for(let N=0;N<a;N++)for(let I=0;I<c;I++){const O=N*(c+1)+I,B=O+1,V=O+c+1,rt=V+1;h.push(O,B,V,B,rt,V)}const m=new Te;m.setAttribute("position",new ne(l,3)),m.setIndex(h),m.computeVertexNormals();const M=pt(m.toNonIndexed(),n,s);if(M.computeVertexNormals(),!o)return M;const g=new Zt(n),p=g.clone().lerp(new Zt("#6f9a48"),.45),x=g.clone().multiplyScalar(.72),_=M.attributes.color,v=M.attributes.position,y=new Zt,S=Xe(e),E=[S()*6.28,S()*6.28];for(let N=0;N<v.count;N++){const I=v.getX(N),O=v.getY(N),B=v.getZ(N),V=Math.atan2(I,-B),rt=Math.sin(V*37+u)*Math.sin(V*11-u+O*.05)*.5+.5;y.copy(g).lerp(rt>.6?p:x,Math.abs(rt-.5)*1.4);for(const Q of E)Math.abs(Math.atan2(Math.sin(V-Q),Math.cos(V-Q)))<.05&&O>2&&O<t*.45&&Math.floor(O/3.2)%2===0&&y.lerp(new Zt("#8fb060"),.55);_.setXYZ(N,y.r,y.g,y.b)}_.needsUpdate=!0;const b=[M],T=5.5*(i/430),C=Math.PI*2*i,P=Math.floor(C/T);for(let N=0;N<P;N++){const I=N/P*Math.PI*2+S()*.004,O=f(I);for(const B of[0,1]){if(B===1&&S()>.55)continue;const V=(B===0?F(S,5,10):F(S,4,7))*(i/430),rt=B===0?O-V*.25:O*F(S,.45,.8),Q=i-V*.2+(B===0?0:-i*.004),j=Xi(V,1,.2,N*7+B);j.scale(1,F(S,.7,1),1),j.translate(Math.sin(I)*Q,rt,-Math.cos(I)*Q);const lt=B===0?F(S,.8,1.05):F(S,.7,.95);b.push(pt(j.index?j.toNonIndexed():j,g.clone().multiplyScalar(lt),s))}}if(i<500)for(const N of E)for(let I=0;I<3;I++){const O=N+F(S,-.03,.03),B=F(S,t*.12,t*.3),V=i*.985,rt=pt(new We(9,5,7).toNonIndexed(),"#e6ddc8",R.distant),Q=pt(new Ao(7.5,4,4,1).toNonIndexed(),"#2a3134",R.distant);Q.rotateY(Math.PI/4),Q.scale(1.25,1,1),Q.translate(0,4.5,0);for(const j of[rt,Q])j.rotateY(-O),j.translate(Math.sin(O)*V,B,-Math.cos(O)*V),b.push(j)}return xu(b.map(N=>(N.deleteAttribute("uv"),N)),!1)}const Hr=40,hd=3.95,uy=8.6-.28,fy=.55,dc=[-.7,0,.7];function dy(){const i=new ni(.05,8,6);i.scale(1,.85,2.6);const t=new ni(.036,8,6);t.translate(0,.02,.12);const e=new Ao(.012,.04,4);e.rotateX(Math.PI/2),e.translate(0,.015,.165);const n=new Te;return n.setAttribute("position",new ne([-.05,0,-.2,.05,0,-.2,0,.01,-.1,-.05,0,-.2,0,.01,-.1,.05,0,-.2],3)),n.setAttribute("uv",new ne(new Array(12).fill(0),2)),n.computeVertexNormals(),ue([pt(i,"#ffffff",R.plain),pt(t,"#ffffff",R.plain),pt(e,"#6a5a3a",R.plain),pt(n,"#ffffff",R.plain)])}function py(){const i=new Wi;i.moveTo(0,.05),i.lineTo(.14,.035),i.lineTo(.3,-.05),i.lineTo(.26,-.085),i.lineTo(.12,-.07),i.lineTo(0,-.06),i.closePath();const t=new Tl(i);return t.rotateX(Math.PI/2),pt(t,"#ffffff",R.plain)}class my{group=new me;birds=[];flocks=[];activity=1;body;wings;r=Xe(4242);kiteC=new L;perchSpans=[];m4=new ge;w4=new ge;q=new qe;e=new Yi;s=new L;tmp=new L;constructor(){const t=this.r,e=(r,a,c,l,h)=>{for(let u=0;u<a;u++)this.birds.push({kind:r,pos:new L,vel:new L(0,0,-1),scale:F(t,l[0],l[1]),ph:t()*20,g:c,off:new L,mode:2,timer:0,face:t()>.5?1:-1,_c:h})};this.flocks.push({c:new L,dir:new L,speed:11,alt:40,kind:"flock"}),this.flocks.push({c:new L,dir:new L,speed:12,alt:28,kind:"flock"}),this.flocks.push({c:new L,dir:new L,speed:7.5,alt:34,kind:"egret"}),this.flocks.push({c:new L,dir:new L,speed:10,alt:55,kind:"flock"}),e("flock",11,0,[1.7,2.3],"#2b2d36"),e("flock",8,1,[1.5,2],"#33313a"),e("egret",7,2,[3.2,3.8],"#f4f2ea"),e("flock",14,3,[1.8,2.4],"#2b2d36"),e("swallow",2,0,[1.05,1.15],"#1c2438"),e("kite",1,0,[4.2,4.2],"#5a463a"),e("perch",12,0,[.95,1.1],"#5a4a3e");const n=this.birds.length,s=ae(It.wire,.8,fn);this.body=new el(dy(),s,n),this.wings=new el(py(),s,n*2);const o=new Zt;this.birds.forEach((r,a)=>{o.set(r._c),this.body.setColorAt(a,o),this.wings.setColorAt(a*2,o),this.wings.setColorAt(a*2+1,o)});for(const r of[this.body,this.wings])r.frustumCulled=!1,r.instanceMatrix.setUsage(Ep),r.layers.enable(Ar),this.group.add(r);this.flocks.forEach((r,a)=>(r.c.set(1e6,0,0),r.alt=[40,26,32,58][a]));for(const r of this.birds)if(r.kind==="egret"){const a=Math.ceil(r.ph%7);r.off.set((a%2?1:-1)*Math.ceil(a/2)*2.4,F(t,-.3,.3),Math.ceil(a/2)*2.1)}else r.kind==="flock"&&r.off.set(F(t,-9,9),F(t,-2.5,2.5),F(t,-7,7))}info(){return{flocks:this.flocks.map(t=>[t.c.x,t.c.y,t.c.z]),kite:[this.kiteC.x,78,this.kiteC.z],perched:this.birds.filter(t=>t.kind==="perch"&&t.mode===0).map(t=>[t.pos.x,t.pos.y,t.pos.z]),flying:this.birds.filter(t=>t.kind==="perch"&&t.mode===1).length}}shift(t){for(const e of this.birds)e.pos.z+=t;for(const e of this.flocks)e.c.z+=t;this.kiteC.z+=t;for(const e of this.perchSpans)e.z+=t;for(const e of this.birds)e.kind==="perch"&&(e.off.x+=t)}update(t,e,n,s){const o=this.r,r=n.position,a=this.tmp.set(0,0,-1).applyQuaternion(n.quaternion);a.y=0,a.lengthSq()<1e-4&&a.set(0,0,-1),a.normalize();const c=a.x,l=a.z,h=new L(-l,0,c),u=Math.round(this.activity*this.flocks.length);for(const[m,M]of this.flocks.entries()){if(m>=u){M.c.set(1e6,0,0);continue}if(M.c.distanceTo(r)>280){const g=o()>.5?1:-1,p=F(o,70,170);M.c.set(r.x+c*p+h.x*g*150,M.alt+F(o,-6,6),r.z+l*p+h.z*g*150),M.dir.set(-h.x*g+c*F(o,-.3,.5),0,-h.z*g+l*F(o,-.3,.5)).normalize()}M.c.addScaledVector(M.dir,M.speed*t)}const f=new L(r.x+c*150+h.x*-45,0,r.z+l*150+h.z*-45);this.kiteC.distanceTo(f)>200&&this.kiteC.copy(f),this.kiteC.lerp(f,1-Math.exp(-t*.08)),this.updatePerches(s);let d=0;for(const m of this.birds){let M=0,g=1,p=1,x=0;const _=this.s.copy(m.pos);if(m.kind==="flock"||m.kind==="egret"){const v=this.flocks[m.g],y=e*.3+m.ph,S=m.off.x+Math.sin(y)*1.2,E=m.off.y+Math.sin(y*1.7)*.6,b=m.off.z+Math.cos(y*.8)*1.2,T=v.dir.x,C=v.dir.z;m.pos.set(v.c.x-C*S-T*b,v.c.y+E,v.c.z+T*S-C*b),m.kind==="egret"?M=Math.sin(e*2.6*Math.PI*2*.45+m.ph)*.75:M=(e*.9+m.ph)%1.6<1?Math.sin(e*58+m.ph*5)*.9:.12}else if(m.kind==="swallow"){const v=m.ph,y=e*.55+v,S=s.x-12+Math.sin(y*.4)*3,E=s.z-10;m.pos.set(S+Math.sin(y)*9+Math.sin(y*2.3)*2.5,1.3+Math.sin(y*1.9+v)*.9+Math.sin(y*.7)*.5,E+Math.cos(y*.83)*16);const b=Math.sin(e*1.4+v*3)>.35;M=b?Math.sin(e*60+v)*.85:-.15,p=b?1:1.2}else if(m.kind==="kite"){const v=e*.17;m.pos.set(this.kiteC.x+Math.cos(v)*42,78+Math.sin(v*.5)*4,this.kiteC.z+Math.sin(v)*42),this.activity<.5&&(m.pos.x+=1e6),M=.1+Math.sin(e*.9)*.05,x=-.38}else this.perchStep(m,t,e,s),m.mode===0?(M=-1.25,g=.55):m.mode===1?M=Math.sin(e*70+m.ph*7)*1:g=0;(m.kind!=="perch"||m.mode===1)&&t>0&&m.vel.subVectors(m.pos,_).divideScalar(Math.max(t,.001)),this.write(d++,m,M,g,p,x)}this.body.instanceMatrix.needsUpdate=!0,this.wings.instanceMatrix.needsUpdate=!0}write(t,e,n,s,o,r){const a=e.scale*(s>0?1:0);let c,l=0;if(e.kind==="perch"&&e.mode===0)c=Ie(e.pos.z)+(e.face>0?Math.PI/2:-Math.PI/2)+Math.sin(e.ph)*.4;else{const u=e.vel;c=Math.atan2(u.x,u.z),l=-Math.atan2(u.y,Math.hypot(u.x,u.z))*.6}this.e.set(l,c,r,"YXZ"),this.q.setFromEuler(this.e),this.m4.compose(e.pos,this.q,this.s.set(a,a,a)),this.body.setMatrixAt(t,this.m4);const h=e.kind==="perch"&&e.mode===0?.5:1;for(const u of[1,-1])this.w4.makeRotationZ(u*n),this.w4.premultiply(new ge().makeTranslation(u*.035,.02,.02)),this.w4.multiply(new ge().makeScale(u*h*o,h,h)),this.w4.premultiply(this.m4),this.wings.setMatrixAt(t*2+(u>0?0:1),this.w4)}wirePoint(t,e,n,s){const o=t,r=t-Hr,a=qt(o)+hd+dc[e]*Math.cos(Ie(o)),c=o-dc[e]*Math.sin(Ie(o)),l=qt(r)+hd+dc[e]*Math.cos(Ie(r)),h=r-dc[e]*Math.sin(Ie(r));return s.set(a+(l-a)*n,uy-fy*4*n*(1-n)+.07,c+(h-c)*n)}updatePerches(t){const e=this.r;for(let s=this.perchSpans.length-1;s>=0;s--){const o=this.perchSpans[s];if(o.z-Hr>t.z+15){this.perchSpans.splice(s,1);for(const r of this.birds)r.kind==="perch"&&r.off.x===o.z&&r.mode===0&&(r.mode=2)}}const n=this.birds.filter(s=>s.kind==="perch"&&s.mode===2&&s.timer<=0);for(;this.perchSpans.length<3&&n.length>=3;){const s=this.perchSpans.length?Math.min(...this.perchSpans.map(l=>l.z)):t.z-20;let o=Math.floor((s-25+12)/Hr)*Hr-12;o>t.z-25&&(o-=Hr);const r={z:o,tip:Math.floor(e()*3)};this.perchSpans.push(r);const a=3+Math.floor(e()*2);let c=F(e,.2,.45);for(let l=0;l<a&&n.length;l++){const h=n.shift();h.mode=0,h.off.set(r.z,r.tip,0),h.face=e()>.35?1:-1,h.timer=c,this.wirePoint(r.z,r.tip,c,h.pos),h.vel.set(0,0,0),c+=F(e,.03,.09)}}}perchStep(t,e,n,s){if(t.mode===0){if(Math.hypot(t.pos.x-s.x,t.pos.z-s.z)<13+t.ph%1*4){t.mode=1,t.timer=0;const r=t.pos.x-s.x,a=t.pos.z-s.z,c=Math.max(.1,Math.hypot(r,a)),l=F(this.r,4,7);t.vel.set(r/c*l+F(this.r,-2,2),F(this.r,2.5,4),a/c*l+F(this.r,-3,1))}t.ph+=e*(Math.sin(n*.7+t.timer*30)>.97?3:0);return}if(t.mode===1){t.timer+=e,t.vel.y+=e*(1.5-t.timer*.3),t.vel.x+=Math.sin(n*1.3+t.ph)*e*2,t.pos.addScaledVector(t.vel,e),(t.timer>9||t.pos.distanceTo(s)>120)&&(t.mode=2,t.timer=4);return}t.timer-=e}}const ri=.34,on=new L(0,ri,.52),Wn=new L(0,ri,-.53),Ri=new L(0,.3,.06),la=.165,Hs=new L(0,.98,-.4),Je=new L(0,.74,-.46),mn=new L(0,.9,.27),gy=new L(-.05,.31,.32),vy=new L(-.06,-.06,1).normalize(),xy=new L(-.4,-.9,.15).normalize(),My=.12,by=.32,Zo={WHEEL_R:ri,WHEELBASE:Wn.distanceTo(on)},gi={chrome:26,lens:27,spoke:28,gloss:29},oi="#c42f36",oe="#e3e6ea",vs="#8e949b",ro="#222326",yy="#2a2522",_y="#121010",Sy="#4a423b",wy="#4d3327",Ty="#40271f",ud=oi,Ey="#efe8d8",Jo="#34373d",fd="#1c1c1f",dd="#d9232b",Ay="#f39a1c",Cy="#fff3d2",pd="#d9b057",Vs=new L(0,.84,.25),md={hx:.182,z0:-.835,z1:-.525,y:1.01,r:.035},Mi={hx:.16,z0:-.815,z1:-.548,y:.768,r:.03},Ry=new L(0,.77,-.55),$=(i,t,e)=>new L(i,t,e),rn=Math.PI*2,Qo=(i,t,e)=>{const n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)};function Sm(i,t,e,n,s){const o=new Te;return o.setAttribute("position",new ne(i,3)),o.setAttribute("normal",new ne(t,3)),o.setIndex(e),Array.isArray(n)?(o.setAttribute("color",new ne(n,3)),pt(o,null,s)):pt(o,n,s)}function de(i,t,e,n,s=8,o=0,r=1,a=!0){const c=i.length>2?new Op(i,!1,"centripetal"):new Vp(i[0],i[1]);o||=i.length>2?Math.max(6,Math.round(c.getLength()/.02)):1;const l=c.computeFrenetFrames(o,!1),h=typeof t=="number"?()=>t:t,u=[],f=[],d=[],m=new L,M=new L;for(let p=0;p<=o;p++){const x=p/o;c.getPointAt(x,m);const _=h(x);for(let v=0;v<=s;v++){const y=v/s*rn;M.copy(l.normals[p]).multiplyScalar(Math.cos(y)*r).addScaledVector(l.binormals[p],Math.sin(y)),u.push(m.x+M.x*_,m.y+M.y*_,m.z+M.z*_),M.normalize(),f.push(M.x,M.y,M.z)}}const g=s+1;for(let p=0;p<o;p++)for(let x=0;x<s;x++){const _=p*g+x,v=_+1,y=_+g,S=y+1;d.push(_,v,y,v,S,y)}if(a)for(const p of[0,1]){const x=p*o,_=l.tangents[x].clone().multiplyScalar(p?1:-1);c.getPointAt(p,m);const v=u.length/3;u.push(m.x,m.y,m.z),f.push(_.x,_.y,_.z);for(let y=0;y<=s;y++){const S=(x*g+y)*3;u.push(u[S],u[S+1],u[S+2]),f.push(_.x,_.y,_.z)}for(let y=0;y<s;y++)p?d.push(v,v+1+y,v+2+y):d.push(v,v+2+y,v+1+y)}return Sm(u,f,d,e,n)}function De(i,t,e,n,s=48,o=0,r=rn,a=!1){const c=i.length,l=t?c:c-1;let h=0;for(let P=0;P<c;P++){const[z,N]=i[P],[I,O]=i[(P+1)%c];h+=z*O-I*N}const u=t&&h>0?1:-1,f=[];for(let P=0;P<l;P++){const[z,N]=i[P],[I,O]=i[(P+1)%c],B=I-z,V=O-N,rt=Math.hypot(B,V)||1;f.push([V/rt*u,-B/rt*u])}const d=P=>{const z=(P%c+c)%c,N=f[(z-1+l)%l],I=f[Math.min(z,l-1)];if(!t&&z===0)return f[0];if(!t&&z===c-1)return f[l-1];const O=N[0]+I[0],B=N[1]+I[1],V=Math.hypot(O,B)||1;return[O/V,B/V]},m=[],M=[],g=[],p=[],x=new Zt,_=typeof e=="function"?e:()=>e,v=s+1,y=(P,z,N,I,O)=>{x.set(_(O));for(let B=0;B<=s;B++){const V=o+(r-o)*B/s,rt=Math.sin(V),Q=Math.cos(V);m.push(P,z*rt,-z*Q),M.push(N,I*rt,-I*Q),g.push(x.r,x.g,x.b)}};for(let P=0;P<l;P++){const z=(P+1)%c,N=a?d(P):f[P],I=a?d(z):f[P],O=m.length/3;y(i[P][0],i[P][1],N[0],N[1],P),y(i[z][0],i[z][1],I[0],I[1],z);for(let B=0;B<s;B++){const V=O+B,rt=V+1,Q=V+v,j=Q+1;p.push(V,Q,rt,rt,Q,j)}}const S=$(m[p[0]*3],m[p[0]*3+1],m[p[0]*3+2]),E=$(m[p[1]*3],m[p[1]*3+1],m[p[1]*3+2]),b=$(m[p[2]*3],m[p[2]*3+1],m[p[2]*3+2]),T=E.sub(S).cross(b.sub(S)),C=$(M[p[0]*3],M[p[0]*3+1],M[p[0]*3+2]);if(T.dot(C)<0)for(let P=0;P<p.length;P+=3)[p[P+1],p[P+2]]=[p[P+2],p[P+1]];return Sm(m,M,p,g,n)}function hn(i,t,e){return i.applyQuaternion(new qe().setFromUnitVectors($(1,0,0),t.clone().normalize())),i.translate(e.x,e.y,e.z)}function gd(i,t,e,n,s,o,r){const a=t.clone().sub(i),c=a.length();a.normalize();const l=Math.abs(a.y)<.9?$(0,1,0).cross(a).normalize():$(1,0,0).cross(a).normalize(),h=a.clone().cross(l),u=[],f=Math.round(n*12);for(let d=0;d<=f;d++){const m=d/f,M=m*n*rn;u.push(i.clone().addScaledVector(a,m*c).addScaledVector(l,Math.cos(M)*e).addScaledVector(h,Math.sin(M)*e))}return de(u,s,o,r,5,f*2)}function vd(i,t){const e=i.hx*2-2*i.r,n=i.z1-i.z0-2*i.r,s=Math.PI/2*i.r,o=2*e+2*n+4*s;let r=(t%1+1)%1*o;const a=[[e/2,c=>[c,i.z0,0,-1]],[s,c=>{const l=-Math.PI/2+c/s*(Math.PI/2);return[e/2+Math.cos(l)*i.r,i.z0+i.r+Math.sin(l)*i.r,Math.cos(l),Math.sin(l)]}],[n,c=>[i.hx,i.z0+i.r+c,1,0]],[s,c=>{const l=c/s*(Math.PI/2);return[e/2+Math.cos(l)*i.r,i.z1-i.r+Math.sin(l)*i.r,Math.cos(l),Math.sin(l)]}],[e,c=>[e/2-c,i.z1,0,1]],[s,c=>{const l=Math.PI/2+c/s*(Math.PI/2);return[-e/2+Math.cos(l)*i.r,i.z1-i.r+Math.sin(l)*i.r,Math.cos(l),Math.sin(l)]}],[n,c=>[-i.hx,i.z1-i.r-c,-1,0]],[s,c=>{const l=Math.PI+c/s*(Math.PI/2);return[-e/2+Math.cos(l)*i.r,i.z0+i.r+Math.sin(l)*i.r,Math.cos(l),Math.sin(l)]}],[e/2,c=>[-e/2+c,i.z0,0,-1]]];for(const[c,l]of a){if(r<=c)return l(r);r-=c}return a[a.length-1][1](a[a.length-1][0])}function pc(i,t,e=0){const[n,s,o,r]=vd(Mi,i),[a,c]=vd(md,i);return $(n+(a-n)*t+o*e,Mi.y+(md.y-Mi.y)*t,s+(c-s)*t+r*e)}class si{list=[];push(...t){return this.list.push(...t),this}}class Py{group=new me;steer=new me;basket=new me;basketContents=new me;basketFloor=new hi;kick=new me;frontWheel=new me;rearWheel=new me;crankHold=null;crank=new me;pedals=[];bell=new me;bellLever=new me;cables=new me;frontFender=new me;rearFender=new me;steerAxis=new L().subVectors(Hs,Je).normalize();lampMat=Of(It.bike,.5,{uLamp:{value:0}});spokeMats=[];lastWheel=NaN;blur=0;bellT=-1;bumpIn=0;rat={b:0,vb:0,bz:0,vbz:0,f:0,vf:0,r:0,vr:0,c:0,vc:0,cz:0,vcz:0};lastSteer=0;lastSpeed=0;frameF=new si;frameT=new si;constructor(){this.buildFrame(),this.buildRear(),this.buildSteer(),this.buildBasket(),this.buildCrank(),this.group.add(this.rearWheel,this.crank,this.kick),this.rearWheel.position.copy(on),this.buildWheel(this.rearWheel,!0),this.buildWheel(this.frontWheel,!1),this.setKick(0)}setLamp(t){this.lampMat.uniforms.uLamp.value=Math.min(1,Math.max(0,t))}ringBell(){this.bellT=0}bump(t){this.bumpIn=Math.max(this.bumpIn,t)}mesh(t,e,n=1,s){const o=t instanceof si?t.list:t,r=new Ht(ue(o),s??ae(It.bike,n));return r.userData.bike=!0,e.add(r),r}setKick(t){const e=vy.clone().lerp(xy,t*t*(3-2*t)).normalize();this.kick.quaternion.setFromUnitVectors($(0,-1,0),e)}update(t,e){this.steer.setRotationFromAxisAngle(this.steerAxis,e.steer),this.frontWheel.rotation.x=-e.wheel,this.rearWheel.rotation.x=-e.wheel,this.crank.rotation.x=-e.crank;for(const o of this.pedals)o.rotation.x=e.crank;this.setKick(e.kick??0);const n=Math.min(Math.max(t,0),1/30),s=Number.isNaN(this.lastWheel)||n<=0?0:Math.abs(e.wheel-this.lastWheel)/n;this.lastWheel=e.wheel,n>0&&(this.blur+=(Qo(2.5,7,s)-this.blur)*Math.min(1,n*12));for(const o of this.spokeMats)o.uniforms.uBlur.value=this.blur;if(n>0){const o=Math.abs(e.speed??0),r=e.time??0,a=Math.min(1,o/6),c=this.rat;let l=this.bumpIn*9;Math.random()<o*n*.35&&(l+=(.6+Math.random())*a*2.2),this.bumpIn=0;const h=(Math.sin(r*31.7)*Math.sin(r*12.3+1.3)+.5*Math.sin(r*47.1+.4))*a,u=(o-this.lastSpeed)/n,f=(e.steer-this.lastSteer)/n;this.lastSpeed=o,this.lastSteer=e.steer;const d=(M,g,p,x,_)=>(g+=(-p*M-x*g+_)*n,[M+g*n,g]);[c.b,c.vb]=d(c.b,c.vb,900,16,h*40+l*60*(Math.random()-.3)),[c.bz,c.vbz]=d(c.bz,c.vbz,700,14,l*30*(Math.random()-.5)-f*3),[c.f,c.vf]=d(c.f,c.vf,1600,20,h*60+l*90*(Math.random()-.5)),[c.r,c.vr]=d(c.r,c.vr,1400,20,h*50+l*90*(Math.random()-.5)),[c.c,c.vc]=d(c.c,c.vc,60,5,-u*2.5+h*6+l*25*(Math.random()-.5)),[c.cz,c.vcz]=d(c.cz,c.vcz,50,4,-f*4);const m=(M,g)=>Math.max(-g,Math.min(g,M));this.basket.rotation.set(m(c.b*.006,.03),0,m(c.bz*.006,.03)),this.frontFender.rotation.x=m(c.f*.004,.02),this.rearFender.rotation.x=m(c.r*.004,.02),this.cables.rotation.set(m(c.c*.01,.07),0,m(c.cz*.01,.05))}if(this.bellT>=0){this.bellT+=n;const o=this.bellT,r=o<.28?Math.sin(o/.28*Math.PI):0;this.bellLever.rotation.y=-r*.7;const a=Math.exp(-o*7)*Math.sin(o*95);this.bell.rotation.set(a*.06,0,a*.05),o>.9&&(this.bellT=-1,this.bell.rotation.set(0,0,0),this.bellLever.rotation.y=0)}}buildFrame(){const t=new si,e=new si,n=gi.gloss,s=gi.chrome,o=(C,P,z,N,I=oi,O=n)=>t.push(hn(De([[-N/2,z*.9],[-N/2+.004,z],[N/2-.004,z],[N/2,z*.9]],!1,I,O,20,0,rn,!0),P,C)),r=Hs.clone().sub(Je).normalize();t.push(de([Je,Hs],.025,oi,n,16)),o(Je.clone().addScaledVector(r,.02),r,.029,.04),o(Hs.clone().addScaledVector(r,-.018),r,.029,.036);const a=$(0,-r.z,r.y).multiplyScalar(-1);a.z>0&&a.negate();const c=Je.clone().lerp(Hs,.52),l=pt(new Le(.014,.014,.004,16),pd,s);l.scale(1,1,1.35),l.applyQuaternion(new qe().setFromUnitVectors($(0,1,0),a)),l.translate(c.x+a.x*.025,c.y+a.y*.025,c.z+a.z*.025),t.push(l);const h=pt(new Le(.008,.008,.004,12),oi,n);h.scale(1,1,1.35),h.applyQuaternion(new qe().setFromUnitVectors($(0,1,0),a)),h.translate(c.x+a.x*.0268,c.y+a.y*.0268,c.z+a.z*.0268),t.push(h);const u=[$(0,.8,-.442),$(0,.7,-.365),$(0,.57,-.235),$(0,.43,-.115),$(0,.335,-.01),$(0,Ri.y,Ri.z)];t.push(de(u,C=>.027-.003*C,oi,n,14));const f=[$(0,.885,-.418),$(0,.8,-.3),$(0,.7,-.1),$(0,.635,.07),$(0,.605,.162)];t.push(de(f,C=>.019-.002*C,oi,n,12));const d=Vs.clone().sub(Ri).normalize();t.push(de([Ri,Vs],C=>.021-.002*C,oi,n,14)),o(Vs.clone().addScaledVector(d,-.022),d,.024,.045),t.push(hn(De([[-.024,.029],[-.04,.026],[.04,.026],[.024,.029]],!1,oe,s,18,0,rn,!0),d,Vs.clone().addScaledVector(d,-.004))),t.push(hn(De([[0,0],[0,.006],[.018,.006],[.018,0]],!1,oe,s,8),$(1,0,0),Vs.clone().add($(.02,-.006,.012)))),t.push(hn(De([[-.042,.022],[-.04,.026],[.04,.026],[.042,.022]],!1,oi,n,18,0,rn,!0),$(1,0,0),Ri));for(const C of[-1,1])t.push(de([$(C*.052,.342,.515),$(C*.04,.33,.3),$(C*.03,.308,.09)],P=>.0105+.003*P,oi,n,10)),t.push(de([$(C*.05,.352,.505),$(C*.038,.58,.37),$(C*.022,.8,.238)],P=>.0092+.002*P,oi,n,10)),t.push(k(q(.006,.04,.05,oi,n),C*.054,.345,.515,-.3)),t.push(hn(De([[0,0],[0,.009],[.007,.009],[.007,0]],!1,oe,s,6),$(C,0,0),$(C*.06,on.y,on.z)));t.push(de([$(-.036,.66,.325),$(.036,.66,.325)],.006,oi,n,8));const m=(C,P,z,N,I,O)=>{const B=pt(new Le(C,C,P,12,1,!0,I,O),N,R.plain);B.translate(0,z,0),B.applyQuaternion(new qe().setFromUnitVectors($(0,1,0),d));const V=Ri.clone().addScaledVector(d,.34);t.push(B.translate(V.x,V.y,V.z))};m(.0212,.052,0,"#f4f3ee",Math.PI/2-.75,1.5),m(.0215,.012,.019,"#2f5da6",Math.PI/2-.75,1.5),m(.0215,.009,-.004,"#262a33",Math.PI/2-.45,.9),m(.0215,.004,-.017,"#c23a3a",Math.PI/2-.45,.35);const M=C=>{const P=[];for(let B=0;B<40;B++){const V=B/40*rn;P.push([-Ri.z+Math.cos(V)*(.108+C),Ri.y+Math.sin(V)*(.108+C)]),P.push([-on.z+Math.cos(V)*(.062+C),on.y+Math.sin(V)*(.062+C)])}P.sort((B,V)=>B[0]-V[0]||B[1]-V[1]);const z=(B,V,rt)=>(V[0]-B[0])*(rt[1]-B[1])-(V[1]-B[1])*(rt[0]-B[0]),N=[],I=[];for(const B of P){for(;N.length>=2&&z(N[N.length-2],N[N.length-1],B)<=0;)N.pop();N.push(B)}for(let B=P.length-1;B>=0;B--){const V=P[B];for(;I.length>=2&&z(I[I.length-2],I[I.length-1],V)<=0;)I.pop();I.push(V)}const O=N.slice(0,-1).concat(I.slice(0,-1));return new Wi(O.map(([B,V])=>new bt(B,V)))},g=pt(new Hi(M(0),{depth:.012,bevelEnabled:!0,bevelThickness:.004,bevelSize:.005,bevelSegments:2,curveSegments:4}),ud,n);g.rotateY(Math.PI/2),t.push(g.translate(.074,0,0));const p=pt(new Hi(M(-.012),{depth:5e-4,bevelEnabled:!1,curveSegments:4}),Ey,n),x=pt(new Hi(M(-.016),{depth:8e-4,bevelEnabled:!1,curveSegments:4}),ud,n);p.rotateY(Math.PI/2),x.rotateY(Math.PI/2),t.push(p.translate(.0905,0,0),x.translate(.0908,0,0)),t.push(k(q(.002,.022,.1,oe,s),.0918,.322,.27));for(let C=0;C<4;C++)t.push(k(q(.002,.008,.012,"#1f3f7a",R.plain),.0925,.322,.235+C*.022));t.push(hn(De([[-.006,.02],[-.006,.048],[.006,.052],[.008,.02]],!1,vs,R.metal,28,0,rn,!1),$(-1,0,0),$(-.06,on.y,on.z))),t.push(k(q(.006,.012,.09,vs,R.metal),-.066,on.y-.01,on.z-.05,.25));const v=De([[-.04,.352],[-.04,.384],[-.034,.39],[.034,.39],[.04,.384],[.04,.352],[.032,.352],[.032,.38],[-.032,.38],[-.032,.352]],!0,oe,s,14,.24*Math.PI,.41*Math.PI);t.push(v.translate(0,on.y,on.z));const y=(C,P)=>{const z=De([[0,.382],[0,.356]],!1,P,R.metal,10,.255*Math.PI,.395*Math.PI);return C<0&&xd(z),z.translate(C*.0412,on.y,on.z)};t.push(y(1,vs)),t.push(y(-1,vs));const S=.33*Math.PI,E=.369,b=$(.042,on.y+E*Math.sin(S),on.z-E*Math.cos(S));t.push(hn(De([[0,.0085],[.003,.0085],[.003,.004],[.0035,0]],!1,oe,s,14),$(1,0,0),b)),t.push(k(q(.004,.016,.012,pd,s),b.x+.008,b.y-.004,b.z,0,0,.2)),e.push(k(q(.002,.03,.016,"#e04848",R.plain),b.x+.011,b.y-.03,b.z+.004,0,0,.12)),this.frameF=t,this.frameT=e,this.kick.position.copy(gy);const T=new si;T.push(de([$(0,.01,0),$(0,-.32*.5,.004),$(0,-.32+.008,0)],C=>.012-.004*C,oe,s,8)),T.push(hn(De([[-.014,.013],[.014,.013]],!1,vs,R.metal,10),$(1,0,0),$(0,0,0))),T.push(k(q(.03,.01,.05,ro,R.metal),0,-.32,.004)),this.mesh(T,this.kick,1)}buildRear(){const t=this.frameF,e=this.frameT,n=gi.chrome,s=.785,o=.37,r=.72,a=.075,c=[$(-a,s,o),$(-a,s,r-.03),$(-a*.7,s,r-.004),$(0,s,r+.004),$(a*.7,s,r-.004),$(a,s,r-.03),$(a,s,o)];t.push(de(c,.0058,oe,n,8));for(const v of[.39,.48,.57,.66])t.push(de([$(-a,s,v),$(a,s,v)],.0042,oe,n,6));for(const v of[-.026,.026])t.push(de([$(v,s+.001,o),$(v,s+.001,r-.004)],.0042,oe,n,6));for(const v of[-1,1])t.push(de([$(v*a,s,.66),$(v*.072,.56,.6),$(v*.06,.352,.522)],.0055,oe,n,6)),t.push(de([$(v*a,s,.5),$(v*.06,.352,.518)],.005,oe,n,6)),t.push(de([$(v*a,s,o),$(v*.035,.755,.285)],.0045,oe,n,6));const l=s+.013;t.push(de([$(-.05,l,.41),$(-.05,l,.68),$(-.035,l,.7),$(.035,l,.7),$(.05,l,.68),$(.05,l,.41)],.004,oe,n,6));for(const v of[-1,1])e.push(gd($(v*.03,l-.004,.405),$(v*.062,l-.004,.405),.0075,4.5,.0017,oe,n));e.push(de([$(-.07,l-.004,.405),$(.07,l-.004,.405)],.0022,oe,n,6)),t.push(k(q(.075,.034,.012,dd,R.lantern),0,s-.03,r+.004)),t.push(k(q(.08,.04,.008,ro,R.metal),0,s-.03,r-.004)),t.push(de([$(0,s,r-.004),$(0,s-.012,r-.004)],.004,oe,n,6));const h=new ni(1,28,14),u=h.attributes.position;for(let v=0;v<u.count;v++){const y=u.getX(v),S=u.getY(v),E=u.getZ(v),b=.045+.063*Qo(-.75,.55,E),T=S>0?.04*(1-.3*Qo(.45,1,Math.abs(y)))+.008*Qo(.5,1,E):.034-.012*Qo(-.2,-1,E),C=1+.06*Math.max(0,1-Math.abs(S)*2);u.setXYZ(v,y*b*C,S*T+.012*E*E,E*.135)}h.deleteAttribute("normal"),h.computeVertexNormals(),t.push(pt(h,Ty,gi.gloss).translate(mn.x,mn.y-.004,mn.z-.03));const f=[];for(let v=0;v<=40;v++){const y=v/40*rn,S=Math.cos(y),E=Math.sin(y),b=.045+.063*Qo(-.75,.55,S);f.push($(E*b*1.06,mn.y-.004+.012*S*S,mn.z-.03+S*.135))}e.push(de(f,.0035,"#2a1914",R.plain,5,80,1,!1));const d=Vs.clone().sub(Ri).normalize(),m=Vs.clone().addScaledVector(d,.03);t.push(de([Vs.clone().addScaledVector(d,-.02),m],.0135,oe,n,12)),t.push(k(q(.03,.018,.03,oe,n),m.x,m.y+.004,m.z));for(const v of[-1,1])t.push(de([$(0,mn.y-.012,mn.z-.14),$(v*.026,mn.y-.02,mn.z-.06),$(v*.055,mn.y-.018,mn.z+.045)],.0035,oe,n,6)),t.push(de([$(v*.058,m.y+.002,mn.z+.05),$(v*.02,m.y+.004,m.z-.005),$(0,m.y+.006,m.z-.03)],.0038,oe,n,6)),e.push(gd($(v*.058,m.y+.002,mn.z+.05),$(v*.056,mn.y-.018,mn.z+.048),.0105,4.5,.0024,oe,n));this.mesh(t,this.group,1),this.mesh(e,this.group,.4);const M=$(0,.66,.325);this.rearFender.position.copy(M),this.group.add(this.rearFender);const g=new si,p=[[-.041,.355],[-.034,.37],[-.018,.3765],[0,.378],[.018,.3765],[.034,.37],[.041,.355],[.037,.3545],[.031,.367],[.016,.3725],[0,.374],[-.016,.3725],[-.031,.367],[-.037,.3545]];g.push(De(p,!0,oe,n,40,.445*Math.PI,1.12*Math.PI,!0).translate(0,on.y,on.z));const x=1.08*Math.PI,_=$(0,on.y+.382*Math.sin(x),on.z-.382*Math.cos(x));g.push(k(Ne(1,dd,R.lantern,14,8),_.x,_.y,_.z,0,0,0,.022,.022,.009));for(const v of[-1,1]){const y=1.02*Math.PI;g.push(de([$(v*.04,on.y+.36*Math.sin(y),on.z-.36*Math.cos(y)),$(v*.06,on.y+.008,on.z+.012)],.0032,oe,n,5))}for(const v of g.list)v.translate(-M.x,-M.y,-M.z);this.mesh(g,this.rearFender,1)}buildSteer(){this.steer.position.copy(Je),this.group.add(this.steer);const t=new si,e=new si,n=gi.gloss,s=gi.chrome,o=Hs.clone().sub(Je).normalize();t.push(hn(De([[0,.027],[.012,.029],[.016,.022]],!1,oe,s,20,0,rn,!0),o.clone().negate(),Je)),t.push(hn(De([[0,.027],[.01,.029],[.02,.03],[.026,.024],[.03,.016]],!1,oe,s,20,0,rn,!0),o,Hs));const r=$(0,1.066,-.382);t.push(de([Hs,$(0,1.03,-.39),r],.0142,oe,s,12)),t.push(hn(De([[-.022,.012],[-.02,.018],[.02,.018],[.022,.012]],!1,oe,s,16,0,rn,!0),$(1,0,0),r));const a=$(0,.722,-.466);t.push(k(q(.118,.026,.042,oe,s),a.x,a.y,a.z,Math.atan2(o.z,o.y)));for(const b of[-1,1])t.push(de([$(b*.047,.72,-.466),$(b*.047,.6,-.49),$(b*.046,.46,-.522),$(b*.045,.345,-.532)],T=>.0135-.005*T,oi,n,10)),t.push(k(q(.006,.035,.03,oi,n),b*.046,Wn.y,Wn.z)),t.push(hn(De([[0,0],[0,.009],[.007,.009],[.007,0]],!1,oe,s,6),$(b,0,0),$(b*.052,Wn.y,Wn.z)));t.push(de([$(-.03,.735,-.49),$(-.035,.705,-.5),$(-.024,.66,-.497)],.004,oe,s,6)),t.push(de([$(.03,.735,-.49),$(.035,.705,-.5),$(.024,.66,-.497)],.004,oe,s,6)),t.push(k(q(.03,.012,.014,oe,s),0,.738,-.492));const c=[],l=[$(.345,1.05,-.17),$(.24,1.05,-.17),$(.2,1.055,-.215),$(.15,1.064,-.305),$(.075,1.067,-.372),$(0,1.067,-.384)];for(const b of l)c.push(b.clone().setX(-b.x));for(let b=l.length-2;b>=0;b--)c.push(l[b].clone());t.push(de(c,.011,oe,s,10));const h=[[-.056,0],[-.056,.019],[-.052,.021]];for(let b=0;b<=8;b++)h.push([-.048+b*.011,b%2?.0195:.0182]);h.push([.051,.022],[.056,.024],[.059,.02],[.059,0]);for(const b of[-1,1]){const T=De(h,!1,wy,R.plain,16,0,rn,!0);b<0&&xd(T),t.push(T.translate(b*.29,1.05,-.17)),t.push(hn(De([[-.009,.013],[-.007,.016],[.007,.016],[.009,.013]],!1,oe,s,12,0,rn,!0),$(1,0,0),$(b*.226,1.051,-.186))),t.push(de([$(b*.228,1.046,-.2),$(b*.245,1.04,-.222),$(b*.3,1.036,-.228),$(b*.335,1.037,-.222)],C=>.0055-.0015*C,oe,s,6,0,.55)),t.push(k(Ne(.006,oe,s,8,6),b*.337,1.037,-.221))}const u=$(-.082,.63,-.505);t.push(hn(De([[-.035,0],[-.035,.012],[-.03,.022],[-.012,.028],[.018,.03],[.024,.033],[.028,.032],[.028,.026]],!1,oe,s,22,0,rn,!0),$(0,0,-1),u)),t.push(k(q(.034,.012,.018,oe,s),-.064,.63,-.5)),t.push(de([$(-.064,.618,-.488),$(-.036,.63,-.47),$(-.024,.636,-.44)],.004,vs,R.metal,6)),t.push(hn(De([[-.006,0],[-.006,.008],[.006,.008],[.006,0]],!1,ro,R.plain,12),$(0,0,1),$(-.022,.638,-.435)));const f=hn(De([[0,0],[0,.027],[.004,.02],[.006,0]],!1,Cy,gi.lens,22,0,rn,!0),$(0,0,-1),u.clone().add($(0,0,-.028)));this.mesh([mc(f)],this.steer,1,this.lampMat);for(const b of[-1,1])t.push(de([$(b*.13,.768,-.8),$(b*.09,.56,-.66),$(b*.056,Wn.y+.01,Wn.z)],.0048,oe,s,6));t.push(de([$(0,.77,-.56),$(0,.742,-.5)],.006,oe,s,6,0,.4)),this.mesh(t.list.map(mc),this.steer,1);const d=$(0,1.045,-.2);this.cables.position.copy(d.clone().sub(Je)),this.steer.add(this.cables);const m=[de([$(.226,1.043,-.2),$(.222,1.03,-.26),$(.16,.99,-.42),$(.07,.905,-.505),$(.02,.8,-.505),$(.004,.745,-.494)],.0033,fd,R.plain,5),de([$(-.226,1.043,-.2),$(-.222,1.03,-.26),$(-.15,.985,-.41),$(-.06,.89,-.48),$(-.034,.8,-.462),$(-.03,.782,-.452)],.0033,fd,R.plain,5)];e.push(...m),this.mesh(e.list.map(b=>b.translate(-d.x,-d.y,-d.z)),this.cables,.45);const M=$(-.19,1.078,-.228);this.bell.position.copy(M.clone().sub(Je)),this.steer.add(this.bell);const g=new si,p=De([[0,0],[.002,.031],[.009,.03],[.017,.025],[.023,.015],[.026,.005],[.0265,0]],!1,oe,s,28,0,rn,!0);p.rotateZ(Math.PI/2),g.push(p.translate(0,-.012,0)),g.push(k(Ne(.0055,oe,s,8,6),0,.0155,0)),g.push(hn(De([[-.008,.0125],[.008,.0125]],!1,ro,R.metal,12),$(.05,.009,-.09),$(0,-.024,0))),this.mesh(g,this.bell,1),this.bellLever.position.set(.012,-.008,.012),this.bell.add(this.bellLever);const x=[de([$(0,0,0),$(-.018,0,.018),$(-.034,.002,.028)],.0028,oe,s,6,0,.5),k(Ne(.006,oe,s,10,6),-.035,.002,.029)];this.mesh(x,this.bellLever,1);const _=$(0,.71,-.47);this.frontFender.position.copy(_.clone().sub(Je)),this.steer.add(this.frontFender);const v=new si,y=[[-.039,.352],[-.032,.365],[-.017,.3715],[0,.373],[.017,.3715],[.032,.365],[.039,.352],[.035,.3515],[.029,.362],[.015,.3675],[0,.369],[-.015,.3675],[-.029,.362],[-.035,.3515]];v.push(De(y,!0,oe,s,34,.08*Math.PI,.64*Math.PI,!0).translate(0,Wn.y,Wn.z));const S=.08*Math.PI,E=$(0,Wn.y+.36*Math.sin(S),Wn.z-.36*Math.cos(S));v.push(k(q(.06,.07,.003,"#f1efe8",R.plain),E.x,E.y-.03,E.z-.004,.2));for(const b of[-1,1]){const T=.2*Math.PI;v.push(de([$(b*.038,Wn.y+.355*Math.sin(T),Wn.z-.355*Math.cos(T)),$(b*.052,Wn.y+.006,Wn.z-.01)],.003,oe,s,5))}for(const b of v.list)b.translate(-_.x,-_.y,-_.z);this.mesh(v,this.frontFender,1),this.frontWheel.position.copy(Wn.clone().sub(Je)),this.steer.add(this.frontWheel)}buildBasket(){const t=Ry.clone().sub(Je);this.basket.position.copy(t),this.steer.add(this.basket),this.basketContents.position.copy(t).negate(),this.basket.add(this.basketContents),this.basketFloor.position.set(0,Mi.y+.006,(Mi.z0+Mi.z1)/2).sub(Je),this.basketContents.add(this.basketFloor);const e=gi.chrome,n=[],s=[],o=[];for(let u=0;u<=96;u++)n.push(pc(u/96,1,.002)),s.push(pc(u/96,.52,.002)),o.push(pc(u/96,0,.001));const r=[de(n,.0068,Jo,e,8,192,1,!1),de(o,.0048,Jo,e,6,192,1,!1)],a=[de(s,.0032,Jo,e,5,192,1,!1)],c=34,l=.12;for(const u of[-1,1])for(let f=0;f<c;f++){const d=[];for(let m=0;m<=10;m++){const M=m/10;d.push(pc(f/c+u*l*M,.02+M*.96,u*.0012))}a.push(de(d,.0021,Jo,e,4,10,1,!1))}const h=Mi.y-.002;for(let u=-.12;u<=.121;u+=.04)a.push(de([$(u,h,Mi.z0+.012),$(u,h,Mi.z1-.012)],.0026,Jo,e,4));for(let u=Mi.z0+.045;u<Mi.z1-.02;u+=.045)a.push(de([$(-Mi.hx+.01,h,u),$(Mi.hx-.01,h,u)],.0026,Jo,e,4));this.mesh(r.map(mc),this.basketContents,1),this.mesh(a.map(mc),this.basketContents,.3)}buildCrank(){this.crank.position.copy(Ri);const t=gi.chrome,e=new si,n=new Wi,s=38;for(let r=0;r<s*4;r++){const a=r/(s*4)*rn,c=[.1,.1,.094,.094][r%4],l=Math.cos(a)*c,h=Math.sin(a)*c;r===0?n.moveTo(l,h):n.lineTo(l,h)}n.closePath();for(let r=0;r<5;r++){const a=new nl,c=r/5*rn+.18,l=c+rn/5-.36;a.absarc(0,0,.078,c,l,!1),a.absarc(0,0,.04,l,c,!0),a.closePath(),n.holes.push(a)}const o=pt(new Hi(n,{depth:.004,bevelEnabled:!1,curveSegments:6}),oe,t);o.rotateY(Math.PI/2),e.push(o.translate(.094,0,0)),e.push(hn(De([[-.1,.012],[.1,.012]],!1,vs,R.metal,12),$(1,0,0),$(0,0,0)));for(const r of[1,-1]){const a=new Wi;a.moveTo(-.017,0),a.lineTo(-.011,-la),a.absarc(0,-la,.011,Math.PI,0,!1),a.lineTo(.017,0),a.absarc(0,0,.017,0,Math.PI,!1);const c=pt(new Hi(a,{depth:.01,bevelEnabled:!0,bevelThickness:.002,bevelSize:.002,bevelSegments:1,curveSegments:8}),"#d5d9de",R.metal);c.rotateY(Math.PI/2),r<0&&c.rotateX(Math.PI),e.push(c.translate(r*.104-.005,0,0)),e.push(hn(De([[0,.009],[.004,.007]],!1,oe,t,10),$(r,0,0),$(r*.112,0,0)));const l=new me;l.position.set(r*.14,-r*la,0),this.crank.add(l);const h=new si;h.push(hn(De([[-.032,.006],[.05,.006]],!1,oe,t,8),$(r,0,0),$(0,0,0))),h.push(k(q(.09,.02,.012,ro,R.metal),r*.008,0,-.03)),h.push(k(q(.09,.02,.012,ro,R.metal),r*.008,0,.03));for(const u of[-1,1])h.push(k(q(.006,.022,.07,vs,R.metal),r*.008+u*.045,0,0));h.push(k(q(.08,.012,.05,"#141414",R.plain),r*.008,.004,0));for(const u of[-.037,.037])h.push(k(q(.05,.012,.004,Ay,R.lantern),r*.008,0,u));this.mesh(h,l,1),this.pedals.push(l)}this.mesh(e,this.crank,1)}buildWheel(t,e){const n=gi.chrome,s=new si,o=[],r=20;for(let M=0;M<r;M++){const g=M/r*rn;o.push([Math.cos(g)*.0195,ri-.022+Math.sin(g)*.022])}s.push(De(o,!0,M=>M===5?_y:M===0||M===10?Sy:yy,R.plain,72,0,rn,!0));const a=[[-.0115,ri-.058],[.0115,ri-.058],[.0125,ri-.05],[.0122,ri-.036],[.0095,ri-.031],[-.0095,ri-.031],[-.0122,ri-.036],[-.0125,ri-.05]];s.push(De(a,!0,oe,n,72));const c=[[-.075,.005],[-.075,.009],[-.042,.009],[-.04,.014],[-.037,.031],[-.032,.031],[-.029,.017],[.029,.017],[.032,.031],[.037,.031],[.04,.014],[.042,.009],[.075,.009],[.075,.005]];s.push(De(c,!0,oe,n,20)),e&&s.push(De([[.04,.01],[.04,.034],[.05,.03],[.05,.01]],!0,vs,R.metal,16));const l=.5*(rn/36),h=ri-.06,u=$(0,Math.sin(l),-Math.cos(l));s.push(hn(De([[0,.0032],[.022,.0032]],!1,oe,n,6),u.clone().negate(),u.clone().multiplyScalar(h+.004))),s.push(hn(De([[0,.0048],[.012,.0048],[.014,.003]],!1,ro,R.plain,8),u.clone().negate(),u.clone().multiplyScalar(h-.018))),this.mesh(s,t,1);const f=[],d=ri-.058;for(let M=0;M<36;M++){const g=M%2?1:-1,p=Math.floor(M/2),x=M/36*rn,_=x+(p%2?1:-1)*.95,v=$(g*.034,Math.sin(_)*.026,-Math.cos(_)*.026),y=$(g*.004,Math.sin(x)*d,-Math.cos(x)*d);f.push(de([v,y],.0016,"#d9dce0",gi.spoke,4,1,1,!1));const S=y.clone().lerp(v,.035);f.push(de([y,S],.0028,"#e8eaed",gi.spoke,5,1,1,!1))}for(const M of[-1,1]){const g=pt(new wl(.032,d-.004,48,2),"#c7ccd2",gi.spoke);g.rotateY(M*Math.PI/2),g.translate(M*.02,0,0);const p=g.attributes.uv;for(let x=0;x<p.count;x++)p.setXY(x,0,1);f.push(g)}const m=Of(It.bike,0,{uBlur:{value:0}});this.spokeMats.push(m),this.mesh(f,t,0,m)}}function xd(i){i.scale(-1,1,1);const t=i.index;for(let e=0;e<t.count;e+=3){const n=t.getX(e+1);t.setX(e+1,t.getX(e+2)),t.setX(e+2,n)}return i}function mc(i){return i.translate(-Je.x,-Je.y,-Je.z)}const wn="#f6d9c5",gl="#3b2c26",Md="#1d2233",gc="#f6f4ef",vc="#39486e",Ly="#f3f1ea",Dy="#6b4028",re=(i,t,e)=>new L(i,t,e);function ea(i,t){return new Ht(i,ae(t,1))}function bd(i,t,e,n,s,o){const r=new L().subVectors(t,i);let a=r.length();a=Math.min(Math.max(a,Math.abs(e-n)+.001),e+n-.001),r.normalize();const c=(e*e+a*a-n*n)/(2*e*a),l=Math.sqrt(Math.max(0,1-c*c)),h=s.clone().sub(r.clone().multiplyScalar(s.dot(r))).normalize();o.copy(i).addScaledVector(r,e*c).addScaledVector(h,e*l)}class ao{mesh;constructor(t,e,n,s,o){const r=e.length,a=new Le(1,1,1,12,(r-1)*2,!0);a.translate(0,.5,0);const c=a.attributes.position;for(let l=0;l<c.count;l++){const h=c.getY(l)*(r-1),u=Math.min(r-2,Math.floor(h)),f=h-u,d=e[u]+(e[u+1]-e[u])*(f*f*(3-2*f));c.setXYZ(l,c.getX(l)*d,c.getY(l),c.getZ(l)*d)}this.mesh=ea(pt(Y0(a),n,s),o),t.add(this.mesh)}set(t,e){const n=new L().subVectors(e,t),s=n.length();this.mesh.position.copy(t),this.mesh.quaternion.setFromUnitVectors(re(0,1,0),n.normalize()),this.mesh.scale.set(1,s,1)}}function Y0(i){i.deleteAttribute("uv"),i.deleteAttribute("normal");const t=Mu(i,1e-5);return t.computeVertexNormals(),t}const He=(i,t,e)=>{const n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)},Iy=1,ai=(i,t)=>re(Math.sin(i)*Math.cos(t),Math.sin(t),-Math.cos(i)*Math.cos(t)),ho=.03,wm=.132,Ii=-.106,ji=[[.03,.088,.099,.112],[.01,.087,.1,.11],[-.012,.085,.099,.103],[-.028,.0825,.099,.093],[-.042,.0795,.098,.079],[-.053,.075,.096,.061],[-.062,.0695,.0945,.036],[-.071,.0625,.0935,.013],[-.08,.054,.093,-.01],[-.088,.045,.092,-.031],[-.095,.0355,.0905,-.049],[-.1,.026,.0875,-.061],[-.1035,.016,.084,-.068],[Ii,0,.079,-.072]],ha=1024,Vr=(()=>{const i=new Float32Array((ha+1)*3),t=ji.length;for(let e=0;e<=ha;e++){const n=ho+(Ii-ho)*e/ha;let s=0;for(;s<t-2&&n<ji[s+1][0];)s++;const o=ji[s][0],r=ji[s+1][0],a=(n-o)/(r-o);for(let c=1;c<=3;c++){const l=ji[s][c],h=ji[s+1][c],u=s>0?(h-ji[s-1][c])/(r-ji[s-1][0])*(r-o):c===3?0:(h-l)*.3,f=s<t-2?(ji[s+2][c]-l)/(ji[s+2][0]-o)*(r-o):h-l,d=a*a,m=d*a;i[e*3+c-1]=(2*m-3*d+1)*l+(m-2*d+a)*u+(-2*m+3*d)*h+(m-d)*f}}return i})(),jo=[0,0,0];function q0(i){if(i>=ho){const s=Math.min(1,(i-ho)/(wm-ho)),o=Math.sqrt(Math.max(0,1-s*s));return jo[0]=Vr[0]*o,jo[1]=Vr[1]*Math.sqrt(Math.max(0,1-Math.pow(s,1.7))),jo[2]=Vr[2]*o,jo}const t=(i-ho)/(Ii-ho)*ha,e=Math.min(ha-1,Math.max(0,Math.floor(t))),n=Math.min(1,Math.max(0,t-e));for(let s=0;s<3;s++)jo[s]=Vr[e*3+s]*(1-n)+Vr[e*3+3+s]*n;return jo}function Ny(i,t,e){if(t>wm||t<Ii)return!1;const[n,s,o]=q0(t),r=(s+o)/2;if(n<=1e-5||r<=1e-5)return!1;const a=(e-(o-s)/2)/r,c=Math.abs(i)/n,l=a<0?2+.55*He(.06,0,t)*He(-.098,-.066,t):2;return Math.pow(c,l)+a*a<1}const Uy=Math.atan2(-.0435,.1),Gr=Math.atan2(-.061,.096);function Fy(i){const t=Math.atan2(i.x,-i.z),e=Math.asin(Math.max(-1,Math.min(1,i.y)));if(Math.abs(t)>1.2)return 0;const n=e-Uy;let s=.0072*Math.exp(-((t/(.062+.05*Math.max(0,-n)))**2)-(n/(n>0?.13:.04))**2);s+=.0026*Math.exp(-((t/.055)**2))*He(-.02,.08,n)*He(.4,.22,n),s-=.0022*Math.exp(-((t/.25)**2)-((e-Gr-.075)/.05)**2),s+=.0014*Math.exp(-((t/.16)**2)-((e-Gr-.028)/.026)**2),s+=.001*Math.exp(-((t/.14)**2)-((e-Gr+.035)/.03)**2),s-=.0012*Math.exp(-((t/.3)**2)-((e-Gr+.085)/.035)**2),s+=.0016*Math.exp(-((t/.28)**2)-((e-Gr+.17)/.07)**2);for(const o of[-1,1])s+=.0026*Math.exp(-(((t-o*.72)/.22)**2)-((e+.2)/.16)**2);return s}function tn(i){let t=0,e=.2;for(let n=0;n<19;n++){const s=(t+e)/2;Ny(i.x*s,i.y*s,i.z*s)?t=s:e=s}return(t+e)/2+Fy(i)}function $o(i,t){t<-.012&&(t=-.012+(t+.012)*.9);let e=Math.asin(Math.max(-.99,Math.min(.99,i/.1))),n=Math.atan2(t,.1);for(let s=0;s<8;s++){const o=ai(e,n),r=tn(o);e+=(i-o.x*r)/(r*Math.cos(n)*Math.cos(e)+1e-4),n+=(t-o.y*r)/r}return[e,n]}const tr=new L,yd=new L,zy=new L,ky=new L;function yr(i,t){tr.set(0,1,0).cross(i),tr.lengthSq()<1e-6&&tr.set(1,0,0),tr.normalize(),yd.crossVectors(i,tr).normalize();const e=.01,n=(a,c,l)=>{const h=i.clone().addScaledVector(tr,a).addScaledVector(yd,c).normalize();return l.copy(h).multiplyScalar(t(h))},s=n(e,0,zy).sub(n(-e,0,new L)),o=n(0,e,ky).sub(n(0,-e,new L)),r=new L().crossVectors(s,o).normalize();return r.dot(i)<0?r.negate():r}const Wr=[[0,.72],[.7,.64],[1.05,.3],[1.3,.14],[1.55,.08],[1.8,.06],[2.05,-.2],[2.4,-.5],[Math.PI,-.6]];function Es(i){const t=Math.abs(i);for(let e=1;e<Wr.length;e++){const[n,s]=Wr[e-1],[o,r]=Wr[e];if(t<=o){const a=(t-n)/(o-n);return s+(r-s)*(.5-.5*Math.cos(a*Math.PI))}}return Wr[Wr.length-1][1]}function Xr(i,t,e,n){const s=ai(t,e),o=yr(s,tn),r=s.clone().multiplyScalar(tn(s)),a=new ge().lookAt(r.clone().add(o),r,re(0,1,0));a.setPosition(r),i.applyMatrix4(a);const c=i.attributes.position,l=new L,h=new L;for(let u=0;u<c.count;u++){l.fromBufferAttribute(c,u);const f=l.clone().sub(r).dot(o);h.copy(l).addScaledVector(o,-f).normalize();const d=yr(h,tn);l.copy(h).multiplyScalar(tn(h)).addScaledVector(d,n+f),c.setXYZ(u,l.x,l.y,l.z)}return i.computeVertexNormals(),i}const pr=i=>.014+.042*Math.pow(Math.max(0,i.y),1.1)+.022*Math.max(0,i.z)*(.6+.4*Math.max(0,i.y+.3))+.008*Math.abs(i.x)*He(-.1,.5,i.y);function K0(i){const t=Math.atan2(i.x,-i.z),e=Math.asin(Math.max(-1,Math.min(1,i.y)));return-.005+(pr(i)+.005)*He(0,.32,e-Es(t))}function mr(i,t,e,n,s,o,r=.35,a=0){const c=i.length,l=[],h=[],u=[];for(let x=0;x<c;x++){const _=new L().subVectors(i[Math.min(x+1,c-1)],i[Math.max(x-1,0)]).normalize(),v=new L().crossVectors(_,t[x]).normalize(),y=new L().crossVectors(v,_).normalize(),S=i[x];for(const E of[S.clone().addScaledVector(v,e[x]),S.clone().addScaledVector(y,n[x]),S.clone().addScaledVector(v,-e[x]),S.clone().addScaledVector(y,-n[x]*r)])l.push(E.x,E.y,E.z);u.push(_)}const f=x=>new L(l[x*3],l[x*3+1],l[x*3+2]),d=(x,_,v,y)=>{const S=f(x),E=f(_),b=f(v);new L().crossVectors(E.clone().sub(S),b.clone().sub(S)).dot(y)<0?h.push(x,v,_):h.push(x,_,v)};for(let x=0;x<c-1;x++){const _=i[x].clone().add(i[x+1]).multiplyScalar(.5);for(let v=0;v<4;v++){const y=x*4+v,S=x*4+(v+1)%4,E=y+4,b=S+4,T=f(y).add(f(S)).add(f(E)).add(f(b)).multiplyScalar(.25).sub(_);d(y,S,E,T),d(S,b,E,T)}}const m=u[0].clone().negate(),M=u[c-1];d(0,1,2,m),d(0,2,3,m);const g=(c-1)*4;d(g,g+1,g+2,M),d(g,g+2,g+3,M);const p=new Te;if(p.setAttribute("position",new ne(l,3)),p.setIndex(h),p.computeVertexNormals(),a>0){const x=p.attributes.normal,_=p.attributes.position,v=new L,y=new L;for(let S=0;S<x.count;S++)v.fromBufferAttribute(x,S),y.fromBufferAttribute(_,S).normalize(),v.lerp(y,a).normalize(),x.setXYZ(S,v.x,v.y,v.z)}return pt(p,s,o)}function er(i,t,e,n,s,o,r,a=0,c=!1,l=11){const h=[],u=[],f=[],d=[];for(let m=0;m<l;m++){const M=m/(l-1),g=i+(e-i)*Math.pow(M,1.25)+r*Math.sin(Math.PI*M),p=t+(n-t)*M,x=ai(g,p),_=c?1:He(Es(g)-.3,Es(g)+.02,p),v=(c?.0022+Math.max(.004,K0(x)):.006+(pr(x)-.01)*_)+a*M*M;h.push(x.clone().multiplyScalar(tn(x)+v)),u.push(yr(x,tn));const y=s*(.12+.88*(1-Math.pow(M,1.6)))*(1-.6*Math.pow(M,8));f.push(y),d.push(o*(.4+.6*y/s))}return mr(h,u,f,d,gl,R.hair,.5,.8)}function Oy(i,t){const e=i.clone().normalize(),n=tn(e)+t;return i.length()<n?e.multiplyScalar(n):i}function By(i,t,e,n,s,o,r,a=0){const c=[],l=[],h=[],u=[];for(let p=0;p<8;p++){const x=p/7,_=i+(e-i)*Math.pow(x,1.2),v=t+(n-t)*x,y=ai(_,v),S=He(Es(_)-.3,Es(_)+.02,v);c.push(y.clone().multiplyScalar(tn(y)+.006+(pr(y)-.009)*S)),l.push(yr(y,tn))}const M=c[7].clone(),g=Math.sign(M.x);for(let p=1;p<=7;p++){const x=p/7,_=re(M.x-g*(.005+a)*x*x,M.y+(s-M.y)*x,M.z+r*x);c.push(Oy(_,.0045)),l.push(re(_.x,0,_.z*.5).normalize())}for(let p=0;p<15;p++){const x=p/14,_=o*(.1+.9*(1-Math.pow(x,1.5)))*(.8+.2*He(0,.15,x));h.push(_),u.push(.004*(.4+.6*_/o))}return mr(c,l,h,u,gl,R.hair,.5,.8)}function Hy(){const i=[],t=Ne(1,Dy,R.plain,18,12),e=t.attributes.position;for(let r=0;r<e.count;r++){const a=e.getX(r),c=e.getY(r),h=e.getZ(r)*.118-.07,u=.041*(1+.1*He(.02,-.12,h)-.12*He(-.14,-.19,h)),f=.03-.018*He(-.06,-.18,h);e.setXYZ(r,a*u,c>0?c*f:Math.max(c*.05,-.03),h)}t.computeVertexNormals(),i.push(t);const n=Ne(1,"#2c1b13",R.plain,18,6),s=n.attributes.position;for(let r=0;r<s.count;r++)s.setXYZ(r,s.getX(r)*.044,-.034+s.getY(r)*.0055,s.getZ(r)*.121-.07);n.computeVertexNormals(),i.push(n);const o=q(.07,.006,.014,"#4a2a1a",R.plain);return o.rotateX(-.28),i.push(o.translate(0,.024,-.075)),ue(i)}const Vy=[[-.03,.15,.1,.104],[.04,.14,.09,.096],[.125,.114,.08,.078],[.2,.124,.086,.082],[.26,.137,.093,.086],[.32,.143,.095,.089],[.37,.149,.092,.089],[.415,.157,.085,.084],[.448,.157,.075,.076],[.472,.13,.062,.065],[.481,.086,.05,.055],[.488,.056,.042,.047],[.492,.032,.036,.04]],Z0=.492,Xc=-.03,_d=[0,0,0];function Tm(i){const t=Vy,e=t.length;i=Math.min(Z0,Math.max(Xc,i));let n=0;for(;n<e-2&&i>t[n+1][0];)n++;const s=t[n][0],o=t[n+1][0],r=(i-s)/(o-s),a=r*r,c=a*r;for(let l=1;l<=3;l++){const h=t[n][l],u=t[n+1][l],f=n>0?(u-t[n-1][l])/(o-t[n-1][0])*(o-s):u-h,d=n<e-2?(t[n+2][l]-h)/(t[n+2][0]-s)*(o-s):u-h;_d[l-1]=(2*c-3*a+1)*h+(c-2*a+r)*f+(-2*c+3*a)*u+(c-a)*d}return _d}function Gy(i,t){const e=t-.315;return .014*Math.exp(-(((Math.abs(i)-.054)/.05)**2))*Math.exp(-((e/(e>0?.055:.1))**2))*He(.13,.2,t)}const Em=2.4,Wy=i=>.002+.036*Math.min(1,Math.max(0,(i-.402)/.086));function uo(i,t,e=1){const[n,s,o]=Tm(t),r=1-Math.pow(Math.min(1,Math.abs(i)/n),Em);return r<=0?0:e>0?o*Math.sqrt(r):s*Math.sqrt(r)+Gy(i,t)*r}function xc(i,t,e){const[n]=Tm(i),s=Math.sin(t),o=Math.cos(t),r=n*Math.sign(s)*Math.pow(Math.abs(s),2/Em),a=o>=0?1:-1;return re(r*e,i,a*uo(r,i,a)*e)}function Ks(i,t,e,n){const o=e*uo(i,t,e),r=(e*uo(i+.004,t,e)-e*uo(i-.004,t,e))/(2*.004),a=(e*uo(i,t+.004,e)-e*uo(i,t-.004,e))/(2*.004),c=re(-r,-a,1).multiplyScalar(e).normalize();return re(i,t,o).addScaledVector(c,n)}function Xy(i,t,e,n,s,o,r,a=8,c=5){const l=[];for(let f=0;f<=c;f++)for(let d=0;d<=a;d++){const m=Ks(i+(t-i)*d/a,e+(n-e)*f/c,s,o);l.push(m.x,m.y,m.z)}const h=[];for(let f=0;f<c;f++)for(let d=0;d<a;d++){const m=f*(a+1)+d,M=m+1,g=m+a+1,p=g+1;h.push(m,M,g,M,p,g)}const u=new Te;return u.setAttribute("position",new ne(l,3)),u.setIndex(h),u.computeVertexNormals(),pt(u,r,R.cloth)}function Yy(i,t,e,n,s,o,r=.003){const a=[],c=[],l=[],h=[];return i.forEach(([u,f],d)=>{const m=d/(i.length-1),M=Ks(u,f,t,e),g=Ks(u,f,t,e+.01);a.push(M),c.push(g.sub(M).normalize()),l.push(n+(s-n)*m),h.push(r)}),mr(a,c,l,h,o,R.cloth,1)}const Sd=11,qy=[0,0,0,0,.04,.08,.1,-.12,.05,.08,.1],Ky=[0,0,0,0,.08,-.1,.12,.32,-.12,.1,-.12],wd=()=>({torsoP:new L,torsoQ:new qe,head:new L,ponyX:new Array(Sd).fill(0),ponyZ:new Array(Sd).fill(0),hip:[new L,new L],ankle:[new L,new L],kneePole:[new L,new L],legL:[.43,.42],footQ:[new qe,new qe],wrist:[new L,new L],elbowPole:[new L,new L],armL:[[.27,.26],[.27,.26]]}),Mc=i=>re(i*.158,.425,-.006),bc=[.43,.42],Am=i=>.55-.17*i,Cm=i=>.3+.08*i,Zy=i=>2*Cm(i)/Am(i),yc=new Yi,Jy=i=>i-Math.floor(i);function Td(i,t){const e=new Ht(new Zn(i,t).rotateX(-Math.PI/2),new ke({glslVersion:wi,transparent:!0,depthWrite:!1,uniforms:{},vertexShader:"out vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`in vec2 vUv; layout(location=0) out vec4 gColor; layout(location=1) out vec4 gNormal;
        void main(){ vec2 d = (vUv - 0.5) * 2.0; float a = 1.0 - smoothstep(0.35, 1.0, length(d));
          gColor = vec4(0.035, 0.035, 0.05, a * 0.42); gNormal = vec4(0.5, 1.0, 1.0/32.0, 0.0) * a; }`}));return e.position.y=.035,e.renderOrder=1,e}const Ed=new Map,Ch=new Zt("#8a90b0").lerp(new Zt("#fff1dc"),.75),Rm=`uniform vec3 uSunColor; uniform vec3 uShadowTint;
  vec3 todLight(){ return clamp(mix(uShadowTint, uSunColor, 0.75) / vec3(${Ch.r.toFixed(4)}, ${Ch.g.toFixed(4)}, ${Ch.b.toFixed(4)}), 0.0, 1.2); }`;function Rh(i,t,e){const n=i.join()+"|"+t+"|"+e;let s=Ed.get(n);return s||(s=new ke({glslVersion:wi,transparent:!0,depthWrite:!1,uniforms:{uCol:{value:new L(...i)},uA:{value:t},uMode:{value:e},uSunColor:Ct.uSunColor,uShadowTint:Ct.uShadowTint},vertexShader:"out vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`${Rm}
        uniform vec3 uCol; uniform float uA; uniform int uMode; in vec2 vUv;
        layout(location=0) out vec4 gColor; layout(location=1) out vec4 gNormal;
        void main(){
          float a;
          float side = 1.0 - smoothstep(0.6, 1.0, abs(vUv.x - 0.5) * 2.0);
          if (uMode == 0) a = 1.0 - smoothstep(0.15, 1.0, length((vUv - 0.5) * 2.0));
          else if (uMode == 1) a = pow(clamp(vUv.y, 0.0, 1.0), 1.6) * side;
          else if (uMode == 2) a = smoothstep(0.35, 0.62, vUv.y) * side;
          else if (uMode == 5) a = 1.0;
          else a = pow(clamp(vUv.y, 0.0, 1.0), 1.6);
          gColor = vec4(uCol * todLight(), a * uA); gNormal = vec4(0.0);
        }`}),Ed.set(n,s)),s}let Ad=null;function Qy(){return Ad??=new ke({glslVersion:wi,transparent:!0,depthWrite:!1,side:fn,uniforms:{uSunColor:Ct.uSunColor,uShadowTint:Ct.uShadowTint},vertexShader:`out vec2 vUv; out vec3 vN; out vec3 vV;
      void main(){ vUv = uv; vec4 mv = modelViewMatrix * vec4(position, 1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv; }`,fragmentShader:`${Rm}
      in vec2 vUv; in vec3 vN; in vec3 vV; layout(location=0) out vec4 gColor; layout(location=1) out vec4 gNormal;
      void main(){
        vec2 p = (vUv - 0.5) * 2.0;
        float r = length(p);
        float fres = pow(1.0 - abs(dot(normalize(vN), normalize(vV))), 2.0);
        // Two parallel diagonal glint strokes in the upper-left, clipped to the lens.
        vec2 q = mat2(0.7071, -0.7071, 0.7071, 0.7071) * (p - vec2(-0.3, 0.32));
        float s1 = (1.0 - smoothstep(0.07, 0.11, abs(q.x))) * (1.0 - smoothstep(0.22, 0.3, abs(q.y)));
        vec2 q2 = q - vec2(0.2, 0.0);
        float s2 = (1.0 - smoothstep(0.025, 0.05, abs(q2.x))) * (1.0 - smoothstep(0.1, 0.16, abs(q2.y)));
        float glint = max(s1, s2 * 0.85) * (1.0 - smoothstep(0.8, 0.92, r));
        float a = 0.02 + 0.04 * fres;
        vec3 tint = vec3(0.82, 0.92, 1.0);
        vec3 col = mix(tint, vec3(1.0), glint);
        gColor = vec4(col * todLight(), clamp(a + glint * 0.35, 0.0, 0.6));
        gNormal = vec4(0.0);
      }`}),Ad}class jy{root=new me;lean=new me;walker=new me;gripHands=[];walkHands=[];lenses=[];eyes=[];blinkT=2.5;blinkK=-1;skirtCap;pelvis;shortLegs=[];fringe=[];sway={a:0,va:0,l:0,vl:0,yaw:0,pitch:0};bouquet=new me;bq={x:0,vx:0,z:0,vz:0};walkShadow;onFoot=!1;poseA=wd();poseB=wd();standK=0;bike=new Py;steer=this.bike.steer;body=new me;torso=new me;head=new me;pony=[];ponyLen=[];ponyS=null;skirt;skirtGeo;thighA=[];thighB=[];thigh=[];shin=[];socks=[];shinA=[];shinB=[];upperArm=[];foreArm=[];knees=[];elbows=[];feet=[];wrists=[];constructor(){this.root.add(this.lean),this.lean.add(this.bike.group),this.buildBasketLoad(.77,-.68),this.buildHands(),this.buildBody(),this.root.add(Td(.9,1.9)),this.walkShadow=Td(.75,.75),this.walkShadow.visible=!1,this.walker.add(this.walkShadow)}add(t,e=this.lean,n=It.bike){const s=ea(t,n);return e.add(s),s}buildBasketLoad(t,e){const n=[],s="#6a4630",o="#553622",r="#2e1f16",a=e+.05,c=.235,l=t+c,h=new me;h.position.set(.01,t,a),h.rotation.set(-.06,.1,0);const u=[];u.push([k(q(.28,c,.1,s,R.cloth),0,c/2,0),It.bike]),u.push([k(q(.286,.014,.108,o,R.cloth),0,c+.004,0),It.rider]);const f=new Wi,d=.143,m=.035;f.moveTo(-d,0),f.lineTo(d,0),f.lineTo(d,-.13+m),f.quadraticCurveTo(d,-.13,d-m,-.13),f.lineTo(-d+m,-.13),f.quadraticCurveTo(-d,-.13,-d,-.13+m),f.closePath();const M=pt(new Hi(f,{depth:.01,bevelEnabled:!1,curveSegments:3}),o,R.cloth);u.push([k(M,0,c+.01,.05),It.rider]),u.push([k(q(.036,.03,.01,"#c9a45a",R.metal),0,c-.09,.063),It.bike]),u.push([k(q(.012,.05,.006,r,R.cloth),0,c-.06,.063),It.bike]);const g=pt(new Cs(.045,.008,5,10,Math.PI),r,R.cloth);u.push([k(g,0,c+.01,0),It.bike]);for(const[x,_]of u)this.add(x,h,_);h.position.sub(Je),this.bike.basketContents.add(h);for(const x of[-1,1]){const _=re(x*.135,l-.03,a),v=re(x*.172,l+.075,a+.01),y=re(x*.2,l-.02,a+.03);n.push([Ee(_,v,.007,r,R.cloth,5),It.rider],[Ee(v,y,.007,r,R.cloth,5),It.rider])}[[.125,-.085,.36,-.7]].forEach(([x,_,v,y],S)=>{const E=re(x,t+.02,e+_),b=re(v,1,y).normalize(),T=E.clone().addScaledVector(b,.3-S*.015),C=T.clone().addScaledVector(b,.035);n.push([k(Ne(.014,"#d9ceb0",R.plain,6,4),E.x,E.y,E.z),It.rider]),n.push([Ee(E,T,.013,"#f3f1e6",R.plain,7,.012),It.rider]),n.push([Ee(T,C,.012,"#cfe08f",R.plain,7,.011),It.flower]);for(let P=0;P<3;P++){const z=(P-1)*.3+S*.1,N=b.clone().applyAxisAngle(re(0,0,1),z).applyAxisAngle(re(1,0,0),-.2-.12*P).normalize(),I=C.clone().addScaledVector(N,.13+.03*((P+S)%2));n.push([Ee(C,I,.009,P===1?"#4f8a34":"#3f7a2c",R.plain,5,.0015),It.flower])}});for(const[x,_]of n)this.add(x.translate(-Je.x,-Je.y,-Je.z),this.bike.basketContents,_);this.buildBouquet(re(-.075,t+.01,e-.075))}buildBouquet(t){const e=this.bouquet;e.position.copy(t).sub(Je),this.bike.basketContents.add(e);const n=[],s=pt(new Le(.058,.022,.2,12,1,!0),"#d6c49a",R.cloth);s.translate(0,.12,0),s.rotateX(-.12),n.push([s,It.bike]),n.push([k(ye(.033,.033,.018,"#c8342c",R.cloth,12),0,.075,-.004),It.rider]);const o=(r,a,c)=>{n.push([Ee(re(0,.02,0),r,.0035,"#4a7a30",R.plain,4),It.flower]);const l=r.clone().normalize(),h=new qe().setFromUnitVectors(re(0,1,0),l.clone().lerp(re(0,0,1),.35).normalize()),u=[];if(a===0){u.push(k(ye(.022,.022,.012,"#5a3a1a",R.plain,12),0,.004,0));for(let f=0;f<12;f++){const d=f/12*Math.PI*2,m=q(.024,.004,.011,"#f2c230",R.plain);m.translate(.031,0,0),m.rotateY(d),u.push(m)}}else if(a===1){u.push(k(Ne(.007,"#f2c230",R.plain,6,4),0,.004,0));for(let f=0;f<8;f++){const d=q(.02,.003,.011,c,R.plain);d.translate(.014,0,0),d.rotateY(f/8*Math.PI*2),u.push(d)}}else for(let f=0;f<7;f++)u.push(k(Ne(.0055,"#fbfaf4",R.plain,5,3),Math.cos(f*2.4)*.016*Math.sqrt(f/7),.004*(f%3),Math.sin(f*2.4)*.016*Math.sqrt(f/7)));for(const f of u)f.applyQuaternion(h),f.translate(r.x,r.y,r.z),n.push([f,a===2?It.flower:It.rider])};o(re(.004,.3,.02),0,""),o(re(-.04,.25,.035),0,""),o(re(.045,.27,.01),1,"#f2a0c0"),o(re(-.022,.285,-.03),1,"#fbf6f0"),o(re(.03,.23,.05),1,"#e070a0");for(const[r,a,c]of[[-.06,.24,0],[.06,.24,.035],[.015,.27,-.045],[-.03,.22,.06],[.055,.21,-.02]])o(re(r,a,c),2,"");for(const[r,a]of n)this.add(r.scale(1.35,1.35,1.35),e,a)}buildHands(){for(const t of[1,-1]){const e=re(t*.29,1.05,-.17),n=[],s=Ne(1,wn,R.skin,14,10);s.scale(.05,.035,.037),n.push(s.translate(e.x,e.y+.01,e.z+.003));const o=Ne(1,wn,R.skin,12,8);o.scale(.047,.025,.023),n.push(o.translate(e.x+t*.002,e.y-.004,e.z-.024));const r=Ne(1,wn,R.skin,10,6);r.scale(.014,.013,.027),r.rotateY(t*.45),r.rotateX(.35),n.push(r.translate(e.x-t*.04,e.y+.016,e.z-.015));const a=re(t*.012,.026,.034).add(e);n.push(k(Ne(.025,wn,R.skin,10,6),a.x,a.y,a.z));for(const c of n)this.gripHands.push(this.add(c.translate(-Je.x,-Je.y,-Je.z),this.steer,It.skin));this.wrists.push(a.sub(Je))}}onHead(t,e,n,s,o,r=this.head,a=1){const c=new Ht(Xr(t,e,n,s),ae(o,a));return r.add(c),c}disc(t,e,n,s=R.plain){const o=pt(new Le(1,1,.003,20,1),n,s);return o.rotateX(Math.PI/2),o.scale(t,e,1),o}buildBody(){const t=this.body;this.lean.add(t);const e=It.rider,n=re(0,mn.y+.1,mn.z-.02);this.torso.position.copy(n),this.torso.rotation.x=-.28,t.add(this.torso);const s=this.torso,o=Cd*2,r=new Te,a=new Float32Array((o+1)*xs*3),c=new Float32Array((o+1)*xs*3),l=new Float32Array((o+1)*xs*2),h=new Zt(vc);for(let p=0;p<xs;p++)for(let x=0;x<=o;x++){const _=p*(o+1)+x,v=(x%2?.8:1)*(p<2?1:1-.04*(p/xs));c[_*3]=h.r*v,c[_*3+1]=h.g*v,c[_*3+2]=h.b*v,l[_*2]=x/o,l[_*2+1]=p/(xs-1)}const u=[];for(let p=0;p<xs-1;p++)for(let x=0;x<o;x++){const _=p*(o+1)+x,v=_+1,y=_+o+1,S=y+1;u.push(_,y,v,v,y,S)}r.setAttribute("position",new nn(a,3)),r.setAttribute("color",new nn(c,3)),r.setAttribute("uv",new nn(l,2)),r.setIndex(u),pt(r,null,R.cloth),this.skirtGeo=r,this.skirt=new Ht(r,ae(e,1,fn)),this.skirt.frustumCulled=!1,t.add(this.skirt);{const p=new Li(1,32).rotateX(Math.PI/2),x=p.attributes.position;for(let _=0;_<x.count;_++){const v=x.getX(_),y=x.getZ(_),S=Math.hypot(v,y);if(S<1e-4)continue;const E=xc(Lh,Math.atan2(v,y),1.08);x.setXYZ(_,E.x*S,Lh,E.z*S)}this.skirtCap=new Ht(pt(p,vc,R.cloth),ae(e,1,fn)),s.add(this.skirtCap)}const f=Ne(1,Md,R.cloth,16,10);f.scale(.145,.09,.115),this.pelvis=this.add(f,t,e);for(let p=0;p<2;p++)this.shortLegs.push(new ao(t,[.093,.092,.091],Md,R.cloth,e));const d=Ne(.15,vc,R.cloth,16,10);d.scale(1.05,.55,1),d.translate(n.x,n.y-.06,n.z+.03),this.seatCover=this.add(d,t,e);{const _=[];for(let T=0;T<=40;T++){const C=Xc+(Z0-Xc)*T/40;for(let P=0;P<48;P++){const z=xc(C,P/48*Math.PI*2,1);_.push(z.x,C,z.z)}}_.push(0,Xc-.01,0,0,Z0+.006,0);const v=[];for(let T=0;T<40;T++)for(let C=0;C<48;C++){const P=(C+1)%48,z=T*48+C,N=T*48+P,I=z+48,O=N+48;v.push(z,N,I,N,O,I)}const y=1968,S=y+1;for(let T=0;T<48;T++){const C=(T+1)%48;v.push(y,C,T,S,1920+T,1920+C)}const E=new Te;if(E.setAttribute("position",new ne(_,3)),E.setIndex(v),E.computeVertexNormals(),E.attributes.normal.getZ(960)<0){for(let T=0;T<v.length;T+=3)[v[T+1],v[T+2]]=[v[T+2],v[T+1]];E.setIndex(v),E.computeVertexNormals()}this.add(pt(E,gc,R.cloth),s,e)}{const p=[],x=[],_=[],v=[];for(let S=0;S<=48;S++){const E=S/48*Math.PI*2+.001,b=xc(Ph+.012,E,1.035);p.push(b),x.push(re(b.x,0,b.z).normalize()),_.push(.013),v.push(.003)}this.add(mr(p,x,_,v,vc,R.cloth,1),s,e)}{const p=[],x=[];for(let S=0;S<=6;S++){const E=.405+.095*S/6,b=Wy(E);for(let T=0;T<=6;T++){const C=Ks((2*T/6-1)*b,E,-1,.0012);p.push(C.x,C.y,C.z)}}for(let S=0;S<6;S++)for(let E=0;E<6;E++){const b=S*7+E,T=b+1,C=b+6+1,P=C+1;x.push(b,C,T,T,C,P)}const y=new Te;y.setAttribute("position",new ne(p,3)),y.setIndex(x),y.computeVertexNormals(),s.add(new Ht(pt(y,wn,R.skin),ae(It.skin,0)))}for(const p of[-1,1]);this.add(Xy(-.085,.085,.44,.502,1,.003,gc,10,4),s,e),this.add(Yy([[0,.402],[0,.33],[0,.25],[0,.18],[0,Ph+.02]],-1,.0012,.0055,.0055,"#e9e6de",8e-4),s,e);{const p=[];for(const x of[.372,.305,.238,.172]){const _=Ks(0,x,-1,.0022),v=Ks(0,x,-1,.01),y=new Le(.0048,.0048,.0018,10);y.applyQuaternion(new qe().setFromUnitVectors(re(0,1,0),v.sub(_).normalize())),p.push(pt(y.translate(_.x,_.y,_.z),"#e4ddcc",R.plain))}s.add(new Ht(ue(p),ae(e,.5)))}{const p=[],x=(_,v,y,S,E,b=.0026)=>{const T=[],C=[],P=[],z=[];for(let N=0;N<=8;N++){const I=N/8,O=_+(y-_)*I,B=v+(S-v)*I,V=Ks(O,B,E,.0012);T.push(V),C.push(Ks(O,B,E,.01).sub(V).normalize()),P.push(b*Math.sin(Math.PI*(.08+.84*I))),z.push(5e-4)}p.push(mr(T,C,P,z,"#d5d8e2",R.cloth,1))};for(const _ of[-1,1])x(_*.05,.145,_*.06,.27,-1),x(_*.1,.14,_*.11,.24,-1),x(_*.02,.145,_*.03,.2,-1,.002),x(_*.04,.14,_*.05,.3,1),x(_*.095,.14,_*.1,.26,1);s.add(new Ht(ue(p),ae(e,0)))}for(const p of[-1,1]){const x=Mc(p),_=Ne(.058,gc,R.cloth,14,10);_.scale(1,.92,.95),this.fppKeep.push(this.add(_.translate(x.x-p*.006,x.y+.004,x.z),s,e));const v=new me;t.add(v),this.sleeves.push(v);const y=[re(.05,-.015,0),re(.061,0,0),re(.069,.04,0),re(.068,.08,0),re(.062,.11,0),re(.058,.125,0)].map(P=>new bt(P.x,P.y)),S=new il(y,20),E=S.attributes.position;for(let P=0;P<E.count;P++){const z=E.getX(P),N=E.getY(P),I=E.getZ(P),O=Math.atan2(z,I),B=1+.035*Math.cos(O*7)*He(0,.05,N)*He(.125,.07,N);E.setXYZ(P,z*B,N,I*B)}S.computeVertexNormals();const b=new Ht(pt(S,gc,R.cloth),ae(e,1,fn));v.add(b);const T=pt(new Cs(.058,.0075,6,20),"#ebe9e3",R.cloth);T.rotateX(Math.PI/2),T.translate(0,.122,0);const C=new Ht(T,ae(e,1));v.add(C),this.fppKeep.push(b,C)}{const p=new ao(s,[.036,.031,.028,.027],wn,R.skin,It.skin);p.mesh.geometry.scale(1,1,.92),p.set(re(0,.44,.012),re(0,.62,.006))}this.head.position.set(0,.646,-.01),this.head.scale.setScalar(Iy),this.head.name="riderHead",s.add(this.head);const m=new ni(1,72,54),M=m.attributes.position,g=new L;for(let p=0;p<M.count;p++)g.fromBufferAttribute(M,p).normalize(),g.multiplyScalar(tn(g)),M.setXYZ(p,g.x,g.y,g.z);this.add(pt(Y0(m),wn,R.skin),this.head,It.skin),this.buildFace(),this.buildHair(),this.buildLimbs(),this.drapeSkirt(0,0)}swayFringe(t,e,n){const s=this.sway,o=t>0?Math.min(t,.05):0;if(o===0)return;const r=this.head.rotation.y,a=this.head.rotation.x,c=(r-s.yaw)/o,l=(a-s.pitch)/o;s.yaw=r,s.pitch=a;const h=Math.sin(e*1.7)*.6+Math.sin(e*3.1+1.3)*.4,u=Rd(-c*.05,-.12,.12)+h*(.02+.004*n),f=Rd(.006*n+l*.03,0,.1)+(.5+.5*h)*.01;s.va+=(60*(u-s.a)-7*s.va)*o,s.a+=s.va*o,s.vl+=(60*(f-s.l)-7*s.vl)*o,s.l=Math.max(0,s.l+s.vl*o);for(const d of this.fringe){const m=Math.sin(e*4.3+d.ph)*.012*(.3+.1*n);qr.setFromAxisAngle(d.radial,(s.a+m)*d.gain*(d.long?1.4:1)),Pd.setFromAxisAngle(d.side,-s.l*d.gain),d.g.quaternion.copy(qr).multiply(Pd)}}buildFace(){const[n,s]=$o(.043,-.012),o=-1,r=(f,d,m,M,g)=>{const p=[],x=[],_=[];for(let v=0;v<f.length;v++){const y=ai(f[v],d[v]),S=yr(y,tn);p.push(y.clone().multiplyScalar(tn(y)).addScaledVector(S,M)),x.push(S),_.push(5e-4)}return mr(p,x,m,_,g,R.plain,1)},a=(f,d,m,M)=>{const g=[],p=[];for(const[x,_]of f){const[v,y]=$o(x,_);g.push(v),p.push(y)}return r(g,p,d,m,M)},c=(f,d,m,M,g=this.head)=>{const p=new Ht(f,Rh(d,m,M));return p.renderOrder=2,g.add(p),this.lenses.push(p),p},l=(f,d,m,M,g,p,x=0)=>{const[_,v]=$o(d,m);return c(Xr(f,_,v,M),g,p,x)},h=[.84,.58,.55];for(const f of[-1,1]){const d=f*n,m=new me,M=ai(d,s),g=tn(M),p=M.clone().multiplyScalar(g);m.position.copy(p),this.head.add(m),this.eyes.push(m);const x=G=>G.translate(-p.x,-p.y,-p.z),_=.0185/g,v=.0138/g,y=.02*v,S=G=>v*Math.pow(Math.max(0,1-(G/_)**2),.52)+y*(G/_)-.04*v*(G/_)**3,E=G=>-.86*v*Math.pow(Math.max(0,1-(G/_)**2),.62)+y*(G/_),b=(G,J,tt)=>{const Rt=ai(d+f*G,s+J);return Rt.clone().multiplyScalar(tn(Rt)).addScaledVector(yr(Rt,tn),tt).sub(p)},T=(G,J,tt,Rt,wt,Pt,se)=>{const dt=[b(G,J,wt)];for(let Lt=0;Lt<=28;Lt++){const Vt=Lt/28*Math.PI*2;let Wt=G+Math.cos(Vt)*tt,le=J+Math.sin(Vt)*Rt;se&&(Wt=Math.max(-_*.985,Math.min(_*.985,Wt)),le=Math.min(S(Wt),Math.max(E(Wt),le))),dt.push(b(Wt,le,wt))}const mt=new Te().setFromPoints(dt),gt=[];for(let Lt=1;Lt<=28;Lt++)gt.push(0,Lt,Lt+1);mt.setIndex(gt),mt.computeVertexNormals();const _t=mt.attributes.normal;if(re(_t.getX(0),_t.getY(0),_t.getZ(0)).dot(M)<0){for(let Lt=0;Lt<gt.length;Lt+=3)[gt[Lt+1],gt[Lt+2]]=[gt[Lt+2],gt[Lt+1]];mt.setIndex(gt),mt.computeVertexNormals()}return pt(mt,Pt,R.plain)};let C=3;const P=G=>{const J=G.attributes.color,tt=new Ht(G,Rh([J.getX(0),J.getY(0),J.getZ(0)],1,5));return tt.renderOrder=C++,m.add(tt),this.lenses.push(tt),tt};P(T(0,0,_,v*1.6,8e-4,"#fbf7f2",!0));const z=-.04*_,N=.02*v,I=.55*_,O=1.06*v;P(T(z,N,I,O,.0018,"#6a391d",!0)),P(T(z,N-.3*v,I*.8,O*.55,.0022,"#a8683a",!0)),P(T(z,N-.42*v,I*.5,O*.3,.0025,"#cf9255",!0)),P(T(z,N+.02*v,I*.46,O*.52,.0028,"#23120c",!0)),P(T(z,N+.62*v,I*1.05,O*.5,.003,"#3a1f15",!0));{const G=[],J=[],tt=[];for(let se=0;se<=16;se++){const ft=-_+2*_*se/16,dt=S(ft),mt=E(ft),gt=b(ft,dt,.0034),_t=b(ft,dt-.5*(dt-mt),.0034);G.push(gt.x,gt.y,gt.z,_t.x,_t.y,_t.z),J.push(se/16,1,se/16,0),se<16&&tt.push(se*2,se*2+1,se*2+2,se*2+1,se*2+3,se*2+2)}const wt=new Te;wt.setAttribute("position",new ne(G,3)),wt.setAttribute("uv",new ne(J,2)),wt.setIndex(tt);const Pt=new Ht(wt,Rh([.25,.12,.1],.45,4));Pt.material.side=fn,Pt.renderOrder=2,m.add(Pt),this.lenses.push(Pt)}P(T(z-.22*_,N+.34*v,.15*_,.24*v,.0042,"#ffffff",!1)),P(T(z+.2*_,N-.4*v,.065*_,.065*_,.0042,"#fff6ee",!1));const B=[],V=[],rt=[];for(let G=0;G<=14;G++){const J=_*(-.98+G/14*1.98);B.push(d+f*J),V.push(s+S(J)+.06*v);const tt=G/14;rt.push(8e-4+.0026*Math.pow(tt,1.5))}B.push(d+f*_*1.08),V.push(s+y+.22*v),rt.push(7e-4),m.add(new Ht(x(r(B,V,rt,.0036,"#1e120e")),ae(It.eye,o)));const Q=[],j=[],lt=[];for(let G=0;G<=6;G++){const J=_*(.95-G/6*.95);Q.push(d+f*J),j.push(s+E(J)-.07*v),lt.push(5e-4*(1-G/7)+15e-5)}m.add(new Ht(x(r(Q,j,lt,.002,"#8a5a48")),ae(It.eye,o))),c(x(Xr(new Li(1,20).scale(.017,.0055,1),d+f*.1*_,s+y*.5+1.5*v,.0012)),[.88,.56,.48],.3,0,m);const Et=[],W=[],at=[];for(let G=0;G<=8;G++){const J=_*(-.55+G/8*1.4);Et.push(d+f*J),W.push(s+S(J)+.42*v),at.push(6e-4*Math.sin(Math.PI*(G/8))+12e-5)}m.add(new Ht(x(r(Et,W,at,.0018,"#8e5e50")),ae(It.eye,o)));const xt=[],Tt=[];for(let G=0;G<=10;G++){const J=G/10;xt.push([f*(.02+.047*J),-.012+.0265+.0045*Math.sin(Math.PI*(.2+.75*J))-.004*J*J]),Tt.push(.0011*(1-.7*Math.pow(J,1.4))*(.6+.4*He(0,.25,J)))}this.head.add(new Ht(a(xt,Tt,.0028,"#4b3128"),ae(It.eye,o))),l(new Li(1,24).scale(.015,.0068,1),f*.05,-.012-.027,.0012,[.96,.54,.52],.38);for(let G=0;G<3;G++){const J=f*(.044+.0055*G),tt=-.012-.027;this.head.add(new Ht(a([[J-f*.0016,tt-.0028],[J+f*.0016,tt+.0028]],[3e-4,3e-4],.0016,"#eea39a"),ae(It.eye,o)))}l(new Zn(.03,.06,4,6),f*.074,-.05,.001,h,.28)}c(Xr(new Li(1,24).scale(.035,.03,1),0,-1.2,.0012),h,.5,0),l(new Li(1,28).scale(.06,.04,1),0,-.058,9e-4,[.97,.7,.62],.16),c(Xr(new Zn(.17,.05,16,6),0,.4,.0011),h,.62,2);const u=a([[-.0045,-.036],[-.0055,-.043],[-.0035,-.048]],[35e-5,6e-4,3e-4],.001,"#d59a88");this.head.add(new Ht(u,ae(It.eye,o))),l(new Li(1,16).scale(.0045,.0017,1),5e-4,-.0505,9e-4,[.82,.5,.46],.35),l(new Li(1,16).scale(.0022,.008,1),.004,-.03,.0012,[1,.97,.94],.35);{const f=[],d=[];for(let m=0;m<=12;m++){const M=-1+m/12*2;f.push([M*.0125,-.0685-.0016*(1-M*M)+.0024*Math.pow(M,4)]),d.push(6e-4*(1-.55*M*M)+18e-5)}this.head.add(new Ht(a(f,d,.0012,"#8a4038"),ae(It.eye,o))),l(new Li(1,16).scale(.0065,.0022,1),0,-.0725,9e-4,[.92,.5,.48],.32)}this.buildEars(),this.buildGlasses(.043,-.012)}buildEars(){for(const t of[-1,1]){const[s,o,r]=q0(-.021),a=(o+r)/2,c=(.012-(r-o)/2)/a,l=t*s*Math.sqrt(Math.max(0,1-c*c))*.965,h=Ne(1,wn,R.skin,14,10),u=h.attributes.position;for(let d=0;d<u.count;d++){let m=u.getX(d),M=u.getY(d),g=u.getZ(d);const p=.75+.25*He(-1,.4,M);m*t>0&&(m*=.35+.65*m*m),u.setXYZ(d,m*.0075,M*.025,g*.0155*p)}h.computeVertexNormals(),h.rotateX(.2),h.rotateY(t*-.35),h.translate(l+t*.0035,-.021,.012),this.add(h,this.head,It.skin);const f=Ne(1,"#ebbba6",R.skin,10,8);f.scale(.0022,.014,.008),f.rotateX(.2),f.rotateY(t*-.35),f.translate(l+t*.0085,-.021-.001,.012-.001),this.head.add(new Ht(f,ae(It.skin,0)))}}buildGlasses(t,e){const n="#111111",s="#56606c",d=(P,z,N,I,O,B)=>(P.moveTo(z+B,N),P.lineTo(I-B,N),P.quadraticCurveTo(I,N,I,N+B),P.lineTo(I,O-B),P.quadraticCurveTo(I,O,I-B,O),P.lineTo(z+B,O),P.quadraticCurveTo(z,O,z,O-B),P.lineTo(z,N+B),P.quadraticCurveTo(z,N,z+B,N),P),m=[],M=P=>P.length()-tn(P.clone().normalize()),g=(P,z)=>{const N=P.clone().normalize(),I=tn(N)+z;return P.length()<I?N.multiplyScalar(I):P},p=[];for(const P of[-1,1]){const[z,N]=$o(P*(t+.001),e+.001),I=ai(z,N),O=ai(P*.44,-.04),B=re(0,1,0).cross(O).normalize(),V=O.clone().cross(B).normalize(),rt=I.clone().multiplyScalar(tn(I)),Q=[];for(let dt=0;dt<=8;dt++)for(let mt=0;mt<=4;mt++)Q.push([(-.5+dt/8)*(.048+2*.0016),-.031/2-.0016+mt/4*(.031+.0021+.0016)]);for(let dt=0;dt<12;dt++){let mt=1/0;for(const[gt,_t]of Q)mt=Math.min(mt,M(rt.clone().addScaledVector(B,gt).addScaledVector(V,_t).addScaledVector(O,-.0021/2)));if(Math.abs(mt-.0056)<2e-4)break;rt.addScaledVector(O,.0056-mt)}const j=new ge().makeBasis(B,V,O).setPosition(rt),lt=d(new Wi,-.048/2-.0016,-.031/2-.0016,.048/2+.0016,.031/2+.0021,.0076+.0016);lt.holes.push(d(new nl,-.048/2,-.031/2,.048/2,.031/2,.0076));const Et=new Hi(lt,{depth:.0021,bevelEnabled:!1,curveSegments:6});Et.translate(0,0,-.0021/2),m.push(pt(Et,n,R.lacquer).applyMatrix4(j));const W=-P*.048*.18,at=new Hi(d(new Wi,W-.048*.14,.031/2+.0021*.35,W+.048*.14,.031/2+.0021*.7,5e-4),{depth:4e-4,bevelEnabled:!1,curveSegments:2});at.translate(0,0,.0021/2),m.push(pt(at,s,R.lacquer).applyMatrix4(j));const xt=new Tl(d(new Wi,-.048/2,-.031/2,.048/2,.031/2,.0076),6),Tt=xt.attributes.position,G=xt.attributes.uv;for(let dt=0;dt<Tt.count;dt++)G.setXY(dt,Tt.getX(dt)/.048+.5,Tt.getY(dt)/.031+.5);const J=new Ht(xt.applyMatrix4(j),Qy());J.renderOrder=12,this.head.add(J),this.lenses.push(J),p.push(re(P*(.048/2+.0016*.4),.031/2-.004,0).applyMatrix4(j));const tt=re(-P*(.048/2+.0016*.5),.031/2-.002,-.0021/2).applyMatrix4(j),[Rt]=q0(e+.006),wt=g(re(P*(Rt+.002),e+.004,.006),.0022),Pt=g(re(P*(Rt-.008),e-.016,.022),5e-4);let se=tt;const ft=[];for(let dt=1;dt<=8;dt++)ft.push(g(tt.clone().lerp(wt,dt/8),.0022));ft.push(wt.clone().lerp(Pt,.5).add(re(P*.001,.001,0)),Pt);for(const dt of ft)m.push(Ee(se,dt,.0011,n,R.lacquer,6)),se=dt}const[x,_]=p,[v,y]=$o(0,e+.001),S=ai(v,y),E=S.clone().multiplyScalar(tn(S)+.0016),b=x.clone().lerp(E,.5).add(re(0,.0012,0)),T=_.clone().lerp(E,.5).add(re(0,.0012,0));m.push(Ee(x,b,9e-4,n,R.lacquer,6),Ee(b,E,9e-4,n,R.lacquer,6),Ee(E,T,9e-4,n,R.lacquer,6),Ee(T,_,9e-4,n,R.lacquer,6));const C=new Ht(ue(m),ae(It.eye,-1));this.head.add(C),this.lenses.push(C)}buildHair(){const n=[];for(let v=0;v<44;v++){const y=-Math.PI+v/44*Math.PI*2,S=Es(y);for(let E=0;E<14;E++){const b=E===0?S:S+.05+(Math.PI/2-.03-S-.05)*((E-1)/13),T=ai(y,b),C=T.clone().multiplyScalar(tn(T)+(E===0?-.005:K0(T)));n.push(C.x,C.y,C.z)}}const s=re(0,1,0),o=s.clone().multiplyScalar(tn(s)+pr(s));n.push(o.x,o.y,o.z);const r=[];for(let v=0;v<44;v++){const y=(v+1)%44;for(let S=0;S<13;S++){const E=v*14+S,b=y*14+S,T=E+1,C=b+1;r.push(E,T,b,b,T,C)}r.push(v*14+14-1,616,y*14+14-1)}const a=new Te;a.setAttribute("position",new ne(n,3)),a.setIndex(r),a.computeVertexNormals(),this.add(pt(a,gl,R.hair),this.head,It.hair);const c=.1,l=v=>{const y=Math.sin(v*127.1+311.7)*43758.5453;return y-Math.floor(y)},h=[],u=27;for(let v=0;v<u;v++){const y=-1+2*v/(u-1),S=y*.084+(l(v)-.5)*.004,E=He(.55,1,Math.abs(y)),b=.025-.02*l(v+7)-(v%4===1?.013:0)-.03*E,T=.0045+.0035*l(v+3)+.002*(1-E);h.push([S,b,T,.05*y*(.5+.5*Math.abs(y))+(l(v+11)-.5)*.02,.0012+.003*E])}for(const[v,y]of[[c*.4,.05],[-.07,.045],[.07,.045],[-.035,.052],[.035,.052],[0,.056]])h.push([v,y,.018,.02*Math.sign(v),0]);h.forEach(([v,y,S,E,b],T)=>{const[C,P]=$o(v,y),z=c+(C-c)*.55,N=1.2-.12*Math.abs(C-c),I=er(z,N,C,P,S,.0042,E,b,!1,14),O=ai(z,N),B=O.clone().multiplyScalar(tn(O)+pr(O)),V=new me;V.position.copy(B),this.head.add(V),V.add(new Ht(I.translate(-B.x,-B.y,-B.z),ae(It.hair,.3))),this.fringe.push({g:V,radial:O,side:re(0,1,0).cross(O).normalize(),gain:.75+.5*Math.abs(Math.sin(T*2.7)),ph:T*1.37,long:b>.003?1:0})});const f=-.44;{const v=[];for(let y=0;y<13;y++){const S=Math.PI+(y-6)*.26;v.push(er(S,1.3-.03*Math.abs(y-6),Math.PI+(y-6)*.03,f+.06,.032,.006,.03*Math.sin(y*2.1),0,!0,12))}for(let y=0;y<9;y++){const S=(y-4)*.2;v.push(er(Math.PI+S*2.6,Es(Math.PI+S*2.6)+.1,Math.PI+S*.15,f-.03,.026,.007,0,0,!0,9))}for(const y of[-1,1])for(let S=0;S<4;S++){const E=y*(1.15+S*.22);v.push(er(E,.72-S*.1,y*(Math.PI-.1-.03*S),f+.02*S,.024,.008,y*.05,0,!0,12))}for(const y of[-1,1])for(let S=0;S<6;S++){const E=.14+S*.07;v.push(er(y*(1.2+.03*S),E,y*(Math.PI-.12-.02*S),f+.01*S,.014+.004*(S%2),.0045,y*(.02-.12*(1-S/5)),0,!0,14))}for(const y of[-1,1])for(let S=0;S<6;S++){const E=y*(1.95+S*.2);v.push(er(E,Es(E)+.26,E+y*.04,Es(E)-.07-.03*(S%2),.011,.004,y*.03,0,!0,8))}this.head.add(new Ht(ue(v),ae(It.hair,.3)))}for(const v of[-1,1])[[1.02,.95,1.2,.14,Ii-.004,.0105,-.004,0],[1.12,.92,1.3,.1,Ii+.01,.0095,0,.002],[1.22,.9,1.4,.08,Ii-.01,.008,.004,-.002],[.98,.95,1.14,.18,Ii+.026,.0055,-.006,.003],[1.3,.86,1.46,.06,Ii+.018,.007,.007,.001],[1.16,.9,1.34,.05,Ii-.02,.005,.002,.003],[1.34,.8,1.46,.04,Ii+.012,.012,.004,-.003],[1.42,.74,1.52,.02,Ii+.028,.011,.006,-.004]].forEach(([y,S,E,b,T,C,P,z],N)=>{const I=ai(v*y,S),O=I.clone().multiplyScalar(tn(I)+pr(I)),B=new me;B.position.copy(O),this.head.add(B),B.add(new Ht(By(v*y,S,v*E,b,T,C*1.6,P*.5,z).translate(-O.x,-O.y,-O.z),ae(It.hair,.3))),this.fringe.push({g:B,radial:I,side:re(0,1,0).cross(I).normalize(),gain:.5+.2*N,ph:2.1+N*1.9+v,long:1})});const d=ai(Math.PI,f),m=d.clone().multiplyScalar(tn(d)+K0(d)+.006),M=(v,y,S,E,b)=>{const T=[new bt(5e-4,-S-y*.8),new bt(y*.75,-S-y*.55),new bt(y,-S),new bt((v+y)*.54,-S*.5),new bt(v,0),new bt(v*.7,v*.55),new bt(5e-4,v*.75)],C=new il(T,20),P=C.attributes.position;for(let z=0;z<P.count;z++){const N=P.getX(z),I=P.getY(z),O=P.getZ(z),B=Math.atan2(N,O),V=1+.16*Math.cos(E*B+I/Math.max(S,.001)*b);P.setXYZ(z,N*V,I,O*V*.85)}return pt(Y0(C),gl,R.hair)},g=(v,y,S,E,b,T)=>{for(let C=0;C<S.length;C++){const P=new me;C===0?P.position.copy(y):P.position.set(0,-S[C-1],0),v.add(P),P.add(new Ht(M(E[C],b[C],S[C],T,.9),ae(It.hair,.4))),this.pony.push(P),this.ponyLen.push(S[C]),v=P}};g(this.head,m,[.05,.062,.064,.062,.058,.052,.048],[.019,.029,.03,.028,.024,.018,.011],[.029,.03,.028,.024,.018,.011,.002],5),g(this.pony[3],re(.012,-.012,.011),[.05,.05,.046,.042],[.011,.011,.009,.006],[.011,.009,.006,.001],3);const p=this.pony[0],x=pt(new Cs(.023,.0115,8,22),"#c23a3c",R.cloth),_=x.attributes.position;for(let v=0;v<_.count;v++){const y=_.getX(v),S=_.getY(v),E=_.getZ(v),b=Math.atan2(S,y),T=1+.18*Math.sin(b*9);_.setXYZ(v,y*(1+.06*Math.sin(b*9)),S*(1+.06*Math.sin(b*9)),E*T)}x.computeVertexNormals(),x.rotateX(Math.PI/2),this.add(x.translate(0,-.006,0),p,It.flower)}buildLimbs(){const t=this.body,e=It.rider;for(let n=0;n<2;n++){this.thigh.push(new ao(t,[.088,.084,.076,.066,.058],wn,R.skin,It.skin)),this.shin.push(new ao(t,[.055,.06,.061,.055,.045,.037,.032],wn,R.skin,It.skin)),this.socks.push(new ao(t,[.036,.0375,.039,.0395],Ly,R.cloth,e)),this.upperArm.push(new ao(t,[.05,.048,.044,.039,.036],wn,R.skin,It.skin)),this.foreArm.push(new ao(t,[.035,.038,.036,.031,.026,.024],wn,R.skin,It.skin));const s=ea(Ne(.058,wn,R.skin,14,10),It.skin),o=ea(Ne(.036,wn,R.skin,12,8),It.skin),r=ea(Hy(),e);t.add(s,o,r),this.knees.push(s),this.elbows.push(o),this.feet.push(r)}for(let n=0;n<2;n++){const s=n===0?1:-1,o=new me,r=[];r.push(k(Ne(.025,wn,R.skin,10,6),0,0,0));const a=Ne(1,wn,R.skin,14,10);a.scale(.02,.044,.036),r.push(a.translate(0,-.042,0));const c=Ne(1,wn,R.skin,12,8);c.scale(.017,.036,.032),c.rotateX(-.3),r.push(c.translate(-s*.006,-.088,-.006));const l=Ne(1,wn,R.skin,10,6);l.scale(.015,.018,.028),r.push(l.translate(-s*.011,-.116,-.012));const h=Ne(1,wn,R.skin,10,6);h.scale(.012,.028,.013),h.rotateX(.35),h.rotateZ(s*.25),r.push(h.translate(-s*.01,-.05,-.034));for(const u of r)this.add(u,o,It.skin);o.visible=!1,t.add(o),this.walkHands.push(o)}}drapeSkirt(t,e,n=0,s=[0,0,0]){const o=this.skirtGeo,r=o.attributes.position,a=Cd*2,[c,l,h]=s,u=n>0?Math.min(1.3,(.25*c+.55*h)*n+Math.min(t/8,1.3)*(1-n)):Math.min(t/8,1.3),f=this.torso.quaternion,d=this.torso.position,m=$y.set(0,-.3,-1).normalize(),M=t_.set(0,-1,.32).normalize(),g=new L,p=new L,x=new L,_=xs-2;for(let v=0;v<=a;v++){const y=v/a*Math.PI*2,S=Math.cos(y),E=(1-S)/2,b=v%2?.94:1;for(let N=0;N<2;N++){const I=xc(N===0?Ph:Lh,y,N===0?1.035:1.1*(.97+.03*b));I.applyQuaternion(f).add(d),r.setXYZ(N*(a+1)+v,I.x,I.y,I.z),N===1&&x.copy(I)}p.set(Math.sin(y),0,S).applyQuaternion(f),p.y=0,p.normalize(),g.copy(M).lerp(m,He(.25,.85,E)).normalize().lerp(e_.set(0,-1,0),n).normalize();const T=Math.abs(Math.sin(y)),C=(.34+.12*E+.06*T)*(1-n)+.5*n,P=(.35+.35*E)*(1-n),z=(.1+.02*(1-E))*b*(1-.1*n)+.015*u;for(let N=2;N<xs;N++){const I=(N-1)/_,O=Math.sin(e*8+y*3+N*.7)*.01*u*I*I,B=.05*u*I*I*(1-E)*(1-n)+(.04*c+.06*h)*I*I*n,V=(Math.sin(l-I*.8)*.02*c+Math.sin(e*2.1+y)*.004)*I*I*n,rt=C*(I-P*I*I/2),Q=C*P*I*I/2;if(Qn.copy(x).addScaledVector(p,z*Math.pow(I,.8)).addScaledVector(g,rt),Qn.y-=Q,Qn.x+=Math.sin(y)*O+V,Qn.y+=O*.6,Qn.z+=S*O+B,n>.5)for(let j=0;j<this.thighA.length*2;j++){const lt=j<2?this.thighA[j]:this.shinA[j-2],Et=j<2?this.thighB[j]:this.shinB[j-2];if(!lt||!Et)continue;$i.subVectors(Et,lt);const W=Math.min(1,Math.max(0,Ms.subVectors(Qn,lt).dot($i)/($i.lengthSq()+1e-6)));$i.multiplyScalar(W).add(lt),Ms.subVectors(Qn,$i),Ms.y=0;const at=Ms.length(),xt=j<2?.112:.075;at<xt&&at>1e-5&&Qn.addScaledVector(Ms,(xt-at)/at)}if(n<1&&this.thighA.length===2){const j=He(.28,.7,E)*(1-n);if(j>0){const lt=Math.sin(y);_c.set(1,0,0).applyQuaternion(f);const Et=(this.thighA[0].x-d.x)*_c.x+(this.thighA[0].z-d.z)*_c.z>0==lt>0?0:1,W=this.thighA[Et],at=this.thighB[Et];Gs.subVectors(at,W);const xt=Gs.length();Gs.divideScalar(xt),Dh.set(0,1,0).addScaledVector(Gs,-Gs.y).normalize(),Yr.crossVectors(Gs,Dh).normalize(),Yr.dot(_c)*lt<0&&Yr.negate();const Tt=-1.15+2.55*Math.min(1,Math.abs(lt)/.92),G=.56,J=Math.min(I/G,1),tt=.088-.03*J+.017+.005*b;if(bs.copy(W).addScaledVector(Gs,xt*(J*1.03)).addScaledVector(Dh,Math.cos(Tt)*tt).addScaledVector(Yr,Math.sin(Tt)*tt),I>G){const Rt=(I-G)/(1-G);bs.y-=.27*Rt,bs.addScaledVector(Gs,.035*Rt*(1-Rt*.5)),bs.addScaledVector(Yr,Math.max(0,Math.sin(Tt))*.03*Rt)}bs.lerp(x,1-He(0,.3,I)),bs.x+=Math.sin(y)*O,bs.y+=O*.5,bs.z+=S*O,Qn.lerp(bs,j)}for(let lt=0;lt<2;lt++)for(let Et=0;Et<4;Et++){const W=Et<2?this.thighA[Et]:this.shinA[Et-2],at=Et<2?this.thighB[Et]:this.shinB[Et-2];if(!W||!at)continue;$i.subVectors(at,W);const xt=Math.min(1,Math.max(0,Ms.subVectors(Qn,W).dot($i)/($i.lengthSq()+1e-6))),Tt=(Et<2?.088-.03*xt+.016:.062-.02*xt+.012)*(1-n);$i.multiplyScalar(xt).add(W),Ms.subVectors(Qn,$i);const G=Ms.length();G<Tt&&G>1e-5&&Qn.addScaledVector(Ms,(Tt-G)/G)}}r.setXYZ(N*(a+1)+v,Qn.x,Qn.y,Qn.z)}}r.needsUpdate=!0,o.computeVertexNormals()}setFirstPerson(t,e=t){if(e&&=t,t===this.fppOn&&e===this.fppArms)return;this.fppOn=t,this.fppArms=e;const n=s=>s.traverse(o=>{o.layers.enable(Aa),t?o.layers.disable(0):o.layers.enable(0)});n(this.torso);for(const s of[...this.thigh,...this.shin,...this.socks,...this.shortLegs])n(s.mesh);for(const s of[...this.knees,...this.feet])n(s);for(const s of this.upperArm)n(s.mesh);for(const s of this.elbows)n(s);if(e)for(const s of[...this.fppKeep,...this.elbows,...this.upperArm.map(o=>o.mesh)])s.traverse(o=>o.layers.enable(0))}fppOn=!1;fppArms=!1;fppKeep=[];sleeves=[];setSkirtHidden(t){for(const e of[this.skirt,this.seatCover,this.skirtCap,this.pelvis])t?e.layers.disable(0):e.layers.enable(0)}seatCover;eyeWorld(t){return this.head.updateWorldMatrix(!0,!1),t.set(0,-.003,-.061).applyMatrix4(this.head.matrixWorld)}headWorld(t){return this.head.updateWorldMatrix(!0,!1),t.set(0,0,0).applyMatrix4(this.head.matrixWorld)}update(t,e,n){this.bike.crankHold!==null&&(e={...e,crank:this.bike.crankHold}),this.lean.rotation.z=e.lean,this.bike.update(t,e);const s=n?Math.min(1,Math.max(0,n.blend)):0;this.setOnFoot(s>0),this.root.updateMatrixWorld(!0);const o=this.poseA;this.ridePose(e,o);let r=0,a=[0,0,0];if(n&&s>0){this.walker.updateMatrixWorld(!0);const l=i_.copy(this.walker.matrixWorld).invert().multiply(this.lean.matrixWorld);qr.setFromRotationMatrix(l),o.torsoP.applyMatrix4(l),o.torsoQ.premultiply(qr);for(let g=0;g<2;g++)o.hip[g].applyMatrix4(l),o.ankle[g].applyMatrix4(l),o.wrist[g].applyMatrix4(l),o.kneePole[g].transformDirection(l),o.elbowPole[g].transformDirection(l),o.footQ[g].premultiply(qr);const h=this.poseB;this.walkPose(n,h);const u=n.side>0?1:0,f=He(0,.45,s),d=He(.35,1,s),m=He(.12,.82,s),M=He(.05,.62,s);o.torsoP.lerp(h.torsoP,m),o.torsoQ.slerp(h.torsoQ,m),o.head.lerp(h.head,m);for(let g=0;g<o.ponyX.length;g++)o.ponyX[g]+=(h.ponyX[g]-o.ponyX[g])*m,o.ponyZ[g]+=(h.ponyZ[g]-o.ponyZ[g])*m;for(let g=0;g<2;g++)o.legL[g]+=(h.legL[g]-o.legL[g])*m;for(let g=0;g<2;g++){const p=g===u?f:d;o.hip[g].lerp(h.hip[g],m),g===u||p<=0||p>=1?(o.ankle[g].lerp(h.ankle[g],p),g===u&&(o.ankle[g].y+=Math.sin(Math.PI*p)*.05)):(Ci.copy(o.ankle[g]).add(h.ankle[g]).multiplyScalar(.5),Ci.y+=.62,Ci.z-=.12,Ws.copy(o.ankle[g]),o.ankle[g].copy(Ws.multiplyScalar((1-p)*(1-p))).addScaledVector(Ci,2*p*(1-p)).addScaledVector(h.ankle[g],p*p)),o.kneePole[g].lerp(h.kneePole[g],p).normalize(),o.footQ[g].slerp(h.footQ[g],p),o.wrist[g].lerp(h.wrist[g],M),o.elbowPole[g].lerp(h.elbowPole[g],M).normalize();for(let x=0;x<2;x++)o.armL[g][x]+=(h.armL[g][x]-o.armL[g][x])*M}r=m,a=[Math.min(1,n.speed/1.1),n.phase,n.run]}this.standK=r,this.springPony(o,t),this.applyPose(o),this.ponyOffBack(),this.seatCover.visible=s===0&&!this.fppArms;for(const l of this.lenses)l.layers.mask=this.fppOn?0:1;this.drapeSkirt(n&&s>0?n.speed:e.speed,e.time,r,a),this.pelvis.position.copy(o.torsoP).add(Ci.set(0,-.07,.005));for(let l=0;l<2;l++)this.shortLegs[l].set(this.thighA[l].clone().add(Ci.set(0,.02,0)),Ws.copy(this.thighA[l]).lerp(this.thighB[l],.16));this.blinkT-=t,this.blinkT<=0&&this.blinkK<0&&(this.blinkK=0,this.blinkT=2.4+Math.random()*3.2);let c=0;this.blinkK>=0&&(this.blinkK+=t/.15,c=Math.sin(Math.PI*Math.min(1,this.blinkK)),this.blinkK>=1&&(this.blinkK=-1));for(const l of this.eyes)l.scale.y=1-.9*c;this.swayFringe(t,e.time,n&&s>0?n.speed:e.speed);{const l=this.bq,h=Math.abs(e.speed),u=-.05-Math.min(h,8)*.018+Math.sin(e.time*2.1)*.03*Math.min(1,h/3),f=-e.steer*.25+Math.sin(e.time*3.3+1)*.025*Math.min(1,h/3),d=Math.min(t,1/30);l.vx+=((u-l.x)*90-l.vx*7)*d,l.vz+=((f-l.z)*90-l.vz*7)*d,l.x+=l.vx*d,l.z+=l.vz*d,this.bouquet.rotation.set(l.x,0,l.z)}}get standing(){return this.standK}setOnFoot(t){if(t!==this.onFoot){this.onFoot=t,(t?this.walker:this.lean).add(this.body);for(const e of this.gripHands)e.visible=!t;for(const e of this.walkHands)e.visible=t;this.walkShadow.visible=t}}ridePose(t,e){const n=Math.sin(t.crank*2)*.008*t.pedaling;e.torsoP.set(0,mn.y+.1+n,mn.z-.02),e.torsoQ.setFromEuler(yc.set(-.28-Math.min(t.speed/12,1)*.08,0,Math.sin(t.crank)*.025*t.pedaling,"XYZ")),e.head.set(.14+Math.sin(t.time*.21)*.04,Math.sin(t.time*.37)*.12+Math.sin(t.time*.13)*.1,-t.lean*.5);const s=Math.min(t.speed/8,1.2);for(let r=0;r<e.ponyX.length;r++){const a=Math.sin(t.time*3.6-r*.9)*.07*(.4+s);e.ponyX[r]=(r===0?-e.head.x-.22-s*.22:-.05-s*.08)+a,e.ponyZ[r]=Math.sin(t.time*2.4-r*1.1)*.09*(.4+s)+(r===0?t.steer*.3+t.lean*.35:0)}const o=Ws.set(0,mn.y+.035,mn.z-.03);e.legL[0]=.43,e.legL[1]=.42;for(let r=0;r<2;r++){const a=r===0?1:-1,c=t.crank+(r===0?0:Math.PI);e.ankle[r].set(a*.14,Ri.y-Math.cos(c)*la+.06,Ri.z+Math.sin(c)*la+.03),e.hip[r].copy(o).add(Ci.set(a*.085,0,0)),e.kneePole[r].set(a*.12,.4,-1).normalize(),e.footQ[r].setFromEuler(yc.set(-.15+Math.sin(c)*.25,0,0,"XYZ"));const l=Mc(a).applyQuaternion(e.torsoQ).add(e.torsoP);e.wrist[r].copy(this.wrists[r]).applyMatrix4(this.steer.matrix);const h=l.distanceTo(e.wrist[r])/(2*Math.cos(9*Math.PI/180));e.armL[r][0]=h*1.04,e.armL[r][1]=h*.96,e.elbowPole[r].set(a*.45,-.8,.45).normalize()}}walkPose(t,e){const n=Math.min(1,t.speed/1.1),s=t.run,o=t.phase,r=t.time,a=Am(s),c=Cm(s)*n,l=(.07+.1*s)*n,h=bc[0]+bc[1],u=h*(.99-.05*s);let f=.07+h*.99;const d=[0,0];for(let x=0;x<2;x++){const _=x===0?1:-1,v=Jy(o/(Math.PI*2)+(x===0?0:.5));d[x]=v;let y,S,E;if(v<a){const T=v/a;y=-c+2*c*T,S=.035*He(.72,1,T)*n,E=(.22*(1-He(0,.18,T))-.5*He(.7,1,T))*n}else{const T=(v-a)/(1-a),C=T*T*(3-2*T);y=c-2*c*C+.13*s*n*Math.sin(Math.PI*T),S=l*Math.sin(Math.PI*T)+.035*(1-He(0,.3,T))*n,E=(-.5+.72*C)*n}y+=(x===0?-.05:.02)*(1-n),e.ankle[x].set(_*(.1-.015*s),.07+S,y),e.footQ[x].setFromEuler(yc.set(E,_*.14*(1-n),0,"YXZ"));const b=e.ankle[x].x-_*.085;f=Math.min(f,e.ankle[x].y+Math.sqrt(Math.max(0,u*u-y*y-b*b)))}const m=Math.sin(r*1.8)*.0035*(1-n),M=-(.02+.035*n+.13*s),g=-.07*n*Math.cos(o)*(1-.3*s),p=-.015*n*Math.cos(o-1.9)-Math.max(-.1,Math.min(.1,t.turn*t.speed*.03));e.torsoP.set(.012*n*Math.cos(o-1.9),f+.065+m+.015*s*n,0),e.torsoQ.setFromEuler(yc.set(M,g,p,"YXZ")),e.head.set(-M*.8-.03+t.lookUp,t.look-g*.8,-p*.6+.035*Math.sin(r*.31)*(1-n));for(let x=0;x<e.ponyX.length;x++){const _=Math.sin(2*o-x*.9)*.05*n+Math.sin(r*1.4-x*.8)*.025;e.ponyX[x]=(x===0?-(M+e.head.x)-.14-.08*n-.12*s:-.03-.05*s)+_,e.ponyZ[x]=Math.sin(o-x*.8)*.06*n+Math.sin(r*1.9-x*1.1)*.03}e.legL[0]=bc[0],e.legL[1]=bc[1];for(let x=0;x<2;x++){const _=x===0?1:-1;e.hip[x].copy(e.torsoP).add(Ci.set(_*.085,-.065,0)),e.kneePole[x].set(_*.08,.05,-1).normalize();const v=Mc(_).applyQuaternion(e.torsoQ).add(e.torsoP),S=n*(.15+.05*s)*Math.cos(2*Math.PI*d[x]),E=(1-n)*(1-s),b=Ci.set(_*(.105+.01*Math.sin(r*.9+x*1.7)*E),-.47+Math.max(0,-S)*.25+.006*Math.sin(r*1.3+x)*E,.025+S+.008*Math.sin(r*.7+x*2.3)*E),T=Ws.set(_*.01,-.3,-.08+S*1.3);e.wrist[x].copy(b).lerp(T,s).add(v),e.elbowPole[x].set(_*(.3+.2*s),-.2*s,1).normalize(),e.armL[x][0]=.27,e.armL[x][1]=.255}}springPony(t,e){const n=Math.min(Math.max(e,0),.05);if(this.ponyS||(this.ponyS=t.ponyX.map((s,o)=>({x:s,vx:0,z:t.ponyZ[o],vz:0}))),n!==0)for(let s=0;s<t.ponyX.length;s++){const o=this.ponyS[s],a=140/(1+.45*(s<7?s:s-4)),c=2*Math.sqrt(a)*.42;for(let l=0;l<2;l++){const h=n/2;o.vx+=(a*(t.ponyX[s]-o.x)-c*o.vx)*h,o.x+=o.vx*h,o.vz+=(a*(t.ponyZ[s]-o.z)-c*o.vz)*h,o.z+=o.vz*h}t.ponyX[s]=o.x,t.ponyZ[s]=o.z}}ponyOffBack(){if(!this.pony.length)return;this.torso.updateWorldMatrix(!0,!0);const t=Ci,e=Ws,n=s=>(t.set(0,-this.ponyLen[s],0).applyMatrix4(this.pony[s].matrixWorld),e.copy(t),this.torso.worldToLocal(e),e.y<-.05||e.y>.56||Math.abs(e.x)>.16?1:e.z-(uo(e.x,Math.min(Math.max(e.y,.04),.5))+.04));for(let s=1;s<this.pony.length;s++){const o=this.pony[s];let r=n(s);if(r>=0)continue;o.rotation.x+=.07,o.updateMatrixWorld(!0);let a=1;n(s)<r&&(a=-1,o.rotation.x-=.14,o.updateMatrixWorld(!0)),r=n(s);for(let c=0;c<10&&r<0;c++)o.rotation.x+=a*.07,o.updateMatrixWorld(!0),r=n(s)}}applyPose(t){this.torso.position.copy(t.torsoP),this.torso.quaternion.copy(t.torsoQ),this.head.rotation.set(t.head.x,t.head.y,t.head.z);for(let n=0;n<this.pony.length;n++)this.pony[n].rotation.x=t.ponyX[n]+qy[n],this.pony[n].rotation.z=t.ponyZ[n]+Ky[n];const e=n_;for(let n=0;n<2;n++){const s=n===0?1:-1,o=t.hip[n],r=t.ankle[n];bd(o,r,t.legL[0],t.legL[1],t.kneePole[n],e),this.thigh[n].set(o,e),(this.thighA[n]??=new L).copy(o),(this.thighB[n]??=new L).copy(e),this.shin[n].set(e,r),(this.shinA[n]??=new L).copy(e),(this.shinB[n]??=new L).copy(r),this.socks[n].set(r,Ws.copy(r).lerp(e,.17)),this.knees[n].position.copy(e),this.feet[n].position.copy(r).add(Ci.set(0,-.03,0)),this.feet[n].quaternion.copy(t.footQ[n]);const a=Mc(s).applyQuaternion(t.torsoQ).add(t.torsoP),c=t.wrist[n];bd(a,c,t.armL[n][0],t.armL[n][1],t.elbowPole[n],e),this.upperArm[n].set(a,e),this.sleeves[n].position.copy(a),this.sleeves[n].quaternion.copy(this.upperArm[n].mesh.quaternion),this.foreArm[n].set(e,c),this.elbows[n].position.copy(e);const l=this.walkHands[n];l.visible&&(l.position.copy(c),l.quaternion.setFromUnitVectors(Ci.set(0,-1,0),Ws.subVectors(c,e).normalize()))}}}const Cd=20,xs=15,Ph=.118,Lh=-.005,Qn=new L,$i=new L,Ms=new L,$y=new L,t_=new L,e_=new L,_c=new L,Gs=new L,Dh=new L,Yr=new L,bs=new L,Ci=new L,Ws=new L,n_=new L,i_=new ge,Rd=(i,t,e)=>Math.min(e,Math.max(t,i)),qr=new qe,Pd=new qe,Ih=6,nr=10.5,Ld=13.5,s_=2.3,Sc=-54;class o_{constructor(t,e=Sc){this.autoplay=t,this.z=e,this.x=qt(e)-.9,this.yaw=Ie(e)}x=qt(Sc)-.9;z=Sc;yaw=Ie(Sc);bumped=!1;speed=Ih;steer=0;lean=0;yawRate=0;wheel=0;crank=0;pedaling=1;sprint=0;time=0;braking=!1;brakePressure=0;bumpImpulse=0;hold=!1;coastT=0;update(t,e,n){this.time+=t;let s=0,o=0,r=0;if(this.hold)this.speed=Math.max(0,this.speed-9*t),o=0;else if(this.autoplay){const v=Ih+.6*Math.sin(this.time*.17)+.3*Math.sin(this.time*.41);this.coastT=this.time%17>13.5?1:0,s=this.coastT?0:Ln((v-this.speed)*1.5,-1,1);const y=7+this.speed*.6,S=this.z-y*Math.cos(this.yaw),E=-.85+.25*Math.sin(this.time*.11),b=qt(S)+E;let C=Math.atan2(this.x-b,this.z-S)-this.yaw;C=Math.atan2(Math.sin(C),Math.cos(C));const P=Math.atan(2*Zo.WHEELBASE*Math.sin(C)/y);r=Ln(P/.3,-1,1)}else s=e.up?1:0,o=e.down?1:0,r=(e.left?1:0)-(e.right?1:0);const a=e.sprint&&!this.hold&&!o&&this.speed>=0;this.sprint=_e(this.sprint,a?1:0,a?2.5:.9,t);const c=nr+(Ld-nr)*this.sprint,l=Ih;this.hold||(o?this.speed>.05?this.speed=Math.max(0,this.speed-4.2*t):this.speed=_e(this.speed,-.8,4,t):this.speed<0?this.speed=Math.min(0,this.speed+3*t):a?this.speed+=3.4*Ln((Ld-this.speed)/3,.12,1)*t:this.speed>nr?this.speed=Math.max(nr,Math.min(this.speed,c)-.6*t):s>0?this.speed+=(this.autoplay?1:1.7)*s*t*(1-this.speed/(nr+1)):this.autoplay&&this.coastT?this.speed-=.25*t:this.speed<l?this.speed+=.9*t:this.speed-=.35*t),this.speed=Ln(this.speed,-.8,Math.max(c,nr)),this.braking=(!!o||this.hold)&&this.speed>.05,this.brakePressure=_e(this.brakePressure,this.braking?1:0,10,t);const h=!o&&!this.hold&&this.speed>=0&&(s>0||a||!this.coastT&&this.speed<=l+.05)?1:0;this.pedaling=_e(this.pedaling,h,5,t);const u=.3/(1+this.speed*.06);this.steer=_e(this.steer,r*u,this.autoplay?4:6,t);const f=r!==0&&Math.abs(this.speed)<1.2?this.speed<0?-1.2:1.2:this.speed;this.yawRate=f*Math.tan(this.steer)/Zo.WHEELBASE,this.yaw+=this.yawRate*t;let d=this.x-Math.sin(this.yaw)*this.speed*t;const m=this.z-Math.cos(this.yaw)*this.speed*t,M=d-qt(m);if(Math.abs(M)>Gf){d=qt(m)+Math.sign(M)*Gf;const v=Ie(m);this.yaw=_e(this.yaw,v,6,t)}this.bumped=!1,this.bumpImpulse=0;const g=n(d,m);if(g.pen>0){let v=d-this.x,y=m-this.z;const S=v*g.nx+y*g.nz,E=Math.hypot(v,y);if(S<0&&E>1e-6){const C=-S/E;C>Math.cos(30*Math.PI/180)?(Math.abs(this.speed)>.5&&(this.bumpImpulse=Math.min(1,Math.abs(this.speed)/6)),this.speed=0,v=0,y=0):(v-=g.nx*S,y-=g.nz*S,this.speed*=1-(1-Math.sqrt(1-C*C))*Math.min(1,t*8),C>.2&&(this.bumpImpulse=Math.min(.5,C*Math.abs(this.speed)/8))),this.bumped=!0}d=this.x+v;let b=this.z+y;const T=n(d,b);T.pen>0&&(d+=T.nx*T.pen,b+=T.nz*T.pen),this.x=d,this.z=b}else this.x=d,this.z=m;const p=1.4*(1+.25*this.sprint),x=.4+.06*this.sprint;this.lean=_e(this.lean,Ln(Math.atan(this.speed*this.yawRate/9.81)*p,-x,x),5,t);const _=this.speed*t;this.wheel+=_/Zo.WHEEL_R,this.crank+=_/Zo.WHEEL_R/this.gear*this.pedaling}get gear(){return s_*(1-.13*this.sprint)}get cadence(){return this.speed/(2*Math.PI*Zo.WHEEL_R)/this.gear}get wheelRate(){return this.speed/(2*Math.PI*Zo.WHEEL_R)}}const Nh=45,r_=70,Uh=.15,a_=.03,Fh=["chase","front","flank"],c_={front:{az:-2.84,r:2.05,y:1.47,look:[.02,.04,1.52],fov:35},flank:{az:-Math.PI*1.5+.12,r:2.75,y:1.34,look:[.3,0,1.18],fov:40}},l_=1.8,Dd=150*Math.PI/180,Id=-.17,Nd=.96,Ud=100*Math.PI/180,Fd=Math.PI/4,zd=1.5,Xs=(i,t,e)=>Math.min(e,Math.max(t,i)),zh=new L(0,1,0),h_=new L(1,0,0),u_=new L,f_=new L;class d_{clear=null;capD=1e9;fast=0;cam;mode="chase";fpp=0;customPos=new L;customLook=new L;blend=0;pos=new L;look=new L;yaw=0;init=!1;qT=new qe;qF=new qe;eye=new L;m4=new ge;tr=null;pending=null;fov=Nh;mouseLook=!0;lYaw=0;lPitch=0;lYawS=0;lPitchS=0;fYaw=0;fPitch=0;fYawS=0;fPitchS=0;lookIdle=1e9;constructor(t){this.cam=new bi(Nh,t,Uh,4200)}toggle(){if(this.mode!=="chase"||this.tr){this.pos.copy(this.cam.position),this.look.copy(this.cam.position).add(new L(0,0,-4).applyQuaternion(this.cam.quaternion)),this.mode="chase",this.tr=null,this.pending=null,this.fpp=1;return}this.fpp=this.fpp>.5?0:1}cycle(){if(this.fpp>.5||this.blend>.05){this.fpp=0,this.pending="front";return}const t=Fh.indexOf(this.mode);this.swingTo(Fh[(t<0?0:t+1)%Fh.length])}handoff(t=this.mode){this.fpp=0,this.blend=0,this.pending=null,this.swingTo(t==="front"||t==="flank"?t:"chase")}forceThirdPerson(t){this.fpp=0,this.blend=0,this.pending=null,t.setFirstPerson(!1),t.setSkirtHidden(!1)}lookBy(t,e){!this.mouseLook||this.mode!=="chase"||this.tr||(this.lookIdle=0,this.fpp>.5?(this.fYaw=Xs(this.fYaw-t*.0035,-Ud,Ud),this.fPitch=Xs(this.fPitch-e*.003,-Fd,Fd)):(this.lYaw=Xs(this.lYaw-t*.0045,-Dd,Dd),this.lPitch=Xs(this.lPitch+e*.0035,Id-.07,Nd-.07)))}get lookState(){return{yaw:this.lYawS,pitch:this.lPitchS,fppYaw:this.fYawS,fppPitch:this.fPitchS}}swingTo(t){this.mode=t,this.tr={from:{az:0,r:0,y:0,lf:0,lr:0,ly:0,fov:this.fov},k:-1}}get fppBlend(){return this.blend}get cinematic(){return this.mode==="front"||this.mode==="flank"||this.tr!==null}shift(t){this.pos.z+=t,this.look.z+=t}update(t,e,n,s){const o=-Math.sin(e.yaw),r=-Math.cos(e.yaw),a=Math.cos(e.yaw),c=-Math.sin(e.yaw);this.init||(this.yaw=e.yaw),this.yaw=_e(this.yaw,e.yaw,2.2,t);const l=Math.sin(this.yaw),h=Math.cos(this.yaw),u=Math.cos(this.yaw),f=-Math.sin(this.yaw),d=Math.sin(n*.7)*.05+Math.sin(n*1.9)*.015;this.fast=_e(this.fast,Xs((Math.abs(e.speed)-9.5)/4,0,1),2,t);const m=this.fast*this.fast*(3-2*this.fast),M=(Math.sin(n*23.1)+Math.sin(n*31.7+1.3))*.006*m*m,g=Math.sin(n*1.1)*.025+M,p=4.2+.4*m;if(this.pending&&this.blend<.02){const W=this.pending;this.pending=null,this.pos.copy(this.cam.position),this.swingTo(W)}let x,_,v=this.mode!=="chase";const y=s.eyeWorld(new L),S=Nh+5.5*m;let E=S;const b=()=>new L(e.x+l*p+u*(d+.35),1.5+g,e.z+h*p+f*(d+.35)),T=()=>new L(e.x+o*7+u*1.9,1.25,e.z+r*7+f*1.9),C=-l,P=-h,z=(W,at,xt)=>{const Tt=W.x-e.x,G=W.z-e.z,J=Tt*C+G*P,tt=Tt*u+G*f,Rt=at.x-e.x,wt=at.z-e.z;return{az:Math.atan2(tt,-J),r:Math.hypot(J,tt),y:W.y,lf:Rt*C+wt*P,lr:Rt*u+wt*f,ly:at.y,fov:xt}},N=(W,at,xt)=>{const Tt=Math.cos(W.az),G=Math.sin(W.az);at.set(e.x+(l*Tt+u*G)*W.r,W.y,e.z+(h*Tt+f*G)*W.r),xt.set(e.x+C*W.lf+u*W.lr,W.ly,e.z+P*W.lf+f*W.lr)},I=W=>{const at=c_[W],xt=W==="front"?Math.sin(n*.43)*.05:Math.sin(n*.37)*.06;return{az:at.az+xt*.3,r:at.r+Math.sin(n*.29)*.04,y:at.y+g*.6,lf:at.look[0],lr:at.look[1],ly:at.look[2]+Math.sin(n*.8)*.01,fov:at.fov}};switch(this.mode){case"front":case"flank":{v=!0;const W=I(this.mode);x=new L,_=new L,N(W,x,_),E=W.fov;break}case"face":x=new L(y.x+o*.85+a*.45,y.y+.02,y.z+r*.85+c*.45),_=y.clone().setY(y.y-.06);break;case"faceside":x=new L(y.x+a*.95+o*.05,y.y+0,y.z+c*.95+r*.05),_=y.clone().setY(y.y-.06);break;case"back":x=new L(y.x-o*1.3+a*.2,y.y+.1,y.z-r*1.3+c*.2),_=y.clone().setY(y.y-.25);break;case"overhead":{x=new L(e.x-o*2.4*Math.cos(.96),1.25+2.4*Math.sin(.96),e.z-r*2.4*Math.cos(.96)),_=new L(e.x,1.25,e.z);break}case"closeup":x=new L(e.x+a*2.1+o*1.5,1.2,e.z+c*2.1+r*1.5),_=new L(e.x+o*.05,.95,e.z+r*.05);break;case"side":x=new L(e.x-a*3+o*.6,1.25,e.z-c*3+r*.6),_=new L(e.x,.9,e.z);break;case"paddy":{const W=e.z-6;x=new L(qt(W)-3.2,.9,W),_=new L(qt(W-26)-30,-.4,W-26);break}case"custom":x=this.customPos.clone().add(new L(e.x,0,e.z)),_=this.customLook.clone().add(new L(e.x,0,e.z));break;case"houses":{const W=e.z;x=new L(qt(W)-1,1.6,W),_=new L(qt(W-22)+10,2.6,W-22);break}default:v=!1,x=b(),_=T()}if(this.tr){const W=this.tr;if(W.k<0){const tt=this.cam.position.clone().add(new L(0,0,-4).applyQuaternion(this.cam.quaternion));W.from=z(this.cam.position,tt,this.fov),W.k=0}W.k=Math.min(1,W.k+t/l_);let at;if(this.mode==="front"||this.mode==="flank")at=I(this.mode);else{const tt=Math.max(0,e.speed),Rt=b(),wt=T();Rt.x-=o*tt/4.5,Rt.z-=r*tt/4.5,wt.x-=o*tt/6,wt.z-=r*tt/6,at=z(Rt,wt,S)}let xt=at.az;for(;xt>W.from.az;)xt-=Math.PI*2;for(;xt<W.from.az-Math.PI*2;)xt+=Math.PI*2;const Tt=W.k,G=Tt*Tt*Tt*(Tt*(Tt*6-15)+10),J={az:W.from.az+(xt-W.from.az)*G,r:W.from.r+(at.r-W.from.r)*G,y:W.from.y+(at.y-W.from.y)*G+Math.sin(Math.PI*G)*.18,lf:W.from.lf+(at.lf-W.from.lf)*G,lr:W.from.lr+(at.lr-W.from.lr)*G,ly:W.from.ly+(at.ly-W.from.ly)*G,fov:W.from.fov+(at.fov-W.from.fov)*G};J.r=Math.max(J.r,Math.min(W.from.r,at.r,1.6)+Math.sin(Math.PI*G)*.4),N(J,this.pos,this.look),E=J.fov,W.k>=1&&(this.tr=null),this.init=!0}else if(!this.init||v){if(this.pos.copy(x),this.look.copy(_),!this.init&&!v){const W=Math.max(0,e.speed);this.pos.x-=o*W/4.5,this.pos.z-=r*W/4.5,this.look.x-=o*W/6,this.look.z-=r*W/6}this.init=!0}else this.pos.x=_e(this.pos.x,x.x,4.5,t),this.pos.y=_e(this.pos.y,x.y,3,t),this.pos.z=_e(this.pos.z,x.z,4.5,t),this.look.x=_e(this.look.x,_.x,6,t),this.look.y=_e(this.look.y,_.y,6,t),this.look.z=_e(this.look.z,_.z,6,t);this.fov=E,this.lookIdle+=t;const O=this.mode==="chase"&&!this.tr;(!O||this.lookIdle>zd&&Math.abs(e.speed)>.5)&&(this.lYaw=_e(this.lYaw,0,1.4,t),this.lPitch=_e(this.lPitch,0,1.4,t)),(!O||this.lookIdle>zd||this.fpp<.5)&&(this.fYaw=_e(this.fYaw,0,2.2,t),this.fPitch=_e(this.fPitch,0,2.2,t)),this.lYawS=_e(this.lYawS,this.lYaw,14,t),this.lPitchS=_e(this.lPitchS,this.lPitch,14,t),this.fYawS=_e(this.fYawS,this.fYaw,14,t),this.fPitchS=_e(this.fPitchS,this.fPitch,14,t);const B=this.pos.clone(),V=this.look.clone();if(Math.abs(this.lYawS)>1e-4||Math.abs(this.lPitchS)>1e-4){const W=new L(e.x,1.2,e.z),at=B.clone().sub(W),xt=at.length(),Tt=Math.max(Math.hypot(at.x,at.z),.001),G=Xs(Math.atan2(at.y,Tt)+this.lPitchS,Id,Nd);at.set(at.x/Tt*Math.cos(G)*xt,Math.sin(G)*xt,at.z/Tt*Math.cos(G)*xt).applyAxisAngle(zh,this.lYawS),B.copy(W).add(at),V.sub(W).applyAxisAngle(zh,this.lYawS).add(W),V.lerp(W,Xs(Math.abs(this.lPitchS)/.6,0,1)*.85)}if(this.clear&&(Math.abs(this.lYawS)>.001||Math.abs(this.lPitchS)>.001)){const W=u_.set(e.x,1.2,e.z),at=Xs((Math.abs(this.lYawS)-1.2)/.8,0,1);B.y=Math.max(B.y,this.clear.camFloor(B.x,B.z),1.2+.2*at*at*(3-2*at));const xt=f_.subVectors(B,W),Tt=xt.length();xt.divideScalar(Math.max(Tt,1e-4));const G=this.clear.obstruct(W,xt,Tt);this.capD=G<this.capD?G:_e(this.capD,G,2.5,t),B.copy(W).addScaledVector(xt,Math.min(Tt,this.capD)),V.y=Math.max(V.y,.8)}else this.capD=1e9;this.m4.lookAt(B,V,new L(0,1,0)),this.qT.setFromRotationMatrix(this.m4),this.mode==="chase"&&this.qT.multiply(new qe().setFromAxisAngle(new L(0,0,1),-e.lean*.12));const rt=this.mode==="chase"&&!this.tr?this.fpp:0,Q=1-Math.exp(-t/.14);this.blend+=(rt-this.blend)*Q,Math.abs(rt-this.blend)<.002&&(this.blend=rt);const j=this.blend*this.blend*(3-2*this.blend);s.eyeWorld(this.eye),this.eye.x-=o*.22,this.eye.z-=r*.22,this.eye.y=1.52+Math.sin(e.crank*2)*.02*e.pedaling;const lt=Math.sin(e.crank)*.012*e.pedaling;this.eye.x+=r*lt,this.eye.z-=o*lt;const Et=new L(this.eye.x+o*10,this.eye.y-4.2,this.eye.z+r*10);this.m4.lookAt(this.eye,Et,new L(0,1,0)),this.qF.setFromRotationMatrix(this.m4),this.qF.multiply(new qe().setFromAxisAngle(new L(0,0,1),e.lean*.8+Math.sin(e.crank)*.008*e.pedaling)),(this.fYawS||this.fPitchS)&&(this.qF.premultiply(new qe().setFromAxisAngle(zh,this.fYawS)),this.qF.multiply(new qe().setFromAxisAngle(h_,this.fPitchS))),this.cam.position.lerpVectors(B,this.eye,j),this.cam.position.y+=Math.sin(Math.PI*j)*.45,this.cam.quaternion.slerpQuaternions(this.qT,this.qF,j),this.cam.fov=E+(r_-E)*j,this.cam.near=Uh+(a_-Uh)*j,this.cam.updateProjectionMatrix(),this.cam.updateMatrixWorld(),s.setFirstPerson(j>.12,j>.93),s.setSkirtHidden(j>.3&&j<.97)}}const co=1.3,kd=3,Od=.24,kh=2.2,p_=1,m_=.9,Bd=.6,g_=.12,v_=42,Hd=.1,Oh=-.17,Bh=.96,{ROW_P:J0,COL_P:ar,NROWS:Q0,BERM0:j0,HOUSES:Pm,FENCES_LEFT:x_,GUARDRAIL_RIGHT:M_,paddyLevel:wc}=ay,Vd=j0-Q0*J0,Gd=Math.round(an/ar),$0=i=>i-an*Math.ceil(i/an),ir=i=>Math.atan2(Math.sin(i),Math.cos(i));function Tc(i,t){if(i>v_||i<Vd-.45)return null;const e=$0(t);for(const[o,r]of x_)if(e<=o+.05&&e>=r-.05&&Math.abs(i+4.27)<.2)return null;for(const[o,r]of M_)if(e<=o+.05&&e>=r-.05&&Math.abs(i-3.22)<.17)return null;if(i>=-4.55){const o=Math.abs(i),r=o<V0?.02:Xn(i,e);let a=o<nb?"asphalt":o<3?"dirt":"grass";return a==="grass"&&i>0&&b_(i,e)&&(a="dirt"),{h:r,kind:a}}const n=Ln(Math.floor(-e/ar),0,Gd-1);for(let o=0;o<Q0;o++){const r=j0-o*J0;if(Math.abs(i-r)<(o===0?.8:.7)/2-.05){if(o===1){const a=-n*ar;if(sl(0,a,11)>.6&&e<a-.85&&e>a-1-(ar-2)-.15)return null}return{h:o===0?0:Math.max(wc(o-1,n),wc(o,n))+.24,kind:"dirt"}}}if(Math.abs(i-Vd)<.45)return{h:.95,kind:"grass"};const s=Math.floor((j0-i)/J0);if(s>=0&&s<Q0){const o=Math.round(-e/ar);if(Math.abs(e+o*ar)<.26){const r=o%Gd;return{h:Math.max(wc(s,r-1),wc(s,r))+.2,kind:"dirt"}}}return null}function b_(i,t){for(const e of Pm)if(Math.abs(t-e.z)<e.d/2+4&&i>e.u-3&&i<e.u+e.w+3)return!0;return!1}function tu(i,t,e){for(const n of Pm){const s=n.z+an*Math.round((t-n.z)/an),o=qt(n.z)+n.u+n.w/2,r=Ie(n.z)+(n.tilt??-.25),a=i-o,c=t-s,l=Math.cos(r),h=Math.sin(r),u=a*l-c*h,f=a*h+c*l;if(Math.abs(u)<n.w/2+.2+e&&Math.abs(f)<n.d/2+.2+e)return n.floors===2?7.6:5.2}return 0}class y_{constructor(t,e,n,s,o,r,a){this.world=t,this.rider=e,this.ctl=n,this.chase=s,this.audio=o,this.canvas=r,this.hint=document.createElement("div"),this.hint.textContent="F — ride",Object.assign(this.hint.style,{position:"fixed",left:"50%",bottom:"7%",transform:"translateX(-50%)",font:'400 13px/1 "Georgia", "Times New Roman", serif',letterSpacing:"0.22em",color:"rgba(255, 252, 240, 0.82)",textShadow:"0 1px 3px rgba(40, 30, 20, 0.45)",pointerEvents:"none",userSelect:"none",opacity:"0",transition:"opacity 0.6s ease",display:a?"block":"none"}),document.body.appendChild(this.hint),addEventListener("keydown",c=>{c.ctrlKey||c.metaKey||c.altKey||((c.code==="ShiftLeft"||c.code==="ShiftRight")&&(this.shiftKey=!0),!(c.repeat||!this.enabled)&&(c.code==="KeyF"?this.pressF():c.code==="KeyC"&&this.mode==="ride"&&this.chase.cycle()))}),addEventListener("keyup",c=>{(c.code==="ShiftLeft"||c.code==="ShiftRight")&&(this.shiftKey=!1)}),addEventListener("blur",()=>{this.shiftKey=!1,this.dragging=!1}),r.addEventListener("pointerdown",c=>{c.button===0&&(this.dragging=!0,this.dragMoved=0,this.dragT=performance.now(),this.lastX=c.clientX,this.lastY=c.clientY)}),addEventListener("pointermove",c=>{const l=document.pointerLockElement===r;let h=0,u=0;l?(h=c.movementX,u=c.movementY):this.dragging&&(h=c.clientX-this.lastX,u=c.clientY-this.lastY,this.lastX=c.clientX,this.lastY=c.clientY,this.dragMoved+=Math.abs(h)+Math.abs(u)),(h||u)&&this.onFoot&&this.orbitBy(h,u)}),addEventListener("pointerup",()=>{if(this.dragging&&this.dragMoved<5&&performance.now()-this.dragT<350&&(this.onFoot||this.lockRiding)&&document.pointerLockElement!==r)try{r.requestPointerLock()?.catch?.(()=>{})}catch{}this.dragging=!1}),r.addEventListener("wheel",c=>{this.onFoot&&(this.oDist=Ln(this.oDist*Math.exp(c.deltaY*.0011),1.4,7),this.touched=3)},{passive:!0})}mode="ride";x=0;z=0;y=0;yaw=0;speed=0;run=0;phase=0;turn=0;k=0;side=1;shiftKey=!1;look=0;lookUp=0;lookT=0;lookTarget=0;idleT=0;approachT=0;prevCam="chase";stepCount=0;surface="asphalt";kick=0;oYaw=0;oPitch=.16;oDist=3.4;dCur=3.4;pivot=new L;touched=0;dragging=!1;dragMoved=0;dragT=0;lastX=0;lastY=0;hint;hintOn=!1;foot={blend:0,side:1,speed:0,phase:0,run:0,turn:0,look:0,lookUp:0,time:0};autoWalk=null;enabled=!1;lookAround=!0;lockRiding=!1;get onFoot(){return this.mode==="dismount"||this.mode==="walk"||this.mode==="approach"||this.mode==="mount"}get bikeActive(){return this.mode==="ride"||this.mode==="braking"}get playerZ(){return this.onFoot?this.z:this.ctl.z}get playerX(){return this.onFoot?this.x:this.ctl.x}get bikeDistance(){return Math.hypot(this.x-this.ctl.x,this.z-this.ctl.z)}shift(t){this.z+=t,this.pivot.z+=t,this.rider.walker.position.z+=t}pressF(){switch(this.mode){case"ride":Math.abs(this.ctl.speed)>.3?(this.mode="braking",this.ctl.hold=!0):this.startDismount();return;case"walk":{this.bikeDistance>kh&&this.summon(),this.bikeDistance<kh&&this.startApproach();return}default:return}}standSpot(t,e=new L){const n=this.ctl,s=Math.cos(n.yaw),o=Math.sin(n.yaw),r=-Bd*t,a=g_;return e.set(n.x+r*s+a*o,0,n.z-r*o+a*s)}startDismount(){const t=this.ctl;t.hold=!0,t.speed=0,this.prevCam=this.chase.mode==="front"||this.chase.mode==="flank"?this.chase.mode:"chase",this.chase.forceThirdPerson(this.rider);const e=this.standSpot(1);this.side=this.free(e.x,e.z)?1:-1;const n=this.standSpot(this.side);this.x=n.x,this.z=n.z,this.yaw=t.yaw,this.speed=0,this.y=Tc(this.x-qt(this.z),this.z)?.h??.02,this.mode="dismount",this.k=0;const s=this.chase.cam.position;this.rider.headWorld(this.pivot),this.pivot.y-=Hd;const o=s.x-this.pivot.x,r=s.y-this.pivot.y,a=s.z-this.pivot.z,c=Math.max(.5,Math.hypot(o,r,a));this.oYaw=Math.atan2(o,a),this.oPitch=Ln(Math.asin(Ln(r/c,-1,1)),Oh,Bh),this.oDist=Ln(c,1.4,7),this.dCur=this.oDist,this.touched=0}startApproach(){const t=this.ctl,e=this.x-t.x,n=this.z-t.z,s=e*Math.cos(t.yaw)-n*Math.sin(t.yaw);this.side=s<=0?1:-1,this.mode="approach",this.approachT=0}summon(){const t=this.ctl,e=this.x-qt(this.z);for(let n=0;n<6;n++){const s=this.z-n*1.6,o=Ie(s),r=Ln(e+Bd,-2.3,2.3),a=qt(s)+r,c=-Math.sin(o),l=-Math.cos(o);let h=this.world.contact(a,s,.4).pen<=0;for(const u of[.75,-.45])h&&=this.world.contact(a+c*u,s+l*u,.3).pen<=0;if(h||n===5){t.x=a,t.z=s,t.yaw=o,t.speed=0,t.steer=0,t.lean=0;return}}}finishMount(){const t=this.ctl;this.mode="ride",this.k=0,this.kick=0,t.hold=!1,t.speed=0,t.steer=0,t.lean=0,this.speed=0,!this.lockRiding&&document.pointerLockElement===this.canvas&&document.exitPointerLock(),this.chase.handoff(this.prevCam)}circles(t,e,n){const s={pen:0,nx:0,nz:0},o=(r,a,c)=>{const l=t-r,h=e-a,u=c+Od,f=l*l+h*h;if(f<u*u){const d=Math.sqrt(f);u-d>s.pen&&(s.pen=u-d,s.nx=d>1e-5?l/d:1,s.nz=d>1e-5?h/d:0)}};for(const r of this.world.chunks){const a=r.group.position.z;for(const c of r.colliders)c.r<=1.2&&Math.abs(c.z+a-e)<3&&Math.abs(c.x-t)<3&&o(c.x,c.z+a,c.r)}if(n){const r=this.ctl,a=-Math.sin(r.yaw),c=-Math.cos(r.yaw);for(const l of[.55,0,-.5])o(r.x+a*l,r.z+c*l,.2)}return s}obstruct(t,e,n){const s=this._p;for(let o=1;o<=14;o++){const r=o/14*n;s.copy(t).addScaledVector(e,r);const a=s.x-qt(s.z),c=tu(s.x,s.z,.3),l=a>=-4.6?Xn(a,$0(s.z)):-.1;let h=c>0&&s.y<c||s.y<l+.25;if(!h&&s.y<3.2)for(const u of this.world.chunks){const f=u.group.position.z;for(const d of u.colliders)if(d.r>=.35&&d.r<=1.2&&Math.hypot(s.x-d.x,s.z-d.z-f)<d.r*.7+.2){h=!0;break}if(h)break}if(h)return Math.max(1,r-.35)}return n}_p=new L;camFloor(t,e){const n=t-qt(e);return(n>=-4.6?Xn(n,$0(e)):-.1)+__(n)+.3}free(t,e){return Tc(t-qt(e),e)!==null&&tu(t,e,Od)===0}move(t,e){let n=this.x+t,s=this.z+e;for(let a=0;a<2;a++){const c=this.circles(n,s,!0);if(c.pen<=0)break;n+=c.nx*c.pen,s+=c.nz*c.pen}if(this.free(n,s)||!this.free(this.x,this.z)){this.x=n,this.z=s;return}const o=this.x-qt(this.z),r=[[qt(this.z+e)+o,this.z+e],[this.x+t,this.z],[this.x,this.z+e]];for(const[a,c]of r)if(this.free(a,c)&&this.circles(a,c,!0).pen<.002){this.x=a,this.z=c;return}this.speed*=.6}update(t,e,n){const s=this.ctl;switch(this.mode){case"braking":Math.abs(s.speed)<=.25&&this.startDismount();break;case"dismount":this.k=Math.min(1,this.k+t/p_),this.k>=1&&(this.mode="walk");break;case"walk":this.locomotion(t,e);break;case"approach":{this.approachT+=t;const h=this.standSpot(this.side),u=h.x-this.x,f=h.z-this.z,d=Math.hypot(u,f);if(d>.05&&this.approachT<4){this.steerToward(Math.atan2(-u,-f),t,9),this.speed=_e(this.speed,Math.min(1.1,d*2.2+.25),6,t);const m=Math.min(d,this.speed*t);this.x+=u/d*m,this.z+=f/d*m}else{this.speed=_e(this.speed,0,10,t);const m=this.steerToward(s.yaw,t,7);(Math.abs(m)<.06&&this.speed<.15||this.approachT>5)&&(this.x=h.x,this.z=h.z,this.mode="mount",this.k=1,this.speed=0)}this.advancePhase(t);break}case"mount":this.speed=0,this.yaw=_e(this.yaw,s.yaw,12,t),this.k=Math.max(0,this.k-t/m_),this.k<=0&&this.finishMount();break}const o=this.onFoot,r=this.mode==="dismount"?Wd(this.k/.55):this.mode==="mount"?Wd((this.k-.35)/.5):o?1:0;if(this.kick=r,o){const h=Tc(this.x-qt(this.z),this.z);h&&(this.y=_e(this.y,h.h,12,t),this.surface=h.kind),this.rider.walker.position.set(this.x,this.y,this.z),this.rider.walker.rotation.y=this.yaw,this.idleLook(t)}const a=this.foot;a.blend=this.mode==="dismount"||this.mode==="mount"?this.k:o?1:0,a.side=this.side,a.speed=this.speed,a.phase=this.phase,a.run=this.run,a.turn=this.turn,a.look=this.look,a.lookUp=this.lookUp,a.time=n,Ct.uPush.value.set(this.x,this.z,.85,o?1:0);const c=s.z-this.playerZ;this.rider.root.visible=!o||c<105&&c>-480;const l=this.mode==="walk"&&this.bikeDistance<kh;l!==this.hintOn&&(this.hintOn=l,this.hint.style.opacity=l?"1":"0")}get parkLean(){return My*this.kick}get parkSteer(){return by*this.kick*this.side}steerToward(t,e,n){const s=ir(t-this.yaw),o=s*(1-Math.exp(-n*e));return this.yaw=ir(this.yaw+o),this.turn=_e(this.turn,e>0?o/e:0,8,e),s}advancePhase(t){this.run=Ln((this.speed-co)/(kd-co),0,1),this.phase+=this.speed*t/Zy(this.run)*Math.PI*2;const e=Math.floor(this.phase/Math.PI);e!==this.stepCount&&(this.speed>.35&&this.audio.footstep(this.surface,.5+.55*this.run+.15*Math.min(1,this.speed/co)),this.stepCount=e)}locomotion(t,e){let n=(e.up?1:0)-(e.down?1:0),s=(e.right?1:0)-(e.left?1:0);const o=Math.sin(this.oYaw),r=Math.cos(this.oYaw);let a=-o*n+r*s,c=-r*n-o*s,l=this.shiftKey;this.autoWalk&&(a=this.autoWalk.dx,c=this.autoWalk.dz,l=this.autoWalk.run,n=1,s=0);const h=Math.hypot(a,c);let u=0;if(h>.01){a/=h,c/=h,u=l?kd:co;const d=this.steerToward(Math.atan2(-a,-c),t,u>co?7:9);u*=Ln(Math.cos(d)*1.2,.1,1)}else this.turn=_e(this.turn,0,6,t);const f=u>this.speed?u>co?3.2:3.6:6.5;if(this.speed=Math.max(0,this.speed+Ln(u-this.speed,-f*t,f*t)),this.speed>.001&&this.move(-Math.sin(this.yaw)*this.speed*t,-Math.cos(this.yaw)*this.speed*t),this.advancePhase(t),this.touched=Math.max(0,this.touched-t),n>0&&this.touched<=0&&this.speed>.2){const d=this.yaw;this.oYaw=ir(this.oYaw+ir(d-this.oYaw)*(1-Math.exp(-.35*t*(this.speed/co))))}}idleLook(t){if(this.mode==="walk"&&this.speed<.08&&this.lookAround?this.idleT+=t:(this.idleT=0,this.lookTarget=0),this.idleT>2.2&&(this.lookT-=t,this.lookT<=0)){const e=Math.random();this.lookTarget=this.lookTarget!==0&&e<.55?0:(e<.5?-1:1)*(.35+Math.random()*.35),this.lookT=1.6+Math.random()*2.6}this.look=_e(this.look,this.lookTarget,2.4,t),this.lookUp=_e(this.lookUp,this.lookTarget!==0?-.08+.05*Math.sin(this.idleT*.7):0,1.5,t)}orbitBy(t,e){this.oYaw=ir(this.oYaw-t*.0055),this.oPitch=Ln(this.oPitch+e*.004,Oh,Bh),this.touched=3}setOrbit(t,e,n){this.oYaw=ir(this.yaw+t),this.oPitch=Ln(e,Oh,Bh),this.oDist=Ln(n,1.4,7),this.dCur=this.oDist,this.touched=1e9}teleport(t,e,n=Ie(e)){this.x=qt(e)+t,this.z=e,this.yaw=n,this.y=Tc(t,e)?.h??0,this.speed=0,this.rider.headWorld(this.pivot)}updateCamera(t,e){const n=this.rider.headWorld(new L);n.y-=Hd,this.pivot.x=_e(this.pivot.x,n.x,9,t),this.pivot.z=_e(this.pivot.z,n.z,9,t),this.pivot.y=_e(this.pivot.y,n.y,5,t),this.mode==="dismount"&&this.touched<=0&&(this.oDist=_e(this.oDist,3.4,1.6,t),this.oPitch=_e(this.oPitch,.16,1.6,t));const s=Math.cos(this.oPitch),o=new L(Math.sin(this.oYaw)*s,Math.sin(this.oPitch),Math.cos(this.oYaw)*s),r=this.obstruct(this.pivot,o,this.oDist);this.dCur=r<this.dCur?r:_e(this.dCur,r,2.5,t),e.position.copy(this.pivot).addScaledVector(o,this.dCur),e.fov=45,e.near=.1,e.updateProjectionMatrix(),e.lookAt(this.pivot.x,this.pivot.y+.05,this.pivot.z),e.updateMatrixWorld()}}function __(i){return Math.abs(i)<2.6?0:i<-4.9?.55:i<7?1.1:.8}const Wd=i=>{const t=Ln(i,0,1);return t*t*(3-2*t)};class S_{up=!1;down=!1;left=!1;right=!1;sprint=!1;constructor(t,e=()=>{}){const n=(s,o)=>{switch(s){case"KeyW":case"ArrowUp":return this.up=o,!0;case"KeyS":case"ArrowDown":return this.down=o,!0;case"KeyA":case"ArrowLeft":return this.left=o,!0;case"KeyD":case"ArrowRight":return this.right=o,!0;case"ShiftLeft":case"ShiftRight":return this.sprint=o,!1}return!1};addEventListener("keydown",s=>{t(),s.code==="KeyV"&&!s.repeat&&e(),n(s.code,!0)&&s.preventDefault()}),addEventListener("keyup",s=>{n(s.code,!1)}),addEventListener("pointerdown",t),addEventListener("blur",()=>{this.up=this.down=this.left=this.right=this.sprint=!1})}}const Rl=Math.PI*2;function w_(i){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}const nt=(i,t,e)=>t+(e-t)*i(),T_=(i,t)=>t[Math.floor(i()*t.length)%t.length],Ra=(i,t)=>-Math.log(1-i()*.999999)*t,cn=(i,t,e)=>i<t?t:i>e?e:i,En=(i,t,e)=>i+(t-i)*e,Si=i=>{const t=cn(i,0,1);return t*t*(3-2*t)},ua=(i,t,e)=>Si((e-i)/(t-i)),vl=4096,Yc=new Float32Array(vl+1);for(let i=0;i<=vl;i++)Yc[i]=Math.sin(Rl*i/vl);function gn(i){const t=(i-Math.floor(i))*vl,e=t|0;return Yc[e]+(Yc[e+1]-Yc[e])*(t-e)}function Xd(i,t){let e=Math.imul((i|0)^Math.imul(t|0,2654435761),668265261);return e^=e>>>15,e=Math.imul(e,2246822507),e^=e>>>13,(e>>>0)/4294967296}function Yn(i,t=0){const e=Math.floor(i),n=i-e;return En(Xd(e,t),Xd(e+1,t),n*n*(3-2*n))}class xn{b0=1;b1=0;b2=0;a1=0;a2=0;z1=0;z2=0;constructor(t,e,n,s=.707){const o=Rl*Math.min(n,e*.49)/e,r=Math.cos(o),a=Math.sin(o)/(2*s),c=1+a;let l,h,u;t==="lp"?(l=(1-r)/2,h=1-r,u=l):t==="hp"?(l=(1+r)/2,h=-(1+r),u=l):(l=a,h=0,u=-a),this.b0=l/c,this.b1=h/c,this.b2=u/c,this.a1=-2*r/c,this.a2=(1-a)/c}run(t){const e=this.b0*t+this.z1;return this.z1=this.b1*t-this.a1*e+this.z2,this.z2=this.b2*t-this.a2*e,e}}function $n(i,t,e=!1){if(e)for(let n=Math.max(0,i.length-6e3);n<i.length;n++)t.run(i[n]);for(let n=0;n<i.length;n++)i[n]=t.run(i[n]);return i}function _u(i,t){const e=new Float32Array(i);for(let n=0;n<i;n++)e[n]=t()*2-1;return e}function Hh(i,t){const e=new Float32Array(i);let n=0,s=0,o=0,r=0,a=0,c=0,l=0;for(let h=0;h<i;h++){const u=t()*2-1;n=.99886*n+u*.0555179,s=.99332*s+u*.0750759,o=.969*o+u*.153852,r=.8665*r+u*.3104856,a=.55*a+u*.5329522,c=-.7616*c-u*.016898,e[h]=n+s+o+r+a+c+l+u*.5362,l=u*.115926}return e}function E_(i,t){const e=new Float32Array(i);let n=0;for(let o=0;o<i;o++)n=(n+.02*(t()*2-1))/1.02,e[o]=n;const s=new xn("hp",48e3,12,.7);return $n(e,s)}function A_(i){let t=0;for(let e=0;e<i.length;e++)t+=i[e]*i[e];return Math.sqrt(t/Math.max(1,i.length))}function Su(i,t){for(let e=0;e<i.length;e++)i[e]*=t;return i}function C_(i,t){const e=A_(i);return e>0?Su(i,t/e):i}function Cr(i,t=.9){let e=0;for(const n of i)for(let s=0;s<n.length;s++)e=Math.max(e,Math.abs(n[s]));if(e>0)for(const n of i)Su(n,t/e);return i}function R_(i,t){const e=i.length-t,n=i.slice(0,e);for(let s=0;s<t;s++){const o=s/t*(Math.PI/2);n[s]=i[s]*Math.sin(o)+i[e+s]*Math.cos(o)}return n}function P_(i,t){let e=i.length-1;for(;e>0&&Math.abs(i[e])<1e-4;)e--;const n=i.slice(0,Math.min(i.length,e+Math.floor(t*.02))),s=Math.min(64,n.length);for(let o=0;o<s;o++)n[n.length-1-o]*=o/s;return n}function qn(i,t,e,n,s,o,r=[1]){const a=Math.round(e*t),c=Math.max(1,Math.round(n*t)),l=t*.45;let h=0;for(let u=0;u<c;u++){const f=a+u;if(f>=i.length)break;const d=u/c,m=s(d);h+=m/t,h>=1&&(h-=Math.floor(h));let M=0;for(let g=0;g<r.length&&!(m*(g+1)>l);g++)M+=r[g]*gn(h*(g+1));i[f]+=o(d)*M}}const _r=(i,t=1.5)=>e=>e<i?e/i:Math.pow(Math.max(0,(1-e)/(1-i)),t),Rs=(i,t)=>e=>e<i?Si(e/i):e>1-t?Si((1-e)/t):1;function li(i,t,e,n,s,o,r=0,a=8e-4){if(n>=t*.47)return;const c=Math.round(e*t),l=Math.min(i.length-c,Math.ceil(o*7*t)),h=Math.exp(-1/(o*t)),u=Math.max(1,a*t);let f=s;const d=n/t;let m=r;for(let M=0;M<l;M++)i[c+M]+=f*(M<u?M/u:1)*gn(m),m+=d,f*=h}function L_(i,t,e=3.2,n=2.4){const s=Math.floor(i*e),o=Math.floor(.014*i),r=[];for(let a=0;a<2;a++){const c=new Float32Array(s);for(let d=0;d<9;d++){const m=nt(t,.004,.11),M=o+Math.floor(m*i);M<s&&(c[M]+=nt(t,.05,.22)*Math.exp(-m*14)*(t()<.5?-1:1))}let l=0;const h=64;for(let d=o;d<s;d+=h){const m=(d-o)/i,M=Math.exp(-6.9*m/n)*(1-Math.exp(-m/.045)),g=1-Math.exp(-Rl*(6500*Math.exp(-m*1.3)+700)/i),p=Math.min(s,d+h);for(let x=d;x<p;x++)l+=g*((t()*2-1)*M-l),c[x]+=l}const u=Math.floor(i*.2);for(let d=0;d<u;d++)c[s-1-d]*=d/u;let f=0;for(let d=0;d<s;d++)f+=c[d]*c[d];Su(c,1/Math.sqrt(f)),r.push(c)}return r}const un=32e3;class D_{constructor(t,e){this.ctx=t;const n=performance.now();this.rng=w_(e);const s=t.sampleRate,o=this.rng,r=Math.floor(s*.1),a=c=>C_(R_(c,r),.25);this.white=this.buffer([a(_u(s*3+r,o))],s),this.pink=this.buffer([a(Hh(s*4+r,o))],s),this.pinkSt=this.buffer([a(Hh(s*6+r,o)),a(Hh(s*6+r,o))],s),this.brown=this.buffer([a(E_(s*5+r,o))],s),this.timings.noise=performance.now()-n}rng;white;pink;pinkSt;brown;nodes=0;timings={};banks=new Map;jobs=[];buffer(t,e){const n=this.ctx.createBuffer(t.length,t[0].length,e);return t.forEach((s,o)=>n.copyToChannel(s,o)),n}bank(t,e,n,s,o=!1){for(let r=0;r<e;r++){const a=()=>{const c=performance.now(),l=this.banks.get(t)??[];l.push(this.buffer(s(this.rng,n),n)),this.banks.set(t,l),this.timings[t]=(this.timings[t]??0)+performance.now()-c};o?a():this.jobs.push(a)}}defer(t,e){this.jobs.push(()=>{const n=performance.now();e(),this.timings[t]=(this.timings[t]??0)+performance.now()-n})}loopBank(t,e,n,s){const o=[];for(let r=0;r<e;r++)this.jobs.push(()=>{const a=performance.now();o.push(s(this.rng,n)[0]),o.length===e&&this.banks.set(t,[this.buffer(o,n)]),this.timings[t]=(this.timings[t]??0)+performance.now()-a})}pump(t){const e=performance.now();for(;this.jobs.length&&(this.jobs.shift()(),!(performance.now()-e>t)););return this.jobs.length===0}get pending(){return this.jobs.length}has(t){return(this.banks.get(t)?.length??0)>0}get(t){return this.banks.get(t)??[]}pick(t){const e=this.banks.get(t);return e&&e.length?e[Math.floor(this.rng()*e.length)%e.length]:null}loop(t,e=1){const n=this.ctx.createBufferSource();return n.buffer=t,n.loop=!0,n.playbackRate.value=e,n.start(this.ctx.currentTime,this.rng()*t.duration),n}fire(t,e,n,s=1){const o=this.ctx.createBufferSource();o.buffer=t,s!==1&&(o.playbackRate.value=s),o.connect(n),o.onended=()=>o.disconnect(),o.start(e),this.nodes++}play(t,e,n){const s=this.ctx,o=s.createBufferSource();o.buffer=t;const r=Math.max(.25,n.rate??1);o.playbackRate.value=r;const a=s.createGain();a.gain.value=n.gain??1;const c=s.createStereoPanner(),l=Yd(n.pan??0);c.pan.setValueAtTime(l,e),n.panTo!==void 0&&c.pan.linearRampToValueAtTime(Yd(n.panTo),e+t.duration/r),o.connect(a).connect(c).connect(n.dest);let h=null;n.wet&&n.wetDest&&(h=s.createGain(),h.gain.value=n.wet,c.connect(h).connect(n.wetDest)),o.onended=()=>{o.disconnect(),a.disconnect(),c.disconnect(),h?.disconnect()},o.start(e),this.nodes+=h?4:3}}const Yd=i=>i<-1?-1:i>1?1:Number.isFinite(i)?i:0;function Ni(i,t,e,n){Number.isFinite(t)&&i.setTargetAtTime(t,e,n)}class Zs{constructor(t,e){this.g=t,this.dest=e,t.gain.value=0,t.connect(e)}on=!0;quietSince=-1;set(t,e,n){Number.isFinite(t)&&(t>1e-5?(this.on||(this.g.gain.cancelScheduledValues(e),this.g.gain.setValueAtTime(0,e),this.g.connect(this.dest),this.on=!0),this.quietSince=-1,this.g.gain.setTargetAtTime(t,e,n)):this.on&&(this.g.gain.setTargetAtTime(0,e,n),this.quietSince<0?this.quietSince=e:e-this.quietSince>n*8+.25&&(this.g.disconnect(),this.on=!1)))}}const qd=new WeakMap;function Js(i,t,e,n){if(!Number.isFinite(t))return;const s=qd.get(i),o=s===void 0?t:s+(t-s)*(1-Math.exp(-1/30/n));qd.set(i,o),(s===void 0||Math.abs(o-s)>Math.abs(s)*.002)&&i.setValueAtTime(o,e)}class Rr{constructor(t){this.kit=t,this.ctx=t.ctx,this.out=t.ctx.createGain(),this.wet=t.ctx.createGain()}out;wet;ctx;filter(t,e,n=.707){const s=this.ctx.createBiquadFilter();return s.type=t,s.frequency.value=e,s.Q.value=n,s}gain(t=0){const e=this.ctx.createGain();return e.gain.value=t,e}osc(t,e="sine"){const n=this.ctx.createOscillator();return n.type=e,n.frequency.value=t,n.start(),n}}const ui=(i,t)=>Cr([P_(i,t)]),I_=(i,t)=>{const e=new Float32Array(Math.floor(t*.012)),n=nt(i,.55,1);li(e,t,0,nt(i,2900,3500),n,nt(i,7e-4,.0012),i()),li(e,t,0,nt(i,5e3,6100),n*.7,nt(i,5e-4,9e-4),i()),li(e,t,0,nt(i,7600,8800),n*.35,4e-4,i());for(let s=0;s<t*4e-4;s++)e[s]+=(i()*2-1)*n*.3*(1-s/(t*4e-4));return[e]},Kd=i=>(t,e)=>{const n=new Float32Array(Math.floor(e*.03)),s=i?nt(t,.85,1):nt(t,.35,.6);return li(n,e,0,nt(t,1150,1550),s*.6,nt(t,.002,.0035),t(),.0015),li(n,e,0,nt(t,2500,3200),s*.45,nt(t,.0015,.0025),t(),.0012),li(n,e,0,nt(t,4100,5e3),s*.2,.0012,t(),.001),li(n,e,0,nt(t,150,210),s*(i?.55:.25),.009,0,.002),[n]},N_=(i,t)=>{const e=new Float32Array(Math.floor(t*.35));qn(e,t,0,.09,s=>En(115,55,s),_r(.05,2.5),[1,.2]);const n=4+Math.floor(i()*7);for(let s=0;s<n;s++){const o=Math.min(.22,.004+Ra(i,.035)),r=nt(i,1700,4200),a=nt(i,.08,.35);li(e,t,o,r,a,nt(i,.002,.007),i()),li(e,t,o,r*nt(i,1.4,2.3),a*.5,.002,i())}return ui(e,t)},U_=[[1,1,.55],[1.0048,.75,.6],[2.09,.33,.28],[2.104,.22,.25],[3.15,.12,.14],[4.47,.06,.08]],Zd=i=>(t,e)=>{const n=nt(t,1580,1720),s=i?[[.002,.5]]:[[.002,.65],[.047,1],[.3,.6],[.346,.9]],o=new Float32Array(Math.floor(e*(s[s.length-1][0]+1.8)));for(const[r,a]of s){for(const[h,u,f]of U_)li(o,e,r,n*h,a*u,f,t(),6e-4);const c=Math.floor(e*.0015),l=Math.floor(r*e);for(let h=0;h<c;h++)o[l+h]+=(t()*2-1)*.2*a*(1-h/c)}return $n(o,new xn("lp",e,7500,.6)),ui(o,e)},F_=(i,t)=>{const e=new Float32Array(t*2),n=2+Math.floor(i()*5),s=nt(i,3e3,5200),o=Math.floor(i()*3);let r=.01;for(let a=0;a<n;a++){const c=nt(i,.035,.075),l=s*nt(i,.94,1.06),h=o===0?d=>l*En(1.25,.8,d):o===1?d=>l*En(.85,1.3,d):d=>l*(1+.3*Math.sin(Math.PI*d)),u=nt(i,.6,1),f=_r(.18,1.8);qn(e,t,r,c,h,d=>f(d)*u,[1,.1,.03]),r+=c+nt(i,.04,.13)}return ui(e,t)},z_=(i,t)=>{const e=new Float32Array(t*2),n=8+Math.floor(i()*15),s=nt(i,12,22),o=nt(i,3400,6e3),r=nt(i,.75,1.25),a=nt(i,-.25,.3),c=_r(.2,1.3);let l=.01;for(let h=0;h<n;h++){const u=h/Math.max(1,n-1),f=o*En(1,r,u),d=.45+.55*Math.sin(Math.PI*(.1+.8*u));qn(e,t,l,.62/s,m=>f*(1+a*(m-.5)),m=>c(m)*d,[1,.08]),l+=1/s}return ui(e,t)},k_=(i,t)=>{const e=new Float32Array(t*3),n=nt(i,1.1,2.3);let s=nt(i,3e3,5e3),o=.01;for(;o<n;){const r=nt(i,.045,.13),a=s,c=Math.min(6800,Math.max(2400,s*nt(i,.78,1.28))),l=nt(i,18,40),h=nt(i,.02,.07),u=nt(i,.45,1)*(o/n<.1?.6:1),f=Rs(.15,.25);qn(e,t,o,r,d=>En(a,c,d)*(1+h*gn(l*d*r)),d=>f(d)*u,[1,.08]),s=c,o+=r+(i()<.3?nt(i,.02,.08):nt(i,.004,.015))}return ui(e,t)},O_=(i,t)=>{const e=new Float32Array(t*2),n=nt(i,2700,3300);let s=.01;const o=nt(i,.25,.38);qn(e,t,s,o,a=>n*(1+.09*Si(a)),Rs(.12,.2),[1,.06]),s+=o+nt(i,.03,.07);const r=nt(i,.2,.3);return qn(e,t,s,r,a=>n*En(1.05,.72,Math.pow(a,.7)),Rs(.08,.35),[1,.06]),i()<.4&&(s+=r+nt(i,.12,.2),qn(e,t,s,o*.8,a=>n*(1+.07*Si(a)),a=>Rs(.12,.25)(a)*.7,[1,.06])),ui(e,t)},B_=(i,t)=>{const e=new Float32Array(t*3),n=nt(i,980,1150),s=nt(i,.95,1.25);qn(e,t,.02,s,r=>n*(1+.06*r+.004*gn(4.5*r*s)),r=>(r<.85?.35+.65*Si(r/.85):Si((1-r)/.15))*Si(r/.03),[1,.12,.04]);let o=.02+s+nt(i,.18,.28);return qn(e,t,o,.11,r=>n*1.75*(1+.08*r),Rs(.2,.3),[1,.1]),o+=.135,qn(e,t,o,.065,r=>n*2.7*(1+.05*r),_r(.2,1.2),[1,.1]),o+=.095,qn(e,t,o,.36,r=>n*En(2.55,1.6,1-Math.pow(1-r,2.2)),_r(.06,1.1),[1,.15,.05]),ui(e,t)},H_=(i,t)=>{const e=new Float32Array(Math.floor(t*3.5)),n=nt(i,2900,3300),s=nt(i,.7,.95);qn(e,t,.02,s,l=>n*(.93+.1*Si(l*4)-.04*l),Rs(.12,.08),[1,.07]);let o=.02+s+.015;qn(e,t,o,.2,l=>n*En(.99,.78,l),Rs(.05,.2),[1,.06]),o+=.23;const r=nt(i,1.1,1.5),a=nt(i,7.5,9.5),c=Rs(.05,.4);return qn(e,t,o,r,l=>n*En(.86,.66,l)*(1+.11*gn(a*l*r)),l=>(.55+.45*gn(a*l*r))*c(l)*(1-.5*l),[1,.06]),ui(e,t)},V_=(i,t)=>{const e=new Float32Array(t*3),n=2+Math.floor(i()*3),s=nt(i,460,600),o=[];for(let l=1;l<=14;l++)o.push(1/Math.pow(l,.7));let r=.02;for(let l=0;l<n;l++){const h=nt(i,.26,.4),u=Rs(.1,.35);qn(e,t,r,h,m=>s*(.88+.22*Math.sin(Math.PI*Math.min(1,m*1.4))),u,o);const f=Math.round(r*t),d=Math.round(h*t);for(let m=0;m<d;m++)e[f+m]+=(i()*2-1)*.35*u(m/d);r+=h+nt(i,.22,.4)}const a=$n(e.slice(),new xn("bp",t,1250,2.5)),c=$n(e.slice(),new xn("bp",t,2300,3));for(let l=0;l<e.length;l++)e[l]=a[l]+.6*c[l]+.12*e[l];return ui(e,t)},G_=(i,t)=>{const e=nt(i,4.5,7.5),n=Math.floor(e*t),s=new Float32Array(n),o=nt(i,6.5,8.5),r=o*nt(i,.55,.7),a=nt(i,4300,4900),c=a*nt(i,.88,.95),l=nt(i,330,440);let h=0,u=0,f=0,d=o;for(let m=0;m<n;m++){const M=m/t,g=M/e;(m&63)===0&&(d=En(o,r,Math.pow(g,.8))),h+=d/t;const p=Math.floor(h),x=h-p,_=Math.max(0,1-(x-.08)/.75),v=x<.08?x/.08:_*Math.sqrt(_),y=En(a,c,g)*(1+.045*gn(x*.5))*(p&1?.962:1);u+=y/t,u>=1&&(u-=1),f+=l/t;const S=.6+.4*gn(f),E=Si(M/.35)*En(1,.28,g)*Si((e-M)/.35);s[m]=E*v*S*(gn(u)+.28*gn(2*u)+.08*gn(3*u))}return ui(s,t)},W_=(i,t)=>{const n=10+Math.floor(i()*9),s=nt(i,2.6,3.4),o=1.2,r=.9+n/s+o,a=Math.floor(r*t),c=new Float32Array(a),l=nt(i,3200,3700),h=nt(i,200,260);let u=0,f=0;for(let d=0;d<a;d++){const m=d/t;let M,g;if(m<.9)M=l*En(.88,1.02,m/.9),g=Si(m/.9);else if(m<.9+n/s){const p=(m-.9)*s%1;g=p<.55?.35+.65*Si(p/.55):.35+.65*Math.pow(Math.max(0,1-(p-.55)/.35),1.5),M=l*(.9+.14*Math.min(1,p/.55))}else{const p=(m-.9-n/s)/o;M=l*En(1.02,.85,p),g=Math.pow(1-p,1.6)}u+=M/t,u>=1&&(u-=1),f+=h/t,c[d]=g*(.55+.45*gn(f))*(gn(u)+.3*gn(2*u)+.1*gn(3*u))}return ui(c,t)},X_=i=>(t,e)=>{const n=Math.round(i*e),s=_u(n,t),o=new Float32Array(n),r=a=>Math.round(a*i)/i;for(let a=0;a<6;a++){const c=r(nt(t,3800,6200)),l=r(nt(t,90,170)),h=r(nt(t,.3,1.2)),u=t(),f=.01,d=1+Math.floor(t()*3),m=t(),M=nt(t,.4,1),g=t()<.5,p=c*f/(Rl*h),x=64;for(let _=0;_<n;_+=x){const v=_/e,y=.3+.7*(.5-.5*gn(d*v/i+m+.25)),S=M*y*Math.sqrt(y),E=Math.min(n,_+x);for(let b=_;b<E;b++){const T=b/e,C=.5+.5*gn(l*T),P=C*C,z=g?P*P:P*C,N=c*T-p*gn(h*T+u+.25);o[b]+=S*z*(gn(N)+.35*s[b])}}}return $n(o,new xn("bp",e,4800,.8),!0),$n(o,new xn("lp",e,7500,.7),!0),[o]},Y_=(i,t)=>{const e=new Float32Array(Math.floor(t*2.2)),n=4+Math.floor(i()*6),s=nt(i,5,7),o=nt(i,150,230),r=nt(i,1300,1800);let a=.02;for(let u=0;u<n;u++){const f=.55/s,d=.5+.5*Math.sin(Math.PI*(u+.5)/n),m=Math.floor(f*o);for(let M=0;M<m;M++){const g=M/m,p=Math.round((a+M/o)*t);e[p]+=d*Math.sin(Math.PI*g)*(1+.2*(i()-.5))}a+=1/s}const c=$n(e.slice(),new xn("bp",t,r,6)),l=$n(e.slice(),new xn("bp",t,r*nt(i,1.7,1.9),6)),h=$n(e.slice(),new xn("bp",t,420,2));for(let u=0;u<e.length;u++)e[u]=c[u]+.6*l[u]+.3*h[u];return ui(e,t)};function Lm(i,t){const e=Array.from({length:4},()=>({m:2+Math.floor(i()*8),p:i(),a:nt(i,.5,1)})),n=e.reduce((r,a)=>r+a.a,0),s=Math.round(t*200),o=new Float32Array(s+1);for(let r=0;r<=s;r++){let a=0;for(const c of e)a+=c.a*(.5+.5*gn(c.m*r/s+c.p));o[r]=Math.pow(a/n,2.2)}return r=>{const a=(r/t%1+1)%1*s,c=a|0;return o[c]+(o[c+1]-o[c])*(a-c)}}const q_=i=>(t,e)=>{const n=Math.round(i*e),s=new Float32Array(n),o=Lm(t,i),r=Math.floor(70*i);for(let a=0;a<r;a++){const c=t()*i;if(t()>o(c)*1.6)continue;const l=Math.floor(nt(t,.004,.03)*e),h=l/3,u=Math.pow(t(),2),f=Math.floor(c*e),d=Math.exp(-1/h);let m=u;for(let M=0;M<l;M++)s[(f+M)%n]+=m*(t()*2-1)*(M<20?M/20:1),m*=d}for(let a=0;a<n;a++)s[a]+=.1*(t()*2-1)*o(a/e);return $n(s,new xn("hp",e,1500,.7),!0),$n(s,new xn("lp",e,9e3,.7),!0),[s]},K_=i=>(t,e)=>{const n=Math.round(i*e),s=_u(n,t);$n(s,new xn("lp",e,550,.9),!0),$n(s,new xn("lp",e,900,.7),!0);const o=Lm(t,i),r=new Float32Array(n);for(let l=0;l<n;l++)r[l]=s[l]*2.2*(.35+.65*o(l/e));const a=(l,h,u,f)=>{const d=.043*l+.0014*Math.pow(l,1.5),m=Math.floor(Math.min(.15,5/d)*e),M=Math.floor(f*e);let g=t(),p=h;const x=Math.exp(-d/e),_=5e-4*e;for(let v=0;v<m;v++)g+=l*(1+u*d*v/e)/e,r[(M+v)%n]+=p*(v<_?v/_:1)*gn(g),p*=x},c=Math.floor(24*i);for(let l=0;l<c;l++){const h=t()*i,u=Math.exp(nt(t,Math.log(350),Math.log(2200))),f=Math.pow(nt(t,.1,1),2)*Math.sqrt(700/u)*(.4+.8*o(h));a(u,f*.5,nt(t,.05,.25),h)}for(let l=0;l<3*i;l++)a(nt(t,2e3,3800),nt(t,.05,.18),nt(t,.1,.3),t()*i);return $n(r,new xn("hp",e,120,.7),!0),$n(r,new xn("lp",e,6e3,.7),!0),[r]},Z_=(i,t)=>{const e=nt(i,2300,3e3),n=[[1,1,1.4],[1.0027*nt(i,.9995,1.0005),.6,1.5],[2.41*nt(i,.995,1.005),.32,.8],[2.425*nt(i,.995,1.005),.2,.75],[4.08*nt(i,.99,1.01),.16,.4],[5.95*nt(i,.99,1.01),.08,.22],[8.1*nt(i,.99,1.01),.04,.12]],s=1+Math.floor(i()*3.2),o=[];let r=.01;for(let h=0;h<s;h++)o.push([r,h===0?nt(i,.7,1):nt(i,.3,.9)]),r+=nt(i,.25,.8);const a=o[o.length-1][0]+3.2,c=new Float32Array(Math.floor(a*t));for(const[h,u]of o){for(const[m,M,g]of n)li(c,t,h,e*m,u*M,g,i(),4e-4);const f=Math.floor(h*t),d=Math.floor(.002*t);for(let m=0;m<d;m++)c[f+m]+=(i()*2-1)*.12*u*Math.exp(-m/(4e-4*t))}const l=Math.floor(.6*t);for(let h=0;h<l;h++)c[c.length-1-h]*=h/l;return Cr([c])},J_=(i,t)=>{const e=nt(i,118,136),n=[[.5,.55,7.5],[.503,.35,7],[1,.8,5],[1.012,.5,5],[1.63,.4,3.2],[2.34,.3,2.2],[2.97,.22,1.5],[3.9,.15,.9],[5.1,.1,.5],[6.4,.06,.3]],s=new Float32Array(Math.floor(12*t));for(const[l,h,u]of n)li(s,t,.02,e*l,h,u,i(),.006);const o=new xn("lp",t,300,.7),r=Math.floor(.12*t),a=Math.floor(.02*t);for(let l=0;l<r;l++)s[a+l]+=o.run((i()*2-1)*.6*Math.exp(-l/(.03*t)));const c=Math.floor(1.5*t);for(let l=0;l<c;l++)s[s.length-1-l]*=l/c;return Cr([s])},Jd=i=>(t,e)=>{const n=new Float32Array(Math.floor(.7*e)),s=[[1,1,.25],[2,.5,.18],[2.76,.45,.14],[4.1,.2,.08],[5.4,.12,.05]];for(const[o,r,a]of s)li(n,e,.002,i*o,r,a,t(),.001);return ui(n,e)},Q_=(i,t)=>{const e=new Float32Array(Math.floor(.3*t));return qn(e,t,0,.12,n=>En(75,45,n),_r(.04,2),[1,.3]),li(e,t,.002,nt(i,900,1300),.25,.02,i()),ui(e,t)},j_=.09,$_=0,tS=.05,eS=.16;class nS extends Rr{gL;gR;bpL;bpR;buffet;grass;rustle;rustleSrc=null;constructor(t){super(t),t.loopBank("rustle",2,un,q_(9));const e=t.loop(t.pinkSt),n=this.ctx.createChannelSplitter(2),s=this.ctx.createChannelMerger(2);e.connect(this.filter("highpass",1500,.7)).connect(this.filter("highpass",1500,.7)).connect(n),this.bpL=this.filter("bandpass",500,.7),this.bpR=this.filter("bandpass",520,.7),this.gL=this.gain(),this.gR=this.gain(),n.connect(this.bpL,0).connect(this.gL).connect(s,0,0),n.connect(this.bpR,1).connect(this.gR).connect(s,0,1),s.connect(this.out),this.buffet=new Zs(this.gain(),this.out),t.loop(t.brown).connect(this.filter("lowpass",160,.7)).connect(this.buffet.g),this.grass=this.gain(),t.loop(t.pinkSt,.93).connect(this.filter("bandpass",2600,.6)).connect(this.grass).connect(this.out);const o=this.gain(1);o.connect(this.out),this.rustle=new Zs(this.gain(),o),this.wet.gain.value=.08,this.grass.connect(this.wet),o.connect(this.wet)}events(){!this.rustleSrc&&this.kit.has("rustle")&&(this.rustleSrc=this.kit.loop(this.kit.get("rustle")[0]),this.rustleSrc.connect(this.rustle.g))}params(t,e,n){const s=cn(e.speed/10,0,1.4),o=.2+.8*n.gust,r=Math.min(s,.7)/.7,a=.35*r,c=cn(e.steer*.35+(Yn(t/13,5)-.5)*.6,-.6,.6),l=j_*(.55*o+a);Ni(this.gL.gain,l*(1-c*.5),t,.15),Ni(this.gR.gain,l*(1+c*.5),t,.15),Js(this.bpL.frequency,2400+600*o+500*a+300*(Yn(t/3.1,7)-.5),t,.2),Js(this.bpR.frequency,2500+600*o+500*a+300*(Yn(t/2.7,8)-.5),t,.2),this.buffet.set($_*n.turb*ua(.25,.4,s),t,.06),Ni(this.grass.gain,tS*(.25+.75*n.gust)*(1-.4*e.trees)*(.7+.3*r),t,.3),this.rustle.set(eS*e.trees*(.18+.82*Math.pow(n.gust,1.3))*(.85+.2*r),t,.35),this.rustleSrc&&Ni(this.rustleSrc.playbackRate,.96+.08*Yn(t/11,9),t,.5)}}const iS=.025,sS=0,oS=.12,rS=.1,aS=.06,Qd=.05;class cS extends Rr{bed;valley;far;nextFurin=0;nextTemple=0;nextCross=0;constructor(t){super(t),t.bank("furin",4,un,Z_),t.bank("temple",1,16e3,J_),t.bank("crossA",1,un,Jd(735)),t.bank("crossB",1,un,Jd(702)),t.bank("clack",3,un,Q_),this.bed=this.gain(),t.loop(t.brown).connect(this.filter("highpass",55,.7)).connect(this.filter("lowpass",260,.6)).connect(this.bed).connect(this.out),this.valley=this.gain(),t.loop(t.pinkSt,.9).connect(this.filter("bandpass",150,.8)).connect(this.valley).connect(this.out),this.far=this.filter("lowpass",1800,.6),this.far.connect(this.out)}events(t,e,n,s){const r=this.kit.rng;this.nextFurin||(this.nextFurin=t+nt(r,10,22),this.nextTemple=t+nt(r,80,140),this.nextCross=t+nt(r,170,280)),t>=this.nextFurin&&(s.gust<.2&&r()<.6?this.nextFurin=t+nt(r,2,6):(this.furin(t+.02,n),this.nextFurin=t+Math.max(8,Ra(r,38/(.35+1.3*n.houses))))),t>=this.nextTemple&&(this.temple(t+.02),this.nextTemple=t+nt(r,200,420)),t>=this.nextCross&&(this.crossing(t+.05),this.nextCross=t+nt(r,280,520))}params(t,e,n){Ni(this.bed.gain,iS*(.8+.2*Yn(t/17,31)),t,.5),Ni(this.valley.gain,sS*(.4+.6*n.gust),t,.6)}furin(t,e){const n=this.kit,s=n.pick("furin");if(!s)return;const o=nt(n.rng,.2,.55),r=n.rng()<.5?-1:1,a=r*nt(n.rng,.3,.8);n.play(s,t,{gain:oS*(1-.6*o)*(.7+.3*e.houses),pan:a,panTo:a+r*cn(e.speed/10,0,1)*.25,rate:nt(n.rng,.97,1.03),dest:this.out,wet:.25+.4*o,wetDest:this.wet})}temple(t){const e=this.kit.pick("temple");e&&this.kit.play(e,t,{gain:rS,pan:nt(this.kit.rng,-.6,.6),dest:this.far,wet:.8,wetDest:this.wet})}crossing(t){const e=this.kit,n=e.pick("crossA"),s=e.pick("crossB");if(!n||!s)return;const o=nt(e.rng,-.7,.7),r=Math.floor(nt(e.rng,18,26));for(let M=0;M<r;M++){const g=Math.pow(Math.sin(Math.PI*(M+.5)/r),.7);e.play(M%2?s:n,t+M*.52,{gain:aS*g,pan:o,dest:this.far,wet:.5,wetDest:this.wet})}const a=t+r*.52*.3,c=nt(e.rng,7,10),l=this.ctx,h=e.loop(e.brown),u=this.filter("lowpass",380,.7),f=this.gain(),d=l.createStereoPanner();d.pan.setValueAtTime(cn(o-.3,-1,1),a),d.pan.linearRampToValueAtTime(cn(o+.3,-1,1),a+c),f.gain.setValueAtTime(0,a),f.gain.linearRampToValueAtTime(Qd,a+c*.45),f.gain.linearRampToValueAtTime(0,a+c),h.connect(u).connect(f).connect(d).connect(this.far),h.stop(a+c+.1),h.onended=()=>{h.disconnect(),u.disconnect(),f.disconnect(),d.disconnect()};const m=nt(e.rng,.75,.95);for(let M=a+.5;M<a+c-.5;M+=m){const g=Math.sin(Math.PI*(M-a)/c);for(const p of[0,.13]){const x=e.pick("clack");x&&e.play(x,M+p,{gain:Qd*.8*g,pan:cn(o+.6*(M-a)/c-.3,-1,1),dest:this.far,wet:.4,wetDest:this.wet})}}}}const lS=0,hS=.006,uS=.012,fS=.06,dS=.05,pS=.06,mS=.012,gS=.1,vS=.4,xS=33,MS=16,bS=6,yS=.1;class _S extends Rr{tyre;tyreLP;hiss;hissBP;tread;whirr;mesh;rub;rubBP;squeal;sq;freeBus;chainBus;fw={phase:0,t:0};ch={phase:.5,t:0};chainN=0;brakeWas=0;squealAmt=0;squealF=2e3;nextBump=-1;lastBump=-1;lastBell=-1;dist=0;constructor(t){super(t);const e=t.ctx.sampleRate;t.bank("fw",8,e,I_,!0),t.bank("chain",6,e,Kd(!1),!0),t.bank("chainAcc",3,e,Kd(!0),!0),t.bank("rattle",5,un,N_),t.bank("bell",2,un,Zd(!1)),t.bank("tink",2,un,Zd(!0)),this.tread=this.osc(1);const n=this.gain(.16);this.tread.connect(n);const s=this.gain(1);n.connect(s.gain),this.tyreLP=this.filter("lowpass",300,.6);const o=t.loop(t.pink),r=t.loop(t.white);this.tyre=new Zs(this.gain(),this.out),o.connect(s).connect(this.filter("highpass",90,.7)).connect(this.tyreLP).connect(this.tyre.g),this.hissBP=this.filter("bandpass",3e3,.7),this.hiss=new Zs(this.gain(),this.out),r.connect(this.hissBP).connect(this.hiss.g),this.mesh=this.osc(30);const a=this.gain(.6);this.mesh.connect(a);const c=this.gain(.6);a.connect(c.gain),this.whirr=new Zs(this.gain(),this.out),r.connect(this.filter("bandpass",3200,1.2)).connect(c).connect(this.whirr.g),this.rubBP=this.filter("bandpass",2e3,1.1);const l=this.gain(1);n.connect(l.gain),this.rub=new Zs(this.gain(),this.out),o.connect(this.rubBP).connect(l).connect(this.rub.g),this.sq=this.osc(2e3);const h=this.osc(5.3),u=this.gain(9);h.connect(u).connect(this.sq.frequency),this.squeal=new Zs(this.gain(),this.out),this.sq.connect(this.filter("lowpass",3500,.5)).connect(this.squeal.g),this.freeBus=this.gain(),this.freeBus.connect(this.filter("highpass",1500,.6)).connect(this.out),this.chainBus=this.gain(),this.chainBus.connect(this.filter("highpass",1200,.6)).connect(this.filter("lowpass",5e3,.6)).connect(this.out),this.wet.gain.value=.04,this.out.connect(this.wet)}events(t,e,n){this.dist+=n.speed*e;const s=t+yS,o=this.kit;this.clicks(this.fw,n.wheel*MS*(n.speed>.25?1:0),t,s,a=>{const c=o.pick("fw");c&&o.fire(c,a,this.freeBus,nt(o.rng,.97,1.03))}),this.clicks(this.ch,n.crank*bS*(n.pedal>.05?1:0),t,s,a=>{const c=o.pick(this.chainN++%3===0?"chainAcc":"chain");c&&o.fire(c,a+nt(o.rng,0,.004),this.chainBus)}),n.bump>.05&&this.bump(t+.01,n.bump,n);const r=cn(n.speed/10,0,1.2);this.nextBump<0&&(this.nextBump=t+nt(o.rng,4,9)),t>=this.nextBump&&(n.speed>1.5&&this.bump(t+.02,nt(o.rng,.2,.55)*(.6+n.roughness),n),this.nextBump=t+Math.min(40,2+Ra(o.rng,1/Math.max(.025,(.05+.25*n.roughness)*r)))),n.brake>.3&&this.brakeWas<=.3&&(this.squealAmt=o.rng()<.5?nt(o.rng,.35,1):0,this.squealF=nt(o.rng,1750,2350)),this.brakeWas=n.brake}params(t,e){const n=cn(e.speed/10,0,1.4),s=.85+.3*Yn(this.dist/7,3);this.tyre.set(lS*Math.pow(n,1.2)*s*(1+.4*e.roughness),t,.08),Js(this.tyreLP.frequency,220+900*n,t,.1),this.hiss.set(hS*Math.min(n,.7)/.7,t,.15),Js(this.hissBP.frequency,5500,t,.1),Js(this.tread.frequency,Math.max(.05,e.wheel),t,.05);const o=cn(e.crank/1.2,0,1);this.whirr.set(uS*e.pedal*o,t,.08),Js(this.mesh.frequency,Math.max(1,e.crank*xS),t,.05),Ni(this.chainBus.gain,fS*e.pedal*cn(e.crank/.5,0,1),t,.05);const r=1-e.pedal;Ni(this.freeBus.gain,dS*r*r*ua(.2,1.5,e.speed)*(1-.7*e.brake),t,.05);const a=ua(.2,3,e.speed);this.rub.set(pS*e.brake*a*(.6+.4*n),t,e.brake>0?.05:.03),Js(this.rubBP.frequency,1300+1500*n,t,.1),this.squeal.set(mS*this.squealAmt*e.brake*ua(1,3.5,e.speed),t,e.brake>.3?.15:.04),Ni(this.sq.frequency,this.squealF*(.9+.1*n),t,.2)}bump(t,e,n){if(t-this.lastBump<.15)return;this.lastBump=t;const s=this.kit,o=s.pick("rattle"),r=cn(n.speed/10,0,1.2);o&&s.play(o,t,{gain:gS*cn(e,0,1.5)*(.35+.65*r),pan:nt(s.rng,-.12,.12),rate:nt(s.rng,.93,1.07),dest:this.out});const a=s.pick("tink");a&&s.rng()<.25&&s.play(a,t+.012,{gain:.02*e,pan:.05,dest:this.out})}ringBell(t){if(t-this.lastBell<.35)return;this.lastBell=t;const e=this.kit.pick("bell");e&&this.kit.play(e,t,{gain:vS,pan:.06,rate:nt(this.kit.rng,.985,1.015),dest:this.out,wet:1.5,wetDest:this.wet})}clicks(t,e,n,s,o){if(t.t<n&&(t.t=n),e<.2){t.t=s;return}for(let r=0;r<64;r++){const a=t.t+(1-t.phase)/e;if(a>s){t.phase=Math.min(.999,t.phase+(s-t.t)*e),t.t=s;return}o(a),t.phase=0,t.t=a}}}function go(i,t,e){return{gain:e*En(1,.3,t),dest:t>.5?i.far:i.out,wet:En(.15,.7,t),wetDest:i.wet}}const SS=.04,wS=.055,TS=.04;class ES extends Rr{far;sheets=[];nextCall=0;nextMin=0;answers=[];slots=[{pan:-.8,d:.8},{pan:-.3,d:.95},{pan:.35,d:.7},{pan:.85,d:.85},{pan:.05,d:1}];constructor(t){super(t),t.loopBank("chorus",2,24e3,X_(9)),t.bank("higurashi",5,un,G_),t.bank("minmin",2,un,W_),this.far=this.filter("lowpass",5200,.6),this.far.connect(this.out)}events(t,e,n){const s=this.kit,o=s.rng;if(!this.sheets.length&&s.has("chorus")){const r=s.get("chorus")[0];for(const[a,c,l]of[[1,-.35,41],[.987,.35,42]]){const h=this.gain(),u=this.ctx.createStereoPanner();u.pan.value=c,s.loop(r,a).connect(h).connect(u).connect(this.out),u.connect(this.gain(.45)).connect(this.wet),this.sheets.push({g:h,seed:l})}}this.nextCall||(this.nextCall=t+nt(o,3,6),this.nextMin=t+nt(o,30,70)),t>=this.nextCall&&(this.call(t+.02,Math.floor(o()*this.slots.length))?this.nextCall=t+Ra(o,En(26,10,n.evening))+2:this.nextCall=t+1);for(let r=this.answers.length-1;r>=0;r--){const a=this.answers[r];t>=a.t&&(this.answers.splice(r,1),this.call(t+.02,a.slot,a.left))}t>=this.nextMin&&(this.minmin(t+.02),this.nextMin=t+nt(o,40,90)/(1.2-.6*n.evening))}minmin(t){const e=this.kit,n=e.pick("minmin");n&&e.play(n,t,{...go(this,nt(e.rng,.5,.9),TS),pan:nt(e.rng,-.8,.8),rate:nt(e.rng,.97,1.03)})}call(t,e,n=2){const s=this.kit,o=s.pick("higurashi");if(!o)return!1;const r=this.slots[e%this.slots.length];if(s.play(o,t,{...go(this,r.d,wS),pan:r.pan+nt(s.rng,-.1,.1),rate:nt(s.rng,.97,1.03)}),n>0&&s.rng()<.65){let a=Math.floor(s.rng()*this.slots.length);a===e&&(a=(a+1)%this.slots.length),this.answers.push({t:t+nt(s.rng,1.5,4.5),slot:a,left:n-1})}return!0}params(t,e){for(const n of this.sheets){const s=.3+.7*Math.pow(Yn(t/19,n.seed),1.3);Ni(n.g.gain,SS*s*(1-.3*e.evening),t,1.2)}}}const Ec=.1,AS=["chirp","chirp","warble","warble","trill","trill","whistle"];class CS extends Rr{far;birds=[];nextUguisu=0;uguisuLeft=0;nextKite=0;nextCrow=0;constructor(t){super(t),t.bank("chirp",5,un,F_),t.bank("warble",5,un,k_),t.bank("trill",4,un,z_),t.bank("whistle",3,un,O_),t.bank("uguisu",2,un,B_),t.bank("kite",2,un,H_),t.bank("crow",2,un,V_),this.far=this.filter("lowpass",3200,.6),this.far.connect(this.out),this.wet.gain.value=1}spawn(t,e){const n=this.kit.rng,s=T_(n,AS);return{kind:s,pan:nt(n,-.9,.9),d:s==="whistle"?nt(n,.5,1):nt(n,.2,1),rate:nt(n,.92,1.08),next:t+(e?nt(n,.8,6):nt(n,3,10)),left:2+Math.floor(n()*5),buf:null}}events(t,e,n){const s=this.kit,o=s.rng;if(!this.birds.length){for(let c=0;c<5;c++)this.birds.push(this.spawn(t,!0));this.nextUguisu=t+nt(o,20,50),this.nextKite=t+nt(o,40,90),this.nextCrow=t+nt(o,30,80)}const r=.55+.9*Yn(t/40,51),a=cn(n.speed/10,0,1.2);for(let c=0;c<this.birds.length;c++){const l=this.birds[c];if(t<l.next)continue;if(l.buf??=s.pick(l.kind),!l.buf){l.next=t+1;continue}const h=go(this,l.d,Ec*(l.kind==="whistle"?.8:1)),u=l.pan+Math.sign(l.pan||1)*Math.min(.3,a*.25);s.play(l.buf,t+.02,{...h,pan:l.pan,panTo:u,rate:l.rate*nt(o,.985,1.015)}),l.pan=cn(u,-1,1),l.d=cn(l.d+a*.08,0,1),--l.left<=0?this.birds[c]=this.spawn(t,!1):l.next=t+(l.buf.duration+nt(o,1.5,6))/r,o()<.25&&(l.buf=null)}if(t>=this.nextUguisu){const c=s.pick("uguisu");if(c){const l=this.uguisuLeft>0?.55:nt(o,-.8,.8);s.play(c,t+.02,{...go(this,nt(o,.35,.6),Ec*.8),pan:l,rate:nt(o,.98,1.02)}),this.uguisuLeft>0?this.uguisuLeft--:this.uguisuLeft=Math.floor(o()*3),this.nextUguisu=t+(this.uguisuLeft>0?nt(o,7,12):nt(o,45,110))}else this.nextUguisu=t+2}if(t>=this.nextKite){const c=s.pick("kite");if(c){const l=nt(o,-.7,.7);s.play(c,t+.02,{...go(this,nt(o,.75,.95),Ec*1.05),pan:l,panTo:l+nt(o,-.3,.3),rate:nt(o,.97,1.03)}),this.nextKite=t+nt(o,70,160)}else this.nextKite=t+2}if(t>=this.nextCrow){const c=s.pick("crow");c?(s.play(c,t+.02,{...go(this,nt(o,.7,.95),Ec*.8),pan:nt(o,-.9,.9),rate:nt(o,.95,1.05)}),this.nextCrow=t+nt(o,50,130)):this.nextCrow=t+2}}params(){}trigger(t){t==="uguisu"?this.nextUguisu=0:t==="kite"?this.nextKite=0:this.nextCrow=0}}const RS=.22,PS=.3;class LS extends Rr{far;g;lp;pan;src=null;nextFrog=0;constructor(t){super(t),t.loopBank("water",2,un,K_(10)),t.bank("frog",3,un,Y_),this.lp=this.filter("lowpass",3e3,.6),this.pan=this.ctx.createStereoPanner(),this.g=new Zs(this.gain(),this.lp),this.lp.connect(this.pan).connect(this.out),this.pan.connect(this.gain(.3)).connect(this.wet),this.far=this.filter("lowpass",2400,.6),this.far.connect(this.out)}events(t,e,n){const s=this.kit;!this.src&&s.has("water")&&(this.src=s.loop(s.get("water")[0]),this.src.connect(this.g.g)),this.nextFrog||(this.nextFrog=t+nt(s.rng,8,20)),t>=this.nextFrog&&(this.frog(t+.02,n),this.nextFrog=t+Math.max(6,Ra(s.rng,40/(.25+n.water))))}frog(t,e){const n=this.kit,s=n.pick("frog");s&&n.play(s,t,{...go(this,nt(n.rng,.55,.95),PS*(.5+.5*e.water)),pan:nt(n.rng,-.9,.9),rate:nt(n.rng,.92,1.08)})}params(t,e){const n=e.water;this.g.set(RS*Math.pow(n,1.4),t,.6),Js(this.lp.frequency,900+4500*n,t,.6),Ni(this.pan.pan,cn((Yn(t/23,61)-.5)*1.6,-.8,.8),t,1),this.src&&Ni(this.src.playbackRate,.95+.1*Yn(t/9,62),t,.8)}}const DS=.32;function IS(i,t){const e=Math.floor(t*.16),n=new Float32Array(e),s=new xn("bp",t,nt(i,1500,2100),1.1),o=new xn("lp",t,2600,.7),r=nt(i,80,105),a=nt(i,.022,.034);for(let c=0;c<e;c++){const l=c/t,h=Math.exp(-l/.009),u=l>a?Math.exp(-(l-a)/.03)*.35:0,f=i()*2-1;n[c]=s.run(f)*h*.9+o.run(f)*u*.5+Math.sin(2*Math.PI*r*l)*Math.exp(-l/.025)*.5}return Cr([n],.8)}function NS(i,t){const e=Math.floor(t*.32),n=new Float32Array(e),s=new xn("hp",t,1400,.7),o=new xn("bp",t,nt(i,3e3,4200),.8),r=nt(i,60,80),a=nt(i,.1,.16);for(let c=0;c<e;c++){const l=c/t,h=Math.min(1,l/.015)*Math.exp(-l/a),u=i()*2-1,f=i()<.004*h?(i()*2-1)*2.2:0;n[c]=o.run(s.run(u))*h*.9+f*h+Math.sin(2*Math.PI*r*l)*Math.exp(-l/.03)*.35}return Cr([n],.7)}function US(i,t){const e=Math.floor(t*.22),n=new Float32Array(e),s=new xn("bp",t,nt(i,1100,1600),.9),o=nt(i,70,90);let r=0,a=0;for(let c=0;c<e;c++){const l=c/t,h=Math.min(1,l/.004)*Math.exp(-l/.055);r--<=0&&(r=Math.floor(t*nt(i,8e-4,.004)),a=i()<.6?nt(i,.3,1):.1);const u=(i()*2-1)*a;n[c]=s.run(u)*h+Math.sin(2*Math.PI*o*l)*Math.exp(-l/.028)*.45}return Cr([n],.8)}class FS{constructor(t,e,n){this.kit=t,this.dest=e,this.wet=n,t.bank("step-asphalt",6,un,IS),t.bank("step-grass",6,un,NS),t.bank("step-dirt",6,un,US)}lastPan=.06;play(t,e,n){const s=this.kit.pick(`step-${e}`);if(!s)return;this.lastPan=-this.lastPan;const o=Math.max(0,Math.min(1.5,n));this.kit.play(s,t,{gain:DS*o,pan:this.lastPan,rate:nt(this.kit.rng,.93,1.07),dest:this.dest,wet:.35,wetDest:this.wet})}}const Vh=["bike","wind","cicadas","birds","water","ambience"],zS=1/30;class kS{constructor(t,e,n={}){this.ctx=t,this.lazy=n.lazy??!1;const s=this.kit=new D_(t,n.seed??Math.random()*2**31|0),o=this.mix=t.createGain(),r=t.createBiquadFilter();r.type="highpass",r.frequency.value=35,r.Q.value=.6;const a=t.createBiquadFilter();a.type="lowshelf",a.frequency.value=180,a.gain.value=1.5;const c=t.createBiquadFilter();c.type="highshelf",c.frequency.value=8500,c.gain.value=-2;const l=t.createDynamicsCompressor();l.threshold.value=-20,l.knee.value=10,l.ratio.value=2.5,l.attack.value=.03,l.release.value=.3,this.volume=t.createGain(),this.volume.gain.value=1;const h=t.createDynamicsCompressor();h.threshold.value=-4,h.knee.value=0,h.ratio.value=20,h.attack.value=.001,h.release.value=.1;const u=t.createWaveShaper();u.curve=OS(),o.connect(r).connect(a).connect(c).connect(l).connect(this.volume).connect(h).connect(u).connect(e),this.output=u;const f=t.createBiquadFilter();f.type="highpass",f.frequency.value=220;const d=t.createConvolver();d.normalize=!1,s.defer("reverb",()=>d.buffer=s.buffer(L_(t.sampleRate,s.rng,2.2,1.9),t.sampleRate));const m=t.createGain();m.gain.value=.9,f.connect(d).connect(m).connect(o),this.verbIn=f,this.bike=new _S(s),this.cicadas=new ES(s),this.birds=new CS(s),this.water=new LS(s),this.amb=new cS(s),this.layers={bike:this.bike,wind:new nS(s),cicadas:this.cicadas,birds:this.birds,water:this.water,ambience:this.amb},this.steps=new FS(s,o,f),this.solo(null),this.lazy||s.pump(1/0)}kit;layers;output;bike;birds;cicadas;water;amb;steps;volume;mix;verbIn;routed=new Set;lazy;lastParams=-1;dist=0;state={speed:0,crank:0,wheel:0,pedal:0,brake:0,steer:0,bump:0,roughness:.25,water:.5,trees:.5,houses:.3,evening:.65};tick(t,e,n){this.lazy&&this.kit.pending&&this.kit.pump(4),e=cn(Number.isFinite(e)?e:0,0,.1);const s=this.state,o=(c,l,h=0,u=1)=>c===void 0||!Number.isFinite(c)?l:cn(c,h,u);s.speed=o(n.speed,0,0,40),s.crank=o(n.crank,0,0,10),s.wheel=o(n.wheel,s.speed/(2*Math.PI*.34),0,20),s.pedal=o(n.pedal,0),s.brake=o(n.brake,0),s.steer=o(n.steer,0,-1,1),s.bump=o(n.bump,0,0,2),s.roughness=o(n.roughness,.25),this.dist+=s.speed*e;const r=this.dist;s.water=o(n.water,cn(.15+1.1*(Yn(r/55,11)-.3),0,1)),s.trees=o(n.trees,cn(.2+.9*Yn(r/70,12),0,1)),s.houses=o(n.houses,cn(-.1+1.2*Yn(r/90,13),0,1)),s.evening=o(n.evening,.65);const a={gust:ua(.3,.85,.55*Yn(t/9,21)+.45*Yn(t/23,22)),turb:Yn(t*3.3,23)};for(const c of Vh)this.layers[c].events(t,e,s,a);if(this.lastParams<0||t-this.lastParams>=zS||t<this.lastParams){this.lastParams=t;for(const c of Vh)this.layers[c].params(t,s,a)}}setVolume(t,e,n=.08){this.volume.gain.cancelScheduledValues(e),this.volume.gain.setTargetAtTime(cn(t,0,2),e,n)}solo(t){for(const e of Vh){const n=this.layers[e],s=t===null||e===t;s!==this.routed.has(e)&&(s?(n.out.connect(this.mix),n.wet.connect(this.verbIn),this.routed.add(e)):(n.out.disconnect(this.mix),n.wet.disconnect(this.verbIn),this.routed.delete(e)))}}ringBell(t){this.bike.ringBell(t)}bump(t,e){this.bike.bump(t,e,this.state)}footstep(t,e,n){this.steps.play(t,e,n)}trigger(t,e){const n=this.state;switch(t){case"bell":return this.bike.ringBell(e);case"bump":return this.bike.bump(e,.8,n);case"furin":return this.amb.furin(e,n);case"temple":return this.amb.temple(e);case"crossing":return this.amb.crossing(e);case"uguisu":case"kite":case"crow":return this.birds.trigger(t);case"frog":return this.water.frog(e,n);case"higurashi":this.cicadas.call(e,0);return;case"minmin":return this.cicadas.minmin(e)}}}function OS(){const t=new Float32Array(2048);for(let e=0;e<2048;e++){const n=e/2047*2-1,s=Math.abs(n);t[e]=s<.8?n:Math.sign(n)*(.8+.18*Math.tanh((s-.8)/.18))}return t}const jd="ghibli-ride:audio",BS=2.5;class HS{ctx=null;engine=null;vol=.8;mute=!1;hideTimer=0;onVis=()=>this.visibility();constructor(){try{const t=JSON.parse(localStorage.getItem(jd)??"{}");typeof t.volume=="number"&&Number.isFinite(t.volume)&&(this.vol=Math.min(1,Math.max(0,t.volume))),typeof t.muted=="boolean"&&(this.mute=t.muted)}catch{}}get state(){return this.ctx?this.ctx.state:"off"}get muted(){return this.mute}get volume(){return this.vol}start(){if(this.ctx){this.ctx.state==="suspended"&&!document.hidden&&this.ctx.resume();return}const t=window.AudioContext??window.webkitAudioContext;if(!t)return;const e=new t({latencyHint:"interactive"});this.ctx=e,this.engine=new kS(e,e.destination,{lazy:!0}),this.engine.setVolume(0,e.currentTime,.01),this.applyVolume(BS/3),document.addEventListener("visibilitychange",this.onVis),e.state==="suspended"&&e.resume()}update(t,e,n,s,o,r,a){const c=this.ctx;!c||!this.engine||c.state!=="running"||this.engine.tick(c.currentTime,t,{speed:e,crank:n,wheel:s,pedal:o,brake:typeof r=="number"?r:r?1:0,...a})}ringBell(){this.start(),this.ctx&&this.engine&&this.engine.ringBell(this.ctx.currentTime+.01)}bump(t=.6){this.ctx&&this.engine&&this.engine.bump(this.ctx.currentTime+.01,t)}footstep(t,e=.8){this.ctx&&this.engine&&this.engine.footstep(this.ctx.currentTime+.005,t,e)}trigger(t){this.ctx&&this.engine&&this.engine.trigger(t,this.ctx.currentTime+.02)}setMasterVolume(t){this.vol=Math.min(1,Math.max(0,Number.isFinite(t)?t:this.vol)),this.applyVolume(),this.save()}setMuted(t){this.mute=t,this.applyVolume(),this.save()}setPaused(t){this.ducked=t,this.applyVolume(.13)}toggleMute(){return this.setMuted(!this.mute),this.mute}bindKeys(t=window){const e=n=>{if(n.repeat||n.ctrlKey||n.metaKey||n.altKey)return;const s=n.target;s&&(s.tagName==="INPUT"||s.tagName==="TEXTAREA"||s.isContentEditable)||(n.code==="KeyB"?this.ringBell():n.code==="KeyM"&&(this.start(),this.toggleMute()))};return t.addEventListener("keydown",e),()=>t.removeEventListener("keydown",e)}dispose(){document.removeEventListener("visibilitychange",this.onVis),clearTimeout(this.hideTimer),this.ctx?.close(),this.ctx=null,this.engine=null}ducked=!1;applyVolume(t=.08){this.ctx&&this.engine&&this.engine.setVolume(this.mute?0:this.ducked?this.vol*.03:this.vol,this.ctx.currentTime,t)}save(){try{localStorage.setItem(jd,JSON.stringify({volume:this.vol,muted:this.mute}))}catch{}}visibility(){const t=this.ctx;!t||!this.engine||(clearTimeout(this.hideTimer),document.hidden?(this.engine.setVolume(0,t.currentTime,.04),this.hideTimer=window.setTimeout(()=>void t.suspend(),250)):t.resume().then(()=>this.applyVolume(.3)))}}const VS={sky:"painting the clouds…",trees:"growing the camphor trees…",grass:"combing the summer grass…",rice:"planting the rice…",houses:"raising the old wooden houses…",poles:"stringing the power lines…",road:"laying the country road…",rider:"pumping up the tyres…",paint:"mixing the watercolours…",cicadas:"listening for cicadas…"},GS=1.15;class WS{progress=0;el;spans;cur=0;stage=null;lastSwap=0;pendingText=null;go=null;reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;constructor(t){this.el=document.getElementById("loader"),this.spans=this.el?[...this.el.querySelectorAll(".lines span")]:[],this.el&&(this.lastSwap=performance.now(),addEventListener("keydown",this.onKey,!0),addEventListener("keyup",this.swallow,!0),addEventListener("pointerdown",this.onPointer,!0),addEventListener("resize",this.onResize),t&&(this.el.style.cursor="progress"))}advance(t,e){this.progress=Math.min(1,this.progress+t),this.el?.style.setProperty("--p",this.progress.toFixed(4)),e!==this.stage?(this.stage=e,this.say(VS[e])):this.flush()}ready(t){if(this.progress=1,!this.el)return t(!1);this.el.style.setProperty("--p","1"),this.go=t,this.el.classList.add("go"),this.pendingText=null,this.show("click or press any key to ride",!0);const e=this.el.querySelector(".hint"),n=new URLSearchParams(location.search).has("autoplay");e&&!n&&(e.innerHTML="<b>W</b> pedal &nbsp;·&nbsp; <b>Shift</b> sprint &nbsp;·&nbsp; <b>A D</b> steer &nbsp;·&nbsp; <b>S</b> brake &nbsp;·&nbsp; <b>V</b> view &nbsp;·&nbsp; <b>mouse</b> look &nbsp;·&nbsp; <b>B</b> bell &nbsp;·&nbsp; <b>Esc</b> pause")}dissolve(){const t=this.el;if(!t)return;this.detach(),t.style.pointerEvents="none",t.style.background="transparent";const e=t.querySelector("#stage"),n=t.querySelector("#grain");for(const _ of t.querySelectorAll(".mote,.petal,.fly"))_.style.transition="opacity 0.5s",_.style.opacity="0";e.style.transition="opacity 0.5s ease, transform 0.9s ease",e.style.opacity="0",e.style.transform="translateY(-10px)";const s=t.querySelector("#wash"),o=s.getContext("2d");if(this.reduced||!o){t.style.transition="opacity 0.7s ease",t.style.opacity="0",setTimeout(()=>this.remove(),750);return}const r=s.width,a=s.height,c=o.getImageData(0,0,r,a),l=o.createImageData(r,a),h=new Float32Array(r*a),u=r*.5,f=a*.56,d=Math.hypot(r*.5,a*.56),m=384/r;for(let _=0;_<a;_++)for(let v=0;v<r;v++){const y=$d(v*m/34,_*m/34)*.6+$d(v*m/9+40,_*m/9)*.18;h[_*r+v]=Math.hypot(v-u,(_-f)*1.25)/d*.72+y*.5}const M=performance.now(),g=c.data,p=l.data,x=()=>{const _=Math.min(1,(performance.now()-M)/1e3/GS),v=_*_*(3-2*_),y=-.1+1.4*v,S=.022;for(let E=0,b=0;E<h.length;E++,b+=4){const T=(h[E]-y)/S,C=T<=0?0:T>=1?1:T*T*(3-2*T),P=(h[E]-y)/.05,z=P>0&&P<1?(1-P)*(1-P):0;p[b]=g[b]*(1-z*.1),p[b+1]=g[b+1]*(1-z*.15),p[b+2]=g[b+2]*(1-z*.26),p[b+3]=255*C}o.putImageData(l,0,0),n.style.opacity=String(.55*(1-v)*(1-v)),_<1?requestAnimationFrame(x):this.remove()};requestAnimationFrame(x)}remove(){this.detach(),this.el?.remove()}detach(){removeEventListener("keydown",this.onKey,!0),removeEventListener("keyup",this.swallow,!0),removeEventListener("pointerdown",this.onPointer,!0),removeEventListener("resize",this.onResize)}say(t){performance.now()-this.lastSwap<1100?this.pendingText=t:this.show(t)}flush(){if(this.pendingText&&performance.now()-this.lastSwap>=1100){const t=this.pendingText;this.pendingText=null,this.show(t)}}show(t,e=!1){if(this.spans.length<2)return;this.spans[this.cur].classList.remove("on"),this.cur^=1;const n=this.spans[this.cur];n.style.transition="none",n.style.transform="translateY(5px)",n.textContent=t,n.classList.toggle("prompt",e),n.offsetWidth,n.style.transition="",n.style.transform="",n.classList.add("on"),this.lastSwap=performance.now()}trigger(t){const e=this.go;e&&(this.go=null,e(t))}swallow=t=>t.stopImmediatePropagation();onKey=t=>{t.stopImmediatePropagation(),!(t.ctrlKey||t.metaKey||t.altKey||t.key==="Tab"||t.key==="F5"||t.key==="F11"||t.key==="F12")&&(t.preventDefault(),t.repeat||this.trigger(!1))};onPointer=t=>{const e=t.target;e&&e.closest("#clay-mp-bar, #clay-mp-toasts")||(t.stopImmediatePropagation(),t.button===0&&this.trigger(!0))};onResize=()=>{window.__paintWash?.()}}function Ac(i,t){const e=Math.sin(i*127.1+t*311.7)*43758.5453;return e-Math.floor(e)}function Gh(i,t){const e=Math.floor(i),n=Math.floor(t),s=i-e,o=t-n,r=s*s*(3-2*s),a=o*o*(3-2*o),c=Ac(e,n),l=Ac(e+1,n),h=Ac(e,n+1),u=Ac(e+1,n+1);return c+(l-c)*r+(h-c)*a+(c-l-h+u)*r*a}function $d(i,t){return Gh(i,t)*.55+Gh(i*2.1+5.2,t*2.1+1.3)*.3+Gh(i*4.3+9.1,t*4.3+7.7)*.15}function wu(i,t){if(document.getElementById("fatal"))return;const e=document.createElement("div");e.id="fatal",e.setAttribute("role","alert"),e.style.cssText='position:fixed;inset:0;z-index:100;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;background:radial-gradient(ellipse at 50% 40%,#f6efdd 0%,#efe3c8 70%,#e6d6b6 100%);color:#2f3944;text-align:center;padding:24px;font-family:"Palatino Linotype",Palatino,Georgia,serif;';const n=document.createElement("h2");n.textContent=i,n.style.cssText="margin:0;font-weight:400;font-size:28px;letter-spacing:0.08em;";const s=document.createElement("p");s.textContent=t,s.style.cssText="margin:0;max-width:520px;font-size:16px;line-height:1.6;color:#6d675d;font-style:italic;";const o=document.createElement("button");o.textContent="Reload",o.style.cssText="margin-top:8px;padding:8px 26px;border:1px solid #9a8f7d;border-radius:18px;background:#f8f1e2;color:#2f3944;font:inherit;font-size:15px;letter-spacing:0.12em;cursor:pointer;",o.addEventListener("click",()=>location.reload()),e.append(n,s,o),document.body.appendChild(e),document.pointerLockElement&&document.exitPointerLock()}const XS=.4,YS=.5,qS=[["W  S","pedal · brake"],["A  D","steer"],["Shift","sprint · run"],["Mouse","look around"],["F","walk · ride"],["C","cinematic cameras"],["V","first person"],["T","time of day"],["B","bell"],["M","mute"]];class KS{constructor(t,e){this.canvas=t,this.hooks=e,this.el=document.createElement("div"),this.el.id="pause",this.el.setAttribute("role","dialog"),this.el.setAttribute("aria-label","Paused"),this.el.innerHTML=`<div class="pgrain"></div><div class="pcard">
      <div class="ptitle">Summer Cycle</div>
      <div class="phead">Paused</div>
      <div class="prule"></div>
      <dl class="pkeys">${qS.map(([n,s])=>`<dt>${n}</dt><dd>${s}</dd>`).join("")}</dl>
      <div class="pgo">click to resume</div>
      <div class="pnote"><b>Esc</b> · <b>Enter</b> · <b>Space</b> also resume &nbsp;—&nbsp; hold <b>Esc</b> to free the mouse</div>
    </div>`,document.body.appendChild(this.el),this.el.addEventListener("pointerdown",n=>{n.stopPropagation(),n.button===0&&this.paused&&this.resume(!0)}),addEventListener("keydown",this.onKeyDown,!0),addEventListener("keyup",this.onKeyUp,!0),addEventListener("blur",()=>this.pause()),document.addEventListener("visibilitychange",()=>{document.hidden&&this.pause()}),document.addEventListener("pointerlockchange",()=>{document.pointerLockElement!==t&&(this.unlockedAt=performance.now())}),document.addEventListener("fullscreenchange",()=>{document.fullscreenElement||(this.keyLock=!1)})}paused=!1;enabled=!1;keyLock=!1;el;escDown=-1;unlockedAt=-1;holdTimer=0;async enterFullscreen(){const t=document.documentElement;try{!document.fullscreenElement&&t.requestFullscreen&&await t.requestFullscreen({navigationUI:"hide"});const e=navigator.keyboard;document.fullscreenElement&&e?.lock&&(await e.lock(["Escape"]),this.keyLock=!0)}catch{}}pause(){!this.enabled||this.paused||(this.paused=!0,clearTimeout(this.holdTimer),this.el.classList.add("on"),document.pointerLockElement===this.canvas&&document.exitPointerLock(),document.hasFocus()&&dispatchEvent(new Event("blur")),this.hooks.onPause())}resume(t){this.paused&&(this.paused=!1,this.el.classList.remove("on"),this.hooks.onResume(t))}onKeyDown=t=>{if(this.enabled){if(t.code==="Escape"){if(t.preventDefault(),t.stopImmediatePropagation(),t.repeat||this.escDown>=0)return;this.escDown=performance.now(),this.keyLock&&!this.paused&&(this.holdTimer=window.setTimeout(()=>{this.escDown>=0&&document.pointerLockElement===this.canvas&&document.exitPointerLock()},YS*1e3));return}this.paused&&(t.preventDefault(),t.stopImmediatePropagation(),!t.repeat&&(t.code==="Enter"||t.code==="NumpadEnter"||t.code==="Space")&&this.resume(!0))}};onKeyUp=t=>{if(!this.enabled||t.code!=="Escape")return;t.preventDefault(),t.stopImmediatePropagation(),clearTimeout(this.holdTimer);const e=performance.now();let n=this.escDown;if(n<0&&this.unlockedAt>=0&&e-this.unlockedAt<3e3&&(n=this.unlockedAt),this.escDown=-1,(n>=0?(e-n)/1e3:0)>=XS){this.paused||(document.pointerLockElement===this.canvas&&document.exitPointerLock(),this.hooks.lookHint());return}this.paused?this.resume(!1):this.pause()}}async function ZS(i,t,e,n,s,o,r){const a=i.getRenderTarget();i.setRenderTarget(n.mrt),i.compile(t,e),await r();const c=[];t.traverse(p=>{const x=p;x.isMesh&&x.layers.test(s.cam.layers)&&(c.push([x,x.material]),x.material=s.mat)}),i.setRenderTarget(s.rt),i.compile(t,s.cam);for(const[p,x]of c)p.material=x;await r();const l=new Lp,h=new Zn(2,2),u=new Set,f=p=>{p instanceof Sa&&!u.has(p)&&(u.add(p),l.add(new Ht(h,p)))};for(const p of n.composer.passes)for(const x of Object.values(p))Array.isArray(x)?x.forEach(f):f(x),f(x?.material);const d=new wa(-1,1,1,-1,0,1);i.setRenderTarget(n.composer.renderTarget1),i.compile(l,d),i.setRenderTarget(null),i.compile(l,d),i.setRenderTarget(a),h.dispose();const m=i.info.programs??[],M=()=>m.filter(p=>!p.isReady()).length,g=Math.max(1,m.length);for(let p=M();p>0;p=M())o(1-p/g),await new Promise(x=>setTimeout(x,40));o(1)}async function JS(i,t,e,n,s,o,r,a){const c=[];t.traverse(u=>{u.frustumCulled&&(u.frustumCulled=!1,c.push(u))});const l=o.map(u=>u.visible),h=i.getRenderTarget();for(let u=0;u<o.length;u++){o.forEach((d,m)=>d.visible=m===u),i.setRenderTarget(n.mrt),i.render(t,e);const f=t.overrideMaterial;t.overrideMaterial=s.mat,i.setRenderTarget(s.rt),i.render(t,s.cam),t.overrideMaterial=f,i.setRenderTarget(h),r(u),await a()}o.forEach((u,f)=>u.visible=l[f]);for(const u of c)u.frustumCulled=!0}const Kr=["afternoon","golden","sunset","dusk"],sn=(i,t=1)=>{const e=new Zt(i);return[e.r*t,e.g*t,e.b*t]},yn=i=>[i.r,i.g,i.b],fa=Math.PI/180,Wh={golden:{az:-72,el:12,shadeMin:15,sun:sn("#ffc98a",1.02),shadow:sn("#8583ad"),rim:sn("#ffc07a",1.7),zenith:sn("#1b5c80"),mid:sn("#4d9cbc"),horizon:sn("#f4d6a8"),fog:sn("#e4d3b2"),fogD:.0011,glow:[1,.7,.36],glowA:.3,glowB:.5,haze:[.96,.8,.58],hazeA:.42,hgl:sn("#ffc58a"),hglA:.45,hglF:7,cTop:[1,.86,.6],cMid:[.86,.74,.72],cLow:[.44,.42,.62],cRim:[1,.86,.6],cRimK:.6,cBack:.5,cUnder:[1,.7,.45],cUnderA:.25,wisp:[1,.88,.74],disk:[2.2,1.85,1.3],stars:0,night:0,world:[1.05,.97,.87],far:[1.02,.94,.88],farHaze:.1,glint:.6,grade:[1.02,1,.97],sat:1.08,bloomS:.34,bloomR:.5,bloomT:.95,evening:.8,birds:1},sunset:{az:-160,el:4.5,shadeMin:13,sun:sn("#f7ae82",.88),shadow:sn("#6f5f96"),rim:sn("#ff9448",2.2),zenith:sn("#2a4a7a"),mid:sn("#b98aac"),horizon:sn("#ffb070"),fog:sn("#8f7aa8"),fogD:9e-4,glow:[1,.6,.28],glowA:.42,glowB:.6,haze:[1,.64,.4],hazeA:.38,hgl:sn("#ff8a5c"),hglA:.62,hglF:5,cTop:[1,.76,.46],cMid:[.95,.56,.52],cLow:[.42,.3,.5],cRim:[1,.72,.38],cRimK:.6,cBack:.5,cUnder:[1,.6,.36],cUnderA:.75,wisp:[1,.62,.5],disk:[2.6,1.95,1.2],stars:0,night:.3,world:[.98,.86,.8],far:[.52,.42,.64],farHaze:.2,glint:.85,grade:[1.02,.98,.96],sat:1.12,bloomS:.42,bloomR:.55,bloomT:.95,evening:.95,birds:.5},dusk:{az:-154,el:-3,shadeMin:18,sun:sn("#535d96"),shadow:sn("#444e80"),rim:sn("#ff9a6a",.7),zenith:sn("#141a46"),mid:sn("#3a4c7c"),horizon:sn("#dd8e6c"),fog:sn("#3c4570"),fogD:.001,glow:[1,.55,.35],glowA:.18,glowB:.12,haze:[.56,.45,.56],hazeA:.3,hgl:sn("#ff9a60"),hglA:.55,hglF:14,cTop:[.36,.31,.47],cMid:[.25,.24,.4],cLow:[.13,.14,.27],cRim:[.9,.55,.45],cRimK:.25,cBack:.25,cUnder:[.8,.44,.42],cUnderA:.4,wisp:[.6,.5,.66],disk:[0,0,0],stars:1,night:1,world:[.42,.46,.66],far:[.4,.43,.66],farHaze:.35,glint:0,grade:[.97,.98,1.04],sat:1.05,bloomS:.7,bloomR:.6,bloomT:.8,evening:1,birds:0}};function QS(i){const t=Ct.uSunDir.value,e=Ct.uSkySun.value;return{az:Math.atan2(e.x,e.z)/fa,el:Math.asin(e.y)/fa,shadeMin:Math.asin(t.y)/fa,sun:yn(Ct.uSunColor.value),shadow:yn(Ct.uShadowTint.value),rim:yn(Ct.uRimColor.value),zenith:yn(Ct.uSkyZenith.value),mid:yn(Ct.uSkyMid.value),horizon:yn(Ct.uSkyHorizon.value),fog:yn(Ct.uFogColor.value),fogD:Ct.uFogDensity.value,glow:yn(Ct.uSunGlow.value),glowA:Ct.uSunGlowAmt.value.x,glowB:Ct.uSunGlowAmt.value.y,haze:yn(Ct.uHaze.value),hazeA:Ct.uHazeAmt.value,hgl:yn(Ct.uHorizGlow.value),hglA:Ct.uHorizGlowK.value.x,hglF:Ct.uHorizGlowK.value.y,cTop:yn(Ct.uCloudTop.value),cMid:yn(Ct.uCloudMid.value),cLow:yn(Ct.uCloudLow.value),cRim:yn(Ct.uCloudRim.value),cRimK:Ct.uCloudK.value.x,cBack:Ct.uCloudK.value.y,cUnder:yn(Ct.uCloudUnder.value),cUnderA:Ct.uCloudK.value.z,wisp:yn(Ct.uWisp.value),disk:yn(Ct.uSunDisk.value),stars:Ct.uStars.value,night:Ct.uNight.value,world:yn(Ct.uWorldTint.value),far:yn(Ct.uFarTint.value),farHaze:Ct.uFarHaze.value,glint:Ct.uGlint.value,grade:yn(Ma.uGradeMul.value),sat:Ma.uSat.value,bloomS:i.bloom.strength,bloomR:i.bloom.radius,bloomT:i.bloom.threshold,evening:.65,birds:1}}function tp(i,t,e,n){const s=n;for(const o of Object.keys(i)){const r=i[o],a=t[o];if(Array.isArray(r)){const c=s[o],l=a;for(let h=0;h<3;h++)c[h]=r[h]+(l[h]-r[h])*e}else s[o]=r+(a-r)*e}return n}const ep=i=>{const t={...i};for(const e in t)Array.isArray(t[e])&&(t[e]=[...t[e]]);return t},Xh=(i,t,e)=>{const n=t*fa,s=e*fa;return i.set(Math.sin(n)*Math.cos(s),Math.sin(s),Math.cos(n)*Math.cos(s))},jS=3.6,$S=40;class tw{constructor(t,e,n){this.post=t,this.shadow=e;const s=QS(t);this.looks=[s,Wh.golden,Wh.sunset,Wh.dusk];const o=Kr.indexOf(n.get("time")??"afternoon");this.idx=o<0?0:o,this.cur=this.from=this.to=this.looks[this.idx],this.blend=ep(this.looks[0]),this.lapse=n.has("timelapse")&&n.get("timelapse")!=="0",this.lapse&&(this.idx=0),this.apply(this.lapse?this.looks[0]:this.cur),addEventListener("keydown",r=>{r.code==="KeyT"&&!r.repeat&&this.cycle()})}looks;from;to;k=1;idx=0;cur;lapse;lapseT=0;blend;lapseDone=!1;dirty=!0;shadowDir=new L;get preset(){return Kr[this.idx]}get evening(){return this.cur.evening}get birds(){return this.cur.birds}get night(){return this.cur.night}cycle(){this.set(Kr[(this.idx+1)%Kr.length])}set(t,e=!1){this.lapse=!1,this.idx=Kr.indexOf(t),this.from=ep(this.cur),this.to=this.looks[this.idx],this.k=e?1:0,e&&(this.cur=this.to),this.dirty=!0}along(t){const e=Math.min(2,Math.floor(t)),n=t-e;return tp(this.looks[e],this.looks[e+1],n*n*(3-2*n)*.35+n*.65,this.blend)}update(t){if(this.lapse&&!this.lapseDone){this.lapseT+=t;const e=Math.min(1,Math.max(0,(this.lapseT-2)/($S-4))),n=e<.7?e/.7*2.1:2.1+(e-.7)/.3*.9;this.cur=this.along(Math.min(3,n)),this.idx=Math.min(3,Math.round(n)),e>=1&&(this.lapseDone=!0,this.cur=this.looks[3]),this.dirty=!0}else if(this.k<1){this.k=Math.min(1,this.k+t/jS);const e=this.k*this.k*(3-2*this.k);this.cur=this.k>=1?this.to:tp(this.from,this.to,e,this.blend),this.dirty=!0}this.dirty&&(this.apply(this.cur),this.dirty=!1)}apply(t){Xh(Ct.uSkySun.value,t.az,t.el),Xh(Ct.uSunDir.value,t.az,Math.max(t.el,t.shadeMin)),this.shadow.dir=Xh(this.shadowDir,t.az,Math.max(t.el,3)),Ct.uSunColor.value.setRGB(...t.sun),Ct.uShadowTint.value.setRGB(...t.shadow),Ct.uRimColor.value.setRGB(...t.rim),Ct.uSkyZenith.value.setRGB(...t.zenith),Ct.uSkyMid.value.setRGB(...t.mid),Ct.uSkyHorizon.value.setRGB(...t.horizon),Ct.uFogColor.value.setRGB(...t.fog),Ct.uFogDensity.value=t.fogD,Ct.uSunGlow.value.setRGB(...t.glow),Ct.uSunGlowAmt.value.set(t.glowA,t.glowB),Ct.uHaze.value.setRGB(...t.haze),Ct.uHazeAmt.value=t.hazeA,Ct.uHorizGlow.value.setRGB(...t.hgl),Ct.uHorizGlowK.value.set(t.hglA,t.hglF),Ct.uCloudTop.value.setRGB(...t.cTop),Ct.uCloudMid.value.setRGB(...t.cMid),Ct.uCloudLow.value.setRGB(...t.cLow),Ct.uCloudRim.value.setRGB(...t.cRim),Ct.uCloudK.value.set(t.cRimK,t.cBack,t.cUnderA),Ct.uCloudUnder.value.setRGB(...t.cUnder),Ct.uWisp.value.setRGB(...t.wisp),Ct.uSunDisk.value.setRGB(...t.disk),Ct.uStars.value=t.stars,Ct.uNight.value=t.night,Ct.uWorldTint.value.setRGB(...t.world),Ct.uFarTint.value.setRGB(...t.far),Ct.uFarHaze.value=t.farHaze,Ct.uGlint.value=t.glint,Ma.uGradeMul.value.setRGB(...t.grade),Ma.uSat.value=t.sat,this.post.bloom.strength=t.bloomS,this.post.bloom.radius=t.bloomR,this.post.bloom.threshold=t.bloomT}}class ew{mesh;off;u;r=Xe(911);n;constructor(t=110){this.n=t;const e=new Zn(1,1),n=new U1;n.index=e.index,n.setAttribute("position",e.attributes.position),n.instanceCount=t,this.off=new F0(new Float32Array(t*4),4),this.off.setUsage(Ep),n.setAttribute("aOff",this.off),this.u=new Float32Array(t);for(let o=0;o<t;o++)this.spawn(o,0,!0);const s=new ke({glslVersion:wi,uniforms:{uTime:Ct.uTime,uNight:Ct.uNight},vertexShader:`
        uniform float uTime; uniform float uNight;
        in vec4 aOff;
        out vec2 vQ; out float vB;
        void main(){
          float ph = aOff.w, t = uTime;
          vec3 c = aOff.xyz + vec3(sin(t * 0.37 + ph) * 0.9 + sin(t * 1.3 + ph * 2.0) * 0.2,
                                   sin(t * 0.8 + ph * 1.7) * 0.28,
                                   cos(t * 0.29 + ph * 1.3) * 0.9);
          // Slow blink: long dark gaps, a soft pulse (some flies out of phase).
          float bl = sin(t * (0.9 + fract(ph) * 0.9) + ph * 5.0);
          vB = smoothstep(0.1, 0.8, bl) * uNight;
          float d = distance(c, cameraPosition);
          // Never smaller than ~7 px so they survive the paint filter.
          float s = max(0.09, d * 0.0075) * step(0.01, vB);
          vec3 right = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
          vec3 up = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
          vQ = position.xy * 2.0;
          gl_Position = projectionMatrix * viewMatrix * vec4(c + (right * position.x + up * position.y) * s, 1.0);
        }`,fragmentShader:`
        in vec2 vQ; in float vB;
        layout(location = 0) out vec4 gColor;
        layout(location = 1) out vec4 gNormal;
        void main(){
          float r = length(vQ);
          if (r > 1.0 || vB < 0.01) discard;
          float k = 1.0 - smoothstep(0.2, 1.0, r);
          gColor = vec4(mix(vec3(0.55, 0.9, 0.25), vec3(1.0, 1.0, 0.7), k) * (0.6 + 4.0 * k) * vB, 1.0);
          gNormal = vec4(0.5, 0.5, 0.0, -1.0);
        }`});this.mesh=new Ht(n,s),this.mesh.frustumCulled=!1}spawn(t,e,n){const s=this.r,o=s()<.8?F(s,-18,-6.2):F(s,4.2,7),r=n?e+F(s,-70,8):e-F(s,45,70);this.u[t]=o;const a=this.off.array;a[t*4]=qt(r)+o,a[t*4+1]=F(s,.35,1.7),a[t*4+2]=r,a[t*4+3]=s()*100}update(t,e){if(this.mesh.visible=e>.02,!this.mesh.visible)return;const n=this.off.array;let s=!1;for(let o=0;o<this.n;o++){const r=n[o*4+2];(r>t+12||r<t-90)&&(this.spawn(o,t,r<t-90),s=!0)}s&&(this.off.needsUpdate=!0)}}class nw{on;gl=null;ext=null;pending=[];free=[];open=null;gpu=new Map;cpu=new Map;calls=new Map;tris=new Map;cpuT=0;cpuName="";info0={calls:0,tris:0};constructor(t,e){if(this.on=e,!e)return;const n=t.getContext();this.ext=n.getExtension("EXT_disjoint_timer_query_webgl2"),this.gl=this.ext?n:null}add(t,e,n){const s=t.get(e)??{sum:0,n:0};s.sum+=n,s.n++,t.set(e,s)}begin(t,e){if(!this.on||(e&&(this.info0={calls:e.info.render.calls,tris:e.info.render.triangles}),!this.gl||!this.ext||this.open))return;const n=this.free.pop()??this.gl.createQuery();this.gl.beginQuery(this.ext.TIME_ELAPSED_EXT,n),this.open={name:t,q:n}}end(t,e){this.on&&(e&&(this.add(this.calls,t,e.info.render.calls-this.info0.calls),this.add(this.tris,t,e.info.render.triangles-this.info0.tris)),!(!this.gl||!this.ext||!this.open)&&(this.gl.endQuery(this.ext.TIME_ELAPSED_EXT),this.pending.push(this.open),this.open=null))}cpuBegin(t){this.on&&(this.cpuName=t,this.cpuT=performance.now())}cpuEnd(){this.on&&this.add(this.cpu,this.cpuName,performance.now()-this.cpuT)}cpuMark(t,e){this.on&&this.add(this.cpu,t,e)}poll(){if(!this.gl||!this.ext)return;const t=this.gl,e=t.getParameter(this.ext.GPU_DISJOINT_EXT);for(;this.pending.length;){const n=this.pending[0];if(!t.getQueryParameter(n.q,t.QUERY_RESULT_AVAILABLE))break;const s=t.getQueryParameter(n.q,t.QUERY_RESULT);e||this.add(this.gpu,n.name,s/1e6),this.free.push(n.q),this.pending.shift()}}reset(){this.gpu.clear(),this.cpu.clear(),this.calls.clear(),this.tris.clear()}report(){const t=e=>Object.fromEntries([...e].map(([n,s])=>[n,+(s.sum/Math.max(1,s.n)).toFixed(3)]));return{gpuMs:t(this.gpu),cpuMs:t(this.cpu),calls:t(this.calls),tris:t(this.tris)}}}const np=[{frame:"#d95b5b",shirt:"#fff6e6",scarf:"#f26b4e",hat:"#e8c882",skirt:"#385b8a"},{frame:"#3d8ea8",shirt:"#f4fbf7",scarf:"#f5b841",hat:"#e2be78",skirt:"#2e4d5e"},{frame:"#5e9e6e",shirt:"#fff9ec",scarf:"#e85d75",hat:"#ecd08f",skirt:"#486b58"},{frame:"#d89038",shirt:"#f7f3ff",scarf:"#4da8c9",hat:"#e6c37a",skirt:"#584a78"},{frame:"#7b6bb0",shirt:"#fff7ea",scarf:"#74c27c",hat:"#e9ca85",skirt:"#3f536e"},{frame:"#c96f8f",shirt:"#f5faff",scarf:"#f0a03e",hat:"#e4c27c",skirt:"#3c5472"}];function iw(i){let t=2166136261;for(let e=0;e<i.length;e++)t^=i.charCodeAt(e),t=Math.imul(t,16777619);return Math.abs(t)}function ip(i,t){let e=(i-t)%an;return e>an*.5&&(e-=an),e<-an*.5&&(e+=an),e}function sw(i,t,e){let n=(t-i+Math.PI)%(Math.PI*2)-Math.PI;return n<-Math.PI&&(n+=Math.PI*2),i+n*e}function sp(i){const t=new me,e=pt(new Cs(.32,.032,8,20),"#2c3138",R.plain);e.rotateY(Math.PI/2),t.add(new Ht(e,i));const n=pt(new Cs(.29,.014,6,18),"#d7dde2",R.metal);n.rotateY(Math.PI/2),t.add(new Ht(n,i));for(let o=0;o<4;o++){const r=pt(new Le(.007,.007,.58,5),"#c9d2d8",R.metal);r.rotateX(o*Math.PI/4),t.add(new Ht(r,i))}const s=pt(new Le(.028,.028,.09,8),"#aeb7bf",R.metal);return s.rotateZ(Math.PI/2),t.add(new Ht(s,i)),t}function ow(i,t,e){const n=np[iw(i)%np.length],s=ae(It.bike,1),o=ae(It.rider,1),r=ae(It.rider,.7,fn),a=new me,c=new me;a.add(c);const l=sp(s);l.position.set(0,.33,.56),c.add(l);const h=new me;h.position.set(0,.33,-.56),c.add(h);const u=sp(s);h.add(u);const f=pt(new Le(.018,.018,.62,6),n.frame,R.metal),d=new Ht(f,s);d.position.set(0,.3,.06),d.rotation.x=.22,h.add(d);const m=pt(new Le(.014,.014,.52,6),"#d8dee3",R.metal);m.rotateZ(Math.PI/2);const M=new Ht(m,s);M.position.set(0,.66,.14),h.add(M);const g=pt(new We(.28,.2,.22),"#c9a675",R.planks),p=new Ht(g,s);p.position.set(0,.48,-.11),h.add(p);const x=pt(new Le(.02,.02,.78,6),n.frame,R.metal),_=new Ht(x,s);_.position.set(0,.52,-.14),_.rotation.x=-.78,c.add(_);const v=pt(new Le(.02,.02,.62,6),n.frame,R.metal),y=new Ht(v,s);y.position.set(0,.58,.22),y.rotation.x=.24,c.add(y);const S=pt(new Le(.016,.016,.56,6),n.frame,R.metal),E=new Ht(S,s);E.position.set(0,.44,.4),E.rotation.x=1.1,c.add(E);const b=new Ht(pt(new We(.16,.06,.24),"#4c392d",R.plain),s);b.position.set(0,.89,.28),c.add(b);const T=new me;T.position.set(0,.34,.14),c.add(T);const C=new Ht(pt(new We(.09,.025,.07),"#333840",R.metal),s);C.position.set(-.14,.14,0),T.add(C);const P=new Ht(pt(new We(.09,.025,.07),"#333840",R.metal),s);P.position.set(.14,-.14,0),T.add(P);const z=new me;z.position.set(0,.92,.24),c.add(z);const N=new Ht(pt(new Ao(.22,.32,8),n.skirt,R.cloth),o);N.position.set(0,.04,.02),z.add(N);const I=new Ht(pt(new Le(.13,.15,.42,8),n.shirt,R.cloth),o);I.position.set(0,.31,-.04),I.rotation.x=-.24,z.add(I);for(const xt of[-1,1]){const Tt=new Ht(pt(new Le(.036,.032,.56,6),"#f3d2b8",R.skin),o);Tt.position.set(xt*.17,.27,-.27),Tt.rotation.x=-1.08,Tt.rotation.z=xt*.14,z.add(Tt)}const O=new Ht(pt(new ni(.135,10,8),"#f5d6bc",R.skin),o);O.position.set(0,.62,-.11),z.add(O);const B=new Ht(pt(new ni(.144,10,8),"#2c2426",R.hair),o);B.position.set(0,.63,-.07),z.add(B);const V=new Ht(pt(new Le(.26,.28,.025,12),n.hat,R.cloth),o);V.position.set(0,.72,-.1),V.rotation.x=.14,z.add(V);const rt=new Ht(pt(new Le(.13,.15,.11,10),n.hat,R.cloth),o);rt.position.set(0,.78,-.1),rt.rotation.x=.14,z.add(rt);const Q=new Ht(pt(new Le(.154,.154,.03,10),n.scarf,R.cloth),o);Q.position.set(0,.74,-.1),Q.rotation.x=.14,z.add(Q);const j=[];for(let xt=0;xt<5;xt++){const Tt=new Ht(pt(new We(.1-xt*.01,.016,.15),n.scarf,R.cloth),r);Tt.position.set(0,.49-xt*.02,.03+xt*.14),z.add(Tt),j.push(Tt)}const lt=xt=>{const Tt=new me;Tt.position.set(xt*.11,.86,.22);const G=new Ht(pt(new Le(.044,.036,.52,6),"#f3d2b8",R.skin),o);G.position.set(0,-.25,-.04),Tt.add(G);const J=new Ht(pt(new We(.075,.05,.14),"#f5f4f0",R.cloth),o);return J.position.set(0,-.5,-.06),Tt.add(J),c.add(Tt),Tt},Et=lt(-1),W=lt(1);Cl(c,Aa,Ar);const at=document.createElement("div");return at.className="clay-peer-tag",at.textContent=t,e.appendChild(at),{root:a,leanGroup:c,frontFork:h,frontWheel:u,rearWheel:l,crankGroup:T,leftLeg:Et,rightLeg:W,torso:z,scarfSegs:j,labelEl:at}}function rw(i){const t="summer-cycle",e="summer_cycle",n=new URLSearchParams(location.search);let s=(n.get("room")||"public").trim().slice(0,32)||"public";const o=n.get("ws")||"",r="clay_mp_uid_v1",a="clay_mp_handle_v1",c=()=>Math.random().toString(36).slice(2,10)+Date.now().toString(36).slice(-4),l=["Sora","Hana","Kaze","Aoi","Natsu","Mika","Ren","Yuki","Haru","Kai"],h=()=>l[Math.floor(Math.random()*l.length)]+(10+Math.floor(Math.random()*89)),u=n.get("uid")||localStorage.getItem(r)||c(),f=n.get("handle")||localStorage.getItem(a)||h();try{localStorage.setItem(r,u),localStorage.setItem(a,f)}catch{}const d=document.createElement("style");d.textContent=`
    #clay-mp-bar {
      position: fixed;
      top: 12px;
      left: 12px;
      z-index: 60;
      pointer-events: auto;
      display: inline-flex;
      align-items: center;
      gap: 7px;
      padding: 6px 10px;
      border-radius: 999px;
      background: rgba(25, 32, 42, 0.72);
      border: 1px solid rgba(255, 248, 228, 0.28);
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
      color: #fffaf0;
      font: 500 12px/1 -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      white-space: nowrap;
      box-shadow: 0 8px 24px rgba(24, 28, 36, 0.3);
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
      background: rgba(255, 241, 208, 0.16);
      color: #fde68a;
      font-weight: 600;
      font-size: 11px;
      max-width: 96px;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .clay-mp-btn {
      appearance: none;
      border: 1px solid rgba(255, 250, 238, 0.24);
      background: rgba(255, 250, 238, 0.1);
      color: #fffdf7;
      border-radius: 999px;
      padding: 4px 9px;
      font-size: 11px;
      font-weight: 600;
      cursor: pointer;
      transition: background 120ms ease;
    }
    .clay-mp-btn:hover {
      background: rgba(245, 184, 65, 0.34);
    }
    #clay-peer-labels {
      position: fixed;
      inset: 0;
      pointer-events: none;
      z-index: 12;
      overflow: hidden;
    }
    .clay-peer-tag {
      position: absolute;
      left: 0;
      top: 0;
      transform: translate(-50%, -100%);
      padding: 3px 8px;
      border-radius: 999px;
      background: rgba(24, 30, 38, 0.72);
      border: 1px solid rgba(255, 248, 228, 0.35);
      color: #fffbf0;
      font: 600 11px/1.2 -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      white-space: nowrap;
      display: none;
      text-shadow: 0 1px 2px rgba(0,0,0,0.45);
    }
    #clay-mp-toasts {
      position: fixed;
      top: 52px;
      left: 12px;
      z-index: 62;
      display: flex;
      flex-direction: column;
      gap: 6px;
      pointer-events: none;
    }
    .clay-mp-toast {
      background: rgba(25, 32, 42, 0.85);
      border: 1px solid rgba(255, 245, 220, 0.3);
      color: #fffaf0;
      padding: 7px 12px;
      border-radius: 10px;
      font: 600 12px/1.3 -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      box-shadow: 0 8px 20px rgba(0,0,0,0.28);
    }
  `,document.head.appendChild(d);const m=document.createElement("div");m.id="clay-peer-labels",document.body.appendChild(m);const M=document.createElement("div");M.id="clay-mp-bar",M.dataset.clayMp=t,M.innerHTML=`
    <span id="clay-mp-dot"></span>
    <span id="clay-mp-count">1 riding</span>
    <span id="clay-mp-room">#${s}</span>
    <button class="clay-mp-btn" id="clay-btn-join" type="button">Join friend</button>
    <button class="clay-mp-btn" id="clay-btn-invite" type="button">Invite</button>
    <button class="clay-mp-btn" id="clay-btn-private" type="button">Private</button>
  `,document.body.appendChild(M);const g=document.createElement("div");g.id="clay-mp-toasts",document.body.appendChild(g);const p=W=>W.stopPropagation();for(const W of["pointerdown","pointerup","mousedown","mouseup","click","touchstart","keydown","keyup"])M.addEventListener(W,p);const x=M.querySelector("#clay-mp-dot"),_=M.querySelector("#clay-mp-count"),v=M.querySelector("#clay-mp-room");function y(W){const at=document.createElement("div");at.className="clay-mp-toast",at.textContent=W,g.appendChild(at),setTimeout(()=>{at.style.transition="opacity 240ms ease",at.style.opacity="0",setTimeout(()=>at.remove(),260)},2800)}function S(){if(location.hostname.endsWith("clay.now")||location.hostname.endsWith("github.io"))return`https://clay.now/?exp=${encodeURIComponent(e)}&room=${encodeURIComponent(s)}`;const W=new URL(location.href);return W.searchParams.set("room",s),W.toString()}async function E(W="Invite copied"){const at=S();try{await navigator.clipboard.writeText(at),y(`${W}: #${s}`)}catch{y(`Room #${s} active`)}}const b=new Map;let T=null,C=null,P=null,z=null,N=0;function I(){const W=b.size+1;_.textContent=W===1?"1 riding":`${W} riding`}function O(W){const at=b.get(W);at&&(i.scene.remove(at.mesh.root),at.mesh.labelEl.remove(),b.delete(W),I())}function B(W,at,xt){if(!W||W===u)return;const Tt=Date.now(),G=i.getState(),J={x:typeof xt.x=="number"?xt.x:G.x,z:typeof xt.z=="number"?xt.z:G.z,u:typeof xt.u=="number"?xt.u:0,yaw:typeof xt.yaw=="number"?xt.yaw:0,speed:typeof xt.speed=="number"?xt.speed:0,steer:typeof xt.steer=="number"?xt.steer:0,lean:typeof xt.lean=="number"?xt.lean:0,crank:typeof xt.crank=="number"?xt.crank:0,wheel:typeof xt.wheel=="number"?xt.wheel:0,onFoot:!!xt.onFoot},tt=b.get(W);if(tt)tt.handle=at||tt.handle,tt.target=J,tt.seenAt=Tt;else{const Rt=at||"Cyclist",wt=ow(W,Rt,m),Pt=G.z+ip(J.z,G.z);wt.root.position.set(J.x,.02,Pt),wt.root.rotation.y=J.yaw,i.scene.add(wt.root),b.set(W,{uid:W,handle:Rt,target:J,curX:J.x,curZ:Pt,curYaw:J.yaw,curSteer:J.steer,curLean:J.lean,curSpeed:J.speed,wheelRot:J.wheel,crankRot:J.crank,seenAt:Tt,mesh:wt}),I()}}function V(W){if(!(!W||typeof W!="object"))if(W.t==="peers"&&Array.isArray(W.peers))for(const at of W.peers)at&&at.uid&&at.uid!==u&&B(at.uid,at.handle,at.state||{});else W.t==="state"&&W.uid&&W.uid!==u?B(W.uid,W.handle,W.state||{}):(W.t==="leave"||W.t==="bye")&&W.uid&&O(W.uid)}function rt(W){const at={...W,uid:u,handle:f};if(T&&T.readyState===WebSocket.OPEN)try{T.send(JSON.stringify(at))}catch{}if(C)try{C.postMessage(at)}catch{}}function Q(){if(z!==null&&(clearTimeout(z),z=null),P!==null&&(clearInterval(P),P=null),T){try{T.close()}catch{}T=null}if(C){try{C.close()}catch{}C=null}x.classList.remove("live"),v.textContent="#"+s;try{C=new BroadcastChannel(`clay-game:${t}:${s}`),C.onmessage=at=>V(at.data)}catch{}const W=o||`wss://clay.now/ws/game/${t}/${encodeURIComponent(s)}?mode=owner&uid=${encodeURIComponent(u)}&handle=${encodeURIComponent(f)}`;try{const at=new WebSocket(W);T=at,at.onopen=()=>{T===at&&(x.classList.add("live"),rt({t:"state",state:i.getState()}),P=window.setInterval(()=>{if(T&&T.readyState===WebSocket.OPEN)try{T.send(JSON.stringify({t:"ping"}))}catch{}},2e4))},at.onmessage=xt=>{try{V(JSON.parse(xt.data))}catch{}},at.onclose=()=>{T===at&&(x.classList.remove("live"),P!==null&&(clearInterval(P),P=null),z=window.setTimeout(Q,4500))},at.onerror=()=>{}}catch{}}function j(W){rt({t:"bye"});for(const at of Array.from(b.keys()))O(at);s=W;try{const at=new URL(location.href);at.searchParams.set("room",s),history.replaceState(null,"",at.toString())}catch{}Q()}M.querySelector("#clay-btn-join").addEventListener("click",()=>{const W=Array.from(b.values());if(!W.length){y(`No friends in #${s} yet — tap Invite!`);return}const at=W[N%W.length];N++;const xt=at.target.u>.3?-1.3:1.3,Tt=Math.max(-2.1,Math.min(2.1,at.target.u+xt)),G=at.curZ+3.8,J=Ie(G);i.warpTo(Tt,G,J,Math.max(4.5,at.curSpeed)),y(`Riding alongside ${at.handle}`)}),M.querySelector("#clay-btn-invite").addEventListener("click",()=>{E("Invite link copied")}),M.querySelector("#clay-btn-private").addEventListener("click",()=>{const W="ride-"+Math.random().toString(36).slice(2,6);j(W),E("Private room copied")});let lt=0;const Et=new L;return window.addEventListener("beforeunload",()=>rt({t:"bye"})),Q(),{shift(W){for(const at of b.values())at.curZ+=W,at.mesh.root.position.z+=W},update(W,at){const xt=Date.now(),Tt=i.getState();lt+=W,lt>=.072&&(lt=0,rt({t:"state",state:Tt}));const G=Math.min(1,W*10);for(const[J,tt]of b){if(xt-tt.seenAt>18e3){O(J);continue}const Rt=Tt.z+ip(tt.target.z,Tt.z),wt=qt(Rt)+tt.target.u;Math.abs(Rt-tt.curZ)>60?(tt.curX=wt,tt.curZ=Rt):(tt.curX+=(wt-tt.curX)*G,tt.curZ+=(Rt-tt.curZ)*G),tt.curYaw=sw(tt.curYaw,tt.target.yaw,G),tt.curSteer+=(tt.target.steer-tt.curSteer)*G,tt.curLean+=(tt.target.lean-tt.curLean)*G,tt.curSpeed+=(tt.target.speed-tt.curSpeed)*G,tt.wheelRot-=tt.curSpeed*W*3.1,tt.crankRot-=Math.max(.5,Math.abs(tt.curSpeed))*W*1.65;const Pt=tt.mesh;Pt.root.position.set(tt.curX,.02,tt.curZ),Pt.root.rotation.y=tt.curYaw,Pt.leanGroup.rotation.z=tt.curLean*.85,Pt.frontFork.rotation.y=tt.curSteer*1.1,Pt.frontWheel.rotation.x=tt.wheelRot,Pt.rearWheel.rotation.x=tt.wheelRot,Pt.crankGroup.rotation.x=tt.crankRot,Pt.leftLeg.rotation.x=Math.sin(tt.crankRot)*.42,Pt.rightLeg.rotation.x=Math.sin(tt.crankRot+Math.PI)*.42,Pt.torso.position.y=.92+Math.abs(Math.sin(tt.crankRot))*.022;const se=.06+Math.min(1,Math.abs(tt.curSpeed)/9)*.24,ft=4.5+Math.abs(tt.curSpeed)*1.2;for(let mt=0;mt<Pt.scarfSegs.length;mt++){const gt=Pt.scarfSegs[mt],_t=at*ft-mt*.85;gt.position.x=Math.sin(_t)*se*(mt+1)*.26,gt.position.y=.49-mt*.014+Math.cos(_t*1.1)*se*.12*(mt+1),gt.rotation.y=Math.cos(_t)*se*.9}Et.set(tt.curX,1.98,tt.curZ).project(i.camera);const dt=Math.hypot(tt.curX-Tt.x,tt.curZ-Tt.z);if(Et.z>-1&&Et.z<1&&dt<120){const mt=(Et.x*.5+.5)*innerWidth,gt=(-Et.y*.5+.5)*innerHeight,_t=Math.round(Math.abs(tt.curSpeed)*3.6);Pt.labelEl.textContent=_t>1?`${tt.handle} · ${_t} km/h`:tt.handle,Pt.labelEl.style.display="block",Pt.labelEl.style.left=`${mt.toFixed(1)}px`,Pt.labelEl.style.top=`${gt.toFixed(1)}px`}else Pt.labelEl.style.display="none"}}}}const kn=new URLSearchParams(location.search),Ds=kn.has("autoplay")&&kn.get("autoplay")!=="0",aw=kn.get("kuwahara")!=="0",eu=kn.has("skipintro")&&kn.get("skipintro")!=="0",cw=.03,lw=.04,hw=.05,uw=.06,fw=.01,dw=.15,pw=.6,mw=.06;if(!document.createElement("canvas").getContext("webgl2"))throw wu("This browser can't draw the ride","Summer Cycle needs WebGL 2. Try an up-to-date Chrome, Edge, Firefox or Safari, and check that hardware acceleration is turned on."),new Error("WebGL2 unavailable");let Ve;try{Ve=new z3({antialias:!1,powerPreference:"high-performance",stencil:!1})}catch(i){throw wu("The graphics couldn't start","Your browser refused to create a WebGL 2 context. Closing other 3D tabs or restarting the browser usually helps."),i}Ve.domElement.addEventListener("webglcontextlost",i=>{i.preventDefault(),wu("The graphics took a break","The GPU reset or the browser reclaimed the 3D context. Reload to keep riding.")});Ve.domElement.addEventListener("webglcontextrestored",()=>location.reload());Ve.setPixelRatio(Math.min(devicePixelRatio,1.5));Ve.setSize(innerWidth,innerHeight);Ve.autoClear=!0;Ve.info.autoReset=!1;Ve.outputColorSpace=ci;document.body.appendChild(Ve.domElement);Ct.uLeafTex.value=Sb(Ve);Ct.uSignTex.value=rb(Ve);const os=new WS(eu);window.__loader=os;os.advance(cw,"trees");const Sr=[],gw=performance.now(),xl=()=>new Promise(i=>{const t=setTimeout(i,120);requestAnimationFrame(()=>setTimeout(()=>(clearTimeout(t),i()),0))});async function Pl(i,t,e,n){const s=performance.now(),o=n();return Sr.push([i,Math.round(performance.now()-s)]),os.advance(e,t),await xl(),o}await xl();const ei=new Lp,Cc=Jb();for(let i=0;i<Cc.length;i++)await Pl(`proto${i}`,i<Cc.length*.55?"trees":"grass",hw/Cc.length,Cc[i]);const _i=new Wc(!1),op=["rice","houses","poles","road"];for(let i=0;i<Wc.CHUNKS;i++)await Pl(`chunk${i}`,op[Math.floor(i/Wc.CHUNKS*op.length)],uw/Wc.CHUNKS,()=>_i.addChunk(i));kn.has("nospec")||_i.specialize();ei.add(_i.root);const ya=await Pl("sky","sky",lw,()=>new cy);ei.add(ya.group);ei.add(ya.motes);const zn=await Pl("rider","rider",fw,()=>new jy);Cl(zn.lean,Aa,Ar);ei.add(zn.root);ei.add(zn.walker);const Mo=new my;ei.add(Mo.group);const Tu=new ew;ei.add(Tu.mesh);const Ml=new tb(2048,55),Dm=new eb(Math.floor(innerWidth*.5),Math.floor(innerHeight*.5)),Yh=kn.get("start"),Kt=new o_(Ds,Yh!==null&&Number.isFinite(Number(Yh))?Number(Yh):void 0),xe=new d_(innerWidth/innerHeight),qh=kn.get("cam");qh==="fpp"?xe.fpp=1:qh&&(xe.mode=qh);if(!kn.has("nospec"))for(const i of[zn.root,zn.walker,Mo.group,Tu.mesh])cm(i);const Kn=new $3(Ve,innerWidth,innerHeight,{kuwahara:aw,msaa:Number(kn.get("msaa")??4)}),pn=new nw(Ve,kn.has("prof"));Kn.prof=pn;const vw=kn.has("msaa"),Ae={run:0,calib:[],refresh:0,win:[],winSum:0,check:0,bad:0,cooldown:0,log:[]},rp=[240,165,144,120,100,90,75,60,50];function xw(i){if(vw||Kn.msaa===0||!cr||ur||document.hidden||i>250||(Ae.run+=i,Ae.run<1e3))return;if(!Ae.refresh){if(Ae.calib.push(i),Ae.run<3e3)return;const n=[...Ae.calib].sort((l,h)=>l-h),s=n[Math.floor(n.length/2)],o=n[Math.floor(n.length*.1)],r=(s-o)/s<.1,a=rp.find(l=>Math.abs(1e3/l-s)/(1e3/l)<.08),c=s<12?a??1e3/s:r&&a||60;Ae.refresh=1e3/c,Ae.log.push(`refresh ${Math.round(c)} Hz (median ${s.toFixed(2)} ms, p10 ${o.toFixed(2)}${s>=12&&!r?", loose -> 60":""})`);return}for(Ae.win.push(i),Ae.winSum+=i;Ae.winSum>3e3;)Ae.winSum-=Ae.win.shift();if(Ae.cooldown-=i,Ae.check+=i,Ae.check<1e3)return;if(Ae.check=0,Ae.win.length>30){const n=[...Ae.win].sort((a,c)=>a-c),s=n[Math.floor(n.length/2)],o=n[Math.floor(n.length*.1)],r=rp.find(a=>Math.abs(1e3/a-s)/(1e3/a)<.08);r&&(s-o)/s<.1&&1e3/r<Ae.refresh*.9&&(Ae.refresh=1e3/r,Ae.log.push(`refresh -> ${r} Hz`))}if(Ae.cooldown>0)return;const t=Math.max(Ae.refresh,1e3/75)*1.25,e=Ae.win.filter(n=>n>t).length/Ae.win.length;if(Ae.bad=e>.2?Ae.bad+1:0,Ae.bad>=2){const n=Kn.msaa>2?2:0;Ae.log.push(`t=${Pi.toFixed(1)}s: ${Math.round(e*100)}% frames > ${t.toFixed(1)} ms -> msaa ${n}`),Kn.setMsaa(n),Ae.bad=0,Ae.cooldown=6e3,Ae.win.length=0,Ae.winSum=0}}const fo=new tw(Kn,Ml,kn);{const i=performance.now();let t=0;await ZS(Ve,ei,xe.cam,Kn,Ml,r=>{os.advance((r-t)*dw,"paint"),t=r},xl),Sr.push(["compile",Math.round(performance.now()-i)]);const[e,...n]=_i.root.children,s=[...e.children,...n,ya.group,ya.motes,zn.root,Mo.group];let o=performance.now();await JS(Ve,ei,xe.cam,Kn,Ml,s,r=>{const a=performance.now();Sr.push([`draw${r}`,Math.round(a-o)]),o=a,os.advance(pw/s.length,r<s.length-3?"paint":"cicadas")},xl)}const Ps=new HS,bl=new S_(()=>Ps.start(),()=>{ce.onFoot||xe.toggle()});Ps.bindKeys();addEventListener("keydown",i=>{i.code==="KeyB"&&!i.repeat&&zn.bike.ringBell()});const Im=document.getElementById("hud");(Ds||kn.has("nohud"))&&(Im.style.display="none");const ce=new y_(_i,zn,Kt,xe,Ps,Ve.domElement,!(Ds||kn.has("nohud")));xe.clear=ce;const ap=rw({scene:ei,camera:xe.cam,getState:()=>({x:ce.onFoot?ce.x:Kt.x,z:ce.onFoot?ce.z:Kt.z,u:(ce.onFoot?ce.x:Kt.x)-qt(ce.onFoot?ce.z:Kt.z),yaw:ce.onFoot?ce.yaw:Kt.yaw,speed:ce.onFoot?ce.speed:Kt.speed,steer:Kt.steer,lean:Kt.lean,crank:Kt.crank,wheel:Kt.wheel,onFoot:ce.onFoot}),warpTo:(i,t,e,n)=>{ce.onFoot?ce.teleport(i,t,e):(Kt.x=qt(t)+i,Kt.z=t,Kt.yaw=e,Kt.speed=n)}});xe.mouseLook=!Ds;ce.lockRiding=!Ds;const Pa=Ve.domElement,Nm=()=>{try{Pa.requestPointerLock()?.catch?.(()=>{})}catch{}};addEventListener("pointermove",i=>{document.pointerLockElement===Pa&&!ce.onFoot&&xe.lookBy(i.movementX,i.movementY)});const wo=document.createElement("div");wo.textContent="click to look around";Object.assign(wo.style,{position:"fixed",left:"50%",bottom:"3.5%",transform:"translateX(-50%)",font:'400 12px/1 "Georgia", "Times New Roman", serif',letterSpacing:"0.2em",color:"rgba(255, 252, 240, 0.7)",textShadow:"0 1px 3px rgba(40, 30, 20, 0.45)",pointerEvents:"none",userSelect:"none",opacity:"0",transition:"opacity 0.8s ease",display:Ds||kn.has("nohud")?"none":"block"});document.body.appendChild(wo);let cp=0;const Eu=()=>{Ds||ce.onFoot||gr.paused||(wo.style.opacity="1",clearTimeout(cp),cp=window.setTimeout(()=>wo.style.opacity="0",2e3))};document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===Pa?wo.style.opacity="0":Eu()});const Mw=kn.get("fs")!=="0",gr=new KS(Pa,{onPause:()=>{Ps.setPaused(!0),wo.style.opacity="0"},onResume:i=>{Ps.setPaused(!1),ia=performance.now(),i&&!Ds&&Nm()},lookHint:()=>Eu()});addEventListener("resize",()=>{Ve.setSize(innerWidth,innerHeight),xe.cam.aspect=innerWidth/innerHeight,xe.cam.updateProjectionMatrix(),Kn.setSize(innerWidth,innerHeight),Dm.setSize(Math.floor(innerWidth*.5),Math.floor(innerHeight*.5)),gr.paused&&Kn.render(ei,xe.cam,Pi)});let Kh=0,Rc=0,yl=0;const na=[];let ia=performance.now(),Pi=0;const Ys=new L,bw=new L;let Pc={trees:0,houses:0};function yw(i,t){const e=-Math.sin(Kt.yaw),n=-Math.cos(Kt.yaw);let s=_i.contact(i,t,.35);for(const[o,r]of[[.75,.28],[-.45,.25]]){const a=_i.contact(i+e*o,t+n*o,r);a.pen>s.pen&&(s=a)}return s}const qc=8,_w=.45,Lc=document.getElementById("fade");let sa=0,ur=!1;function Kc(i){if(gr.paused){ia=i,requestAnimationFrame(Kc);return}const t=i-ia;let e=t/1e3;if(ia=i,e>.1&&(e=.1),sa<qc)sa++,e=0,os.advance(mw/qc,"cicadas");else if(eu){const a=Math.min(1,Pi/_w);Lc.style.opacity=String(1-a*a*(3-2*a)),a>=1&&Lc.style.display!=="none"&&(Lc.style.display="none")}if(Pi+=e,Ct.uTime.value=Pi,ce.enabled=cr&&!ur,gr.enabled=cr&&!ur,ce.bikeActive){const a=Math.max(1,Math.ceil(Math.abs(Kt.speed)*e/.1));let c=0;for(let l=0;l<a;l++)Kt.update(e/a,bl,yw),c=Math.max(c,Kt.bumpImpulse);Kt.bumpImpulse=c}else Kt.bumpImpulse=0;ce.update(e,bl,Pi),ce.playerZ<-an&&(Kt.z+=an,ce.shift(an),xe.shift(an),Mo.shift(an),ap.shift(an));const n=ce.playerX,s=ce.playerZ;pn.cpuBegin("world"),_i.update(s),pn.cpuEnd(),pn.cpuBegin("rider"),zn.root.position.set(Kt.x,.02,Kt.z),zn.root.rotation.y=Kt.yaw;const o=ce.onFoot;if(zn.update(e,{speed:Kt.speed,steer:o?Kt.steer*1.6*(1-ce.kick)+ce.parkSteer:Kt.steer*1.6,lean:o?Kt.lean*(1-ce.kick)+ce.parkLean:Kt.lean,crank:Kt.crank,wheel:Kt.wheel,pedaling:o?0:Kt.pedaling,time:Pi,kick:ce.kick,sprint:o?0:Kt.sprint},o?ce.foot:void 0),zn.bike.bump(Kt.bumpImpulse),pn.cpuEnd(),pn.cpuBegin("camera+tod"),o&&xe.mode!=="custom"?ce.updateCamera(e,xe.cam):xe.update(e,Kt,Pi,zn),ya.follow(xe.cam.position),fo.update(e),ap.update(e,Pi),pn.cpuEnd(),pn.cpuBegin("birds"),Mo.activity=fo.birds,Mo.update(e,Pi,xe.cam,bw.set(n,0,s)),pn.cpuEnd(),pn.cpuBegin("fireflies"),Tu.update(s,fo.night),zn.bike.setLamp(fo.night),pn.cpuEnd(),pn.cpuBegin("audio"),Ps.state==="running"){Pc=_i.closeness(n,s);const a=n-qt(s),c=Math.max(0,Math.min(1,1-(a+4.9)/12))*(1-Pc.houses*.5),l=.2+.2*(.5+.5*Math.sin(s*.037)*Math.sin(s*.011));Ps.update(e,Math.abs(Kt.speed),Math.abs(Kt.cadence),Math.abs(Kt.wheelRate),Kt.pedaling,Kt.brakePressure,{steer:Math.max(-1,Math.min(1,Kt.steer/.3)),bump:Kt.bumpImpulse,roughness:l,water:c,trees:Pc.trees,houses:Pc.houses,evening:fo.evening})}if(pn.cpuEnd(),o){xe.cam.getWorldDirection(Ys);const a=Math.hypot(Ys.x,Ys.z)||1;Ys.set(n+Ys.x/a*22,0,s+Ys.z/a*22)}else Ys.set(Kt.x-Math.sin(Kt.yaw)*30,0,Kt.z-Math.cos(Kt.yaw)*30);Ve.info.reset();const r=performance.now();if(pn.begin("shadow",Ve),Ml.update(Ve,ei,Ys),pn.end("shadow",Ve),pn.begin("reflection",Ve),_i.reflectLod(!0),Dm.update(Ve,ei,xe.cam,-.22),_i.reflectLod(!1),pn.end("reflection",Ve),Kn.setNear(xe.cam.near),Kn.render(ei,xe.cam,Pi),pn.cpuMark("render submit",performance.now()-r),pn.cpuMark("frame total",performance.now()-i),pn.poll(),Im.textContent=o?"":`${Math.round(Kt.speed*3.6)} km/h`,Kh++,Rc+=e,Rc>=1&&(yl=Kh/Rc,na.push(Math.round(yl)),na.length>3600&&na.splice(0,na.length-3600),Kh=0,Rc=0),xw(t),cr||Sr.push([`warm${sa}`,Math.round(performance.now()-i)]),sa===qc&&!cr)if(cr=!0,Kn.warmSmaa(),Sr.push(["total",Math.round(performance.now()-gw)]),eu)os.remove();else{Lc.style.display="none",ur=!0,os.ready(a=>{Ps.start(),a&&Mw&&gr.enterFullscreen(),Ds||(a?Nm():Eu()),ur=!1,ia=performance.now(),os.dissolve(),requestAnimationFrame(Kc)});return}requestAnimationFrame(Kc)}let cr=!1;requestAnimationFrame(Kc);window.__ride={scene:ei,bike:zn.bike,post:Kn,birds:Mo,prof:pn,world:_i,get aaLog(){return Ae.log},get sprint(){return{held:bl.sprint,k:Kt.sprint,speed:Kt.speed}},setSprint(i){bl.sprint=i},get msaa(){return Kn.msaa},get ready(){return sa>=qc},get fps(){return yl},get waiting(){return ur},get loadProgress(){return os.progress},bootLog:Sr,fpsLog:na,pause:gr,get time(){return Pi},get audio(){return Ps.state},setCam(i){i==="fpp"?(xe.mode="chase",xe.fpp=1):i==="tpp"?(xe.mode="chase",xe.fpp=0):(xe.fpp=0,xe.mode=i)},toggleView(){xe.toggle()},mouseLook(i,t){xe.mouseLook=!0,xe.lookBy(i,t)},get look(){return{enabled:xe.mouseLook,...xe.lookState,locked:document.pointerLockElement===Pa}},view(i,t,e,n,s,o){xe.fpp=0,xe.mode="custom",xe.customPos.set(i,t,e),xe.customLook.set(n,s,o)},roadX(i){return qt(i)},cycleCam(){xe.cycle()},get camMode(){return xe.mode},headScreen(){const i=zn.headWorld(new L).project(xe.cam);return{x:(i.x+1)/2*innerWidth,y:(1-i.y)/2*innerHeight,z:i.z}},explore:{get state(){return{mode:ce.mode,x:ce.x,z:ce.z,u:ce.x-qt(ce.z),y:ce.y,yaw:ce.yaw,speed:ce.speed,bikeDist:ce.bikeDistance,bikeVisible:zn.root.visible,inHouse:tu(ce.x,ce.z,0)>0}},pressF(){ce.pressF()},teleport(i,t,e){ce.teleport(i,t,e)},orbit(i,t,e){ce.setOrbit(i,t,e)},walk(i,t,e=!1){ce.autoWalk=i||t?{dx:i,dz:t,run:e}:null},faceYaw(i){ce.yaw=i},lookAround(i){ce.lookAround=i}},get timeOfDay(){return fo.preset},setTime(i,t=!1){fo.set(i,t)},get fppBlend(){return xe.fppBlend},place(i,t,e,n=0){Kt.x=qt(t)+i,Kt.z=t,Kt.yaw=Ie(t)+n,Kt.speed=e},setAutoplay(i){Kt.autoplay=i},obstacles(){return _i.obstacles().map(i=>({u:i.x-qt(i.z),z:i.z,r:i.r}))},get ctl(){return{x:Kt.x,z:Kt.z,u:Kt.x-qt(Kt.z),yaw:Kt.yaw,speed:Kt.speed,bumped:Kt.bumped}},stats(){const i=Ve.getContext(),t=i.getExtension("WEBGL_debug_renderer_info");return{renderer:t?i.getParameter(t.UNMASKED_RENDERER_WEBGL):"unknown",calls:Ve.info.render.calls,triangles:Ve.info.render.triangles,sceneCalls:Kn.sceneCalls,sceneTris:Kn.sceneTris,geometries:Ve.info.memory.geometries,fps:Math.round(yl),speed:Kt.speed,z:Kt.z}}};
