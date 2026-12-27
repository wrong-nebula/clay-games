(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const fc="187",ud=0,$c=1,fd=2,Pr=1,hd=2,yr=3,bs=0,zn=1,Ye=2,Ms=0,hi=1,ea=2,Zc=3,Jc=4,dd=5,Ys=100,pd=101,md=102,gd=103,xd=104,_d=200,vd=201,Md=202,Sd=203,Ff=204,Of=205,yd=206,bd=207,wd=208,Ed=209,Td=210,Ad=211,Rd=212,Cd=213,Pd=214,gl=0,xl=1,_l=2,Or=3,vl=4,Ml=5,Sl=6,yl=7,Bf=0,Ld=1,Id=2,zi=0,hc=1,dc=2,pc=3,_a=4,mc=5,gc=6,xc=7,zf=300,Qs=301,Br=302,Ra=303,Ca=304,js=1e3,Oi=1001,bl=1002,An=1003,Dd=1004,so=1005,fn=1006,Pa=1007,Qi=1008,Yn=1009,kf=1010,Gf=1011,zr=1012,_c=1013,Ei=1014,di=1015,Hn=1016,vc=1017,Mc=1018,tr=1020,Hf=35902,Vf=35899,Wf=1021,Xf=1022,yi=1023,is=1026,ji=1027,Sc=1028,yc=1029,ws=1030,bc=1031,wc=1033,Xo=33776,qo=33777,Yo=33778,Ko=33779,wl=35840,El=35841,Tl=35842,Al=35843,Rl=36196,Cl=37492,Pl=37496,Ll=37488,Il=37489,na=37490,Dl=37491,Nl=37808,Ul=37809,Fl=37810,Ol=37811,Bl=37812,zl=37813,kl=37814,Gl=37815,Hl=37816,Vl=37817,Wl=37818,Xl=37819,ql=37820,Yl=37821,Kl=36492,$l=36494,Zl=36495,Jl=36283,Ql=36284,ia=36285,jl=36286,Nd=3200,tc=0,Ud=1,Ji="",en="srgb",sa="srgb-linear",ra="linear",He="srgb",La=7680,Fd=519,Od=512,Bd=513,zd=514,qf=515,kd=516,Gd=517,Yf=518,Kf=519,$f=35044,Sn=35048,Qc="300 es",pi=2e3,kr=2001;function Hd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function oa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Vd(){const i=oa("canvas");return i.style.display="block",i}const jc={};function aa(...i){const t="THREE."+i.shift();console.log(t,...i)}function Zf(i){const t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function de(...i){i=Zf(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ue(...i){i=Zf(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function $o(...i){const t=i.join(" ");t in jc||(jc[t]=!0,de(...i))}function Wd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const Xd={[gl]:gl,[_l]:Sl,[vl]:vl,[Or]:Ml,[xl]:xl,[Sl]:_l,[yl]:yl,[Ml]:Or};class As{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ia=Math.PI/180,ec=180/Math.PI;function rs(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Pn[i&255]+Pn[i>>8&255]+Pn[i>>16&255]+Pn[i>>24&255]+"-"+Pn[t&255]+Pn[t>>8&255]+"-"+Pn[t>>16&15|64]+Pn[t>>24&255]+"-"+Pn[e&63|128]+Pn[e>>8&255]+"-"+Pn[e>>16&255]+Pn[e>>24&255]+Pn[n&255]+Pn[n>>8&255]+Pn[n>>16&255]+Pn[n>>24&255]).toLowerCase()}function Te(i,t,e){return Math.max(t,Math.min(e,i))}function qd(i,t){return(i%t+t)%t}function Da(i,t,e){return(1-e)*i+e*t}function Yd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function va(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Jf(i,t){if(t.constructor===Float32Array)return i;const e=va(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Qf(i,t){if(t.constructor===Float32Array)return i;const e=va(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}class It{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Te(this.x,t.x,e.x),this.y=Te(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Te(this.x,t,e),this.y=Te(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class bi{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3],d=r[o+0],p=r[o+1],g=r[o+2],S=r[o+3];if(f!==S||l!==d||c!==p||u!==g){let m=l*d+c*p+u*g+f*S;m<0&&(d=-d,p=-p,g=-g,S=-S,m=-m);let h=1-a;if(m<.9995){const _=Math.acos(m),y=Math.sin(_);h=Math.sin(h*_)/y,a=Math.sin(a*_)/y,l=l*h+d*a,c=c*h+p*a,u=u*h+g*a,f=f*h+S*a}else{l=l*h+d*a,c=c*h+p*a,u=u*h+g*a,f=f*h+S*a;const _=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=_,c*=_,u*=_,f*=_}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],f=r[o],d=r[o+1],p=r[o+2],g=r[o+3];return t[e]=a*g+u*f+l*p-c*d,t[e+1]=l*g+u*d+c*f-a*p,t[e+2]=c*g+u*p+a*d-l*f,t[e+3]=u*g-a*f-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),f=a(r/2),d=l(n/2),p=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*u*f+c*p*g,this._y=c*p*f-d*u*g,this._z=c*u*g+d*p*f,this._w=c*u*f-d*p*g;break;case"YXZ":this._x=d*u*f+c*p*g,this._y=c*p*f-d*u*g,this._z=c*u*g-d*p*f,this._w=c*u*f+d*p*g;break;case"ZXY":this._x=d*u*f-c*p*g,this._y=c*p*f+d*u*g,this._z=c*u*g+d*p*f,this._w=c*u*f-d*p*g;break;case"ZYX":this._x=d*u*f-c*p*g,this._y=c*p*f+d*u*g,this._z=c*u*g-d*p*f,this._w=c*u*f+d*p*g;break;case"YZX":this._x=d*u*f+c*p*g,this._y=c*p*f+d*u*g,this._z=c*u*g-d*p*f,this._w=c*u*f-d*p*g;break;case"XZY":this._x=d*u*f-c*p*g,this._y=c*p*f-d*u*g,this._z=c*u*g+d*p*f,this._w=c*u*f+d*p*g;break;default:de("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],f=e[10],d=n+a+f;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>f){const p=2*Math.sqrt(1+n-a-f);this._w=(u-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>f){const p=2*Math.sqrt(1+a-n-f);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+u)/p}else{const p=2*Math.sqrt(1+f-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Te(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){const c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class z{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(tu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(tu.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),u=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*u,this.y=n+l*u+a*c-r*f,this.z=s+l*f+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Te(this.x,t.x,e.x),this.y=Te(this.y,t.y,e.y),this.z=Te(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Te(this.x,t,e),this.y=Te(this.y,t,e),this.z=Te(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Na.copy(this).projectOnVector(t),this.sub(Na)}reflect(t){return this.sub(Na.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Na=new z,tu=new bi;class _e{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){const u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],f=n[7],d=n[2],p=n[5],g=n[8],S=s[0],m=s[3],h=s[6],_=s[1],y=s[4],M=s[7],E=s[2],T=s[5],x=s[8];return r[0]=o*S+a*_+l*E,r[3]=o*m+a*y+l*T,r[6]=o*h+a*M+l*x,r[1]=c*S+u*_+f*E,r[4]=c*m+u*y+f*T,r[7]=c*h+u*M+f*x,r[2]=d*S+p*_+g*E,r[5]=d*m+p*y+g*T,r[8]=d*h+p*M+g*x,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],f=u*o-a*c,d=a*l-u*r,p=c*r-o*l,g=e*f+n*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const S=1/g;return t[0]=f*S,t[1]=(s*c-u*n)*S,t[2]=(a*n-s*o)*S,t[3]=d*S,t[4]=(u*e-s*l)*S,t[5]=(s*r-a*e)*S,t[6]=p*S,t[7]=(n*l-c*e)*S,t[8]=(o*e-n*r)*S,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return $o("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ua.makeScale(t,e)),this}rotate(t){return $o("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ua.makeRotation(-t)),this}translate(t,e){return $o("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ua.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ua=new _e,eu=new _e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nu=new _e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Kd(){const i={enabled:!0,workingColorSpace:sa,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===He&&(s.r=ki(s.r),s.g=ki(s.g),s.b=ki(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===He&&(s.r=Js(s.r),s.g=Js(s.g),s.b=Js(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ji?ra:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[sa]:{primaries:t,whitePoint:n,transfer:ra,toXYZ:eu,fromXYZ:nu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:en},outputColorSpaceConfig:{drawingBufferColorSpace:en}},[en]:{primaries:t,whitePoint:n,transfer:He,toXYZ:eu,fromXYZ:nu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:en}}}),i}const Ae=Kd();function ki(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Js(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ps;class $d{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ps===void 0&&(Ps=oa("canvas")),Ps.width=t.width,Ps.height=t.height;const s=Ps.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ps}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=oa("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ki(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ki(e[n]/255)*255):e[n]=ki(e[n]);return{data:e,width:t.width,height:t.height}}else return de("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Zd=0;class Ec{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=rs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Fa(s[o].image)):r.push(Fa(s[o]))}else r=Fa(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Fa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?$d.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(de("Texture: Unable to serialize Texture."),{})}let Jd=0;const Oa=new z;class Dn extends As{constructor(t=Dn.DEFAULT_IMAGE,e=Dn.DEFAULT_MAPPING,n=Oi,s=Oi,r=fn,o=Qi,a=yi,l=Yn,c=Dn.DEFAULT_ANISOTROPY,u=Ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=rs(),this.name="",this.source=new Ec(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new It(0,0),this.repeat=new It(1,1),this.center=new It(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new _e,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Oa).x}get height(){return this.source.getSize(Oa).y}get depth(){return this.source.getSize(Oa).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){de(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){de(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==zf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case js:t.x=t.x-Math.floor(t.x);break;case Oi:t.x=t.x<0?0:1;break;case bl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case js:t.y=t.y-Math.floor(t.y);break;case Oi:t.y=t.y<0?0:1;break;case bl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Dn.DEFAULT_IMAGE=null;Dn.DEFAULT_MAPPING=zf;Dn.DEFAULT_ANISOTROPY=1;class un{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],u=l[4],f=l[8],d=l[1],p=l[5],g=l[9],S=l[2],m=l[6],h=l[10];if(Math.abs(u-d)<.01&&Math.abs(f-S)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+S)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+h-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,M=(p+1)/2,E=(h+1)/2,T=(u+d)/4,x=(f+S)/4,b=(g+m)/4;return y>M&&y>E?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=T/n,r=x/n):M>E?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=T/s,r=b/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=x/r,s=b/r),this.set(n,s,r,e),this}let _=Math.sqrt((m-g)*(m-g)+(f-S)*(f-S)+(d-u)*(d-u));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(f-S)/_,this.z=(d-u)/_,this.w=Math.acos((c+p+h-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Te(this.x,t.x,e.x),this.y=Te(this.y,t.y,e.y),this.z=Te(this.z,t.z,e.z),this.w=Te(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Te(this.x,t,e),this.y=Te(this.y,t,e),this.z=Te(this.z,t,e),this.w=Te(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Qd extends As{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new un(0,0,t,e),this.scissorTest=!1,this.viewport=new un(0,0,t,e),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Dn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:fn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ec(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Vn extends Qd{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class jf extends Dn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=An,this.minFilter=An,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class jd extends Dn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=An,this.minFilter=An,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}class De{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,u,f,d,p,g,S,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,u,f,d,p,g,S,m)}set(t,e,n,s,r,o,a,l,c,u,f,d,p,g,S,m){const h=this.elements;return h[0]=t,h[4]=e,h[8]=n,h[12]=s,h[1]=r,h[5]=o,h[9]=a,h[13]=l,h[2]=c,h[6]=u,h[10]=f,h[14]=d,h[3]=p,h[7]=g,h[11]=S,h[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new De().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,n=t.elements,s=1/Ls.setFromMatrixColumn(t,0).length(),r=1/Ls.setFromMatrixColumn(t,1).length(),o=1/Ls.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){const d=o*u,p=o*f,g=a*u,S=a*f;e[0]=l*u,e[4]=-l*f,e[8]=c,e[1]=p+g*c,e[5]=d-S*c,e[9]=-a*l,e[2]=S-d*c,e[6]=g+p*c,e[10]=o*l}else if(t.order==="YXZ"){const d=l*u,p=l*f,g=c*u,S=c*f;e[0]=d+S*a,e[4]=g*a-p,e[8]=o*c,e[1]=o*f,e[5]=o*u,e[9]=-a,e[2]=p*a-g,e[6]=S+d*a,e[10]=o*l}else if(t.order==="ZXY"){const d=l*u,p=l*f,g=c*u,S=c*f;e[0]=d-S*a,e[4]=-o*f,e[8]=g+p*a,e[1]=p+g*a,e[5]=o*u,e[9]=S-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const d=o*u,p=o*f,g=a*u,S=a*f;e[0]=l*u,e[4]=g*c-p,e[8]=d*c+S,e[1]=l*f,e[5]=S*c+d,e[9]=p*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const d=o*l,p=o*c,g=a*l,S=a*c;e[0]=l*u,e[4]=S-d*f,e[8]=g*f+p,e[1]=f,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=p*f+g,e[10]=d-S*f}else if(t.order==="XZY"){const d=o*l,p=o*c,g=a*l,S=a*c;e[0]=l*u,e[4]=-f,e[8]=c*u,e[1]=d*f+S,e[5]=o*u,e[9]=p*f-g,e[2]=g*f-p,e[6]=a*u,e[10]=S*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(tp,t,ep)}lookAt(t,e,n){const s=this.elements;return Wn.subVectors(t,e),Wn.lengthSq()===0&&(Wn.z=1),Wn.normalize(),Vi.crossVectors(n,Wn),Vi.lengthSq()===0&&(Math.abs(n.z)===1?Wn.x+=1e-4:Wn.z+=1e-4,Wn.normalize(),Vi.crossVectors(n,Wn)),Vi.normalize(),ro.crossVectors(Wn,Vi),s[0]=Vi.x,s[4]=ro.x,s[8]=Wn.x,s[1]=Vi.y,s[5]=ro.y,s[9]=Wn.y,s[2]=Vi.z,s[6]=ro.z,s[10]=Wn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],f=n[5],d=n[9],p=n[13],g=n[2],S=n[6],m=n[10],h=n[14],_=n[3],y=n[7],M=n[11],E=n[15],T=s[0],x=s[4],b=s[8],F=s[12],C=s[1],U=s[5],P=s[9],O=s[13],D=s[2],L=s[6],R=s[10],B=s[14],Y=s[3],k=s[7],X=s[11],$=s[15];return r[0]=o*T+a*C+l*D+c*Y,r[4]=o*x+a*U+l*L+c*k,r[8]=o*b+a*P+l*R+c*X,r[12]=o*F+a*O+l*B+c*$,r[1]=u*T+f*C+d*D+p*Y,r[5]=u*x+f*U+d*L+p*k,r[9]=u*b+f*P+d*R+p*X,r[13]=u*F+f*O+d*B+p*$,r[2]=g*T+S*C+m*D+h*Y,r[6]=g*x+S*U+m*L+h*k,r[10]=g*b+S*P+m*R+h*X,r[14]=g*F+S*O+m*B+h*$,r[3]=_*T+y*C+M*D+E*Y,r[7]=_*x+y*U+M*L+E*k,r[11]=_*b+y*P+M*R+E*X,r[15]=_*F+y*O+M*B+E*$,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],f=t[6],d=t[10],p=t[14],g=t[3],S=t[7],m=t[11],h=t[15],_=l*p-c*d,y=a*p-c*f,M=a*d-l*f,E=o*p-c*u,T=o*d-l*u,x=o*f-a*u;return e*(S*_-m*y+h*M)-n*(g*_-m*E+h*T)+s*(g*y-S*E+h*x)-r*(g*M-S*T+m*x)}determinantAffine(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],u=t[10];return e*(o*u-a*c)-n*(r*u-a*l)+s*(r*c-o*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],f=t[9],d=t[10],p=t[11],g=t[12],S=t[13],m=t[14],h=t[15],_=e*a-n*o,y=e*l-s*o,M=e*c-r*o,E=n*l-s*a,T=n*c-r*a,x=s*c-r*l,b=u*S-f*g,F=u*m-d*g,C=u*h-p*g,U=f*m-d*S,P=f*h-p*S,O=d*h-p*m,D=_*O-y*P+M*U+E*C-T*F+x*b;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const L=1/D;return t[0]=(a*O-l*P+c*U)*L,t[1]=(s*P-n*O-r*U)*L,t[2]=(S*x-m*T+h*E)*L,t[3]=(d*T-f*x-p*E)*L,t[4]=(l*C-o*O-c*F)*L,t[5]=(e*O-s*C+r*F)*L,t[6]=(m*M-g*x-h*y)*L,t[7]=(u*x-d*M+p*y)*L,t[8]=(o*P-a*C+c*b)*L,t[9]=(n*C-e*P-r*b)*L,t[10]=(g*T-S*M+h*_)*L,t[11]=(f*M-u*T-p*_)*L,t[12]=(a*F-o*U-l*b)*L,t[13]=(e*U-n*F+s*b)*L,t[14]=(S*y-g*E-m*_)*L,t[15]=(u*E-f*y+d*_)*L,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,f=a+a,d=r*c,p=r*u,g=r*f,S=o*u,m=o*f,h=a*f,_=l*c,y=l*u,M=l*f,E=n.x,T=n.y,x=n.z;return s[0]=(1-(S+h))*E,s[1]=(p+M)*E,s[2]=(g-y)*E,s[3]=0,s[4]=(p-M)*T,s[5]=(1-(d+h))*T,s[6]=(m+_)*T,s[7]=0,s[8]=(g+y)*x,s[9]=(m-_)*x,s[10]=(1-(d+S))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Ls.set(s[0],s[1],s[2]).length();const a=Ls.set(s[4],s[5],s[6]).length(),l=Ls.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ai.copy(this);const c=1/o,u=1/a,f=1/l;return ai.elements[0]*=c,ai.elements[1]*=c,ai.elements[2]*=c,ai.elements[4]*=u,ai.elements[5]*=u,ai.elements[6]*=u,ai.elements[8]*=f,ai.elements[9]*=f,ai.elements[10]*=f,e.setFromRotationMatrix(ai),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=pi,l=!1){const c=this.elements,u=2*r/(e-t),f=2*r/(n-s),d=(e+t)/(e-t),p=(n+s)/(n-s);let g,S;if(l)g=r/(o-r),S=o*r/(o-r);else if(a===pi)g=-(o+r)/(o-r),S=-2*o*r/(o-r);else if(a===kr)g=-o/(o-r),S=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=pi,l=!1){const c=this.elements,u=2/(e-t),f=2/(n-s),d=-(e+t)/(e-t),p=-(n+s)/(n-s);let g,S;if(l)g=1/(o-r),S=o/(o-r);else if(a===pi)g=-2/(o-r),S=-(o+r)/(o-r);else if(a===kr)g=-1/(o-r),S=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ls=new z,ai=new De,tp=new z(0,0,0),ep=new z(1,1,1),Vi=new z,ro=new z,Wn=new z,iu=new De,su=new bi;class ss{constructor(t=0,e=0,n=0,s=ss.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],f=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Te(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Te(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Te(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Te(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:de("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return iu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(iu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return su.setFromEuler(this),this.setFromQuaternion(su,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ss.DEFAULT_ORDER="XYZ";class th{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let np=0;const ru=new z,Is=new bi,Ri=new De,oo=new z,cr=new z,ip=new z,sp=new bi,ou=new z(1,0,0),au=new z(0,1,0),lu=new z(0,0,1),cu={type:"added"},rp={type:"removed"},Ds={type:"childadded",child:null},Ba={type:"childremoved",child:null};class nn extends As{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:np++}),this.uuid=rs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=nn.DEFAULT_UP.clone();const t=new z,e=new ss,n=new bi,s=new z(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new De},normalMatrix:{value:new _e}}),this.matrix=new De,this.matrixWorld=new De,this.matrixAutoUpdate=nn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new th,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Is.setFromAxisAngle(t,e),this.quaternion.multiply(Is),this}rotateOnWorldAxis(t,e){return Is.setFromAxisAngle(t,e),this.quaternion.premultiply(Is),this}rotateX(t){return this.rotateOnAxis(ou,t)}rotateY(t){return this.rotateOnAxis(au,t)}rotateZ(t){return this.rotateOnAxis(lu,t)}translateOnAxis(t,e){return ru.copy(t).applyQuaternion(this.quaternion),this.position.add(ru.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ou,t)}translateY(t){return this.translateOnAxis(au,t)}translateZ(t){return this.translateOnAxis(lu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ri.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?oo.copy(t):oo.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ri.lookAt(cr,oo,this.up):Ri.lookAt(oo,cr,this.up),this.quaternion.setFromRotationMatrix(Ri),s&&(Ri.extractRotation(s.matrixWorld),Is.setFromRotationMatrix(Ri),this.quaternion.premultiply(Is.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ue("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(cu),Ds.child=t,this.dispatchEvent(Ds),Ds.child=null):Ue("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(rp),Ba.child=t,this.dispatchEvent(Ba),Ba.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ri.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ri.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ri),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(cu),Ds.child=t,this.dispatchEvent(Ds),Ds.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,t,ip),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,sp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){const r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),f=o(t.shapes),d=o(t.skeletons),p=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}nn.DEFAULT_UP=new z(0,1,0);nn.DEFAULT_MATRIX_AUTO_UPDATE=!0;nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Ie extends nn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const op={type:"move"};class za{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ie,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ie,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ie,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const S of t.hand.values()){const m=e.getJointPose(S,n),h=this._getHandJoint(c,S);m!==null&&(h.matrix.fromArray(m.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=m.radius),h.visible=m!==null}const u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=u.position.distanceTo(f.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(op)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Ie;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const eh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wi={h:0,s:0,l:0},ao={h:0,s:0,l:0};function ka(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class $t{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=en){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ae.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ae.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Ae.workingColorSpace){if(t=qd(t,1),e=Te(e,0,1),n=Te(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ka(o,r,t+1/3),this.g=ka(o,r,t),this.b=ka(o,r,t-1/3)}return Ae.colorSpaceToWorking(this,s),this}setStyle(t,e=en){function n(r){r!==void 0&&parseFloat(r)<1&&de("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:de("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);de("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=en){const n=eh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):de("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ki(t.r),this.g=ki(t.g),this.b=ki(t.b),this}copyLinearToSRGB(t){return this.r=Js(t.r),this.g=Js(t.g),this.b=Js(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=en){return Ae.workingToColorSpace(Ln.copy(this),t),Math.round(Te(Ln.r*255,0,255))*65536+Math.round(Te(Ln.g*255,0,255))*256+Math.round(Te(Ln.b*255,0,255))}getHexString(t=en){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ae.workingColorSpace){Ae.workingToColorSpace(Ln.copy(this),e);const n=Ln.r,s=Ln.g,r=Ln.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Ae.workingColorSpace){return Ae.workingToColorSpace(Ln.copy(this),e),t.r=Ln.r,t.g=Ln.g,t.b=Ln.b,t}getStyle(t=en){Ae.workingToColorSpace(Ln.copy(this),t);const e=Ln.r,n=Ln.g,s=Ln.b;return t!==en?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Wi),this.setHSL(Wi.h+t,Wi.s+e,Wi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Wi),t.getHSL(ao);const n=Da(Wi.h,ao.h,e),s=Da(Wi.s,ao.s,e),r=Da(Wi.l,ao.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ln=new $t;$t.NAMES=eh;class Tc{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new $t(t),this.density=e}clone(){return new Tc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class ap extends nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ss,this.environmentIntensity=1,this.environmentRotation=new ss,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const li=new z,Ci=new z,Ga=new z,Pi=new z,Ns=new z,Us=new z,uu=new z,Ha=new z,Va=new z,Wa=new z,Xa=new un,qa=new un,Ya=new un;class ei{constructor(t=new z,e=new z,n=new z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),li.subVectors(t,e),s.cross(li);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){li.subVectors(s,e),Ci.subVectors(n,e),Ga.subVectors(t,e);const o=li.dot(li),a=li.dot(Ci),l=li.dot(Ga),c=Ci.dot(Ci),u=Ci.dot(Ga),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;const d=1/f,p=(c*l-a*u)*d,g=(o*u-a*l)*d;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Pi)===null?!1:Pi.x>=0&&Pi.y>=0&&Pi.x+Pi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Pi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Pi.x),l.addScaledVector(o,Pi.y),l.addScaledVector(a,Pi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Xa.setScalar(0),qa.setScalar(0),Ya.setScalar(0),Xa.fromBufferAttribute(t,e),qa.fromBufferAttribute(t,n),Ya.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Xa,r.x),o.addScaledVector(qa,r.y),o.addScaledVector(Ya,r.z),o}static isFrontFacing(t,e,n,s){return li.subVectors(n,e),Ci.subVectors(t,e),li.cross(Ci).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return li.subVectors(this.c,this.b),Ci.subVectors(this.a,this.b),li.cross(Ci).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ei.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ei.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return ei.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return ei.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ei.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;Ns.subVectors(s,n),Us.subVectors(r,n),Ha.subVectors(t,n);const l=Ns.dot(Ha),c=Us.dot(Ha);if(l<=0&&c<=0)return e.copy(n);Va.subVectors(t,s);const u=Ns.dot(Va),f=Us.dot(Va);if(u>=0&&f<=u)return e.copy(s);const d=l*f-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),e.copy(n).addScaledVector(Ns,o);Wa.subVectors(t,r);const p=Ns.dot(Wa),g=Us.dot(Wa);if(g>=0&&p<=g)return e.copy(r);const S=p*c-l*g;if(S<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Us,a);const m=u*g-p*f;if(m<=0&&f-u>=0&&p-g>=0)return uu.subVectors(r,s),a=(f-u)/(f-u+(p-g)),e.copy(s).addScaledVector(uu,a);const h=1/(m+S+d);return o=S*h,a=d*h,e.copy(n).addScaledVector(Ns,o).addScaledVector(Us,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Rs{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ci.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ci.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=ci.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ci):ci.fromBufferAttribute(r,o),ci.applyMatrix4(t.matrixWorld),this.expandByPoint(ci);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),lo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),lo.copy(n.boundingBox)),lo.applyMatrix4(t.matrixWorld),this.union(lo)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ci),ci.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ur),co.subVectors(this.max,ur),Fs.subVectors(t.a,ur),Os.subVectors(t.b,ur),Bs.subVectors(t.c,ur),Xi.subVectors(Os,Fs),qi.subVectors(Bs,Os),us.subVectors(Fs,Bs);let e=[0,-Xi.z,Xi.y,0,-qi.z,qi.y,0,-us.z,us.y,Xi.z,0,-Xi.x,qi.z,0,-qi.x,us.z,0,-us.x,-Xi.y,Xi.x,0,-qi.y,qi.x,0,-us.y,us.x,0];return!Ka(e,Fs,Os,Bs,co)||(e=[1,0,0,0,1,0,0,0,1],!Ka(e,Fs,Os,Bs,co))?!1:(uo.crossVectors(Xi,qi),e=[uo.x,uo.y,uo.z],Ka(e,Fs,Os,Bs,co))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ci).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ci).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Li),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Li=[new z,new z,new z,new z,new z,new z,new z,new z],ci=new z,lo=new Rs,Fs=new z,Os=new z,Bs=new z,Xi=new z,qi=new z,us=new z,ur=new z,co=new z,uo=new z,fs=new z;function Ka(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){fs.fromArray(i,r);const a=s.x*Math.abs(fs.x)+s.y*Math.abs(fs.y)+s.z*Math.abs(fs.z),l=t.dot(fs),c=e.dot(fs),u=n.dot(fs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const hn=new z,fo=new It;let lp=0;class me extends As{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:lp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=$f,this.updateRanges=[],this.gpuType=di,this.version=0,this._normalizationScale=t!==void 0?va(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)fo.fromBufferAttribute(this,e),fo.applyMatrix3(t),this.setXY(e,fo.x,fo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.applyMatrix3(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.applyMatrix4(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.applyNormalMatrix(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.transformDirection(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Jf(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Qf(t,this.array)}}class nh extends me{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class ih extends me{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ve extends me{constructor(t,e,n){super(new Float32Array(t),e,n)}}const cp=new Rs,fr=new z,$a=new z;class Kn{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):cp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;fr.subVectors(t,this.center);const e=fr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(fr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):($a.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(fr.copy(t.center).add($a)),this.expandByPoint(fr.copy(t.center).sub($a))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let up=0;const Qn=new De,Za=new nn,zs=new z,Xn=new Rs,hr=new Rs,Mn=new z;class Pe extends As{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=rs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Hd(t)?ih:nh)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new _e().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Qn.makeRotationFromQuaternion(t),this.applyMatrix4(Qn),this}rotateX(t){return Qn.makeRotationX(t),this.applyMatrix4(Qn),this}rotateY(t){return Qn.makeRotationY(t),this.applyMatrix4(Qn),this}rotateZ(t){return Qn.makeRotationZ(t),this.applyMatrix4(Qn),this}translate(t,e,n){return Qn.makeTranslation(t,e,n),this.applyMatrix4(Qn),this}scale(t,e,n){return Qn.makeScale(t,e,n),this.applyMatrix4(Qn),this}lookAt(t){return Za.lookAt(t),Za.updateMatrix(),this.applyMatrix4(Za.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zs).negate(),this.translate(zs.x,zs.y,zs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ve(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&de("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Rs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ue("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];Xn.setFromBufferAttribute(r),this.morphTargetsRelative?(Mn.addVectors(this.boundingBox.min,Xn.min),this.boundingBox.expandByPoint(Mn),Mn.addVectors(this.boundingBox.max,Xn.max),this.boundingBox.expandByPoint(Mn)):(this.boundingBox.expandByPoint(Xn.min),this.boundingBox.expandByPoint(Xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ue('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Kn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ue("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){const n=this.boundingSphere.center;if(Xn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];hr.setFromBufferAttribute(a),this.morphTargetsRelative?(Mn.addVectors(Xn.min,hr.min),Xn.expandByPoint(Mn),Mn.addVectors(Xn.max,hr.max),Xn.expandByPoint(Mn)):(Xn.expandByPoint(hr.min),Xn.expandByPoint(hr.max))}Xn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Mn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Mn));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Mn.fromBufferAttribute(a,c),l&&(zs.fromBufferAttribute(t,c),Mn.add(zs)),s=Math.max(s,n.distanceToSquared(Mn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ue('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ue("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new me(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));const a=[],l=[],c=new Uint8Array(n.count);for(let F=0;F<n.count;F++)a[F]=new z,l[F]=new z;const u=new z,f=new z,d=new z,p=new It,g=new It,S=new It,m=new z,h=new z;function _(F,C,U){c[F]=c[C]=c[U]=1,u.fromBufferAttribute(n,F),f.fromBufferAttribute(n,C),d.fromBufferAttribute(n,U),p.fromBufferAttribute(r,F),g.fromBufferAttribute(r,C),S.fromBufferAttribute(r,U),f.sub(u),d.sub(u),g.sub(p),S.sub(p);const P=1/(g.x*S.y-S.x*g.y);isFinite(P)&&(m.copy(f).multiplyScalar(S.y).addScaledVector(d,-g.y).multiplyScalar(P),h.copy(d).multiplyScalar(g.x).addScaledVector(f,-S.x).multiplyScalar(P),a[F].add(m),a[C].add(m),a[U].add(m),l[F].add(h),l[C].add(h),l[U].add(h))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let F=0,C=y.length;F<C;++F){const U=y[F],P=U.start,O=U.count;for(let D=P,L=P+O;D<L;D+=3)_(t.getX(D+0),t.getX(D+1),t.getX(D+2))}const M=new z,E=new z,T=new z,x=new z;function b(F){T.fromBufferAttribute(s,F),x.copy(T);const C=a[F];M.copy(C),M.sub(T.multiplyScalar(T.dot(C))).normalize(),E.crossVectors(x,C);const P=E.dot(l[F])<0?-1:1;o.setXYZW(F,M.x,M.y,M.z,P)}for(let F=0,C=n.count;F<C;++F)c[F]&&b(F);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new me(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);const s=new z,r=new z,o=new z,a=new z,l=new z,c=new z,u=new z,f=new z;if(t)for(let d=0,p=t.count;d<p;d+=3){const g=t.getX(d+0),S=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,S),o.fromBufferAttribute(e,m),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,S),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(S,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Mn.fromBufferAttribute(t,e),Mn.normalize(),t.setXYZ(e,Mn.x,Mn.y,Mn.z)}toNonIndexed(){function t(a,l){const c=a.array,u=a.itemSize,f=a.normalized,d=new c.constructor(l.length*u);let p=0,g=0;for(let S=0,m=l.length;S<m;S++){a.isInterleavedBufferAttribute?p=l[S]*a.data.stride+a.offset:p=l[S]*u;for(let h=0;h<u;h++)d[g++]=c[p++]}return new me(d,u,f)}if(this.index===null)return de("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Pe,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let u=0,f=c.length;u<f;u++){const d=c[u],p=t(d,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let f=0,d=c.length;f<d;f++){const p=c[f];u.push(p.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(e))}const r=t.morphAttributes;for(const c in r){const u=[],f=r[c];for(let d=0,p=f.length;d<p;d++)u.push(f[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,u=o.length;c<u;c++){const f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class fp{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=$f,this.updateRanges=[],this.version=0,this.uuid=rs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=fu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);const n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=fu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function fu(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=rs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const Fn=new z;class la{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?va(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Fn.fromBufferAttribute(this,e),Fn.applyMatrix4(t),this.setXYZ(e,Fn.x,Fn.y,Fn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Fn.fromBufferAttribute(this,e),Fn.applyNormalMatrix(t),this.setXYZ(e,Fn.x,Fn.y,Fn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Fn.fromBufferAttribute(this,e),Fn.transformDirection(t),this.setXYZ(e,Fn.x,Fn.y,Fn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){aa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new me(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new la(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){aa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Jf(t,this.data.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Qf(t,this.data.array)}}const Ja=new z,hp=new z,dp=new _e;class Zi{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Ja.subVectors(n,e).cross(hp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const s=t.delta(Ja),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||dp.getNormalMatrix(t),s=this.coplanarPoint(Ja).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let pp=0;class os extends As{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pp++}),this.uuid=rs(),this.name="",this.type="Material",this.blending=hi,this.side=bs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ff,this.blendDst=Of,this.blendEquation=Ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $t(0,0,0),this.blendAlpha=0,this.depthFunc=Or,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=La,this.stencilZFail=La,this.stencilZPass=La,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){de(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){de(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new $t().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Zi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new It().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new It().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Ac extends os{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new $t(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let ks;const dr=new z,Gs=new z,Hs=new z,Vs=new It,pr=new It,sh=new De,ho=new z,mr=new z,po=new z,hu=new It,Qa=new It,du=new It;class rh extends nn{constructor(t=new Ac){if(super(),this.isSprite=!0,this.type="Sprite",ks===void 0){ks=new Pe;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new fp(e,5);ks.setIndex([0,1,2,0,2,3]),ks.setAttribute("position",new la(n,3,0,!1)),ks.setAttribute("uv",new la(n,2,3,!1))}this.geometry=ks,this.material=t,this.center=new It(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Ue('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Gs.setFromMatrixScale(this.matrixWorld),sh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Hs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Gs.multiplyScalar(-Hs.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;mo(ho.set(-.5,-.5,0),Hs,o,Gs,s,r),mo(mr.set(.5,-.5,0),Hs,o,Gs,s,r),mo(po.set(.5,.5,0),Hs,o,Gs,s,r),hu.set(0,0),Qa.set(1,0),du.set(1,1);let a=t.ray.intersectTriangle(ho,mr,po,!1,dr);if(a===null&&(mo(mr.set(-.5,.5,0),Hs,o,Gs,s,r),Qa.set(0,1),a=t.ray.intersectTriangle(ho,po,mr,!1,dr),a===null))return;const l=t.ray.origin.distanceTo(dr);l<t.near||l>t.far||e.push({distance:l,point:dr.clone(),uv:ei.getInterpolation(dr,ho,mr,po,hu,Qa,du,new It),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){const e=super.toJSON(t);return e.object.center=this.center.toArray(),e}}function mo(i,t,e,n,s,r){Vs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(pr.x=r*Vs.x-s*Vs.y,pr.y=s*Vs.x+r*Vs.y):pr.copy(Vs),i.copy(t),i.x+=pr.x,i.y+=pr.y,i.applyMatrix4(sh)}const Ii=new z,ja=new z,go=new z,xo=new z;class Rc{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ii)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Ii.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ii.copy(this.origin).addScaledVector(this.direction,e),Ii.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ja.copy(t).add(e).multiplyScalar(.5),go.copy(e).sub(t).normalize(),xo.copy(this.origin).sub(ja);const r=t.distanceTo(e)*.5,o=-this.direction.dot(go),a=xo.dot(this.direction),l=-xo.dot(go),c=xo.lengthSq(),u=Math.abs(1-o*o);let f,d,p,g;if(u>0)if(f=o*l-a,d=o*a-l,g=r*u,f>=0)if(d>=-g)if(d<=g){const S=1/u;f*=S,d*=S,p=f*(f+o*d+2*a)+d*(o*f+d+2*l)+c}else d=r,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*l)+c;else d<=-g?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+d*(d+2*l)+c):d<=g?(f=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+d*(d+2*l)+c);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(ja).addScaledVector(go,d),p}intersectSphere(t,e){if(t.radius<0)return null;Ii.subVectors(t.center,this.origin);const n=Ii.dot(this.direction),s=Ii.dot(Ii)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),u>=0?(r=(t.min.y-d.y)*u,o=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,o=(t.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ii)!==null}intersectTriangle(t,e,n,s,r){const o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,f=t.x-o.x,d=t.y-o.y,p=t.z-o.z,g=e.x-o.x,S=e.y-o.y,m=e.z-o.z,h=n.x-o.x,_=n.y-o.y,y=n.z-o.z,M=Math.abs(l),E=Math.abs(c),T=Math.abs(u);let x,b,F,C,U,P,O,D,L,R,B,Y;if(M>=E&&M>=T?(F=l,P=f,L=g,Y=h,l>=0?(x=c,b=u,C=d,U=p,O=S,D=m,R=_,B=y):(x=u,b=c,C=p,U=d,O=m,D=S,R=y,B=_)):E>=T?(F=c,P=d,L=S,Y=_,c>=0?(x=u,b=l,C=p,U=f,O=m,D=g,R=y,B=h):(x=l,b=u,C=f,U=p,O=g,D=m,R=h,B=y)):(F=u,P=p,L=m,Y=y,u>=0?(x=l,b=c,C=f,U=d,O=g,D=S,R=h,B=_):(x=c,b=l,C=d,U=f,O=S,D=g,R=_,B=h)),F===0)return null;const k=x/F,X=b/F,$=1/F,ot=C-k*P,Mt=U-X*P,Q=O-k*L,Et=D-X*L,Lt=R-k*Y,ht=B-X*Y,St=Lt*Et-ht*Q,Ut=ot*ht-Mt*Lt,re=Q*Mt-Et*ot;if(s){if(St<0||Ut<0||re<0)return null}else if((St<0||Ut<0||re<0)&&(St>0||Ut>0||re>0))return null;const qt=St+Ut+re;if(qt===0)return null;const ae=$*(St*P+Ut*L+re*Y);return(qt>0?ae<0:ae>0)?null:this.at(ae/qt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class as extends os{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ss,this.combine=Bf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const pu=new De,hs=new Rc,_o=new Kn,mu=new z,vo=new z,Mo=new z,So=new z,tl=new z,yo=new z,gu=new z,bo=new z;class nt extends nn{constructor(t=new Pe,e=new as){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){yo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=a[l],f=r[l];u!==0&&(tl.fromBufferAttribute(f,t),o?yo.addScaledVector(tl,u):yo.addScaledVector(tl.sub(e),u))}e.add(yo)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_o.copy(n.boundingSphere),_o.applyMatrix4(r),hs.copy(t.ray).recast(t.near),!(_o.containsPoint(hs.origin)===!1&&(hs.intersectSphere(_o,mu)===null||hs.origin.distanceToSquared(mu)>(t.far-t.near)**2))&&(pu.copy(r).invert(),hs.copy(t.ray).applyMatrix4(pu),!(n.boundingBox!==null&&hs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,hs)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,S=d.length;g<S;g++){const m=d[g],h=o[m.materialIndex],_=Math.max(m.start,p.start),y=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let M=_,E=y;M<E;M+=3){const T=a.getX(M),x=a.getX(M+1),b=a.getX(M+2);s=wo(this,h,t,n,c,u,f,T,x,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,p.start),S=Math.min(a.count,p.start+p.count);for(let m=g,h=S;m<h;m+=3){const _=a.getX(m),y=a.getX(m+1),M=a.getX(m+2);s=wo(this,o,t,n,c,u,f,_,y,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,S=d.length;g<S;g++){const m=d[g],h=o[m.materialIndex],_=Math.max(m.start,p.start),y=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let M=_,E=y;M<E;M+=3){const T=M,x=M+1,b=M+2;s=wo(this,h,t,n,c,u,f,T,x,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,p.start),S=Math.min(l.count,p.start+p.count);for(let m=g,h=S;m<h;m+=3){const _=m,y=m+1,M=m+2;s=wo(this,o,t,n,c,u,f,_,y,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function mp(i,t,e,n,s,r,o,a){let l;if(t.side===zn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===bs,a),l===null)return null;bo.copy(a),bo.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(bo);return c<e.near||c>e.far?null:{distance:c,point:bo.clone(),object:i}}function wo(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,vo),i.getVertexPosition(l,Mo),i.getVertexPosition(c,So);const u=mp(i,t,e,n,vo,Mo,So,gu);if(u){const f=new z;ei.getBarycoord(gu,vo,Mo,So,f),s&&(u.uv=ei.getInterpolatedAttribute(s,a,l,c,f,new It)),r&&(u.uv1=ei.getInterpolatedAttribute(r,a,l,c,f,new It)),o&&(u.normal=ei.getInterpolatedAttribute(o,a,l,c,f,new z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new z,materialIndex:0};ei.getNormal(vo,Mo,So,d.normal),u.face=d,u.barycoord=f}return u}class oh extends Dn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=An,u=An,f,d){super(null,o,a,l,c,u,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class xu extends me{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ws=new De,_u=new De,Eo=[],vu=new Rs,gp=new De,gr=new nt,xr=new Kn;class fi extends nt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new xu(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,gp)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Rs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ws),vu.copy(t.boundingBox).applyMatrix4(Ws),this.boundingBox.union(vu)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Kn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ws),xr.copy(t.boundingSphere).applyMatrix4(Ws),this.boundingSphere.union(xr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(gr.geometry=this.geometry,gr.material=this.material,gr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xr.copy(this.boundingSphere),xr.applyMatrix4(n),t.ray.intersectsSphere(xr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ws),_u.multiplyMatrices(n,Ws),gr.matrixWorld=_u,gr.raycast(t,Eo);for(let o=0,a=Eo.length;o<a;o++){const l=Eo[o];l.instanceId=r,l.object=this,e.push(l)}Eo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new xu(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new oh(new Float32Array(s*this.count),s,this.count,Sc,di));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ds=new Kn,xp=new It(.5,.5),To=new z;class Gr{constructor(t=new Zi,e=new Zi,n=new Zi,s=new Zi,r=new Zi,o=new Zi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=pi,n=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],f=r[5],d=r[6],p=r[7],g=r[8],S=r[9],m=r[10],h=r[11],_=r[12],y=r[13],M=r[14],E=r[15];if(s[0].setComponents(c-o,p-u,h-g,E-_).normalize(),s[1].setComponents(c+o,p+u,h+g,E+_).normalize(),s[2].setComponents(c+a,p+f,h+S,E+y).normalize(),s[3].setComponents(c-a,p-f,h-S,E-y).normalize(),n)s[4].setComponents(l,d,m,M).normalize(),s[5].setComponents(c-l,p-d,h-m,E-M).normalize();else if(s[4].setComponents(c-l,p-d,h-m,E-M).normalize(),e===pi)s[5].setComponents(c+l,p+d,h+m,E+M).normalize();else if(e===kr)s[5].setComponents(l,d,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ds.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ds.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ds)}intersectsSprite(t){ds.center.set(0,0,0);const e=xp.distanceTo(t.center);return ds.radius=.7071067811865476+e,ds.applyMatrix4(t.matrixWorld),this.intersectsSphere(ds)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(To.x=s.normal.x>0?t.max.x:t.min.x,To.y=s.normal.y>0?t.max.y:t.min.y,To.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(To)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Mu=new De;class Cc{constructor(){this.coordinateSystem=pi,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){const r=e[s];Mu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Gr),n[s].setFromProjectionMatrix(Mu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Gr),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new Cc().copy(this)}}class ah extends os{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new $t(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const ca=new z,ua=new z,Su=new De,_r=new Rc,Ao=new Kn,el=new z,yu=new z;class lh extends nn{constructor(t=new Pe,e=new ah){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)ca.fromBufferAttribute(e,s-1),ua.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=ca.distanceTo(ua);t.setAttribute("lineDistance",new ve(n,1))}else de("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ao.copy(n.boundingSphere),Ao.applyMatrix4(s),Ao.radius+=r,t.ray.intersectsSphere(Ao)===!1)return;Su.copy(s).invert(),_r.copy(t.ray).applyMatrix4(Su);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){const p=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let S=p,m=g-1;S<m;S+=c){const h=u.getX(S),_=u.getX(S+1),y=Ro(this,t,_r,l,h,_,S);y&&e.push(y)}if(this.isLineLoop){const S=u.getX(g-1),m=u.getX(p),h=Ro(this,t,_r,l,S,m,g-1);h&&e.push(h)}}else{const p=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let S=p,m=g-1;S<m;S+=c){const h=Ro(this,t,_r,l,S,S+1,S);h&&e.push(h)}if(this.isLineLoop){const S=Ro(this,t,_r,l,g-1,p,g-1);S&&e.push(S)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Ro(i,t,e,n,s,r,o){const a=i.geometry.attributes.position;if(ca.fromBufferAttribute(a,s),ua.fromBufferAttribute(a,r),e.distanceSqToSegment(ca,ua,el,yu)>n)return;el.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(el);if(!(c<t.near||c>t.far))return{distance:c,point:yu.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const bu=new z,wu=new z;class Eu extends lh{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)bu.fromBufferAttribute(e,s),wu.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+bu.distanceTo(wu);t.setAttribute("lineDistance",new ve(n,1))}else de("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class ch extends os{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new $t(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Tu=new De,nc=new Rc,Co=new Kn,Po=new z;class Zo extends nn{constructor(t=new Pe,e=new ch){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Co.copy(n.boundingSphere),Co.applyMatrix4(s),Co.radius+=r,t.ray.intersectsSphere(Co)===!1)return;Tu.copy(s).invert(),nc.copy(t.ray).applyMatrix4(Tu);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){const d=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let g=d,S=p;g<S;g++){const m=c.getX(g);Po.fromBufferAttribute(f,m),Au(Po,m,l,s,t,e,this)}}else{const d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let g=d,S=p;g<S;g++)Po.fromBufferAttribute(f,g),Au(Po,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Au(i,t,e,n,s,r,o){const a=nc.distanceSqToPoint(i);if(a<e){const l=new z;nc.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class uh extends Dn{constructor(t=[],e=Qs,n,s,r,o,a,l,c,u){super(t,e,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Zn extends Dn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class er extends Dn{constructor(t,e,n=Ei,s,r,o,a=An,l=An,c,u=is,f=1){if(u!==is&&u!==ji)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:f};super(d,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ec(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class fh extends er{constructor(t,e=Ei,n=Qs,s,r,o=An,a=An,l,c=is){const u={width:t,height:t,depth:1},f=[u,u,u,u,u,u];super(t,t,e,n,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class hh extends Dn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class se extends Pe{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],u=[],f=[];let d=0,p=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ve(c,3)),this.setAttribute("normal",new ve(u,3)),this.setAttribute("uv",new ve(f,2));function g(S,m,h,_,y,M,E,T,x,b,F){const C=M/x,U=E/b,P=M/2,O=E/2,D=T/2,L=x+1,R=b+1;let B=0,Y=0;const k=new z;for(let X=0;X<R;X++){const $=X*U-O;for(let ot=0;ot<L;ot++){const Mt=ot*C-P;k[S]=Mt*_,k[m]=$*y,k[h]=D,c.push(k.x,k.y,k.z),k[S]=0,k[m]=0,k[h]=T>0?1:-1,u.push(k.x,k.y,k.z),f.push(ot/x),f.push(1-X/b),B+=1}}for(let X=0;X<b;X++)for(let $=0;$<x;$++){const ot=d+$+L*X,Mt=d+$+L*(X+1),Q=d+($+1)+L*(X+1),Et=d+($+1)+L*X;l.push(ot,Mt,Et),l.push(Mt,Q,Et),Y+=6}a.addGroup(p,Y,F),p+=Y,d+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new se(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class es extends Pe{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const o=[],a=[],l=[],c=[],u=e/2,f=Math.PI/2*t,d=e,p=2*f+d,g=n*2+r,S=s+1,m=new z,h=new z;for(let _=0;_<=g;_++){let y=0,M=0,E=0,T=0;if(_<=n){const F=_/n,C=F*Math.PI/2;M=-u-t*Math.cos(C),E=t*Math.sin(C),T=-t*Math.cos(C),y=F*f}else if(_<=n+r){const F=(_-n)/r;M=-u+F*e,E=t,T=0,y=f+F*d}else{const F=(_-n-r)/n,C=F*Math.PI/2;M=u+t*Math.sin(C),E=t*Math.cos(C),T=t*Math.sin(C),y=f+d+F*f}const x=Math.max(0,Math.min(1,y/p));let b=0;_===0?b=.5/s:_===g&&(b=-.5/s);for(let F=0;F<=s;F++){const C=F/s,U=C*Math.PI*2,P=Math.sin(U),O=Math.cos(U);h.x=-E*O,h.y=M,h.z=E*P,a.push(h.x,h.y,h.z),m.set(-E*O,T,E*P),m.normalize(),l.push(m.x,m.y,m.z),c.push(C+b,x)}if(_>0){const F=(_-1)*S;for(let C=0;C<s;C++){const U=F+C,P=F+C+1,O=_*S+C,D=_*S+C+1;o.push(U,P,O),o.push(P,D,O)}}}this.setIndex(o),this.setAttribute("position",new ve(a,3)),this.setAttribute("normal",new ve(l,3)),this.setAttribute("uv",new ve(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new es(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class Xe extends Pe{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],f=[],d=[],p=[];let g=0;const S=[],m=n/2;let h=0;_(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new ve(f,3)),this.setAttribute("normal",new ve(d,3)),this.setAttribute("uv",new ve(p,2));function _(){const M=new z,E=new z;let T=0;const x=(e-t)/n;for(let b=0;b<=r;b++){const F=[],C=b/r,U=C*(e-t)+t;for(let P=0;P<=s;P++){const O=P/s,D=O*l+a,L=Math.sin(D),R=Math.cos(D);E.x=U*L,E.y=-C*n+m,E.z=U*R,f.push(E.x,E.y,E.z),M.set(L,x,R).normalize(),d.push(M.x,M.y,M.z),p.push(O,1-C),F.push(g++)}S.push(F)}for(let b=0;b<s;b++)for(let F=0;F<r;F++){const C=S[F][b],U=S[F+1][b],P=S[F+1][b+1],O=S[F][b+1];(t>0||F!==0)&&(u.push(C,U,O),T+=3),(e>0||F!==r-1)&&(u.push(U,P,O),T+=3)}c.addGroup(h,T,0),h+=T}function y(M){const E=g,T=new It,x=new z;let b=0;const F=M===!0?t:e,C=M===!0?1:-1;for(let P=1;P<=s;P++)f.push(0,m*C,0),d.push(0,C,0),p.push(.5,.5),g++;const U=g;for(let P=0;P<=s;P++){const D=P/s*l+a,L=Math.cos(D),R=Math.sin(D);x.x=F*R,x.y=m*C,x.z=F*L,f.push(x.x,x.y,x.z),d.push(0,C,0),T.x=L*.5+.5,T.y=R*.5*C+.5,p.push(T.x,T.y),g++}for(let P=0;P<s;P++){const O=E+P,D=U+P;M===!0?u.push(D,D+1,O):u.push(D+1,D,O),b+=3}c.addGroup(h,b,M===!0?1:2),h+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xe(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class _s extends Xe{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new _s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Pc extends Pe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),c(n),u(),this.setAttribute("position",new ve(r,3)),this.setAttribute("normal",new ve(r.slice(),3)),this.setAttribute("uv",new ve(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){const y=new z,M=new z,E=new z;for(let T=0;T<e.length;T+=3)p(e[T+0],y),p(e[T+1],M),p(e[T+2],E),l(y,M,E,_)}function l(_,y,M,E){const T=E+1,x=[];for(let b=0;b<=T;b++){x[b]=[];const F=_.clone().lerp(M,b/T),C=y.clone().lerp(M,b/T),U=T-b;for(let P=0;P<=U;P++)P===0&&b===T?x[b][P]=F:x[b][P]=F.clone().lerp(C,P/U)}for(let b=0;b<T;b++)for(let F=0;F<2*(T-b)-1;F++){const C=Math.floor(F/2);F%2===0?(d(x[b][C+1]),d(x[b+1][C]),d(x[b][C])):(d(x[b][C+1]),d(x[b+1][C+1]),d(x[b+1][C]))}}function c(_){const y=new z;for(let M=0;M<r.length;M+=3)y.x=r[M+0],y.y=r[M+1],y.z=r[M+2],y.normalize().multiplyScalar(_),r[M+0]=y.x,r[M+1]=y.y,r[M+2]=y.z}function u(){const _=new z;for(let y=0;y<r.length;y+=3){_.x=r[y+0],_.y=r[y+1],_.z=r[y+2];const M=m(_)/2/Math.PI+.5,E=h(_)/Math.PI+.5;o.push(M,1-E)}g(),f()}function f(){for(let _=0;_<o.length;_+=6){const y=o[_+0],M=o[_+2],E=o[_+4],T=Math.max(y,M,E),x=Math.min(y,M,E);T>.9&&x<.1&&(y<.2&&(o[_+0]+=1),M<.2&&(o[_+2]+=1),E<.2&&(o[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function p(_,y){const M=_*3;y.x=t[M+0],y.y=t[M+1],y.z=t[M+2]}function g(){const _=new z,y=new z,M=new z,E=new z,T=new It,x=new It,b=new It;for(let F=0,C=0;F<r.length;F+=9,C+=6){_.set(r[F+0],r[F+1],r[F+2]),y.set(r[F+3],r[F+4],r[F+5]),M.set(r[F+6],r[F+7],r[F+8]),T.set(o[C+0],o[C+1]),x.set(o[C+2],o[C+3]),b.set(o[C+4],o[C+5]),E.copy(_).add(y).add(M).divideScalar(3);const U=m(E);S(T,C+0,_,U),S(x,C+2,y,U),S(b,C+4,M,U)}}function S(_,y,M,E){E<0&&_.x===1&&(o[y]=_.x-1),M.x===0&&M.z===0&&(o[y]=E/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function h(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pc(t.vertices,t.indices,t.radius,t.detail)}}class Ti{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){de("Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);const u=n[s],d=n[s+1]-u,p=(o-u)/d;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new It:new z);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new z,s=[],r=[],o=[],a=new z,l=new De;for(let p=0;p<=t;p++){const g=p/t;s[p]=this.getTangentAt(g,new z)}r[0]=new z,o[0]=new z;let c=Number.MAX_VALUE;const u=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Te(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,g))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(Te(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class Lc extends Ti{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new It){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*u-p*f+this.aX,c=d*f+p*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class _p extends Lc{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Ic(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,f){let d=(o-r)/c-(a-r)/(c+u)+(a-o)/u,p=(a-o)/u-(l-o)/(u+f)+(l-a)/f;d*=u,p*=u,s(o,a,d,p)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const Ru=new z,Cu=new z,nl=new Ic,il=new Ic,sl=new Ic;class fa extends Ti{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new z){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(Cu.subVectors(s[0],s[1]).add(s[0]),c=Cu);const f=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Ru.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Ru),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(f),p),S=Math.pow(f.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(u),p);S<1e-4&&(S=1),g<1e-4&&(g=S),m<1e-4&&(m=S),nl.initNonuniformCatmullRom(c.x,f.x,d.x,u.x,g,S,m),il.initNonuniformCatmullRom(c.y,f.y,d.y,u.y,g,S,m),sl.initNonuniformCatmullRom(c.z,f.z,d.z,u.z,g,S,m)}else this.curveType==="catmullrom"&&(nl.initCatmullRom(c.x,f.x,d.x,u.x,this.tension),il.initCatmullRom(c.y,f.y,d.y,u.y,this.tension),sl.initCatmullRom(c.z,f.z,d.z,u.z,this.tension));return n.set(nl.calc(l),il.calc(l),sl.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new z().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Pu(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function vp(i,t){const e=1-i;return e*e*t}function Mp(i,t){return 2*(1-i)*i*t}function Sp(i,t){return i*i*t}function Lr(i,t,e,n){return vp(i,t)+Mp(i,e)+Sp(i,n)}function yp(i,t){const e=1-i;return e*e*e*t}function bp(i,t){const e=1-i;return 3*e*e*i*t}function wp(i,t){return 3*(1-i)*i*i*t}function Ep(i,t){return i*i*i*t}function Ir(i,t,e,n,s){return yp(i,t)+bp(i,e)+wp(i,n)+Ep(i,s)}class dh extends Ti{constructor(t=new It,e=new It,n=new It,s=new It){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new It){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ir(t,s.x,r.x,o.x,a.x),Ir(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Tp extends Ti{constructor(t=new z,e=new z,n=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new z){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ir(t,s.x,r.x,o.x,a.x),Ir(t,s.y,r.y,o.y,a.y),Ir(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class ph extends Ti{constructor(t=new It,e=new It){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new It){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new It){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ap extends Ti{constructor(t=new z,e=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new z){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class mh extends Ti{constructor(t=new It,e=new It,n=new It){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new It){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Lr(t,s.x,r.x,o.x),Lr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class gh extends Ti{constructor(t=new z,e=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new z){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Lr(t,s.x,r.x,o.x),Lr(t,s.y,r.y,o.y),Lr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class xh extends Ti{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new It){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(Pu(a,l.x,c.x,u.x,f.x),Pu(a,l.y,c.y,u.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new It().fromArray(s))}return this}}var ha=Object.freeze({__proto__:null,ArcCurve:_p,CatmullRomCurve3:fa,CubicBezierCurve:dh,CubicBezierCurve3:Tp,EllipseCurve:Lc,LineCurve:ph,LineCurve3:Ap,QuadraticBezierCurve:mh,QuadraticBezierCurve3:gh,SplineCurve:xh});class Rp extends Ti{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ha[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new ha[s.type]().fromJSON(s))}return this.cacheLengths=null,this}}class Lu extends Rp{constructor(t){super(),this.type="Path",this.currentPoint=new It,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new ph(this.currentPoint.clone(),new It(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new mh(this.currentPoint.clone(),new It(t,e),new It(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new dh(this.currentPoint.clone(),new It(t,e),new It(n,s),new It(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new xh(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){const c=new Lc(t,e,n,s,r,o,a,l);if(this.curves.length>0){const f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class da extends Lu{constructor(t){super(t),this.uuid=rs(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new Lu().fromJSON(s))}return this}}function Cp(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=_h(i,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Np(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let u=a,f=l;for(let d=e;d<s;d+=e){const p=i[d],g=i[d+1];p<a&&(a=p),g<l&&(l=g),p>u&&(u=p),g>f&&(f=g)}c=Math.max(u-a,f-l),c=c!==0?32767/c:0}return Hr(r,o,e,a,l,c,0),o}function _h(i,t,e,n,s){let r;if(s===Xp(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Iu(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Iu(o/n|0,i[o],i[o+1],r);return r&&nr(r,r.next)&&(Wr(r),r=r.next),r}function Es(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(nr(e,e.next)||on(e.prev,e,e.next)===0)){if(Wr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Hr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&zp(i,n,s,r);let a=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(r?Lp(i,n,s,r):Pp(i)){t.push(l.i,i.i,c.i),Wr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Ip(Es(i),t),Hr(i,t,e,n,s,r,2)):o===2&&Dp(i,t,e,n,s,r):Hr(Es(i),t,e,n,s,r,1);break}}}function Pp(i){const t=i.prev,e=i,n=i.next;if(on(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,u=Math.min(s,r,o),f=Math.min(a,l,c),d=Math.max(s,r,o),p=Math.max(a,l,c);let g=n.next;for(;g!==t;){if(g.x>=u&&g.x<=d&&g.y>=f&&g.y<=p&&br(s,a,r,l,o,c,g.x,g.y)&&on(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Lp(i,t,e,n){const s=i.prev,r=i,o=i.next;if(on(s,r,o)>=0)return!1;const a=s.x,l=r.x,c=o.x,u=s.y,f=r.y,d=o.y,p=Math.min(a,l,c),g=Math.min(u,f,d),S=Math.max(a,l,c),m=Math.max(u,f,d),h=ic(p,g,t,e,n),_=ic(S,m,t,e,n);let y=i.prevZ,M=i.nextZ;for(;y&&y.z>=h&&M&&M.z<=_;){if(y.x>=p&&y.x<=S&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&br(a,u,l,f,c,d,y.x,y.y)&&on(y.prev,y,y.next)>=0||(y=y.prevZ,M.x>=p&&M.x<=S&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&br(a,u,l,f,c,d,M.x,M.y)&&on(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;y&&y.z>=h;){if(y.x>=p&&y.x<=S&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&br(a,u,l,f,c,d,y.x,y.y)&&on(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;M&&M.z<=_;){if(M.x>=p&&M.x<=S&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&br(a,u,l,f,c,d,M.x,M.y)&&on(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Ip(i,t){let e=i;do{const n=e.prev,s=e.next.next;!nr(n,s)&&Mh(n,e,e.next,s)&&Vr(n,s)&&Vr(s,n)&&(t.push(n.i,e.i,s.i),Wr(e),Wr(e.next),e=i=s),e=e.next}while(e!==i);return Es(e)}function Dp(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Hp(o,a)){let l=Sh(o,a);o=Es(o,o.next),l=Es(l,l.next),Hr(o,t,e,n,s,r,0),Hr(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Np(i,t,e,n){const s=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=_h(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Gp(c))}s.sort(Up);for(let r=0;r<s.length;r++)e=Fp(s[r],e);return e}function Up(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Fp(i,t){const e=Op(i,t);if(!e)return t;const n=Sh(e,i);return Es(n,n.next),Es(e,e.next)}function Op(i,t){let e=t;const n=i.x,s=i.y;let r=-1/0,o;if(nr(i,e))return e;do{if(nr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===n))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,l=o.x,c=o.y;let u=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&vh(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){const f=Math.abs(s-e.y)/(n-e.x);Vr(e,i)&&(f<u||f===u&&(e.x>o.x||e.x===o.x&&Bp(o,e)))&&(o=e,u=f)}e=e.next}while(e!==a);return o}function Bp(i,t){return on(i.prev,i,t.prev)<0&&on(t.next,i,i.next)<0}function zp(i,t,e,n){let s=i;do s.z===0&&(s.z=ic(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,kp(s)}function kp(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function ic(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Gp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function vh(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function br(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&vh(i,t,e,n,s,r,o,a)}function Hp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Vp(i,t)&&(Vr(i,t)&&Vr(t,i)&&Wp(i,t)&&(on(i.prev,i,t.prev)||on(i,t.prev,t))||nr(i,t)&&on(i.prev,i,i.next)>0&&on(t.prev,t,t.next)>0)}function on(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function nr(i,t){return i.x===t.x&&i.y===t.y}function Mh(i,t,e,n){const s=Io(on(i,t,e)),r=Io(on(i,t,n)),o=Io(on(e,n,i)),a=Io(on(e,n,t));return!!(s!==r&&o!==a||s===0&&Lo(i,e,t)||r===0&&Lo(i,n,t)||o===0&&Lo(e,i,n)||a===0&&Lo(e,t,n))}function Lo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Io(i){return i>0?1:i<0?-1:0}function Vp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Mh(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Vr(i,t){return on(i.prev,i,i.next)<0?on(i,t,i.next)>=0&&on(i,i.prev,t)>=0:on(i,t,i.prev)<0||on(i,i.next,t)<0}function Wp(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Sh(i,t){const e=sc(i.i,i.x,i.y),n=sc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Iu(i,t,e,n){const s=sc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Wr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function sc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Xp(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class qp{static triangulate(t,e,n=2){return Cp(t,e,n)}}class Ks{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return Ks.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];Du(t),Nu(n,t);let o=t.length;e.forEach(Du);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Nu(n,e[l]);const a=qp.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function Du(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Nu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Xr extends Pe{constructor(t=new da([new It(.5,.5),new It(-.5,.5),new It(-.5,-.5),new It(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new ve(s,3)),this.setAttribute("uv",new ve(r,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:p-.1,S=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const h=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:Yp;let y,M=!1,E,T,x,b;if(h){y=h.getSpacedPoints(u),M=!0,d=!1;const J=h.isCatmullRomCurve3?h.closed:!1;E=h.computeFrenetFrames(u,J),T=new z,x=new z,b=new z}d||(m=0,p=0,g=0,S=0);const F=a.extractPoints(c);let C=F.shape;const U=F.holes;if(!Ks.isClockWise(C)){C=C.reverse();for(let J=0,rt=U.length;J<rt;J++){const xt=U[J];Ks.isClockWise(xt)&&(U[J]=xt.reverse())}}function O(J){const xt=10000000000000001e-36;let Pt=J[0];for(let Ct=1;Ct<=J.length;Ct++){const Xt=Ct%J.length,Ot=J[Xt],V=Ot.x-Pt.x,H=Ot.y-Pt.y,W=V*V+H*H,I=Math.max(Math.abs(Ot.x),Math.abs(Ot.y),Math.abs(Pt.x),Math.abs(Pt.y)),ct=xt*I*I;if(W<=ct){J.splice(Xt,1),Ct--;continue}Pt=Ot}}O(C),U.forEach(O);const D=U.length,L=C;for(let J=0;J<D;J++){const rt=U[J];C=C.concat(rt)}function R(J,rt,xt){return rt||Ue("ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector(rt,xt)}const B=C.length;function Y(J,rt,xt){let Pt,Ct,Xt;const Ot=J.x-rt.x,V=J.y-rt.y,H=xt.x-J.x,W=xt.y-J.y,I=Ot*Ot+V*V,ct=Ot*W-V*H;if(Math.abs(ct)>Number.EPSILON){const at=Math.sqrt(I),At=Math.sqrt(H*H+W*W),st=rt.x-V/at,zt=rt.y+Ot/at,Gt=xt.x-W/At,Vt=xt.y+H/At,N=((Gt-st)*W-(Vt-zt)*H)/(Ot*W-V*H);Pt=st+Ot*N-J.x,Ct=zt+V*N-J.y;const w=Pt*Pt+Ct*Ct;if(w<=2)return new It(Pt,Ct);Xt=Math.sqrt(w/2)}else{let at=!1;Ot>Number.EPSILON?H>Number.EPSILON&&(at=!0):Ot<-Number.EPSILON?H<-Number.EPSILON&&(at=!0):Math.sign(V)===Math.sign(W)&&(at=!0),at?(Pt=-V,Ct=Ot,Xt=Math.sqrt(I)):(Pt=Ot,Ct=V,Xt=Math.sqrt(I/2))}return new It(Pt/Xt,Ct/Xt)}const k=[];for(let J=0,rt=L.length,xt=rt-1,Pt=J+1;J<rt;J++,xt++,Pt++)xt===rt&&(xt=0),Pt===rt&&(Pt=0),k[J]=Y(L[J],L[xt],L[Pt]);const X=[];let $,ot=k.concat();for(let J=0,rt=D;J<rt;J++){const xt=U[J];$=[];for(let Pt=0,Ct=xt.length,Xt=Ct-1,Ot=Pt+1;Pt<Ct;Pt++,Xt++,Ot++)Xt===Ct&&(Xt=0),Ot===Ct&&(Ot=0),$[Pt]=Y(xt[Pt],xt[Xt],xt[Ot]);X.push($),ot=ot.concat($)}let Mt;if(m===0)Mt=Ks.triangulateShape(L,U);else{const J=[],rt=[];for(let xt=0;xt<m;xt++){const Pt=xt/m,Ct=p*Math.cos(Pt*Math.PI/2),Xt=g*Math.sin(Pt*Math.PI/2)+S;for(let Ot=0,V=L.length;Ot<V;Ot++){const H=R(L[Ot],k[Ot],Xt);Ut(H.x,H.y,-Ct),Pt===0&&J.push(H)}for(let Ot=0,V=D;Ot<V;Ot++){const H=U[Ot];$=X[Ot];const W=[];for(let I=0,ct=H.length;I<ct;I++){const at=R(H[I],$[I],Xt);Ut(at.x,at.y,-Ct),Pt===0&&W.push(at)}Pt===0&&rt.push(W)}}Mt=Ks.triangulateShape(J,rt)}const Q=Mt.length,Et=g+S;for(let J=0;J<B;J++){const rt=d?R(C[J],ot[J],Et):C[J];M?(x.copy(E.normals[0]).multiplyScalar(rt.x),T.copy(E.binormals[0]).multiplyScalar(rt.y),b.copy(y[0]).add(x).add(T),Ut(b.x,b.y,b.z)):Ut(rt.x,rt.y,0)}for(let J=1;J<=u;J++)for(let rt=0;rt<B;rt++){const xt=d?R(C[rt],ot[rt],Et):C[rt];M?(x.copy(E.normals[J]).multiplyScalar(xt.x),T.copy(E.binormals[J]).multiplyScalar(xt.y),b.copy(y[J]).add(x).add(T),Ut(b.x,b.y,b.z)):Ut(xt.x,xt.y,f/u*J)}for(let J=m-1;J>=0;J--){const rt=J/m,xt=p*Math.cos(rt*Math.PI/2),Pt=g*Math.sin(rt*Math.PI/2)+S;for(let Ct=0,Xt=L.length;Ct<Xt;Ct++){const Ot=R(L[Ct],k[Ct],Pt);Ut(Ot.x,Ot.y,f+xt)}for(let Ct=0,Xt=U.length;Ct<Xt;Ct++){const Ot=U[Ct];$=X[Ct];for(let V=0,H=Ot.length;V<H;V++){const W=R(Ot[V],$[V],Pt);M?Ut(W.x,W.y+y[u-1].y,y[u-1].x+xt):Ut(W.x,W.y,f+xt)}}}Lt(),ht();function Lt(){const J=s.length/3;if(d){let rt=0,xt=B*rt;for(let Pt=0;Pt<Q;Pt++){const Ct=Mt[Pt];re(Ct[2]+xt,Ct[1]+xt,Ct[0]+xt)}rt=u+m*2,xt=B*rt;for(let Pt=0;Pt<Q;Pt++){const Ct=Mt[Pt];re(Ct[0]+xt,Ct[1]+xt,Ct[2]+xt)}}else{for(let rt=0;rt<Q;rt++){const xt=Mt[rt];re(xt[2],xt[1],xt[0])}for(let rt=0;rt<Q;rt++){const xt=Mt[rt];re(xt[0]+B*u,xt[1]+B*u,xt[2]+B*u)}}n.addGroup(J,s.length/3-J,0)}function ht(){const J=s.length/3;let rt=0;St(L,rt),rt+=L.length;for(let xt=0,Pt=U.length;xt<Pt;xt++){const Ct=U[xt];St(Ct,rt),rt+=Ct.length}n.addGroup(J,s.length/3-J,1)}function St(J,rt){let xt=J.length;for(;--xt>=0;){const Pt=xt;let Ct=xt-1;Ct<0&&(Ct=J.length-1);for(let Xt=0,Ot=u+m*2;Xt<Ot;Xt++){const V=B*Xt,H=B*(Xt+1),W=rt+Pt+V,I=rt+Ct+V,ct=rt+Ct+H,at=rt+Pt+H;qt(W,I,ct,at)}}}function Ut(J,rt,xt){l.push(J),l.push(rt),l.push(xt)}function re(J,rt,xt){ae(J),ae(rt),ae(xt);const Pt=s.length/3,Ct=_.generateTopUV(n,s,Pt-3,Pt-2,Pt-1);gt(Ct[0]),gt(Ct[1]),gt(Ct[2])}function qt(J,rt,xt,Pt){ae(J),ae(rt),ae(Pt),ae(rt),ae(xt),ae(Pt);const Ct=s.length/3,Xt=_.generateSideWallUV(n,s,Ct-6,Ct-3,Ct-2,Ct-1);gt(Xt[0]),gt(Xt[1]),gt(Xt[3]),gt(Xt[1]),gt(Xt[2]),gt(Xt[3])}function ae(J){s.push(l[J*3+0]),s.push(l[J*3+1]),s.push(l[J*3+2])}function gt(J){r.push(J.x),r.push(J.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Kp(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new ha[s.type]().fromJSON(s)),new Xr(n,t.options)}}const Yp={generateTopUV:function(i,t,e,n,s){const r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],u=t[s*3+1];return[new It(r,o),new It(a,l),new It(c,u)]},generateSideWallUV:function(i,t,e,n,s,r){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],f=t[n*3+2],d=t[s*3],p=t[s*3+1],g=t[s*3+2],S=t[r*3],m=t[r*3+1],h=t[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new It(o,1-l),new It(c,1-f),new It(d,1-g),new It(S,1-h)]:[new It(a,1-l),new It(u,1-f),new It(p,1-g),new It(m,1-h)]}};function Kp(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Jr extends Pc{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Jr(t.radius,t.detail)}}class dn extends Pe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,f=t/a,d=e/l,p=[],g=[],S=[],m=[];for(let h=0;h<u;h++){const _=h*d-o;for(let y=0;y<c;y++){const M=y*f-r;g.push(M,-_,0),S.push(0,0,1),m.push(y/a),m.push(1-h/l)}}for(let h=0;h<l;h++)for(let _=0;_<a;_++){const y=_+c*h,M=_+c*(h+1),E=_+1+c*(h+1),T=_+1+c*h;p.push(y,M,T),p.push(M,E,T)}this.setIndex(p),this.setAttribute("position",new ve(g,3)),this.setAttribute("normal",new ve(S,3)),this.setAttribute("uv",new ve(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new dn(t.width,t.height,t.widthSegments,t.heightSegments)}}class Dc extends Pe{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],l=[],c=[],u=[];let f=t;const d=(e-t)/s,p=new z,g=new It;for(let S=0;S<=s;S++){for(let m=0;m<=n;m++){const h=r+m/n*o;p.x=f*Math.cos(h),p.y=f*Math.sin(h),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/e+1)/2,g.y=(p.y/e+1)/2,u.push(g.x,g.y)}f+=d}for(let S=0;S<s;S++){const m=S*(n+1);for(let h=0;h<n;h++){const _=h+m,y=_,M=_+n+1,E=_+n+2,T=_+1;a.push(y,M,T),a.push(M,E,T)}}this.setIndex(a),this.setAttribute("position",new ve(l,3)),this.setAttribute("normal",new ve(c,3)),this.setAttribute("uv",new ve(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Dc(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class yn extends Pe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const u=[],f=new z,d=new z,p=[],g=[],S=[],m=[];for(let h=0;h<=n;h++){const _=[],y=h/n,M=o+y*a,E=t*Math.cos(M),T=Math.sqrt(t*t-E*E);let x=0;h===0&&o===0?x=.5/e:h===n&&l===Math.PI&&(x=-.5/e);for(let b=0;b<=e;b++){const F=b/e,C=s+F*r;f.x=-T*Math.cos(C),f.y=E,f.z=T*Math.sin(C),g.push(f.x,f.y,f.z),d.copy(f).normalize(),S.push(d.x,d.y,d.z),m.push(F+x,1-y),_.push(c++)}u.push(_)}for(let h=0;h<n;h++)for(let _=0;_<e;_++){const y=u[h][_+1],M=u[h][_],E=u[h+1][_],T=u[h+1][_+1];(h!==0||o>0)&&p.push(y,M,T),(h!==n-1||l<Math.PI)&&p.push(M,E,T)}this.setIndex(p),this.setAttribute("position",new ve(g,3)),this.setAttribute("normal",new ve(S,3)),this.setAttribute("uv",new ve(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new yn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class mi extends Pe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);const l=[],c=[],u=[],f=[],d=new z,p=new z,g=new z;for(let S=0;S<=n;S++){const m=o+S/n*a;for(let h=0;h<=s;h++){const _=h/s*r;p.x=(t+e*Math.cos(m))*Math.cos(_),p.y=(t+e*Math.cos(m))*Math.sin(_),p.z=e*Math.sin(m),c.push(p.x,p.y,p.z),d.x=t*Math.cos(_),d.y=t*Math.sin(_),g.subVectors(p,d).normalize(),u.push(g.x,g.y,g.z),f.push(h/s),f.push(S/n)}}for(let S=1;S<=n;S++)for(let m=1;m<=s;m++){const h=(s+1)*S+m-1,_=(s+1)*(S-1)+m-1,y=(s+1)*(S-1)+m,M=(s+1)*S+m;l.push(h,_,M),l.push(_,y,M)}this.setIndex(l),this.setAttribute("position",new ve(c,3)),this.setAttribute("normal",new ve(u,3)),this.setAttribute("uv",new ve(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new mi(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}class qr extends Pe{constructor(t=new gh(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new z,l=new z,c=new It;let u=new z;const f=[],d=[],p=[],g=[];S(),this.setIndex(g),this.setAttribute("position",new ve(f,3)),this.setAttribute("normal",new ve(d,3)),this.setAttribute("uv",new ve(p,2));function S(){for(let y=0;y<e;y++)m(y);m(r===!1?e:0),_(),h()}function m(y){u=t.getPointAt(y/e,u);const M=o.normals[y],E=o.binormals[y];for(let T=0;T<=s;T++){const x=T/s*Math.PI*2,b=Math.sin(x),F=-Math.cos(x);l.x=F*M.x+b*E.x,l.y=F*M.y+b*E.y,l.z=F*M.z+b*E.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,f.push(a.x,a.y,a.z)}}function h(){for(let y=1;y<=e;y++)for(let M=1;M<=s;M++){const E=(s+1)*(y-1)+(M-1),T=(s+1)*y+(M-1),x=(s+1)*y+M,b=(s+1)*(y-1)+M;g.push(E,T,b),g.push(T,x,b)}}function _(){for(let y=0;y<=e;y++)for(let M=0;M<=s;M++)c.x=y/e,c.y=M/s,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new qr(new ha[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}function ir(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];if(Uu(s))s.isRenderTargetTexture?(de("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Uu(s[0])){const r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Bn(i){const t={};for(let e=0;e<i.length;e++){const n=ir(i[e]);for(const s in n)t[s]=n[s]}return t}function Uu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function $p(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function yh(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ae.workingColorSpace}const Yr={clone:ir,merge:Bn};var Zp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class bn extends os{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zp,this.fragmentShader=Jp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ir(t.uniforms),this.uniformsGroups=$p(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const n in t.uniforms){const s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new $t().setHex(s.value);break;case"v2":this.uniforms[n].value=new It().fromArray(s.value);break;case"v3":this.uniforms[n].value=new z().fromArray(s.value);break;case"v4":this.uniforms[n].value=new un().fromArray(s.value);break;case"m3":this.uniforms[n].value=new _e().fromArray(s.value);break;case"m4":this.uniforms[n].value=new De().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class bh extends bn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Bt extends os{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new $t(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=tc,this.normalScale=new It(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ss,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Qp extends os{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Nd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class jp extends os{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Nc extends nn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new $t(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class t0 extends Nc{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $t(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const rl=new De,Fu=new z,Ou=new z;class wh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new It(512,512),this.mapType=Yn,this.map=null,this.mapPass=null,this.matrix=new De,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Gr,this._frameExtents=new It(1,1),this._viewportCount=1,this._viewports=[new un(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;Fu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Fu),Ou.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ou),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){rl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(rl,t.coordinateSystem,t.reversedDepth);const r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===kr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(rl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Do=new z,No=new bi,xi=new z;class Eh extends nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new De,this.projectionMatrix=new De,this.projectionMatrixInverse=new De,this.coordinateSystem=pi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Do,No,xi),xi.x===1&&xi.y===1&&xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Do,No,xi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Do,No,xi),xi.x===1&&xi.y===1&&xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Do,No,xi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Yi=new z,Bu=new It,zu=new It;class ti extends Eh{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ec*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ia*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ec*2*Math.atan(Math.tan(Ia*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Yi.x,Yi.y).multiplyScalar(-t/Yi.z),Yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yi.x,Yi.y).multiplyScalar(-t/Yi.z)}getViewSize(t,e){return this.getViewBounds(t,Bu,zu),e.subVectors(zu,Bu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ia*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class e0 extends wh{constructor(){super(new ti(90,1,.5,500)),this.isPointLightShadow=!0}}class n0 extends Nc{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new e0}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class Uc extends Eh{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class i0 extends wh{constructor(){super(new Uc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ku extends Nc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.target=new nn,this.shadow=new i0}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}const Xs=-90,qs=1;class rc extends nn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new ti(Xs,qs,t,e);s.layers=this.layers,this.add(s);const r=new ti(Xs,qs,t,e);r.layers=this.layers,this.add(r);const o=new ti(Xs,qs,t,e);o.layers=this.layers,this.add(o);const a=new ti(Xs,qs,t,e);a.layers=this.layers,this.add(a);const l=new ti(Xs,qs,t,e);l.layers=this.layers,this.add(l);const c=new ti(Xs,qs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===pi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===kr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,u]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const S=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=S,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(f,d,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class s0 extends ti{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}class r0{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=o0.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function o0(){this._document.hidden===!1&&this.reset()}function Gu(i,t,e,n){const s=a0(n);switch(e){case Wf:return i*t;case Sc:return i*t/s.components*s.byteLength;case yc:return i*t/s.components*s.byteLength;case ws:return i*t*2/s.components*s.byteLength;case bc:return i*t*2/s.components*s.byteLength;case Xf:return i*t*3/s.components*s.byteLength;case yi:return i*t*4/s.components*s.byteLength;case wc:return i*t*4/s.components*s.byteLength;case Xo:case qo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Yo:case Ko:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case El:case Al:return Math.max(i,16)*Math.max(t,8)/4;case wl:case Tl:return Math.max(i,8)*Math.max(t,8)/2;case Rl:case Cl:case Ll:case Il:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Pl:case na:case Dl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Nl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ul:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Fl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ol:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Bl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case zl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case kl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Gl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Hl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Vl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Wl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Xl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ql:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Yl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Kl:case $l:case Zl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Jl:case Ql:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ia:case jl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function a0(i){switch(i){case Yn:case kf:return{byteLength:1,components:1};case zr:case Gf:case Hn:return{byteLength:2,components:1};case vc:case Mc:return{byteLength:2,components:4};case Ei:case _c:case di:return{byteLength:4,components:1};case Hf:case Vf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:fc}}));typeof window<"u"&&(window.__THREE__?de("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=fc);function Th(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function l0(i){const t=new WeakMap;function e(a,l){const c=a.array,u=a.usage,f=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){const u=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,u);else{f.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<f.length;p++){const g=f[d],S=f[p];S.start<=g.start+g.count+1?g.count=Math.max(g.count,S.start+S.count-g.start):(++d,f[d]=S)}f.length=d+1;for(let p=0,g=f.length;p<g;p++){const S=f[p];i.bufferSubData(c,S.start*u.BYTES_PER_ELEMENT,u,S.start,S.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var c0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,u0=`#ifdef USE_ALPHAHASH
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
#endif`,f0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,h0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,d0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,p0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,m0=`#ifdef USE_AOMAP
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
#endif`,g0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,x0=`#ifdef USE_BATCHING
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
#endif`,_0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,v0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,M0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,S0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,y0=`#ifdef USE_IRIDESCENCE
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
#endif`,b0=`#ifdef USE_BUMPMAP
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
#endif`,w0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,E0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,T0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,A0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,R0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,C0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,P0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,L0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,I0=`#define PI 3.141592653589793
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
} // validated`,D0=`vec3 transformedNormal = objectNormal;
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
#endif`,N0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,U0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,F0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,O0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,B0="gl_FragColor = linearToOutputTexel( gl_FragColor );",z0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,k0=`#ifdef USE_ENVMAP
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
#endif`,G0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,H0=`#ifdef USE_ENVMAP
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
#endif`,V0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,W0=`#ifdef USE_ENVMAP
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
#endif`,X0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,q0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Y0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,K0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$0=`#ifdef USE_GRADIENTMAP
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
}`,Z0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,J0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Q0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,j0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,tm=`#ifdef USE_ENVMAP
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
#endif`,em=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,nm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,im=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,rm=`PhysicalMaterial material;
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
#endif`,om=`uniform sampler2D dfgLUT;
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
}`,am=`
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
#endif`,lm=`#if defined( RE_IndirectDiffuse )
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
#endif`,cm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,um=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,fm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,mm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,gm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_m=`#if defined( USE_POINTS_UV )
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
#endif`,vm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Mm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Sm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ym=`#if defined( USE_MORPHCOLORS )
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
#endif`,bm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wm=`#ifdef USE_MORPHTARGETS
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
#endif`,Em=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Am=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Rm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Lm=`#ifdef USE_NORMALMAP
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
#endif`,Im=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Dm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Nm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Um=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Fm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Om=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Bm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,zm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,km=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Gm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Vm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Wm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ym=`float getShadowMask() {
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
}`,Km=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$m=`#ifdef USE_SKINNING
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
#endif`,Zm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Jm=`#ifdef USE_SKINNING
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
#endif`,Qm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,eg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ng=`#ifdef USE_TRANSMISSION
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
#endif`,ig=`#ifdef USE_TRANSMISSION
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
#endif`,sg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ag=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const lg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,cg=`uniform sampler2D t2D;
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
}`,ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fg=`uniform float backgroundBlurriness;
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
}`,hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pg=`#include <common>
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
}`,mg=`#if DEPTH_PACKING == 3200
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
}`,gg=`#define DISTANCE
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
}`,xg=`#define DISTANCE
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
}`,_g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mg=`uniform float scale;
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
}`,Sg=`uniform vec3 diffuse;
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
}`,yg=`#include <common>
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
}`,bg=`uniform vec3 diffuse;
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
}`,wg=`#define LAMBERT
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
}`,Eg=`#define LAMBERT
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
}`,Tg=`#define MATCAP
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
}`,Ag=`#define MATCAP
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
}`,Rg=`#define NORMAL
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
}`,Cg=`#define NORMAL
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
}`,Pg=`#define PHONG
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
}`,Lg=`#define PHONG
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
}`,Ig=`#define STANDARD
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
}`,Dg=`#define STANDARD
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
}`,Ng=`#define TOON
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
}`,Ug=`#define TOON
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
}`,Fg=`uniform float size;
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
}`,Og=`uniform vec3 diffuse;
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
}`,Bg=`#include <common>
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
}`,zg=`uniform vec3 color;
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
}`,kg=`uniform float rotation;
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
}`,Gg=`uniform vec3 diffuse;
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
}`,Se={alphahash_fragment:c0,alphahash_pars_fragment:u0,alphamap_fragment:f0,alphamap_pars_fragment:h0,alphatest_fragment:d0,alphatest_pars_fragment:p0,aomap_fragment:m0,aomap_pars_fragment:g0,batching_pars_vertex:x0,batching_vertex:_0,begin_vertex:v0,beginnormal_vertex:M0,bsdfs:S0,iridescence_fragment:y0,bumpmap_pars_fragment:b0,clipping_planes_fragment:w0,clipping_planes_pars_fragment:E0,clipping_planes_pars_vertex:T0,clipping_planes_vertex:A0,color_fragment:R0,color_pars_fragment:C0,color_pars_vertex:P0,color_vertex:L0,common:I0,defaultnormal_vertex:D0,displacementmap_pars_vertex:N0,displacementmap_vertex:U0,emissivemap_fragment:F0,emissivemap_pars_fragment:O0,colorspace_fragment:B0,colorspace_pars_fragment:z0,envmap_fragment:k0,envmap_common_pars_fragment:G0,envmap_pars_fragment:H0,envmap_pars_vertex:V0,envmap_physical_pars_fragment:tm,envmap_vertex:W0,fog_vertex:X0,fog_pars_vertex:q0,fog_fragment:Y0,fog_pars_fragment:K0,gradientmap_pars_fragment:$0,lightmap_pars_fragment:Z0,lights_lambert_fragment:J0,lights_lambert_pars_fragment:Q0,lights_pars_begin:j0,lights_toon_fragment:em,lights_toon_pars_fragment:nm,lights_phong_fragment:im,lights_phong_pars_fragment:sm,lights_physical_fragment:rm,lights_physical_pars_fragment:om,lights_fragment_begin:am,lights_fragment_maps:lm,lights_fragment_end:cm,lightprobes_pars_fragment:um,logdepthbuf_fragment:fm,logdepthbuf_pars_fragment:hm,logdepthbuf_pars_vertex:dm,logdepthbuf_vertex:pm,map_fragment:mm,map_pars_fragment:gm,map_particle_fragment:xm,map_particle_pars_fragment:_m,metalnessmap_fragment:vm,metalnessmap_pars_fragment:Mm,morphinstance_vertex:Sm,morphcolor_vertex:ym,morphnormal_vertex:bm,morphtarget_pars_vertex:wm,morphtarget_vertex:Em,normal_fragment_begin:Tm,normal_fragment_maps:Am,normal_pars_fragment:Rm,normal_pars_vertex:Cm,normal_vertex:Pm,normalmap_pars_fragment:Lm,clearcoat_normal_fragment_begin:Im,clearcoat_normal_fragment_maps:Dm,clearcoat_pars_fragment:Nm,iridescence_pars_fragment:Um,opaque_fragment:Fm,packing:Om,premultiplied_alpha_fragment:Bm,project_vertex:zm,dithering_fragment:km,dithering_pars_fragment:Gm,roughnessmap_fragment:Hm,roughnessmap_pars_fragment:Vm,shadowmap_pars_fragment:Wm,shadowmap_pars_vertex:Xm,shadowmap_vertex:qm,shadowmask_pars_fragment:Ym,skinbase_vertex:Km,skinning_pars_vertex:$m,skinning_vertex:Zm,skinnormal_vertex:Jm,specularmap_fragment:Qm,specularmap_pars_fragment:jm,tonemapping_fragment:tg,tonemapping_pars_fragment:eg,transmission_fragment:ng,transmission_pars_fragment:ig,uv_pars_fragment:sg,uv_pars_vertex:rg,uv_vertex:og,worldpos_vertex:ag,background_vert:lg,background_frag:cg,backgroundCube_vert:ug,backgroundCube_frag:fg,cube_vert:hg,cube_frag:dg,depth_vert:pg,depth_frag:mg,distance_vert:gg,distance_frag:xg,equirect_vert:_g,equirect_frag:vg,linedashed_vert:Mg,linedashed_frag:Sg,meshbasic_vert:yg,meshbasic_frag:bg,meshlambert_vert:wg,meshlambert_frag:Eg,meshmatcap_vert:Tg,meshmatcap_frag:Ag,meshnormal_vert:Rg,meshnormal_frag:Cg,meshphong_vert:Pg,meshphong_frag:Lg,meshphysical_vert:Ig,meshphysical_frag:Dg,meshtoon_vert:Ng,meshtoon_frag:Ug,points_vert:Fg,points_frag:Og,shadow_vert:Bg,shadow_frag:zg,sprite_vert:kg,sprite_frag:Gg},Qt={common:{diffuse:{value:new $t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new _e},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new _e}},envmap:{envMap:{value:null},envMapRotation:{value:new _e},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new _e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new _e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new _e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new _e},normalScale:{value:new It(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new _e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new _e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new _e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new _e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $t(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new $t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0},uvTransform:{value:new _e}},sprite:{diffuse:{value:new $t(16777215)},opacity:{value:1},center:{value:new It(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new _e},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0}}},Si={basic:{uniforms:Bn([Qt.common,Qt.specularmap,Qt.envmap,Qt.aomap,Qt.lightmap,Qt.fog]),vertexShader:Se.meshbasic_vert,fragmentShader:Se.meshbasic_frag},lambert:{uniforms:Bn([Qt.common,Qt.specularmap,Qt.envmap,Qt.aomap,Qt.lightmap,Qt.emissivemap,Qt.bumpmap,Qt.normalmap,Qt.displacementmap,Qt.fog,Qt.lights,{emissive:{value:new $t(0)},envMapIntensity:{value:1}}]),vertexShader:Se.meshlambert_vert,fragmentShader:Se.meshlambert_frag},phong:{uniforms:Bn([Qt.common,Qt.specularmap,Qt.envmap,Qt.aomap,Qt.lightmap,Qt.emissivemap,Qt.bumpmap,Qt.normalmap,Qt.displacementmap,Qt.fog,Qt.lights,{emissive:{value:new $t(0)},specular:{value:new $t(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Se.meshphong_vert,fragmentShader:Se.meshphong_frag},standard:{uniforms:Bn([Qt.common,Qt.envmap,Qt.aomap,Qt.lightmap,Qt.emissivemap,Qt.bumpmap,Qt.normalmap,Qt.displacementmap,Qt.roughnessmap,Qt.metalnessmap,Qt.fog,Qt.lights,{emissive:{value:new $t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Se.meshphysical_vert,fragmentShader:Se.meshphysical_frag},toon:{uniforms:Bn([Qt.common,Qt.aomap,Qt.lightmap,Qt.emissivemap,Qt.bumpmap,Qt.normalmap,Qt.displacementmap,Qt.gradientmap,Qt.fog,Qt.lights,{emissive:{value:new $t(0)}}]),vertexShader:Se.meshtoon_vert,fragmentShader:Se.meshtoon_frag},matcap:{uniforms:Bn([Qt.common,Qt.bumpmap,Qt.normalmap,Qt.displacementmap,Qt.fog,{matcap:{value:null}}]),vertexShader:Se.meshmatcap_vert,fragmentShader:Se.meshmatcap_frag},points:{uniforms:Bn([Qt.points,Qt.fog]),vertexShader:Se.points_vert,fragmentShader:Se.points_frag},dashed:{uniforms:Bn([Qt.common,Qt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Se.linedashed_vert,fragmentShader:Se.linedashed_frag},depth:{uniforms:Bn([Qt.common,Qt.displacementmap]),vertexShader:Se.depth_vert,fragmentShader:Se.depth_frag},normal:{uniforms:Bn([Qt.common,Qt.bumpmap,Qt.normalmap,Qt.displacementmap,{opacity:{value:1}}]),vertexShader:Se.meshnormal_vert,fragmentShader:Se.meshnormal_frag},sprite:{uniforms:Bn([Qt.sprite,Qt.fog]),vertexShader:Se.sprite_vert,fragmentShader:Se.sprite_frag},background:{uniforms:{uvTransform:{value:new _e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Se.background_vert,fragmentShader:Se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new _e}},vertexShader:Se.backgroundCube_vert,fragmentShader:Se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Se.cube_vert,fragmentShader:Se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Se.equirect_vert,fragmentShader:Se.equirect_frag},distance:{uniforms:Bn([Qt.common,Qt.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Se.distance_vert,fragmentShader:Se.distance_frag},shadow:{uniforms:Bn([Qt.lights,Qt.fog,{color:{value:new $t(0)},opacity:{value:1}}]),vertexShader:Se.shadow_vert,fragmentShader:Se.shadow_frag}};Si.physical={uniforms:Bn([Si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new _e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new _e},clearcoatNormalScale:{value:new It(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new _e},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new _e},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new _e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new _e},sheen:{value:0},sheenColor:{value:new $t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new _e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new _e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new _e},transmissionSamplerSize:{value:new It},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new _e},attenuationDistance:{value:0},attenuationColor:{value:new $t(0)},specularColor:{value:new $t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new _e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new _e},anisotropyVector:{value:new It},anisotropyMap:{value:null},anisotropyMapTransform:{value:new _e}}]),vertexShader:Se.meshphysical_vert,fragmentShader:Se.meshphysical_frag};const Uo={r:0,b:0,g:0},Hg=new De,Ah=new _e;Ah.set(-1,0,0,0,1,0,0,0,1);function Vg(i,t,e,n,s,r){const o=new $t(0);let a=s===!0?0:1,l,c,u=null,f=0,d=null;function p(_){let y=_.isScene===!0?_.background:null;if(y&&y.isTexture){const M=_.backgroundBlurriness>0;y=t.get(y,M)}return y}function g(_){let y=!1;const M=p(_);M===null?m(o,a):M&&M.isColor&&(m(M,1),y=!0);const E=i.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(_,y){const M=p(y);M&&M.isCubeTexture?(c===void 0&&(c=new nt(new se(1,1,1),new bn({name:"BackgroundCubeMaterial",uniforms:ir(Si.backgroundCube.uniforms),vertexShader:Si.backgroundCube.vertexShader,fragmentShader:Si.backgroundCube.fragmentShader,side:zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,T,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Hg.makeRotationFromEuler(y.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ah),c.material.toneMapped=Ae.getTransfer(M.colorSpace)!==He,(u!==M||f!==M.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=M,f=M.version,d=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new nt(new dn(2,2),new bn({name:"BackgroundMaterial",uniforms:ir(Si.background.uniforms),vertexShader:Si.background.vertexShader,fragmentShader:Si.background.fragmentShader,side:bs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=Ae.getTransfer(M.colorSpace)!==He,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||f!==M.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=M,f=M.version,d=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function m(_,y){_.getRGB(Uo,yh(i)),e.buffers.color.setClear(Uo.r,Uo.g,Uo.b,y,r)}function h(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,y=1){o.set(_),a=y,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(_){a=_,m(o,a)},render:g,addToRenderList:S,dispose:h}}function Wg(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,o=!1;function a(U,P,O,D,L){let R=!1;const B=f(U,D,O,P);r!==B&&(r=B,c(r.object)),R=p(U,D,O,L),R&&g(U,D,O,L),L!==null&&t.update(L,i.ELEMENT_ARRAY_BUFFER),(R||o)&&(o=!1,M(U,P,O,D),L!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))}function l(){return i.createVertexArray()}function c(U){return i.bindVertexArray(U)}function u(U){return i.deleteVertexArray(U)}function f(U,P,O,D){const L=D.wireframe===!0;let R=n[P.id];R===void 0&&(R={},n[P.id]=R);const B=U.isInstancedMesh===!0?U.id:0;let Y=R[B];Y===void 0&&(Y={},R[B]=Y);let k=Y[O.id];k===void 0&&(k={},Y[O.id]=k);let X=k[L];return X===void 0&&(X=d(l()),k[L]=X),X}function d(U){const P=[],O=[],D=[];for(let L=0;L<e;L++)P[L]=0,O[L]=0,D[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:O,attributeDivisors:D,object:U,attributes:{},index:null}}function p(U,P,O,D){const L=r.attributes,R=P.attributes;let B=0;const Y=O.getAttributes();for(const k in Y)if(Y[k].location>=0){const $=L[k];let ot=R[k];if(ot===void 0&&(k==="instanceMatrix"&&U.instanceMatrix&&(ot=U.instanceMatrix),k==="instanceColor"&&U.instanceColor&&(ot=U.instanceColor)),$===void 0||$.attribute!==ot||ot&&$.data!==ot.data)return!0;B++}return r.attributesNum!==B||r.index!==D}function g(U,P,O,D){const L={},R=P.attributes;let B=0;const Y=O.getAttributes();for(const k in Y)if(Y[k].location>=0){let $=R[k];$===void 0&&(k==="instanceMatrix"&&U.instanceMatrix&&($=U.instanceMatrix),k==="instanceColor"&&U.instanceColor&&($=U.instanceColor));const ot={};ot.attribute=$,$&&$.data&&(ot.data=$.data),L[k]=ot,B++}r.attributes=L,r.attributesNum=B,r.index=D}function S(){const U=r.newAttributes;for(let P=0,O=U.length;P<O;P++)U[P]=0}function m(U){h(U,0)}function h(U,P){const O=r.newAttributes,D=r.enabledAttributes,L=r.attributeDivisors;O[U]=1,D[U]===0&&(i.enableVertexAttribArray(U),D[U]=1),L[U]!==P&&(i.vertexAttribDivisor(U,P),L[U]=P)}function _(){const U=r.newAttributes,P=r.enabledAttributes;for(let O=0,D=P.length;O<D;O++)P[O]!==U[O]&&(i.disableVertexAttribArray(O),P[O]=0)}function y(U,P,O,D,L,R,B){B===!0?i.vertexAttribIPointer(U,P,O,L,R):i.vertexAttribPointer(U,P,O,D,L,R)}function M(U,P,O,D){S();const L=D.attributes,R=O.getAttributes(),B=P.defaultAttributeValues;for(const Y in R){const k=R[Y];if(k.location>=0){let X=L[Y];if(X===void 0&&(Y==="instanceMatrix"&&U.instanceMatrix&&(X=U.instanceMatrix),Y==="instanceColor"&&U.instanceColor&&(X=U.instanceColor)),X!==void 0){const $=X.normalized,ot=X.itemSize,Mt=t.get(X);if(Mt===void 0)continue;const Q=Mt.buffer,Et=Mt.type,Lt=Mt.bytesPerElement,ht=Et===i.INT||Et===i.UNSIGNED_INT||X.gpuType===_c;if(X.isInterleavedBufferAttribute){const St=X.data,Ut=St.isInterleavedBuffer===!0?St.stride:St.itemSize,re=X.offset;if(St.isInstancedInterleavedBuffer||St.isInstancedBufferAttribute){for(let qt=0;qt<k.locationSize;qt++)h(k.location+qt,St.meshPerAttribute);U.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let qt=0;qt<k.locationSize;qt++)m(k.location+qt);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let qt=0;qt<k.locationSize;qt++)y(k.location+qt,ot/k.locationSize,Et,$,Ut*Lt,(re+ot/k.locationSize*qt)*Lt,ht)}else{if(X.isInstancedBufferAttribute){for(let St=0;St<k.locationSize;St++)h(k.location+St,X.meshPerAttribute);U.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let St=0;St<k.locationSize;St++)m(k.location+St);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let St=0;St<k.locationSize;St++)y(k.location+St,ot/k.locationSize,Et,$,ot*Lt,ot/k.locationSize*St*Lt,ht)}}else if(B!==void 0){const $=B[Y];if($!==void 0)switch($.length){case 2:i.vertexAttrib2fv(k.location,$);break;case 3:i.vertexAttrib3fv(k.location,$);break;case 4:i.vertexAttrib4fv(k.location,$);break;default:i.vertexAttrib1fv(k.location,$)}}}}_()}function E(){F();for(const U in n){const P=n[U];for(const O in P){const D=P[O];for(const L in D){const R=D[L];for(const B in R)u(R[B].object),delete R[B];delete D[L]}}delete n[U]}}function T(U){if(n[U.id]===void 0)return;const P=n[U.id];for(const O in P){const D=P[O];for(const L in D){const R=D[L];for(const B in R)u(R[B].object),delete R[B];delete D[L]}}delete n[U.id]}function x(U){for(const P in n){const O=n[P];for(const D in O){const L=O[D];if(L[U.id]===void 0)continue;const R=L[U.id];for(const B in R)u(R[B].object),delete R[B];delete L[U.id]}}}function b(U){for(const P in n){const O=n[P],D=U.isInstancedMesh===!0?U.id:0,L=O[D];if(L!==void 0){for(const R in L){const B=L[R];for(const Y in B)u(B[Y].object),delete B[Y];delete L[R]}delete O[D],Object.keys(O).length===0&&delete n[P]}}}function F(){C(),o=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:F,resetDefaultState:C,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:S,enableAttribute:m,disableUnusedAttributes:_}}function Xg(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function a(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let d=0;for(let p=0;p<u;p++)d+=c[p];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function qg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==yi&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){const b=x===Hn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Yn&&x!==di&&!b&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const u=l(c);u!==c&&(de("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&de("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&de("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:S,maxCubemapSize:m,maxAttributes:h,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:M,maxSamples:E,samples:T}}function Yg(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new Zi,a=new _e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){const p=f.length!==0||d||n!==0||s;return s=d,n=f.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=u(f,d,0)},this.setState=function(f,d,p){const g=f.clippingPlanes,S=f.clipIntersection,m=f.clipShadows,h=i.get(f);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{const _=r?0:n,y=_*4;let M=h.clippingState||null;l.value=M,M=u(g,d,y,p);for(let E=0;E!==y;++E)M[E]=e[E];h.clippingState=M,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,d,p,g){const S=f!==null?f.length:0;let m=null;if(S!==0){if(m=l.value,g!==!0||m===null){const h=p+S*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<h)&&(m=new Float32Array(h));for(let y=0,M=p;y!==S;++y,M+=4)o.copy(f[y]).applyMatrix4(_,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,m}}class Fc extends Vn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new uh(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new se(5,5,5),r=new bn({name:"CubemapFromEquirect",uniforms:ir(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:zn,blending:Ms});r.uniforms.tEquirect.value=e;const o=new nt(s,r),a=e.minFilter;return e.minFilter===Qi&&(e.minFilter=fn),new rc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}const Hu=256,Kg=3,$g=20,Rh=256,Ch=16,Zg=3,Jg=new z,Qg=new $t;class pa{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new rc(1,10,null),this._boxMesh=new nt(new se(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=Jg}=r,l=this._renderer;this._setSize(o);const c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);const f=l.autoClear,d=l.autoClearColor,p=l.autoClearDepth,g=l.autoClearStencil,S=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,S===null&&(t.background=l.getClearColor(Qg));const m=new rc(n,s,u);return m.position.copy(a),m.update(l,t),l.autoClear=f,l.autoClearColor=d,l.autoClearDepth=p,l.autoClearStencil=g,t.background=S,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Hu,Yd(t))}_fromTexture(t,e){t.mapping===Qs||t.mapping===Br?this._setSize(t.image.length===0?Hu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){const t=this._cubeSize,e=Vu(t,!1,!1),n=Math.log2(t)-Kg;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Vu(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;const o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Qs||t.mapping===Br?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xu()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Wu()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=jg(),this._integrationMaterial=tx());const e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Ch);for(let o=0;o<=n;o++){const a=pa.lodToRoughness(o,n);if(o>n-Zg)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{const l=a>0?Math.log2(e)+.5*Math.log2(6/(Rh*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=ex());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}}function Vu(i,t,e){return new Fc(i,{minFilter:Qi,generateMipmaps:t,type:Hn,colorSpace:sa,depthBuffer:e})}function Qr(i,t,e){return new bn({name:i,uniforms:t,vertexShader:Se.cube_vert,fragmentShader:e,side:zn,blending:Ms,depthTest:!1,depthWrite:!1})}function jg(){return Qr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Rh}u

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
	`)}function tx(){return Qr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ch}},`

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
	`)}function ex(){return Qr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${$g}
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
	`)}function Wu(){return Qr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Xu(){return Qr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function nx(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,p=!1){return d==null?null:p?o(d):r(d)}function r(d){if(d&&d.isTexture){const p=d.mapping;if(p===Ra||p===Ca)if(t.has(d)){const g=t.get(d).texture;return a(g,d.mapping)}else{const g=d.image;if(g&&g.height>0){const S=new Fc(g.height);return S.fromEquirectangularTexture(i,d),t.set(d,S),d.addEventListener("dispose",c),a(S.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const p=d.mapping,g=p===Ra||p===Ca,S=p===Qs||p===Br;if(g||S){let m=e.get(d);const h=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==h)return n===null&&(n=new pa(i)),m=g?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{const _=d.image;return g&&_&&_.height>0||S&&_&&l(_)?(n===null&&(n=new pa(i)),m=g?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",u),m.texture):null}}}return d}function a(d,p){return p===Ra?d.mapping=Qs:p===Ca&&(d.mapping=Br),d}function l(d){let p=0;const g=6;for(let S=0;S<g;S++)d[S]!==void 0&&p++;return p===g}function c(d){const p=d.target;p.removeEventListener("dispose",c);const g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function u(d){const p=d.target;p.removeEventListener("dispose",u);const g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function ix(i){const t={};function e(n){if(t[n]!==void 0)return t[n];const s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&$o("WebGLRenderer: "+n+" extension not supported."),s}}}function sx(i,t,e,n){const s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(const m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);const S=r.get(g);S&&(t.remove(S),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,S){return s[S.id]!==void 0||(S.addEventListener("dispose",a),s[S.id]=new WeakRef(S),o.register(S,S.id,S),e.memory.geometries++),S}function u(g){const S=g.attributes;for(const m in S)t.update(S[m],i.ARRAY_BUFFER)}function f(g){const S=g.index,m=g.attributes.position;let h=0;if(m===void 0)return;const _=S!==null?S.array.length:m.array.length/3-1,y=m.count>=65535?ih:nh,M=new y(Math.ceil(_/3)*6,1),E=M.array;if(S!==null){const x=S.array;h=S.version;for(let b=0,F=0;b<_;b+=3){const C=x[b+0],U=x[b+1],P=x[b+2];E[F++]=C,E[F++]=U,E[F++]=U,E[F++]=P,E[F++]=P,E[F++]=C}}else{h=m.version;for(let x=0,b=0;x<_;x+=3){const F=x+0,C=x+1,U=x+2;E[b++]=F,E[b++]=C,E[b++]=C,E[b++]=U,E[b++]=U,E[b++]=F}}M.version=h;const T=r.get(g);T&&t.remove(T),r.set(g,M)}function d(g){const S=r.get(g);if(S){const m=g.index;m!==null&&S.version<m.version&&f(g)}else f(g);return r.get(g)}function p(){for(const g in s){const S=s[g].deref();S!==void 0&&l(S)}}return{get:c,update:u,getWireframeAttribute:d,dispose:p}}function rx(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function c(f,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,f*o,p),e.update(d,n,p))}function u(f,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,p);let S=0;for(let m=0;m<p;m++)S+=d[m];e.update(S,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function ox(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Ue("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function ax(i,t,e){const n=new WeakMap,s=new un;function r(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0;let d=n.get(a);if(d===void 0||d.count!==f){let C=function(){b.dispose(),n.delete(a),a.removeEventListener("dispose",C)};var p=C;d!==void 0&&d.texture.dispose();const g=a.morphAttributes.position!==void 0,S=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,h=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let M=0;g===!0&&(M=1),S===!0&&(M=2),m===!0&&(M=3);let E=a.attributes.position.count*M,T=1;E>t.maxTextureSize&&(T=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);const x=new Float32Array(E*T*4*f),b=new jf(x,E,T,f);b.type=di,b.needsUpdate=!0;const F=M*4;for(let U=0;U<f;U++){const P=h[U],O=_[U],D=y[U],L=E*T*4*U;for(let R=0;R<P.count;R++){const B=R*F;g===!0&&(s.fromBufferAttribute(P,R),x[L+B+0]=s.x,x[L+B+1]=s.y,x[L+B+2]=s.z,x[L+B+3]=0),S===!0&&(s.fromBufferAttribute(O,R),x[L+B+4]=s.x,x[L+B+5]=s.y,x[L+B+6]=s.z,x[L+B+7]=0),m===!0&&(s.fromBufferAttribute(D,R),x[L+B+8]=s.x,x[L+B+9]=s.y,x[L+B+10]=s.z,x[L+B+11]=D.itemSize===4?s.w:1)}}d={count:f,texture:b,size:new It(E,T)},n.set(a,d),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const S=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",S),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function lx(i,t,e,n,s){let r=new WeakMap;function o(c){const u=s.render.frame,f=c.geometry,d=t.get(c,f);if(r.get(d)!==u&&(t.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){const p=c.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return d}function a(){r=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:a}}const cx={[hc]:"LINEAR_TONE_MAPPING",[dc]:"REINHARD_TONE_MAPPING",[pc]:"CINEON_TONE_MAPPING",[_a]:"ACES_FILMIC_TONE_MAPPING",[gc]:"AGX_TONE_MAPPING",[xc]:"NEUTRAL_TONE_MAPPING",[mc]:"CUSTOM_TONE_MAPPING"};function ux(i,t,e,n,s,r){const o=new Vn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,c=null;const u=new Pe;u.setAttribute("position",new ve([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ve([0,2,0,0,2,0],2));const f=new bh({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new nt(u,f),p=new Uc(-1,1,1,-1,0,1);let g=null,S=null,m=!1,h,_=null,y=[],M=!1;this.setSize=function(E,T){o.setSize(E,T),a!==null&&a.setSize(E,T),l!==null&&l.setSize(E,T);for(let x=0;x<y.length;x++){const b=y[x];b.setSize&&b.setSize(E,T)}},this.setEffects=function(E){y=E,M=y.length>0&&y[0].isRenderPass===!0;const T=o.width,x=o.height;y.length>0&&a===null&&(a=new Vn(T,x,{type:Hn,depthBuffer:!1,stencilBuffer:!1}),l=new Vn(T,x,{type:Hn,depthBuffer:!1,stencilBuffer:!1}));const b=s===!0&&y.some(F=>F.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&c===null&&(c=new er(T,x),r===!0&&(c.format=ji,c.type=tr)),o.dispose(),o.depthTexture=b?c:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let F=0;F<y.length;F++){const C=y[F];C.setSize&&C.setSize(T,x),b&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(E,T){if(m||E.toneMapping===zi&&y.length===0)return!1;if(_=T,T!==null){const x=T.width,b=T.height;(o.width!==x||o.height!==b)&&this.setSize(x,b)}return M===!1&&E.setRenderTarget(o),h=E.toneMapping,E.toneMapping=zi,!0},this.hasRenderPass=function(){return M},this.end=function(E,T){E.toneMapping=h,m=!0;let x=o,b=a;for(let F=0;F<y.length;F++){const C=y[F];C.enabled!==!1&&(C.render(E,b,x,T),C.needsSwap!==!1&&(x=b,b=b===a?l:a))}if(g!==E.outputColorSpace||S!==E.toneMapping){g=E.outputColorSpace,S=E.toneMapping,f.defines={},Ae.getTransfer(g)===He&&(f.defines.SRGB_TRANSFER="");const F=cx[S];F&&(f.defines[F]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=x.texture,E.setRenderTarget(_),E.render(d,p),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),f.dispose()}}const Ph=new Dn,Lh=new er(1,1),Ih=new fh(1),Dh=new jf,Nh=new jd,Uh=new uh,qu=[],Yu=[],Ku=new Float32Array(16),$u=new Float32Array(9),Zu=new Float32Array(4);function ar(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=qu[s];if(r===void 0&&(r=new Float32Array(s),qu[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function xn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function _n(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ma(i,t){let e=Yu[t];e===void 0&&(e=new Int32Array(t),Yu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function fx(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function hx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xn(e,t))return;i.uniform2fv(this.addr,t),_n(e,t)}}function dx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(xn(e,t))return;i.uniform3fv(this.addr,t),_n(e,t)}}function px(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xn(e,t))return;i.uniform4fv(this.addr,t),_n(e,t)}}function mx(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(xn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),_n(e,t)}else{if(xn(e,n))return;Zu.set(n),i.uniformMatrix2fv(this.addr,!1,Zu),_n(e,n)}}function gx(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(xn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),_n(e,t)}else{if(xn(e,n))return;$u.set(n),i.uniformMatrix3fv(this.addr,!1,$u),_n(e,n)}}function xx(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(xn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),_n(e,t)}else{if(xn(e,n))return;Ku.set(n),i.uniformMatrix4fv(this.addr,!1,Ku),_n(e,n)}}function _x(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function vx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xn(e,t))return;i.uniform2iv(this.addr,t),_n(e,t)}}function Mx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xn(e,t))return;i.uniform3iv(this.addr,t),_n(e,t)}}function Sx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xn(e,t))return;i.uniform4iv(this.addr,t),_n(e,t)}}function yx(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function bx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xn(e,t))return;i.uniform2uiv(this.addr,t),_n(e,t)}}function wx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xn(e,t))return;i.uniform3uiv(this.addr,t),_n(e,t)}}function Ex(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xn(e,t))return;i.uniform4uiv(this.addr,t),_n(e,t)}}function Sa(i){return i.version===0&&(i.compareFunction=Kf,i.needsUpdate=!0),i}function Tx(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Sa(Lh):r=Ph,e.setTexture2D(t||r,s)}function Ax(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Nh,s)}function Rx(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Sa(Ih):r=Uh,e.setTextureCube(t||r,s)}function Cx(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Dh,s)}function Px(i){switch(i){case 5126:return fx;case 35664:return hx;case 35665:return dx;case 35666:return px;case 35674:return mx;case 35675:return gx;case 35676:return xx;case 5124:case 35670:return _x;case 35667:case 35671:return vx;case 35668:case 35672:return Mx;case 35669:case 35673:return Sx;case 5125:return yx;case 36294:return bx;case 36295:return wx;case 36296:return Ex;case 35678:case 36198:case 36298:case 36306:case 35682:return Tx;case 35679:case 36299:case 36307:return Ax;case 35680:case 36300:case 36308:case 36293:return Rx;case 36289:case 36303:case 36311:case 36292:return Cx}}function Lx(i,t){i.uniform1fv(this.addr,t)}function Ix(i,t){const e=ar(t,this.size,2);i.uniform2fv(this.addr,e)}function Dx(i,t){const e=ar(t,this.size,3);i.uniform3fv(this.addr,e)}function Nx(i,t){const e=ar(t,this.size,4);i.uniform4fv(this.addr,e)}function Ux(i,t){const e=ar(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Fx(i,t){const e=ar(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Ox(i,t){const e=ar(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Bx(i,t){i.uniform1iv(this.addr,t)}function zx(i,t){i.uniform2iv(this.addr,t)}function kx(i,t){i.uniform3iv(this.addr,t)}function Gx(i,t){i.uniform4iv(this.addr,t)}function Hx(i,t){i.uniform1uiv(this.addr,t)}function Vx(i,t){i.uniform2uiv(this.addr,t)}function Wx(i,t){i.uniform3uiv(this.addr,t)}function Xx(i,t){i.uniform4uiv(this.addr,t)}function qx(i,t,e){const n=this.cache,s=t.length,r=Ma(e,s);xn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Sa(Lh):o=Ph;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Yx(i,t,e){const n=this.cache,s=t.length,r=Ma(e,s);xn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Nh,r[o])}function Kx(i,t,e){const n=this.cache,s=t.length,r=Ma(e,s);xn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Sa(Ih):o=Uh;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function $x(i,t,e){const n=this.cache,s=t.length,r=Ma(e,s);xn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Dh,r[o])}function Zx(i){switch(i){case 5126:return Lx;case 35664:return Ix;case 35665:return Dx;case 35666:return Nx;case 35674:return Ux;case 35675:return Fx;case 35676:return Ox;case 5124:case 35670:return Bx;case 35667:case 35671:return zx;case 35668:case 35672:return kx;case 35669:case 35673:return Gx;case 5125:return Hx;case 36294:return Vx;case 36295:return Wx;case 36296:return Xx;case 35678:case 36198:case 36298:case 36306:case 35682:return qx;case 35679:case 36299:case 36307:return Yx;case 35680:case 36300:case 36308:case 36293:return Kx;case 36289:case 36303:case 36311:case 36292:return $x}}class Jx{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Px(e.type)}}class Qx{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Zx(e.type)}}class jx{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const ol=/(\w+)(\])?(\[|\.)?/g;function Ju(i,t){i.seq.push(t),i.map[t.id]=t}function t_(i,t,e){const n=i.name,s=n.length;for(ol.lastIndex=0;;){const r=ol.exec(n),o=ol.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Ju(e,c===void 0?new Jx(a,i,t):new Qx(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new jx(a),Ju(e,f)),e=f}}}class Jo{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){const a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);t_(a,l,this)}const s=[],r=[];for(const o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function Qu(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const e_=37297;let n_=0;function i_(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const ju=new _e;function s_(i){Ae._getMatrix(ju,Ae.workingColorSpace,i);const t=`mat3( ${ju.elements.map(e=>e.toFixed(4))} )`;switch(Ae.getTransfer(i)){case ra:return[t,"LinearTransferOETF"];case He:return[t,"sRGBTransferOETF"];default:return de("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function tf(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+i_(i.getShaderSource(t),a)}else return r}function r_(i,t){const e=s_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const o_={[hc]:"Linear",[dc]:"Reinhard",[pc]:"Cineon",[_a]:"ACESFilmic",[gc]:"AgX",[xc]:"Neutral",[mc]:"Custom"};function a_(i,t){const e=o_[t];return e===void 0?(de("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Fo=new z;function l_(){Ae.getLuminanceCoefficients(Fo);const i=Fo.x.toFixed(4),t=Fo.y.toFixed(4),e=Fo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function c_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(wr).join(`
`)}function u_(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function f_(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function wr(i){return i!==""}function ef(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function nf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const h_=/^[ \t]*#include +<([\w\d./]+)>/gm;function oc(i){return i.replace(h_,d_)}function d_(i,t){const e=Se[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return oc(e)}const p_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sf(i){return i.replace(p_,m_)}function m_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function rf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}const g_={[Pr]:"SHADOWMAP_TYPE_PCF",[yr]:"SHADOWMAP_TYPE_VSM"};function x_(i){return g_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const __={[Br]:"ENVMAP_MODE_REFRACTION"};function v_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":__[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const M_={[Bf]:"ENVMAP_BLENDING_MULTIPLY",[Ld]:"ENVMAP_BLENDING_MIX",[Id]:"ENVMAP_BLENDING_ADD"};function S_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":M_[i.combine]||"ENVMAP_BLENDING_NONE"}function y_(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=x_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=v_(e),f=S_(e),d=c_(e),p=u_(r),g=s.createProgram();let S,m,h=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(S=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(wr).join(`
`),S.length>0&&(S+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(wr).join(`
`),m.length>0&&(m+=`
`)):(S=[rf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(wr).join(`
`),m=[rf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==zi?"#define TONE_MAPPING":"",e.toneMapping!==zi?Se.tonemapping_pars_fragment:"",e.toneMapping!==zi?a_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Se.colorspace_pars_fragment,r_("linearToOutputTexel",e.outputColorSpace),l_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(wr).join(`
`)),o=oc(o),o=ef(o,e),o=nf(o,e),a=oc(a),a=ef(a,e),a=nf(a,e),o=sf(o),a=sf(a),e.isRawShaderMaterial!==!0&&(h=`#version 300 es
`,S=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,m=["#define varying in",e.glslVersion===Qc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Qc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const _=h+S+o,y=h+m+a,M=Qu(s,s.VERTEX_SHADER,_),E=Qu(s,s.FRAGMENT_SHADER,y);s.attachShader(g,M),s.attachShader(g,E),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function T(C){if(i.debug.checkShaderErrors){const U=s.getProgramInfoLog(g)||"",P=s.getShaderInfoLog(M)||"",O=s.getShaderInfoLog(E)||"",D=U.trim(),L=P.trim(),R=O.trim();let B=!0,Y=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,M,E);else{const k=tf(s,M,"vertex"),X=tf(s,E,"fragment");Ue("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+D+`
`+k+`
`+X)}else D!==""?de("WebGLProgram: Program Info Log:",D):(L===""||R==="")&&(Y=!1);Y&&(C.diagnostics={runnable:B,programLog:D,vertexShader:{log:L,prefix:S},fragmentShader:{log:R,prefix:m}})}s.deleteShader(M),s.deleteShader(E),x=new Jo(s,g),b=f_(s,g)}let x;this.getUniforms=function(){return x===void 0&&T(this),x};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let F=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=s.getProgramParameter(g,e_)),F},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=n_++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=E,this}let b_=0;class w_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){const s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new E_(t),e.set(t,n)),n}}class E_{constructor(t){this.id=b_++,this.code=t,this.usedTimes=0}}function T_(i){return i===ws||i===na||i===ia}function A_(i,t,e,n,s,r){const o=new th,a=new w_,l=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,b,F,C,U,P){const O=C.fog,D=U.geometry,L=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?C.environment:null,R=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,B=t.get(x.envMap||L,R),Y=d[x.type];let k=n.precision;x.precision!==null&&(k=n.getMaxPrecision(x.precision),k!==x.precision&&de("WebGLProgram.getParameters:",x.precision,"not supported, using",k,"instead."));const X=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,$=X!==void 0?X.length:0;let ot=0;D.morphAttributes.position!==void 0&&(ot=1),D.morphAttributes.normal!==void 0&&(ot=2),D.morphAttributes.color!==void 0&&(ot=3);let Mt,Q,Et,Lt;if(Y){const ft=Si[Y];Mt=ft.vertexShader,Q=ft.fragmentShader}else{Mt=x.vertexShader,Q=x.fragmentShader;const ft=a.getVertexShaderStage(x),jt=a.getFragmentShaderStage(x);a.update(x,ft,jt),Et=ft.id,Lt=jt.id}const ht=i.getRenderTarget(),St=i.state.buffers.depth.getReversed(),Ut=U.isInstancedMesh===!0,re=U.isBatchedMesh===!0,qt=!!x.map,ae=!!x.matcap,gt=!!B,J=gt&&B.isPMREMTexture===!0,rt=!!x.aoMap,xt=!!x.lightMap,Pt=!!x.bumpMap&&x.wireframe===!1,Ct=!!x.normalMap,Xt=!!x.displacementMap,Ot=!!x.emissiveMap,V=!!x.metalnessMap,H=!!x.roughnessMap,W=x.anisotropy>0,I=x.clearcoat>0,ct=x.diffuseRoughness>0,at=x.dispersion>0,At=x.retroreflectivity>0,st=x.iridescence>0,zt=x.sheen>0,Gt=x.transmission>0,Vt=W&&!!x.anisotropyMap,N=I&&!!x.clearcoatMap,w=I&&!!x.clearcoatNormalMap,Z=I&&!!x.clearcoatRoughnessMap,Tt=ct&&!!x.diffuseRoughnessMap,_t=st&&!!x.iridescenceMap,Nt=st&&!!x.iridescenceThicknessMap,lt=zt&&!!x.sheenColorMap,ut=zt&&!!x.sheenRoughnessMap,dt=!!x.specularMap,kt=!!x.specularColorMap,G=!!x.specularIntensityMap,vt=Gt&&!!x.transmissionMap,et=Gt&&!!x.thicknessMap,mt=!!x.gradientMap,yt=!!x.alphaMap,wt=x.alphaTest>0,Yt=!!x.alphaHash,te=!!x.extensions;let pt=zi;x.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(pt=i.toneMapping);const it=J?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Rt={shaderID:Y,shaderType:x.type,shaderName:x.name,vertexShader:Mt,fragmentShader:Q,defines:x.defines,customVertexShaderID:Et,customFragmentShaderID:Lt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:k,batching:re,batchingColor:re&&U._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&U.instanceColor!==null,instancingMorph:Ut&&U.morphTexture!==null,outputColorSpace:ht===null?i.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:Ae.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:qt,matcap:ae,envMap:gt,envMapMode:gt&&B.mapping,envMapPMREM:J,envMapMaxLod:J?it.length-1:null,envMapSize:J?it[0].width:null,aoMap:rt,lightMap:xt,bumpMap:Pt,normalMap:Ct,displacementMap:Xt,emissiveMap:Ot,normalMapObjectSpace:Ct&&x.normalMapType===Ud,normalMapTangentSpace:Ct&&x.normalMapType===tc,packedNormalMap:Ct&&x.normalMapType===tc&&T_(x.normalMap.format),metalnessMap:V,roughnessMap:H,anisotropy:W,anisotropyMap:Vt,clearcoat:I,clearcoatMap:N,clearcoatNormalMap:w,clearcoatRoughnessMap:Z,diffuseRoughness:ct,diffuseRoughnessMap:Tt,dispersion:at,retroreflection:At,iridescence:st,iridescenceMap:_t,iridescenceThicknessMap:Nt,sheen:zt,sheenColorMap:lt,sheenRoughnessMap:ut,specularMap:dt,specularColorMap:kt,specularIntensityMap:G,transmission:Gt,transmissionMap:vt,thicknessMap:et,gradientMap:mt,opaque:x.transparent===!1&&x.blending===hi&&x.alphaToCoverage===!1,alphaMap:yt,alphaTest:wt,alphaHash:Yt,combine:x.combine,mapUv:qt&&p(x.map.channel),aoMapUv:rt&&p(x.aoMap.channel),lightMapUv:xt&&p(x.lightMap.channel),bumpMapUv:Pt&&p(x.bumpMap.channel),normalMapUv:Ct&&p(x.normalMap.channel),displacementMapUv:Xt&&p(x.displacementMap.channel),emissiveMapUv:Ot&&p(x.emissiveMap.channel),metalnessMapUv:V&&p(x.metalnessMap.channel),roughnessMapUv:H&&p(x.roughnessMap.channel),anisotropyMapUv:Vt&&p(x.anisotropyMap.channel),clearcoatMapUv:N&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:w&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Tt&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:_t&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:Nt&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:lt&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:ut&&p(x.sheenRoughnessMap.channel),specularMapUv:dt&&p(x.specularMap.channel),specularColorMapUv:kt&&p(x.specularColorMap.channel),specularIntensityMapUv:G&&p(x.specularIntensityMap.channel),transmissionMapUv:vt&&p(x.transmissionMap.channel),thicknessMapUv:et&&p(x.thicknessMap.channel),alphaMapUv:yt&&p(x.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Ct||W),vertexNormals:!!D.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!D.attributes.uv&&(qt||yt),fog:!!O,useFog:x.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||D.attributes.normal===void 0&&Ct===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:St,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:ot,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:P.filter(ft=>ft.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:pt,decodeVideoTexture:qt&&x.map.isVideoTexture===!0&&Ae.getTransfer(x.map.colorSpace)===He,decodeVideoTextureEmissive:Ot&&x.emissiveMap.isVideoTexture===!0&&Ae.getTransfer(x.emissiveMap.colorSpace)===He,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ye,flipSided:x.side===zn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:te&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(te&&x.extensions.multiDraw===!0||re)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Rt.vertexUv1s=l.has(1),Rt.vertexUv2s=l.has(2),Rt.vertexUv3s=l.has(3),l.clear(),Rt}function S(x){const b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(const F in x.defines)b.push(F),b.push(x.defines[F]);return x.isRawShaderMaterial===!1&&(m(b,x),h(b,x),b.push(i.outputColorSpace)),b.push(x.customProgramCacheKey),b.join()}function m(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbes),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function h(x,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function _(x){const b=d[x.type];let F;if(b){const C=Si[b];F=Yr.clone(C.uniforms)}else F=x.uniforms;return F}function y(x,b){let F=u.get(b);return F!==void 0?++F.usedTimes:(F=new y_(i,b,x,s),c.push(F),u.set(b,F)),F}function M(x){if(--x.usedTimes===0){const b=c.indexOf(x);c[b]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function E(x){a.remove(x)}function T(){a.dispose()}return{getParameters:g,getProgramCacheKey:S,getUniforms:_,acquireProgram:y,releaseProgram:M,releaseShaderCache:E,programs:c,dispose:T}}function R_(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function C_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function of(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function af(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function a(d,p,g,S,m,h){let _=i[t];return _===void 0?(_={id:d.id,object:d,geometry:p,material:g,materialVariant:o(d),groupOrder:S,renderOrder:d.renderOrder,z:m,group:h},i[t]=_):(_.id=d.id,_.object=d,_.geometry=p,_.material=g,_.materialVariant=o(d),_.groupOrder=S,_.renderOrder=d.renderOrder,_.z=m,_.group=h),t++,_}function l(d,p,g,S,m,h,_){_.reversedDepth===!0&&(m=-m);const y=a(d,p,g,S,m,h);g.transmission>0?n.push(y):g.transparent===!0?s.push(y):e.push(y)}function c(d,p,g,S,m,h){const _=a(d,p,g,S,m,h);g.transmission>0?n.unshift(_):g.transparent===!0?s.unshift(_):e.unshift(_)}function u(d,p){e.length>1&&e.sort(d||C_),n.length>1&&n.sort(p||of),s.length>1&&s.sort(p||of)}function f(){for(let d=t,p=i.length;d<p;d++){const g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:u}}function P_(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new af,i.set(n,[o])):s>=r.length?(o=new af,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function L_(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new z,color:new $t};break;case"SpotLight":e={position:new z,direction:new z,color:new $t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new $t,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new $t,groundColor:new $t};break;case"RectAreaLight":e={color:new $t,position:new z,halfWidth:new z,halfHeight:new z};break}return i[t.id]=e,e}}}function I_(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let D_=0;function N_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function U_(i){const t=new L_,e=I_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new z);const s=new z,r=new De,o=new De;function a(c){let u=0,f=0,d=0;for(let P=0;P<9;P++)n.probe[P].set(0,0,0);let p=0,g=0,S=0,m=0,h=0,_=0,y=0,M=0,E=0,T=0,x=0,b=0,F=0,C=0;c.sort(N_);for(let P=0,O=c.length;P<O;P++){const D=c[P],L=D.color,R=D.intensity,B=D.distance;let Y=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===ws?Y=D.shadow.map.texture:Y=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=L.r*R,f+=L.g*R,d+=L.b*R;else if(D.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(D.sh.coefficients[k],R);C++}else if(D.isSunLight){const k=t.get(D);if(k.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const X=D.shadow,$=e.get(D);$.shadowIntensity=X.intensity,$.shadowBias=X.bias,$.shadowNormalBias=X.normalBias,$.shadowRadius=X.radius,$.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[g]=$,n.sunShadowMap[g]=Y;const ot=X.getViewportCount();for(let Mt=0;Mt<ot;Mt++)n.sunShadowMatrix[S+Mt]=X.getMatrix(Mt),n.sunShadowCascade[S+Mt]=X._cascadeData[Mt];S+=ot,g++}n.sun[p]=k,p++}else if(D.isDirectionalLight){const k=t.get(D);if(k.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const X=D.shadow,$=e.get(D);$.shadowIntensity=X.intensity,$.shadowBias=X.bias,$.shadowNormalBias=X.normalBias,$.shadowRadius=X.radius,$.shadowMapSize=X.mapSize,n.directionalShadow[m]=$,n.directionalShadowMap[m]=Y,n.directionalShadowMatrix[m]=D.shadow.matrix,E++}n.directional[m]=k,m++}else if(D.isSpotLight){const k=t.get(D);k.position.setFromMatrixPosition(D.matrixWorld),k.color.copy(L).multiplyScalar(R),k.distance=B,k.coneCos=Math.cos(D.angle),k.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),k.decay=D.decay,n.spot[_]=k;const X=D.shadow;if(D.map&&(n.spotLightMap[b]=D.map,b++,X.updateMatrices(D),D.castShadow&&F++),n.spotLightMatrix[_]=X.matrix,D.castShadow){const $=e.get(D);$.shadowIntensity=X.intensity,$.shadowBias=X.bias,$.shadowNormalBias=X.normalBias,$.shadowRadius=X.radius,$.shadowMapSize=X.mapSize,n.spotShadow[_]=$,n.spotShadowMap[_]=Y,x++}_++}else if(D.isRectAreaLight){const k=t.get(D);k.color.copy(L).multiplyScalar(R),k.halfWidth.set(D.width*.5,0,0),k.halfHeight.set(0,D.height*.5,0),n.rectArea[y]=k,y++}else if(D.isPointLight){const k=t.get(D);if(k.color.copy(D.color).multiplyScalar(D.intensity),k.distance=D.distance,k.decay=D.decay,D.castShadow){const X=D.shadow,$=e.get(D);$.shadowIntensity=X.intensity,$.shadowBias=X.bias,$.shadowNormalBias=X.normalBias,$.shadowRadius=X.radius,$.shadowMapSize=X.mapSize,$.shadowCameraNear=X.camera.near,$.shadowCameraFar=X.camera.far,n.pointShadow[h]=$,n.pointShadowMap[h]=Y,n.pointShadowMatrix[h]=D.shadow.matrix,T++}n.point[h]=k,h++}else if(D.isHemisphereLight){const k=t.get(D);k.skyColor.copy(D.color).multiplyScalar(R),k.groundColor.copy(D.groundColor).multiplyScalar(R),n.hemi[M]=k,M++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Qt.LTC_FLOAT_1,n.rectAreaLTC2=Qt.LTC_FLOAT_2):(n.rectAreaLTC1=Qt.LTC_HALF_1,n.rectAreaLTC2=Qt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=d;const U=n.hash;(U.sunLength!==p||U.directionalLength!==m||U.pointLength!==h||U.spotLength!==_||U.rectAreaLength!==y||U.hemiLength!==M||U.numSunShadows!==g||U.numDirectionalShadows!==E||U.numPointShadows!==T||U.numSpotShadows!==x||U.numSpotMaps!==b||U.numLightProbes!==C)&&(n.sun.length=p,n.directional.length=m,n.spot.length=_,n.rectArea.length=y,n.point.length=h,n.hemi.length=M,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=S,n.sunShadowCascade.length=S,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+b-F,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=F,n.numLightProbes=C,U.sunLength=p,U.directionalLength=m,U.pointLength=h,U.spotLength=_,U.rectAreaLength=y,U.hemiLength=M,U.numSunShadows=g,U.numDirectionalShadows=E,U.numPointShadows=T,U.numSpotShadows=x,U.numSpotMaps=b,U.numLightProbes=C,n.version=D_++)}function l(c,u){let f=0,d=0,p=0,g=0,S=0,m=0;const h=u.matrixWorldInverse;for(let _=0,y=c.length;_<y;_++){const M=c[_];if(M.isSunLight){const E=n.sun[f];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(h),f++}else if(M.isDirectionalLight){const E=n.directional[d];E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(h),d++}else if(M.isSpotLight){const E=n.spot[g];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(h),E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(h),g++}else if(M.isRectAreaLight){const E=n.rectArea[S];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(h),o.identity(),r.copy(M.matrixWorld),r.premultiply(h),o.extractRotation(r),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),S++}else if(M.isPointLight){const E=n.point[p];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(h),p++}else if(M.isHemisphereLight){const E=n.hemi[m];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(h),m++}}}return{setup:a,setupView:l,state:n}}function lf(i){const t=new U_(i),e=[],n=[],s=[];function r(f){u.camera=f,e.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){n.push(f)}function l(){t.setup(e),s.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){t.setupView(e,f)}const u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function F_(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new lf(i),t.set(s,[a])):r>=o.length?(a=new lf(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const O_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,B_=`uniform sampler2D shadow_pass;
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
}`,z_=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],k_=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],cf=new De,vr=new z,al=new z;function G_(i,t,e){let n=new Gr;const s=new It,r=new It,o=new un,a=new Qp,l=new jp,c={},u=e.maxTextureSize,f={[bs]:zn,[zn]:bs,[Ye]:Ye},d=new bn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new It},radius:{value:4}},vertexShader:O_,fragmentShader:B_}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const g=new Pe;g.setAttribute("position",new me(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const S=new nt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Pr;let h=this.type;this.render=function(T,x,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===hd&&(de("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Pr);const F=i.getRenderTarget(),C=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),P=i.state;P.setBlending(Ms),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);const O=h!==this.type;O&&x.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(L=>L.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,L=T.length;D<L;D++){const R=T[D],B=R.shadow;if(B===void 0){de("WebGLShadowMap:",R,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);const Y=B.getFrameExtents();s.multiply(Y),r.copy(B.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Y.x),s.x=r.x*Y.x,B.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Y.y),s.y=r.y*Y.y,B.mapSize.y=r.y));const k=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=k,B.map===null||O===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===yr){if(R.isPointLight){de("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Vn(s.x,s.y,{format:ws,type:Hn,minFilter:fn,magFilter:fn,generateMipmaps:!1}),B.map.texture.name=R.name+".shadowMap",B.map.depthTexture=new er(s.x,s.y,di),B.map.depthTexture.name=R.name+".shadowMapDepth",B.map.depthTexture.format=is,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=An,B.map.depthTexture.magFilter=An}else R.isPointLight?(B.map=new Fc(s.x),B.map.depthTexture=new fh(s.x,Ei)):(B.map=new Vn(s.x,s.y),B.map.depthTexture=new er(s.x,s.y,Ei)),B.map.depthTexture.name=R.name+".shadowMap",B.map.depthTexture.format=is,this.type===Pr?(B.map.depthTexture.compareFunction=k?Yf:qf,B.map.depthTexture.minFilter=fn,B.map.depthTexture.magFilter=fn):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=An,B.map.depthTexture.magFilter=An);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);const X=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();R.isPointLight!==!0&&B.updateMatrices(R,b);const $=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:b.layers;for(let ot=0;ot<X;ot++){const Mt=B.getCamera(ot);if(R.isPointLight){const Q=B.camera,Et=B.matrix,Lt=R.distance||Q.far;Lt!==Q.far&&(Q.far=Lt,Q.updateProjectionMatrix()),vr.setFromMatrixPosition(R.matrixWorld),Q.position.copy(vr),al.copy(Q.position),al.add(z_[ot]),Q.up.copy(k_[ot]),Q.lookAt(al),Q.updateMatrixWorld(),Et.makeTranslation(-vr.x,-vr.y,-vr.z),cf.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),B._frustum.setFromProjectionMatrix(cf,Q.coordinateSystem,Q.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,ot),i.clear();else{ot===0&&(i.setRenderTarget(B.map),i.clear());const Q=B.getViewport(ot);o.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),P.viewport(o)}n=B.getFrustum(ot),M(x,b,Mt,R,$,this.type)}B.isPointLightShadow!==!0&&this.type===yr&&_(B,b),B.needsUpdate=!1}h=this.type,m.needsUpdate=!1,i.setRenderTarget(F,C,U)};function _(T,x){const b=t.update(S);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null?T.mapPass=new Vn(s.x,s.y,{format:ws,type:Hn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),d.uniforms.shadow_pass.value=T.map.depthTexture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(x,null,b,d,S,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value.set(T.map.width,T.map.height),p.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(x,null,b,p,S,null)}function y(T,x,b,F){let C=null;const U=b.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(U!==void 0)C=U;else if(C=b.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){const P=C.uuid,O=x.uuid;let D=c[P];D===void 0&&(D={},c[P]=D);let L=D[O];L===void 0&&(L=C.clone(),D[O]=L,x.addEventListener("dispose",E)),C=L}if(C.visible=x.visible,C.wireframe=x.wireframe,F===yr?C.side=x.shadowSide!==null?x.shadowSide:x.side:C.side=x.shadowSide!==null?x.shadowSide:f[x.side],C.alphaMap=x.alphaMap,C.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,C.map=x.map,C.clipShadows=x.clipShadows,C.clippingPlanes=x.clippingPlanes,C.clipIntersection=x.clipIntersection,C.displacementMap=x.displacementMap,C.displacementScale=x.displacementScale,C.displacementBias=x.displacementBias,C.wireframeLinewidth=x.wireframeLinewidth,C.linewidth=x.linewidth,b.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const P=i.properties.get(C);P.light=b}return C}function M(T,x,b,F,C,U){if(T.visible===!1)return;if(T.layers.test(C)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&U===yr)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,T.matrixWorld);const D=t.update(T),L=T.material;if(Array.isArray(L)){const R=D.groups;for(let B=0,Y=R.length;B<Y;B++){const k=R[B],X=L[k.materialIndex];if(X&&X.visible){const $=y(T,X,F,U);T.onBeforeShadow(i,T,x,b,D,$,k),i.renderBufferDirect(b,null,D,$,T,k),T.onAfterShadow(i,T,x,b,D,$,k)}}}else if(L.visible){const R=y(T,L,F,U);T.onBeforeShadow(i,T,x,b,D,R,null),i.renderBufferDirect(b,null,D,R,T,null),T.onAfterShadow(i,T,x,b,D,R,null)}}const O=T.children;for(let D=0,L=O.length;D<L;D++)M(O[D],x,b,F,C,U)}function E(T){T.target.removeEventListener("dispose",E);for(const b in c){const F=c[b],C=T.target.uuid;C in F&&(F[C].dispose(),delete F[C])}}}function H_(i,t){function e(){let G=!1;const vt=new un;let et=null;const mt=new un(0,0,0,0);return{setMask:function(yt){et!==yt&&!G&&(i.colorMask(yt,yt,yt,yt),et=yt)},setLocked:function(yt){G=yt},setClear:function(yt,wt,Yt,te,pt){pt===!0&&(yt*=te,wt*=te,Yt*=te),vt.set(yt,wt,Yt,te),mt.equals(vt)===!1&&(i.clearColor(yt,wt,Yt,te),mt.copy(vt))},reset:function(){G=!1,et=null,mt.set(-1,0,0,0)}}}function n(){let G=!1,vt=!1,et=null,mt=null,yt=null;return{setReversed:function(wt){if(vt!==wt){const Yt=t.get("EXT_clip_control");wt?Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.ZERO_TO_ONE_EXT):Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.NEGATIVE_ONE_TO_ONE_EXT),vt=wt;const te=yt;yt=null,this.setClear(te)}},getReversed:function(){return vt},setTest:function(wt){wt?St(i.DEPTH_TEST):Ut(i.DEPTH_TEST)},setMask:function(wt){et!==wt&&!G&&(i.depthMask(wt),et=wt)},setFunc:function(wt){if(vt&&(wt=Xd[wt]),mt!==wt){switch(wt){case gl:i.depthFunc(i.NEVER);break;case xl:i.depthFunc(i.ALWAYS);break;case _l:i.depthFunc(i.LESS);break;case Or:i.depthFunc(i.LEQUAL);break;case vl:i.depthFunc(i.EQUAL);break;case Ml:i.depthFunc(i.GEQUAL);break;case Sl:i.depthFunc(i.GREATER);break;case yl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}mt=wt}},setLocked:function(wt){G=wt},setClear:function(wt){yt!==wt&&(yt=wt,vt&&(wt=1-wt),i.clearDepth(wt))},reset:function(){G=!1,et=null,mt=null,yt=null,vt=!1}}}function s(){let G=!1,vt=null,et=null,mt=null,yt=null,wt=null,Yt=null,te=null,pt=null;return{setTest:function(it){G||(it?St(i.STENCIL_TEST):Ut(i.STENCIL_TEST))},setMask:function(it){vt!==it&&!G&&(i.stencilMask(it),vt=it)},setFunc:function(it,Rt,ft){(et!==it||mt!==Rt||yt!==ft)&&(i.stencilFunc(it,Rt,ft),et=it,mt=Rt,yt=ft)},setOp:function(it,Rt,ft){(wt!==it||Yt!==Rt||te!==ft)&&(i.stencilOp(it,Rt,ft),wt=it,Yt=Rt,te=ft)},setLocked:function(it){G=it},setClear:function(it){pt!==it&&(i.clearStencil(it),pt=it)},reset:function(){G=!1,vt=null,et=null,mt=null,yt=null,wt=null,Yt=null,te=null,pt=null}}}const r=new e,o=new n,a=new s;let l={};const c=new WeakMap;let u={},f={},d={},p=new WeakMap,g=[],S=null,m=!1,h=null,_=null,y=null,M=null,E=null,T=null,x=null,b=new $t(0,0,0),F=0,C=!1,U=null,P=null,O=null,D=null,L=null;const R=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,Y=0;const k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(k)[1]),B=Y>=1):k.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),B=Y>=2);let X=null,$={};const ot=i.getParameter(i.SCISSOR_BOX),Mt=i.getParameter(i.VIEWPORT),Q=new un().fromArray(ot),Et=new un().fromArray(Mt);function Lt(G,vt,et,mt){const yt=new Uint8Array(4),wt=i.createTexture();i.bindTexture(G,wt),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Yt=0;Yt<et;Yt++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(vt,0,i.RGBA,1,1,mt,0,i.RGBA,i.UNSIGNED_BYTE,yt):i.texImage2D(vt+Yt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,yt);return wt}const ht={};ht[i.TEXTURE_2D]=Lt(i.TEXTURE_2D,i.TEXTURE_2D,1),ht[i.TEXTURE_CUBE_MAP]=Lt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ht[i.TEXTURE_2D_ARRAY]=Lt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ht[i.TEXTURE_3D]=Lt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),St(i.DEPTH_TEST),o.setFunc(Or),Pt(!1),Ct($c),St(i.CULL_FACE),rt(Ms);function St(G){u[G]!==!0&&(i.enable(G),u[G]=!0)}function Ut(G){u[G]!==!1&&(i.disable(G),u[G]=!1)}function re(G,vt){return d[G]!==vt?(i.bindFramebuffer(G,vt),d[G]=vt,G===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=vt),G===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=vt),!0):!1}function qt(G,vt){let et=g,mt=!1;if(G){et=p.get(vt),et===void 0&&(et=[],p.set(vt,et));const yt=G.textures;if(et.length!==yt.length||et[0]!==i.COLOR_ATTACHMENT0){for(let wt=0,Yt=yt.length;wt<Yt;wt++)et[wt]=i.COLOR_ATTACHMENT0+wt;et.length=yt.length,mt=!0}}else et[0]!==i.BACK&&(et[0]=i.BACK,mt=!0);mt&&i.drawBuffers(et)}function ae(G){return S!==G?(i.useProgram(G),S=G,!0):!1}const gt={[Ys]:i.FUNC_ADD,[pd]:i.FUNC_SUBTRACT,[md]:i.FUNC_REVERSE_SUBTRACT};gt[gd]=i.MIN,gt[xd]=i.MAX;const J={[_d]:i.ZERO,[vd]:i.ONE,[Md]:i.SRC_COLOR,[Ff]:i.SRC_ALPHA,[Td]:i.SRC_ALPHA_SATURATE,[wd]:i.DST_COLOR,[yd]:i.DST_ALPHA,[Sd]:i.ONE_MINUS_SRC_COLOR,[Of]:i.ONE_MINUS_SRC_ALPHA,[Ed]:i.ONE_MINUS_DST_COLOR,[bd]:i.ONE_MINUS_DST_ALPHA,[Ad]:i.CONSTANT_COLOR,[Rd]:i.ONE_MINUS_CONSTANT_COLOR,[Cd]:i.CONSTANT_ALPHA,[Pd]:i.ONE_MINUS_CONSTANT_ALPHA};function rt(G,vt,et,mt,yt,wt,Yt,te,pt,it){if(G===Ms){m===!0&&(Ut(i.BLEND),m=!1);return}if(m===!1&&(St(i.BLEND),m=!0),G!==dd){if(G!==h||it!==C){if((_!==Ys||E!==Ys)&&(i.blendEquation(i.FUNC_ADD),_=Ys,E=Ys),it)switch(G){case hi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ea:i.blendFunc(i.ONE,i.ONE);break;case Zc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Jc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ue("WebGLState: Invalid blending: ",G);break}else switch(G){case hi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ea:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Zc:Ue("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Jc:Ue("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ue("WebGLState: Invalid blending: ",G);break}y=null,M=null,T=null,x=null,b.set(0,0,0),F=0,h=G,C=it}return}yt=yt||vt,wt=wt||et,Yt=Yt||mt,(vt!==_||yt!==E)&&(i.blendEquationSeparate(gt[vt],gt[yt]),_=vt,E=yt),(et!==y||mt!==M||wt!==T||Yt!==x)&&(i.blendFuncSeparate(J[et],J[mt],J[wt],J[Yt]),y=et,M=mt,T=wt,x=Yt),(te.equals(b)===!1||pt!==F)&&(i.blendColor(te.r,te.g,te.b,pt),b.copy(te),F=pt),h=G,C=!1}function xt(G,vt){G.side===Ye?Ut(i.CULL_FACE):St(i.CULL_FACE);let et=G.side===zn;vt&&(et=!et),Pt(et),G.blending===hi&&G.transparent===!1?rt(Ms):rt(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),r.setMask(G.colorWrite);const mt=G.stencilWrite;a.setTest(mt),mt&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Ot(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?St(i.SAMPLE_ALPHA_TO_COVERAGE):Ut(i.SAMPLE_ALPHA_TO_COVERAGE)}function Pt(G){U!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),U=G)}function Ct(G){G!==ud?(St(i.CULL_FACE),G!==P&&(G===$c?i.cullFace(i.BACK):G===fd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ut(i.CULL_FACE),P=G}function Xt(G){G!==O&&(B&&i.lineWidth(G),O=G)}function Ot(G,vt,et){G?(St(i.POLYGON_OFFSET_FILL),(D!==vt||L!==et)&&(D=vt,L=et,o.getReversed()&&(vt=-vt,et=-et),i.polygonOffset(vt,et))):Ut(i.POLYGON_OFFSET_FILL)}function V(G){G?St(i.SCISSOR_TEST):Ut(i.SCISSOR_TEST)}function H(G){G===void 0&&(G=i.TEXTURE0+R-1),X!==G&&(i.activeTexture(G),X=G)}function W(G,vt,et){et===void 0&&(X===null?et=i.TEXTURE0+R-1:et=X);let mt=$[et];mt===void 0&&(mt={type:void 0,texture:void 0},$[et]=mt),(mt.type!==G||mt.texture!==vt)&&(X!==et&&(i.activeTexture(et),X=et),i.bindTexture(G,vt||ht[G]),mt.type=G,mt.texture=vt)}function I(){const G=$[X];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function ct(){try{i.compressedTexImage2D(...arguments)}catch(G){Ue("WebGLState:",G)}}function at(){try{i.compressedTexImage3D(...arguments)}catch(G){Ue("WebGLState:",G)}}function At(){try{i.texSubImage2D(...arguments)}catch(G){Ue("WebGLState:",G)}}function st(){try{i.texSubImage3D(...arguments)}catch(G){Ue("WebGLState:",G)}}function zt(){try{i.compressedTexSubImage2D(...arguments)}catch(G){Ue("WebGLState:",G)}}function Gt(){try{i.compressedTexSubImage3D(...arguments)}catch(G){Ue("WebGLState:",G)}}function Vt(){try{i.texStorage2D(...arguments)}catch(G){Ue("WebGLState:",G)}}function N(){try{i.texStorage3D(...arguments)}catch(G){Ue("WebGLState:",G)}}function w(){try{i.texImage2D(...arguments)}catch(G){Ue("WebGLState:",G)}}function Z(){try{i.texImage3D(...arguments)}catch(G){Ue("WebGLState:",G)}}function Tt(G){return f[G]!==void 0?f[G]:i.getParameter(G)}function _t(G,vt){f[G]!==vt&&(i.pixelStorei(G,vt),f[G]=vt)}function Nt(G){Q.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),Q.copy(G))}function lt(G){Et.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),Et.copy(G))}function ut(G,vt){let et=c.get(vt);et===void 0&&(et=new WeakMap,c.set(vt,et));let mt=et.get(G);mt===void 0&&(mt=i.getUniformBlockIndex(vt,G.name),i.uniformBlockBinding(vt,mt,mt),et.set(G,mt))}function dt(G,vt,et){const yt=c.get(vt).get(G);l[yt]!==et&&(i.bindBufferBase(i.UNIFORM_BUFFER,yt,et),l[yt]=et)}function kt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},X=null,$={},d={},l={},p=new WeakMap,g=[],S=null,m=!1,h=null,_=null,y=null,M=null,E=null,T=null,x=null,b=new $t(0,0,0),F=0,C=!1,U=null,P=null,O=null,D=null,L=null,Q.set(0,0,i.canvas.width,i.canvas.height),Et.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:St,disable:Ut,bindFramebuffer:re,drawBuffers:qt,useProgram:ae,setBlending:rt,setMaterial:xt,setFlipSided:Pt,setCullFace:Ct,setLineWidth:Xt,setPolygonOffset:Ot,setScissorTest:V,activeTexture:H,bindTexture:W,unbindTexture:I,compressedTexImage2D:ct,compressedTexImage3D:at,texImage2D:w,texImage3D:Z,pixelStorei:_t,getParameter:Tt,updateUBOMapping:ut,uniformBlockBinding:dt,texStorage2D:Vt,texStorage3D:N,texSubImage2D:At,texSubImage3D:st,compressedTexSubImage2D:zt,compressedTexSubImage3D:Gt,scissor:Nt,viewport:lt,reset:kt}}function V_(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new It,u=new WeakMap,f=new Set;let d;const p=new WeakMap,g=new Set,S=new FinalizationRegistry(N=>g.delete(N));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function h(N,w){return m?new OffscreenCanvas(N,w):oa("canvas")}function _(N,w,Z){let Tt=1;const _t=Vt(N);if((_t.width>Z||_t.height>Z)&&(Tt=Z/Math.max(_t.width,_t.height)),Tt<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const Nt=Math.floor(Tt*_t.width),lt=Math.floor(Tt*_t.height);d===void 0&&(d=h(Nt,lt));const ut=w?h(Nt,lt):d;return ut.width=Nt,ut.height=lt,ut.getContext("2d").drawImage(N,0,0,Nt,lt),de("WebGLRenderer: Texture has been resized from ("+_t.width+"x"+_t.height+") to ("+Nt+"x"+lt+")."),ut}else return"data"in N&&de("WebGLRenderer: Image in DataTexture is too big ("+_t.width+"x"+_t.height+")."),N;return N}function y(N){return N.generateMipmaps}function M(N){i.generateMipmap(N)}function E(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(N,w,Z,Tt,_t,Nt=!1){if(N!==null){if(i[N]!==void 0)return i[N];de("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let lt;Tt&&(lt=t.get("EXT_texture_norm16"),lt||de("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ut=w;if(w===i.RED&&(Z===i.FLOAT&&(ut=i.R32F),Z===i.HALF_FLOAT&&(ut=i.R16F),Z===i.UNSIGNED_BYTE&&(ut=i.R8),Z===i.UNSIGNED_SHORT&&lt&&(ut=lt.R16_EXT),Z===i.SHORT&&lt&&(ut=lt.R16_SNORM_EXT)),w===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ut=i.R8UI),Z===i.UNSIGNED_SHORT&&(ut=i.R16UI),Z===i.UNSIGNED_INT&&(ut=i.R32UI),Z===i.BYTE&&(ut=i.R8I),Z===i.SHORT&&(ut=i.R16I),Z===i.INT&&(ut=i.R32I)),w===i.RG&&(Z===i.FLOAT&&(ut=i.RG32F),Z===i.HALF_FLOAT&&(ut=i.RG16F),Z===i.UNSIGNED_BYTE&&(ut=i.RG8),Z===i.UNSIGNED_SHORT&&lt&&(ut=lt.RG16_EXT),Z===i.SHORT&&lt&&(ut=lt.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ut=i.RG8UI),Z===i.UNSIGNED_SHORT&&(ut=i.RG16UI),Z===i.UNSIGNED_INT&&(ut=i.RG32UI),Z===i.BYTE&&(ut=i.RG8I),Z===i.SHORT&&(ut=i.RG16I),Z===i.INT&&(ut=i.RG32I)),w===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ut=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(ut=i.RGB16UI),Z===i.UNSIGNED_INT&&(ut=i.RGB32UI),Z===i.BYTE&&(ut=i.RGB8I),Z===i.SHORT&&(ut=i.RGB16I),Z===i.INT&&(ut=i.RGB32I)),w===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ut=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(ut=i.RGBA16UI),Z===i.UNSIGNED_INT&&(ut=i.RGBA32UI),Z===i.BYTE&&(ut=i.RGBA8I),Z===i.SHORT&&(ut=i.RGBA16I),Z===i.INT&&(ut=i.RGBA32I)),w===i.RGB&&(Z===i.UNSIGNED_SHORT&&lt&&(ut=lt.RGB16_EXT),Z===i.SHORT&&lt&&(ut=lt.RGB16_SNORM_EXT),Z===i.UNSIGNED_INT_5_9_9_9_REV&&(ut=i.RGB9_E5),Z===i.UNSIGNED_INT_10F_11F_11F_REV&&(ut=i.R11F_G11F_B10F)),w===i.RGBA){const dt=Nt?ra:Ae.getTransfer(_t);Z===i.FLOAT&&(ut=i.RGBA32F),Z===i.HALF_FLOAT&&(ut=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(ut=dt===He?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT&&lt&&(ut=lt.RGBA16_EXT),Z===i.SHORT&&lt&&(ut=lt.RGBA16_SNORM_EXT),Z===i.UNSIGNED_SHORT_4_4_4_4&&(ut=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(ut=i.RGB5_A1)}return(ut===i.R16F||ut===i.R32F||ut===i.RG16F||ut===i.RG32F||ut===i.RGBA16F||ut===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ut}function x(N,w){let Z;return N?w===null||w===Ei||w===tr?Z=i.DEPTH24_STENCIL8:w===di?Z=i.DEPTH32F_STENCIL8:w===zr&&(Z=i.DEPTH24_STENCIL8,de("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Ei||w===tr?Z=i.DEPTH_COMPONENT24:w===di?Z=i.DEPTH_COMPONENT32F:w===zr&&(Z=i.DEPTH_COMPONENT16),Z}function b(N,w){return y(N)===!0||N.isFramebufferTexture&&N.minFilter!==An&&N.minFilter!==fn?Math.log2(Math.max(w.width,w.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?w.mipmaps.length:1}function F(N){const w=new WeakRef(N);n.get(N).__ref=w,g.add(w),S.register(N,w,w)}function C(N){const w=n.get(N).__ref;w!==void 0&&(g.delete(w),S.unregister(w))}function U(N){O(N.target)}function P(N){D(N.target)}function O(N){N.removeEventListener("dispose",U),C(N),R(N),N.isVideoTexture&&u.delete(N),N.isHTMLTexture&&f.delete(N)}function D(N){N.removeEventListener("dispose",P),C(N),Y(N)}function L(){for(const N of g){const w=N.deref();w!==void 0&&(w.isRenderTarget===!0?D(w):O(w))}g.clear(),f.clear()}function R(N){const w=n.get(N);if(w.__webglInit===void 0)return;const Z=N.source,Tt=p.get(Z);if(Tt){const _t=Tt[w.__cacheKey];_t.usedTimes--,_t.usedTimes===0&&B(N),Object.keys(Tt).length===0&&p.delete(Z)}n.remove(N)}function B(N){const w=n.get(N);i.deleteTexture(w.__webglTexture);const Z=N.source,Tt=p.get(Z);delete Tt[w.__cacheKey],o.memory.textures--}function Y(N){const w=n.get(N);w.__depthDisposeCallback&&w.__depthDisposeCallback();const Z=N.depthTexture;if(Z&&Z.renderTarget===N&&O(Z),N.isWebGLCubeRenderTarget)for(let _t=0;_t<6;_t++){if(Array.isArray(w.__webglFramebuffer[_t]))for(let Nt=0;Nt<w.__webglFramebuffer[_t].length;Nt++)i.deleteFramebuffer(w.__webglFramebuffer[_t][Nt]);else i.deleteFramebuffer(w.__webglFramebuffer[_t]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[_t])}else{if(Array.isArray(w.__webglFramebuffer))for(let _t=0;_t<w.__webglFramebuffer.length;_t++)i.deleteFramebuffer(w.__webglFramebuffer[_t]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let _t=0;_t<w.__webglColorRenderbuffer.length;_t++)w.__webglColorRenderbuffer[_t]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[_t]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const Tt=N.textures;for(let _t=0,Nt=Tt.length;_t<Nt;_t++){const lt=n.get(Tt[_t]);lt.__webglTexture&&(i.deleteTexture(lt.__webglTexture),o.memory.textures--),n.remove(Tt[_t])}n.remove(N)}let k=0;function X(){k=0}function $(){return k}function ot(N){k=N}function Mt(){const N=k;return N>=s.maxTextures&&de("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+s.maxTextures),k+=1,N}function Q(N){const w=[];return w.push(N.wrapS),w.push(N.wrapT),w.push(N.wrapR||0),w.push(N.magFilter),w.push(N.minFilter),w.push(N.anisotropy),w.push(N.internalFormat),w.push(N.format),w.push(N.type),w.push(N.generateMipmaps),w.push(N.mipmapsAutoUpdate),w.push(N.premultiplyAlpha),w.push(N.flipY),w.push(N.unpackAlignment),w.push(N.colorSpace),w.join()}function Et(N,w){const Z=n.get(N);if(N.isVideoTexture&&zt(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&Z.__version!==N.version){const Tt=N.image;if(Tt===null)de("WebGLRenderer: Texture marked for update but no image data found.");else if(Tt.complete===!1)de("WebGLRenderer: Texture marked for update but image is incomplete");else{xt(Z,N,w);return}}else N.isExternalTexture&&(Z.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+w)}function Lt(N,w){const Z=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&Z.__version!==N.version){xt(Z,N,w);return}else N.isExternalTexture&&(Z.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+w)}function ht(N,w){const Z=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&Z.__version!==N.version){xt(Z,N,w);return}e.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+w)}function St(N,w){const Z=n.get(N);if(N.version>0&&Z.__version!==N.version){Pt(Z,N,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+w)}const Ut={[js]:i.REPEAT,[Oi]:i.CLAMP_TO_EDGE,[bl]:i.MIRRORED_REPEAT},re={[An]:i.NEAREST,[Dd]:i.NEAREST_MIPMAP_NEAREST,[so]:i.NEAREST_MIPMAP_LINEAR,[fn]:i.LINEAR,[Pa]:i.LINEAR_MIPMAP_NEAREST,[Qi]:i.LINEAR_MIPMAP_LINEAR},qt={[Od]:i.NEVER,[Kf]:i.ALWAYS,[Bd]:i.LESS,[qf]:i.LEQUAL,[zd]:i.EQUAL,[Yf]:i.GEQUAL,[kd]:i.GREATER,[Gd]:i.NOTEQUAL};function ae(N,w){if(w.type===di&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===fn||w.magFilter===Pa||w.magFilter===so||w.magFilter===Qi||w.minFilter===fn||w.minFilter===Pa||w.minFilter===so||w.minFilter===Qi)&&de("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(N,i.TEXTURE_WRAP_S,Ut[w.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,Ut[w.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,Ut[w.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,re[w.magFilter]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,re[w.minFilter]),w.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,qt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===An||w.minFilter!==so&&w.minFilter!==Qi||w.type===di&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const Z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(N,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function gt(N,w){let Z=!1;N.__webglInit===void 0&&(N.__webglInit=!0,w.addEventListener("dispose",U),F(w));const Tt=w.source;let _t=p.get(Tt);_t===void 0&&(_t={},p.set(Tt,_t));const Nt=Q(w);if(Nt!==N.__cacheKey){_t[Nt]===void 0&&(_t[Nt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),_t[Nt].usedTimes++;const lt=_t[N.__cacheKey];lt!==void 0&&(_t[N.__cacheKey].usedTimes--,lt.usedTimes===0&&B(w)),N.__cacheKey=Nt,N.__webglTexture=_t[Nt].texture}return Z}function J(N,w,Z){return Math.floor(Math.floor(N/Z)/w)}function rt(N,w,Z,Tt){const Nt=N.updateRanges;if(Nt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,Z,Tt,w.data);else{Nt.sort((G,vt)=>G.start-vt.start);let lt=0;for(let G=1;G<Nt.length;G++){const vt=Nt[lt],et=Nt[G],mt=vt.start+vt.count,yt=J(et.start,w.width,4),wt=J(vt.start,w.width,4);et.start<=mt+1&&yt===wt&&J(et.start+et.count-1,w.width,4)===yt?vt.count=Math.max(vt.count,et.start+et.count-vt.start):(++lt,Nt[lt]=et)}Nt.length=lt+1;const ut=e.getParameter(i.UNPACK_ROW_LENGTH),dt=e.getParameter(i.UNPACK_SKIP_PIXELS),kt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let G=0,vt=Nt.length;G<vt;G++){const et=Nt[G],mt=Math.floor(et.start/4),yt=Math.ceil(et.count/4),wt=mt%w.width,Yt=Math.floor(mt/w.width),te=yt,pt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,wt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Yt),e.texSubImage2D(i.TEXTURE_2D,0,wt,Yt,te,pt,Z,Tt,w.data)}N.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,ut),e.pixelStorei(i.UNPACK_SKIP_PIXELS,dt),e.pixelStorei(i.UNPACK_SKIP_ROWS,kt)}}function xt(N,w,Z){let Tt=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(Tt=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(Tt=i.TEXTURE_3D);const _t=gt(N,w),Nt=w.source;e.bindTexture(Tt,N.__webglTexture,i.TEXTURE0+Z);const lt=n.get(Nt);if(Nt.version!==lt.__version||_t===!0){if(e.activeTexture(i.TEXTURE0+Z),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){const pt=Ae.getPrimaries(Ae.workingColorSpace),it=w.colorSpace===Ji?null:Ae.getPrimaries(w.colorSpace),Rt=w.colorSpace===Ji||pt===it?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt)}e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let dt=_(w.image,!1,s.maxTextureSize);dt=Gt(w,dt);const kt=r.convert(w.format,w.colorSpace),G=r.convert(w.type);let vt=T(w.internalFormat,kt,G,w.normalized,w.colorSpace,w.isVideoTexture);ae(Tt,w);let et;const mt=w.mipmaps,yt=w.isVideoTexture!==!0,wt=lt.__version===void 0||_t===!0,Yt=Nt.dataReady,te=b(w,dt);if(w.isDepthTexture)vt=x(w.format===ji,w.type),wt&&(yt?e.texStorage2D(i.TEXTURE_2D,1,vt,dt.width,dt.height):e.texImage2D(i.TEXTURE_2D,0,vt,dt.width,dt.height,0,kt,G,null));else if(w.isDataTexture)if(mt.length>0){yt&&wt&&e.texStorage2D(i.TEXTURE_2D,te,vt,mt[0].width,mt[0].height);for(let pt=0,it=mt.length;pt<it;pt++)et=mt[pt],yt?Yt&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,et.width,et.height,kt,G,et.data):e.texImage2D(i.TEXTURE_2D,pt,vt,et.width,et.height,0,kt,G,et.data);w.generateMipmaps=!1}else yt?(wt&&e.texStorage2D(i.TEXTURE_2D,te,vt,dt.width,dt.height),Yt&&rt(w,dt,kt,G)):e.texImage2D(i.TEXTURE_2D,0,vt,dt.width,dt.height,0,kt,G,dt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){yt&&wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,te,vt,mt[0].width,mt[0].height,dt.depth);for(let pt=0,it=mt.length;pt<it;pt++)if(et=mt[pt],w.format!==yi)if(kt!==null)if(yt){if(Yt)if(w.layerUpdates.size>0){const Rt=Gu(et.width,et.height,w.format,w.type);for(const ft of w.layerUpdates){const jt=et.data.subarray(ft*Rt/et.data.BYTES_PER_ELEMENT,(ft+1)*Rt/et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,ft,et.width,et.height,1,kt,jt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,et.width,et.height,dt.depth,kt,et.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pt,vt,et.width,et.height,dt.depth,0,et.data,0,0);else de("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else yt?Yt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,et.width,et.height,dt.depth,kt,G,et.data):e.texImage3D(i.TEXTURE_2D_ARRAY,pt,vt,et.width,et.height,dt.depth,0,kt,G,et.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{yt&&wt&&e.texStorage2D(i.TEXTURE_2D,te,vt,mt[0].width,mt[0].height);for(let pt=0,it=mt.length;pt<it;pt++)et=mt[pt],w.format!==yi?kt!==null?yt?Yt&&e.compressedTexSubImage2D(i.TEXTURE_2D,pt,0,0,et.width,et.height,kt,et.data):e.compressedTexImage2D(i.TEXTURE_2D,pt,vt,et.width,et.height,0,et.data):de("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):yt?Yt&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,et.width,et.height,kt,G,et.data):e.texImage2D(i.TEXTURE_2D,pt,vt,et.width,et.height,0,kt,G,et.data)}else if(w.isDataArrayTexture)if(yt){if(wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,te,vt,dt.width,dt.height,dt.depth),Yt)if(w.layerUpdates.size>0){const pt=Gu(dt.width,dt.height,w.format,w.type);for(const it of w.layerUpdates){const Rt=dt.data.subarray(it*pt/dt.data.BYTES_PER_ELEMENT,(it+1)*pt/dt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,it,dt.width,dt.height,1,kt,G,Rt)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,dt.width,dt.height,dt.depth,kt,G,dt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,vt,dt.width,dt.height,dt.depth,0,kt,G,dt.data);else if(w.isData3DTexture)yt?(wt&&e.texStorage3D(i.TEXTURE_3D,te,vt,dt.width,dt.height,dt.depth),Yt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,dt.width,dt.height,dt.depth,kt,G,dt.data)):e.texImage3D(i.TEXTURE_3D,0,vt,dt.width,dt.height,dt.depth,0,kt,G,dt.data);else if(w.isFramebufferTexture){if(wt)if(yt)e.texStorage2D(i.TEXTURE_2D,te,vt,dt.width,dt.height);else{let pt=dt.width,it=dt.height;for(let Rt=0;Rt<te;Rt++)e.texImage2D(i.TEXTURE_2D,Rt,vt,pt,it,0,kt,G,null),pt>>=1,it>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in i){const pt=i.canvas;if(pt.hasAttribute("layoutsubtree")||pt.setAttribute("layoutsubtree","true"),dt.parentNode!==pt){pt.appendChild(dt),f.add(w),pt.onpaint=it=>{const Rt=it.changedElements;for(const ft of f)Rt.includes(ft.image)&&(ft.needsUpdate=!0)},pt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,dt);else{const Rt=i.RGBA,ft=i.RGBA,jt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Rt,ft,jt,dt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(mt.length>0){if(yt&&wt){const pt=Vt(mt[0]);e.texStorage2D(i.TEXTURE_2D,te,vt,pt.width,pt.height)}for(let pt=0,it=mt.length;pt<it;pt++)et=mt[pt],yt?Yt&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,kt,G,et):e.texImage2D(i.TEXTURE_2D,pt,vt,kt,G,et);w.generateMipmaps=!1}else if(yt){if(wt){const pt=Vt(dt);e.texStorage2D(i.TEXTURE_2D,te,vt,pt.width,pt.height)}Yt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,kt,G,dt)}else e.texImage2D(i.TEXTURE_2D,0,vt,kt,G,dt);y(w)&&w.mipmapsAutoUpdate===!0&&M(Tt),lt.__version=Nt.version,w.onUpdate&&w.onUpdate(w)}N.__version=w.version}function Pt(N,w,Z){if(w.image.length!==6)return;const Tt=gt(N,w),_t=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+Z);const Nt=n.get(_t);if(_t.version!==Nt.__version||Tt===!0){e.activeTexture(i.TEXTURE0+Z);const lt=Ae.getPrimaries(Ae.workingColorSpace),ut=w.colorSpace===Ji?null:Ae.getPrimaries(w.colorSpace),dt=w.colorSpace===Ji||lt===ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt);const kt=w.isCompressedTexture||w.image[0].isCompressedTexture,G=w.image[0]&&w.image[0].isDataTexture,vt=[];for(let ft=0;ft<6;ft++)!kt&&!G?vt[ft]=_(w.image[ft],!0,s.maxCubemapSize):vt[ft]=G?w.image[ft].image:w.image[ft],vt[ft]=Gt(w,vt[ft]);const et=vt[0],mt=r.convert(w.format,w.colorSpace),yt=r.convert(w.type);let wt=T(w.internalFormat,mt,yt,w.normalized,w.colorSpace);const Yt=w.isVideoTexture!==!0,te=Nt.__version===void 0||Tt===!0,pt=_t.dataReady;let it=b(w,et);ae(i.TEXTURE_CUBE_MAP,w);let Rt;if(w.isDepthTexture){if(wt=x(w.format===ji,w.type),te)if(Yt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,wt,et.width,et.height);else for(let ft=0;ft<6;ft++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,wt,et.width,et.height,0,mt,yt,null)}else if(kt){Yt&&te&&e.texStorage2D(i.TEXTURE_CUBE_MAP,it,wt,et.width,et.height);for(let ft=0;ft<6;ft++){Rt=vt[ft].mipmaps;for(let jt=0;jt<Rt.length;jt++){const fe=Rt[jt];w.format!==yi?mt!==null?Yt?pt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,jt,0,0,fe.width,fe.height,mt,fe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,jt,wt,fe.width,fe.height,0,fe.data):de("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Yt?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,jt,0,0,fe.width,fe.height,mt,yt,fe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,jt,wt,fe.width,fe.height,0,mt,yt,fe.data)}}}else{if(Rt=w.mipmaps,Yt&&te){Rt.length>0&&it++;const ft=Vt(vt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,it,wt,ft.width,ft.height)}for(let ft=0;ft<6;ft++)if(G){Yt?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,vt[ft].width,vt[ft].height,mt,yt,vt[ft].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,wt,vt[ft].width,vt[ft].height,0,mt,yt,vt[ft].data);for(let jt=0;jt<Rt.length;jt++){const ye=Rt[jt].image[ft].image;Yt?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,jt+1,0,0,ye.width,ye.height,mt,yt,ye.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,jt+1,wt,ye.width,ye.height,0,mt,yt,ye.data)}}else{Yt?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,mt,yt,vt[ft]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,wt,mt,yt,vt[ft]);for(let jt=0;jt<Rt.length;jt++){const fe=Rt[jt];Yt?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,jt+1,0,0,mt,yt,fe.image[ft]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,jt+1,wt,mt,yt,fe.image[ft])}}}y(w)&&w.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),Nt.__version=_t.version,w.onUpdate&&w.onUpdate(w)}N.__version=w.version}function Ct(N,w,Z,Tt,_t,Nt){const lt=r.convert(Z.format,Z.colorSpace),ut=r.convert(Z.type),dt=T(Z.internalFormat,lt,ut,Z.normalized,Z.colorSpace),kt=n.get(w),G=n.get(Z);if(G.__renderTarget=w,!kt.__hasExternalTextures){const vt=Math.max(1,w.width>>Nt),et=Math.max(1,w.height>>Nt);_t===i.TEXTURE_3D||_t===i.TEXTURE_2D_ARRAY?e.texImage3D(_t,Nt,dt,vt,et,w.depth,0,lt,ut,null):e.texImage2D(_t,Nt,dt,vt,et,0,lt,ut,null)}e.bindFramebuffer(i.FRAMEBUFFER,N),st(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Tt,_t,G.__webglTexture,0,At(w)):(_t===i.TEXTURE_2D||_t>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&_t<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Tt,_t,G.__webglTexture,Nt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Xt(N,w,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,N),w.depthBuffer){const Tt=w.depthTexture,_t=Tt&&Tt.isDepthTexture?Tt.type:null,Nt=x(w.stencilBuffer,_t),lt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;st(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,At(w),Nt,w.width,w.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,At(w),Nt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Nt,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,N)}else{const Tt=w.textures;for(let _t=0;_t<Tt.length;_t++){const Nt=Tt[_t],lt=r.convert(Nt.format,Nt.colorSpace),ut=r.convert(Nt.type),dt=T(Nt.internalFormat,lt,ut,Nt.normalized,Nt.colorSpace);st(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,At(w),dt,w.width,w.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,At(w),dt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,dt,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ot(N,w,Z){const Tt=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,N),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const _t=n.get(w.depthTexture);_t.__renderTarget=w;const Nt=Tt?w.depthTexture.image[0]:w.depthTexture.image;(!_t.__webglTexture||Nt.width!==w.width||Nt.height!==w.height)&&(Nt.width=w.width,Nt.height=w.height,w.depthTexture.needsUpdate=!0),Tt?St(w.depthTexture,0):Et(w.depthTexture,0);const lt=_t.__webglTexture,ut=At(w),dt=Tt?i.TEXTURE_CUBE_MAP_POSITIVE_X+Z:i.TEXTURE_2D,kt=w.depthTexture.format===ji?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===is)st(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,kt,dt,lt,0,ut):i.framebufferTexture2D(i.FRAMEBUFFER,kt,dt,lt,0);else if(w.depthTexture.format===ji)st(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,kt,dt,lt,0,ut):i.framebufferTexture2D(i.FRAMEBUFFER,kt,dt,lt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function V(N){const w=n.get(N),Z=N.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==N.depthTexture){const Tt=N.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),Tt){const _t=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,Tt.removeEventListener("dispose",_t)};Tt.addEventListener("dispose",_t),w.__depthDisposeCallback=_t}w.__boundDepthTexture=Tt}if(N.depthTexture&&!w.__autoAllocateDepthBuffer)if(Z)for(let Tt=0;Tt<6;Tt++)Ot(w.__webglFramebuffer[Tt],N,Tt);else N.texture.mipmaps.length>0?Ot(w.__webglFramebuffer[0],N,0):Ot(w.__webglFramebuffer,N,0);else if(Z){w.__webglDepthbuffer=[];for(let Tt=0;Tt<6;Tt++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[Tt]),w.__webglDepthbuffer[Tt]===void 0)w.__webglDepthbuffer[Tt]=i.createRenderbuffer(),Xt(w.__webglDepthbuffer[Tt],N,!1);else{const _t=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Nt=w.__webglDepthbuffer[Tt];i.bindRenderbuffer(i.RENDERBUFFER,Nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,_t,i.RENDERBUFFER,Nt)}}else if(N.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),Xt(w.__webglDepthbuffer,N,!1);else{const _t=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Nt=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,_t,i.RENDERBUFFER,Nt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function H(N,w,Z){const Tt=n.get(N);w!==void 0&&Ct(Tt.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&V(N)}function W(N){const w=N.texture,Z=n.get(N),Tt=n.get(w);N.addEventListener("dispose",P),F(N);const _t=N.textures,Nt=N.isWebGLCubeRenderTarget===!0,lt=_t.length>1;if(lt||(Tt.__webglTexture===void 0&&(Tt.__webglTexture=i.createTexture()),Tt.__version=w.version,o.memory.textures++),Nt){Z.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(w.mipmaps.length>0){Z.__webglFramebuffer[ut]=[];for(let dt=0;dt<w.mipmaps.length;dt++)Z.__webglFramebuffer[ut][dt]=i.createFramebuffer()}else Z.__webglFramebuffer[ut]=i.createFramebuffer()}else{if(w.mipmaps.length>0){Z.__webglFramebuffer=[];for(let ut=0;ut<w.mipmaps.length;ut++)Z.__webglFramebuffer[ut]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(lt)for(let ut=0,dt=_t.length;ut<dt;ut++){const kt=n.get(_t[ut]);kt.__webglTexture===void 0&&(kt.__webglTexture=i.createTexture(),o.memory.textures++)}if(N.samples>0&&st(N)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let ut=0;ut<_t.length;ut++){const dt=_t[ut];Z.__webglColorRenderbuffer[ut]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[ut]);const kt=r.convert(dt.format,dt.colorSpace),G=r.convert(dt.type),vt=T(dt.internalFormat,kt,G,dt.normalized,dt.colorSpace,N.isXRRenderTarget===!0),et=At(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,et,vt,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,Z.__webglColorRenderbuffer[ut])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),Xt(Z.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Nt){e.bindTexture(i.TEXTURE_CUBE_MAP,Tt.__webglTexture),ae(i.TEXTURE_CUBE_MAP,w);for(let ut=0;ut<6;ut++)if(w.mipmaps.length>0)for(let dt=0;dt<w.mipmaps.length;dt++)Ct(Z.__webglFramebuffer[ut][dt],N,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,dt);else Ct(Z.__webglFramebuffer[ut],N,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);y(w)?M(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(lt){for(let ut=0,dt=_t.length;ut<dt;ut++){const kt=_t[ut],G=n.get(kt);let vt=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(vt=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(vt,G.__webglTexture),ae(vt,kt),Ct(Z.__webglFramebuffer,N,kt,i.COLOR_ATTACHMENT0+ut,vt,0),y(kt)&&M(vt)}e.unbindTexture()}else{let ut=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(ut=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ut,Tt.__webglTexture),ae(ut,w),w.mipmaps.length>0)for(let dt=0;dt<w.mipmaps.length;dt++)Ct(Z.__webglFramebuffer[dt],N,w,i.COLOR_ATTACHMENT0,ut,dt);else Ct(Z.__webglFramebuffer,N,w,i.COLOR_ATTACHMENT0,ut,0);y(w)?M(ut):w.mipmaps.length>0&&i.texParameteri(ut,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}N.depthBuffer&&V(N)}function I(N){const w=N.textures;for(let Z=0,Tt=w.length;Z<Tt;Z++){const _t=w[Z];if(y(_t)&&_t.mipmapsAutoUpdate===!0){const Nt=E(N),lt=n.get(_t).__webglTexture;e.bindTexture(Nt,lt),M(Nt),e.unbindTexture()}}}const ct=[];function at(N){if(N.samples>0){if(st(N)===!1){const w=N.textures,Z=N.width,Tt=N.height;let _t=i.COLOR_BUFFER_BIT;const Nt=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=n.get(N),ut=w.length>1;if(ut)for(let kt=0;kt<w.length;kt++)e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+kt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+kt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,lt.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,lt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,lt.__webglFramebuffer);for(let kt=0;kt<w.length;kt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(_t|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(_t|=i.STENCIL_BUFFER_BIT)),ut){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,lt.__webglColorRenderbuffer[kt]);const G=n.get(w[kt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,G,0)}i.blitFramebuffer(0,0,Z,Tt,0,0,Z,Tt,_t,i.NEAREST),l===!0&&(ct.length=0,ct.push(i.COLOR_ATTACHMENT0+kt),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&ct.push(Nt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ct))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ut)for(let kt=0;kt<w.length;kt++){e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+kt,i.RENDERBUFFER,lt.__webglColorRenderbuffer[kt]);const G=n.get(w[kt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+kt,i.TEXTURE_2D,G,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,lt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){const w=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function At(N){return Math.min(s.maxSamples,N.samples)}function st(N){const w=n.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function zt(N){const w=o.render.frame;u.get(N)!==w&&(u.set(N,w),N.update())}function Gt(N,w){const Z=N.colorSpace,Tt=N.format,_t=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||Z!==sa&&Z!==Ji&&(Ae.getTransfer(Z)===He?(Tt!==yi||_t!==Yn)&&de("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ue("WebGLTextures: Unsupported texture color space:",Z)),w}function Vt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=Mt,this.resetTextureUnits=X,this.getTextureUnits=$,this.setTextureUnits=ot,this.setTexture2D=Et,this.setTexture2DArray=Lt,this.setTexture3D=ht,this.setTextureCube=St,this.rebindTextures=H,this.setupRenderTarget=W,this.updateRenderTargetMipmap=I,this.updateMultisampleRenderTarget=at,this.setupDepthRenderbuffer=V,this.setupFrameBufferTexture=Ct,this.useMultisampledRTT=st,this.dispose=L}function W_(i,t){function e(n,s=Ji){let r;const o=Ae.getTransfer(s);if(n===Yn)return i.UNSIGNED_BYTE;if(n===vc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Mc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Hf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Vf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===kf)return i.BYTE;if(n===Gf)return i.SHORT;if(n===zr)return i.UNSIGNED_SHORT;if(n===_c)return i.INT;if(n===Ei)return i.UNSIGNED_INT;if(n===di)return i.FLOAT;if(n===Hn)return i.HALF_FLOAT;if(n===Wf)return i.ALPHA;if(n===Xf)return i.RGB;if(n===yi)return i.RGBA;if(n===is)return i.DEPTH_COMPONENT;if(n===ji)return i.DEPTH_STENCIL;if(n===Sc)return i.RED;if(n===yc)return i.RED_INTEGER;if(n===ws)return i.RG;if(n===bc)return i.RG_INTEGER;if(n===wc)return i.RGBA_INTEGER;if(n===Xo||n===qo||n===Yo||n===Ko)if(o===He)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Xo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Xo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===qo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Yo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ko)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===wl||n===El||n===Tl||n===Al)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===wl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===El)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Tl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Al)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Rl||n===Cl||n===Pl||n===Ll||n===Il||n===na||n===Dl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Rl||n===Cl)return o===He?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Pl)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ll)return r.COMPRESSED_R11_EAC;if(n===Il)return r.COMPRESSED_SIGNED_R11_EAC;if(n===na)return r.COMPRESSED_RG11_EAC;if(n===Dl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Nl||n===Ul||n===Fl||n===Ol||n===Bl||n===zl||n===kl||n===Gl||n===Hl||n===Vl||n===Wl||n===Xl||n===ql||n===Yl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Nl)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ul)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Fl)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ol)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Bl)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===zl)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===kl)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Gl)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Hl)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Vl)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Wl)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Xl)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ql)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Yl)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Kl||n===$l||n===Zl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Kl)return o===He?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===$l)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Zl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Jl||n===Ql||n===ia||n===jl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Jl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ql)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ia)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===jl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===tr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const X_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,q_=`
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

}`;class Y_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new hh(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new bn({vertexShader:X_,fragmentShader:q_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new nt(new dn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class K_ extends As{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,d=null,p=null,g=null;const S=typeof XRWebGLBinding<"u",m=new Y_,h={},_=e.getContextAttributes();let y=null,M=null;const E=[],T=[],x=new It;let b=null,F=null;const C=new ti;C.viewport=new un;const U=new ti;U.viewport=new un;const P=[C,U],O=new s0;let D=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let Et=E[Q];return Et===void 0&&(Et=new za,E[Q]=Et),Et.getTargetRaySpace()},this.getControllerGrip=function(Q){let Et=E[Q];return Et===void 0&&(Et=new za,E[Q]=Et),Et.getGripSpace()},this.getHand=function(Q){let Et=E[Q];return Et===void 0&&(Et=new za,E[Q]=Et),Et.getHandSpace()};function R(Q){const Et=T.indexOf(Q.inputSource);if(Et===-1)return;const Lt=E[Et];Lt!==void 0&&(Lt.update(Q.inputSource,Q.frame,c||o),Lt.dispatchEvent({type:Q.type,data:Q.inputSource}))}function B(){s.removeEventListener("select",R),s.removeEventListener("selectstart",R),s.removeEventListener("selectend",R),s.removeEventListener("squeeze",R),s.removeEventListener("squeezestart",R),s.removeEventListener("squeezeend",R),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",Y);for(let Q=0;Q<E.length;Q++){const Et=T[Q];Et!==null&&(T[Q]=null,E[Q].disconnect(Et))}D=null,L=null,m.reset();for(const Q in h)delete h[Q];if(t.setRenderTarget(y),p=null,d=null,f=null,s=null,M=null,Mt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(x.width,x.height,!1),F!==null){const Q=F.camera;Q.fov=F.fov,Q.zoom=F.zoom,Q.updateProjectionMatrix(),F=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&de("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,n.isPresenting===!0&&de("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return f===null&&S&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",R),s.addEventListener("selectstart",R),s.addEventListener("selectend",R),s.addEventListener("squeeze",R),s.addEventListener("squeezestart",R),s.addEventListener("squeezeend",R),s.addEventListener("end",B),s.addEventListener("inputsourceschange",Y),_.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(x),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let Lt=null,ht=null,St=null;_.depth&&(St=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Lt=_.stencil?ji:is,ht=_.stencil?tr:Ei);const Ut={colorFormat:e.RGBA8,depthFormat:St,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(Ut),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new Vn(d.textureWidth,d.textureHeight,{format:yi,type:Yn,depthTexture:new er(d.textureWidth,d.textureHeight,ht,void 0,void 0,void 0,void 0,void 0,void 0,Lt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const Lt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,Lt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new Vn(p.framebufferWidth,p.framebufferHeight,{format:yi,type:Yn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Mt.setContext(s),Mt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Y(Q){for(let Et=0;Et<Q.removed.length;Et++){const Lt=Q.removed[Et],ht=T.indexOf(Lt);ht>=0&&(T[ht]=null,E[ht].disconnect(Lt))}for(let Et=0;Et<Q.added.length;Et++){const Lt=Q.added[Et];let ht=T.indexOf(Lt);if(ht===-1){for(let Ut=0;Ut<E.length;Ut++)if(Ut>=T.length){T.push(Lt),ht=Ut;break}else if(T[Ut]===null){T[Ut]=Lt,ht=Ut;break}if(ht===-1)break}const St=E[ht];St&&St.connect(Lt)}}function k(Q,Et){Et===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(Et.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let Et=Q.near,Lt=Q.far;m.texture!==null&&(m.depthNear>0&&(Et=m.depthNear),m.depthFar>0&&(Lt=m.depthFar)),O.near=U.near=C.near=Et,O.far=U.far=C.far=Lt,(D!==O.near||L!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),D=O.near,L=O.far),O.layers.mask=Q.layers.mask|6,C.layers.mask=O.layers.mask&-5,U.layers.mask=O.layers.mask&-3;const ht=Q.parent,St=O.cameras;k(O,ht);for(let Ut=0;Ut<St.length;Ut++)k(St[Ut],ht);O.projectionMatrix.copy(C.projectionMatrix),O.projectionMatrixInverse.copy(C.projectionMatrixInverse),F===null&&Q.isPerspectiveCamera&&(F={camera:Q,fov:Q.fov,zoom:Q.zoom}),X(Q,O,ht)};function X(Q,Et,Lt){Lt===null?Q.matrix.copy(Et.matrixWorld):(Q.matrix.copy(Lt.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(Et.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(Et.projectionMatrix),Q.projectionMatrixInverse.copy(Et.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=ec*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(Q){l=Q,d!==null&&(d.fixedFoveation=Q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function(Q){return h[Q]};let $=null;function ot(Q,Et){if(u=Et.getViewerPose(c||o),g=Et,u!==null){const Lt=u.views;p!==null&&(t.setRenderTargetFramebuffer(M,p.framebuffer),t.setRenderTarget(M));let ht=!1;Lt.length!==O.cameras.length&&(O.cameras.length=0,ht=!0);for(let qt=0;qt<Lt.length;qt++){const ae=Lt[qt];let gt=null;if(p!==null)gt=p.getViewport(ae);else{const rt=f.getViewSubImage(d,ae);gt=rt.viewport,qt===0&&(t.setRenderTargetTextures(M,rt.colorTexture,rt.depthStencilTexture),t.setRenderTarget(M))}let J=P[qt];J===void 0&&(J=new ti,J.layers.enable(qt),J.viewport=new un,P[qt]=J),J.matrix.fromArray(ae.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(ae.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(gt.x,gt.y,gt.width,gt.height),qt===0&&(O.matrix.copy(J.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),ht===!0&&O.cameras.push(J)}const St=s.enabledFeatures;if(St&&St.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){f=n.getBinding();const qt=f.getDepthInformation(Lt[0]);qt&&qt.isValid&&qt.texture&&m.init(qt,s.renderState)}if(St&&St.includes("camera-access")&&S){t.state.unbindTexture(),f=n.getBinding();for(let qt=0;qt<Lt.length;qt++){const ae=Lt[qt].camera;if(ae){let gt=h[ae];gt||(gt=new hh,h[ae]=gt);const J=f.getCameraImage(ae);gt.sourceTexture=J}}}}for(let Lt=0;Lt<E.length;Lt++){const ht=T[Lt],St=E[Lt];ht!==null&&St!==void 0&&St.update(ht,Et,c||o)}$&&$(Q,Et),Et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Et}),g=null}const Mt=new Th;Mt.setAnimationLoop(ot),this.setAnimationLoop=function(Q){$=Q},this.dispose=function(){}}}const $_=new De,Fh=new _e;Fh.set(-1,0,0,0,1,0,0,0,1);function Z_(i,t){function e(m,h){m.matrixAutoUpdate===!0&&m.updateMatrix(),h.value.copy(m.matrix)}function n(m,h){h.color.getRGB(m.fogColor.value,yh(i)),h.isFog?(m.fogNear.value=h.near,m.fogFar.value=h.far):h.isFogExp2&&(m.fogDensity.value=h.density)}function s(m,h,_,y,M){h.isNodeMaterial?h.uniformsNeedUpdate=!1:h.isMeshBasicMaterial?r(m,h):h.isMeshLambertMaterial?(r(m,h),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)):h.isMeshToonMaterial?(r(m,h),f(m,h)):h.isMeshPhongMaterial?(r(m,h),u(m,h),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)):h.isMeshStandardMaterial?(r(m,h),d(m,h),h.isMeshPhysicalMaterial&&p(m,h,M)):h.isMeshMatcapMaterial?(r(m,h),g(m,h)):h.isMeshDepthMaterial?r(m,h):h.isMeshDistanceMaterial?(r(m,h),S(m,h)):h.isMeshNormalMaterial?r(m,h):h.isLineBasicMaterial?(o(m,h),h.isLineDashedMaterial&&a(m,h)):h.isPointsMaterial?l(m,h,_,y):h.isSpriteMaterial?c(m,h):h.isShadowMaterial?(m.color.value.copy(h.color),m.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(m,h){m.opacity.value=h.opacity,h.color&&m.diffuse.value.copy(h.color),h.emissive&&m.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(m.map.value=h.map,e(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,e(h.alphaMap,m.alphaMapTransform)),h.bumpMap&&(m.bumpMap.value=h.bumpMap,e(h.bumpMap,m.bumpMapTransform),m.bumpScale.value=h.bumpScale,h.side===zn&&(m.bumpScale.value*=-1)),h.normalMap&&(m.normalMap.value=h.normalMap,e(h.normalMap,m.normalMapTransform),m.normalScale.value.copy(h.normalScale),h.side===zn&&m.normalScale.value.negate()),h.displacementMap&&(m.displacementMap.value=h.displacementMap,e(h.displacementMap,m.displacementMapTransform),m.displacementScale.value=h.displacementScale,m.displacementBias.value=h.displacementBias),h.emissiveMap&&(m.emissiveMap.value=h.emissiveMap,e(h.emissiveMap,m.emissiveMapTransform)),h.specularMap&&(m.specularMap.value=h.specularMap,e(h.specularMap,m.specularMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest);const _=t.get(h),y=_.envMap,M=_.envMapRotation;y&&(m.envMap.value=y,m.envMapRotation.value.setFromMatrix4($_.makeRotationFromEuler(M)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Fh),m.reflectivity.value=h.reflectivity,m.ior.value=h.ior,m.refractionRatio.value=h.refractionRatio),h.lightMap&&(m.lightMap.value=h.lightMap,m.lightMapIntensity.value=h.lightMapIntensity,e(h.lightMap,m.lightMapTransform)),h.aoMap&&(m.aoMap.value=h.aoMap,m.aoMapIntensity.value=h.aoMapIntensity,e(h.aoMap,m.aoMapTransform))}function o(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,h.map&&(m.map.value=h.map,e(h.map,m.mapTransform))}function a(m,h){m.dashSize.value=h.dashSize,m.totalSize.value=h.dashSize+h.gapSize,m.scale.value=h.scale}function l(m,h,_,y){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.size.value=h.size*_,m.scale.value=y*.5,h.map&&(m.map.value=h.map,e(h.map,m.uvTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,e(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function c(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.rotation.value=h.rotation,h.map&&(m.map.value=h.map,e(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,e(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function u(m,h){m.specular.value.copy(h.specular),m.shininess.value=Math.max(h.shininess,1e-4)}function f(m,h){h.gradientMap&&(m.gradientMap.value=h.gradientMap)}function d(m,h){m.metalness.value=h.metalness,h.metalnessMap&&(m.metalnessMap.value=h.metalnessMap,e(h.metalnessMap,m.metalnessMapTransform)),m.roughness.value=h.roughness,h.roughnessMap&&(m.roughnessMap.value=h.roughnessMap,e(h.roughnessMap,m.roughnessMapTransform)),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)}function p(m,h,_){m.ior.value=h.ior,h.diffuseRoughness>0&&(m.diffuseRoughness.value=h.diffuseRoughness,h.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=h.diffuseRoughnessMap,e(h.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),h.sheen>0&&(m.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),m.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(m.sheenColorMap.value=h.sheenColorMap,e(h.sheenColorMap,m.sheenColorMapTransform)),h.sheenRoughnessMap&&(m.sheenRoughnessMap.value=h.sheenRoughnessMap,e(h.sheenRoughnessMap,m.sheenRoughnessMapTransform))),h.clearcoat>0&&(m.clearcoat.value=h.clearcoat,m.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(m.clearcoatMap.value=h.clearcoatMap,e(h.clearcoatMap,m.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,e(h.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(m.clearcoatNormalMap.value=h.clearcoatNormalMap,e(h.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===zn&&m.clearcoatNormalScale.value.negate())),h.dispersion>0&&(m.dispersion.value=h.dispersion),h.retroreflectivity>0&&(m.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(m.iridescence.value=h.iridescence,m.iridescenceIOR.value=h.iridescenceIOR,m.iridescenceThicknessMinimum.value=h.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=h.iridescenceThicknessMaximum,h.iridescenceMap&&(m.iridescenceMap.value=h.iridescenceMap,e(h.iridescenceMap,m.iridescenceMapTransform)),h.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=h.iridescenceThicknessMap,e(h.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),h.transmission>0&&(m.transmission.value=h.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),h.transmissionMap&&(m.transmissionMap.value=h.transmissionMap,e(h.transmissionMap,m.transmissionMapTransform)),m.thickness.value=h.thickness,h.thicknessMap&&(m.thicknessMap.value=h.thicknessMap,e(h.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=h.attenuationDistance,m.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(m.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(m.anisotropyMap.value=h.anisotropyMap,e(h.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=h.specularIntensity,m.specularColor.value.copy(h.specularColor),h.specularColorMap&&(m.specularColorMap.value=h.specularColorMap,e(h.specularColorMap,m.specularColorMapTransform)),h.specularIntensityMap&&(m.specularIntensityMap.value=h.specularIntensityMap,e(h.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,h){h.matcap&&(m.matcap.value=h.matcap)}function S(m,h){const _=t.get(h).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function J_(i,t,e,n){let s={},r={};function o(_,y){const M=y.program;n.uniformBlockBinding(_,M,s[_.id])}function a(_,y){let M=s[_.id];M===void 0&&(g(_),M=l(_),s[_.id]=M,_.addEventListener("dispose",m));const E=y.program;n.updateUBOMapping(_,E);const T=t.render.frame;r[_.id]!==T&&(c(_),r[_.id]=T)}function l(_){const y=i.createBuffer(),M=_.__size,E=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,M,E),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function c(_){const y=s[_.id],M=_.uniforms,E=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let T=0,x=M.length;T<x;T++){const b=M[T];if(Array.isArray(b))for(let F=0,C=b.length;F<C;F++)u(b[F],T,F,E);else u(b,T,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(_,y,M,E){if(d(_,y,M,E)===!0){const T=_.__offset,x=_.value;if(Array.isArray(x)){let b=0;for(let F=0;F<x.length;F++){const C=x[F],U=S(C,!0);f(C,_.__data,b),b+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,_.__data)}}function f(_,y,M){typeof _=="number"||typeof _=="boolean"?y[M]=_:_.isMatrix3?(y[M]=_.elements[0],y[M+1]=_.elements[1],y[M+2]=_.elements[2],y[M+3]=0,y[M+4]=_.elements[3],y[M+5]=_.elements[4],y[M+6]=_.elements[5],y[M+7]=0,y[M+8]=_.elements[6],y[M+9]=_.elements[7],y[M+10]=_.elements[8],y[M+11]=0):ArrayBuffer.isView(_)?y.set(_.subarray(0,y.length-M),M):_.toArray(y,M)}function d(_,y,M,E){const T=_.value,x=y+"_"+M;if(Array.isArray(T)){E[x]===void 0&&(E[x]=[]);const b=E[x];let F=!1;for(let C=0;C<T.length;C++)p(T[C],b,C)===!0&&(F=!0);return F}return p(T,E,x)}function p(_,y,M){if(y[M]===void 0)return typeof _=="number"||typeof _=="boolean"?y[M]=_:ArrayBuffer.isView(_)?y[M]=_.slice():y[M]=_.clone(),!0;{const E=y[M];if(typeof _=="number"||typeof _=="boolean"){if(E!==_)return y[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(E.equals(_)===!1)return E.copy(_),!0}}return!1}function g(_){const y=_.uniforms;let M=0;const E=16;for(let x=0,b=y.length;x<b;x++){const F=Array.isArray(y[x])?y[x]:[y[x]];for(let C=0,U=F.length;C<U;C++){const P=F[C],O=Array.isArray(P.value)?P.value:[P.value],D=Array.isArray(y[x])||Array.isArray(P.value);let L=M;for(let B=0,Y=O.length;B<Y;B++){const k=O[B],X=S(k,D),$=M%E,ot=$%X.boundary,Mt=$+ot;M+=ot,Mt!==0&&E-Mt<X.storage&&(M+=E-Mt),B===0&&(L=M),M+=X.storage}const R=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new R((M-L)/Float32Array.BYTES_PER_ELEMENT),P.__offset=L}}const T=M%E;return T>0&&(M+=E-T),_.__size=M,_.__cache={},this}function S(_,y){const M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?de("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):de("WebGLRenderer: Unsupported uniform value type.",_),y===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(_){const y=_.target;y.removeEventListener("dispose",m),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function h(){for(const _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:h}}const Q_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let _i=null;function j_(){return _i===null&&(_i=new oh(Q_,16,16,ws,Hn),_i.name="DFG_LUT",_i.minFilter=fn,_i.magFilter=fn,_i.wrapS=Oi,_i.wrapT=Oi,_i.generateMipmaps=!1,_i.needsUpdate=!0),_i}class tv{constructor(t={}){const{canvas:e=Vd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:p=Yn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;const S=p,m=new Set([wc,bc,yc]),h=new Set([Yn,Ei,zr,tr,vc,Mc]),_=new Uint32Array(4),y=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]};let E=null,T=null;const x=[],b=[];let F=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=zi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const C=this;let U=!1,P=null,O=null,D=null,L=null;this._outputColorSpace=en;let R=0,B=0,Y=null,k=-1,X=null;const $=new un,ot=new un;let Mt=null;const Q=new $t(0);let Et=0,Lt=e.width,ht=e.height,St=1,Ut=null,re=null;const qt=new un(0,0,Lt,ht),ae=new un(0,0,Lt,ht);let gt=!1;const J=new Gr,rt=new Cc;let xt=!1,Pt=!1;const Ct=new De,Xt=new z,Ot=new un,V={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let H=!1;function W(){return Y===null?St:1}let I=n;function ct(A,q){return e.getContext(A,q)}let at,At,st,zt,Gt,Vt,N,w,Z,Tt,_t,Nt,lt,ut,dt,kt,G,vt,et,mt,yt,wt,Yt;try{const A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${fc}`),e.addEventListener("webglcontextlost",it,!1),e.addEventListener("webglcontextrestored",Rt,!1),e.addEventListener("webglcontextcreationerror",ft,!1),I===null){const q="webgl2";if(I=ct(q,A),I===null)throw ct(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}te()}catch(A){throw e.removeEventListener("webglcontextlost",it,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),Ue("WebGLRenderer: "+A.message),A}function te(){at=new ix(I),at.init(),yt=new W_(I,at),At=new qg(I,at,t,yt),st=new H_(I,at),At.reversedDepthBuffer&&d&&st.buffers.depth.setReversed(!0),O=I.createFramebuffer(),D=I.createFramebuffer(),L=I.createFramebuffer(),zt=new ox(I),Gt=new R_,Vt=new V_(I,at,st,Gt,At,yt,zt),N=new nx(C),w=new l0(I),wt=new Wg(I,w),Z=new sx(I,w,zt,wt),Tt=new lx(I,Z,w,wt,zt),vt=new ax(I,At,Vt),dt=new Yg(Gt),_t=new A_(C,N,at,At,wt,dt),Nt=new Z_(C,Gt),lt=new P_,ut=new F_(at),G=new Vg(C,N,st,Tt,g,l),kt=new G_(C,Tt,At),Yt=new J_(I,zt,At,st),et=new Xg(I,at,zt),mt=new rx(I,at,zt),zt.programs=_t.programs,C.capabilities=At,C.extensions=at,C.properties=Gt,C.renderLists=lt,C.shadowMap=kt,C.state=st,C.info=zt}S!==Yn&&(F=new ux(S,e.width,e.height,a,s,r));const pt=new K_(C,I);this.xr=pt,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const A=at.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=at.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return St},this.setPixelRatio=function(A){A!==void 0&&(St=A,this.setSize(Lt,ht,!1))},this.getSize=function(A){return A.set(Lt,ht)},this.setSize=function(A,q,K=!0){if(pt.isPresenting){de("WebGLRenderer: Can't change size while VR device is presenting.");return}Lt=A,ht=q,e.width=Math.floor(A*St),e.height=Math.floor(q*St),K===!0&&(e.style.width=A+"px",e.style.height=q+"px"),F!==null&&F.setSize(e.width,e.height),this.setViewport(0,0,A,q)},this.getDrawingBufferSize=function(A){return A.set(Lt*St,ht*St).floor()},this.setDrawingBufferSize=function(A,q,K){Lt=A,ht=q,St=K,e.width=Math.floor(A*K),e.height=Math.floor(q*K),this.setViewport(0,0,A,q)},this.setEffects=function(A){if(S===Yn){Ue("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let q=0;q<A.length;q++)if(A[q].isOutputPass===!0){de("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy($)},this.getViewport=function(A){return A.copy(qt)},this.setViewport=function(A,q,K,j){A.isVector4?qt.set(A.x,A.y,A.z,A.w):qt.set(A,q,K,j),st.viewport($.copy(qt).multiplyScalar(W()).round())},this.getScissor=function(A){return A.copy(ae)},this.setScissor=function(A,q,K,j){A.isVector4?ae.set(A.x,A.y,A.z,A.w):ae.set(A,q,K,j),st.scissor(ot.copy(ae).multiplyScalar(W()).round())},this.getScissorTest=function(){return gt},this.setScissorTest=function(A){st.setScissorTest(gt=A)},this.setOpaqueSort=function(A){Ut=A},this.setTransparentSort=function(A){re=A},this.getClearColor=function(A){return A.copy(G.getClearColor())},this.setClearColor=function(){G.setClearColor(...arguments)},this.getClearAlpha=function(){return G.getClearAlpha()},this.setClearAlpha=function(){G.setClearAlpha(...arguments)},this.clear=function(A=!0,q=!0,K=!0){let j=0;if(A){let tt=!1;if(Y!==null){const Dt=Y.texture.format;tt=m.has(Dt)}if(tt){const Dt=Y.texture.type,Jt=h.has(Dt),Ft=G.getClearColor(),Ht=G.getClearAlpha(),ee=Ft.r,pe=Ft.g,we=Ft.b;Jt?(_[0]=ee,_[1]=pe,_[2]=we,_[3]=Ht,I.clearBufferuiv(I.COLOR,0,_)):(y[0]=ee,y[1]=pe,y[2]=we,y[3]=Ht,I.clearBufferiv(I.COLOR,0,y))}else j|=I.COLOR_BUFFER_BIT}q&&(j|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(j|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&I.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),P=A},this.dispose=function(){e.removeEventListener("webglcontextlost",it,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),G.dispose(),lt.dispose(),ut.dispose(),Vt.dispose(),Gt.dispose(),N.dispose(),Tt.dispose(),Z.dispose(),wt.dispose(),Yt.dispose(),_t.dispose(),pt.dispose(),pt.removeEventListener("sessionstart",wn),pt.removeEventListener("sessionend",je),Fe.stop()};function it(A){A.preventDefault(),aa("WebGLRenderer: Context Lost."),U=!0}function Rt(){aa("WebGLRenderer: Context Restored."),U=!1;const A=zt.autoReset,q=kt.enabled,K=kt.autoUpdate,j=kt.needsUpdate,tt=kt.type;te(),zt.autoReset=A,kt.enabled=q,kt.autoUpdate=K,kt.needsUpdate=j,kt.type=tt}function ft(A){Ue("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function jt(A){const q=A.target;q.removeEventListener("dispose",jt),fe(q)}function fe(A){ye(A),Gt.remove(A)}function ye(A){const q=Gt.get(A).programs;q!==void 0&&(q.forEach(function(K){_t.releaseProgram(K)}),A.isShaderMaterial&&_t.releaseShaderCache(A))}this.renderBufferDirect=function(A,q,K,j,tt,Dt){q===null&&(q=V);const Jt=tt.isMesh&&tt.matrixWorld.determinantAffine()<0,Ft=oe(A,q,K,j,tt);st.setMaterial(j,Jt);let Ht=K.index,ee=1;if(j.wireframe===!0){if(Ht=Z.getWireframeAttribute(K),Ht===void 0)return;ee=2}const pe=K.drawRange,we=K.attributes.position;let ne=pe.start*ee,Ee=(pe.start+pe.count)*ee;Dt!==null&&(ne=Math.max(ne,Dt.start*ee),Ee=Math.min(Ee,(Dt.start+Dt.count)*ee)),Ht!==null?(ne=Math.max(ne,0),Ee=Math.min(Ee,Ht.count)):we!=null&&(ne=Math.max(ne,0),Ee=Math.min(Ee,we.count));const an=Ee-ne;if(an<0||an===1/0)return;wt.setup(tt,j,Ft,K,Ht);let qe,We=et;if(Ht!==null&&(qe=w.get(Ht),We=mt,We.setIndex(qe)),tt.isMesh)j.wireframe===!0?(st.setLineWidth(j.wireframeLinewidth*W()),We.setMode(I.LINES)):We.setMode(I.TRIANGLES);else if(tt.isLine){let mn=j.linewidth;mn===void 0&&(mn=1),st.setLineWidth(mn*W()),tt.isLineSegments?We.setMode(I.LINES):tt.isLineLoop?We.setMode(I.LINE_LOOP):We.setMode(I.LINE_STRIP)}else tt.isPoints?We.setMode(I.POINTS):tt.isSprite&&We.setMode(I.TRIANGLES);if(tt.isBatchedMesh)if(at.get("WEBGL_multi_draw"))We.renderMultiDraw(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount);else{const mn=tt._multiDrawStarts,ie=tt._multiDrawCounts,Un=tt._multiDrawCount,ze=Ht?w.get(Ht).bytesPerElement:1,ls=Gt.get(j).currentProgram.getUniforms();for(let Cn=0;Cn<Un;Cn++)ls.setValue(I,"_gl_DrawID",Cn),We.render(mn[Cn]/ze,ie[Cn])}else if(tt.isInstancedMesh)We.renderInstances(ne,an,tt.count);else if(K.isInstancedBufferGeometry){const mn=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,ie=Math.min(K.instanceCount,mn);We.renderInstances(ne,an,ie)}else We.render(ne,an)};function Oe(A,q,K,j){P!==null&&A.isNodeMaterial&&P.setObject(j,A),xt===!0&&dt.setState(A,K,!1),A.transparent===!0&&A.side===Ye&&A.forceSinglePass===!1?(A.side=zn,A.needsUpdate=!0,En(A,q,j),A.side=bs,A.needsUpdate=!0,En(A,q,j),A.side=Ye):En(A,q,j)}this.compile=function(A,q,K=null){K===null&&(K=A),P!==null&&P.renderStart(A,q,K),T=ut.get(K),T.init(q),b.push(T),K.traverseVisible(function(tt){tt.isLight&&tt.layers.test(q.layers)&&(T.pushLight(tt),tt.castShadow&&T.pushShadow(tt))}),A!==K&&A.traverseVisible(function(tt){tt.isLight&&tt.layers.test(q.layers)&&(T.pushLight(tt),tt.castShadow&&T.pushShadow(tt))}),T.setupLights(),P!==null&&P.updateLights(T.state.lightsArray),Pt=this.localClippingEnabled,xt=dt.init(this.clippingPlanes,Pt),xt===!0&&dt.setGlobalState(this.clippingPlanes,q),P!==null&&kt.render(T.state.shadowsArray,K,q);const j=new Set;return A.traverse(function(tt){if(!(tt.isMesh||tt.isPoints||tt.isLine||tt.isSprite))return;const Dt=tt.material;if(Dt)if(Array.isArray(Dt))for(let Jt=0;Jt<Dt.length;Jt++){const Ft=Dt[Jt];Oe(Ft,K,q,tt),j.add(Ft)}else Oe(Dt,K,q,tt),j.add(Dt)}),T=b.pop(),P!==null&&P.renderEnd(),j},this.compileAsync=function(A,q,K=null){const j=this.compile(A,q,K);return new Promise(tt=>{function Dt(){if(j.forEach(function(Jt){const Ht=Gt.get(Jt).currentProgram;(Ht===void 0||Ht.isReady())&&j.delete(Jt)}),j.size===0){tt(A);return}setTimeout(Dt,10)}at.get("KHR_parallel_shader_compile")!==null?Dt():setTimeout(Dt,10)})};let ke=null;function sn(A){ke&&ke(A)}function wn(){Fe.stop()}function je(){Fe.start()}const Fe=new Th;Fe.setAnimationLoop(sn),typeof self<"u"&&Fe.setContext(self),this.setAnimationLoop=function(A){ke=A,pt.setAnimationLoop(A),A===null?Fe.stop():Fe.start()},pt.addEventListener("sessionstart",wn),pt.addEventListener("sessionend",je),this.render=function(A,q){if(q!==void 0&&q.isCamera!==!0){Ue("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;P!==null&&P.renderStart(A,q);const K=pt.enabled===!0&&pt.isPresenting===!0,j=F!==null&&(Y===null||K)&&F.begin(C,Y);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(pt.cameraAutoUpdate===!0&&pt.updateCamera(q),q=pt.getCamera()),A.isScene===!0&&A.onBeforeRender(C,A,q,Y),T=ut.get(A,b.length),T.init(q),T.state.textureUnits=Vt.getTextureUnits(),b.push(T),Ct.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),q.isArrayCamera?rt.setFromArrayCamera(q):J.setFromProjectionMatrix(Ct,pi,q.reversedDepth),Pt=this.localClippingEnabled,xt=dt.init(this.clippingPlanes,Pt),E=lt.get(A,x.length),E.init(),x.push(E),this.info.render.frame++,pt.enabled===!0&&pt.isPresenting===!0){const Jt=C.xr.getDepthSensingMesh();Jt!==null&&Be(Jt,q,-1/0,C.sortObjects)}Be(A,q,0,C.sortObjects),E.finish(),P!==null&&P.updateLights(T.state.lightsArray),C.sortObjects===!0&&E.sort(Ut,re),H=pt.enabled===!1||pt.isPresenting===!1||pt.hasDepthSensing()===!1,H&&G.addToRenderList(E,A),this.info.autoReset===!0&&this.info.reset(),xt===!0&&dt.beginShadows();const tt=T.state.shadowsArray;if(kt.render(tt,A,q),xt===!0&&dt.endShadows(),(j&&F.hasRenderPass())===!1){const Jt=E.opaque,Ft=E.transmissive;if(T.setupLights(),q.isArrayCamera){const Ht=q.cameras;if(Ft.length>0)for(let ee=0,pe=Ht.length;ee<pe;ee++){const we=Ht[ee];Me(Jt,Ft,A,we)}H&&G.render(A);for(let ee=0,pe=Ht.length;ee<pe;ee++){const we=Ht[ee];Re(E,A,we,we.viewport)}}else Ft.length>0&&Me(Jt,Ft,A,q),H&&G.render(A),Re(E,A,q)}Y!==null&&B===0&&(Vt.updateMultisampleRenderTarget(Y),Vt.updateRenderTargetMipmap(Y)),j&&F.end(C),A.isScene===!0&&A.onAfterRender(C,A,q),wt.resetDefaultState(),k=-1,X=null,b.pop(),b.length>0?(T=b[b.length-1],Vt.setTextureUnits(T.state.textureUnits),xt===!0&&dt.setGlobalState(C.clippingPlanes,T.state.camera)):T=null,x.pop(),x.length>0?E=x[x.length-1]:E=null,P!==null&&P.renderEnd()};function Be(A,q,K,j){if(A.visible===!1)return;if(A.layers.test(q.layers)){if(A.isGroup)K=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(q);else if(A.isLight)T.pushLight(A),A.castShadow&&T.pushShadow(A);else if(A.isSprite){const Jt=q.isArrayCamera?rt:J;if(!A.frustumCulled||A.intersectsFrustum(Jt)){j&&Ot.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Ct);const Ft=Tt.update(A),Ht=A.material;Ht.visible&&E.push(A,Ft,Ht,K,Ot.z,null,q)}}else if(A.isMesh||A.isLine||A.isPoints){const Jt=q.isArrayCamera?rt:J;if(!A.frustumCulled||A.intersectsFrustum(Jt)){const Ft=Tt.update(A),Ht=A.material;if(j&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ot.copy(A.boundingSphere.center)):(Ft.boundingSphere===null&&Ft.computeBoundingSphere(),Ot.copy(Ft.boundingSphere.center)),Ot.applyMatrix4(A.matrixWorld).applyMatrix4(Ct)),Array.isArray(Ht)){const ee=Ft.groups;for(let pe=0,we=ee.length;pe<we;pe++){const ne=ee[pe],Ee=Ht[ne.materialIndex];Ee&&Ee.visible&&E.push(A,Ft,Ee,K,Ot.z,ne,q)}}else Ht.visible&&E.push(A,Ft,Ht,K,Ot.z,null,q)}}}const Dt=A.children;for(let Jt=0,Ft=Dt.length;Jt<Ft;Jt++)Be(Dt[Jt],q,K,j)}function Re(A,q,K,j){const{opaque:tt,transmissive:Dt,transparent:Jt}=A;T.setupLightsView(K),xt===!0&&dt.setGlobalState(C.clippingPlanes,K),j&&st.viewport($.copy(j)),tt.length>0&&Ve(tt,q,K),Dt.length>0&&Ve(Dt,q,K),Jt.length>0&&Ve(Jt,q,K),st.buffers.depth.setTest(!0),st.buffers.depth.setMask(!0),st.buffers.color.setMask(!0),st.setPolygonOffset(!1)}function Me(A,q,K,j){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[j.id]===void 0){const ne=at.has("EXT_color_buffer_half_float")||at.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[j.id]=new Vn(1,1,{generateMipmaps:!0,type:ne?Hn:Yn,minFilter:Qi,samples:Math.max(4,At.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ae.workingColorSpace})}const Dt=T.state.transmissionRenderTarget[j.id],Jt=j.viewport||$;Dt.setSize(Jt.z*C.transmissionResolutionScale,Jt.w*C.transmissionResolutionScale);const Ft=C.getRenderTarget(),Ht=C.getActiveCubeFace(),ee=C.getActiveMipmapLevel();C.setRenderTarget(Dt),C.getClearColor(Q),Et=C.getClearAlpha(),Et<1&&C.setClearColor(16777215,.5),C.clear(),H&&G.render(K);const pe=C.toneMapping;C.toneMapping=zi;const we=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),T.setupLightsView(j),xt===!0&&dt.setGlobalState(C.clippingPlanes,j),Ve(A,K,j),Vt.updateMultisampleRenderTarget(Dt),Vt.updateRenderTargetMipmap(Dt),at.has("WEBGL_multisampled_render_to_texture")===!1){let ne=!1;for(let Ee=0,an=q.length;Ee<an;Ee++){const qe=q[Ee],{object:We,geometry:mn,material:ie,group:Un}=qe;if(ie.side===Ye&&We.layers.test(j.layers)){const ze=ie.side;ie.side=zn,ie.needsUpdate=!0,pn(We,K,j,mn,ie,Un),ie.side=ze,ie.needsUpdate=!0,ne=!0}}ne===!0&&(Vt.updateMultisampleRenderTarget(Dt),Vt.updateRenderTargetMipmap(Dt))}C.setRenderTarget(Ft,Ht,ee),C.setClearColor(Q,Et),we!==void 0&&(j.viewport=we),C.toneMapping=pe}function Ve(A,q,K){const j=q.isScene===!0?q.overrideMaterial:null;for(let tt=0,Dt=A.length;tt<Dt;tt++){const Jt=A[tt],{object:Ft,geometry:Ht,group:ee}=Jt;let pe=Jt.material;pe.allowOverride===!0&&j!==null&&(pe=j),Ft.layers.test(K.layers)&&pn(Ft,q,K,Ht,pe,ee)}}function pn(A,q,K,j,tt,Dt){P!==null&&tt.isNodeMaterial&&P.setObject(A,tt),A.onBeforeRender(C,q,K,j,tt,Dt),A.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),tt.onBeforeRender(C,q,K,j,A,Dt),tt.transparent===!0&&tt.side===Ye&&tt.forceSinglePass===!1?(tt.side=zn,tt.needsUpdate=!0,C.renderBufferDirect(K,q,j,tt,A,Dt),tt.side=bs,tt.needsUpdate=!0,C.renderBufferDirect(K,q,j,tt,A,Dt),tt.side=Ye):C.renderBufferDirect(K,q,j,tt,A,Dt),A.onAfterRender(C,q,K,j,tt,Dt)}function Nn(A){let q=0;for(const K of A)K.texture!==null&&q++;return q}function En(A,q,K){q.isScene!==!0&&(q=V);const j=Gt.get(A),tt=T.state.lights,Dt=T.state.shadowsArray,Jt=tt.state.version,Ft=_t.getParameters(A,tt.state,Dt,q,K,T.state.lightProbeGridArray),Ht=_t.getProgramCacheKey(Ft);let ee=j.programs;j.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?q.environment:null,j.fog=q.fog;const pe=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;j.envMap=N.get(A.envMap||j.environment,pe),j.envMapRotation=j.environment!==null&&A.envMap===null?q.environmentRotation:A.envMapRotation,ee===void 0&&(A.addEventListener("dispose",jt),ee=new Map,j.programs=ee,j.programVariants=new Map);let we=ee.get(Ht);if(we!==void 0){if(j.currentProgram===we&&j.lightsStateVersion===Jt)return Wt(A,Ft),we}else Ft.uniforms=_t.getUniforms(A),P!==null&&A.isNodeMaterial&&P.build(A,K,Ft),A.onBeforeCompile(Ft,C),we=_t.acquireProgram(Ft,Ht),ee.set(Ht,we),j.uniforms=Ft.uniforms;const ne=j.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(ne.clippingPlanes=dt.uniform),Wt(A,Ft),j.needsLights=xe(A),j.lightsStateVersion=Jt,j.needsLights&&(ne.ambientLightColor.value=tt.state.ambient,ne.lightProbe.value=tt.state.probe,ne.sunLights.value=tt.state.sun,ne.sunLightShadows.value=tt.state.sunShadow,ne.directionalLights.value=tt.state.directional,ne.directionalLightShadows.value=tt.state.directionalShadow,ne.spotLights.value=tt.state.spot,ne.spotLightShadows.value=tt.state.spotShadow,ne.rectAreaLights.value=tt.state.rectArea,ne.ltc_1.value=tt.state.rectAreaLTC1,ne.ltc_2.value=tt.state.rectAreaLTC2,ne.pointLights.value=tt.state.point,ne.pointLightShadows.value=tt.state.pointShadow,ne.hemisphereLights.value=tt.state.hemi,ne.sunShadowMatrix.value=tt.state.sunShadowMatrix,ne.sunShadowCascade.value=tt.state.sunShadowCascade,ne.directionalShadowMatrix.value=tt.state.directionalShadowMatrix,ne.spotLightMatrix.value=tt.state.spotLightMatrix,ne.spotLightMap.value=tt.state.spotLightMap,ne.pointShadowMatrix.value=tt.state.pointShadowMatrix),j.numLightProbeGrids=Nn(T.state.lightProbeGridArray),j.currentProgram=we,j.uniformsList=null,we}function Ke(A,q,K,j,tt){const Dt=Gt.get(A),Jt=Dt.currentProgram.id+","+j+","+tt;let Ft=Dt.programVariants.get(Jt);return Ft===void 0?(Ft=En(A,q,K),Dt.programVariants.set(Jt,Ft)):(Dt.currentProgram=Ft,Dt.uniformsList=null,Dt.outputColorSpace=j,Dt.toneMapping=tt),Ft}function Ge(A){if(A.uniformsList===null){const q=A.currentProgram.getUniforms();A.uniformsList=Jo.seqWithValue(q.seq,A.uniforms)}return A.uniformsList}function Wt(A,q){const K=Gt.get(A);K.outputColorSpace=q.outputColorSpace,K.batching=q.batching,K.batchingColor=q.batchingColor,K.instancing=q.instancing,K.instancingColor=q.instancingColor,K.instancingMorph=q.instancingMorph,K.skinning=q.skinning,K.morphTargets=q.morphTargets,K.morphNormals=q.morphNormals,K.morphColors=q.morphColors,K.morphTargetsCount=q.morphTargetsCount,K.numClippingPlanes=q.numClippingPlanes,K.numIntersection=q.numClipIntersection,K.vertexAlphas=q.vertexAlphas,K.vertexTangents=q.vertexTangents,K.toneMapping=q.toneMapping}function oe(A,q,K,j,tt){q.isScene!==!0&&(q=V),Vt.resetTextureUnits();const Dt=q.fog,Jt=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?q.environment:null,Ft=Y===null?C.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:Ae.workingColorSpace,Ht=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,ee=N.get(j.envMap||Jt,Ht),pe=j.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,we=!!K.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),ne=!!K.morphAttributes.position,Ee=!!K.morphAttributes.normal,an=!!K.morphAttributes.color;let qe=zi;j.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(qe=C.toneMapping);const We=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,mn=We!==void 0?We.length:0,ie=Gt.get(j),Un=T.state.lights;if(xt===!0&&(Pt===!0||A!==X)){const rn=A===X&&j.id===k;dt.setState(j,A,rn)}let ze=!1,ls=!1;j.version===ie.__version?ie.needsLights&&ie.lightsStateVersion!==Un.state.version||tt.isBatchedMesh&&ie.batching===!1||!tt.isBatchedMesh&&ie.batching===!0||tt.isBatchedMesh&&ie.batchingColor===!0&&tt._colorsTexture===null||tt.isBatchedMesh&&ie.batchingColor===!1&&tt._colorsTexture!==null||tt.isInstancedMesh&&ie.instancing===!1||!tt.isInstancedMesh&&ie.instancing===!0||tt.isSkinnedMesh&&ie.skinning===!1||!tt.isSkinnedMesh&&ie.skinning===!0||tt.isInstancedMesh&&ie.instancingColor===!0&&tt.instanceColor===null||tt.isInstancedMesh&&ie.instancingColor===!1&&tt.instanceColor!==null||tt.isInstancedMesh&&ie.instancingMorph===!0&&tt.morphTexture===null||tt.isInstancedMesh&&ie.instancingMorph===!1&&tt.morphTexture!==null||ie.envMap!==ee||j.fog===!0&&ie.fog!==Dt||ie.numClippingPlanes!==void 0&&(ie.numClippingPlanes!==dt.numPlanes||ie.numIntersection!==dt.numIntersection)||ie.vertexAlphas!==pe||ie.vertexTangents!==we||ie.morphTargets!==ne||ie.morphNormals!==Ee||ie.morphColors!==an||ie.morphTargetsCount!==mn||ie.numLightProbeGrids!==Nn(T.state.lightProbeGridArray)?ze=!0:(ie.outputColorSpace!==Ft||ie.toneMapping!==qe)&&(ls=!0):(ze=!0,ie.__version=j.version);let Cn=ie.currentProgram;(ze===!0||ls===!0)&&(Cn=ls===!0?Ke(j,q,tt,Ft,qe):En(j,q,tt),P&&j.isNodeMaterial&&P.onUpdateProgram(j,Cn,ie));let io=!1,Hi=!1,cs=!1;const Ne=Cn.getUniforms(),Tn=ie.uniforms;if(st.useProgram(Cn.program)&&(io=!0,Hi=!0,cs=!0),j.id!==k&&(k=j.id,Hi=!0),io||X!==A){st.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Ne.setValue(I,"projectionMatrix",A.projectionMatrix),Ne.setValue(I,"viewMatrix",A.matrixWorldInverse);const vn=Ne.map.cameraPosition;vn!==void 0&&vn.setValue(I,Xt.setFromMatrixPosition(A.matrixWorld)),At.logarithmicDepthBuffer&&Ne.setValue(I,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Ne.setValue(I,"isOrthographic",A.isOrthographicCamera===!0),X!==A&&(X=A,Hi=!0,cs=!0)}if(ie.needsLights&&(Un.state.sunShadowMap.length>0&&Ne.setValue(I,"sunShadowMap",Un.state.sunShadowMap,Vt),Un.state.directionalShadowMap.length>0&&Ne.setValue(I,"directionalShadowMap",Un.state.directionalShadowMap,Vt),Un.state.spotShadowMap.length>0&&Ne.setValue(I,"spotShadowMap",Un.state.spotShadowMap,Vt),Un.state.pointShadowMap.length>0&&Ne.setValue(I,"pointShadowMap",Un.state.pointShadowMap,Vt)),tt.isSkinnedMesh){Ne.setOptional(I,tt,"bindMatrix"),Ne.setOptional(I,tt,"bindMatrixInverse");const rn=tt.skeleton;rn&&(rn.boneTexture===null&&rn.computeBoneTexture(),Ne.setValue(I,"boneTexture",rn.boneTexture,Vt))}tt.isBatchedMesh&&(Ne.setOptional(I,tt,"batchingTexture"),Ne.setValue(I,"batchingTexture",tt._matricesTexture,Vt),Ne.setOptional(I,tt,"batchingIdTexture"),Ne.setValue(I,"batchingIdTexture",tt._indirectTexture,Vt),Ne.setOptional(I,tt,"batchingColorTexture"),tt._colorsTexture!==null&&Ne.setValue(I,"batchingColorTexture",tt._colorsTexture,Vt));const oi=K.morphAttributes;if((oi.position!==void 0||oi.normal!==void 0||oi.color!==void 0)&&vt.update(tt,K,Cn),(Hi||ie.receiveShadow!==tt.receiveShadow)&&(ie.receiveShadow=tt.receiveShadow,Ne.setValue(I,"receiveShadow",tt.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&q.environment!==null&&(Tn.envMapIntensity.value=q.environmentIntensity),Tn.dfgLUT!==void 0&&(Tn.dfgLUT.value=j_()),Hi){if(Ne.setValue(I,"toneMappingExposure",C.toneMappingExposure),ie.needsLights&&ce(Tn,cs),Dt&&j.fog===!0&&Nt.refreshFogUniforms(Tn,Dt),Nt.refreshMaterialUniforms(Tn,j,St,ht,T.state.transmissionRenderTarget[A.id]),ie.needsLights&&ie.numLightProbeGrids>0){const rn=M;let vn=0;for(const Ai of T.state.lightProbeGridArray)Ai.texture!==null&&(rn.textures[vn]=Ai.texture,rn.min[vn]=Ai.boundingBox.min,rn.max[vn]=Ai.boundingBox.max,rn.resolution[vn]=Ai.resolution,vn++);for(const Ai in rn)rn[Ai].length=vn;Tn.probesSH.value=rn.textures,Tn.probesMin.value=rn.min,Tn.probesMax.value=rn.max,Tn.probesResolution.value=rn.resolution}Jo.upload(I,Ge(ie),Tn,Vt)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Jo.upload(I,Ge(ie),Tn,Vt),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Ne.setValue(I,"center",tt.center),Ne.setValue(I,"modelViewMatrix",tt.modelViewMatrix),Ne.setValue(I,"normalMatrix",tt.normalMatrix),Ne.setValue(I,"modelMatrix",tt.matrixWorld),j.uniformsGroups!==void 0){const rn=j.uniformsGroups;for(let vn=0,Ai=rn.length;vn<Ai;vn++){const Kc=rn[vn];Yt.update(Kc,Cn),Yt.bind(Kc,Cn)}}return Cn}function ce(A,q){A.ambientLightColor.needsUpdate=q,A.lightProbe.needsUpdate=q,A.sunLights.needsUpdate=q,A.sunLightShadows.needsUpdate=q,A.directionalLights.needsUpdate=q,A.directionalLightShadows.needsUpdate=q,A.pointLights.needsUpdate=q,A.pointLightShadows.needsUpdate=q,A.spotLights.needsUpdate=q,A.spotLightShadows.needsUpdate=q,A.rectAreaLights.needsUpdate=q,A.hemisphereLights.needsUpdate=q}function xe(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(A,q,K){const j=Gt.get(A);j.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),Gt.get(A.texture).__webglTexture=q,Gt.get(A.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:K,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,q){const K=Gt.get(A);K.__webglFramebuffer=q,K.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(A,q=0,K=0){Y=A,R=q,B=K;let j=null,tt=!1,Dt=!1;if(A){const Ft=Gt.get(A);if(Ft.__useDefaultFramebuffer!==void 0){st.bindFramebuffer(I.FRAMEBUFFER,Ft.__webglFramebuffer),$.copy(A.viewport),ot.copy(A.scissor),Mt=A.scissorTest,st.viewport($),st.scissor(ot),st.setScissorTest(Mt),k=-1;return}else if(Ft.__webglFramebuffer===void 0)Vt.setupRenderTarget(A);else if(Ft.__hasExternalTextures)Vt.rebindTextures(A,Gt.get(A.texture).__webglTexture,Gt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const pe=A.depthTexture;if(Ft.__boundDepthTexture!==pe){if(pe!==null&&Gt.has(pe)&&(A.width!==pe.image.width||A.height!==pe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Vt.setupDepthRenderbuffer(A)}}const Ht=A.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(Dt=!0);const ee=Gt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(ee[q])?j=ee[q][K]:j=ee[q],tt=!0):A.samples>0&&Vt.useMultisampledRTT(A)===!1?j=Gt.get(A).__webglMultisampledFramebuffer:Array.isArray(ee)?j=ee[K]:j=ee,$.copy(A.viewport),ot.copy(A.scissor),Mt=A.scissorTest}else $.copy(qt).multiplyScalar(St).floor(),ot.copy(ae).multiplyScalar(St).floor(),Mt=gt;if(K!==0&&(j=O),st.bindFramebuffer(I.FRAMEBUFFER,j)&&st.drawBuffers(A,j),st.viewport($),st.scissor(ot),st.setScissorTest(Mt),tt){const Ft=Gt.get(A.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+q,Ft.__webglTexture,K)}else if(Dt){const Ft=q;for(let Ht=0;Ht<A.textures.length;Ht++){const ee=Gt.get(A.textures[Ht]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Ht,ee.__webglTexture,K,Ft)}}else if(A!==null&&K!==0){const Ft=Gt.get(A.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ft.__webglTexture,K)}k=-1};function be(A){const q=Gt.get(A);return(q.__readFormat!==A.format||q.__readType!==A.type)&&(q.__readFormat=A.format,q.__readType=A.type,q.__formatReadable=At.textureFormatReadable(A.format),q.__typeReadable=At.textureTypeReadable(A.type)),q}this.readRenderTargetPixels=function(A,q,K,j,tt,Dt,Jt,Ft=0){if(!(A&&A.isWebGLRenderTarget)){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ht=Gt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Jt!==void 0&&(Ht=Ht[Jt],Array.isArray(Ht)&&(Ht=Ht[0])),Ht){st.bindFramebuffer(I.FRAMEBUFFER,Ht);try{const ee=A.textures[Ft],pe=ee.format,we=ee.type;A.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Ft);const ne=be(ee);if(ne.__formatReadable===!1){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ne.__typeReadable===!1){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=A.width-j&&K>=0&&K<=A.height-tt&&I.readPixels(q,K,j,tt,yt.convert(pe),yt.convert(we),Dt)}finally{const ee=Y!==null?Gt.get(Y).__webglFramebuffer:null;st.bindFramebuffer(I.FRAMEBUFFER,ee)}}},this.readRenderTargetPixelsAsync=async function(A,q,K,j,tt,Dt,Jt,Ft=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ht=Gt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Jt!==void 0&&(Ht=Ht[Jt],Array.isArray(Ht)&&(Ht=Ht[0])),Ht)if(q>=0&&q<=A.width-j&&K>=0&&K<=A.height-tt){st.bindFramebuffer(I.FRAMEBUFFER,Ht);const ee=A.textures[Ft],pe=ee.format,we=ee.type;A.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Ft);const ne=be(ee);if(ne.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ne.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ee=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Ee),I.bufferData(I.PIXEL_PACK_BUFFER,Dt.byteLength,I.STREAM_READ),I.readPixels(q,K,j,tt,yt.convert(pe),yt.convert(we),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null);const an=Y!==null?Gt.get(Y).__webglFramebuffer:null;st.bindFramebuffer(I.FRAMEBUFFER,an);const qe=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Wd(I,qe,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Ee),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,Dt),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(Ee),I.deleteSync(qe),Dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,q=null,K=0){const j=Math.pow(2,-K),tt=Math.floor(A.image.width*j),Dt=Math.floor(A.image.height*j),Jt=q!==null?q.x:0,Ft=q!==null?q.y:0;Vt.setTexture2D(A,0),I.copyTexSubImage2D(I.TEXTURE_2D,K,0,0,Jt,Ft,tt,Dt),st.unbindTexture()},this.copyTextureToTexture=function(A,q,K=null,j=null,tt=0,Dt=0){let Jt,Ft,Ht,ee,pe,we,ne,Ee,an;const qe=A.isCompressedTexture?A.mipmaps[Dt]:A.image;if(K!==null)Jt=K.max.x-K.min.x,Ft=K.max.y-K.min.y,Ht=K.isBox3?K.max.z-K.min.z:1,ee=K.min.x,pe=K.min.y,we=K.isBox3?K.min.z:0;else{const Ne=Math.pow(2,-tt);Jt=Math.floor(qe.width*Ne),Ft=Math.floor(qe.height*Ne),A.isDataArrayTexture?Ht=qe.depth:A.isData3DTexture?Ht=Math.floor(qe.depth*Ne):Ht=1,ee=0,pe=0,we=0}j!==null?(ne=j.x,Ee=j.y,an=j.z):(ne=0,Ee=0,an=0);const We=yt.convert(q.format),mn=yt.convert(q.type);let ie;q.isData3DTexture?(Vt.setTexture3D(q,0),ie=I.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(Vt.setTexture2DArray(q,0),ie=I.TEXTURE_2D_ARRAY):(Vt.setTexture2D(q,0),ie=I.TEXTURE_2D),st.activeTexture(I.TEXTURE0),st.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,q.flipY),st.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),st.pixelStorei(I.UNPACK_ALIGNMENT,q.unpackAlignment);const Un=st.getParameter(I.UNPACK_ROW_LENGTH),ze=st.getParameter(I.UNPACK_IMAGE_HEIGHT),ls=st.getParameter(I.UNPACK_SKIP_PIXELS),Cn=st.getParameter(I.UNPACK_SKIP_ROWS),io=st.getParameter(I.UNPACK_SKIP_IMAGES);st.pixelStorei(I.UNPACK_ROW_LENGTH,qe.width),st.pixelStorei(I.UNPACK_IMAGE_HEIGHT,qe.height),st.pixelStorei(I.UNPACK_SKIP_PIXELS,ee),st.pixelStorei(I.UNPACK_SKIP_ROWS,pe),st.pixelStorei(I.UNPACK_SKIP_IMAGES,we);const Hi=A.isDataArrayTexture||A.isData3DTexture,cs=q.isDataArrayTexture||q.isData3DTexture;if(A.isDepthTexture){const Ne=Gt.get(A),Tn=Gt.get(q),oi=Gt.get(Ne.__renderTarget),rn=Gt.get(Tn.__renderTarget);st.bindFramebuffer(I.READ_FRAMEBUFFER,oi.__webglFramebuffer),st.bindFramebuffer(I.DRAW_FRAMEBUFFER,rn.__webglFramebuffer);for(let vn=0;vn<Ht;vn++)Hi&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Gt.get(A).__webglTexture,tt,we+vn),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Gt.get(q).__webglTexture,Dt,an+vn)),I.blitFramebuffer(ee,pe,ee+Jt,pe+Ft,ne,Ee,ne+Jt,Ee+Ft,I.DEPTH_BUFFER_BIT,I.NEAREST);st.bindFramebuffer(I.READ_FRAMEBUFFER,null),st.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(tt!==0||A.isRenderTargetTexture||Gt.has(A)){const Ne=Gt.get(A),Tn=Gt.get(q);st.bindFramebuffer(I.READ_FRAMEBUFFER,D),st.bindFramebuffer(I.DRAW_FRAMEBUFFER,L);for(let oi=0;oi<Ht;oi++)Hi?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ne.__webglTexture,tt,we+oi):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ne.__webglTexture,tt),cs?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Tn.__webglTexture,Dt,an+oi):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Tn.__webglTexture,Dt),tt!==0?I.blitFramebuffer(ee,pe,ee+Jt,pe+Ft,ne,Ee,ne+Jt,Ee+Ft,I.COLOR_BUFFER_BIT,I.NEAREST):cs?I.copyTexSubImage3D(ie,Dt,ne,Ee,an+oi,ee,pe,Jt,Ft):I.copyTexSubImage2D(ie,Dt,ne,Ee,ee,pe,Jt,Ft);st.bindFramebuffer(I.READ_FRAMEBUFFER,null),st.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else cs?A.isDataTexture||A.isData3DTexture?I.texSubImage3D(ie,Dt,ne,Ee,an,Jt,Ft,Ht,We,mn,qe.data):q.isCompressedArrayTexture?I.compressedTexSubImage3D(ie,Dt,ne,Ee,an,Jt,Ft,Ht,We,qe.data):I.texSubImage3D(ie,Dt,ne,Ee,an,Jt,Ft,Ht,We,mn,qe):A.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,Dt,ne,Ee,Jt,Ft,We,mn,qe.data):A.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,Dt,ne,Ee,qe.width,qe.height,We,qe.data):I.texSubImage2D(I.TEXTURE_2D,Dt,ne,Ee,Jt,Ft,We,mn,qe);st.pixelStorei(I.UNPACK_ROW_LENGTH,Un),st.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ze),st.pixelStorei(I.UNPACK_SKIP_PIXELS,ls),st.pixelStorei(I.UNPACK_SKIP_ROWS,Cn),st.pixelStorei(I.UNPACK_SKIP_IMAGES,io),Dt===0&&q.generateMipmaps===!0&&q.mipmapsAutoUpdate===!0&&I.generateMipmap(ie),st.unbindTexture()},this.initRenderTarget=function(A){Gt.get(A).__webglFramebuffer===void 0&&Vt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Vt.setTextureCube(A,0):A.isData3DTexture?Vt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Vt.setTexture2DArray(A,0):Vt.setTexture2D(A,0),st.unbindTexture()},this.resetState=function(){R=0,B=0,Y=null,st.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=Ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ae._getUnpackColorSpace()}}const Qo={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class lr{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const ev=new Uc(-1,1,1,-1,0,1);class nv extends Pe{constructor(){super(),this.setAttribute("position",new ve([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ve([0,2,0,0,2,0],2))}}const iv=new nv;class Oc{constructor(t){this._mesh=new nt(iv,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,ev)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class Oh extends lr{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof bn?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Yr.clone(t.uniforms),this.material=new bn({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Oc(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class uf extends lr{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class sv extends lr{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class rv{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new It);this._width=n.width,this._height=n.height,e=new Vn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Hn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Oh(Qo),this.copyPass.material.blending=Ms,this.timer=new r0}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}uf!==void 0&&(o instanceof uf?n=!0:o instanceof sv&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new It);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class ov extends lr{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new $t}render(t,e,n){const s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}}const av={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new $t(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class sr extends lr{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new It(t.x,t.y):new It(256,256),this.clearColor=new $t(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Vn(r,o,{type:Hn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const f=new Vn(r,o,{type:Hn,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const d=new Vn(r,o,{type:Hn,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}const a=av;this.highPassUniforms=Yr.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new bn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new It(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Yr.clone(Qo.uniforms),this.blendMaterial=new bn({uniforms:this.copyUniforms,vertexShader:Qo.vertexShader,fragmentShader:Qo.fragmentShader,premultipliedAlpha:!0,blending:ea,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new $t,this._oldClearAlpha=1,this._basic=new as,this._fsQuad=new Oc(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new It(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=sr.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=sr.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){const e=[],n=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(n*n))/n);const s=[],r=[];for(let o=1;o<t;o+=2){const a=e[o],l=o+1<t?e[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new bn({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new It(.5,.5)},direction:{value:new It(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new bn({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}sr.BlurDirectionX=new It(1,0);sr.BlurDirectionY=new It(0,1);const Oo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class lv extends lr{constructor(){super(),this.isOutputPass=!0,this.uniforms=Yr.clone(Oo.uniforms),this.material=new bh({name:Oo.name,uniforms:this.uniforms,vertexShader:Oo.vertexShader,fragmentShader:Oo.fragmentShader}),this._fsQuad=new Oc(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Ae.getTransfer(this._outputColorSpace)===He&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===hc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===dc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===pc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===_a?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===gc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===xc?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===mc&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const ac=Math.PI*2,Zt=(i,t,e)=>Math.max(t,Math.min(e,i)),Kt=(i,t,e)=>i+(t-i)*e,ii=(i,t,e)=>{const n=Zt((e-i)/(t-i),0,1);return n*n*(3-2*n)},ue=(i,t,e,n)=>Kt(i,t,1-Math.exp(-e*n)),Kr=i=>(i=(i+Math.PI)%ac,i<0&&(i+=ac),i-Math.PI);function Cs(i){let t=i>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Bo(i,t){let e=Math.imul(i,374761393)+Math.imul(t,668265263);return e=(e^e>>>13)>>>0,e=Math.imul(e,1274126177)>>>0,((e^e>>>16)>>>0)/4294967295}function $r(i,t){const e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,o=s*s*(3-2*s),a=r*r*(3-2*r),l=Bo(e,n),c=Bo(e+1,n),u=Bo(e,n+1),f=Bo(e+1,n+1);return Kt(Kt(l,c,o),Kt(u,f,o),a)}function ns(i,t,e=4,n=.5,s=2){let r=.5,o=1,a=0,l=0;for(let c=0;c<e;c++)a+=r*$r(i*o,t*o),l+=r,r*=n,o*=s;return a/l}function vs(i,t,e=4){let n=.5,s=1,r=0,o=0;for(let a=0;a<e;a++){const l=1-Math.abs($r(i*s,t*s)*2-1);r+=n*l*l,o+=n,n*=.5,s*=2.05}return r/o}function Mi(i){return Math.round(i).toLocaleString("en-US")}const Dr=2280,Ce=2210,cv=-250,uv=250,fv=110,hv=-3380,dv=(()=>{if(typeof location>"u")return 1;const i=new URLSearchParams(location.search),t=i.get("course")||i.get("level");return String(t)==="2"?2:1})(),ln=dv,kn=ln===2?{id:2,slug:"avalanche-face",name:"AVALANCHE FACE",resultsTitle:"AVALANCHE FACE",kicker:"EXPERT DESCENT · NARROW · 45% FACE",tagline:"2.2 KILOMETRES. HALF-WIDTH PISTE. TIGHT TURNS. 45% WALL AT HALFWAY. NO KICKERS. FLAT RUNOUT.",startSub:"EXPERT DESCENT • 45% AVALANCHE FACE",footer:"EXPERT DESCENT · SINGLE RUN · 120 SECONDS",bestKey:"apex-descent-best-expert"}:{id:1,slug:"alpine-freeride",name:"ALPINE FREERIDE",resultsTitle:"APEX DESCENT",kicker:"SSX-INSPIRED ALPINE FREERIDE",tagline:"2.2 KILOMETRES OF PRISTINE POWDER. ONE LINE. NO MERCY.",startSub:"DROP IN  •  SSX-INSPIRED FREERIDE",footer:"ALPINE FREERIDE · SINGLE RUN · 120 SECONDS",bestKey:"apex-descent-best"},ya=Ce*.5,Bc=200,zc=ya+Bc,pv=.45,ma=800,mv=36,gv=1.25,Er=18,xv=1970,ff=70,_v=.035;function Je(i){return ln===2?44*Math.sin(i*.0052)+22*Math.sin(i*.0115+.8)+8*Math.sin(i*.023+2)+3.5*Math.sin(i*.041+.3):26*Math.sin(i*.0031)+13*Math.sin(i*.0077+.8)+4.5*Math.sin(i*.016+2)}function Ze(i){return ln===2?11+2.75*Math.sin(i*.0043+1.2)+1.25*Math.sin(i*.012+.4):22+5.5*Math.sin(i*.0043+1.2)+2.5*Math.sin(i*.012+.4)}function lc(i){return 300-.108*i-10*Math.sin(i*.0038)-4*Math.sin(i*.0105+.5)}function cc(i){return i<=0?0:i>=1?i-.5:i*i*i-.5*i*i*i*i}const vv=lc(ya)-lc(zc),Mv=pv*Bc-vv,Sv=Mv/(Bc-Er);function yv(i){const t=(i-ya)/Er,e=(i-(zc-Er))/Er;return Sv*Er*(cc(t)-cc(e))}function bv(i){const t=(i-xv)/ff;return t<=0?0:_v*ff*cc(t)}function wv(i){let t=lc(i);return ln===2&&(t-=yv(i),t+=bv(i)),t}function Ev(i,t,e){if(ln!==2)return 0;const n=(i-ma)/(mv*.5);if(n<-2.8||n>2.8)return 0;const s=1-ii(e*.72,e*1.08,Math.abs(t));return s<=0?0:gv*Math.exp(-n*n)*s}function ge(i,t){const e=-t,n=Je(e),s=Ze(e),r=i-n,o=Math.abs(r),a=.38*Math.sin(e*.041+Math.sin(r*.09)*1.1)+.14*Math.sin(e*.11)*Math.cos(r*.17),l=Math.pow(Zt(o/s,0,1.4),2.2)*2.1,c=a+l+Ev(e,r,s),u=ns(i*.019+7.3,t*.019-1.1,4),f=ns(i*.065-2,t*.065+4.4,3),d=Math.pow(Math.max(0,o-s*1.05),1.22)*.082,p=(ns(i*.007+2.1,t*.007+9.7,3)-.5)*24*ii(s*1.5,120,o),g=.8+(u-.5)*9+(f-.5)*2.4+d+p,S=ii(s*.8,s*1.55,o);return wv(e)+Kt(c,g,S)}const Bh=Math.round(ge(Je(0),0)-ge(Je(Ce),-Ce));function kc(i,t){const e=-t,n=Math.abs(i-Je(e));return 1-ii(Ze(e)*.8,Ze(e)*1.55,n)}function wi(i,t=0){const e=Je(i)+t;return{x:e,y:ge(e,-i),z:-i}}function zh(){const e=(g,S,m)=>{g=(g%m+m)%m,S=(S%m+m)%m;let h=Math.imul(g+17,374761393)+Math.imul(S+31,668265263);return h=Math.imul(h^h>>>13,1274126177),((h^h>>>16)>>>0)/4294967295},n=(g,S,m)=>{const h=Math.floor(g),_=Math.floor(S);let y=g-h,M=S-_;y=y*y*(3-2*y),M=M*M*(3-2*M);const E=e(h,_,m),T=e(h+1,_,m),x=e(h,_+1,m),b=e(h+1,_+1,m);return Kt(Kt(E,T,y),Kt(x,b,y),M)},s=(g,S,m,h)=>{let _=0,y=.5,M=0,E=m;for(let T=0;T<h;T++)_+=y*n(g*E,S*E,E),M+=y,y*=.5,E*=2;return _/M},r=new Float32Array(262144),o=document.createElement("canvas");o.width=o.height=512;const a=o.getContext("2d"),l=a.createImageData(512,512);for(let g=0;g<512;g++)for(let S=0;S<512;S++){const m=S/512,h=g/512,_=s(m,h,6,4),y=s(m,h,22,3),M=n(m*96,h*96,96),E=n(m*160+.5,h*160+.5,160),T=_*.4+y*.28+M*.2+E*.12;r[g*512+S]=T;const x=232+(T-.5)*36,b=(M-.5)*16,F=(g*512+S)*4;l.data[F]=Zt(x+5+b*.4,0,255),l.data[F+1]=Zt(x+2+b*.7,0,255),l.data[F+2]=Zt(x-1-b*.3,0,255),l.data[F+3]=255}a.putImageData(l,0,0);const c=new Zn(o);c.wrapS=c.wrapT=js,c.colorSpace=en,c.anisotropy=8;const u=document.createElement("canvas");u.width=u.height=512;const f=u.getContext("2d"),d=f.createImageData(512,512);for(let g=0;g<512;g++)for(let S=0;S<512;S++){const m=r[g*512+(S-1+512)%512],h=r[g*512+(S+1)%512],_=r[(g-1+512)%512*512+S],y=r[(g+1)%512*512+S],M=(m-h)*7.5,E=(_-y)*7.5,T=1,x=Math.hypot(M,E,T),b=(g*512+S)*4;d.data[b]=(M/x*.5+.5)*255,d.data[b+1]=(E/x*.5+.5)*255,d.data[b+2]=(T/x*.5+.5)*255,d.data[b+3]=255}f.putImageData(d,0,0);const p=new Zn(u);return p.wrapS=p.wrapT=js,p.anisotropy=8,{map:c,normalMap:p}}const Tv=ln===2?"44.0 * sin(t * 0.0052) + 22.0 * sin(t * 0.0115 + 0.8) + 8.0 * sin(t * 0.023 + 2.0) + 3.5 * sin(t * 0.041 + 0.3)":"26.0 * sin(t * 0.0031) + 13.0 * sin(t * 0.0077 + 0.8) + 4.5 * sin(t * 0.016 + 2.0)",Av=ln===2?"11.0 + 2.75 * sin(t * 0.0043 + 1.2) + 1.25 * sin(t * 0.012 + 0.4)":"22.0 + 5.5 * sin(t * 0.0043 + 1.2) + 2.5 * sin(t * 0.012 + 0.4)";function Rv(i={}){const{map:t,normalMap:e}=i.textures||zh(),n=new Bt({color:16777215,map:t,normalMap:e,normalScale:new It(.9,.9),roughness:.74,metalness:0,vertexColors:!0,envMapIntensity:.5});return n.userData.time={value:0},n.onBeforeCompile=s=>{s.uniforms.uTime=n.userData.time,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
         attribute float aPiste;
         attribute float aRock;
         varying float vPiste;
         varying float vRock;
         varying vec3 vSnowWorld;`).replace("#include <begin_vertex>",`#include <begin_vertex>
         vPiste = aPiste;
         vRock = aRock;
         vSnowWorld = (modelMatrix * vec4(position, 1.0)).xyz;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
         uniform float uTime;
         varying float vPiste;
         varying float vRock;
         varying vec3 vSnowWorld;`).replace("#include <color_fragment>",`#include <color_fragment>
         vec2 sp = vSnowWorld.xz;
         float st = -sp.y;
         float scx = pisteCenterG(st);
         float sw = pisteHalfWidthG(st);
         float slat = sp.x - scx;
         float sOff = abs(slat);
         float sDist = length(cameraPosition - vSnowWorld);
         float onPiste = 1.0 - smoothstep(sw * 0.86, sw * 1.16, sOff);
         float nLow = snFbm(sp * 0.043);
         float nMid = snFbm(sp * 0.17 + 31.0);
         // Fine grain is only visible within 190 m; skip its two noise taps at range.
         float nearFade = 1.0 - smoothstep(60.0, 190.0, sDist);
         float nFine = 0.0;
         if (nearFade > 0.0) {
           nFine = snNoise(sp * 1.9) * 0.55 + snNoise(sp * 4.6 + 9.0) * 0.45;
         }
         float grain = nFine - 0.5;

         // Groomer corduroy: fine parallel ridges running down the fall line,
         // broken into lanes and patchy tilled stretches.
         float cordPhase = slat * 21.0 + sin(st * 0.19) * 0.55 + sin(st * 0.53) * 0.16;
         float cord = sin(cordPhase);
         float lane = 0.5 + 0.5 * sin(slat * 0.21 + st * 0.011 + 1.3);
         float cordMod = clamp((0.35 + 0.65 * lane) * smoothstep(0.22, 0.58, nLow + 0.2 * nMid), 0.0, 1.0) * onPiste;

         // Base snow grain in albedo (stronger near the camera, fades at range).
         diffuseColor.rgb *= 1.0 + grain * 0.03 * nearFade;
         // Corduroy ridge highlight / blue valley shadow.
         float cordValley = max(0.0, -cord) * cordMod;
         float cordCrest = max(0.0, cord) * cordMod;
         diffuseColor.rgb *= mix(vec3(1.0), vec3(0.87, 0.91, 1.0), cordValley * 0.26);
         diffuseColor.rgb *= 1.0 + cordCrest * 0.035;

         // Wind-scoured streaks off-piste (long down-slope scours) + blue-lavender hollows.
         float streakN = snNoise(vec2(sp.x * 0.62, sp.y * 0.075) + 3.0);
         float streak = smoothstep(0.42, 0.82, streakN);
         float offP = 1.0 - vPiste;
         float hollow = smoothstep(0.38, 0.78, nLow + 0.22 * (nMid - 0.5));
         diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.74, 0.84, 1.02), offP * hollow * 0.62);
         diffuseColor.rgb *= 1.0 + (streak - 0.42) * 0.20 * offP;
         // Faint wind scour across the piste too so it never reads as a flat plane.
         float pisteScour = smoothstep(0.5, 0.85, snNoise(vec2(sp.x * 0.33, sp.y * 0.05) + 11.0));
         diffuseColor.rgb *= 1.0 + (pisteScour - 0.5) * 0.07 * vPiste;

         // Pre-baked carved ski / board tracks sweeping across the piste.
         float track = trackMask(sp, st, scx, sw, sDist);
         diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.46, 0.59, 0.86), track * 0.9);

         // Exposed tan/grey rock on steep walls, broken up with noise.
         // The rock mask is exactly zero where vRock == 0, so skip 7 noise
         // evaluations on the piste and snow-covered off-piste.
         float rockMask = 0.0;
         if (vRock > 0.0) {
           float rockN = snFbm(sp * 0.36 + 5.0);
           rockMask = clamp(vRock * (0.55 + 1.1 * rockN) + vRock * 0.35 - 0.12, 0.0, 1.0);
           rockMask = smoothstep(0.18, 0.55, rockMask);
           vec3 rockCol = mix(vec3(0.27, 0.24, 0.21), vec3(0.46, 0.40, 0.33), snNoise(sp * 1.1));
           rockCol *= 0.78 + 0.5 * snNoise(sp * 3.7 + 2.0);
           diffuseColor.rgb = mix(diffuseColor.rgb, rockCol, rockMask);
           float snowDust = smoothstep(0.55, 0.8, snNoise(sp * 2.3 + 7.0)) * rockMask;
           diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.80, 0.86, 0.95), snowDust * 0.5);
         }`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
         {
           float reliefFade = (1.0 - smoothstep(38.0, 115.0, sDist)) * (1.0 - rockMask * 0.85);
           if (reliefFade > 0.0) {
             vec3 nrmW = normalize((vec4(normal, 0.0) * viewMatrix).xyz);
             float e = 0.035;
             float hC = snowRelief(sp, vPiste, cordMod);
             float hX = snowRelief(sp + vec2(e, 0.0), vPiste, cordMod);
             float hZ = snowRelief(sp + vec2(0.0, e), vPiste, cordMod);
             vec3 bumpW = vec3(-(hX - hC) / e, 0.0, -(hZ - hC) / e) * 0.66 * reliefFade;
             nrmW = normalize(nrmW + bumpW);
             normal = normalize(mat3(viewMatrix) * nrmW);
           }
         }`).replace("#include <dithering_fragment>",`// View-dependent snow glints (sparse, crisp sparkles on the grain).
         float gFade = 1.0 - smoothstep(25.0, 75.0, sDist);
         if (gFade > 0.0) {
           vec3 gV = normalize(cameraPosition - vSnowWorld);
           float gCell = floor(vSnowWorld.x * 11.0) * 13.17 + floor(vSnowWorld.z * 11.0) * 7.91;
           float gRnd = fract(sin(gCell) * 43758.5453);
           float gTw = 0.5 + 0.5 * sin(uTime * 3.0 + gRnd * 40.0);
           float glint = step(0.982, gRnd) * gTw * gFade * pow(max(gV.y, 0.0), 2.0) * (1.0 - rockMask);
           gl_FragColor.rgb += vec3(1.0, 0.97, 0.90) * glint * 1.1;
         }
         #include <dithering_fragment>`),s.fragmentShader=s.fragmentShader.replace("void main() {",`float snHash(vec2 p) {
         p = fract(p * vec2(127.31, 311.7));
         p += dot(p, p + 34.53);
         return fract(p.x * p.y);
       }
       float snNoise(vec2 p) {
         vec2 i = floor(p), f = fract(p);
         f = f * f * (3.0 - 2.0 * f);
         float a = snHash(i), b = snHash(i + vec2(1.0, 0.0));
         float c = snHash(i + vec2(0.0, 1.0)), d = snHash(i + vec2(1.0, 1.0));
         return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
       }
       float snFbm(vec2 p) {
         float s = 0.0, a = 0.56;
         for (int i = 0; i < 3; i++) { s += a * snNoise(p); p = p * 2.07 + vec2(13.1, -7.3); a *= 0.5; }
         return s;
       }
       float pisteCenterG(float t) {
         return ${Tv};
       }
       float pisteHalfWidthG(float t) {
         return ${Av};
       }
       // Signed micro-relief in metres used for bump shading.
       float snowRelief(vec2 p, float pf, float cordMod) {
         float lat = p.x - pisteCenterG(-p.y);
         float cord = sin(lat * 16.5 + sin(p.y * 0.19) * 0.55 + sin(p.y * 0.53) * 0.16);
         float g1 = snNoise(p * vec2(2.4, 2.9)) - 0.5;
         float g2 = snNoise(p * vec2(7.5, 9.0) + 17.0) - 0.5;
         float g3 = snNoise(p * vec2(20.0, 24.0) - 5.0) - 0.5;
         float st = sin(p.x * 1.9 + snNoise(vec2(p.x * 0.7, p.y * 0.12)) * 5.0);
         float pisteRel = cord * 0.012 * cordMod + g1 * 0.011 + g2 * 0.0045 + g3 * 0.002;
         float offRel = st * 0.022 + g1 * 0.05 + g2 * 0.018 + g3 * 0.006;
         return mix(offRel, pisteRel, pf);
       }
       float trackMask(vec2 xz, float t, float cx, float w, float dist) {
         float fade = 1.0 - smoothstep(60.0, 145.0, dist);
         float latEdge = 1.0 - smoothstep(w * 0.80, w * 1.04, abs(xz.x - cx));
         if (fade * latEdge < 0.01) return 0.0;
         float m = 0.0;
         for (int i = 0; i < 7; i++) {
           float fi = float(i);
           float h1 = fract(sin(fi * 12.9898 + 4.1) * 43758.5453);
           float h2 = fract(sin(fi * 78.233 + 1.7) * 12543.123);
           float base = (fi - 3.0) * 5.4 + (h1 - 0.5) * 4.0;
           float amp = 4.5 + h2 * 6.5;
           float freq = 0.012 + h1 * 0.020;
           float ph = fi * 2.3 + h2 * 6.28;
           float xc = cx + base + amp * sin(t * freq + ph) + 1.2 * sin(t * 0.071 + fi * 1.9);
           float d = abs(xz.x - xc);
           float seg = smoothstep(0.12, 0.48, 0.5 + 0.5 * sin(t * 0.0105 + fi * 2.7 + h1 * 5.0));
           float wdt = (i >= 4) ? 0.07 : 0.14;
           float line = 1.0 - smoothstep(wdt * 0.55, wdt * 1.9, d);
           if (i >= 5) {
             float d2 = abs(xz.x - (xc + 0.36));
             line = max(line, 1.0 - smoothstep(wdt * 0.55, wdt * 1.9, d2));
           }
           m = max(m, line * seg);
         }
         return m * fade * latEdge;
       }
       void main() {`)},n.customProgramCacheKey=()=>`snow-material-v7-${ln}`,n}function Cv(i){const e=ln===2?540:460,n=191,s=e+1,r=n*s,o=new Float32Array(r*3),a=new Float32Array(r*3),l=new Float32Array(r*2),c=new Float32Array(r),u=new Float32Array(r),f=new Uint32Array(190*e*6),d=new $t("#fff8ec"),p=new $t("#eef4fd"),g=new $t("#b4cbec"),S=new $t;let m=0,h=0;for(let x=0;x<s;x++){const b=x/e,F=Kt(fv,hv,b);for(let C=0;C<n;C++,m++,h+=2){const U=C/190,P=Kt(cv,uv,U),O=ge(P,F);o[m*3]=P,o[m*3+1]=O,o[m*3+2]=F;const D=-F,L=kc(P,F),R=Math.abs(P-Je(D)),B=Ze(D),Y=ns(P*.05+11,F*.05+3,3),k=ns(P*.033-4.2,F*.033+6.8,3),X=ge(P+1.5,F)-O,$=ge(P,F-1.5)-O,ot=Math.hypot(X,$)/1.5;S.copy(p).lerp(d,Zt(.28+Y*.62,0,1));const Mt=Zt((.56-Y)*1.7,0,1),Q=Zt(Mt*.62+ot*.28+(1-L)*(.14+.18*k),0,.82);S.lerp(g,Q);const Et=.93+.11*ns(P*.11+3.3,F*.11-8.1,2);S.multiplyScalar(Et),a[m*3]=Zt(S.r,0,1),a[m*3+1]=Zt(S.g,0,1),a[m*3+2]=Zt(S.b,0,1);const Lt=ii(.33,.6,ot+(k-.5)*.26),ht=Zt((Lt-.12)*1.6,0,1)*(1-L)*ii(B*1.15,B*1.8,R);u[m]=ht,l[h]=P/9,l[h+1]=F/9,c[m]=L}}let _=0;for(let x=0;x<e;x++)for(let b=0;b<190;b++){const F=x*n+b,C=F+1,U=F+n,P=U+1;f[_++]=F,f[_++]=C,f[_++]=U,f[_++]=C,f[_++]=P,f[_++]=U}const y=new Pe;y.setAttribute("position",new me(o,3)),y.setAttribute("color",new me(a,3)),y.setAttribute("uv",new me(l,2)),y.setAttribute("aPiste",new me(c,1)),y.setAttribute("aRock",new me(u,1)),y.setIndex(new me(f,1)),y.computeVertexNormals(),y.computeBoundingSphere();const M=zh(),E=Rv({textures:M}),T=new nt(y,E);return T.receiveShadow=!0,T.castShadow=!1,T.name="terrain",i.add(T),{mesh:T,material:E,textures:M}}function Pv(i,t){const e=Cs(9917),n=new Jr(1,1),s=n.attributes.position;for(let u=0;u<s.count;u++){const f=.72+$r(s.getX(u)*3+1,s.getZ(u)*3+2)*.55;s.setXYZ(u,s.getX(u)*f,s.getY(u)*f*.75,s.getZ(u)*f)}n.computeVertexNormals();const r=new Bt({color:7305090,roughness:.92,metalness:.02,flatShading:!0}),o=130,a=new fi(n,r,o);a.castShadow=!0,a.receiveShadow=!0;const l=new nn,c=new $t;for(let u=0;u<o;u++){const f=e()*(Dr+220)-30,p=(e()<.5?-1:1)*(Ze(f)*(1.25+e()*2.4)+e()*14),g=Je(f)+p,S=-f,m=.5+Math.pow(e(),2)*2.8;l.position.set(g,ge(g,S)+m*.28,S),l.rotation.set(e()*.5,e()*6.28,e()*.5),l.scale.set(m*(.8+e()*.7),m*(.55+e()*.5),m*(.8+e()*.7)),l.updateMatrix(),a.setMatrixAt(u,l.matrix),c.setHSL(.58+e()*.04,.08+e()*.08,.32+e()*.16),a.setColorAt(u,c)}return a.instanceMatrix.needsUpdate=!0,a.instanceColor&&(a.instanceColor.needsUpdate=!0),a.name="rocks",i.add(a),a}const Tr=new z(-.58,.37,-.68).normalize();function Lv(){const i=new yn(4200,48,24),t=new bn({side:zn,depthWrite:!1,fog:!1,uniforms:{uSunDir:{value:Tr.clone()},uTime:{value:0},uZenith:{value:new $t("#1c5fc6")},uMid:{value:new $t("#4a8fe2")},uHorizon:{value:new $t("#d2e8fb")},uWarm:{value:new $t("#ffd39c")}},vertexShader:`
      varying vec3 vDir;
      void main() {
        vec4 world = modelMatrix * vec4(position, 1.0);
        vDir = normalize(position);
        gl_Position = projectionMatrix * viewMatrix * world;
        gl_Position.z = gl_Position.w; // push to far plane
      }
    `,fragmentShader:`
      precision highp float;
      varying vec3 vDir;
      uniform vec3 uSunDir;
      uniform float uTime;
      uniform vec3 uZenith;
      uniform vec3 uMid;
      uniform vec3 uHorizon;
      uniform vec3 uWarm;

      float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float noise(vec2 p) {
        vec2 i = floor(p), f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash(i), hash(i + vec2(1,0)), f.x), mix(hash(i + vec2(0,1)), hash(i + vec2(1,1)), f.x), f.y);
      }
      float fbm(vec2 p) {
        float v = 0.0, a = 0.5;
        for (int i = 0; i < 5; i++) { v += a * noise(p); p = p * 2.03 + 11.7; a *= 0.5; }
        return v;
      }

      void main() {
        vec3 d = normalize(vDir);
        float h = clamp(d.y, -0.2, 1.0);
        // Three-stop alpine sky gradient: cerulean zenith to pale horizon.
        vec3 col = mix(uHorizon, uMid, smoothstep(0.0, 0.24, h));
        col = mix(col, uZenith, smoothstep(0.14, 0.78, h));

        float sd = max(dot(d, normalize(uSunDir)), 0.0);
        // Tight, controlled golden scattering around the low sun (no frame wash).
        col += uWarm * pow(sd, 10.0) * 0.14;
        col += uWarm * pow(sd, 90.0) * 0.30;
        // Crisp small sun disk.
        col += vec3(1.0, 0.95, 0.84) * smoothstep(999.55 / 1000.0, 999.88 / 1000.0, sd) * 1.5;
        // Warm horizon band toward the sun azimuth.
        col += uWarm * pow(sd, 2.2) * (1.0 - smoothstep(0.0, 0.2, h)) * 0.10;

        // High cirrus / altocumulus streaks.
        if (d.y > 0.015) {
          vec2 p = d.xz / (d.y + 0.16);
          vec2 uv = p * vec2(1.15, 1.7) + vec2(uTime * 0.006, 0.0);
          float c1 = fbm(uv * 1.35 + 3.1);
          float c2 = fbm(uv * 3.4 - 7.4 + c1 * 0.6);
          float wisps = smoothstep(0.52, 0.82, c1 * 0.65 + c2 * 0.45);
          float band = smoothstep(0.02, 0.16, d.y) * (1.0 - smoothstep(0.45, 0.9, d.y));
          vec3 cloudCol = mix(vec3(0.86, 0.91, 1.0), vec3(1.0, 0.93, 0.82), pow(sd, 2.0) * 0.5);
          cloudCol += uWarm * pow(sd, 10.0) * 0.18;
          col = mix(col, cloudCol, wisps * band * 0.7);
        }

        // Cool pale horizon haze.
        col = mix(col, vec3(0.80, 0.89, 0.99), (1.0 - smoothstep(-0.02, 0.055, d.y)) * 0.5);
        gl_FragColor = vec4(col, 1.0);
      }
    `}),e=new nt(i,t);return e.frustumCulled=!1,e.renderOrder=-1e3,e.name="sky",e}const Iv=new $t("#182e52"),Dv=new $t("#091a33"),Nv=new $t("#7a5a45"),kh=new $t("#ffffff"),Gh=new $t("#c8dcf5");function Uv(i){const a=new Float32Array(32103),l=new Float32Array(10701*3),c=[],u=new $t;for(let g=0;g<=40;g++){const S=g/40,m=Kt(3500,4900,Math.pow(S,.9));for(let h=0;h<=260;h++){const _=h/260*Math.PI*2,y=Math.sin(_)*m,M=-1500-Math.cos(_)*m,E=Math.pow(S,.8),T=Math.max(0,Math.cos(_)),x=vs(Math.sin(_)*5.4+m*.0012+13.7,Math.cos(_)*5.4-m*.0014+4.2,5),b=vs(y*.0024+5.1,M*.0024-3.3,4),F=ns(y*.0042-2.2,M*.0042+8.6,3),C=1.02+T*.24-(1-T)*.12;let U=-280+E*((x*.62+b*.38)*1450+(F-.5)*620+180)*C;U=Kt(-280,U,ii(0,.32,S));const P=(g*261+h)*3;a[P]=y,a[P+1]=U,a[P+2]=M;const O=vs(y*.0062+9.1,M*.0062-2.4,4),D=560+F*260,L=ii(-70,210,U-D+(O-.48)*580),R=.5+.5*Math.sin(U*.043+F*9+O*3.2);u.copy(Dv).lerp(Iv,Zt(.2+F*.9+R*.28,0,1)),u.lerp(Nv,Zt((O-.48)*1.6,0,1)*.45),u.multiplyScalar(.82+R*.3),u.lerp(Gh,ii(.45,.95,U/1500)*.35),u.lerp(kh,L),l[P]=u.r,l[P+1]=u.g,l[P+2]=u.b}}for(let g=0;g<40;g++)for(let S=0;S<260;S++){const m=g*261+S,h=m+1,_=m+260+1,y=_+1;c.push(m,h,_,h,y,_)}const f=new Pe;f.setAttribute("position",new me(a,3)),f.setAttribute("color",new me(l,3)),f.setIndex(c),f.computeVertexNormals();const d=new Bt({vertexColors:!0,roughness:.94,metalness:0,flatShading:!0,fog:!0}),p=new nt(f,d);return p.receiveShadow=!1,p.castShadow=!1,p.name="far-mountains",i.add(p),p}function hf(i,t){const{zFront:e,zBack:n,halfWidth:s,baseY:r,peak:o,seed:a,cols:l=170,rows:c=14,valleyDepth:u=.5,valleyHalf:f=0,snowLine:d=.42,rockCol:p,rockDeepCol:g,rockWarmCol:S}=t,m=l+1,h=c+1,_=new Float32Array(m*h*3),y=new Float32Array(m*h*3),M=[],E=new $t,T=t.valleyX??0;for(let C=0;C<h;C++){const U=C/c,P=Kt(e,n,U);for(let O=0;O<m;O++){const L=(O/l-.5)*2*s,R=vs(L*.0026+a,a*1.7,5),B=vs(L*.0072-a*.6,a*.9,4),Y=ns(L*.0013+a*2.3,a,3);let k=Math.pow(Zt(R*.68+B*.32,0,1),1.3)*.9+(Y-.5)*.36+.16;k=Zt(k,.05,1.25);const X=f>0?Kt(u,1,ii(f*.5,f*1.9,Math.abs(L-T))):1,$=1-ii(s*.76,s,Math.abs(L)),ot=(Y-.5)*.3,Mt=Zt(U+ot*(.5-Math.abs(U-.5))*2,.001,.999),Q=Math.pow(Math.sin(Math.PI*Mt),.68),Et=(vs(L*.01+a*3.1+U*5,U*6+a,3)-.45)*.26,Lt=Zt((k*X+Et)*Q*$,0,1.35),ht=r+Lt*o,St=(C*m+O)*3;_[St]=L,_[St+1]=ht,_[St+2]=P;const Ut=vs(L*.009+a*2,P*.009-a,4),re=ii(d-.14,d+.16,Lt+(Ut-.48)*.34);E.copy(g).lerp(p,Zt(.3+Y*.9,0,1)),E.lerp(S,Zt((Ut-.5)*1.5,0,1)*.45),E.lerp(Gh,re*.25),E.lerp(kh,re),y[St]=E.r,y[St+1]=E.g,y[St+2]=E.b}}for(let C=0;C<c;C++)for(let U=0;U<l;U++){const P=C*m+U,O=P+1,D=P+m,L=D+1;M.push(P,O,D,O,L,D)}const x=new Pe;x.setAttribute("position",new me(_,3)),x.setAttribute("color",new me(y,3)),x.setIndex(M),x.computeVertexNormals();const b=new Bt({vertexColors:!0,roughness:.95,metalness:0,flatShading:!0}),F=new nt(x,b);return F.receiveShadow=!1,F.castShadow=!1,i.add(F),F}function Fv(i){const t=new Ie;return t.name="mid-ridges",t.add(hf(i,{zFront:-3320,zBack:-3980,halfWidth:2100,baseY:-420,peak:1080,seed:11.3,cols:180,rows:14,valleyDepth:.34,valleyHalf:420,valleyX:0,snowLine:.46,rockCol:new $t("#223a5c"),rockDeepCol:new $t("#12233e"),rockWarmCol:new $t("#5e4e48")})),t.add(hf(i,{zFront:-4150,zBack:-5050,halfWidth:3300,baseY:-480,peak:1950,seed:27.8,cols:200,rows:16,valleyDepth:.3,valleyHalf:620,valleyX:30,snowLine:.36,rockCol:new $t("#1f3659"),rockDeepCol:new $t("#101f39"),rockWarmCol:new $t("#6b5648")})),t}function Ov(){const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d"),e=t.createRadialGradient(128,128,0,128,128,128);e.addColorStop(0,"rgba(255,248,232,0.95)"),e.addColorStop(.07,"rgba(255,236,200,0.55)"),e.addColorStop(.2,"rgba(255,216,160,0.16)"),e.addColorStop(.5,"rgba(255,200,140,0.035)"),e.addColorStop(1,"rgba(255,200,140,0)"),t.fillStyle=e,t.fillRect(0,0,256,256);const n=new Zn(i);n.colorSpace=en;const s=new Ac({map:n,color:16777215,blending:ea,depthWrite:!1,depthTest:!0,transparent:!0,opacity:.62,fog:!1}),r=new rh(s);return r.scale.set(260,260,1),r.renderOrder=5,r.name="sun-flare",r}function Bv(i,t){t.toneMapping=_a,t.toneMappingExposure=1.16,t.outputColorSpace=en,t.shadowMap.enabled=!0,t.shadowMap.type=Pr,i.fog=new Tc(12178672,15e-5);const e=Lv();i.add(e),Uv(i),Fv(i);const n=Ov();i.add(n);const s=new t0(10668280,7571624,1.03);i.add(s);const r=new ku(16771274,3.9);r.castShadow=!0,r.shadow.mapSize.set(2048,2048),r.shadow.camera.near=20,r.shadow.camera.far=420,r.shadow.camera.left=-62,r.shadow.camera.right=62,r.shadow.camera.top=62,r.shadow.camera.bottom=-62,r.shadow.bias=-35e-5,r.shadow.normalBias=.05,r.shadow.camera.layers.enable(1),i.add(r),i.add(r.target);const o=new ku(10273023,.28);o.position.set(120,70,160),i.add(o);const a={sky:e,sun:r,hemi:s,fill:o,sunFlare:n};return a.update=(l,c,u)=>{e.position.copy(c.position),e.material.uniforms.uTime.value=l;const f=u.x,d=u.y,p=u.z-12;r.target.position.set(f,d,p),r.position.set(f+Tr.x*190,d+Tr.y*190,p+Tr.z*190),r.target.updateMatrixWorld(),n.position.copy(c.position).addScaledVector(Tr,3600)},a.resize=(l,c)=>{n.scale.setScalar(260*Math.max(.6,c/900))},a}function Zr(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Pe;l.morphTargetsRelative=a;let c=0;for(let u=0;u<i.length;++u){const f=i[u];let d=0,p=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const g in f.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(f.attributes[g]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const g in f.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[g].length!==i[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;o[g]===void 0&&(o[g]=[]),o[g].push(f.morphAttributes[g]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(t){let g;if(e)g=f.index.count;else if(f.attributes.position!==void 0)g=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,u),c+=g}}if(e){let u=0;const f=[];for(let d=0;d<i.length;++d){const p=i[d].index;for(let g=0;g<p.count;++g)f.push(p.getX(g)+u);u+=i[d].attributes.position.count}l.setIndex(f)}for(const u in r){const f=df(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,f)}for(const u in o){const f=o[u][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let d=0;d<f;++d){const p=[];for(let S=0;S<o[u].length;++S)p.push(o[u][S][d]);const g=df(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}}return l}function df(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){const u=i[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}const o=new t(r),a=new me(o,e,n);let l=0;for(let c=0;c<i.length;++c){const u=i[c];if(u.isInterleavedBufferAttribute){const f=l/e;for(let d=0,p=u.count;d<p;d++)for(let g=0;g<e;g++){const S=u.getComponent(d,g);a.setComponent(d+f,g,S)}}else o.set(u.array,l);l+=u.count*e}return s!==void 0&&(a.gpuType=s),a}function jo(i,t){const e=i.attributes.position,n=new Float32Array(e.count*3),s=new $t;for(let r=0;r<e.count;r++)t(s,e.getX(r),e.getY(r),e.getZ(r),r),n[r*3]=s.r,n[r*3+1]=s.g,n[r*3+2]=s.b;return i.setAttribute("color",new me(n,3)),i}function zv(i,t,e,n,s){const o=new _s(t,e,9,2,!0),a=o.attributes.position,l=e/2;for(let c=0;c<a.count;c++){let u=a.getX(c),f=a.getY(c),d=a.getZ(c);if(Math.hypot(u,d)>.03){const g=Math.atan2(d,u),S=f<-l*.55?0:1,m=.72+.55*$r(Math.cos(g)*2.7+s,Math.sin(g)*2.7+s*.37),h=.82+.36*Math.abs(Math.sin(g*2.5+s*1.7)),_=S===0?m*h:.78+.24*$r(g*2+s,3.1);u*=_,d*=_,S===0&&(f-=e*(.12+.28*Math.abs(Math.sin(g*3+s*2.1)))*i())}a.setXYZ(c,u,f,d)}return o.translate(0,n,0),o.computeVertexNormals(),o}function ll(i,t,e){const n=new Jr(t,0),s=n.attributes.position;for(let r=0;r<s.count;r++)s.setXYZ(r,s.getX(r)*(.85+i()*.35)*e,s.getY(r)*(.32+i()*.2)*e,s.getZ(r)*(.85+i()*.35)*e);return n.computeVertexNormals(),n}function cl(i){const t=Cs(i.seed),e=[],n=[],{tiers:s,trunkH:r,trunkR:o,greenA:a,greenB:l,snowDensity:c,droop:u}=i,f=new Xe(o*.55,o,r,6,2);f.translate(0,r*.5-.15,0);const d=f.attributes.position,p=new Float32Array(d.count*3),g=new $t("#4a382c"),S=new $t("#241b17");for(let x=0;x<d.count;x++){const b=g.clone().lerp(S,Zt(.6-d.getY(x)*.08,0,1));p[x*3]=b.r,p[x*3+1]=b.g,p[x*3+2]=b.b}f.setAttribute("color",new me(p,3));const m=new $t(a),h=new $t(l),_=new $t("#5d8f63");for(let x=0;x<s.length;x++){const b=s[x],F=zv(t,b.r,b.h,b.y,i.seed+x*3.71);jo(F,(U,P,O,D)=>{const L=Zt((O-(b.y-b.h*.6))/b.h,0,1),R=Zt(Math.hypot(P,D)/Math.max(.2,b.r),0,1);U.copy(m).lerp(h,Zt(L*.75+R*.35,0,1)),R>.82&&U.lerp(_,.35),L<.25&&U.multiplyScalar(.62)}),e.push(F);const C=Math.max(2,Math.round(b.r*2.4*c+t()*1.4));for(let U=0;U<C;U++){const P=t()*Math.PI*2,O=b.r*(.32+t()*.48),D=ll(t,.42+t()*.34,.85+t()*.5),L=b.y+b.h*(.08+t()*.2)+(b.r-O)*.14;D.rotateY(t()*6.28),D.translate(Math.cos(P)*O,L,Math.sin(P)*O),n.push(D)}if(b.r>.75&&t()<.85){const U=t()*Math.PI*2,P=b.r*(.62+t()*.25),O=ll(t,.3+t()*.22,.8+t()*.5);O.scale(.8,1.25,.8),O.translate(Math.cos(U)*P,b.y-b.h*.18,Math.sin(U)*P),n.push(O)}}const y=ll(t,.42,1.25),M=s[s.length-1];y.translate(0,M.y+M.h*.42,0),n.push(y);const E=Zr(e,!1),T=Zr(n,!1);return{canopyGeo:E,snowGeo:T,trunkGeo:f}}function kv(){const i=Cs(7733),t=[],e=new Xe(.07,.22,6.2,6,3);e.translate(0,3,0);const n=new $t("#6a6258"),s=new $t("#3a342f");jo(e,(o,a,l)=>o.copy(s).lerp(n,Zt(l/6,0,1))),t.push(e);for(let o=0;o<5;o++){const a=.8+i()*1.5,l=new Xe(.025,.07,a,5,1);l.translate(0,a/2,0),l.rotateZ((.7+i()*.7)*(i()<.5?1:-1)),l.rotateY(i()*6.28),l.translate(0,2.2+i()*3.6,0),jo(l,c=>c.copy(n).multiplyScalar(.8+i()*.3)),t.push(l)}const r=new Jr(.25,0);return r.scale(1.2,.45,1),r.translate(.45,4.6,.2),jo(r,o=>o.set("#eef5ff")),{trunkGeo:Zr(t,!1),snowGeo:r}}function Gv(){const i=cl({seed:101.3,greenA:"#14382b",greenB:"#2f6147",trunkH:7.8,trunkR:.2,snowDensity:.95,droop:1,tiers:[{y:2.15,r:1.65,h:1.45},{y:3.15,r:1.5,h:1.4},{y:4.1,r:1.32,h:1.35},{y:5,r:1.12,h:1.3},{y:5.85,r:.92,h:1.2},{y:6.65,r:.7,h:1.1},{y:7.35,r:.48,h:1}]}),t=cl({seed:207.9,greenA:"#163a2d",greenB:"#356a4c",trunkH:6.8,trunkR:.24,snowDensity:1.15,droop:1.2,tiers:[{y:1.7,r:2.15,h:1.6},{y:2.65,r:2,h:1.55},{y:3.55,r:1.76,h:1.5},{y:4.4,r:1.5,h:1.4},{y:5.2,r:1.22,h:1.3},{y:5.95,r:.92,h:1.2},{y:6.55,r:.58,h:1.05}]}),e=cl({seed:311.4,greenA:"#1a4132",greenB:"#3c7354",trunkH:2.9,trunkR:.11,snowDensity:1.7,droop:.7,tiers:[{y:1.05,r:1.18,h:1.1},{y:1.72,r:.95,h:1},{y:2.3,r:.72,h:.9},{y:2.82,r:.46,h:.8}]}),n=kv();return{tall:i,full:t,sapling:e,snag:n}}function Hv(i){const t=Cs(20260214),e=Gv(),n=new Bt({vertexColors:!0,roughness:.9,metalness:0,flatShading:!0}),s=new Bt({color:16777215,roughness:.72,metalness:0,flatShading:!0}),r=new Bt({vertexColors:!0,roughness:.95,metalness:0,flatShading:!0}),o=new as({color:16777215});function a(P){const D=[P.canopyGeo,P.snowGeo,P.trunkGeo].filter(Boolean).map(R=>{const B=R.index?R.toNonIndexed():R.clone(),Y=new Pe;return Y.setAttribute("position",B.attributes.position.clone()),B.dispose(),Y}),L=Zr(D,!1);for(const R of D)R.dispose();return L.computeBoundingSphere(),L}const l={tall:a(e.tall),full:a(e.full),sapling:a(e.sapling),snag:a(e.snag)},c=120,u={tall:[],full:[],sapling:[],snag:[]},f=[];function d(P){return 40+9*Math.sin(P*.0028-.6)}function p(P,O,D=1.42){const L=Ze(P),R=Math.abs(O);if(R<L*D)return!1;const B=Je(P)+O;if(B<-240||B>240)return!1;const Y=d(P);return!(O>Y-6&&O<Y+6||P>2100&&P<2420&&(P>2170&&P<2275&&O<-14&&O>-76||P>2100&&P<2235&&O>16&&O<74)||P<35&&R<L*1.9)}function g(P,O,D,L={}){const R=Ze(P),B=Je(P)+O,Y=-P,k=ge(B,Y),X=Math.abs(O)-R*1.42,$=X<4?.68+Zt(X/4,0,1)*.3:.98+Math.min(.45,(X-4)*.008);let ot;D==="sapling"?ot=.72+t()*.75:D==="snag"?ot=.85+t()*.55:ot=$*(.9+Math.pow(t(),1.4)*.65),L.hero&&(ot=1.25+t()*.25);const Mt=ot*(.88+t()*.24);u[D].push({x:B,y:k-.12,z:Y,rot:t()*Math.PI*2,tiltX:(t()-.5)*.07,tiltZ:(t()-.5)*.07,sx:Mt,sy:ot*(.92+t()*.22),sz:Mt,shade:t()});const Q=O;Math.abs(Q)<R*2.35&&f.push({x:B,z:Y,r:.48+ot*.34,y:k})}function S(P){return P}for(let P=0;P<1250;P++){const O=-80+t()*(Dr+330),D=t()<.5?-1:1,L=Ze(O),R=.3+Math.pow(t(),1.5)*9.5,B=D*(L*1.44+R);if(!p(O,B))continue;const Y=t(),k=Y<.42?"tall":Y<.76?"full":Y<.93?"sapling":"snag";g(O,B,k)}for(let P=0;P<2400;P++){const O=-110+t()*(Dr+420),D=t()<.5?-1:1,L=Ze(O),R=D*(L*1.65+5+Math.pow(t(),1.25)*95);if(!p(O,R))continue;const B=t(),Y=B<.46?"tall":B<.8?"full":B<.95?"sapling":"snag";g(O,R,Y)}for(let P=0;P<1050;P++){const O=-120+t()*(Dr+520),D=t()<.5?-1:1,L=Ze(O),R=D*(L*1.8+70+Math.pow(t(),1.1)*130);if(!p(O,R,1.6))continue;const B=t(),Y=B<.55?"tall":B<.88?"full":"snag";g(O,R,Y)}const m=[72,152,248,356,472,610,760,915,1060,1215,1370,1530,1690,1850,2010,2160];for(const P of m)for(const O of[-1,1]){const D=Ze(P),L=O*(D*1.55+t()*3.5);p(P,L)&&g(P+t()*10,L,t()<.55?"tall":"full",{hero:!0})}const h=[],_=new nn,y=new $t;let M=0;const E=240,T=480;function x(P){const O=u[P];if(!O.length)return;const D=e[P];M+=O.length;const L=new Map;for(const B of O){const Y=`${Math.floor(B.x/E)},${Math.floor(B.z/T)}`;let k=L.get(Y);k||L.set(Y,k=[]),k.push(B)}for(const B of L.values()){const Y=B.length,k=D.canopyGeo?new fi(D.canopyGeo,n,Y):null,X=D.snowGeo?new fi(D.snowGeo,s,Y):null,$=new fi(D.trunkGeo,r,Y);for(let ot=0;ot<Y;ot++){const Mt=B[ot];if(_.position.set(Mt.x,Mt.y,Mt.z),_.rotation.set(Mt.tiltX,Mt.rot,Mt.tiltZ),_.scale.set(Mt.sx,Mt.sy,Mt.sz),_.updateMatrix(),k&&(k.setMatrixAt(ot,_.matrix),y.setHSL(.37+Mt.shade*.05,.34+Mt.shade*.2,.42+Mt.shade*.16),k.setColorAt(ot,y)),X){X.setMatrixAt(ot,_.matrix);const Q=.9+Mt.shade*.1;y.setRGB(Q*.93,Q*.96,Q),X.setColorAt(ot,y)}$.setMatrixAt(ot,_.matrix)}$.instanceMatrix.needsUpdate=!0,$.castShadow=!1,$.receiveShadow=!0,$.computeBoundingSphere(),h.push($),i.add($),k&&(k.instanceMatrix.needsUpdate=!0,k.instanceColor&&(k.instanceColor.needsUpdate=!0),k.castShadow=!1,k.receiveShadow=!0,k.name=`forest-canopy-${P}`,k.computeBoundingSphere(),h.push(k),i.add(k)),X&&(X.instanceMatrix.needsUpdate=!0,X.instanceColor&&(X.instanceColor.needsUpdate=!0),X.castShadow=!1,X.receiveShadow=!0,X.name=`forest-snow-${P}`,X.computeBoundingSphere(),h.push(X),i.add(X))}const R=new Map;for(const B of O){const Y=`${Math.floor(B.x/c)},${Math.floor(B.z/c)}`;let k=R.get(Y);k||R.set(Y,k=[]),k.push(B)}for(const B of R.values()){const Y=new fi(l[P],o,B.length);for(let k=0;k<B.length;k++){const X=B[k];_.position.set(X.x,X.y,X.z),_.rotation.set(X.tiltX,X.rot,X.tiltZ),_.scale.set(X.sx,X.sy,X.sz),_.updateMatrix(),Y.setMatrixAt(k,_.matrix)}Y.instanceMatrix.needsUpdate=!0,Y.castShadow=!0,Y.receiveShadow=!1,Y.layers.set(1),Y.name=`forest-shadow-${P}`,Y.computeBoundingSphere(),i.add(Y)}}x("tall"),x("full"),x("sapling"),x("snag");const b=new Map,F=24;for(const P of f){const O=Math.floor(P.x/F),D=Math.floor(P.z/F),L=O+","+D;let R=b.get(L);R||b.set(L,R=[]),R.push(P)}const C=[];function U(P,O){C.length=0;const D=Math.floor(P/F),L=Math.floor(O/F);for(let R=D-1;R<=D+1;R++)for(let B=L-1;B<=L+1;B++){const Y=b.get(R+","+B);Y&&C.push(...Y)}return C}return{count:M,colliders:f,nearColliders:U,meshes:h}}function Vv(i){return!!(i.map||i.alphaMap||i.aoMap||i.bumpMap||i.displacementMap||i.emissiveMap||i.envMap||i.lightMap||i.metalnessMap||i.normalMap||i.roughnessMap||i.specularMap)}function Jn(i,t={}){if(!i)return 0;i.updateWorldMatrix(!0,!0);const e=new De().copy(i.matrixWorld).invert(),n=new Map,s=[];i.traverse(a=>{if(!a.isMesh||a.isInstancedMesh||a.userData.noMerge||Array.isArray(a.material))return;const l=a.material;!l||l.transparent||l.isShaderMaterial||(l.isMeshStandardMaterial||l.isMeshBasicMaterial||l.isMeshLambertMaterial||l.isMeshPhongMaterial||l.isMeshPhysicalMaterial)&&a.visible&&s.push(a)});const r=new De;for(const a of s){r.multiplyMatrices(e,a.matrixWorld);const l=`${a.material.uuid}|${a.castShadow?1:0}|${a.receiveShadow?1:0}|${a.renderOrder}`;let c=n.get(l);c||(c={material:a.material,castShadow:a.castShadow,receiveShadow:a.receiveShadow,renderOrder:a.renderOrder,meshes:[],matrices:[]},n.set(l,c)),c.meshes.push(a),c.matrices.push(r.clone())}let o=0;for(const a of n.values()){if(a.meshes.length<2)continue;const l=a.material,c=Vv(l),u=!!l.vertexColors,f=[];for(let g=0;g<a.meshes.length;g++){let m=a.meshes[g].geometry.clone();if(m.applyMatrix4(a.matrices[g]),m.index){const y=m.toNonIndexed();m.dispose(),m=y}m.attributes.normal||m.computeVertexNormals();const h=m.attributes.position.count,_=new Pe;if(_.setAttribute("position",m.attributes.position),_.setAttribute("normal",m.attributes.normal),c&&_.setAttribute("uv",m.attributes.uv||new ve(new Float32Array(h*2),2)),u)if(m.attributes.color)_.setAttribute("color",m.attributes.color);else{const y=new Float32Array(h*3);y.fill(1),_.setAttribute("color",new ve(y,3))}m.dispose(),f.push(_)}const d=Zr(f,!1);for(const g of f)g.dispose();if(!d)continue;d.computeBoundingSphere(),d.computeBoundingBox();const p=new nt(d,l);p.castShadow=a.castShadow,p.receiveShadow=a.receiveShadow,p.renderOrder=a.renderOrder,p.name=t.name?`${t.name}-merged`:"merged-static",p.frustumCulled=!0,i.add(p);for(const g of a.meshes)g.parent&&g.parent.remove(g),o++}if(t.prune!==!1){const a=[];i.traverse(l=>{l!==i&&l.isGroup&&l.children.length===0&&a.push(l)});for(const l of a)l.parent&&l.parent.remove(l)}return o}const ul=11,ga=1.75,Hh=14.2;function Wv(i){return ln===2?Ze(i)+18+4.5*Math.sin(i*.0028-.6):40+9*Math.sin(i*.0028-.6)}function zo(i){const t=Je(i)+Wv(i),e=-i;return new z(t,ge(t,e),e)}function Xv(i){const t=new Ie,e=Hh,n=1.7,s=.62,r=new Xe(.085,.12,1,6),o=[[-1,-1],[1,-1],[1,1],[-1,1]];for(const[S,m]of o){const h=new z(S*n,0,m*n),y=new z(S*s,e,m*s).clone().sub(h),M=y.length(),E=new nt(r,i.steel);E.scale.y=M,E.position.copy(h).addScaledVector(y,.5),E.quaternion.setFromUnitVectors(new z(0,1,0),y.normalize()),E.castShadow=!0,t.add(E)}const a=new Xe(.04,.04,1,5),l=4;for(let S=0;S<l;S++){const m=S/l*e,h=(S+1)/l*e,_=Kt(n,s,m/e),y=Kt(n,s,h/e);for(let M=0;M<4;M++){const E=M*(Math.PI/2),T=E+Math.PI/2,x=new z(Math.cos(E)*_,m,Math.sin(E)*_),b=new z(Math.cos(T)*y,h,Math.sin(T)*y),F=new z(Math.cos(T)*_,m,Math.sin(T)*_),C=new z(Math.cos(E)*y,h,Math.sin(E)*y);for(const[U,P]of[[x,b],[F,C]]){const O=P.clone().sub(U),D=new nt(a,i.steelDark);D.scale.y=O.length(),D.position.copy(U).addScaledVector(O,.5),D.quaternion.setFromUnitVectors(new z(0,1,0),O.normalize()),t.add(D)}}}const c=new nt(new se(4.6,.26,.34),i.steel);c.position.y=e+.2,c.castShadow=!0,t.add(c);const u=new nt(new se(4.9,.12,.46),i.orange);u.position.y=e+.38,t.add(u);const f=new Xe(.32,.32,.16,12);f.rotateX(Math.PI/2);for(const S of[-1,1]){const m=new nt(new se(.16,.12,2.3),i.steelDark);m.position.set(S*ga,e+.06,0),t.add(m);for(let h=-1;h<=1;h++){const _=new nt(f,i.steelDark);_.position.set(S*ga,e-.16,h*.72),t.add(_);const y=new nt(new mi(.3,.055,6,14),i.orange);y.position.copy(_.position),t.add(y)}}const d=new nt(new se(3.4,.9,3.4),i.concrete);d.position.y=.25,d.receiveShadow=!0,t.add(d);const p=new Xe(.32,.36,1.5,8);for(const[S,m]of o){const h=new nt(p,i.pad);h.position.set(S*n,.9,m*n),t.add(h)}const g=new nt(new yn(.13,8,8),i.lamp);return g.position.set(0,e+.62,0),t.add(g),Jn(t,{name:"lift-tower"}),t}const Vh=3.15,Wh=-Vh-.75;function qv(i){const t=new Ie,e=Vh,n=new nt(new Xe(.045,.055,e,6),i.steelDark);n.position.y=-e/2,t.add(n);const s=new nt(new se(.34,.18,.26),i.steelDark);t.add(s);const r=new nt(new se(.08,1.15,.08),i.steelDark);r.position.set(0,-e-.1,.42),r.rotation.x=-.72,t.add(r);const o=Wh,a=new nt(new se(2.15,.12,.68),i.chairSeat);a.position.set(0,o,.62),a.castShadow=!0,t.add(a);const l=new nt(new se(2.15,.78,.1),i.chairSeat);l.position.set(0,o+.4,.3),l.rotation.x=.12,l.castShadow=!0,t.add(l);for(const f of[-1,1]){const d=new nt(new se(.07,.07,.9),i.steelDark);d.position.set(f*1.04,o+.36,.62),t.add(d);const p=new nt(new Xe(.035,.035,.75,5),i.steelDark);p.position.set(f*1.04,o-.28,.96),t.add(p)}const c=new nt(new Xe(.04,.04,2.1,6),i.steelDark);c.rotation.z=Math.PI/2,c.position.set(0,o-.62,.96),t.add(c);const u=new nt(new se(1.95,.05,.5),i.snow);return u.position.set(0,o+.08,.66),t.add(u),Jn(t,{name:"lift-chair-base"}),t}function Yv(i,t){const e=Wh,n=new es(.25,.5,4,8);n.rotateX(.1),n.translate(0,e+.72,.56);const s=new se(.46,.5,.5);s.rotateX(.7),s.translate(0,e+.38,.8);const r=new yn(.19,10,8);r.translate(0,e+1.3,.5);const o=new se(.3,.1,.1);o.translate(0,e+1.32,.66);const a=new Bt({color:16777215,roughness:.7});return{bodyGeo:n,legsGeo:s,headGeo:r,goggleGeo:o,jacketMat:a,pantsMat:t.pants,goggleMat:i.orange}}function Kv(i){const t=Cs(7721),e={steel:new Bt({color:13226974,roughness:.52,metalness:.28}),steelDark:new Bt({color:5924470,roughness:.58,metalness:.32}),orange:new Bt({color:16738847,roughness:.55,metalness:.2}),concrete:new Bt({color:10134445,roughness:.95}),pad:new Bt({color:15221550,roughness:.8}),chairSeat:new Bt({color:14039594,roughness:.7}),snow:new Bt({color:15923199,roughness:.8}),lamp:new Bt({color:16773552,emissive:16763210,emissiveIntensity:1.6,roughness:.4}),cable:new Bt({color:2764856,roughness:.45,metalness:.8})},n=[16734774,2858484,16765503,2279818,16727435],s={jackets:n.map(H=>new Bt({color:H,roughness:.7})),pants:new Bt({color:1844275,roughness:.8})},r=new Ie;r.name="ski-lift";const o=[],l=Xv(e).children.map(H=>{const W=new fi(H.geometry,H.material,ul);return W.castShadow=H.castShadow,W.receiveShadow=H.receiveShadow,W.frustumCulled=!1,W.name="lift-tower-instances",r.add(W),W}),c=new nn;for(let H=0;H<ul;H++){const W=-40+H*((Dr+120)/(ul-1)),I=zo(W),ct=W+20,At=zo(ct).clone().sub(I).setY(0).normalize(),st=Math.atan2(At.x,At.z);c.position.copy(I),c.rotation.set(0,st+Math.PI,0),c.scale.set(1,1,1),c.updateMatrix();for(const zt of l)zt.setMatrixAt(H,c.matrix);o.push({t:W,base:I,top:I.clone().add(new z(0,Hh,0)),yaw:st})}for(const H of l)H.instanceMatrix.needsUpdate=!0,H.computeBoundingSphere();const u=[],f=[],d=1.6;for(let H=0;H<o.length-1;H++){const W=o[H],I=o[H+1],ct=I.base.clone().sub(W.base).setY(0).normalize(),at=new z(ct.z,0,-ct.x),At=8;for(let st=0;st<=At;st++){if(H>0&&st===0)continue;const zt=st/At,Gt=W.top.clone().lerp(I.top,zt);Gt.y-=Math.sin(zt*Math.PI)*d,u.push(Gt.clone().addScaledVector(at,ga)),f.push(Gt.clone().addScaledVector(at,-ga))}}const p=new fa(u,!1,"catmullrom",.35),g=new fa(f,!1,"catmullrom",.35),S=new qr(p,360,.065,5,!1),m=new qr(g,360,.065,5,!1),h=new nt(S,e.cable),_=new nt(m,e.cable);h.frustumCulled=!1,_.frustumCulled=!1,r.add(h,_);const y=28,M=[];let E=0;for(let H=0;H<y;H++){const W=H%2===0?0:1,I=t()<.55;let ct=0,at=0;I&&(ct=Math.floor(t()*n.length),at=(t()-.5)*1.1),M.push({side:W,phase:H/y*2+t()*.02,withRider:I,jacketIndex:ct,bodyX:at,riderIndex:I?E++:-1})}const x=qv(e).children.map(H=>{const W=new fi(H.geometry,H.material,y);return W.castShadow=H.castShadow,W.receiveShadow=H.receiveShadow,W.frustumCulled=!1,W.name="lift-chair-instances",r.add(W),W}),b=Yv(e,s),F=[];if(E>0){const H=new fi(b.bodyGeo,b.jacketMat,E),W=new fi(b.legsGeo,b.pantsMat,E),I=new fi(b.headGeo,b.pantsMat,E),ct=new fi(b.goggleGeo,b.goggleMat,E);for(const At of[H,W,I,ct])At.castShadow=!1,At.receiveShadow=!1,At.frustumCulled=!1,At.name="lift-rider-instances",F.push(At),r.add(At);const at=new $t;for(const At of M)At.withRider&&(at.set(n[At.jacketIndex]),H.setColorAt(At.riderIndex,at));H.instanceColor&&(H.instanceColor.needsUpdate=!0)}const C=new z,U=new z,P=new nn,O=new De,D=new De;function L(H){for(let I=0;I<M.length;I++){const ct=M[I];let at=(ct.phase+H*.0115)%1;const At=ct.side===0?p:g,st=ct.side===0?1-at:at;At.getPointAt(st,C),At.getTangentAt(st,U),ct.side===0&&U.negate();const zt=Math.atan2(U.x,U.z);P.position.copy(C),P.rotation.set(0,zt,0),P.scale.set(1,1,1),P.updateMatrix();for(const Gt of x)Gt.setMatrixAt(I,P.matrix);if(ct.withRider){D.makeTranslation(ct.bodyX,0,0),O.multiplyMatrices(P.matrix,D);for(const Gt of F)Gt.setMatrixAt(ct.riderIndex,O)}}for(const I of x)I.instanceMatrix.needsUpdate=!0;for(const I of F)I.instanceMatrix.needsUpdate=!0}i.add(r);const R=Ce-44,B=zo(R),Y=new Ie,k=new Bt({color:3095111,roughness:.6,metalness:.4}),X=new Bt({color:10246709,roughness:.85}),$=new Bt({color:7322111,roughness:.15,metalness:.2,transparent:!0,opacity:.55}),ot=new nt(new se(18,1,12),e.concrete);ot.position.y=.2,Y.add(ot);for(const H of[-7.5,7.5])for(const W of[-4.5,4.5]){const I=new nt(new se(.6,11.2,.6),X);I.position.set(H,6,W),I.castShadow=!0,Y.add(I)}const Mt=new nt(new _s(12.5,4.6,4),k);Mt.rotation.y=Math.PI/4,Mt.scale.set(1.15,1,.78),Mt.position.y=13.2,Mt.castShadow=!0,Y.add(Mt);const Q=new nt(new _s(12.2,1.2,4),e.snow);Q.rotation.y=Math.PI/4,Q.scale.set(1.15,1,.78),Q.position.y=15.1,Y.add(Q);const Et=new nt(new se(17.4,.5,11.6),e.orange);Et.position.set(0,11,0),Y.add(Et);const Lt=new nt(new se(15,6.6,.4),X);Lt.position.set(0,3.8,-5.2),Y.add(Lt);const ht=new nt(new se(13,4.4,.15),$);ht.position.set(0,4.1,-4.95),Y.add(ht);const St=new nt(new mi(2.1,.18,8,24),e.orange);St.position.set(0,5,0),St.rotation.y=Math.PI/2,Y.add(St);const Ut=new nt(new Xe(.25,.35,4.2,8),e.steelDark);Ut.position.set(0,2.8,0),Y.add(Ut);const re=document.createElement("canvas");re.width=1024,re.height=160;const qt=re.getContext("2d");qt.fillStyle="#111923",qt.fillRect(0,0,1024,160),qt.strokeStyle="#ff7a1a",qt.lineWidth=10,qt.strokeRect(8,8,1008,144),qt.fillStyle="#fff4df",qt.font="italic 900 96px Arial Black, Arial, sans-serif",qt.textAlign="center",qt.textBaseline="middle",qt.fillText("APEX EXPRESS",512,86);const ae=new Zn(re);ae.colorSpace=en;const gt=new Bt({map:ae,roughness:.6,emissive:3351057,emissiveIntensity:.3}),J=new nt(new dn(13,2.05),gt);J.position.set(0,7.6,4.75),Y.add(J),Y.position.copy(B),Y.rotation.y=-Math.PI/2+.12,Jn(Y,{name:"lift-station"}),r.add(Y);const xt=zo(-55),Pt=new Ie,Ct=new nt(new se(12,1,9),e.concrete);Ct.position.y=.2,Pt.add(Ct);for(const H of[-4.5,4.5]){const W=new nt(new se(.55,6.2,.55),X);W.position.set(H,3.5,0),Pt.add(W)}const Xt=new nt(new _s(9,3.4,4),k);Xt.rotation.y=Math.PI/4,Xt.scale.set(1.2,1,.8),Xt.position.y=8.1,Pt.add(Xt);const Ot=new nt(new _s(8.8,1,4),e.snow);Ot.rotation.y=Math.PI/4,Ot.scale.set(1.2,1,.8),Ot.position.y=9.65,Pt.add(Ot);const V=new nt(new mi(1.8,.16,8,22),e.orange);return V.position.set(0,4.6,0),V.rotation.y=Math.PI/2,Pt.add(V),Pt.position.copy(xt),Pt.rotation.y=-Math.PI/2+.12,Jn(Pt,{name:"lift-top-station"}),r.add(Pt),L(0),{group:r,update:L,towers:o,curveA:p,curveB:g,stationBase:B,topBase:xt}}function jr(i,t={}){const{width:e=1024,height:n=192,bg:s="#0b1522",bg2:r="#142b45",fg:o="#ffffff",accent:a="#ff7a1a",font:l="italic 900 104px Arial Black, Arial, sans-serif",sub:c=""}=t,u=document.createElement("canvas");u.width=e,u.height=n;const f=u.getContext("2d"),d=f.createLinearGradient(0,0,e,n);d.addColorStop(0,s),d.addColorStop(1,r),f.fillStyle=d,f.fillRect(0,0,e,n),f.fillStyle=a,f.fillRect(0,0,e,12),f.fillRect(0,n-12,e,12),f.globalAlpha=.18,f.fillStyle=a;for(let g=-n;g<e;g+=64)f.beginPath(),f.moveTo(g,n),f.lineTo(g+24,n),f.lineTo(g+24+n,0),f.lineTo(g+n,0),f.closePath(),f.fill();f.globalAlpha=1,f.fillStyle=o,f.font=l,f.textAlign="center",f.textBaseline="middle",f.shadowColor="rgba(0,0,0,0.45)",f.shadowBlur=14,f.fillText(i,e/2,c?n*.44:n*.52),f.shadowBlur=0,c&&(f.fillStyle=a,f.font="700 30px Arial, sans-serif",f.fillText(c,e/2,n*.8));const p=new Zn(u);return p.colorSpace=en,p.anisotropy=8,p}function $v(){const i=document.createElement("canvas");i.width=512,i.height=128;const t=i.getContext("2d"),e=16,n=i.width/e;for(let r=0;r<2;r++)for(let o=0;o<e;o++)t.fillStyle=(o+r)%2===0?"#f7fbff":"#111820",t.fillRect(o*n,r*64,n,64);const s=new Zn(i);return s.colorSpace=en,s}function pf(i,t,e={}){const{title:n,sub:s,accent:r="#ff7a1a",bannerBg:o="#0b1522"}=e,a=Ze(t)*2+6,l=Je(t),c=-t,u=ge(l-a/2,c),f=ge(l+a/2,c),d=ge(l,c),p=new Ie,g=new Bt({color:2963783,roughness:.45,metalness:.7}),S=new Bt({color:r,roughness:.5,metalness:.2,emissive:r,emissiveIntensity:.25}),m=new Bt({color:10332082,roughness:.9}),h=9.2;for(const x of[-1,1]){const b=l+x*(a/2),F=x<0?u:f,C=new Ie;for(const P of[-.55,.55])for(const O of[-.55,.55]){const D=new nt(new Xe(.11,.14,h,7),g);D.position.set(P,h/2,O),D.castShadow=!0,C.add(D)}for(let P=0;P<6;P++){const O=P/6*h,D=new nt(new se(1.3,.1,.1),S);D.position.set(0,O+.4,.57),C.add(D);const L=D.clone();L.position.z=-.57,C.add(L);const R=new nt(new se(.1,.1,1.3),S);R.position.set(.57,O+.4,0),C.add(R);const B=R.clone();B.position.x=-.57,C.add(B)}const U=new nt(new se(2.6,.9,2.6),m);U.position.y=.3,C.add(U),C.position.set(b,F-.2,c),p.add(C)}const _=new nt(new se(a+1.6,.8,1.1),g);_.position.set(l,d+h+.5,c),_.castShadow=!0,p.add(_);const y=new nt(new se(a+1.8,.16,1.2),S);y.position.set(l,d+h+.95,c),p.add(y);const M=jr(n,{bg:o,bg2:"#16324e",accent:r,sub:s,width:1536,height:256}),E=new Bt({map:M,roughness:.65,metalness:0,emissive:16777215,emissiveMap:M,emissiveIntensity:.18,side:Ye}),T=new nt(new dn(a-2.2,3.1),E);T.position.set(l,d+h-1.25,c+.12),p.add(T);for(const x of[h-2.72,h+.2]){const b=new nt(new Xe(.06,.06,a-2,6),g);b.rotation.z=Math.PI/2,b.position.set(l,d+x,c+.06),p.add(b)}return Jn(p,{name:"truss-arch"}),i.add(p),p}function Zv(i,t,e,n,s){const r=Ze(e),o=Zt(r*.45,3.2,6.2),a=Zt(n,-(r-o-.4),r-o-.4),l=wi(e,a),c=new Ie,u=t%2===0?1496831:16742938,f=t%2===0?16742938:1496831,d=new Bt({color:u,roughness:.4,metalness:.15,emissive:u,emissiveIntensity:.5}),p=new Bt({color:f,roughness:.4,metalness:.15,emissive:f,emissiveIntensity:.35});for(const _ of[-1,1]){const y=l.x+_*o,M=ge(y,l.z),E=new nt(new Xe(.55,.72,4.8,10),_<0?d:p);E.position.set(y,M+2.3,l.z),E.castShadow=!0,c.add(E);const T=new nt(new yn(.58,10,8),s.white);T.position.set(y,M+4.7,l.z),c.add(T);const x=new nt(new mi(.78,.12,6,14),s.white);x.rotation.x=Math.PI/2,x.position.set(y,M+1.2,l.z),c.add(x)}const g=jr(`GATE ${String(t+1).padStart(2,"0")}`,{width:768,height:160,bg:"#0a1624",bg2:"#143452",accent:t%2===0?"#16d6ff":"#ff7a1a",font:"italic 900 88px Arial Black, Arial, sans-serif",sub:"+4 SEC   +BOOST"}),S=new Bt({map:g,side:Ye,roughness:.6,emissive:16777215,emissiveMap:g,emissiveIntensity:.28}),m=new nt(new dn(o*2-.8,1.5),S);m.position.set(l.x,l.y+4.6,l.z),c.add(m);const h=new as({color:u,transparent:!0,opacity:.85,side:Ye,depthWrite:!1});for(let _=0;_<2;_++){const y=new nt(new dn(5.2,.5),h);y.rotation.x=-Math.PI/2;const M=l.z+1.6+_*1.1;y.position.set(l.x,ge(l.x,M)+.06,M),c.add(y)}return Jn(c,{name:"gate"}),i.add(c),{t:e,x:l.x,half:o,group:c,banner:m,collected:!1,index:t}}function Jv(i,t,e,n,s){const l=Je(e)+n,c=-(e-13/2),u=-(e+13/2),f=14,d=9,p=[],g=[],S=[],m=new $t("#fff8ec"),h=new $t("#d6e8ff"),_=new $t("#b9d4f2"),y=new $t;for(let k=0;k<=f;k++){const X=k/f,$=Kt(c,u,X),ot=Math.pow(X,1.28)*3;for(let Mt=0;Mt<=d;Mt++){const Q=Mt/d*2-1,Et=Math.abs(Q),Lt=l+Q*9.2*.5,ht=ge(Lt,$),St=ot*(1-.16*Et*Et),Ut=Math.pow(Et,3.2)*.95*Math.pow(X,1.45);p.push(Lt,ht+St+Ut,$),y.copy(m).lerp(h,Math.min(1,X*.75+Et*.25)),Et>.82&&y.lerp(_,.45),g.push(y.r,y.g,y.b)}}for(let k=0;k<f;k++)for(let X=0;X<d;X++){const $=k*(d+1)+X,ot=$+1,Mt=$+d+1,Q=Mt+1;S.push($,ot,Mt,ot,Q,Mt)}const M=p.length/3;for(let k=0;k<=f;k++){const X=k/f,$=Kt(c,u,X),ot=l-9.2*.5,Mt=l+9.2*.5;p.push(ot,ge(ot,$)-.06,$),p.push(Mt,ge(Mt,$)-.06,$),g.push(_.r,_.g,_.b,_.r,_.g,_.b)}for(let k=0;k<f;k++){const X=k*(d+1),$=X+d,ot=(k+1)*(d+1),Mt=ot+d,Q=M+k*2,Et=Q+1,Lt=M+(k+1)*2,ht=Lt+1;S.push(X,Q,ot,ot,Q,Lt),S.push($,Mt,Et,Mt,ht,Et)}const E=new Pe;E.setAttribute("position",new ve(p,3)),E.setAttribute("color",new ve(g,3)),E.setIndex(S),E.computeVertexNormals();const T=new Bt({vertexColors:!0,roughness:.78,metalness:0,side:Ye}),x=new nt(E,T);x.castShadow=!0,x.receiveShadow=!0,i.add(x);const b=new Ie,F=new Bt({color:16742938,roughness:.5,metalness:.2,emissive:16733440,emissiveIntensity:.25}),C=new Bt({color:2305080,roughness:.5,metalness:.5}),U=new Bt({color:16742938,side:Ye,roughness:.7}),P=new Bt({color:1496831,side:Ye,roughness:.7}),O=new nt(new se(9.2*.9,.15,.2),F);O.position.set(l,ge(l,u)+3+.1,u+.02),O.castShadow=!0,b.add(O);for(const k of[-1,1]){const X=l+k*5.05,$=u+.35,ot=ge(X,$),Mt=new nt(new Xe(.06,.08,2.5,6),C);Mt.position.set(X,ot+1.25,$),Mt.castShadow=!0,b.add(Mt);const Q=new nt(new dn(.95,.56),k<0?U:P);Q.position.set(X+k*-.5,ot+2.05,$),Q.rotation.y=Math.PI/2+.12,b.add(Q)}const D=jr("KICKER",{width:512,height:140,bg:"#ff7a1a",bg2:"#e14e00",fg:"#ffffff",accent:"#ffffff",font:"italic 900 84px Arial Black, Arial, sans-serif"}),L=l+9.2*.5+1.25,R=c+1,B=ge(L,R),Y=new nt(new dn(2.1,.6),new Bt({map:D,side:Ye,roughness:.7,emissive:16777215,emissiveMap:D,emissiveIntensity:.22}));Y.position.set(L,B+1.75,R),Y.rotation.y=-.2,b.add(Y);for(const k of[-.8,.8]){const X=new nt(new se(.07,1.7,.07),C);X.position.set(L+k*Math.cos(-.2),B+.85,R+k*Math.sin(.2)),b.add(X)}return Jn(b,{name:"kicker"}),i.add(b),{t:e,x:l,half:9.2*.46,width:9.2,length:13,lip:3,zLip:u,launchT:e+13/2-.9,group:b,index:t}}function Qv(i,t,e,n,s,r){const o=new Ie,a=e+n,l=.62,c=new Bt({color:t%2?16765503:16742938,roughness:.32,metalness:.75,emissive:t%2?4861952:4856832,emissiveIntensity:.35}),u=new Bt({color:2765631,roughness:.5,metalness:.7}),f=8,d=[];for(let E=0;E<=f;E++){const T=e+E/f*n,x=wi(T,s+Math.sin(T*.02+t)*.7);x.y+=l,d.push(new z(x.x,x.y,x.z))}const p=new fa(d),g=new nt(new qr(p,28,.085,7,!1),c);g.castShadow=!0,o.add(g);for(let E=0;E<f;E++){const T=d[E],x=d[E+1],b=T.clone().lerp(x,.5),F=T.distanceTo(x),C=new nt(new se(.16,.14,F+.04),c);if(C.position.copy(b),C.lookAt(x),C.castShadow=!0,o.add(C),E%2===0){const U=ge(b.x,b.z),P=new nt(new se(.13,l+.1,.13),u);P.position.set(b.x,U+l/2,b.z),P.castShadow=!0,o.add(P);const O=new nt(new se(.9,.1,.25),u);O.position.set(b.x,U+.05,b.z),o.add(O)}}const S=E=>Je(E)+s+Math.sin(E*.02+t)*.7,m=new Bt({color:16775404,roughness:.78,side:Ye});function h(E,T,x,b,F){const C=-E,U=-T,P=S(E),O=S(T),D=ge(P,C),L=ge(O,U),R=x*.5,B=[P-R,D+b,C,P+R,D+b,C,O-R,L+F,U,O+R,L+F,U,O-R,L-.05,U,O+R,L-.05,U],Y=[0,1,2,1,3,2,2,3,4,3,5,4,0,2,4,1,5,3],k=new Pe;k.setAttribute("position",new ve(B,3)),k.setIndex(Y),k.computeVertexNormals();const X=new nt(k,m);X.castShadow=!0,X.receiveShadow=!0,o.add(X)}h(e-2.3,e+.1,1.9,.06,l+.03),h(a-.1,a+2.4,1.9,l+.03,.05);const _=jr("RAIL",{width:512,height:140,bg:"#0b1522",bg2:"#1d3a57",fg:"#ffd23f",accent:"#ffd23f",font:"italic 900 88px Arial Black, Arial, sans-serif"}),y=new nt(new dn(1.65,.46),new Bt({map:_,side:Ye,roughness:.6,emissive:16777215,emissiveMap:_,emissiveIntensity:.22})),M=wi(e-5.2,s+2.3);y.position.set(M.x,M.y+1.45,M.z),y.rotation.y=.22,o.add(y);for(const E of[-.65,.65]){const T=new nt(new se(.06,1.35,.06),u);T.position.set(M.x+E,M.y+.68,M.z),o.add(T)}return Jn(o,{name:"rail"}),i.add(o),{tStart:e,tEnd:e+n,lateral:s,height:l,group:o,index:t,xAt:S}}function jv(i){const e=ln===2?-(Ze(2226)+21):-43,n=wi(2226,e),s=new Ie,r=new Bt({color:8013095,roughness:.85}),o=new Bt({color:3810584,roughness:.9}),a=new Bt({color:8160140,roughness:.95}),l=new Bt({color:16120319,roughness:.8}),c=new Bt({color:16762478,emissive:16753978,emissiveIntensity:1.7,roughness:.25}),u=new Bt({color:3023388,roughness:.8}),f=new nt(new se(20,2.2,12),a);f.position.y=1.1,f.castShadow=!0,f.receiveShadow=!0,s.add(f);const d=new nt(new se(18,6.2,10),r);d.position.y=5,d.castShadow=!0,d.receiveShadow=!0,s.add(d);const p=new nt(new se(19.4,.3,2.2),o);p.position.set(0,5.4,6),s.add(p);for(let P=-9;P<=9;P+=1.5){const O=new nt(new se(.12,1.1,.12),o);O.position.set(P,6,7),s.add(O)}const g=new nt(new se(19,.14,.14),o);g.position.set(0,6.55,7),s.add(g);const S=new da;S.moveTo(-12,0),S.lineTo(12,0),S.lineTo(0,5.2),S.closePath();const m=new Xr(S,{depth:16,bevelEnabled:!1});m.translate(0,0,-8);const h=new nt(m,u);h.position.set(0,8.1,0),h.castShadow=!0,s.add(h);const _=new da;_.moveTo(-12.6,.2),_.lineTo(12.6,.2),_.lineTo(0,5.6),_.closePath();const y=new Xr(_,{depth:16.8,bevelEnabled:!1});y.translate(0,0,-8.4);const M=new nt(y,l);M.position.set(0,8.5,0),M.scale.set(1.01,.42,1.01),M.castShadow=!0,s.add(M);const E=new nt(new se(1.4,5.5,1.4),a);E.position.set(6,11.4,-1.5),E.castShadow=!0,s.add(E);const T=new nt(new yn(1,8,8),new as({color:14674162,transparent:!0,opacity:.25,depthWrite:!1}));T.position.set(6.3,14.7,-1.5),s.add(T);const x=new dn(2.2,2.8);for(let P=-6.4;P<=6.4;P+=3.2){const O=new nt(x,c);O.position.set(P,4.4,5.08),s.add(O);const D=new nt(new dn(1.8,1.3),c);D.position.set(P,8,5.05),s.add(D);for(const L of[-1.35,1.35]){const R=new nt(new se(.35,3,.12),o);R.position.set(P+L,4.4,5.1),s.add(R)}}const b=new nt(new se(2.6,3.8,.25),o);b.position.set(0,3.1,5.15),s.add(b);const F=new n0(16757854,90,36,2);F.position.set(0,6,8.5),s.add(F);const C=new nt(new se(20,.5,6),r);C.position.set(0,1.5,9),C.receiveShadow=!0,s.add(C);const U=ge(n.x,n.z);return s.position.set(n.x,U-.8,n.z),s.rotation.y=.72,s.scale.setScalar(1.12),Jn(s,{name:"lodge"}),i.add(s),s}function tM(i){const t=new Ie,e=Cs(5521),n=[new Bt({color:16738842,roughness:.65}),new Bt({color:1740768,roughness:.65})],s=new Bt({color:16054783,roughness:.8}),r=new Bt({color:2239286,roughness:.7}),o=[16734762,1496831,16765503,3073702,16727435,16054783,9399295,1740768],a=[14856588,13011551,9263675,15780264],l=o.map(h=>new Bt({color:h,roughness:.75})),c=o.map(h=>new Bt({color:h,roughness:.7})),u=[1778480,2963012].map(h=>new Bt({color:h,roughness:.85})),f=a.map(h=>new Bt({color:h,roughness:.8}));for(let h=Ce-42;h<=Ce+34;h+=3.4)for(const _ of[-1,1]){if(_>0&&h>Ce-78&&h<Ce+6)continue;const y=Ze(h),M=wi(h,_*(y+1.7)),E=new nt(new se(.24,.86,3.1),n[Math.round(h/3.4)%2===0?0:1]);E.position.set(M.x,M.y+.5,M.z),E.rotation.y=Math.atan2(Je(h+1)-Je(h-1),2),E.castShadow=!0,t.add(E);const T=new nt(new se(.32,.09,3.12),s);T.position.set(M.x,M.y+.97,M.z),T.rotation.y=E.rotation.y,t.add(T)}const d=new es(.22,.46,3,7),p=new yn(.16,8,7),g=new se(.36,.62,.3),S=new es(.06,.34,3,5);for(let h=0;h<34;h++){const _=h%2===0?-1:1,y=Ce-38+e()*66;if(_>0&&y<Ce+5)continue;const M=Ze(y),E=_*(M+3.1+e()*3.8),T=wi(y,E),x=new Ie,b=l[Math.floor(e()*l.length)],F=u[e()<.5?0:1],C=f[Math.floor(e()*f.length)],U=new nt(g,F);U.position.y=.36,x.add(U);const P=new nt(d,b);P.position.y=1.08,P.castShadow=!0,x.add(P);const O=new nt(p,e()<.55?c[Math.floor(e()*c.length)]:C);if(O.position.y=1.66,x.add(O),e()<.55)for(const R of[-1,1]){const B=new nt(S,b);B.position.set(R*.28,1.55+e()*.1,0),B.rotation.z=R*(.45+e()*.35),x.add(B)}x.position.set(T.x,T.y-.05,T.z),x.rotation.y=_>0?-Math.PI/2+(e()-.5)*.5:Math.PI/2+(e()-.5)*.5;const L=.9+e()*.22;x.scale.setScalar(L),t.add(x)}const m=[new Bt({color:16738842,roughness:.65,side:Ye,emissive:4856320,emissiveIntensity:.25}),new Bt({color:1496831,roughness:.65,side:Ye,emissive:14922,emissiveIntensity:.25})];for(let h=Ce-46;h<=Ce+38;h+=9.5)for(const _ of[-1,1]){if(_>0&&h<Ce+5)continue;const y=Ze(h),M=wi(h,_*(y+3.6)),E=new nt(new Xe(.045,.06,4.6,6),r);E.position.set(M.x,M.y+2.3,M.z),E.castShadow=!0,t.add(E);const T=new nt(new dn(.72,2.1),m[Math.round(h/9.5)%2===0?0:1]);T.position.set(M.x+_*.36,M.y+3.4,M.z),T.rotation.y=_*.25,t.add(T)}return Jn(t,{name:"finish-village"}),i.add(t),t}function ko(i,t,e,n){const s=wi(t,e*(Ze(t)+2.7)),r=new Ie,o=new nt(new Xe(.5,.68,1.4,8),n.dark);o.position.y=.7,r.add(o);const a=new nt(new Xe(.18,.23,2.8,8),n.steel);a.position.y=2.4,r.add(a);const l=new nt(new Xe(.42,.56,2.5,10),n.white);l.rotation.z=.85,l.position.set(.75,4.05,0),l.castShadow=!0,r.add(l);const c=new nt(new mi(.58,.11,6,12),n.orange);c.rotation.y=Math.PI/2,c.rotation.z=.85,c.position.set(1.78,4.98,0),r.add(c);const u=new as({color:15398143,transparent:!0,opacity:.32,depthWrite:!1});for(let f=0;f<5;f++){const d=new nt(new yn(.55+f*.28,8,6),u);d.position.set(2.2+f*1.15,5.2+f*.42+Math.sin(f*1.7)*.3,Math.sin(f*2.1)*.6),d.scale.set(1.3,.85,1.1),r.add(d)}return r.position.set(s.x,s.y,s.z),r.rotation.y=e>0?Math.PI:0,r.scale.setScalar(1.22),Jn(r,{name:"snow-gun"}),i.add(r),r}function eM(i){const t=new Ie,e=new Bt({color:16742938,roughness:.55}),n=new Bt({color:1736660,roughness:.55}),s=new Bt({color:16777215,roughness:.4,emissive:2241348,emissiveIntensity:.2}),r=new Bt({color:16742938,side:Ye,roughness:.75}),o=new Bt({color:1740768,side:Ye,roughness:.75}),a=new Xe(.055,.075,2.2,6),l=new yn(.11,8,6),c=new dn(.95,.55);for(let u=24;u<Ce-10;u+=28)for(const f of[-1,1]){const d=Ze(u),p=f*(d-1.2),g=wi(u,p),S=f<0?e:n,m=new nt(a,S);m.position.set(g.x,g.y+1.05,g.z),m.castShadow=!0,t.add(m);const h=new nt(l,s);if(h.position.set(g.x,g.y+2.2,g.z),t.add(h),Math.round(u/28)%2===0){const _=new nt(c,f<0?r:o);_.position.set(g.x-f*.45,g.y+1.75,g.z),_.rotation.y=.15*f,t.add(_)}}return Jn(t,{name:"piste-markers"}),i.add(t),t}function nM(i){const t=new Ie,e=new Bt({color:2765631,roughness:.5,metalness:.6}),n=ln===2?[{t:150,side:1,text:"AVALANCHE FACE",sub:"EXPERT DESCENT",accent:"#ff7a1a",bg:"#0b1522"},{t:620,side:-1,text:"FROSTBITE",sub:"ENERGY",accent:"#16d6ff",bg:"#071b2e"},{t:ma-34,side:1,text:"NATURAL ROLLER",sub:"POP IT",accent:"#16d6ff",bg:"#071b2e"},{t:ya-46,side:-1,text:"AVALANCHE FACE",sub:"45%  •  200 M",accent:"#ff7a1a",bg:"#2a0f05"},{t:zc+32,side:1,text:"FLAT RUNOUT",sub:"HOLD YOUR LINE",accent:"#16d6ff",bg:"#071b2e"},{t:1980,side:-1,text:"FINAL PUSH",sub:"FINISH 400M",accent:"#ff7a1a",bg:"#0b1522"}]:[{t:150,side:1,text:"APEX DESCENT",sub:"ALPINE FREERIDE",accent:"#ff7a1a",bg:"#0b1522"},{t:620,side:-1,text:"FROSTBITE",sub:"ENERGY",accent:"#16d6ff",bg:"#071b2e"},{t:1080,side:1,text:"SUMMIT CO.",sub:"EST. 1987",accent:"#ffd23f",bg:"#16202c"},{t:1560,side:-1,text:"AVALANCHE",sub:"BOARDS",accent:"#ff3d8b",bg:"#1b0c1c"},{t:1980,side:1,text:"FINAL PUSH",sub:"FINISH 400M",accent:"#ff7a1a",bg:"#0b1522"}];for(const s of n){const r=Ze(s.t),o=wi(s.t,s.side*(r+2.6)),a=jr(s.text,{width:1024,height:256,bg:s.bg,bg2:"#16324e",accent:s.accent,sub:s.sub,font:"italic 900 100px Arial Black, Arial, sans-serif"}),l=new Bt({map:a,side:Ye,roughness:.7,emissive:16777215,emissiveMap:a,emissiveIntensity:.12}),c=new nt(new dn(5.2,1.4),l),u=s.side>0?-.5:.5;c.position.set(o.x,o.y+2.55,o.z),c.rotation.y=u,t.add(c);for(const f of[-1,1]){const d=Math.cos(u)*f*2.55,p=-Math.sin(u)*f*2.55,g=new nt(new Xe(.06,.08,3.5,6),e);g.position.set(o.x+d,o.y+1.7,o.z+p),g.castShadow=!0,t.add(g)}}return Jn(t,{name:"banners"}),i.add(t),t}function iM(i){const t={white:new Bt({color:16186111,roughness:.75}),dark:new Bt({color:2436407,roughness:.55,metalness:.45}),steel:new Bt({color:11056322,roughness:.45,metalness:.7}),orange:new Bt({color:16742938,roughness:.5,metalness:.2})},e=pf(i,64,{title:kn.id===2?kn.name:"APEX DESCENT",sub:kn.startSub,accent:"#ff7a1a"}),n=pf(i,Ce,{title:"FINISH",sub:`${kn.id===2?kn.name:"APEX DESCENT"}  •  2,210 M`,accent:"#16d6ff"}),s=$v();s.wrapS=js;const r=new Bt({map:s,roughness:.7,side:Ye,transparent:!0,opacity:.92}),o=new nt(new dn(Ze(Ce)*2,4.5),r),a=ge(Je(Ce),-Ce);o.rotation.x=-Math.PI/2,o.position.set(Je(Ce),a+.07,-Ce),i.add(o);const c=[[280,2],[560,-3],[860,3],[1180,-2],[1490,2],[1780,-2],[2040,1]].map(([S,m],h)=>Zv(i,h,S,m,t)),f=(ln===2?[]:[[330,-4],[720,5],[1120,-3],[1510,4],[1860,-2],[2085,3]]).map(([S,m],h)=>Jv(i,h,S,m)),p=(ln===2?[[470,15,-2.2],[900,16,2.2],[1320,18,-1.8],[1700,16,2.2],[1960,14,-1.8]]:[[470,15,7],[900,16,-8],[1320,18,6],[1700,16,-7],[1960,14,4]]).map(([S,m,h],_)=>Qv(i,_,S,m,h));jv(i),tM(i),eM(i),nM(i);const g=[ko(i,210,-1,t),ko(i,760,1,t),ko(i,1280,-1,t),ko(i,1760,1,t)];return{gates:c,kickers:f,rails:p,guns:g,startArch:e,finishArch:n,finishStrip:o}}const jn={jacket:16734762,jacketDark:1844789,jacketTrim:16765503,pants:1712688,pantsLight:2766408,boots:15331061,bootDark:1777705,gloves:1448481,helmet:15988735,helmetAccent:1627647,scarf:1627647,skin:14262394};function sM(){const i=document.createElement("canvas");i.width=256,i.height=1024;const t=i.getContext("2d"),e=t.createLinearGradient(0,0,256,1024);e.addColorStop(0,"#ff7a2a"),e.addColorStop(.42,"#ff4a1f"),e.addColorStop(.72,"#ff6a2a"),e.addColorStop(1,"#e23416"),t.fillStyle=e,t.fillRect(0,0,256,1024),t.fillStyle="#fff3df",t.beginPath(),t.moveTo(0,430),t.lineTo(156,248),t.lineTo(112,482),t.lineTo(256,300),t.lineTo(256,398),t.lineTo(118,572),t.lineTo(160,360),t.closePath(),t.fill(),t.fillStyle="#0ec9f2",t.beginPath(),t.moveTo(0,742),t.lineTo(172,568),t.lineTo(132,772),t.lineTo(256,606),t.lineTo(256,678),t.lineTo(118,842),t.lineTo(160,660),t.closePath(),t.fill(),t.fillStyle="#10203a",t.fillRect(0,0,256,46),t.fillRect(0,978,256,46);for(let s=0;s<120;s++)t.fillStyle=`rgba(255,255,255,${.08+Math.random()*.16})`,t.fillRect(Math.random()*256,46+Math.random()*930,2+Math.random()*16,1+Math.random()*2);t.save(),t.translate(128,520),t.rotate(-Math.PI/2),t.fillStyle="#ffffff",t.font="italic 900 90px Arial Black, Arial, sans-serif",t.textAlign="center",t.textBaseline="middle",t.shadowColor="rgba(70,15,0,0.45)",t.shadowBlur=10,t.fillText("APEX",0,0),t.shadowBlur=0,t.fillStyle="#10203a",t.font="italic 900 40px Arial, sans-serif",t.fillText("FREERIDE",0,68),t.restore(),t.fillStyle="#f5f9ff",t.fillRect(96,14,64,20),t.fillRect(96,990,64,20);const n=new Zn(i);return n.colorSpace=en,n.anisotropy=8,n}function rM(){const i=document.createElement("canvas");i.width=256,i.height=320;const t=i.getContext("2d"),e=t.createLinearGradient(0,0,0,320);e.addColorStop(0,"#ff6a33"),e.addColorStop(1,"#e63d18"),t.fillStyle=e,t.fillRect(0,0,256,320),t.fillStyle="#1c2635",t.beginPath(),t.moveTo(0,280),t.lineTo(256,160),t.lineTo(256,205),t.lineTo(0,320),t.closePath(),t.fill(),t.fillStyle="#ffd23f",t.beginPath(),t.moveTo(0,260),t.lineTo(256,142),t.lineTo(256,158),t.lineTo(0,278),t.closePath(),t.fill(),t.fillStyle="#ffffff",t.font="italic 900 132px Arial Black, Arial, sans-serif",t.textAlign="center",t.textBaseline="middle",t.shadowColor="rgba(0,0,0,0.35)",t.shadowBlur=8,t.fillText("07",128,128),t.shadowBlur=0,t.fillStyle="#fff5df",t.font="italic 900 28px Arial, sans-serif",t.fillText("APEX DESCENT",128,214);const n=new Zn(i);return n.colorSpace=en,n.anisotropy=4,n}function oM(){const n=new da;n.moveTo(-.34/2+.03,-1.7/2+.2),n.quadraticCurveTo(-.34/2,-1.7/2+.02,0,-1.7/2),n.quadraticCurveTo(.34/2,-1.7/2+.02,.34/2-.03,-1.7/2+.2),n.lineTo(.34/2-.015,0),n.lineTo(.34/2-.03,1.7/2-.2),n.quadraticCurveTo(.34/2,1.7/2-.02,0,1.7/2),n.quadraticCurveTo(-.34/2,1.7/2-.02,-.34/2+.03,1.7/2-.2),n.lineTo(-.34/2+.015,0),n.closePath();const s=new Xr(n,{depth:.034,bevelEnabled:!0,bevelThickness:.008,bevelSize:.008,bevelSegments:2,curveSegments:8});s.rotateX(Math.PI/2),s.translate(0,.042,0);const r=s.attributes.uv;for(let o=0;o<r.count;o++){const a=r.getX(o),l=r.getY(o);r.setXY(o,Zt((a+.34/2)/.34,0,1),Zt((l+1.7/2)/1.7,0,1))}return r.needsUpdate=!0,s.computeVertexNormals(),s}function mf(i,t){return new Xe(i,t,1,9,1)}function aM(i){const t=new Ie;t.name="rider";const e=new Ie;e.name="rider-rig",t.add(e);const n=new Bt({color:jn.jacket,roughness:.68,metalness:.02}),s=new Bt({color:jn.jacketDark,roughness:.7}),r=new Bt({color:jn.pants,roughness:.8}),o=new Bt({color:jn.pantsLight,roughness:.8}),a=new Bt({color:jn.boots,roughness:.55}),l=new Bt({color:jn.bootDark,roughness:.6}),c=new Bt({color:jn.gloves,roughness:.65}),u=new Bt({color:jn.helmet,roughness:.35,metalness:.1}),f=new Bt({color:jn.helmetAccent,roughness:.4,metalness:.1,emissive:674394,emissiveIntensity:.3}),d=new Bt({color:jn.jacketTrim,roughness:.5}),p=new Bt({color:jn.skin,roughness:.75}),g=new Bt({color:658706,roughness:.45,metalness:.3}),S=sM(),m=new Bt({map:S,roughness:.3,metalness:.15,envMapIntensity:1}),h=new Bt({color:16770760,roughness:.38,metalness:.25}),_=new nt(oM(),[m,h]);_.castShadow=!0,_.receiveShadow=!0,e.add(_);const y=[-.28,.27],M=.115;for(let et=0;et<2;et++){const mt=y[et],yt=new nt(new se(.27,.035,.36),g);yt.position.set(0,.085,mt),yt.castShadow=!0,e.add(yt);const wt=new nt(new se(.24,.32,.05),g);wt.position.set(0,.23,mt+.16),wt.rotation.x=-.16,wt.castShadow=!0,e.add(wt);const Yt=new Ie,te=new nt(new es(.095,.17,4,10),a);te.rotation.x=Math.PI/2,te.scale.set(1.05,1,.95),te.position.set(0,.1,0),te.castShadow=!0,Yt.add(te);const pt=new nt(new yn(.092,10,8),l);pt.position.set(0,.075,-.16),pt.scale.set(1.05,.75,1.1),Yt.add(pt);const it=new nt(new se(.25,.055,.07),f);it.position.set(0,.16,-.09),Yt.add(it);const Rt=new nt(new se(.25,.055,.07),f);Rt.position.set(0,.19,.06),Yt.add(Rt),Yt.position.set(0,M,mt),Yt.rotation.y=et===0?-.22:.22,e.add(Yt)}const E=.46,T=.46,x=mf(.105,.085),b=mf(.085,.07),F=new nt(x,r),C=new nt(x,r),U=new nt(b,r),P=new nt(b,r);for(const et of[F,C,U,P])et.castShadow=!0,e.add(et);const O=new nt(new yn(.09,10,8),o),D=new nt(new yn(.09,10,8),o);O.castShadow=D.castShadow=!0,e.add(O,D);const L=new Ie;L.name="torso",e.add(L);const R=new Xe(.245,.2,.62,12,2);R.scale(1.08,1,.74);const B=new nt(R,n);B.position.y=.3,B.castShadow=!0,L.add(B);const Y=new nt(new yn(.275,14,10),n);Y.scale.set(1.18,.64,.78),Y.position.y=.55,Y.castShadow=!0,L.add(Y);const k=new nt(new Xe(.205,.215,.12,12),s);k.scale.z=.75,k.position.y=0,L.add(k);const X=rM(),$=new Bt({map:X,roughness:.65}),ot=new nt(new dn(.39,.48),$);ot.position.set(0,.34,.182),ot.rotation.x=.02,L.add(ot);const Mt=new nt(new mi(.155,.055,8,18),s);Mt.rotation.x=Math.PI/2,Mt.position.y=.64,Mt.scale.z=.85,L.add(Mt);const Q=new Bt({color:jn.scarf,roughness:.7,side:Ye}),Et=new nt(new mi(.165,.05,8,18),Q);Et.rotation.x=Math.PI/2,Et.position.set(0,.67,.01),Et.scale.z=.9,L.add(Et);const Lt=[];for(let et=0;et<3;et++){const mt=new nt(new dn(.115,.26),Q);mt.castShadow=!0,L.add(mt),Lt.push(mt)}const ht=new Ie;ht.position.y=.83,L.add(ht);const St=new nt(new yn(.148,18,14),u);St.scale.set(1,1.04,1.08),St.position.y=.075,St.castShadow=!0,ht.add(St);const Ut=new nt(new mi(.142,.02,6,20,Math.PI),f);Ut.rotation.set(0,Math.PI/2,0),Ut.position.set(0,.085,0),ht.add(Ut);for(let et=-1;et<=1;et++){const mt=new nt(new se(.04,.02,.12),g);mt.position.set(et*.058,.2,0),ht.add(mt)}const re=new nt(new mi(.148,.026,6,20,Math.PI),f);re.rotation.set(0,0,0),re.position.set(0,.095,0),ht.add(re);const qt=new nt(new Xe(.07,.08,.13,8),p);qt.position.y=-.01,ht.add(qt);const ae=new nt(new se(.225,.09,.06),f);ae.position.set(0,.085,-.132),ht.add(ae);const gt=new nt(new se(.185,.065,.03),new Bt({color:16747050,roughness:.1,metalness:.8,emissive:5578752,emissiveIntensity:.4}));gt.position.set(0,.085,-.158),ht.add(gt);function J(et){const mt=new Ie;mt.position.set(et*.265,.52,0),L.add(mt);const yt=new Ie;mt.add(yt);const wt=new nt(new es(.078,.2,4,8),n);wt.position.y=-.16,wt.castShadow=!0,yt.add(wt);const Yt=new nt(new yn(.095,10,8),s);Yt.scale.set(1,.85,.9),yt.add(Yt);const te=new Ie;te.position.y=-.32,yt.add(te);const pt=new nt(new es(.068,.18,4,8),s);pt.position.y=-.14,pt.castShadow=!0,te.add(pt);const it=new nt(new Xe(.074,.074,.06,8),d);it.position.y=-.25,te.add(it);const Rt=new nt(new yn(.082,10,8),c);return Rt.scale.set(.95,1.15,.9),Rt.position.y=-.33,Rt.castShadow=!0,te.add(Rt),{arm:mt,upper:yt,fore:te,side:et}}const rt=J(-1),xt=J(1),Pt=new nt(new se(.05,.09,.02),d);Pt.position.set(0,.6,.2),L.add(Pt);const Ct=new z(0,1,0),Xt=new z,Ot=new z,V=new z,H=new z,W=new z;function I(et,mt,yt){Xt.copy(yt).sub(mt);const wt=Xt.length();W.copy(mt).addScaledVector(Xt,.5),et.position.copy(W),Xt.normalize(),et.quaternion.setFromUnitVectors(Ct,Xt),et.scale.set(1,wt,1)}function ct(et,mt,yt,wt,Yt,te){Xt.copy(mt).sub(et);let pt=Xt.length();const it=E+T-.005;pt>it&&(Xt.multiplyScalar(it/pt),mt.copy(et).add(Xt),pt=it),Xt.normalize();const Rt=(E*E-T*T+pt*pt)/(2*pt),ft=Math.sqrt(Math.max(0,E*E-Rt*Rt));Ot.copy(te),Ot.addScaledVector(Xt,-Ot.dot(Xt)),Ot.lengthSq()<1e-5&&Ot.set(1,0,0),Ot.normalize(),V.copy(et).addScaledVector(Xt,Rt).addScaledVector(Ot,ft),I(yt,et,V),I(wt,V,mt),Yt.position.copy(V)}const at=new z,At=new z,st=new z,zt=new z,Gt=new z,Vt=new z,N=new bi,w=new bi,Z=new bi,Tt=new bi,_t=new z(0,-1,0);function Nt(et,mt,yt,wt,Yt,te){at.set(mt*.265,.52,0),Tt.copy(L.quaternion).invert(),At.set(yt,wt,Yt).sub(L.position).applyQuaternion(Tt),st.copy(At).sub(at);let Rt=st.length();const ft=.32+.34-.004;if(Rt>ft&&(st.multiplyScalar(ft/Rt),At.copy(at).add(st),Rt=ft),Rt<.06)return;st.normalize();const jt=(.32*.32-.34*.34+Rt*Rt)/(2*Rt),fe=Math.sqrt(Math.max(0,.32*.32-jt*jt));zt.set(mt*1,.3,.55),zt.addScaledVector(st,-zt.dot(st)),zt.lengthSq()<1e-5&&zt.set(mt,0,.5),zt.normalize(),Gt.copy(at).addScaledVector(st,jt).addScaledVector(zt,fe),Vt.copy(Gt).sub(at).normalize(),w.setFromUnitVectors(_t,Vt),N.copy(et.upper.quaternion),et.upper.quaternion.copy(N).slerp(w,te),Vt.copy(At).sub(Gt).normalize(),Tt.copy(w).invert(),Vt.applyQuaternion(Tt),Z.setFromUnitVectors(_t,Vt),N.copy(et.fore.quaternion),et.fore.quaternion.copy(N).slerp(Z,te)}const lt={lean:0,crouch:.35,twist:0,time:0,grab:0,tuck:0,bail:0,landSquash:0},ut=new z,dt=new z,kt=new z,G=new z(1,.15,0);function vt(et,mt,yt){lt.time=mt;const wt=yt.steer||0,Yt=Zt((yt.speed||0)/40,0,1.4),te=!!yt.airborne,pt=yt.grab||0,it=yt.boost?1:0,Rt=yt.bail||0,ft=!!yt.grinding,jt=te&&Math.abs(yt.flipAngle||0)>.35&&Math.abs(yt.flipAngle||0)<5.6,fe=te?wt*.22:-wt*(.62+Yt*.14);lt.lean=ue(lt.lean,fe,9,et);const ye=te?jt?.95:.64:ft?.82:it?.96:.52+Math.abs(wt)*.2+(yt.braking?.14:0);lt.crouch=ue(lt.crouch,ye,8,et),lt.grab=ue(lt.grab,pt,11,et),lt.tuck=ue(lt.tuck,it,9,et),lt.bail=ue(lt.bail,Rt,9,et),lt.landSquash=ue(lt.landSquash,yt.landPulse||0,10,et);const Oe=te?-wt*.38:-wt*.42;lt.twist=ue(lt.twist,Oe,7,et);const ke=yt.groundPitch||0,sn=yt.flipAngle||0,wn=lt.grab?(pt===1?.28:-.28)*lt.grab:0,je=lt.bail>.02;e.rotation.x=ke+sn+(yt.bailSpin||0),e.rotation.z=lt.lean+(te?-wt*.2:0)+wn+(je?lt.bail*.9*Math.sin(mt*6.5):0),e.rotation.y=(yt.boardYaw||0)+(te?.08:.17)-wt*.06+(je?lt.bail*.7*Math.sin(mt*4.1):0);const Fe=te?0:Math.abs(wt)*.045+lt.landSquash*.06;e.position.y=.02-Fe+Math.sin(mt*9)*.005*Yt+(je?lt.bail*.42:0),e.position.x=yt.carveShift||0;const Be=Kt(1.04,.66,Zt(lt.crouch,0,1))-lt.landSquash*.26+(te?.02:0)-lt.grab*.26-lt.bail*.1,Re=Kt(-.02,.06,lt.crouch)+lt.grab*.08,Me=-wt*.2-lt.grab*.05+Math.sin(mt*2.1)*.012;ut.set(Me,Be,Re),L.position.copy(ut),L.rotation.set(-(Kt(.18,.42,lt.crouch)+lt.tuck*.18+lt.grab*.86+(jt?.32:0)+lt.landSquash*.2+lt.bail*.45),-.42+lt.twist-lt.grab*.18,-lt.lean*.3+Math.sin(mt*2.2)*.015),L.position.y+=Math.sin(mt*8.5)*.008*Yt;const Ve=-wt*.05;dt.set(Ve,M+.02,y[0]),kt.set(Ve,M+.02,y[1]),pt===1&&(dt.y+=.04),pt===2&&(kt.y+=.04);const pn=H.set(Me-.105,Be-.02,Re-.02);ct(pn,dt,F,U,O,G);const Nn=new z(Me+.105,Be-.02,Re+.02);ct(Nn,kt,C,P,D,G);const En=Math.sin(mt*2.4)*.05+wt*.12;let Ke=-.72,Ge=.72,Wt=.2+En,oe=.2-En,ce=-.55,xe=.55,be=.95,A=.95;if(!te&&!ft&&Math.abs(wt)>.05){const K=Zt(Math.abs(wt)*1.25,0,1);wt>0?(Ge=Kt(Ge,.26,K),oe=Kt(oe,.58,K),xe=Kt(xe,-.12,K),A=Kt(A,1.28,K),Ke=Kt(Ke,-1.38,K),Wt=Kt(Wt,-.16,K),ce=Kt(ce,-.32,K),be=Kt(be,.42,K)):(Ke=Kt(Ke,-.26,K),Wt=Kt(Wt,.58,K),ce=Kt(ce,.12,K),be=Kt(be,1.28,K),Ge=Kt(Ge,1.38,K),oe=Kt(oe,-.16,K),xe=Kt(xe,.32,K),A=Kt(A,.42,K))}te&&(Ke=-1.2,Ge=1.2,Wt=.12,oe=.12,ce=-.5,xe=.5,be=.8,A=.8),jt&&(Ke=.16,Ge=-.16,Wt=1.22,oe=1.22,ce=-1,xe=1,be=1.42,A=1.42),it>.05&&(Ke=Kt(Ke,.22,it),Ge=Kt(Ge,-.22,it),Wt=Kt(Wt,1.28,it),oe=Kt(oe,1.28,it),ce=Kt(ce,-1.12,it),xe=Kt(xe,1.12,it),be=Kt(be,1.5,it),A=Kt(A,1.5,it)),pt>.05&&(pt===1?(Ge=Kt(Ge,.1,pt),oe=Kt(oe,.48,pt),xe=Kt(xe,.04,pt),A=Kt(A,.62,pt),Ke=Kt(Ke,-1.9,pt),Wt=Kt(Wt,.12,pt),ce=Kt(ce,-.22,pt),be=Kt(be,.28,pt)):(Ke=Kt(Ke,-.1,pt),Wt=Kt(Wt,.48,pt),ce=Kt(ce,-.04,pt),be=Kt(be,.62,pt),Ge=Kt(Ge,1.9,pt),oe=Kt(oe,.12,pt),xe=Kt(xe,.22,pt),A=Kt(A,.28,pt))),lt.bail>.02&&(Ke=Kt(Ke,-2.45,lt.bail),Ge=Kt(Ge,2.45,lt.bail),Wt=Kt(Wt,.35+Math.sin(mt*19)*.55,lt.bail),oe=Kt(oe,-.35+Math.cos(mt*17)*.55,lt.bail),ce=Kt(ce,-.2+Math.sin(mt*15)*.5,lt.bail),xe=Kt(xe,.2+Math.cos(mt*14)*.5,lt.bail),be=Kt(be,.3,lt.bail),A=Kt(A,.3,lt.bail)),Ke+=Math.sin(mt*5.2)*.025*(.5+Yt),Ge+=Math.cos(mt*4.8)*.025*(.5+Yt),rt.upper.rotation.set(Wt,0,Ke),xt.upper.rotation.set(oe,0,Ge),rt.fore.rotation.set(be,0,ce),xt.fore.rotation.set(A,0,xe),lt.grab>.05&&(pt===1?Nt(xt,1,.16,.16,-.18,lt.grab):pt===2&&Nt(rt,-1,-.12,.16,-.02,lt.grab)),ht.rotation.set(.2+Math.sin(mt*2)*.02-lt.grab*.12,-lt.twist*.65+wt*.32,lt.lean*.25);const q=.6+Yt*1.2;for(let K=0;K<Lt.length;K++){const j=Lt[K],tt=K/Lt.length,Dt=Math.sin(mt*(7+Yt*5)-K*1.2)*.16;j.position.set(.06+Math.sin(mt*5+K)*.03+Dt*.35,.58-K*.16+Math.cos(mt*6.5+K*.8)*.045*q,.22+K*.15+tt*.06+Math.sin(mt*4+K)*.02),j.rotation.set(-.55-K*.18+Dt*.45,.15+Math.sin(mt*3+K)*.2,Dt*.7)}}return i.add(t),{root:t,rig:e,board:_,torso:L,head:ht,update:vt,setVisible(et){t.visible=et}}}const In=2300,gn=600,Di=180,vi=420,gs=52,Ni=gs*.5,fl=4;function lM(){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d"),n=e.createRadialGradient(128*.5,128*.5,0,128*.5,128*.5,128*.5);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.28,"rgba(252,254,255,0.95)"),n.addColorStop(.52,"rgba(222,235,252,0.74)"),n.addColorStop(.72,"rgba(176,203,236,0.42)"),n.addColorStop(.88,"rgba(150,182,222,0.14)"),n.addColorStop(1,"rgba(150,182,222,0)"),e.fillStyle=n,e.fillRect(0,0,128,128);const s=new Zn(t);return s.minFilter=fn,s.magFilter=fn,s.generateMipmaps=!1,s.colorSpace=en,s}function cM(){const t=document.createElement("canvas");t.width=t.height=64;const e=t.getContext("2d"),n=e.createRadialGradient(64*.5,64*.5,0,64*.5,64*.5,64*.5);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.22,"rgba(255,255,255,0.95)"),n.addColorStop(.5,"rgba(255,255,255,0.42)"),n.addColorStop(.8,"rgba(255,255,255,0.08)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,64,64);const s=new Zn(t);return s.minFilter=fn,s.magFilter=fn,s.generateMipmaps=!1,s}function uM(){const t=document.createElement("canvas");t.width=t.height=256;const e=t.getContext("2d"),n=e.createRadialGradient(256*.5,256*.5,0,256*.5,256*.5,256*.5);n.addColorStop(0,"rgba(120,150,190,0)"),n.addColorStop(.42,"rgba(120,150,190,0)"),n.addColorStop(.58,"rgba(104,140,188,0.34)"),n.addColorStop(.7,"rgba(238,246,255,0.95)"),n.addColorStop(.8,"rgba(255,255,255,0.92)"),n.addColorStop(.88,"rgba(112,146,192,0.62)"),n.addColorStop(.96,"rgba(96,130,178,0.16)"),n.addColorStop(1,"rgba(96,130,178,0)"),e.fillStyle=n,e.fillRect(0,0,256,256);const s=new Zn(t);return s.minFilter=fn,s.magFilter=fn,s.generateMipmaps=!1,s.colorSpace=en,s}const fM=`
  attribute float aSize;
  attribute float aAlpha;
  attribute vec3 aColor;
  uniform float uScale;
  uniform float uMaxSize;
  uniform float uNearFade;
  varying float vAlpha;
  varying vec3 vColor;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
    float dist = max(-mv.z, 0.35);
    gl_PointSize = min(aSize * uScale / dist, uMaxSize);
    float nearFade = mix(1.0, smoothstep(0.35, 2.2, dist), uNearFade);
    vAlpha = aAlpha * nearFade;
    vColor = aColor;
  }
`,gf=`
  uniform sampler2D uMap;
  uniform float uOpacity;
  varying float vAlpha;
  varying vec3 vColor;
  void main() {
    vec4 t = texture2D(uMap, gl_PointCoord);
    float a = t.a * vAlpha * uOpacity;
    if (a < 0.004) discard;
    gl_FragColor = vec4(vColor * t.rgb, a);
  }
`,hM=`
  uniform sampler2D uMap;
  uniform float uOpacity;
  varying float vAlpha;
  varying vec3 vColor;
  void main() {
    float a = texture2D(uMap, gl_PointCoord).a * vAlpha * uOpacity;
    if (a < 0.004) discard;
    gl_FragColor = vec4(vColor, a);
  }
`,xf=`
  attribute float aAlpha;
  attribute vec3 aColor;
  varying float vAlpha;
  varying vec3 vColor;
  void main() {
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    vAlpha = aAlpha;
    vColor = aColor;
  }
`,_f=`
  uniform float uOpacity;
  varying float vAlpha;
  varying vec3 vColor;
  void main() {
    float a = vAlpha * uOpacity;
    if (a < 0.004) discard;
    gl_FragColor = vec4(vColor, a);
  }
`;function hl(i,t,e,n,s){return new bn({uniforms:{uMap:{value:i},uScale:{value:520},uMaxSize:{value:n},uNearFade:{value:s},uOpacity:{value:1}},vertexShader:fM,fragmentShader:t,transparent:!0,depthWrite:!1,depthTest:!0,blending:e})}function dl(i){return i<=.04045?i/12.92:Math.pow((i+.055)/1.055,2.4)}function dM(i){const t=Cs(1592594996),e=lM(),n=cM(),s=uM(),r=new Float32Array(In*3),o=new Float32Array(In*3),a=new Float32Array(In),l=new Float32Array(In),c=new Float32Array(In),u=new Float32Array(In),f=new Float32Array(In),d=new Float32Array(In),p=new Float32Array(In),g=new Float32Array(In),S=new Float32Array(In),m=new Float32Array(In),h=new Float32Array(In),_=new Float32Array(In);let y=0;const M=new Pe;M.setAttribute("position",new me(r,3).setUsage(Sn)),M.setAttribute("aColor",new me(o,3).setUsage(Sn)),M.setAttribute("aSize",new me(a,1).setUsage(Sn)),M.setAttribute("aAlpha",new me(l,1).setUsage(Sn)),M.boundingSphere=new Kn(new z,1e6);const E=hl(e,gf,hi,230,0),T=new Zo(M,E);T.frustumCulled=!1,T.renderOrder=4,i.add(T);const x=new Float32Array(gn*3),b=new Float32Array(gn*3),F=new Float32Array(gn),C=new Float32Array(gn),U=new Float32Array(gn),P=new Float32Array(gn),O=new Float32Array(gn),D=new Float32Array(gn),L=new Float32Array(gn),R=new Float32Array(gn),B=new Float32Array(gn),Y=new Float32Array(gn),k=new Float32Array(gn);let X=0;const $=new Pe;$.setAttribute("position",new me(x,3).setUsage(Sn)),$.setAttribute("aColor",new me(b,3).setUsage(Sn)),$.setAttribute("aSize",new me(F,1).setUsage(Sn)),$.setAttribute("aAlpha",new me(C,1).setUsage(Sn)),$.boundingSphere=new Kn(new z,1e6);const ot=hl(n,hM,hi,170,0);ot.uniforms.uScale.value=600;const Mt=new Zo($,ot);Mt.frustumCulled=!1,Mt.renderOrder=6,i.add(Mt);const Q=new Float32Array(gn*2*3),Et=new Float32Array(gn*2*3),Lt=new Float32Array(gn*2),ht=new Pe;ht.setAttribute("position",new me(Q,3).setUsage(Sn)),ht.setAttribute("aColor",new me(Et,3).setUsage(Sn)),ht.setAttribute("aAlpha",new me(Lt,1).setUsage(Sn)),ht.boundingSphere=new Kn(new z,1e6);const St=new bn({uniforms:{uOpacity:{value:.95}},vertexShader:xf,fragmentShader:_f,transparent:!0,depthWrite:!1,depthTest:!0,blending:hi}),Ut=new Eu(ht,St);Ut.frustumCulled=!1,Ut.renderOrder=5,i.add(Ut);const re=new dn(1,1),qt=[];for(let it=0;it<fl;it++){const Rt=new as({map:s,transparent:!0,opacity:0,depthWrite:!1,depthTest:!0,side:Ye,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,toneMapped:!1}),ft=new nt(re,Rt);ft.rotation.x=-Math.PI/2,ft.visible=!1,ft.frustumCulled=!1,ft.renderOrder=3,ft.name="snowRing",i.add(ft),qt.push({mesh:ft,mat:Rt,age:0,life:.6,r0:.4,r1:2,active:!1})}let ae=0;const gt=new Float32Array(vi*3),J=new Float32Array(vi*3),rt=new Float32Array(vi),xt=new Float32Array(vi),Pt=new Float32Array(vi),Ct=new Float32Array(vi),Xt=new Float32Array(vi);for(let it=0;it<vi;it++){const Rt=it*3;gt[Rt]=(t()*2-1)*Ni,gt[Rt+1]=(t()*2-1)*Ni,gt[Rt+2]=(t()*2-1)*Ni;const ft=.8+t()*.2;J[Rt]=ft*.9,J[Rt+1]=ft*.95,J[Rt+2]=1,rt[it]=.24+t()*.36,xt[it]=.32+t()*.34,Pt[it]=.7+t()*1.3,Ct[it]=t()*Math.PI*2,Xt[it]=.25+t()*.55}const Ot=new Pe;Ot.setAttribute("position",new me(gt,3).setUsage(Sn)),Ot.setAttribute("aColor",new me(J,3)),Ot.setAttribute("aSize",new me(rt,1)),Ot.setAttribute("aAlpha",new me(xt,1)),Ot.boundingSphere=new Kn(new z,1e6);const V=hl(e,gf,hi,34,1);V.uniforms.uScale.value=460,V.uniforms.uOpacity.value=.78;const H=new Zo(Ot,V);H.frustumCulled=!1,H.renderOrder=2,i.add(H);const W=new Float32Array(Di*2*3),I=new Float32Array(Di*2*3),ct=new Float32Array(Di*2),at=new Float32Array(Di*3),At=new Float32Array(Di),st=new Float32Array(Di);for(let it=0;it<Di;it++){const Rt=it*3;at[Rt]=(t()*2-1)*24,at[Rt+1]=(t()*2-1)*15,at[Rt+2]=(t()*2-1)*24,At[it]=1.6+t()*4.2,st[it]=t();const ft=it*6;I[ft]=.55,I[ft+1]=.72,I[ft+2]=.95,I[ft+3]=.55,I[ft+4]=.72,I[ft+5]=.95}const zt=new Pe;zt.setAttribute("position",new me(W,3).setUsage(Sn)),zt.setAttribute("aColor",new me(I,3)),zt.setAttribute("aAlpha",new me(ct,1).setUsage(Sn)),zt.boundingSphere=new Kn(new z,1e6);const Gt=new bn({uniforms:{uOpacity:{value:0}},vertexShader:xf,fragmentShader:_f,transparent:!0,depthWrite:!1,depthTest:!0,blending:hi}),Vt=new Eu(zt,Gt);Vt.frustumCulled=!1,Vt.renderOrder=7,i.add(Vt);let N=.9,w=!1,Z=0,Tt=0,_t=0,Nt=0,lt=0,ut=0,dt=0;function kt(it,Rt,ft,jt,fe,ye,Oe,ke,sn,wn,je,Fe,Be,Re){const Me=y;y=(y+1)%In;const Ve=Me*3;r[Ve]=it,r[Ve+1]=Rt,r[Ve+2]=ft,o[Ve]=Fe,o[Ve+1]=Be,o[Ve+2]=Re,c[Me]=jt,u[Me]=fe,f[Me]=ye,d[Me]=ke,p[Me]=ke,g[Me]=Oe,S[Me]=Oe*(.95+t()*1.05),m[Me]=sn,h[Me]=wn,_[Me]=je,a[Me]=Oe,l[Me]=0}function G(it,Rt,ft,jt,fe,ye,Oe,ke,sn,wn,je,Fe,Be){const Re=X;X=(X+1)%gn;const Me=Re*3;x[Me]=it,x[Me+1]=Rt,x[Me+2]=ft,b[Me]=je,b[Me+1]=Fe,b[Me+2]=Be;const Ve=Re*6;Et[Ve]=je,Et[Ve+1]=Fe,Et[Ve+2]=Be,Et[Ve+3]=je,Et[Ve+4]=Fe,Et[Ve+5]=Be,U[Re]=jt,P[Re]=fe,O[Re]=ye,D[Re]=ke,L[Re]=ke,R[Re]=Oe,B[Re]=sn,Y[Re]=wn,k[Re]=t()*Math.PI*2,F[Re]=Oe,C[Re]=0,Lt[Re*2]=0,Lt[Re*2+1]=0}function vt(it,Rt,ft,jt,fe,ye,Oe,ke){const sn=t();G(it,Rt,ft,jt,fe,ye,Oe,ke,1.6+t()*1.4,3+t()*3,Kt(.62,.95,sn),Kt(.84,.97,sn),1)}function et(it,Rt,ft=14,jt=1){const fe=Zt(jt,0,2);let ye=Rt?Rt.x:0,Oe=Rt?Rt.y:0,ke=Rt?Rt.z:0;const sn=Math.hypot(ye,Oe,ke);if(sn>1e-4)ye/=sn,Oe/=sn,ke/=sn;else{ye=0,Oe=.5,ke=-1;const pn=Math.hypot(ye,Oe,ke);ye/=pn,Oe/=pn,ke/=pn}const wn=-ke,je=ye,Fe=Math.max(1,Math.round(ft*N*(.85+.35*fe))),Be=it.x,Re=it.y,Me=it.z,Ve=2+3.2*fe;for(let pn=0;pn<Fe;pn++){const Nn=(.35+t()*.95)*Ve,En=(t()*2-1)*(.7+.85*fe),Ke=(1.1+t()*2.2)*(.75+.75*fe),Ge=(t()-.5)*.3,Wt=t()*.14,oe=(t()-.5)*.3,ce=ye*Nn+wn*En+(t()-.5)*.6,xe=Oe*Nn*.5+Ke,be=ke*Nn+je*En+(t()-.5)*.6,A=(.55+t()*.95)*(.85+.32*fe),q=.8+t()*.65+.15*fe,K=.84+t()*.15,j=t()<.4,tt=j?.42+t()*.12:.9+t()*.1,Dt=j?.6+t()*.1:.95+t()*.05;kt(Be+Ge,Re+Wt,Me+oe,ce,xe,be,A,q,K,1.25+t()*.9,3+t()*2.2,tt,Dt,1),t()<.38&&vt(Be+Ge,Re+Wt+.08,Me+oe,ce*.9+(t()-.5)*1.6,xe*.85+t()*1.4,be*.9+(t()-.5)*1.6,.16+t()*.2,.3+t()*.35)}M.attributes.aColor.needsUpdate=!0,$.attributes.aColor.needsUpdate=!0,ht.attributes.aColor.needsUpdate=!0}function mt(it,Rt=1){const ft=Zt(Rt,0,2),jt=qt[ae];ae=(ae+1)%fl,jt.active=!0,jt.age=0,jt.life=.55+.12*ft,jt.r0=.45+.1*ft,jt.r1=1.7+.75*ft;const fe=jt.r0;jt.mesh.position.set(it.x,it.y+.08,it.z),jt.mesh.rotation.z=t()*Math.PI*2,jt.mesh.scale.set(fe*2,fe*2,1),jt.mesh.visible=!0,jt.mat.opacity=0}function yt(it,Rt=28,ft=1){const jt=Zt(ft,0,2),fe=Math.max(1,Math.round(Rt*N*(1+.4*jt))),ye=it.x,Oe=it.y,ke=it.z,sn=2.4+3.6*jt;for(let je=0;je<fe;je++){const Fe=t()*Math.PI*2,Be=t()*1-.12,Re=Math.sqrt(Math.max(0,1-Be*Be)),Me=sn*(.4+t()*.85),Ve=t()<.28?2.2+t()*1.6:0,pn=Math.cos(Fe)*Re*Me,Nn=Math.abs(Be)*Me*.85+.8+t()*1.4+Ve,En=Math.sin(Fe)*Re*Me,Ke=.1+t()*.3,Ge=(.7+t()*.95)*(.85+.3*jt),Wt=.9+t()*.55+.1*jt,oe=.88+t()*.12,ce=t()<.35;kt(ye+Math.cos(Fe)*Ke,Oe+.06+t()*.15,ke+Math.sin(Fe)*Ke,pn,Nn,En,Ge,Wt,oe,1.5+t()*1.1,2.6+t()*1.8,ce?.44+t()*.12:.92+t()*.08,ce?.62+t()*.1:.96+t()*.04,1)}const wn=Math.max(4,Math.round((Rt*.5+6)*N));for(let je=0;je<wn;je++){const Fe=t()*Math.PI*2,Be=3.2+t()*5*(.6+.4*jt);vt(ye+Math.cos(Fe)*.2,Oe+.1+t()*.2,ke+Math.sin(Fe)*.2,Math.cos(Fe)*Be,1.2+t()*3.2,Math.sin(Fe)*Be,.2+t()*.26,.45+t()*.4)}(Rt>=28||jt>=1.3)&&mt(it,jt),M.attributes.aColor.needsUpdate=!0,$.attributes.aColor.needsUpdate=!0,ht.attributes.aColor.needsUpdate=!0}function wt(it,Rt=10,ft=16765562){let jt=1,fe=.62,ye=.16;typeof ft=="number"?(jt=dl((ft>>16&255)/255),fe=dl((ft>>8&255)/255),ye=dl((ft&255)/255)):ft&&typeof ft=="object"&&(jt=ft.r!==void 0?ft.r:jt,fe=ft.g!==void 0?ft.g:fe,ye=ft.b!==void 0?ft.b:ye);const Oe=Math.max(1,Math.round(Rt*N*2.2+.4)),ke=it.x,sn=it.y,wn=it.z;G(ke,sn+.04,wn,0,.6,0,.62+t()*.25,.22+t()*.12,2,0,jt,fe,ye),C[X===0?gn-1:X-1]=.55;for(let je=0;je<Oe;je++){const Fe=t()*Math.PI*2,Be=t()*1.7-.55,Re=Math.sqrt(Math.max(0,1-Math.min(1,Be*Be))),Me=2+t()*4.6,Ve=Math.cos(Fe)*Re*Me,pn=Math.abs(Be)*Me+.9+t()*1.4,Nn=Math.sin(Fe)*Re*Me,En=.24+t()*.34,Ke=.34+t()*.42,Ge=t()*.35;G(ke+(t()-.5)*.2,sn+t()*.16,wn+(t()-.5)*.2,Ve,pn,Nn,En,Ke,1.5+t()*1.2,5.5+t()*4,Kt(jt,1,Ge),Kt(fe,.95,Ge),Kt(ye,.85,Ge))}$.attributes.aColor.needsUpdate=!0,ht.attributes.aColor.needsUpdate=!0}function Yt(it,Rt,ft,jt=0){it=Zt(it,0,.05);const fe=ft?ft.x:0,ye=ft?ft.y:0,Oe=ft?ft.z:0;w||(w=!0,Z=fe,Tt=ye,_t=Oe);let ke=!1;for(let Wt=0;Wt<In;Wt++){let oe=d[Wt];if(oe<=0)continue;ke=!0;const ce=Wt*3;if(oe-=it,d[Wt]=oe,oe<=0){l[Wt]=0,a[Wt]=0;continue}const xe=Math.exp(-h[Wt]*it);let be=c[Wt]*xe,A=u[Wt]*xe-_[Wt]*it,q=f[Wt]*xe;c[Wt]=be,u[Wt]=A,f[Wt]=q,r[ce]+=be*it,r[ce+1]+=A*it,r[ce+2]+=q*it;const K=1-oe/p[Wt],j=Math.min(1,K*14),tt=Math.pow(1-K,1.3);l[Wt]=m[Wt]*j*tt;const Dt=1-(1-K)*(1-K);a[Wt]=g[Wt]+S[Wt]*Dt}ke&&(M.attributes.position.needsUpdate=!0,M.attributes.aAlpha.needsUpdate=!0,M.attributes.aSize.needsUpdate=!0);let sn=!1;for(let Wt=0;Wt<gn;Wt++){let oe=D[Wt];if(oe<=0)continue;sn=!0;const ce=Wt*3,xe=Wt*2;if(oe-=it,D[Wt]=oe,oe<=0){C[Wt]=0,F[Wt]=0,Lt[xe]=0,Lt[xe+1]=0;continue}const be=Math.exp(-B[Wt]*it);let A=U[Wt]*be,q=P[Wt]*be-Y[Wt]*it,K=O[Wt]*be;U[Wt]=A,P[Wt]=q,O[Wt]=K,x[ce]+=A*it,x[ce+1]+=q*it,x[ce+2]+=K*it;const j=1-oe/L[Wt],tt=.72+.28*Math.sin(Rt*24+k[Wt]+j*9),Jt=Math.min(1,j*14)*(1-j)*(1-j)*tt;C[Wt]=Jt,F[Wt]=R[Wt]*(.7+.6*(1-j));const Ft=.05+.035*(1-j),Ht=Wt*6;Q[Ht]=x[ce],Q[Ht+1]=x[ce+1],Q[Ht+2]=x[ce+2],Q[Ht+3]=x[ce]-A*Ft,Q[Ht+4]=x[ce+1]-q*Ft,Q[Ht+5]=x[ce+2]-K*Ft,Lt[xe]=Jt,Lt[xe+1]=0}sn&&($.attributes.position.needsUpdate=!0,$.attributes.aAlpha.needsUpdate=!0,$.attributes.aSize.needsUpdate=!0,ht.attributes.position.needsUpdate=!0,ht.attributes.aAlpha.needsUpdate=!0);for(let Wt=0;Wt<fl;Wt++){const oe=qt[Wt];if(!oe.active)continue;oe.age+=it;const ce=oe.age/oe.life;if(ce>=1){oe.active=!1,oe.mesh.visible=!1;continue}const xe=1-(1-ce)*(1-ce),be=Kt(oe.r0,oe.r1,xe);oe.mesh.scale.set(be*2,be*2,1),oe.mat.opacity=Math.min(1,ce*10)*Math.pow(1-ce,1.25)*.95}H.position.set(fe,ye,Oe);const wn=.55+Math.sin(Rt*.23)*.35,je=.25+Math.cos(Rt*.19)*.3,Fe=Math.round(vi*N);Ot.setDrawRange(0,Fe);for(let Wt=0;Wt<vi;Wt++){const oe=Wt*3;let ce=gt[oe]+(wn+Math.sin(Rt*.8+Ct[Wt])*Xt[Wt])*it,xe=gt[oe+1]-Pt[Wt]*it,be=gt[oe+2]+(je+Math.cos(Rt*.7+Ct[Wt]*1.3)*Xt[Wt])*it;ce>Ni?ce-=gs:ce<-Ni&&(ce+=gs),xe>Ni?xe-=gs:xe<-Ni&&(xe+=gs),be>Ni?be-=gs:be<-Ni&&(be+=gs),gt[oe]=ce,gt[oe+1]=xe,gt[oe+2]=be}Ot.attributes.position.needsUpdate=!0;const Be=it>1e-5?1/it:0,Re=(fe-Z)*Be,Me=(ye-Tt)*Be,Ve=(Oe-_t)*Be,pn=1-Math.exp(-10*it);Nt=Kt(Nt,Re,pn),lt=Kt(lt,Me,pn),ut=Kt(ut,Ve,pn),Z=fe,Tt=ye,_t=Oe;const Nn=Math.max(jt||0,Math.hypot(Nt,ut)),En=Zt((Nn-15)/28,0,1),Ke=Zt((Nn-33)/8,0,1),Ge=En*.5+Ke*.5;if(dt=Kt(dt,Ge,1-Math.exp(-6*it)),Gt.uniforms.uOpacity.value=dt*.85,dt>.01){let Wt=Nt,oe=lt,ce=ut,xe=Math.hypot(Wt,oe,ce);xe<.001&&(Wt=0,oe=0,ce=-1,xe=1),Wt/=xe,oe/=xe,ce/=xe;const be=Nt*it,A=lt*it,q=ut*it,K=24,j=Math.max(24,Math.round(Di*(.3+.7*dt)));for(let tt=0;tt<Di;tt++){const Dt=tt*3;let Jt=at[Dt]-be,Ft=at[Dt+1]-A,Ht=at[Dt+2]-q;Jt>K?Jt-=K*2:Jt<-K&&(Jt+=K*2),Ft>14?Ft-=28:Ft<-14&&(Ft+=28),Ht>K?Ht-=K*2:Ht<-K&&(Ht+=K*2),at[Dt]=Jt,at[Dt+1]=Ft,at[Dt+2]=Ht;const ee=tt*6;if(tt>=j){ct[tt*2]=0,ct[tt*2+1]=0;continue}const pe=At[tt]*(.45+.95*dt),we=fe+Jt,ne=ye+Ft,Ee=Oe+Ht;W[ee]=we,W[ee+1]=ne,W[ee+2]=Ee,W[ee+3]=we+Wt*pe,W[ee+4]=ne+oe*pe,W[ee+5]=Ee+ce*pe;const an=Math.hypot(Jt,Ft,Ht),qe=Zt(1-an/34,0,1),We=.55+.45*Math.sin(Rt*9+st[tt]*6.283),mn=qe*We*.9;ct[tt*2]=mn*.2,ct[tt*2+1]=mn}zt.attributes.position.needsUpdate=!0,zt.attributes.aAlpha.needsUpdate=!0}}function te(it){it<=1&&it>=0?N=.6+.3*it:N=.9+.1*(it-1),N=Zt(N,.4,1)}function pt(){i.remove(T,Mt,Ut,H,Vt);for(const it of qt)i.remove(it.mesh),it.mat.dispose();re.dispose(),M.dispose(),$.dispose(),ht.dispose(),Ot.dispose(),zt.dispose(),E.dispose(),ot.dispose(),St.dispose(),V.dispose(),Gt.dispose(),e.dispose(),n.dispose(),s.dispose()}return te(1),{spawnSpray:et,spawnBurst:yt,spawnSparkle:wt,spawnRing:mt,update:Yt,setQuality:te,dispose:pt}}const On=2048,Ui=5,pM=Ui,mM=.09,vf=.75,gM=vf*vf,xM=`
  attribute float aAlpha;
  attribute float aIntensity;
  varying float vAcross;
  varying float vAlpha;
  varying float vIntensity;
  varying float vAlong;
  void main() {
    vAcross = uv.x;
    vAlpha = aAlpha;
    vIntensity = aIntensity;
    vAlong = uv.y;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,_M=`
  uniform float uTime;
  uniform float uOpacity;
  varying float vAcross;
  varying float vAlpha;
  varying float vIntensity;
  varying float vAlong;
  void main() {
    float d = abs(vAcross * 2.0 - 1.0); // 0 centre, 1 edge
    float outer = 1.0 - smoothstep(0.74, 1.0, d);
    float core = 1.0 - smoothstep(0.0, 0.66, d);
    vec3 deep = vec3(0.022, 0.070, 0.190);
    vec3 mid  = vec3(0.058, 0.175, 0.400);
    vec3 rim  = vec3(0.360, 0.560, 0.840);
    vec3 col = mix(mid, deep, core * (0.5 + 0.4 * vIntensity));
    // Bright packed-snow shoulder lines either side of the groove.
    float shoulder = smoothstep(0.48, 0.72, d) * (1.0 - smoothstep(0.74, 0.95, d));
    col = mix(col, rim, shoulder * 0.85);
    // Subtle icy ridge shimmer scrolling down the trench.
    float ridge = 0.5 + 0.5 * sin(vAlong * 6.0 - uTime * 0.9 + vAcross * 6.0);
    col += vec3(0.035, 0.05, 0.07) * ridge * core;
    float alpha = outer * mix(0.68, 0.96, core) * vAlpha * uOpacity;
    if (alpha < 0.004) discard;
    gl_FragColor = vec4(col, alpha);
  }
`;function vM(i){const t=new Float32Array(On),e=new Float32Array(On),n=new Float32Array(On),s=new Float32Array(On),r=new Float32Array(On);let o=0,a=0,l=!1,c=0,u=0,f=0;const d=On*pM,p=new Float32Array(d*3),g=new Float32Array(d*2),S=new Float32Array(d),m=new Float32Array(d),h=new Uint16Array((On-1)*(Ui-1)*6);{let C=0;for(let U=0;U<On-1;U++){const P=U*Ui,O=(U+1)*Ui;for(let D=0;D<Ui-1;D++)h[C++]=P+D,h[C++]=O+D,h[C++]=P+D+1,h[C++]=P+D+1,h[C++]=O+D,h[C++]=O+D+1}}const _=new Pe;_.setAttribute("position",new me(p,3).setUsage(Sn)),_.setAttribute("uv",new me(g,2).setUsage(Sn)),_.setAttribute("aAlpha",new me(S,1).setUsage(Sn)),_.setAttribute("aIntensity",new me(m,1).setUsage(Sn)),_.setIndex(new me(h,1)),_.setDrawRange(0,0),_.boundingSphere=new Kn(new z,1e6);const y=new bn({uniforms:{uTime:{value:0},uOpacity:{value:1}},vertexShader:xM,fragmentShader:_M,transparent:!0,depthWrite:!1,depthTest:!0,side:Ye,blending:hi,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),M=new nt(_,y);M.frustumCulled=!1,M.renderOrder=2,M.name="carveTrail",i.add(M);function E(){const C=a<On?0:o;let U=0;for(let O=0;O<a;O++){const D=(C+O)%On,L=t[D],R=e[D],B=n[D],Y=s[D],k=r[D];let X=D,$=D;O>0&&(X=(C+O-1)%On),O<a-1&&($=(C+O+1)%On);let ot=t[$]-t[X],Mt=n[$]-n[X],Q=Math.hypot(ot,Mt);if(Q<1e-4&&(ot=0,Mt=1,Q=1),ot/=Q,Mt/=Q,O>0){const qt=(C+O-1)%On;U+=Math.hypot(L-t[qt],B-n[qt])}const Et=-Mt,Lt=ot,ht=Zt(Y*(1.15+.55*k),.34,.8),St=R+mM,Ut=O*Ui,re=O===0?0:O===1?.55:1;for(let qt=0;qt<Ui;qt++){const ae=qt/(Ui-1),gt=(ae*2-1)*ht,J=Ut+qt,rt=J*3;p[rt]=L+Et*gt,p[rt+1]=St,p[rt+2]=B+Lt*gt;const xt=J*2;g[xt]=ae,g[xt+1]=U,S[J]=re,m[J]=k}}const P=a>1?(a-1)*(Ui-1)*6:0;_.setDrawRange(0,P),_.attributes.position.needsUpdate=!0,_.attributes.uv.needsUpdate=!0,_.attributes.aAlpha.needsUpdate=!0,_.attributes.aIntensity.needsUpdate=!0}function T(C,U=.35,P=.5){if(!C)return;const O=C.x,D=C.y,L=C.z;if(!Number.isFinite(O)||!Number.isFinite(D)||!Number.isFinite(L))return;if(l){const Y=O-c,k=D-u,X=L-f;if(Y*Y+k*k+X*X<gM)return}const R=Zt(Number.isFinite(U)?U:.35,.05,3),B=Zt(Number.isFinite(P)?P:.5,0,1);t[o]=O,e[o]=D,n[o]=L,s[o]=R,r[o]=B,o=(o+1)%On,a<On&&a++,l=!0,c=O,u=D,f=L,E()}function x(){o=0,a=0,l=!1,_.setDrawRange(0,0)}function b(C,U){y.uniforms.uTime.value=U,y.uniforms.uOpacity.value=.94+.06*Math.sin(U*1.8)}function F(){i.remove(M),_.dispose(),y.dispose()}return{addPoint:T,clear:x,update:b,mesh:M,dispose:F}}const Mf=.9,ps=.14,MM=.85,SM=.85,yM=120,bM=60/yM,Xh=bM/4,xa=16,Sf=Xh*xa,wM=.12,EM=25,qh=[{root:33,chord:[57,60,64,67]},{root:29,chord:[53,57,60,64]},{root:36,chord:[55,59,60,64]},{root:40,chord:[52,55,59,62]},{root:33,chord:[57,60,64,67]},{root:29,chord:[53,57,60,64]},{root:38,chord:[50,53,57,60]},{root:40,chord:[52,55,59,62]}],TM=qh.length*xa,AM=new Set([2,6,10,14]),RM=new Set([3,7,11,15]),CM=[0,2,4,6,8,10,12,14],PM=[0,2,1,3,2,1,3,2],qn=i=>440*Math.pow(2,(i-69)/12);function LM(){let i=null,t=!1,e=!1,n=!1,s=null,r=null,o=null,a=null,l=null,c=null,u=null,f=null,d=null,p=null,g=null,S=null,m=null,h=null,_=ps,y=0,M=0,E=0,T=0,x=0,b=null,F=0,C=0;function U(V){const H=Math.max(1,Math.floor(i.sampleRate*V)),W=i.createBuffer(1,H,i.sampleRate),I=W.getChannelData(0);for(let ct=0;ct<H;ct++)I[ct]=Math.random()*2-1;return W}function P(V,H,W,I,ct,at,At={}){if(!i)return null;const{attack:st=.005,bus:zt=a,detune:Gt=0,hold:Vt=0}=At;if(!zt)return null;const N=Math.min(st,ct*.6),w=i.createOscillator();w.type=V,w.frequency.setValueAtTime(Math.max(1,H),I),W&&W!==H&&w.frequency.exponentialRampToValueAtTime(Math.max(1,W),I+ct),Gt&&(w.detune.value=Gt);const Z=i.createGain();return Z.gain.setValueAtTime(1e-4,I),Z.gain.exponentialRampToValueAtTime(Math.max(2e-4,at),I+N),Vt>0&&Z.gain.setValueAtTime(Math.max(2e-4,at),I+Math.min(N+Vt,ct*.9)),Z.gain.exponentialRampToValueAtTime(1e-4,I+ct),w.connect(Z),Z.connect(zt),w.start(I),w.stop(I+ct+.03),w.onended=()=>{try{w.disconnect(),Z.disconnect()}catch{}},w}function O(V,H,W,I={}){if(!i||!c)return null;const{type:ct="bandpass",freq:at=2e3,freqEnd:At=0,Q:st=1,attack:zt=.004,bus:Gt=a,rate:Vt=1}=I;if(!Gt)return null;const N=Math.min(zt,H*.6),w=i.createBufferSource();w.buffer=c,w.loop=!0,w.playbackRate.value=Vt;const Z=i.createBiquadFilter();Z.type=ct,Z.frequency.setValueAtTime(Math.max(20,at),V),At&&Z.frequency.exponentialRampToValueAtTime(Math.max(20,At),V+H),Z.Q.value=st;const Tt=i.createGain();Tt.gain.setValueAtTime(1e-4,V),Tt.gain.exponentialRampToValueAtTime(Math.max(2e-4,W),V+N),Tt.gain.exponentialRampToValueAtTime(1e-4,V+H),w.connect(Z),Z.connect(Tt),Tt.connect(Gt);const _t=Math.random()*Math.max(0,c.duration-.01);return w.start(V,_t),w.stop(V+H+.03),w.onended=()=>{try{w.disconnect(),Z.disconnect(),Tt.disconnect()}catch{}},w}function D(V,H,W,I){const ct=i.createBufferSource();ct.buffer=c,ct.loop=!0;const at=i.createBiquadFilter();at.type=V,at.frequency.value=H,at.Q.value=W;const At=i.createGain();return At.gain.value=0,ct.connect(at),at.connect(At),At.connect(I),ct.start(0,Math.random()*1.5),{src:ct,filter:at,out:At}}function L(){r=i.createDynamicsCompressor(),r.threshold.value=-8,r.knee.value=10,r.ratio.value=10,r.attack.value=.003,r.release.value=.25,s=i.createGain(),s.gain.value=n?0:Mf,r.connect(s),s.connect(i.destination),o=i.createGain(),o.gain.value=ps,o.connect(r),a=i.createGain(),a.gain.value=MM,a.connect(r),l=i.createGain(),l.gain.value=SM,l.connect(r),c=U(2),u=D("lowpass",260,.6,l),f=D("bandpass",1e3,.8,l),d=D("bandpass",2400,1.3,l),p=D("bandpass",3800,7,l),g=D("lowpass",520,1.1,l),S=i.createOscillator(),S.type="sawtooth",S.frequency.value=58,m=i.createBiquadFilter(),m.type="lowpass",m.frequency.value=220,m.Q.value=1.2,h=i.createGain(),h.gain.value=0,S.connect(m),m.connect(h),h.connect(l),S.start(),_=ps,y=0,M=0,E=0,T=0,x=0}function R(V,H){const W=Sf,I=i.createBiquadFilter();I.type="lowpass",I.frequency.setValueAtTime(700,H),I.frequency.linearRampToValueAtTime(1250,H+W*.5),I.frequency.linearRampToValueAtTime(800,H+W),I.Q.value=.6;const ct=i.createGain();ct.gain.setValueAtTime(1e-4,H),ct.gain.exponentialRampToValueAtTime(.4,H+.8),ct.gain.setValueAtTime(.4,H+W-.15),ct.gain.exponentialRampToValueAtTime(1e-4,H+W+.85),I.connect(ct),ct.connect(o);const at=H+W+.95;let At=null;for(const st of V){const zt=qn(st);for(const Gt of[-6,6]){const Vt=i.createOscillator();Vt.type="sawtooth",Vt.frequency.value=zt,Vt.detune.value=Gt;const N=i.createGain();N.gain.value=.16,Vt.connect(N),N.connect(I),Vt.start(H),Vt.stop(at),Vt.onended=()=>{try{Vt.disconnect(),N.disconnect()}catch{}},At=Vt}}At&&(At.onended=()=>{try{I.disconnect(),ct.disconnect()}catch{}})}function B(V,H){const W=qn(V),I=Sf,ct=i.createOscillator();ct.type="sine",ct.frequency.value=W;const at=i.createOscillator();at.type="triangle",at.frequency.value=W*2;const At=i.createGain();At.gain.value=.22;const st=i.createBiquadFilter();st.type="lowpass",st.frequency.value=180,st.Q.value=.5;const zt=i.createGain();zt.gain.setValueAtTime(1e-4,H),zt.gain.exponentialRampToValueAtTime(.5,H+.05),zt.gain.setValueAtTime(.5,H+I-.12),zt.gain.exponentialRampToValueAtTime(1e-4,H+I+.06),ct.connect(st),at.connect(At),At.connect(st),st.connect(zt),zt.connect(o);const Gt=H+I+.12;ct.start(H),at.start(H),ct.stop(Gt),at.stop(Gt),ct.onended=()=>{try{ct.disconnect(),at.disconnect(),At.disconnect(),st.disconnect(),zt.disconnect()}catch{}}}function Y(V,H){P("sine",115,46,V,.22,H,{attack:.004,bus:o})}function k(V){O(V,.09,.2,{type:"bandpass",freq:1900,Q:1.6,attack:.003,bus:o}),P("triangle",190,140,V,.07,.1,{attack:.002,bus:o})}function X(V,H){O(V,.045,H,{type:"highpass",freq:6500,Q:.7,attack:.002,bus:o})}function $(V,H,W){P("triangle",V,V,H,.4,W,{attack:.004,bus:o}),P("sine",V*2,V*2,H,.2,W*.3,{attack:.004,bus:o})}function ot(V,H){const W=Math.floor(V/xa),I=V%xa,ct=qh[W];I===0&&(R(ct.chord,H),B(ct.root,H)),I===0||I===8?Y(H,.5):I===11&&W&1&&Y(H,.24),(I===4||I===12)&&k(H),AM.has(I)?X(H,.16):RM.has(I)&&X(H,.055);const at=CM.indexOf(I);if(at>=0){const At=ct.chord[PM[at]]+12;$(qn(At),H,at===0||at===4?.2:.13)}}function Mt(){if(!i||e||i.state!=="running")return;const V=i.currentTime;for(C<V-.25&&(C=V+.05);C<V+wM;)ot(F,C),C+=Xh,F=(F+1)%TM}function Q(V,H,W,I){const ct=i.createOscillator();ct.type="sawtooth",ct.frequency.value=V;const at=i.createOscillator();at.type="sawtooth",at.frequency.value=V,at.detune.value=7;const At=i.createGain();At.gain.value=.5;const st=i.createBiquadFilter();st.type="lowpass",st.Q.value=1.1,st.frequency.setValueAtTime(650,H),st.frequency.exponentialRampToValueAtTime(1900,H+.07),st.frequency.exponentialRampToValueAtTime(1100,H+W);const zt=i.createGain();zt.gain.setValueAtTime(1e-4,H),zt.gain.exponentialRampToValueAtTime(I,H+.035),zt.gain.setValueAtTime(I,H+W*.72),zt.gain.exponentialRampToValueAtTime(1e-4,H+W),ct.connect(At),at.connect(At),At.connect(st),st.connect(zt),zt.connect(a),ct.start(H),at.start(H),ct.stop(H+W+.05),at.stop(H+W+.05),ct.onended=()=>{try{ct.disconnect(),at.disconnect(),At.disconnect(),st.disconnect(),zt.disconnect()}catch{}}}function Et(V,H,W,I){const ct=i.createOscillator();ct.type="sawtooth",ct.frequency.value=V;const at=i.createOscillator();at.type="triangle",at.frequency.value=V*2,at.detune.value=4;const At=i.createGain();At.gain.value=.28;const st=i.createBiquadFilter();st.type="lowpass",st.Q.value=.9,st.frequency.setValueAtTime(900,H),st.frequency.exponentialRampToValueAtTime(2600,H+.04),st.frequency.exponentialRampToValueAtTime(1500,H+W);const zt=i.createGain(),Gt=Math.max(.04,Math.min(W*.55,.3));zt.gain.setValueAtTime(1e-4,H),zt.gain.exponentialRampToValueAtTime(I,H+.018),zt.gain.exponentialRampToValueAtTime(I*.72,H+Gt),zt.gain.setValueAtTime(I*.72,H+W*.72),zt.gain.exponentialRampToValueAtTime(1e-4,H+W),ct.connect(st),at.connect(At),At.connect(st),st.connect(zt),zt.connect(a),ct.start(H),at.start(H),ct.stop(H+W+.05),at.stop(H+W+.05),ct.onended=()=>{try{ct.disconnect(),at.disconnect(),At.disconnect(),st.disconnect(),zt.disconnect()}catch{}}}function Lt(){if(!i||e)return;const V=i.currentTime+.002;P("sine",200,88,V,.12,.3,{attack:.004}),P("triangle",420,180,V,.08,.1,{attack:.003}),O(V,.24,.16,{type:"bandpass",freq:450,freqEnd:1700,Q:.9,attack:.05}),O(V+.09,.22,.1,{type:"bandpass",freq:1800,freqEnd:620,Q:.9,attack:.03})}function ht(V){if(!i||e)return;const W=.5+.5*Zt(Number.isFinite(V)?V:.5,0,1),I=i.currentTime+.002;P("sine",135,42,I,.28,.58*W,{attack:.004}),P("triangle",92,38,I,.2,.22*W,{attack:.004}),O(I,.24,.34*W,{type:"bandpass",freq:1500,freqEnd:420,Q:.7,attack:.006}),O(I+.012,.14,.2*W,{type:"highpass",freq:2600,Q:.6,attack:.004})}function St(V){if(!i||e)return;const H=Zt(Number.isFinite(V)?V:1,0,1),W=[81,84,88,91,93],I=H<.35?3:H<.7?4:5,ct=i.currentTime+.002;for(let at=0;at<I;at++){const At=qn(W[at]),st=ct+at*.062,zt=(.13+.07*H)*(1-at*.07);P("sine",At,At,st,.48,zt,{attack:.004}),P("triangle",At*2,At*2,st,.22,zt*.28,{attack:.004})}O(ct,.4,.035,{type:"highpass",freq:6500,Q:.7,attack:.02})}function Ut(){if(!i||e)return;const V=i.currentTime+.002;P("sine",120,48,V,.22,.32,{attack:.004}),O(V,.3,.22,{type:"bandpass",freq:900,freqEnd:350,Q:.7,attack:.01});const H=.72,W=i.createOscillator();W.type="triangle",W.frequency.setValueAtTime(540,V),W.frequency.exponentialRampToValueAtTime(320,V+.16),W.frequency.exponentialRampToValueAtTime(185,V+.36),W.frequency.exponentialRampToValueAtTime(90,V+H);const I=i.createOscillator();I.type="sine",I.frequency.setValueAtTime(15,V),I.frequency.linearRampToValueAtTime(6,V+H);const ct=i.createGain();ct.gain.setValueAtTime(26,V),ct.gain.linearRampToValueAtTime(8,V+H),I.connect(ct),ct.connect(W.frequency);const at=i.createBiquadFilter();at.type="lowpass",at.frequency.setValueAtTime(1600,V),at.frequency.exponentialRampToValueAtTime(500,V+H),at.Q.value=2.5;const At=i.createGain();At.gain.setValueAtTime(1e-4,V),At.gain.exponentialRampToValueAtTime(.24,V+.02),At.gain.setValueAtTime(.24,V+H*.6),At.gain.exponentialRampToValueAtTime(1e-4,V+H+.06),W.connect(at),at.connect(At),At.connect(a),W.start(V),W.stop(V+H+.1),I.start(V),I.stop(V+H+.1),W.onended=()=>{try{W.disconnect(),I.disconnect(),ct.disconnect(),at.disconnect(),At.disconnect()}catch{}},P("sawtooth",270,70,V+.02,.62,.07,{attack:.03})}function re(){if(!i||e)return;const V=i.currentTime+.002;[88,91,95,100].forEach((W,I)=>{const ct=qn(W),at=V+I*.032;P("sine",ct,ct,at,.55,.11,{attack:.004}),P("sine",ct*2.005,ct*2.005,at,.28,.03,{attack:.004})}),O(V,.38,.06,{type:"highpass",freq:6e3,Q:.7,attack:.015})}function qt(){if(!i||e)return;const V=i.currentTime+.002;O(V,.5,.26,{type:"bandpass",freq:280,freqEnd:2600,Q:1.1,attack:.12}),O(V+.04,.45,.12,{type:"highpass",freq:1400,freqEnd:4200,Q:.7,attack:.1}),Q(qn(64),V+.03,.62,.12),Q(qn(71),V+.03,.62,.1),Q(qn(76),V+.03,.62,.05)}function ae(){if(!i||e)return;const V=i.currentTime+.002;P("sine",qn(36),qn(36),V,1.6,.22,{attack:.02});const H=[{m:72,dt:0,dur:.34},{m:76,dt:.14,dur:.34},{m:79,dt:.28,dur:.34},{m:84,dt:.46,dur:.62}];for(const ct of H){const at=qn(ct.m);Et(at,V+ct.dt,ct.dur,.14),P("sine",at*2,at*2,V+ct.dt,ct.dur*.8,.05,{attack:.005})}const W=V+.74;for(const ct of[72,76,79,84])Et(qn(ct),W,1.25,.085);O(V+.1,1.5,.075,{type:"highpass",freq:5200,Q:.7,attack:.25});const I=qn(88);P("sine",I,I,W,.9,.07,{attack:.004}),P("sine",I*2,I*2,W,.6,.03,{attack:.004})}function gt(){if(!i||e)return;const V=i.currentTime+.002;P("sine",1450,900,V,.055,.12,{attack:.002}),P("triangle",2200,1600,V,.035,.05,{attack:.002}),O(V,.025,.04,{type:"highpass",freq:4e3,Q:.7,attack:.001})}function J(){if(e&&(e=!1,t=!1),t){if(i&&i.state==="suspended")try{const H=i.resume();H&&H.catch&&H.catch(()=>{})}catch{}return}const V=typeof globalThis<"u"?globalThis.AudioContext||globalThis.webkitAudioContext:null;if(V){try{i=new V({latencyHint:"interactive"})}catch{try{i=new V}catch{i=null;return}}if(L(),t=!0,F=0,C=i.currentTime+.08,i.state==="suspended")try{const H=i.resume();H&&H.catch&&H.catch(()=>{})}catch{}b===null&&(b=setInterval(Mt,EM)),Mt()}}function rt(V,H){if(!i||e)return;const W=H||{},I=Zt(Number.isFinite(V)?V:.016,0,.1),ct=!!W.paused,at=!!W.finished,At=!!W.airborne,st=!!W.boosting,zt=!!W.grinding,Gt=Zt(Number.isFinite(W.speed)?W.speed:0,0,60),Vt=Zt(Gt/32,0,1.25),N=Zt(Number.isFinite(W.carving)?W.carving:0,0,1);x+=I;let w=.025+Math.pow(Vt,1.2)*.38;ct&&(w*=.35),At&&(w*=1.08),y=ue(y,w,3.2,I);const Z=.88+.12*Math.sin(x*1.7)*Math.sin(x*.63+1.3);u.out.gain.value=y*Z,u.filter.frequency.value=ue(u.filter.frequency.value,240+Vt*1500+(At?200:0),4,I),f.out.gain.value=y*Z*.3*Zt(Vt,0,1),f.filter.frequency.value=ue(f.filter.frequency.value,900+Vt*1700,4,I);const Tt=ct||at||At?0:N*(.08+.13*Zt(Vt,0,1));M=ue(M,Tt,9,I),d.out.gain.value=M,d.filter.frequency.value=ue(d.filter.frequency.value,1900+Vt*1500+N*500,6,I),E=ue(E,ct||at?0:zt?.13:0,14,I),p.out.gain.value=E,p.filter.frequency.value=ue(p.filter.frequency.value,3200+Vt*1600,8,I),T=ue(T,ct||at?0:st?.3:0,5,I),g.out.gain.value=T,g.filter.frequency.value=ue(g.filter.frequency.value,420+Vt*520,5,I),h.gain.value=T*.35,S.frequency.value=ue(S.frequency.value,52+Vt*24,5,I);const lt=ct?ps*.22:at?ps*.8:ps;_=ue(_,lt,ct?6:2.5,I),o.gain.value=_}function xt(V){if(n=!!V,i&&s){const H=i.currentTime;s.gain.cancelScheduledValues(H),s.gain.setTargetAtTime(n?0:Mf,H,.015)}}function Pt(){return n}function Ct(){if(!i||e)return Promise.resolve();try{const V=i.suspend();return V&&V.catch?V.catch(()=>{}):Promise.resolve()}catch{return Promise.resolve()}}function Xt(){if(!i||e)return Promise.resolve();try{const V=i.resume();return V&&V.catch?V.catch(()=>{}):Promise.resolve()}catch{return Promise.resolve()}}function Ot(){if(e)return;e=!0,t=!1,b!==null&&(clearInterval(b),b=null);const V=i;if(i=null,V)try{const H=V.close();H&&H.catch&&H.catch(()=>{})}catch{}s=null,r=null,o=null,a=null,l=null,c=null,u=null,f=null,d=null,p=null,g=null,S=null,m=null,h=null,_=ps,y=0,M=0,E=0,T=0,x=0,F=0,C=0}return{start:J,update:rt,jump:Lt,land:ht,trick:St,bail:Ut,gate:re,boostStart:qt,finish:ae,uiClick:gt,setMuted:xt,isMuted:Pt,suspend:Ct,resume:Xt,dispose:Ot}}const le=i=>document.getElementById(i);function yf(i){i<0&&(i=0);const t=Math.floor(i/60),e=Math.floor(i%60),n=Math.floor(i%1*100);return`${String(t).padStart(2,"0")}:${String(e).padStart(2,"0")}.${String(n).padStart(2,"0")}`}function IM(i={}){const t={hud:le("hud"),timer:le("timer"),checkpointLabel:le("checkpoint-label"),progressFill:le("progress-fill"),progressRider:le("progress-rider"),progressMarks:le("progress-marks"),comboPanel:le("combo-panel"),comboScore:le("combo-score"),comboMult:le("combo-mult"),comboTrick:le("combo-trick"),comboTimerFill:le("combo-timer-fill"),score:le("score"),bestScore:le("best-score"),menuBest:le("menu-best"),boostPct:le("boost-pct"),boostFill:le("boost-fill"),boostWrap:document.querySelector(".boost-wrap"),speed:le("speed"),speedFill:le("speed-fill"),speedCluster:document.querySelector(".speed-cluster"),speedState:le("speed-state"),minimap:le("minimap"),popups:le("popups"),trickCallout:le("trick-callout"),trickName:le("trick-name"),trickPoints:le("trick-points"),airMeter:le("air-meter"),airFill:le("air-fill"),stateBanner:le("state-banner"),menu:le("menu"),pause:le("pause"),results:le("results"),countdown:le("countdown"),countdownNum:le("countdown-num"),countdownSub:le("countdown-sub"),loading:le("loading-screen"),speedlines:le("speedlines"),flash:le("flash"),muteBtn:le("mute-btn")},e=t.minimap.getContext("2d"),n=t.minimap.width=252,s=t.minimap.height=342;let r=0,o=0,a=0,l=0,c=null,u=!1,f=!1,d=1;const p=3,g=1500;function S(L){document.body.dataset.state=L,t.menu.classList.toggle("hidden",L!=="menu"),t.pause.classList.toggle("hidden",L!=="paused"),t.results.classList.toggle("hidden",L!=="results"),t.hud.setAttribute("aria-hidden",L!=="playing"&&L!=="paused"?"true":"false"),L!=="menu"&&t.countdown.classList.add("hidden")}function m(L){t.bestScore.textContent=Mi(L),t.menuBest.textContent=Mi(L)}function h(L){t.progressMarks.innerHTML="";for(const R of L){const B=document.createElement("i");B.style.left=`${Zt(R.t/Ce,0,1)*100}%`,B.dataset.gate=R.index,t.progressMarks.appendChild(B)}u=!0}function _(L,R="",B=""){for(;t.popups.children.length>=p;)t.popups.firstElementChild.remove();const Y=document.createElement("div");Y.className=`popup ${R}`,Y.innerHTML=`${L}${B?`<small>${B}</small>`:""}`,t.popups.appendChild(Y),setTimeout(()=>{Y.classList.add("out"),setTimeout(()=>Y.remove(),240)},g)}function y(L,R,B="clean"){const Y=String(L).trim().split(" ");let k=String(L);if(Y.length>1){const X=Y.pop();k=`${Y.join(" ")} <span class="hl">${X}</span>`}t.trickName.innerHTML=k,t.trickPoints.textContent=`+${Mi(R)}${B==="perfect"?"  •  PERFECT LANDING":B==="sketchy"?"  •  SKETCHY":""}`,t.trickCallout.classList.add("on"),t.trickCallout.classList.remove("pop"),t.trickCallout.offsetWidth,t.trickCallout.classList.add("pop"),r=1.75}function M(L,R=1.4){t.stateBanner.textContent=L,t.stateBanner.classList.add("on"),o=R}function E(L=""){t.flash.className=`on ${L}`,a=.16}function T(L,R="GET READY",B=!1){t.countdown.classList.remove("hidden"),t.countdownNum.textContent=L,t.countdownNum.classList.toggle("go",B),t.countdownSub.textContent=R,t.countdownNum.style.animation="none",t.countdownNum.offsetWidth,t.countdownNum.style.animation=""}function x(){t.countdown.classList.add("hidden")}function b(L,R){if(r>0&&(r-=L,r<=0&&t.trickCallout.classList.remove("on")),o>0&&(o-=L,o<=0&&t.stateBanner.classList.remove("on")),a>0&&(a-=L,a<=0&&(t.flash.className="")),!R)return;t.timer.textContent=yf(R.timeLeft),t.timer.classList.toggle("warn",R.timeLeft<15&&R.state==="playing"),t.checkpointLabel.textContent=`CP ${R.gatesHit}/${R.gatesTotal}`;const B=Zt(R.t/Ce,0,1);if(t.progressFill.style.width=`${B*100}%`,t.progressRider.style.left=`${B*100}%`,!u&&R.gates&&h(R.gates),R.gates&&c!==R.gates&&(c=R.gates),R.gates)for(let ot=0;ot<R.gates.length;ot++){const Mt=t.progressMarks.children[ot];Mt&&Mt.classList.toggle("hit",!!R.gates[ot].collected)}t.score.textContent=Mi(R.score),R.best!=null&&m(R.best);const Y=!!R.boosting;t.boostFill.style.width=`${Zt(R.boost,0,100)}%`,t.boostPct.textContent=Y?"BOOSTING":`${Math.round(Zt(R.boost,0,100))}%`,t.boostFill.classList.toggle("active",Y),t.boostWrap?.classList.toggle("boosting",Y);const k=R.speedState||"CRUISING",X=k.toLowerCase().replace(/[^a-z]/g,"");if(t.speed.textContent=Math.round(R.speedKmh),t.speedFill.style.width=`${Zt(R.speedKmh/145,0,1)*100}%`,t.speedState.textContent=k,t.speedState.dataset.state=X,t.speedCluster&&(t.speedCluster.dataset.state=X),R.comboActive&&R.comboPending>0){t.comboPanel.classList.add("on"),t.comboScore.textContent=Mi(R.comboPending);const ot=R.comboMult||1;if(t.comboMult.textContent=`x${ot}`,ot!==d&&(d=ot,ot>1&&(t.comboMult.classList.remove("bump"),t.comboMult.offsetWidth,t.comboMult.classList.add("bump"))),t.comboTrick.textContent=R.comboLabel||"",t.comboTimerFill){const Mt=R.comboWindow||4.2,Q=Zt((R.comboTimer??Mt)/Mt,0,1);t.comboTimerFill.style.width=`${Q*100}%`,t.comboTimerFill.classList.toggle("low",Q<.28)}}else t.comboPanel.classList.remove("on"),d=1;R.airborne?(t.airMeter.classList.add("on"),t.airFill.style.width=`${Zt(R.airTime/2.2,0,1)*100}%`):t.airMeter.classList.remove("on");const $=Zt((R.speedKmh-82)/48,0,1)+(R.boosting?.35:0);t.speedlines.classList.toggle("on",$>.2),$>.2&&(t.speedlines.style.opacity=`${Zt(.3+$*.48,0,.85)}`,t.speedlines.style.transform=`rotate(${R.time*14%360}deg) scale(${1+$*.08})`),l+=L,l>.05&&(l=0,F(R))}function F(L){const R=e,B=n,Y=s;R.clearRect(0,0,B,Y);const k=12,X=ht=>B/2+(ht-0)*(B/270),$=ht=>k+Zt(ht/Ce,0,1.05)*(Y-k*2);R.fillStyle="rgba(4, 14, 26, 0.55)",R.fillRect(0,0,B,Y),R.strokeStyle="rgba(160, 220, 255, 0.07)",R.lineWidth=1;for(let ht=0;ht<Y;ht+=28)R.beginPath(),R.moveTo(0,ht),R.lineTo(B,ht),R.stroke();R.beginPath();const ot=60;for(let ht=0;ht<=ot;ht++){const St=ht/ot*Ce,Ut=X(Je(St)-Ze(St)),re=$(St);ht===0?R.moveTo(Ut,re):R.lineTo(Ut,re)}for(let ht=ot;ht>=0;ht--){const St=ht/ot*Ce,Ut=X(Je(St)+Ze(St)),re=$(St);R.lineTo(Ut,re)}R.closePath(),R.fillStyle="rgba(150, 210, 255, 0.16)",R.fill(),R.strokeStyle="rgba(150, 220, 255, 0.4)",R.lineWidth=1.5,R.stroke(),R.beginPath();for(let ht=0;ht<=ot;ht++){const St=ht/ot*Ce,Ut=X(Je(St)),re=$(St);ht===0?R.moveTo(Ut,re):R.lineTo(Ut,re)}if(R.setLineDash([5,7]),R.strokeStyle="rgba(255, 255, 255, 0.3)",R.lineWidth=1,R.stroke(),R.setLineDash([]),L.gates)for(const ht of L.gates){const St=X(ht.x),Ut=$(ht.t);R.beginPath(),R.arc(St,Ut,4.5,0,Math.PI*2),R.fillStyle=ht.collected?"#2ee6a6":"#16d6ff",R.fill(),R.strokeStyle="rgba(255,255,255,0.8)",R.lineWidth=1,R.stroke()}if(L.kickers)for(const ht of L.kickers){const St=X(ht.x),Ut=$(ht.t);R.beginPath(),R.moveTo(St,Ut-4.5),R.lineTo(St+4.5,Ut+3.5),R.lineTo(St-4.5,Ut+3.5),R.closePath(),R.fillStyle="#ff7a1a",R.fill()}if(L.rails){R.strokeStyle="#ffd23f",R.lineWidth=2;for(const ht of L.rails){const St=X(ht.xStart),Ut=$(ht.tStart),re=X(ht.xEnd),qt=$(ht.tEnd);R.beginPath(),R.moveTo(St,Ut),R.lineTo(re,qt),R.stroke()}}const Mt=$(Ce);for(let ht=0;ht<8;ht++)R.fillStyle=ht%2?"#f4f9ff":"#0a1420",R.fillRect(ht/8*B,Mt-3,B/8,6);R.fillStyle="rgba(255,255,255,0.65)",R.font="700 13px Bahnschrift, Arial, sans-serif",R.textAlign="left",R.fillText("TOP",6,14),R.textAlign="right",R.fillText("FINISH",B-6,Y-4);const Q=X(L.playerX||0),Et=$(L.t||0),Lt=L.yaw||0;R.save(),R.translate(Q,Et),R.rotate(-Lt),R.beginPath(),R.arc(0,0,10,0,Math.PI*2),R.fillStyle="rgba(255, 122, 26, 0.22)",R.fill(),R.beginPath(),R.moveTo(0,9),R.lineTo(6,-4),R.lineTo(0,-1),R.lineTo(-6,-4),R.closePath(),R.fillStyle="#ff7a1a",R.fill(),R.strokeStyle="#fff",R.lineWidth=1.5,R.stroke(),R.restore()}function C(L){le("results-kicker").textContent=L.finished?"RUN COMPLETE":"TIME UP",le("results-title").textContent=L.finished?L.courseTitle||"APEX DESCENT":"SO CLOSE",le("results-score").textContent=Mi(L.score),le("results-best").textContent=`PERSONAL BEST ${Mi(L.best)}${L.newBest?"  •  NEW BEST!":""}`,le("results-time").textContent=yf(L.runTime||0),le("results-speed").innerHTML=`${Math.round(L.topSpeedKmh)} <small>KM/H</small>`,le("results-trick").textContent=L.bestTrick||"—",le("results-gates").textContent=`${L.gatesHit} / ${L.gatesTotal}`,le("results-combo").textContent=Mi(L.bestCombo);const R=le("results-medal");R.textContent=L.medal,R.className=`medal ${L.medal==="S"?"":L.medal==="A"?"silver":"bronze"}`;const B=le("results-legend");if(B)for(const k of B.querySelectorAll("[data-medal]"))k.classList.toggle("active",k.dataset.medal===L.medal);const Y=le("results-trick");Y&&(Y.title=L.bestTrick||""),S("results")}function U(L){f=L,t.muteBtn&&(t.muteBtn.textContent=`SOUND: ${L?"OFF":"ON"}`)}le("start-btn")?.addEventListener("click",()=>i.onStart?.()),le("resume-btn")?.addEventListener("click",()=>i.onResume?.()),le("restart-btn")?.addEventListener("click",()=>i.onRestart?.()),le("again-btn")?.addEventListener("click",()=>i.onRestart?.()),le("menu-btn")?.addEventListener("click",()=>i.onMenu?.()),t.muteBtn?.addEventListener("click",()=>i.onMute?.());const P=le("controls-toggle"),O=document.querySelector(".control-card");P?.addEventListener("click",()=>{if(!O)return;const L=O.classList.toggle("collapsed");P.textContent=L?"SHOW":"HIDE",P.setAttribute("aria-expanded",String(!L))});function D(){t.loading.classList.add("done"),setTimeout(()=>t.loading.remove(),700)}return{setState:S,setBest:m,update:b,popup:_,showTrick:y,showBanner:M,flash:E,showCountdown:T,hideCountdown:x,showResults:C,setMuted:U,hideLoading:D,get muted(){return f},elements:t}}function DM({onPress:i,onRelease:t,onPause:e,onActivate:n}={}){const s=document.getElementById("touch-controls");if(!s)return{clearActive(){},root:null};const r=new Map;function o(u){const f=r.get(u);f&&(r.delete(u),f.btn.classList.remove("active"),t?.(f.code))}function a(u){const f=u.dataset.key;if(!f)return;u.addEventListener("pointerdown",p=>{if(!(p.pointerType==="mouse"&&p.button!==0)){p.preventDefault(),p.stopPropagation(),n?.(),r.has(p.pointerId)&&o(p.pointerId);try{u.setPointerCapture(p.pointerId)}catch{}r.set(p.pointerId,{code:f,btn:u}),u.classList.add("active"),i?.(f)}});const d=p=>{r.has(p.pointerId)&&(p.preventDefault?.(),o(p.pointerId))};u.addEventListener("pointerup",d),u.addEventListener("pointercancel",d),u.addEventListener("lostpointercapture",d),u.addEventListener("contextmenu",p=>p.preventDefault())}s.querySelectorAll(".tbtn[data-key]").forEach(a);const l=document.getElementById("touch-pause");if(l){const u=()=>l.classList.remove("active");l.addEventListener("pointerdown",f=>{f.pointerType==="mouse"&&f.button!==0||(f.preventDefault(),f.stopPropagation(),n?.(),l.classList.add("active"),e?.())}),l.addEventListener("pointerup",u),l.addEventListener("pointercancel",u),l.addEventListener("pointerleave",u),l.addEventListener("contextmenu",f=>f.preventDefault())}function c(){r.clear(),s.querySelectorAll(".tbtn.active").forEach(u=>u.classList.remove("active"))}return{clearActive:c,root:s}}const bf="apex-descent",NM="apex_descent",wf=/^[a-zA-Z0-9_-]{2,48}$/,UM=60,FM=2e4,OM=18e3,BM=15,Go=28,Ef=["#16d6ff","#ff6a1a","#ffd23f","#ff3d8b","#2ee6a6","#a78bfa","#fb923c","#38bdf8","#f472b6","#4ade80","#facc15","#c084fc","#2dd4bf","#fb7185","#60a5fa","#fde047"],Mr=i=>Math.round(i*100)/100,Sr=i=>Math.round(i*1e3)/1e3;function Tf(i,t,e){let n=t-i;for(;n>Math.PI;)n-=Math.PI*2;for(;n<-Math.PI;)n+=Math.PI*2;return i+n*e}function zM(){const i="abcdefghjkmnpqrstuvwxyz23456789";let t="ad-";for(let e=0;e<6;e++)t+=i[Math.floor(Math.random()*i.length)];return t}function Ho(i){return String(i||"").replace(/[^a-zA-Z0-9_.-]/g,"").slice(0,18)||`rider_${100+Math.floor(Math.random()*900)}`}function Af(i){return Math.max(0,Math.round(i||0)).toLocaleString("en-US")}function kM(){const i=document.createElement("canvas");i.width=i.height=64;const t=i.getContext("2d"),e=t.createRadialGradient(32,32,2,32,32,30);e.addColorStop(0,"rgba(255, 255, 255, 0.94)"),e.addColorStop(.45,"rgba(218, 240, 255, 0.56)"),e.addColorStop(1,"rgba(180, 224, 255, 0)"),t.fillStyle=e,t.fillRect(0,0,64,64);const n=new Zn(i);return n.colorSpace=en,n.needsUpdate=!0,n}function GM(i,t){const e=document.createElement("canvas");e.width=512,e.height=128;const n=e.getContext("2d"),s=new Zn(e);s.colorSpace=en,s.minFilter=fn;const r=new Ac({map:s,transparent:!0,depthTest:!1,depthWrite:!1}),o=new rh(r);o.scale.set(3.6,.9,1),o.renderOrder=900;let a="";function l(c,u,f){const d=`${c}|${u}|${f}`;if(d===a)return;a=d,n.clearRect(0,0,e.width,e.height),n.font="800 30px Arial, system-ui, sans-serif";const p=`@${c}`,g=n.measureText(p).width;n.font="700 22px Arial, system-ui, sans-serif";const S=f?`${u} PTS · ${f}`:`${u} PTS`,m=n.measureText(S).width,h=Math.min(492,Math.max(210,Math.max(g+46,m+24)+46)),_=(e.width-h)*.5,y=12,M=104;n.fillStyle="rgba(6, 16, 29, 0.84)",n.strokeStyle=t,n.lineWidth=3,n.beginPath(),n.roundRect(_,y,h,M,22),n.fill(),n.stroke(),n.fillStyle=t,n.beginPath(),n.arc(_+28,y+36,9,0,Math.PI*2),n.fill(),n.fillStyle="#f4f9ff",n.font="800 30px Arial, system-ui, sans-serif",n.textBaseline="middle",n.fillText(p,_+48,y+37),n.fillStyle="#ffd23f",n.font="700 22px Arial, system-ui, sans-serif",n.fillText(S,_+24,y+76),s.needsUpdate=!0}return l(i,"0",""),{sprite:o,redraw:l,dispose:()=>{s.dispose(),r.dispose()}}}function HM(i){const t=new Ie,e=new Ie;e.position.set(0,.9,0),t.add(e);const n=new Ie;n.position.set(0,-.9,0),e.add(n);const s=new $t(i),r=new Bt({color:s,roughness:.55,metalness:.08}),o=new Bt({color:1712688,roughness:.72}),a=new Bt({color:16054783,roughness:.35,metalness:.15}),l=new Bt({color:1496831,emissive:s,emissiveIntensity:.35,roughness:.15,metalness:.7}),c=new Bt({color:s,emissive:s,emissiveIntensity:.16,roughness:.32,metalness:.25}),u=new Bt({color:726568,roughness:.65}),f=new nt(new se(.34,.045,1.72),c);f.position.set(0,.04,0),f.castShadow=!0,n.add(f);const d=new nt(new se(.32,.04,.22),u);d.position.set(0,.075,-.92),d.rotation.x=.32;const p=new nt(new se(.32,.04,.22),u);p.position.set(0,.075,.92),p.rotation.x=-.32,n.add(d,p);const g=new Ie;g.rotation.y=1.18,n.add(g);const S=new se(.18,.66,.2),m=new nt(S,o);m.position.set(-.22,.42,0),m.rotation.z=.12,m.castShadow=!0;const h=new nt(S,o);h.position.set(.22,.42,0),h.rotation.z=-.12,h.castShadow=!0,g.add(m,h);const _=new nt(new se(.48,.58,.28),r);_.position.set(0,1.04,0),_.castShadow=!0,g.add(_);const y=new nt(new se(.14,.12,.62),l);y.position.set(-.08,1.28,.36),y.rotation.x=.22,g.add(y);const M=new se(.48,.13,.14),E=new nt(M,r);E.position.set(-.42,1.12,.02),E.rotation.z=.28;const T=new nt(M,r);T.position.set(.42,1.12,-.02),T.rotation.z=-.22,g.add(E,T);const x=new nt(new yn(.175,12,10),a);x.position.set(0,1.5,0),x.castShadow=!0,g.add(x);const b=new nt(new se(.24,.09,.14),l);b.position.set(.05,1.5,-.12),g.add(b);const F=new as({color:s,transparent:!0,opacity:.72,side:Ye}),C=new nt(new Dc(.26,.46,16),F);return C.position.set(0,.14,.96),C.visible=!1,n.add(C),{root:t,trickPivot:e,body:n,armL:E,armR:T,scarf:y,boostGlow:C}}function VM(i,t){const e=new Float32Array(Go*3),n=new Pe;n.setAttribute("position",new me(e,3));const s=new ah({color:new $t(t),transparent:!0,opacity:.62,depthWrite:!1}),r=new lh(n,s);r.frustumCulled=!1,i.add(r);const o=[];let a=0,l=0,c=0,u=!1;function f(p,g,S,m){if(u){const h=(p-a)**2+(g-l)**2+(S-c)**2;if(h>225)for(let _=0;_<Go;_++)o[_]=[p,g+.1,S];else h>.35&&(o.pop(),o.unshift([p,g+(m?.08:.16),S]))}else{o.length=0;for(let h=0;h<Go;h++)o.push([p,g+.1,S]);u=!0}a=p,l=g,c=S;for(let h=0;h<Go;h++)e[h*3]=o[h][0],e[h*3+1]=o[h][1],e[h*3+2]=o[h][2];n.attributes.position.needsUpdate=!0}function d(){i.remove(r),n.dispose(),s.dispose()}return{push:f,dispose:d}}class WM{constructor(t){this.tex=kM(),this.max=200,this.positions=new Float32Array(this.max*3),this.life=new Float32Array(this.max),this.maxLife=new Float32Array(this.max),this.vel=new Float32Array(this.max*3),this.cursor=0;const e=new Pe;e.setAttribute("position",new me(this.positions,3));const n=new ch({size:1.5,map:this.tex,color:15661311,transparent:!0,opacity:.76,depthWrite:!1,sizeAttenuation:!0});this.points=new Zo(e,n),this.points.frustumCulled=!1,t.add(this.points);for(let s=0;s<this.max;s++)this.positions[s*3+1]=-99999}emit(t,e,n,s,r,o,a=2){for(let l=0;l<a;l++){const c=this.cursor;this.cursor=(this.cursor+1)%this.max;const u=c*3;this.positions[u]=t+(Math.random()-.5)*.45,this.positions[u+1]=e+.14+Math.random()*.22,this.positions[u+2]=n+(Math.random()-.5)*.45,this.vel[u]=s+(Math.random()-.5)*2.2,this.vel[u+1]=r+1.1+Math.random()*1.8,this.vel[u+2]=o+(Math.random()-.5)*2.2,this.life[c]=.001,this.maxLife[c]=.42+Math.random()*.4}}tick(t){let e=!1;for(let n=0;n<this.max;n++){if(this.life[n]<=0)continue;this.life[n]+=t;const s=n*3;if(this.life[n]>=this.maxLife[n]){this.life[n]=0,this.positions[s+1]=-99999,e=!0;continue}this.vel[s]*=.93,this.vel[s+1]-=4.2*t,this.vel[s+2]*=.93,this.positions[s]+=this.vel[s]*t,this.positions[s+1]+=this.vel[s+1]*t,this.positions[s+2]+=this.vel[s+2]*t,e=!0}e&&(this.points.geometry.attributes.position.needsUpdate=!0)}}function XM(i){if(!i||typeof i!="object"||typeof i.x!="number"||typeof i.y!="number"||typeof i.z!="number")return null;const t=(e,n=0)=>typeof i[e]=="number"&&Number.isFinite(i[e])?i[e]:n;return{x:t("x"),y:t("y"),z:t("z"),h:t("h"),p:t("p"),r:t("r"),spd:t("spd"),sc:t("sc"),air:t("air"),sp:t("sp"),fl:t("fl"),grb:t("grb"),bst:t("bst"),prog:t("prog"),cid:t("cid",1),m:typeof i.m=="string"?i.m:"playing"}}function qM(i,t,{finishT:e,courseId:n,onJoinFriend:s}){const r=new URLSearchParams(location.search),o=r.get("room")||"";let a=wf.test(o)?o:"public";const l=r.get("ws")||"",c=/^wss?:\/\//i.test(l)?l.replace(/\/+$/,""):location.hostname==="clay.now"||location.hostname.endsWith(".clay.now")?`wss://${location.host}`:"wss://clay.now";let u=null;try{u=localStorage.getItem("clay.mp.handle")}catch{}const f=Ho(r.get("handle")||u);try{localStorage.setItem("clay.mp.handle",f)}catch{}const d=`ad_${Math.random().toString(36).slice(2,10)}${Date.now().toString(36).slice(-4)}`,p=r.get("notags")==="1",g=r.get("hud")==="0",S=new Ie;S.name="clay-mp-peers",i.add(S);const m=new WM(i),h=new Map;let _=null,y=null,M=!1,E=1e3,T=null,x=null,b=0,F=0,C=0,U=null,P=null,O=null,D=null,L=null,R=null,B=null;if(!g){const gt=document.createElement("style");gt.textContent=`
      #clay-mp-bar {
        position: fixed; top: 8px; left: 50%; transform: translateX(-50%); z-index: 95;
        display: flex; align-items: center; gap: 7px;
        padding: 5px 10px; border-radius: 999px;
        background: rgba(6, 16, 29, 0.8);
        border: 1px solid rgba(160, 220, 255, 0.28);
        box-shadow: 0 8px 24px rgba(2, 8, 18, 0.45);
        backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px);
        color: #f4f9ff; font: 600 12px/1.1 system-ui, -apple-system, Segoe UI, sans-serif;
        pointer-events: auto; user-select: none; white-space: nowrap;
      }
      #clay-mp-bar .cmp-dot {
        width: 8px; height: 8px; border-radius: 50%; flex: none;
        background: #f59e0b; box-shadow: 0 0 8px rgba(245, 158, 11, 0.7);
      }
      #clay-mp-bar .cmp-dot.live {
        background: #2ee6a6; box-shadow: 0 0 8px rgba(46, 230, 166, 0.88);
      }
      #clay-mp-bar .cmp-room {
        padding: 2px 7px; border-radius: 999px;
        background: rgba(22, 214, 255, 0.14); color: #7fe9ff;
        font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 11px;
      }
      #clay-mp-bar button {
        appearance: none; border: 1px solid rgba(255, 255, 255, 0.22);
        background: rgba(255, 255, 255, 0.1); color: #f4f9ff;
        padding: 4px 8px; border-radius: 999px; cursor: pointer;
        font: 700 11px/1.1 system-ui, -apple-system, sans-serif;
        transition: background 0.14s ease, border-color 0.14s ease;
      }
      #clay-mp-bar button:hover { background: rgba(255, 255, 255, 0.22); border-color: rgba(255, 255, 255, 0.45); }
      #clay-mp-bar button.cmp-join {
        background: rgba(255, 106, 26, 0.28); border-color: rgba(255, 138, 46, 0.78); color: #fff4e8;
      }
      #clay-mp-bar button.cmp-join:hover { background: rgba(255, 106, 26, 0.45); }
      #clay-mp-standings {
        position: fixed; top: 146px; left: 26px; z-index: 80;
        min-width: 232px; max-width: 280px;
        padding: 8px 11px; border-radius: 10px;
        background: linear-gradient(135deg, rgba(6, 18, 32, 0.82), rgba(8, 28, 46, 0.62));
        border-left: 3px solid #16d6ff;
        border-top: 1px solid rgba(160, 220, 255, 0.2);
        backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px);
        color: #f4f9ff; font: 600 11px/1.38 system-ui, -apple-system, sans-serif;
        font-variant-numeric: tabular-nums;
        pointer-events: none; user-select: none; display: none;
      }
      #clay-mp-standings .cmp-st-head {
        display: flex; justify-content: space-between;
        font-size: 10px; letter-spacing: 0.14em; text-transform: uppercase;
        color: #7fe9ff; margin-bottom: 5px;
      }
      #clay-mp-standings .cmp-st-row {
        display: flex; align-items: center; gap: 6px; padding: 2px 0;
      }
      #clay-mp-standings .cmp-st-row.me { color: #ffd23f; font-weight: 800; }
      #clay-mp-standings .cmp-st-rank { width: 16px; color: #9fb6cc; text-align: right; }
      #clay-mp-standings .cmp-st-swatch { width: 7px; height: 7px; border-radius: 50%; flex: none; }
      #clay-mp-standings .cmp-st-name { flex: 1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      #clay-mp-standings .cmp-st-meta { color: #cce7ff; white-space: nowrap; }
    `,document.head.appendChild(gt),U=document.createElement("div"),U.id="clay-mp-bar",U.innerHTML=`
      <span class="cmp-dot" title="Connecting..."></span>
      <span class="cmp-count">1 rider</span>
      <span class="cmp-room"></span>
      <button type="button" data-act="invite">Invite</button>
      <button type="button" data-act="private">Private</button>
      <button type="button" class="cmp-join" data-act="join" style="display:none">Join friend</button>
    `;for(const J of["pointerdown","mousedown","keydown","keyup"])U.addEventListener(J,rt=>rt.stopPropagation());U.addEventListener("click",J=>{J.stopPropagation();const rt=J.target.closest("button");if(!rt)return;rt.blur();const xt=rt.dataset.act;if(xt==="invite")k(rt);else if(xt==="private")Mt(zM()),k(L||rt);else if(xt==="join"){const Pt=X();Pt&&s(Pt.cur,Pt.handle)}}),document.body.appendChild(U),P=U.querySelector(".cmp-dot"),O=U.querySelector(".cmp-count"),D=U.querySelector(".cmp-room"),L=U.querySelector('[data-act="invite"]'),R=U.querySelector('[data-act="join"]'),B=document.createElement("div"),B.id="clay-mp-standings",document.body.appendChild(B)}function Y(){return`https://clay.now/?exp=${NM}&room=${encodeURIComponent(a)}`}function k(gt){const J=Y(),rt=gt.textContent||"Invite",xt=()=>{gt.textContent="Copied!",setTimeout(()=>{gt.textContent=rt},1600)};navigator.clipboard?.writeText?navigator.clipboard.writeText(J).then(xt,()=>prompt("Copy invite link:",J)):prompt("Copy invite link:",J)}function X(){let gt=null;for(const J of h.values())J.hasState&&(!gt||J.cur.m==="playing"&&gt.cur.m!=="playing"||J.cur.sc>gt.cur.sc)&&(gt=J);return gt}function $(){if(!U)return;const gt=1+h.size;P.classList.toggle("live",M),P.title=M?"Connected to Clay relay":"Local / reconnecting",O.textContent=gt===1?"1 rider":`${gt} riders`,D.textContent=`#${a}`,R.style.display=X()?"":"none",B&&h.size===0&&(B.style.display="none")}function ot(){for(const gt of h.values())S.remove(gt.rig.root),gt.trail.dispose(),gt.tag&&(S.remove(gt.tag.sprite),gt.tag.dispose());h.clear(),$()}function Mt(gt){if(!wf.test(gt))return;try{y?.postMessage({t:"peer_leave",peerId:d})}catch{}a=gt;const J=new URL(location.href);J.searchParams.set("room",a);try{history.replaceState(null,"",J.toString())}catch{}ot(),Ut(),$()}function Q(gt,J,rt){if(!gt||gt===d)return null;let xt=h.get(gt);if(xt)xt.lastSeen=performance.now(),J&&Ho(J)!==xt.handle&&(xt.handle=Ho(J));else{if(h.size>=BM)return null;const Pt=typeof rt=="string"&&/^#[0-9a-f]{3,8}$/i.test(rt)?rt:Ef[C++%Ef.length],Ct=Ho(J),Xt=HM(Pt);Xt.root.visible=!1,S.add(Xt.root);const Ot=VM(i,Pt),V=p?null:GM(Ct,Pt);V&&(V.sprite.visible=!1,S.add(V.sprite));const H={x:0,y:0,z:0,h:0,p:0,r:0,spd:0,sc:0,air:0,sp:0,fl:0,grb:0,bst:0,prog:0,cid:n,m:"playing"};xt={id:gt,handle:Ct,color:Pt,rig:Xt,trail:Ot,tag:V,lastSeen:performance.now(),hasState:!1,target:{...H},cur:{...H},sprayAcc:0},h.set(gt,xt),$()}return xt}function Et(gt){const J=h.get(gt);J&&(S.remove(J.rig.root),J.trail.dispose(),J.tag&&(S.remove(J.tag.sprite),J.tag.dispose()),h.delete(gt),$())}function Lt(gt,J){const rt=XM(J);rt&&(gt.target=rt,gt.lastSeen=performance.now(),gt.hasState||(gt.cur={...rt},gt.hasState=!0,$()))}function ht(gt){if(!gt||typeof gt!="object")return;const J=gt.t;if(J==="room_init"&&gt.players&&typeof gt.players=="object")for(const[rt,xt]of Object.entries(gt.players)){if(rt===d||!xt)continue;const Pt=Q(rt,xt.handle,xt.color);Pt&&xt.state&&Lt(Pt,xt.state)}else if(J==="peer_join"&&gt.player&&typeof gt.player=="object"){const rt=gt.player.peerId||gt.player.id,xt=Q(rt,gt.player.handle,gt.player.color);xt&&gt.player.state&&Lt(xt,gt.player.state)}else if(J==="peer_leave"&&typeof gt.peerId=="string")Et(gt.peerId);else if(J==="state"&&typeof gt.peerId=="string"){const rt=Q(gt.peerId,gt.handle,gt.color);rt&&gt.state&&Lt(rt,gt.state)}}function St(){if(T!==null)return;const gt=E;E=Math.min(15e3,Math.round(E*1.7)),T=setTimeout(()=>{T=null,Ut()},gt)}function Ut(){if(T!==null&&(clearTimeout(T),T=null),x!==null&&(clearInterval(x),x=null),_){try{_.onopen=_.onmessage=_.onclose=_.onerror=null,_.close()}catch{}_=null}if(y){try{y.close()}catch{}y=null}if(M=!1,$(),typeof BroadcastChannel<"u")try{y=new BroadcastChannel(`clay-game:${bf}:${a}`),y.onmessage=rt=>{rt.data&&rt.data.peerId!==d&&ht(rt.data)}}catch{}const gt=`${c}/ws/game/${bf}/${encodeURIComponent(a)}?mode=owner&uid=${encodeURIComponent(d)}&handle=${encodeURIComponent(f)}`;try{_=new WebSocket(gt)}catch{St();return}const J=_;J.onopen=()=>{_===J&&(M=!0,E=1e3,$(),x=setInterval(()=>{if(_?.readyState===WebSocket.OPEN)try{_.send(JSON.stringify({t:"ping"}))}catch{}},FM))},J.onmessage=rt=>{if(!(_!==J||typeof rt.data!="string"))try{ht(JSON.parse(rt.data))}catch{}},J.onclose=()=>{_===J&&(M=!1,x!==null&&(clearInterval(x),x=null),$(),St())},J.onerror=()=>{try{J.close()}catch{}}}const re=()=>{try{y?.postMessage({t:"peer_leave",peerId:d})}catch{}};addEventListener("pagehide",re),addEventListener("beforeunload",re),Ut(),$();function qt(gt,J,rt){if(!B||g)return;if(h.size===0||rt==="menu"){B.style.display="none";return}const xt=Math.round((J.score||0)+(J.comboTotal||0)*(J.comboMult||1)),Pt=Math.max(0,Math.min(100,-gt.z/Math.max(1,e)*100)),Ct=[{name:f,color:"#ffd23f",sc:xt,spd:gt.speed,prog:Pt,me:!0}];for(const V of h.values())Ct.push({name:V.handle,color:V.color,sc:V.cur.sc,spd:V.cur.spd,prog:V.cur.prog,me:!1});Ct.sort((V,H)=>H.sc-V.sc||H.spd-V.spd),B.style.display="block";const Xt=`<div class="cmp-st-head"><span>Freeride Standings</span><span>${Ct.length} riders</span></div>`,Ot=Ct.slice(0,7).map((V,H)=>{const W=V.name.replace(/[<>&"]/g,""),I=`${Math.round(V.spd*3.6)} km/h`;return`<div class="cmp-st-row${V.me?" me":""}">
        <span class="cmp-st-rank">${H+1}</span>
        <span class="cmp-st-swatch" style="background:${V.color}"></span>
        <span class="cmp-st-name">@${W}${V.me?" (you)":""}</span>
        <span class="cmp-st-meta">${Af(V.sc)} · ${I}</span>
      </div>`}).join("");B.innerHTML=Xt+Ot}function ae(gt,J,rt,xt,Pt){const Ct=performance.now();for(const[V,H]of h)Ct-H.lastSeen>OM&&Et(V);if(Ct-b>=UM){b=Ct;const V=Math.round((xt.score||0)+(xt.comboTotal||0)*(xt.comboMult||1)),H=Math.max(0,Math.min(100,-rt.z/Math.max(1,e)*100)),W={x:Mr(rt.x),y:Mr(rt.y),z:Mr(rt.z),h:Sr(rt.yaw||0),p:Sr(rt.groundPitch||0),r:Sr((rt.steer||0)*.55),spd:Mr(rt.speed||0),sc:V,air:rt.airborne?1:0,sp:Sr(rt.spinTotal||0),fl:Sr(rt.flipAngle||0),grb:rt.grab?1:0,bst:rt.boosting?1:0,prog:Mr(H),cid:n,m:Pt};if(_?.readyState===WebSocket.OPEN)try{_.send(JSON.stringify({t:"state",state:W}))}catch{}if(y)try{y.postMessage({t:"state",peerId:d,handle:f,state:W})}catch{}}const Xt=Math.min(1,Math.max(.05,gt*13)),Ot=t.position;for(const V of h.values()){if(!V.hasState)continue;const H=V.target,W=V.cur;if((H.x-W.x)**2+(H.y-W.y)**2+(H.z-W.z)**2>900?V.cur={...H}:(W.x+=(H.x-W.x)*Xt,W.y+=(H.y-W.y)*Xt,W.z+=(H.z-W.z)*Xt,W.h=Tf(W.h,H.h,Xt),W.p+=(H.p-W.p)*Xt,W.r+=(H.r-W.r)*Xt,W.spd+=(H.spd-W.spd)*Xt,W.sc=H.sc,W.air=H.air,W.sp+=(H.sp-W.sp)*Xt,W.fl=Tf(W.fl,H.fl,Xt),W.grb=H.grb,W.bst=H.bst,W.prog+=(H.prog-W.prog)*Xt,W.cid=H.cid,W.m=H.m),V.rig.root.visible=!0,V.rig.root.position.set(W.x,W.y,W.z),V.rig.root.rotation.order="YXZ",V.rig.root.rotation.y=-W.h,V.rig.root.rotation.x=W.p,V.rig.root.rotation.z=-W.r,W.air>.5?(V.rig.trickPivot.rotation.order="YXZ",V.rig.trickPivot.rotation.y=W.sp,V.rig.trickPivot.rotation.x=W.fl,V.rig.trickPivot.rotation.z=W.grb>.5?.35:0,V.rig.armL.rotation.z=W.grb>.5?-.65:.45,V.rig.armR.rotation.z=W.grb>.5?.55:-.45):(V.rig.trickPivot.rotation.set(0,0,0),V.rig.armL.rotation.z=.26+Math.sin(J*5)*.05,V.rig.armR.rotation.z=-.22-Math.sin(J*5)*.05),V.rig.scarf.rotation.y=Math.sin(J*12+W.x)*(.12+Math.min(.4,W.spd*.01)),V.rig.boostGlow.visible=W.bst>.5,V.trail.push(W.x,W.y,W.z,W.air<.5),W.air<.5&&W.spd>5&&gt>0&&(W.x-Ot.x)**2+(W.z-Ot.z)**2<260*260){const at=Math.min(1,Math.abs(W.r)*2.1);V.sprayAcc+=gt*(9+W.spd*.75+at*28);const At=Math.floor(V.sprayAcc);if(At>0){V.sprayAcc-=At;const st=Math.sin(W.h),zt=-Math.cos(W.h),Gt=Math.sign(W.r||1),Vt=-zt*Gt,N=st*Gt;m.emit(W.x-st*.6,W.y,W.z-zt*.6,-st*2+Vt*(1.2+at*3.5),.8+at*1.5,-zt*2+N*(1.2+at*3.5),Math.min(4,At))}}if(V.tag){const ct=Math.hypot(W.x-Ot.x,W.y-Ot.y,W.z-Ot.z),at=ct>1.8&&ct<360;if(V.tag.sprite.visible=at,at){const At=`${Math.round(W.spd*3.6)} km/h`,st=W.air>.5?`AIR · ${At}`:W.bst>.5?`BOOST · ${At}`:At;V.tag.redraw(V.handle,Af(W.sc),st);const zt=Math.max(.85,Math.min(3.5,.75+ct*.022));V.tag.sprite.position.set(W.x,W.y+2.45+ct*.012,W.z),V.tag.sprite.scale.set(3.6*zt,.9*zt,1)}}}m.tick(gt),Ct-F>=250&&(F=Ct,R&&(R.style.display=X()?"":"none"),qt(rt,xt,Pt))}return{tick:ae}}const Ss=new URLSearchParams(location.search),Gc=120,ba=100,YM=16.5,KM=document.getElementById("game-canvas");window.matchMedia?.("(pointer: coarse)").matches&&document.body.classList.add("touch-device");function Yh(){return document.body.classList.contains("touch-device")?1.5:1.75}const Gn=new tv({canvas:KM,antialias:!1,powerPreference:"high-performance",stencil:!1});Gn.info.autoReset=!1;Gn.shadowMap.autoUpdate=!1;Gn.setPixelRatio(Math.min(window.devicePixelRatio||1,Yh()));Gn.setSize(window.innerWidth,window.innerHeight);const ri=new ap,Qe=new ti(66,window.innerWidth/window.innerHeight,.12,7e3),gi=new rv(Gn);gi.addPass(new ov(ri,Qe));const Kh=new sr(new It(window.innerWidth,window.innerHeight),.26,.55,.92);gi.addPass(Kh);gi.addPass(new lv);const $M={uniforms:{tDiffuse:{value:null},uTime:{value:0},uSpeed:{value:0},uBoost:{value:0},uBail:{value:0}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    precision highp float;
    uniform sampler2D tDiffuse;
    uniform float uTime;
    uniform float uSpeed;
    uniform float uBoost;
    uniform float uBail;
    varying vec2 vUv;

    float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }

    void main() {
      vec2 c = vUv - 0.5;
      float r2 = dot(c, c);
      // Radial speed blur + subtle chromatic fringe at the edges.
      float blur = (uSpeed * 0.022 + uBoost * 0.018) * smoothstep(0.04, 0.3, r2);
      float ca = (0.0006 + uSpeed * 0.0016 + uBail * 0.003) * (0.35 + r2 * 2.0);
      vec3 col;
      if (uSpeed + uBoost < 0.0001) {
        // Blur is exactly zero: all four loop taps collapse to the same UV.
        // Keep the chromatic fringe with 3 fetches instead of 12.
        col.r = texture2D(tDiffuse, vUv + c * ca).r;
        col.g = texture2D(tDiffuse, vUv).g;
        col.b = texture2D(tDiffuse, vUv - c * ca).b;
      } else {
        col = vec3(0.0);
        float total = 0.0;
        for (int i = 0; i < 4; i++) {
          float f = float(i) / 3.0;
          vec2 uv = vUv - c * blur * f;
          col.r += texture2D(tDiffuse, uv + c * ca).r * (1.0 - f * 0.45);
          col.g += texture2D(tDiffuse, uv).g * (1.0 - f * 0.45);
          col.b += texture2D(tDiffuse, uv - c * ca).b * (1.0 - f * 0.45);
          total += (1.0 - f * 0.45);
        }
        col /= total;
      }

      // Filmic grade: rich saturation, golden warm highlights, cool blue shadows.
      float luma = dot(col, vec3(0.2126, 0.7152, 0.0722));
      col = mix(vec3(luma), col, 1.2);
      col = (col - 0.5) * 1.115 + 0.5;
      col += vec3(0.032, 0.013, -0.02) * smoothstep(0.55, 1.0, luma);
      col += vec3(-0.014, 0.004, 0.028) * (1.0 - smoothstep(0.02, 0.42, luma));

      // Vignette + tiny film grain.
      float vig = smoothstep(1.0, 0.28, r2 * 1.72);
      col *= mix(0.76, 1.0, vig);
      float g = hash(floor(vUv * vec2(1280.0, 720.0)) + floor(uTime * 24.0));
      col += (g - 0.5) * 0.018;

      gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
    }
  `},Ki=new Oh($M);gi.addPass(Ki);const Nr=Bv(ri,Gn),ZM=Cv(ri);Pv(ri);const $h=Hv(ri),JM=Kv(ri),si=iM(ri),pl=aM(ri),$n=dM(ri),Hc=vM(ri),Rn=LM(),QM=qM(ri,Qe,{finishT:Ce,courseId:ln,onJoinFriend:i=>{const t=Zt(-i.z-8,0,Math.max(0,Ce-40)),e=Je(t),n=Math.max(4,Ze(t)-3),s=i.x>=e?-4.5:4.5,r=Zt(i.x-e+s,-n,n),o=Math.max(18,i.spd||26);he!=="playing"?Bi({skipCountdown:!0,startT:t,lateral:r,startSpeed:o}):ta(t,r,o)}}),jM=si.rails.map(i=>({...i,xStart:i.xAt(i.tStart),xEnd:i.xAt(i.tEnd)}));let he="loading",Ar=!1,Ur=0,$i=Ss.get("frozen")==="1",Vc=!1;const Le=IM({onStart:()=>Bi(),onResume:()=>Ts(),onRestart:()=>Bi({skipCountdown:!0}),onMenu:()=>iS(),onMute:()=>Xc()}),v={x:0,y:0,z:0,yaw:0,moveYaw:0,steer:0,speed:0,vy:0,grounded:!0,airborne:!1,airTime:0,airPeak:0,spinTotal:0,flipAngle:0,flipTotal:0,flipVel:0,grab:0,grabTime:0,boost:45,boosting:!1,braking:!1,tucking:!1,grinding:null,bail:0,bailTimer:0,bailSpin:0,bailSpinVel:0,landPulse:0,groundPitch:0,prevT:0,topSpeed:0,collideCooldown:0,sprayAccum:0,sparkAccum:0},bt={timeLeft:Gc,runTime:0,score:0,comboCount:0,comboTotal:0,comboTimer:0,comboMult:1,comboLabel:"",gatesHit:0,bestCombo:0,bestTrick:null,bestTrickPoints:0,best:Number(localStorage.getItem(kn.bestKey)||0)||0,bumpLaunched:!1,finished:!1,shake:0,startedAt:0},cn=new Set,rr=new Set,ys=new Map;let Fi=!1,Gi=0;const $e=new z,tn=new z;let ts=0,ni=66,Fr=0,or=!1,Rr=0;function Cr(i){const t=(Je(i+1)-Je(i-1))*.5;return Math.atan2(t,1)}function Zh(i,t,e,n){const s=Kr(t-i);return Kr(i+s*(1-Math.exp(-e*n)))}function Wc(){bt.timeLeft=Gc,bt.runTime=0,bt.score=0,bt.comboCount=0,bt.comboTotal=0,bt.comboTimer=0,bt.comboMult=1,bt.comboLabel="",bt.gatesHit=0,bt.bestCombo=0,bt.bestTrick=null,bt.bestTrickPoints=0,bt.finishBonus=0,bt.bumpLaunched=!1,bt.finished=!1,bt.shake=0;for(const i of si.gates)i.collected=!1;for(const i of si.kickers)i.launched=!1;for(const i of Le.elements.progressMarks.children)i.classList.remove("hit");Hc.clear(),wa(0,0,0),v.boost=45,v.topSpeed=0,Le.hideCountdown(),Le.elements.stateBanner.classList.remove("on"),Le.elements.trickCallout.classList.remove("on"),Ur=0}function wa(i,t=0,e=0){const n=Je(i)+t,s=-i,r=ge(n,s);v.x=n,v.y=r,v.z=s,v.yaw=Cr(i),v.moveYaw=v.yaw,v.steer=0,v.speed=e,v.vy=0,v.grounded=!0,v.airborne=!1,v.airTime=0,v.airPeak=0,v.spinTotal=0,v.flipAngle=0,v.flipTotal=0,v.flipVel=0,v.grab=0,v.grabTime=0,v.lastGrab=0,v.boosting=!1,v.braking=!1,v.tucking=!1,v.grinding=null,v.bail=0,v.bailTimer=0,v.bailSpin=0,v.bailSpinVel=0,v.landPulse=0,v.groundPitch=Math.atan((ge(n,s-1.2)-ge(n,s+1.2))/2.4),v.prevT=i,v.collideCooldown=0,v.sprayAccum=0,v.sparkAccum=0,Fi=!1,Gi=0,ts=v.yaw,or=!1}function ta(i,t=0,e=28){wa(i,t,e),to()}function Jh(i,t){const e=Math.sin(ts),n=-Math.cos(ts),s=Math.cos(ts),r=Math.sin(ts),o=Zt(v.speed/44,0,1.25),a=v.boosting?1:0,l=4.55+o*.55+a*.32-(v.airborne?.32:0)+(v.grinding?.15:0),c=2.66+o*.18+a*.04-(v.airborne?.22:0)+(v.grinding?.08:0);i.set(v.x-e*l+s*-3.6,v.y+c,v.z-n*l+r*-3.6);const u=ge(i.x,i.z)+1.05;i.y<u&&(i.y=u);const f=$h.nearColliders(i.x,i.z);for(let p=0;p<f.length;p++){const g=f[p],S=i.x-g.x,m=i.z-g.z,h=g.r+2.1,_=S*S+m*m;if(_<h*h){const y=Math.sqrt(_)||.001;i.x=g.x+S/y*h,i.z=g.z+m/y*h}}const d=8+o*2.1+a*.9;t.set(v.x+e*d+s*(v.steer*.2-.25),v.y+1.2+(v.airborne?.12:0),v.z+n*d+r*(v.steer*.2-.25))}const $s=new z,Zs=new z;function to(){Jh($s,Zs),$e.copy($s),tn.copy(Zs),Fr=0,or=!0}function Qh(i,t=!1){const e=v.airborne?v.moveYaw:v.yaw;if(t||!or)ts=e,to();else{ts=Zh(ts,e,v.airborne?3.2:9,i),Jh($s,Zs);const u=v.airborne?14:19;$e.x=ue($e.x,$s.x,u,i),$e.y=ue($e.y,$s.y,11,i),$e.z=ue($e.z,$s.z,u,i),tn.x=ue(tn.x,Zs.x,13,i),tn.y=ue(tn.y,Zs.y,11,i),tn.z=ue(tn.z,Zs.z,13,i)}const s=62+Zt(v.speed/44,0,1.25)*5+(v.boosting?4:0)-(v.airborne?2:0);ni=ue(ni,s,5,i);const r=-v.steer*.055+(v.bail>0?.22*Math.sin(v.bailTimer*10):0);Fr=ue(Fr,r,6,i);const o=bt.shake,a=performance.now()*.001,l=Math.sin(a*71.3)*o*.13+Math.sin(a*43.1)*o*.06,c=Math.cos(a*63.7)*o*.12+Math.sin(a*37.9)*o*.05;Qe.position.set($e.x+l,$e.y+c,$e.z),Qe.up.set(0,1,0),Qe.lookAt(tn.x+l*.4,tn.y+c*.4,tn.z),Qe.rotateZ(Fr),Math.abs(Qe.fov-ni)>.01&&(Qe.fov=ni,Qe.updateProjectionMatrix())}function tS(i,t){const e=t*.07,n=v.x,s=v.y,r=v.z,o=new z(n+11.2+Math.sin(e)*1.6,s+5.1+Math.sin(e*.8)*.3,r+17.5+Math.cos(e*.9)*1.2),a=new z(n-12.5,s+2.6,r-70);or?($e.x=ue($e.x,o.x,2.2,i),$e.y=ue($e.y,o.y,2.2,i),$e.z=ue($e.z,o.z,2.2,i),tn.x=ue(tn.x,a.x,2.2,i),tn.y=ue(tn.y,a.y,2.2,i),tn.z=ue(tn.z,a.z,2.2,i)):($e.copy(o),tn.copy(a),or=!0),Qe.position.copy($e),Qe.up.set(0,1,0),Qe.lookAt(tn),ni=ue(ni,58,2,i),Fr=0,Qe.rotateZ(Math.sin(e*.8)*.012),Math.abs(Qe.fov-ni)>.01&&(Qe.fov=ni,Qe.updateProjectionMatrix())}function eS(i){Rr+=i*.12;const t=8.2,e=v.x,n=v.y,s=v.z,r=e+Math.sin(Rr+.6)*t,o=s+Math.cos(Rr+.6)*t,a=Math.max(ge(r,o)+1.2,n+3.2+Math.sin(Rr*.7)*.5);$e.x=ue($e.x,r,2.2,i),$e.y=ue($e.y,a,2.2,i),$e.z=ue($e.z,o,2.2,i),tn.x=ue(tn.x,e,3,i),tn.y=ue(tn.y,n+1.2,3,i),tn.z=ue(tn.z,s,3,i),Qe.position.copy($e),Qe.up.set(0,1,0),Qe.lookAt(tn),ni=ue(ni,52,2,i),Math.abs(Qe.fov-ni)>.01&&(Qe.fov=ni,Qe.updateProjectionMatrix())}function Bi(i={}){ld();const t=!!i.skipCountdown;if(he==="paused"){if(!t){Ts();return}Rn.resume?.()}if((he==="playing"||he==="countdown")&&!t)return;eo(),Wc(),Le.setState("playing");try{Rn.start()}catch{}const e=i.startT??0,n=i.lateral??0,s=i.startSpeed??14;if(i.skipCountdown){he="playing",e>0?wa(e,n,s):(v.speed=s,to()),Le.hideCountdown(),i.quiet||Le.showBanner("DROP IN",.9),bt.startedAt=performance.now();return}he="countdown",xs={index:0,timer:.62},Le.showCountdown("3","GET READY")}let xs={index:0,timer:.62};const Rf=[{n:"3",sub:"GET READY",go:!1},{n:"2",sub:"EYES DOWN THE LINE",go:!1},{n:"1",sub:"SEND IT",go:!1},{n:"GO!",sub:"DROP IN",go:!0}];function nS(i){if(Qh(i),xs.timer-=i,xs.timer<=0&&(xs.index++,xs.index<Rf.length)){const t=Rf[xs.index];Le.showCountdown(t.n,t.sub,t.go),xs.timer=t.go?.7:.62,t.go&&(he="playing",v.speed=14,bt.startedAt=performance.now(),Ur=.62,to())}}function Ts(){he==="playing"?(he="paused",Le.setState("paused"),Rn.suspend?.(),eo()):he==="paused"&&(ld(),he="playing",Le.setState("playing"),Rn.resume?.())}function Xc(){Ar=!Ar,Rn.setMuted?.(Ar),Le.setMuted(Ar)}function iS(){he="menu",Wc(),Le.setState("menu"),Le.setBest(bt.best),or=!1,Rn.resume?.()}function ui(i){if(bt.finished)return;if(bt.finished=!0,he="results",v.boosting=!1,v.braking=!1,v.grinding=null,v.airborne=!1,v.bail=0,v.speed*=.4,eo(),bt.comboCount>=2&&bt.comboTotal>bt.bestCombo&&(bt.bestCombo=bt.comboTotal),i){const n=Math.round(Math.max(0,bt.timeLeft)*12+300);bt.finishBonus=n,bt.score+=n}const t=bt.score>bt.best;if(t){bt.best=bt.score;try{localStorage.setItem(kn.bestKey,String(bt.best))}catch{}}const e=i?bt.score>=9e3?"S":bt.score>=4500?"A":bt.score>=1800?"B":"C":"C";Rn.finish?.(),Rr=Math.atan2($e.x-v.x,$e.z-v.z)-.6,Le.showResults({finished:i,courseTitle:kn.resultsTitle,score:bt.score,best:bt.best,newBest:t,runTime:bt.runTime,topSpeedKmh:v.topSpeed*3.6,bestTrick:bt.bestTrick?`${bt.bestTrick} +${Mi(bt.bestTrickPoints)}`:"—",gatesHit:bt.gatesHit,gatesTotal:si.gates.length,bestCombo:bt.bestCombo,medal:e}),Le.setBest(bt.best)}function jh(i,t,e="clean"){bt.comboCount=Math.min(5,bt.comboCount+1),bt.comboMult=bt.comboCount;const n=Math.round(t*bt.comboMult);bt.score+=n,bt.comboTotal+=n,bt.comboTimer=4.2,bt.comboLabel=i,n>bt.bestTrickPoints&&(bt.bestTrickPoints=n,bt.bestTrick=i),bt.comboCount>=2&&bt.comboTotal>bt.bestCombo&&(bt.bestCombo=bt.comboTotal),Le.showTrick(i,n,e),Rn.trick?.(e),bt.comboMult>1&&Le.popup(`x${bt.comboMult} COMBO`,"info")}function uc(){bt.comboCount=0,bt.comboTotal=0,bt.comboMult=1,bt.comboLabel="",bt.comboTimer=0}function td(i="WIPEOUT"){v.bail>0||Vc||(v.bail=1.2,v.bailTimer=1.2,v.bailSpin=0,v.bailSpinVel=(Math.random()<.5?-1:1)*4.8,v.grounded=!0,v.airborne=!1,v.grinding=null,v.flipAngle=0,v.flipVel=0,v.vy=0,v.grab=0,v.grabTime=0,v.spinTotal=0,v.flipTotal=0,v.speed*=.34,uc(),bt.shake=1,Le.flash("warm"),Le.popup(i,"bad","COMBO LOST"),Rn.bail?.(),$n.spawnBurst({x:v.x,y:v.y+.2,z:v.z},16,.75),$n.spawnRing?.({x:v.x,y:v.y+.06,z:v.z},.8))}function sS(i){i.collected=!0,bt.gatesHit++,bt.timeLeft=Math.min(Gc+30,bt.timeLeft+4),v.boost=Math.min(ba,v.boost+18),bt.score+=150,Le.popup("+4 SEC","info","BOOST GATE  +18 BOOST"),Le.flash("warm"),Rn.gate?.(),$n.spawnSparkle({x:v.x,y:v.y+1.2,z:v.z},26,6744575);const t=Le.elements.progressMarks.children[i.index];t&&t.classList.add("hit")}function Vo(i,t,e=!0){for(const n of si.gates)n.collected||!(i<n.t&&t>=n.t)||(e&&Math.abs(v.x-n.x)<=n.half?sS(n):Le.popup("GATE MISSED","bad","NO TIME BONUS"))}function ml(i,t="ollie"){v.airborne=!0,v.grounded=!1,v.vy=i,v.airTime=0,v.airPeak=0,v.spinTotal=0,v.flipAngle=0,v.flipTotal=0,v.flipVel=0,v.grab=0,v.grabTime=0,v.moveYaw=v.yaw,Gi=0,Rn.jump?.(),t==="kicker"&&(Le.popup("BIG AIR","info"),bt.shake=Math.max(bt.shake,.28)),$n.spawnBurst({x:v.x,y:v.y+.12,z:v.z},t==="kicker"?34:20,t==="kicker"?1.25:.9),$n.spawnRing?.({x:v.x,y:v.y+.06,z:v.z},t==="kicker"?1.1:.7)}function rS(){const i=ge(v.x,v.z);v.y=i,v.airborne=!1,v.grounded=!0;const t=Math.abs(Kr(v.yaw-v.moveYaw)),e=Math.abs(Math.atan2(Math.sin(v.flipAngle),Math.cos(v.flipAngle)));if(!(v.airTime<.16||t<1.05&&e<1.05)){v.yaw=v.moveYaw,v.flipAngle=0,td(t>=1.05?"SKETCHY LANDING":"UNDER-ROTATED");return}const s=Math.round(Math.abs(v.spinTotal)*180/Math.PI/180)*180,r=Math.round(Math.abs(v.flipTotal)/ac),o=v.grabTime>.16?v.lastGrab||v.grab:0;let a=0;const l=[];if(r>=1){const u=v.flipTotal>0?"BACKFLIP":"FRONTFLIP";l.push(r>=2?`DOUBLE ${u}`:u),a+=r>=2?1250:580}s>=180&&(l.push(String(s)),a+=s<=360?s/360*430:430+(s-360)/180*290),o===1?(l.push("METHOD"),a+=130+v.grabTime*200):o===2&&(l.push("INDY"),a+=130+v.grabTime*200),v.airTime>.4&&(a+=45*v.airTime);const c=t<.38&&e<.38?"perfect":"clean";if(v.yaw=v.moveYaw,v.flipAngle=0,v.flipVel=0,v.landPulse=1,v.speed*=.985,bt.shake=Math.max(bt.shake,.32+Zt(v.airTime,0,1.5)*.16),$n.spawnBurst({x:v.x,y:i+.1,z:v.z},42+Math.round(v.airTime*16),1.1+Zt(v.airTime*.55,0,.85)),$n.spawnRing?.({x:v.x,y:i+.06,z:v.z},1+Zt(v.airTime*.4,0,.8)),Rn.land?.(.55+Zt(v.airTime*.45,0,.8)),l.length>0){const u=l.join(" ");v.boost=Math.min(ba,v.boost+6+Math.min(20,a/55)),jh(u,a,c)}else Le.popup("CLEAN LANDING","info");v.airTime=0,v.grab=0,v.grabTime=0,v.spinTotal=0,v.flipTotal=0}function oS(i,t){const e=-t;let n=0;for(const s of si.kickers){const r=s.length||11,o=s.width||8.2,a=r*.5,l=o*.5;if(Math.abs(e-s.t)>a||Math.abs(i-s.x)>l)continue;const c=Zt((e-(s.t-a))/r,0,1),u=Zt((i-s.x)/l,-1,1),f=Math.abs(u),d=Math.pow(c,1.28)*s.lip*(1-.16*f*f),p=Math.pow(f,3.2)*.95*Math.pow(c,1.45);n=Math.max(n,d+p)}return n}function Cf(i){const t=v.grinding;if(!t)return;v.grinding=null;const e=240+Math.round(t.points);jh("RAIL GRIND",e,"clean"),v.boost=Math.min(ba,v.boost+8),v.airborne=!0,v.grounded=!1,v.vy=i?6.6:4.2,v.moveYaw=v.yaw,v.airTime=0,v.flipAngle=0,v.flipTotal=0,v.spinTotal=0,v.grab=0,v.grabTime=0,v.y+=.08,$n.spawnSparkle({x:v.x,y:v.y+.5,z:v.z},16,16765503),Rn.jump?.()}function aS(i,t){Ur>0&&(Ur-=i,Ur<=0&&Le.hideCountdown()),bt.shake>.001&&(bt.shake=ue(bt.shake,0,5.5,i));const e=(cn.has("KeyD")||cn.has("ArrowRight")?1:0)-(cn.has("KeyA")||cn.has("ArrowLeft")?1:0),n=cn.has("KeyW")||cn.has("ArrowUp"),s=cn.has("KeyS")||cn.has("ArrowDown"),r=cn.has("ShiftLeft")||cn.has("ShiftRight"),o=cn.has("KeyQ"),a=cn.has("KeyE");bt.comboTimer>0&&(bt.comboTimer-=i,bt.comboTimer<=0&&(bt.comboTotal>0&&Le.popup("COMBO BANKED","info",`+${Mi(bt.comboTotal)}`),uc())),bt.runTime+=i,$i||(bt.timeLeft-=i),v.collideCooldown>0&&(v.collideCooldown-=i),v.landPulse>0&&(v.landPulse=Math.max(0,v.landPulse-i*3.2));const l=-v.z;if(v.prevT=l,v.bail>0){v.bailTimer-=i,v.bail=Zt(v.bailTimer/1.2,0,1),v.speed=Math.max(4,v.speed-18*i),v.x+=Math.sin(v.moveYaw)*v.speed*i,v.z-=Math.cos(v.moveYaw)*v.speed*i,Vo(l,-v.z,!1);const R=ge(v.x,v.z);v.y=ue(v.y,R,18,i),v.bailSpin+=v.bailSpinVel*i,v.bailSpinVel=ue(v.bailSpinVel,0,2.2,i),v.steer=ue(v.steer,0,6,i),v.bailTimer<=0&&(v.bail=0,v.bailSpin=0,v.bailSpinVel=0,v.yaw=Cr(-v.z),v.moveYaw=v.yaw,v.speed=Math.max(v.speed,10)),v.boosting=!1,ms(i),!$i&&bt.timeLeft<=0&&ui(!1);return}if(v.grinding){const R=v.grinding,B=R.rail,Y=-v.z;v.speed=Math.max(20,v.speed+2.2*i);const k=Cr(Y);v.yaw=Zh(v.yaw,k,12,i),v.moveYaw=v.yaw,v.z-=Math.cos(v.yaw)*v.speed*i,Vo(l,-v.z),v.x=B.xAt(-v.z);const X=ge(v.x,v.z)+B.height+.055;if(v.y=X,v.steer=ue(v.steer,e*.35,8,i),R.points+=(64+v.speed*1.1)*i,v.boost=Math.min(ba,v.boost+3.5*i),v.sparkAccum+=i,v.sparkAccum>.02&&(v.sparkAccum=0,$n.spawnSparkle({x:v.x+(Math.random()-.5)*.3,y:v.y-.02,z:v.z+.1},5,Math.random()<.5?16765503:16747054)),Fi?(Fi=!1,Cf(!0)):-v.z>=B.tEnd-.2&&Cf(!1),ms(i),!$i){if(-v.z>=Ce)return ui(!0);if(bt.timeLeft<=0)return ui(!1)}return}if(v.airborne){v.airTime+=i,v.steer=ue(v.steer,e,12,i),v.yaw+=e*6.4*i,v.spinTotal+=e*6.4*i;const R=Gi;v.flipVel=ue(v.flipVel,R*6.4,13,i),v.flipAngle+=v.flipVel*i,v.flipTotal+=v.flipVel*i;const B=o?1:a?2:0;B!==0&&(v.grab===0&&(v.grabTime=0),v.lastGrab=B),v.grab=B,B!==0&&(v.grabTime+=i);const Y=r&&v.boost>.5;Y&&!v.boosting&&Rn.boostStart?.(),v.boosting=Y,v.boosting&&(v.boost=Math.max(0,v.boost-22*i));const k=v.speed+(v.boosting?6:0);v.x+=Math.sin(v.moveYaw)*k*i,v.z-=Math.cos(v.moveYaw)*k*i,Vo(l,-v.z),v.speed=Math.max(8,v.speed-.4*i),v.vy-=YM*i,v.y+=v.vy*i,v.airPeak=Math.max(v.airPeak,v.y-ge(v.x,v.z)),v.topSpeed=Math.max(v.topSpeed,v.speed+(v.boosting?6:0)),Fi&&(Fi=!1),v.sprayAccum+=i*12,v.sprayAccum>1&&(v.sprayAccum=0,$n.spawnSparkle({x:v.x,y:v.y+.1,z:v.z},1,10479871));const X=ge(v.x,v.z);if(v.y<=X&&v.vy<0&&rS(),ms(i),!$i){if(-v.z>=Ce)return ui(!0);if(bt.timeLeft<=0)return ui(!1)}return}const c=-v.z,u=kc(v.x,v.z),f=Je(c),d=v.x-f,p=Ze(c);if(Math.abs(d)>p*2.75){wa(c,0,Math.max(10,v.speed*.6)),uc(),Le.popup("COURSE RESET","info"),Le.flash("warm"),to(),ms(i);return}v.steer=ue(v.steer,e,11,i);const g=(1.78-Zt(v.speed,0,46)*.012)*Kt(.72,1,u);v.yaw+=v.steer*g*i;const S=1-Math.min(1,Math.abs(v.steer)*1.2);if(S>.01){const R=Cr(c)-Zt(d*.022,-.55,.55);v.yaw+=Kr(R-v.yaw)*(1-Math.exp(-1.35*i))*S}v.yaw=Kr(v.yaw),v.moveYaw=v.yaw;const m=ge(v.x,v.z),h=ge(v.x,v.z-1.2),_=(m-h)/1.2;v.tucking=n&&!s,v.braking=s;const y=r&&v.boost>.5&&!s;y&&!v.boosting&&Rn.boostStart?.(),v.boosting=y,v.boosting&&(v.boost=Math.max(0,v.boost-22*i));const M=Kt(.0062,v.tucking?.0023:.0035,u);let E=34*_-M*v.speed*v.speed;v.tucking&&(E+=1.7),v.boosting&&(E+=8.6),v.braking&&(E-=18),E-=Math.abs(v.steer)*v.speed*.05,v.speed=Zt(v.speed+E*i,4,v.boosting?52:46),v.topSpeed=Math.max(v.topSpeed,v.speed),v.x+=Math.sin(v.yaw)*v.speed*i,v.z-=Math.cos(v.yaw)*v.speed*i;const T=-v.z;v.x-Je(T);let x=ge(v.x,v.z)+oS(v.x,v.z);if(v.y=x,v.groundPitch=ue(v.groundPitch,Math.atan((ge(v.x,v.z-1.2)-ge(v.x,v.z+1.2))/2.4),12,i),!Vc&&v.collideCooldown<=0){const R=$h.nearColliders(v.x,v.z);for(let B=0;B<R.length;B++){const Y=R[B],k=v.x-Y.x,X=v.z-Y.z,$=Y.r+.42;if(k*k+X*X<$*$){const ot=Math.hypot(k,X)||1;v.x+=k/ot*($-ot+.2),v.z+=X/ot*($-ot+.2),v.collideCooldown=1,td("TREE CHECK!");break}}}Vo(l,T);for(const R of si.kickers)if(!R.launched&&l<R.launchT&&T>=R.launchT&&Math.abs(v.x-R.x)<=R.half){R.launched=!0;const B=7.7+v.speed*.085+(v.boosting?.7:0);if(ml(B,"kicker"),ms(i),!$i){if(-v.z>=Ce)return ui(!0);if(bt.timeLeft<=0)return ui(!1)}return}if(ln===2&&!bt.bumpLaunched&&l<ma&&T>=ma&&(bt.bumpLaunched=!0,Math.abs(v.x-Je(T))<Ze(T)*.9&&v.speed>16&&!v.braking)){const B=2.8+v.speed*.028;if(ml(B,"bump"),ms(i),!$i){if(-v.z>=Ce)return ui(!0);if(bt.timeLeft<=0)return ui(!1)}return}for(const R of si.rails)if(l<R.tStart&&T>=R.tStart&&Math.abs(v.x-R.xAt(R.tStart))<1.15&&v.speed>7){v.grinding={rail:R,points:0},v.x=R.xAt(T),v.y=ge(v.x,v.z)+R.height+.055,v.yaw=Cr(T),v.moveYaw=v.yaw,v.airborne=!1,v.grounded=!0,v.vy=0,v.speed=Math.max(v.speed,19),v.sparkAccum=0,Le.popup("RAIL GRIND","info","SPACE TO POP"),Rn.gate?.();break}if(Fi){Fi=!1;const R=6.8+v.speed*.075;ml(R,"ollie")}const b=Math.sin(v.yaw),F=-Math.cos(v.yaw),C=Math.cos(v.yaw),U=Math.sin(v.yaw),P=Zt(v.speed/40,0,1.3);if(v.speed>4){const R=.16+Math.abs(v.steer)*.28+(v.braking?.22:0);Hc.addPoint({x:v.x,y:v.y,z:v.z},R,.55+Math.abs(v.steer)*.35)}const O=Math.abs(v.steer),D=(O>.15?O*P*36:0)+(v.braking?42:0)+(P>.35?P*7:0)+(u<.45&&P>.3?28:0)+(v.landPulse>.1?30*v.landPulse:0);v.sprayAccum+=i*D;let L=0;for(;v.sprayAccum>=1&&L++<5;){v.sprayAccum-=1;const R=v.steer>=0?-1:1,B=v.x-b*.62+C*R*.28,Y=v.z-F*.62+U*R*.28,k={x:-b*.72+C*R*(.62+O*.55),y:.48+Math.random()*.26,z:-F*.72+U*R*(.62+O*.55)};$n.spawnSpray({x:B,y:v.y+.1,z:Y},k,v.braking?3:2,.62+P*.55+(u<.5?.25:0))}if(v.boosting&&(v.sparkAccum+=i,v.sparkAccum>.045&&(v.sparkAccum=0,$n.spawnSparkle({x:v.x-b*.85,y:v.y+.16,z:v.z-F*.85},2,Math.random()<.5?16747054:6744575))),ms(i),!$i){if(-v.z>=Ce)return ui(!0);if(bt.timeLeft<=0)return ui(!1)}}function ms(i,t,e){Qh(i);const n=v.airborne||v.bail>0?0:Math.abs(v.steer);Rn.update?.(i,{speed:v.speed,airborne:v.airborne,carving:n,boosting:v.boosting,grinding:!!v.grinding,paused:he==="paused",finished:he==="results"})}function Wo(i,t){pl.root.position.set(v.x,v.y,v.z),pl.root.rotation.y=v.yaw;const e=v.airborne?v.flipAngle:0;Zt(v.speed/40,0,1.4),pl.update(i,t,{speed:v.speed,steer:v.steer,airborne:v.airborne,grab:v.airborne?v.grab:0,boost:v.boosting,bail:v.bail,grinding:!!v.grinding,braking:v.braking,flipAngle:e,groundPitch:v.airborne?v.groundPitch*.4:v.groundPitch,landPulse:v.landPulse,carveShift:-v.steer*.05,bailSpin:v.bail>0?v.bailSpin:0})}function lS(){const i=-v.z;let t="CRUISING";return v.bail>0?t="WIPEOUT":v.airborne?t="AIRBORNE":v.grinding?t="GRINDING":v.boosting?t="BOOSTING":v.braking?t="BRAKING":v.tucking?t="TUCKED":Math.abs(v.steer)>.35?t="CARVING":kc(v.x,v.z)<.45&&(t="OFF-PISTE"),{state:he,time:performance.now()*.001,t:i,timeLeft:bt.timeLeft,score:bt.score,best:bt.best,boost:v.boost,boosting:v.boosting,speedKmh:(v.speed+(v.boosting?6:0))*3.6,speedState:t,comboActive:bt.comboCount>0&&bt.comboTimer>0,comboPending:bt.comboTotal,comboMult:bt.comboMult,comboLabel:bt.comboLabel,comboTimer:bt.comboTimer,comboWindow:4.2,gatesHit:bt.gatesHit,gatesTotal:si.gates.length,gates:si.gates,kickers:si.kickers,rails:jM,playerX:v.x,yaw:v.yaw,airborne:v.airborne,airTime:v.airTime}}let Pf=performance.now(),Lf=0,If=0,Df=!1;function ed(i){requestAnimationFrame(ed);const t=Math.min(.05,Math.max(1e-4,(i-Pf)/1e3));Pf=i;const e=he==="paused",n=e!==Df;Df=e;const s=document.body.classList.contains("touch-device"),r=n||!e&&(!s||(If&1)===0);If++,r&&(Gn.shadowMap.needsUpdate=!0),he!=="paused"&&(Lf+=t);const o=Lf;if(he==="menu"?(tS(t,o),v.steer=0,v.speed=0,v.airborne=!1,v.bail=0,v.boosting=!1,v.y=ge(v.x,v.z),Wo(t,o)):he==="countdown"?(nS(t),v.y=ge(v.x,v.z),v.speed=0,Wo(t,o)):he==="playing"?(aS(t),Wo(t,o)):he==="paused"||he==="results"&&(v.speed=ue(v.speed,0,2.5,t),v.x+=Math.sin(v.moveYaw)*v.speed*t,v.z-=Math.cos(v.moveYaw)*v.speed*t,v.y=ge(v.x,v.z),eS(t),Wo(t,o)),si.startArch.visible=he!=="menu",he!=="paused"){JM.update(o),Nr.update(o,Qe,v),$n.update(t,o,Qe.position,he==="playing"?v.speed:0),Hc.update(t,o),Ki.uniforms.uTime.value=o;const a=Zt((v.speed*3.6-80)/52,0,1);Ki.uniforms.uSpeed.value=ue(Ki.uniforms.uSpeed.value,he==="playing"?a:0,4,t),Ki.uniforms.uBoost.value=ue(Ki.uniforms.uBoost.value,v.boosting?1:0,6,t),Ki.uniforms.uBail.value=ue(Ki.uniforms.uBail.value,v.bail>0?1:0,8,t),ZM.material.userData.time.value=o}(he==="playing"||he==="paused"||he==="countdown")&&Le.update(t,lS()),QM.tick(t,o,v,bt,he),Gn.info.reset(),gi.render()}function cS(i){return rr.has(i)||(ys.get(i)||0)>0}function nd(i,t="keyboard"){if(t==="keyboard"){if(rr.has(i))return;rr.add(i)}else ys.set(i,(ys.get(i)||0)+1);cn.add(i),i==="KeyS"||i==="ArrowDown"?Gi=1:(i==="KeyW"||i==="ArrowUp")&&(Gi=-1),i==="Space"?(Fi=!0,he==="menu"&&Bi()):i==="Enter"?he==="menu"?Bi():he==="results"?Bi({skipCountdown:!0}):he==="paused"&&Ts():i==="Escape"||i==="KeyP"?(he==="playing"||he==="paused")&&Ts():i==="KeyM"?Xc():i==="KeyF"?ad():i==="KeyR"&&(he==="playing"||he==="paused"||he==="results")&&Bi({skipCountdown:!0})}function id(i,t="keyboard"){if(t==="keyboard")rr.delete(i);else{const s=(ys.get(i)||0)-1;s>0?ys.set(i,s):ys.delete(i)}cS(i)||cn.delete(i);const e=cn.has("KeyS")||cn.has("ArrowDown"),n=cn.has("KeyW")||cn.has("ArrowUp");(i==="KeyS"||i==="ArrowDown")&&(Gi=e?1:n?-1:0),(i==="KeyW"||i==="ArrowUp")&&(Gi=n?-1:e?1:0)}function eo(){rr.clear(),ys.clear(),cn.clear(),Gi=0,sd?.clearActive()}let sd=null;function rd(){document.body.classList.contains("touch-device")||(document.body.classList.add("touch-device"),Yc(),Ea())}window.addEventListener("pointerdown",i=>{i.pointerType==="touch"&&rd()},{capture:!0,passive:!0});window.addEventListener("keydown",i=>{const t=i.code;if(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(t)&&i.preventDefault(),i.repeat){t!=="ShiftLeft"&&t!=="ShiftRight"&&(rr.add(t),cn.add(t));return}nd(t,"keyboard")});window.addEventListener("keyup",i=>{id(i.code,"keyboard")});window.addEventListener("blur",eo);document.addEventListener("visibilitychange",()=>{document.hidden&&(he==="playing"?Ts():eo())});sd=DM({onPress:i=>nd(i,"touch"),onRelease:i=>id(i,"touch"),onPause:()=>{(he==="playing"||he==="paused")&&Ts()},onActivate:rd});function Ea(){const i=window.innerWidth,t=window.innerHeight;Qe.aspect=i/t,Qe.updateProjectionMatrix();const e=Math.min(window.devicePixelRatio||1,Yh());Gn.setPixelRatio(e),Gn.setSize(i,t),gi._pixelRatio!==e&&gi.setPixelRatio(e),gi.setSize(i,t),Kh.resolution.set(i,t),Nr.resize?.(i,t),he==="playing"&&document.body.classList.contains("touch-device")&&t>i&&Ts()}window.addEventListener("resize",Ea);Ea();const Nf=/iPad|iPhone|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1;function Ta(){return document.body.classList.contains("touch-device")||!!window.matchMedia?.("(pointer: coarse)").matches}function Aa(){return!!(window.matchMedia?.("(display-mode: standalone)").matches||window.matchMedia?.("(display-mode: fullscreen)").matches||window.navigator.standalone===!0)}function qc(){const i=document.documentElement;return!!(i.requestFullscreen||i.webkitRequestFullscreen||i.webkitRequestFullScreen||i.msRequestFullscreen)}function no(){return!!(document.fullscreenElement||document.webkitFullscreenElement||document.webkitCurrentFullScreenElement||document.msFullscreenElement)}async function Uf(){try{screen.orientation&&typeof screen.orientation.lock=="function"&&await screen.orientation.lock("landscape")}catch{}}async function od({lock:i=!1}={}){if(no())return i&&await Uf(),!0;if(Aa())return!1;const t=document.documentElement,e=t.requestFullscreen||t.webkitRequestFullscreen||t.webkitRequestFullScreen||t.msRequestFullscreen;if(!e)return!1;try{const n=e.call(t);return n&&typeof n.then=="function"&&await n,i&&await Uf(),!0}catch{return!1}}async function uS(){const i=document.exitFullscreen||document.webkitExitFullscreen||document.webkitCancelFullScreen||document.msExitFullscreen;if(i){try{const t=i.call(document);t&&typeof t.then=="function"&&await t}catch{}try{screen.orientation?.unlock?.()}catch{}}}function ad(){no()?uS():od({lock:Ta()})}function fS(){return!navigator.userActivation||navigator.userActivation.isActive}function ld(){!Ta()||Aa()||no()||!qc()||!fS()||od({lock:!0})}function Yc(){const i=no(),t=Aa(),e=qc();document.body.classList.toggle("no-fs-api",!e),document.body.classList.toggle("standalone-mode",t);const n=i?"EXIT FULLSCREEN":"FULLSCREEN";for(const r of document.querySelectorAll("[data-fs-toggle]")){const o=r.querySelector(".fs-label");o?o.textContent=n:r.textContent=n,r.setAttribute("aria-pressed",String(i)),r.title=i?"Exit fullscreen":"Enter fullscreen"}const s=document.getElementById("fs-hint");s&&(!Ta()||t?s.textContent="":e?Nf?s.textContent="TIP: TAP DROP IN FOR FULLSCREEN · OR ADD TO HOME SCREEN":s.textContent="TIP: TAP DROP IN FOR FULLSCREEN":s.textContent=Nf?"IPHONE/IPAD: SHARE → ADD TO HOME SCREEN FOR TRUE FULLSCREEN":"FULLSCREEN UNAVAILABLE · ADD TO HOME SCREEN FOR APP MODE")}for(const i of document.querySelectorAll("[data-fs-toggle]"))i.addEventListener("click",t=>{t.preventDefault(),ad()});function hS(){document.body.classList.toggle("expert-course",ln===2);const i=document.getElementById("menu-kicker");i&&(i.textContent=kn.kicker);const t=document.getElementById("menu-tagline");t&&(t.textContent=kn.tagline);const e=document.getElementById("menu-drop");e&&(e.textContent=ln===2?`${Bh} M`:"250 M");const n=document.getElementById("menu-obstacles");n&&(n.textContent=ln===2?"0+5":"6+5");const s=document.getElementById("menu-footer-left");s&&(s.textContent=kn.footer);const r=document.getElementById("hud-event-title");r&&(r.innerHTML=ln===2?'AVALANCHE FACE <span class="slash">//</span> EXPERT':'APEX DESCENT <span class="slash">//</span> FREERIDE');const o=Ar||Ss.get("mute")==="1";for(const a of document.querySelectorAll(".course-tab")){const l=Number(a.dataset.course),c=l===ln;a.classList.toggle("active",c),a.setAttribute("aria-current",c?"page":"false"),a.addEventListener("click",u=>{if(u.preventDefault(),c)return;const f=new URL(location.href);f.search="",f.searchParams.set("course",String(l)),o&&f.searchParams.set("mute","1"),location.href=f.toString()})}}const cd=()=>{Yc(),Ea()};document.addEventListener("fullscreenchange",cd);document.addEventListener("webkitfullscreenchange",cd);window.__SSX__={get mode(){return he},get player(){return{...v,grinding:!!v.grinding}},get game(){return{...bt}},get input(){return{keys:[...cn],flipHold:Gi,jumpQueued:Fi,touchDevice:document.body.classList.contains("touch-device")}},get course(){return{id:kn.id,name:kn.name,verticalDrop:Bh,bestKey:kn.bestKey}},get fullscreen(){return{supported:qc(),active:no(),standalone:Aa(),touch:Ta()}},getRenderStats(){const i=Gn.info,t=Gn.getContext(),e=t.getExtension("WEBGL_debug_renderer_info");let n=0,s=0,r=0,o=0;return ri.traverse(a=>{if(!a.isMesh)return;n++;const l=a.geometry,c=l.index?l.index.count/3:(l.attributes.position?.count||0)/3;a.isInstancedMesh?(s++,r+=a.count,o+=c*a.count):o+=c}),{renderer:e?t.getParameter(e.UNMASKED_RENDERER_WEBGL):t.getParameter(t.RENDERER),calls:i.render.calls,triangles:i.render.triangles,points:i.render.points,geometries:i.memory.geometries,textures:i.memory.textures,programs:i.programs?.length??0,pixelRatio:Gn.getPixelRatio(),drawingBuffer:Gn.getDrawingBufferSize(new It).toArray(),composerSize:[gi.renderTarget1.width,gi.renderTarget1.height],composerPixelRatio:gi._pixelRatio,shadowMap:Nr.sun?[Nr.sun.shadow.mapSize.x,Nr.sun.shadow.mapSize.y]:null,scene:{meshes:n,instanced:s,instances:r,triangles:Math.round(o)}}},start(i={}){he==="menu"||he==="results"?Bi({skipCountdown:!0,...i}):i.startT!=null&&ta(i.startT,i.lateral??0,i.startSpeed??28)},teleport(i,t=0,e=28){ta(i,t,e)},setTime(i){bt.timeLeft=i},setFrozen(i){$i=!!i},setInvulnerable(i){Vc=!!i},skipToFinish(){ta(Ce-4,0,32)},getSnapshot(){return{mode:he,course:ln,t:-v.z,x:v.x,y:v.y,z:v.z,yaw:v.yaw,speed:v.speed,speedKmh:v.speed*3.6,airborne:v.airborne,grinding:!!v.grinding,bail:v.bail,score:bt.score,timeLeft:bt.timeLeft,runTime:bt.runTime,boost:v.boost,gatesHit:bt.gatesHit,comboCount:bt.comboCount,comboTotal:bt.comboTotal,bestTrick:bt.bestTrick,bestCombo:bt.bestCombo,finished:bt.finished}}};Yc();hS();Le.setBest(bt.best);Wc();he="menu";Le.setState("menu");Le.hideLoading();window.__READY__=!0;const dS=Ss.get("autostart")==="1";if(dS){const i=parseFloat(Ss.get("t")||"0")||0,t=parseFloat(Ss.get("lateral")||"0")||0,e=parseFloat(Ss.get("speed")||"28")||28;Bi({skipCountdown:!0,startT:i,lateral:t,startSpeed:e,quiet:!0})}Ss.get("mute")==="1"&&Xc();requestAnimationFrame(ed);
