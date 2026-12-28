(()=>{var j2=Object.defineProperty;var me=(s,t)=>()=>(s&&(t=s(s=0)),t);var ju=(s,t)=>{for(var e in t)j2(s,e,{get:t[e],enumerable:!0})};function Ws(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Li[s&255]+Li[s>>8&255]+Li[s>>16&255]+Li[s>>24&255]+"-"+Li[t&255]+Li[t>>8&255]+"-"+Li[t>>16&15|64]+Li[t>>24&255]+"-"+Li[e&63|128]+Li[e>>8&255]+"-"+Li[e>>16&255]+Li[e>>24&255]+Li[i&255]+Li[i>>8&255]+Li[i>>16&255]+Li[i>>24&255]).toLowerCase()}function Me(s,t,e){return Math.max(t,Math.min(e,s))}function $2(s,t){return(s%t+t)%t}function Ku(s,t,e){return(1-e)*s+e*t}function $i(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function we(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}function jf(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function xo(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function rm(){let s=xo("canvas");return s.style.display="block",s}function vo(s){s in V0||(V0[s]=!0,console.warn(s))}function om(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function K2(){let s={enabled:!0,workingColorSpace:_r,spaces:{},convert:function(n,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===qe&&(n.r=xs(n.r),n.g=xs(n.g),n.b=xs(n.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===qe&&(n.r=mo(n.r),n.g=mo(n.g),n.b=mo(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===hn?pa:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,o){return n.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(n,r){return vo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(n,r)},toWorkingColorSpace:function(n,r){return vo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(n,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[_r]:{primaries:t,whitePoint:i,transfer:pa,toXYZ:G0,fromXYZ:H0,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ci},outputColorSpaceConfig:{drawingBufferColorSpace:Ci}},[Ci]:{primaries:t,whitePoint:i,transfer:qe,toXYZ:G0,fromXYZ:H0,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ci}}}),s}function xs(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function mo(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}function tf(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?lc.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function nf(s,t,e,i,n){for(let r=0,o=s.length-3;r<=o;r+=3){mr.fromArray(s,r);let a=n.x*Math.abs(mr.x)+n.y*Math.abs(mr.y)+n.z*Math.abs(mr.z),l=t.dot(mr),c=e.dot(mr),h=i.dot(mr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}function gf(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}function ly(){let s=new ArrayBuffer(4),t=new Float32Array(s),e=new Uint32Array(s),i=new Uint32Array(512),n=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[l|256]=32768,n[l]=24,n[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,n[l]=-c-1,n[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,n[l]=13,n[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,n[l]=24,n[l|256]=24):(i[l]=31744,i[l|256]=64512,n[l]=13,n[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:n,mantissaTable:r,exponentTable:o,offsetTable:a}}function ji(s){Math.abs(s)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),s=Me(s,-65504,65504),gs.floatView[0]=s;let t=gs.uint32View[0],e=t>>23&511;return gs.baseTable[e]+((t&8388607)>>gs.shiftTable[e])}function ca(s){let t=s>>10;return gs.uint32View[0]=gs.mantissaTable[gs.offsetTable[t]+(s&1023)]+gs.exponentTable[t],gs.floatView[0]}function uy(s,t,e,i,n,r,o,a){let l;if(t.side===Pi?l=i.intersectTriangle(o,r,n,!0,a):l=i.intersectTriangle(n,r,o,t.side===Ui,a),l===null)return null;Bl.copy(a),Bl.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Bl);return c<e.near||c>e.far?null:{distance:c,point:Bl.clone(),object:s}}function Ol(s,t,e,i,n,r,o,a,l,c){s.getVertexPosition(a,Ul),s.getVertexPosition(l,Nl),s.getVertexPosition(c,zl);let h=uy(s,t,e,i,Ul,Nl,zl,tp);if(h){let f=new G;ms.getBarycoord(tp,Ul,Nl,zl,f),n&&(h.uv=ms.getInterpolatedAttribute(n,a,l,c,f,new Ot)),r&&(h.uv1=ms.getInterpolatedAttribute(r,a,l,c,f,new Ot)),o&&(h.normal=ms.getInterpolatedAttribute(o,a,l,c,f,new G),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new G,materialIndex:0};ms.getNormal(Ul,Nl,zl,d.normal),h.face=d,h.barycoord=f}return h}function Dr(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone():Array.isArray(n)?t[e][i]=n.slice():t[e][i]=n}}return t}function Bi(s){let t={};for(let e=0;e<s.length;e++){let i=Dr(s[e]);for(let n in i)t[n]=i[n]}return t}function fy(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function $f(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ue.workingColorSpace}function Hl(s,t,e,i,n,r){uo.subVectors(s,e).addScalar(.5).multiply(i),n!==void 0?(sa.x=r*uo.x-n*uo.y,sa.y=n*uo.x+r*uo.y):sa.copy(uo),s.copy(t),s.x+=sa.x,s.y+=sa.y,s.applyMatrix4(cm)}function Yl(s,t,e,i,n,r,o){let a=s.geometry.attributes.position;if(hc.fromBufferAttribute(a,n),uc.fromBufferAttribute(a,r),e.distanceSqToSegment(hc,uc,_f,lp)>i)return;_f.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(_f);if(!(c<t.near||c>t.far))return{distance:c,point:lp.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}function fp(s,t,e,i,n,r,o){let a=If.distanceSqToPoint(s);if(a<e){let l=new G;If.closestPointToPoint(s,l),l.applyMatrix4(i);let c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}function Kf(){let s=0,t=0,e=0,i=0;function n(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){n(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,u=(a-o)/h-(l-o)/(h+f)+(l-a)/f;d*=h,u*=h,n(o,a,d,u)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+i*a}}}function dp(s,t,e,i,n){let r=(i-t)*.5,o=(n-e)*.5,a=s*s,l=s*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*s+e}function by(s,t){let e=1-s;return e*e*t}function _y(s,t){return 2*(1-s)*s*t}function wy(s,t){return s*s*t}function ua(s,t,e,i){return by(s,t)+_y(s,e)+wy(s,i)}function Sy(s,t){let e=1-s;return e*e*e*t}function My(s,t){let e=1-s;return 3*e*e*s*t}function Ty(s,t){return 3*(1-s)*s*s*t}function Ay(s,t){return s*s*s*t}function fa(s,t,e,i,n){return Sy(s,t)+My(s,e)+Ty(s,i)+Ay(s,n)}function Cy(s,t,e=2){let i=t&&t.length,n=i?t[0]*e:s.length,r=hm(s,0,n,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=Ly(s,t,r,e)),s.length>80*e){a=1/0,l=1/0;let h=-1/0,f=-1/0;for(let d=e;d<n;d+=e){let u=s[d],p=s[d+1];u<a&&(a=u),p<l&&(l=p),u>h&&(h=u),p>f&&(f=p)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return Ca(r,o,e,a,l,c,0),o}function hm(s,t,e,i,n){let r;if(n===Wy(s,t,e,i)>0)for(let o=t;o<e;o+=i)r=pp(o/i|0,s[o],s[o+1],r);else for(let o=e-i;o>=t;o-=i)r=pp(o/i|0,s[o],s[o+1],r);return r&&Ao(r,r.next)&&(Ia(r),r=r.next),r}function Ar(s,t){if(!s)return s;t||(t=s);let e=s,i;do if(i=!1,!e.steiner&&(Ao(e,e.next)||si(e.prev,e,e.next)===0)){if(Ia(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Ca(s,t,e,i,n,r,o){if(!s)return;!o&&r&&Fy(s,i,n,r);let a=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?Iy(s,i,n,r):Ry(s)){t.push(l.i,s.i,c.i),Ia(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=Py(Ar(s),t),Ca(s,t,e,i,n,r,2)):o===2&&Dy(s,t,e,i,n,r):Ca(Ar(s),t,e,i,n,r,1);break}}}function Ry(s){let t=s.prev,e=s,i=s.next;if(si(t,e,i)>=0)return!1;let n=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=Math.min(n,r,o),f=Math.min(a,l,c),d=Math.max(n,r,o),u=Math.max(a,l,c),p=i.next;for(;p!==t;){if(p.x>=h&&p.x<=d&&p.y>=f&&p.y<=u&&ha(n,a,r,l,o,c,p.x,p.y)&&si(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Iy(s,t,e,i){let n=s.prev,r=s,o=s.next;if(si(n,r,o)>=0)return!1;let a=n.x,l=r.x,c=o.x,h=n.y,f=r.y,d=o.y,u=Math.min(a,l,c),p=Math.min(h,f,d),x=Math.max(a,l,c),g=Math.max(h,f,d),m=Pf(u,p,t,e,i),v=Pf(x,g,t,e,i),b=s.prevZ,_=s.nextZ;for(;b&&b.z>=m&&_&&_.z<=v;){if(b.x>=u&&b.x<=x&&b.y>=p&&b.y<=g&&b!==n&&b!==o&&ha(a,h,l,f,c,d,b.x,b.y)&&si(b.prev,b,b.next)>=0||(b=b.prevZ,_.x>=u&&_.x<=x&&_.y>=p&&_.y<=g&&_!==n&&_!==o&&ha(a,h,l,f,c,d,_.x,_.y)&&si(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;b&&b.z>=m;){if(b.x>=u&&b.x<=x&&b.y>=p&&b.y<=g&&b!==n&&b!==o&&ha(a,h,l,f,c,d,b.x,b.y)&&si(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;_&&_.z<=v;){if(_.x>=u&&_.x<=x&&_.y>=p&&_.y<=g&&_!==n&&_!==o&&ha(a,h,l,f,c,d,_.x,_.y)&&si(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Py(s,t){let e=s;do{let i=e.prev,n=e.next.next;!Ao(i,n)&&fm(i,e,e.next,n)&&Ra(i,n)&&Ra(n,i)&&(t.push(i.i,e.i,n.i),Ia(e),Ia(e.next),e=s=n),e=e.next}while(e!==s);return Ar(e)}function Dy(s,t,e,i,n,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Vy(o,a)){let l=dm(o,a);o=Ar(o,o.next),l=Ar(l,l.next),Ca(o,t,e,i,n,r,0),Ca(l,t,e,i,n,r,0);return}a=a.next}o=o.next}while(o!==s)}function Ly(s,t,e,i){let n=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,l=r<o-1?t[r+1]*i:s.length,c=hm(s,a,l,i,!1);c===c.next&&(c.steiner=!0),n.push(Oy(c))}n.sort(ky);for(let r=0;r<n.length;r++)e=Uy(n[r],e);return e}function ky(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let i=(s.next.y-s.y)/(s.next.x-s.x),n=(t.next.y-t.y)/(t.next.x-t.x);e=i-n}return e}function Uy(s,t){let e=Ny(s,t);if(!e)return t;let i=dm(e,s);return Ar(i,i.next),Ar(e,e.next)}function Ny(s,t){let e=t,i=s.x,n=s.y,r=-1/0,o;if(Ao(s,e))return e;do{if(Ao(s,e.next))return e.next;if(n<=e.y&&n>=e.next.y&&e.next.y!==e.y){let f=e.x+(n-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=i&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&um(n<c?i:r,n,l,c,n<c?r:i,n,e.x,e.y)){let f=Math.abs(n-e.y)/(i-e.x);Ra(e,s)&&(f<h||f===h&&(e.x>o.x||e.x===o.x&&zy(o,e)))&&(o=e,h=f)}e=e.next}while(e!==a);return o}function zy(s,t){return si(s.prev,s,t.prev)<0&&si(t.next,s,s.next)<0}function Fy(s,t,e,i){let n=s;do n.z===0&&(n.z=Pf(n.x,n.y,t,e,i)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==s);n.prevZ.nextZ=null,n.prevZ=null,By(n)}function By(s){let t,e=1;do{let i=s,n;s=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(n=i,i=i.nextZ,a--):(n=o,o=o.nextZ,l--),r?r.nextZ=n:s=n,n.prevZ=r,r=n;i=o}r.nextZ=null,e*=2}while(t>1);return s}function Pf(s,t,e,i,n){return s=(s-e)*n|0,t=(t-i)*n|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Oy(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function um(s,t,e,i,n,r,o,a){return(n-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(n-o)*(i-a)}function ha(s,t,e,i,n,r,o,a){return!(s===o&&t===a)&&um(s,t,e,i,n,r,o,a)}function Vy(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Gy(s,t)&&(Ra(s,t)&&Ra(t,s)&&Hy(s,t)&&(si(s.prev,s,t.prev)||si(s,t.prev,t))||Ao(s,t)&&si(s.prev,s,s.next)>0&&si(t.prev,t,t.next)>0)}function si(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Ao(s,t){return s.x===t.x&&s.y===t.y}function fm(s,t,e,i){let n=Jl(si(s,t,e)),r=Jl(si(s,t,i)),o=Jl(si(e,i,s)),a=Jl(si(e,i,t));return!!(n!==r&&o!==a||n===0&&Kl(s,e,t)||r===0&&Kl(s,i,t)||o===0&&Kl(e,s,i)||a===0&&Kl(e,t,i))}function Kl(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Jl(s){return s>0?1:s<0?-1:0}function Gy(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&fm(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Ra(s,t){return si(s.prev,s,s.next)<0?si(s,t,s.next)>=0&&si(s,s.prev,t)>=0:si(s,t,s.prev)<0||si(s,s.next,t)<0}function Hy(s,t){let e=s,i=!1,n=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&n<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==s);return i}function dm(s,t){let e=Df(s.i,s.x,s.y),i=Df(t.i,t.x,t.y),n=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=n,n.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function pp(s,t,e,i){let n=Df(s,t,e);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function Ia(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Df(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Wy(s,t,e,i){let n=0;for(let r=t,o=e-i;r<e;r+=i)n+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return n}function mp(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function gp(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}function Ql(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function qy(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function td(s,t,e,i){let n=t3(i);switch(e){case Xf:return s*t;case Kn:return s*t/n.components*n.byteLength;case Zc:return s*t/n.components*n.byteLength;case Ga:return s*t*2/n.components*n.byteLength;case jc:return s*t*2/n.components*n.byteLength;case Yf:return s*t*3/n.components*n.byteLength;case Qi:return s*t*4/n.components*n.byteLength;case $c:return s*t*4/n.components*n.byteLength;case Ha:case Wa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case qa:case Xa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Jc:case th:return Math.max(s,16)*Math.max(t,8)/4;case Kc:case Qc:return Math.max(s,8)*Math.max(t,8)/2;case eh:case ih:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case nh:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case sh:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case rh:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case oh:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case ah:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case lh:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case ch:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case hh:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case uh:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case fh:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case dh:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case ph:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case mh:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case gh:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case xh:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case vh:case yh:case bh:return Math.ceil(s/4)*Math.ceil(t/4)*16;case _h:case wh:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Sh:case Mh:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function t3(s){switch(s){case hi:case Gf:return{byteLength:1,components:1};case Io:case Hf:case Fi:return{byteLength:2,components:1};case Xc:case Yc:return{byteLength:2,components:4};case Cn:case qc:case Bn:return{byteLength:4,components:1};case Wf:case qf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}var yp,zf,bp,Ff,Lc,$n,Ui,Pi,Lt,Ts,yr,Hi,Bf,Of,_p,qs,wp,Sp,Mp,Tp,Ap,Ep,Cp,Rp,ic,nc,Ip,Pp,Dp,Lp,kp,Up,Np,zp,Fp,kc,Uc,Nc,br,zc,Fc,Bc,Oc,Vc,Bp,Op,As,Vp,Gp,Hp,Wp,qp,Xp,Yp,Vf,Ir,Pr,Gc,Hc,Oa,Ni,Xn,sc,Ri,Zp,Va,Pe,Wc,xi,hi,Gf,Hf,Io,qc,Cn,Bn,Fi,Xc,Yc,Po,Wf,qf,Xf,Yf,Qi,go,Do,Kn,Zc,Ga,jc,$c,Ha,Wa,qa,Xa,Kc,Jc,Qc,th,eh,ih,nh,sh,rh,oh,ah,lh,ch,hh,uh,fh,dh,ph,mh,gh,xh,vh,yh,bh,_h,wh,Sh,Mh,da,rc,tc,Af,Ef,Cf,jp,$p,Th,Kp,hn,Ci,_r,pa,qe,vr,Rf,Jp,Qp,tm,Ya,em,im,nm,sm,oc,Jn,Zf,zn,ma,vs,Li,$u,ac,Ot,Fn,G,Ju,O0,ye,Qu,V0,G0,H0,Ue,$r,lc,J2,yo,Q2,ef,zi,Ie,cc,mi,ga,bo,Sn,hs,kn,Tl,Kr,Jr,Qr,Fs,Bs,pr,Qo,Al,El,mr,ty,ta,sf,Yn,us,rf,Cl,Os,of,Rl,af,_o,ue,to,Un,ey,iy,Vs,Il,on,W0,q0,Ii,xa,ny,X0,eo,fs,Pl,ea,sy,ry,Y0,Z0,j0,$0,oy,io,lf,ci,Nn,ds,cf,ps,no,so,K0,hf,uf,ff,df,pf,mf,ms,am,Gs,Dl,ge,ki,ay,Mn,Ze,gs,va,di,Ll,cy,Be,wr,ya,ba,Ne,hy,_n,xf,ro,an,ia,Mi,Xe,J0,gr,kl,Q0,Ul,Nl,zl,vf,Fl,tp,Bl,xe,ri,lm,dy,py,De,ys,Hs,ep,ip,pi,oo,ao,Sr,_a,Mr,Gi,my,wo,Zn,wa,Vi,So,jn,lo,na,co,ho,uo,sa,cm,Vl,ra,Gl,np,yf,sp,bs,Tn,Ki,fo,rp,Wl,op,gy,oa,aa,_s,bf,xy,vy,wn,xr,yy,ql,Xs,Mo,hc,uc,ap,la,Xl,_f,lp,fc,cp,hp,Sa,dc,up,If,Zl,jl,Ma,Tr,ws,Ta,Ss,To,pc,An,Aa,mc,$l,wf,Sf,Mf,En,gc,xc,vc,yc,bc,Ea,_c,Ey,Lf,Pa,Da,Oe,Er,Eo,La,Ji,ka,Cr,Co,wc,Rr,Sc,Mc,Tc,ln,Ys,Ac,Ec,Cc,Ua,Zs,Rc,ec,Ic,pm,Ro,po,Pc,Na,za,Fa,Tf,xp,vp,kf,Ms,Uf,Ba,cn,Dc,Jf,Xy,Qf,Yy,Zy,jy,$y,Ky,Jy,Qy,Nf,ei,sT,ed=me(()=>{yp=0,zf=1,bp=2,Ff=1,Lc=2,$n=3,Ui=0,Pi=1,Lt=2,Ts=0,yr=1,Hi=2,Bf=3,Of=4,_p=5,qs=100,wp=101,Sp=102,Mp=103,Tp=104,Ap=200,Ep=201,Cp=202,Rp=203,ic=204,nc=205,Ip=206,Pp=207,Dp=208,Lp=209,kp=210,Up=211,Np=212,zp=213,Fp=214,kc=0,Uc=1,Nc=2,br=3,zc=4,Fc=5,Bc=6,Oc=7,Vc=0,Bp=1,Op=2,As=0,Vp=1,Gp=2,Hp=3,Wp=4,qp=5,Xp=6,Yp=7,Vf=300,Ir=301,Pr=302,Gc=303,Hc=304,Oa=306,Ni=1e3,Xn=1001,sc=1002,Ri=1003,Zp=1004,Va=1005,Pe=1006,Wc=1007,xi=1008,hi=1009,Gf=1010,Hf=1011,Io=1012,qc=1013,Cn=1014,Bn=1015,Fi=1016,Xc=1017,Yc=1018,Po=1020,Wf=35902,qf=35899,Xf=1021,Yf=1022,Qi=1023,go=1026,Do=1027,Kn=1028,Zc=1029,Ga=1030,jc=1031,$c=1033,Ha=33776,Wa=33777,qa=33778,Xa=33779,Kc=35840,Jc=35841,Qc=35842,th=35843,eh=36196,ih=37492,nh=37496,sh=37808,rh=37809,oh=37810,ah=37811,lh=37812,ch=37813,hh=37814,uh=37815,fh=37816,dh=37817,ph=37818,mh=37819,gh=37820,xh=37821,vh=36492,yh=36494,bh=36495,_h=36283,wh=36284,Sh=36285,Mh=36286,da=2300,rc=2301,tc=2302,Af=2400,Ef=2401,Cf=2402,jp=3200,$p=3201,Th=0,Kp=1,hn="",Ci="srgb",_r="srgb-linear",pa="linear",qe="srgb",vr=7680,Rf=519,Jp=512,Qp=513,tm=514,Ya=515,em=516,im=517,nm=518,sm=519,oc=35044,Jn=35048,Zf="300 es",zn=2e3,ma=2001,vs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,o=n.length;r<o;r++)n[r].call(this,t);t.target=null}}},Li=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],$u=Math.PI/180,ac=180/Math.PI;Ot=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Me(this.x,t.x,e.x),this.y=Me(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Me(this.x,t,e),this.y=Me(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Me(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Me(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*n+t.x,this.y=r*n+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Fn=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,o,a){let l=i[n+0],c=i[n+1],h=i[n+2],f=i[n+3],d=r[o+0],u=r[o+1],p=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=d,t[e+1]=u,t[e+2]=p,t[e+3]=x;return}if(f!==x||l!==d||c!==u||h!==p){let g=1-a,m=l*d+c*u+h*p+f*x,v=m>=0?1:-1,b=1-m*m;if(b>Number.EPSILON){let T=Math.sqrt(b),y=Math.atan2(T,m*v);g=Math.sin(g*y)/T,a=Math.sin(a*y)/T}let _=a*v;if(l=l*g+d*_,c=c*g+u*_,h=h*g+p*_,f=f*g+x*_,g===1-a){let T=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=T,c*=T,h*=T,f*=T}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,n,r,o){let a=i[n],l=i[n+1],c=i[n+2],h=i[n+3],f=r[o],d=r[o+1],u=r[o+2],p=r[o+3];return t[e]=a*p+h*f+l*u-c*d,t[e+1]=l*p+h*d+c*f-a*u,t[e+2]=c*p+h*u+a*d-l*f,t[e+3]=h*p-a*f-l*d-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(n/2),f=a(r/2),d=l(i/2),u=l(n/2),p=l(r/2);switch(o){case"XYZ":this._x=d*h*f+c*u*p,this._y=c*u*f-d*h*p,this._z=c*h*p+d*u*f,this._w=c*h*f-d*u*p;break;case"YXZ":this._x=d*h*f+c*u*p,this._y=c*u*f-d*h*p,this._z=c*h*p-d*u*f,this._w=c*h*f+d*u*p;break;case"ZXY":this._x=d*h*f-c*u*p,this._y=c*u*f+d*h*p,this._z=c*h*p+d*u*f,this._w=c*h*f-d*u*p;break;case"ZYX":this._x=d*h*f-c*u*p,this._y=c*u*f+d*h*p,this._z=c*h*p-d*u*f,this._w=c*h*f+d*u*p;break;case"YZX":this._x=d*h*f+c*u*p,this._y=c*u*f+d*h*p,this._z=c*h*p-d*u*f,this._w=c*h*f-d*u*p;break;case"XZY":this._x=d*h*f-c*u*p,this._y=c*u*f-d*h*p,this._z=c*h*p+d*u*f,this._w=c*h*f+d*u*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],d=i+a+f;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(o-n)*u}else if(i>a&&i>f){let u=2*Math.sqrt(1+i-a-f);this._w=(h-l)/u,this._x=.25*u,this._y=(n+o)/u,this._z=(r+c)/u}else if(a>f){let u=2*Math.sqrt(1+a-i-f);this._w=(r-c)/u,this._x=(n+o)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+f-i-a);this._w=(o-n)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Me(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+n*c-r*l,this._y=n*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-n*a,this._w=o*h-i*a-n*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,n=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+n*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=n,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let u=1-e;return this._w=u*o+e*this._w,this._x=u*i+e*this._x,this._y=u*n+e*this._y,this._z=u*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),f=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*f+this._w*d,this._x=i*f+this._x*d,this._y=n*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class s{constructor(t=0,e=0,i=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(O0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(O0.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*n-a*i),h=2*(a*e-r*n),f=2*(r*i-o*e);return this.x=e+l*c+o*f-a*h,this.y=i+l*h+a*c-r*f,this.z=n+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Me(this.x,t.x,e.x),this.y=Me(this.y,t.y,e.y),this.z=Me(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Me(this.x,t,e),this.y=Me(this.y,t,e),this.z=Me(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Me(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=n*l-r*a,this.y=r*o-i*l,this.z=i*a-n*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Ju.copy(this).projectOnVector(t),this.sub(Ju)}reflect(t){return this.sub(Ju.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Me(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ju=new G,O0=new Fn,ye=class s{constructor(t,e,i,n,r,o,a,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,o,a,l,c)}set(t,e,i,n,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],f=i[7],d=i[2],u=i[5],p=i[8],x=n[0],g=n[3],m=n[6],v=n[1],b=n[4],_=n[7],T=n[2],y=n[5],M=n[8];return r[0]=o*x+a*v+l*T,r[3]=o*g+a*b+l*y,r[6]=o*m+a*_+l*M,r[1]=c*x+h*v+f*T,r[4]=c*g+h*b+f*y,r[7]=c*m+h*_+f*M,r[2]=d*x+u*v+p*T,r[5]=d*g+u*b+p*y,r[8]=d*m+u*_+p*M,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+n*r*c-n*o*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,d=a*l-h*r,u=c*r-o*l,p=e*f+i*d+n*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=f*x,t[1]=(n*c-h*i)*x,t[2]=(a*i-n*o)*x,t[3]=d*x,t[4]=(h*e-n*l)*x,t[5]=(n*r-a*e)*x,t[6]=u*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-n*c,n*l,-n*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Qu.makeScale(t,e)),this}rotate(t){return this.premultiply(Qu.makeRotation(-t)),this}translate(t,e){return this.premultiply(Qu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Qu=new ye;V0={};G0=new ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),H0=new ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ue=K2();lc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{$r===void 0&&($r=xo("canvas")),$r.width=t.width,$r.height=t.height;let n=$r.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=$r}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=xo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let o=0;o<r.length;o++)r[o]=xs(r[o]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(xs(e[i]/255)*255):e[i]=xs(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},J2=0,yo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:J2++}),this.uuid=Ws(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let o=0,a=n.length;o<a;o++)n[o].isDataTexture?r.push(tf(n[o].image)):r.push(tf(n[o]))}else r=tf(n);i.url=r}return e||(t.images[this.uuid]=i),i}};Q2=0,ef=new G,zi=class s extends vs{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=Xn,n=Xn,r=Pe,o=xi,a=Qi,l=hi,c=s.DEFAULT_ANISOTROPY,h=hn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Q2++}),this.uuid=Ws(),this.name="",this.source=new yo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ot(0,0),this.repeat=new Ot(1,1),this.center=new Ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ef).x}get height(){return this.source.getSize(ef).y}get depth(){return this.source.getSize(ef).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Vf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ni:t.x=t.x-Math.floor(t.x);break;case Xn:t.x=t.x<0?0:1;break;case sc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ni:t.y=t.y-Math.floor(t.y);break;case Xn:t.y=t.y<0?0:1;break;case sc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};zi.DEFAULT_IMAGE=null;zi.DEFAULT_MAPPING=Vf;zi.DEFAULT_ANISOTROPY=1;Ie=class s{constructor(t=0,e=0,i=0,n=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*n+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*n+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*n+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*n+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,l=t.elements,c=l[0],h=l[4],f=l[8],d=l[1],u=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+u+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,_=(u+1)/2,T=(m+1)/2,y=(h+d)/4,M=(f+x)/4,A=(p+g)/4;return b>_&&b>T?b<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(b),n=y/i,r=M/i):_>T?_<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(_),i=y/n,r=A/n):T<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(T),i=M/r,n=A/r),this.set(i,n,r,e),this}let v=Math.sqrt((g-p)*(g-p)+(f-x)*(f-x)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(f-x)/v,this.z=(d-h)/v,this.w=Math.acos((c+u+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Me(this.x,t.x,e.x),this.y=Me(this.y,t.y,e.y),this.z=Me(this.z,t.z,e.z),this.w=Me(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Me(this.x,t,e),this.y=Me(this.y,t,e),this.z=Me(this.z,t,e),this.w=Me(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Me(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},cc=class extends vs{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pe,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ie(0,0,t,e),this.scissorTest=!1,this.viewport=new Ie(0,0,t,e);let n={width:t,height:e,depth:i.depth},r=new zi(n);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:Pe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i,this.textures[n].isArrayTexture=this.textures[n].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new yo(n)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},mi=class extends cc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ga=class extends zi{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Ri,this.minFilter=Ri,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},bo=class extends zi{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Ri,this.minFilter=Ri,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Sn=class{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(kn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(kn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=kn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,kn):kn.fromBufferAttribute(r,o),kn.applyMatrix4(t.matrixWorld),this.expandByPoint(kn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Tl.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Tl.copy(i.boundingBox)),Tl.applyMatrix4(t.matrixWorld),this.union(Tl)}let n=t.children;for(let r=0,o=n.length;r<o;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,kn),kn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Qo),Al.subVectors(this.max,Qo),Kr.subVectors(t.a,Qo),Jr.subVectors(t.b,Qo),Qr.subVectors(t.c,Qo),Fs.subVectors(Jr,Kr),Bs.subVectors(Qr,Jr),pr.subVectors(Kr,Qr);let e=[0,-Fs.z,Fs.y,0,-Bs.z,Bs.y,0,-pr.z,pr.y,Fs.z,0,-Fs.x,Bs.z,0,-Bs.x,pr.z,0,-pr.x,-Fs.y,Fs.x,0,-Bs.y,Bs.x,0,-pr.y,pr.x,0];return!nf(e,Kr,Jr,Qr,Al)||(e=[1,0,0,0,1,0,0,0,1],!nf(e,Kr,Jr,Qr,Al))?!1:(El.crossVectors(Fs,Bs),e=[El.x,El.y,El.z],nf(e,Kr,Jr,Qr,Al))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,kn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(kn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(hs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),hs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),hs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),hs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),hs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),hs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),hs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),hs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(hs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},hs=[new G,new G,new G,new G,new G,new G,new G,new G],kn=new G,Tl=new Sn,Kr=new G,Jr=new G,Qr=new G,Fs=new G,Bs=new G,pr=new G,Qo=new G,Al=new G,El=new G,mr=new G;ty=new Sn,ta=new G,sf=new G,Yn=class{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):ty.setFromPoints(t).getCenter(i);let n=0;for(let r=0,o=t.length;r<o;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ta.subVectors(t,this.center);let e=ta.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(ta,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(sf.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ta.copy(t.center).add(sf)),this.expandByPoint(ta.copy(t.center).sub(sf))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},us=new G,rf=new G,Cl=new G,Os=new G,of=new G,Rl=new G,af=new G,_o=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,us)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=us.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(us.copy(this.origin).addScaledVector(this.direction,e),us.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){rf.copy(t).add(e).multiplyScalar(.5),Cl.copy(e).sub(t).normalize(),Os.copy(this.origin).sub(rf);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Cl),a=Os.dot(this.direction),l=-Os.dot(Cl),c=Os.lengthSq(),h=Math.abs(1-o*o),f,d,u,p;if(h>0)if(f=o*l-a,d=o*a-l,p=r*h,f>=0)if(d>=-p)if(d<=p){let x=1/h;f*=x,d*=x,u=f*(f+o*d+2*a)+d*(o*f+d+2*l)+c}else d=r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*l)+c;else d<=-p?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c):d<=p?(f=0,d=Math.min(Math.max(-r,-l),r),u=d*(d+2*l)+c):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),n&&n.copy(rf).addScaledVector(Cl,d),u}intersectSphere(t,e){us.subVectors(t.center,this.origin);let i=us.dot(this.direction),n=us.dot(us)-i*i,r=t.radius*t.radius;if(n>r)return null;let o=Math.sqrt(r-n),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,n=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,n=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>n||((r>i||isNaN(i))&&(i=r),(o<n||isNaN(n))&&(n=o),f>=0?(a=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),i>l||a>n)||((a>i||i!==i)&&(i=a),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,us)!==null}intersectTriangle(t,e,i,n,r){of.subVectors(e,t),Rl.subVectors(i,t),af.crossVectors(of,Rl);let o=this.direction.dot(af),a;if(o>0){if(n)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Os.subVectors(this.origin,t);let l=a*this.direction.dot(Rl.crossVectors(Os,Rl));if(l<0)return null;let c=a*this.direction.dot(of.cross(Os));if(c<0||l+c>o)return null;let h=-a*Os.dot(af);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ue=class s{constructor(t,e,i,n,r,o,a,l,c,h,f,d,u,p,x,g){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,o,a,l,c,h,f,d,u,p,x,g)}set(t,e,i,n,r,o,a,l,c,h,f,d,u,p,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=n,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=f,m[14]=d,m[3]=u,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,n=1/to.setFromMatrixColumn(t,0).length(),r=1/to.setFromMatrixColumn(t,1).length(),o=1/to.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=o*h,u=o*f,p=a*h,x=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=u+p*c,e[5]=d-x*c,e[9]=-a*l,e[2]=x-d*c,e[6]=p+u*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,u=l*f,p=c*h,x=c*f;e[0]=d+x*a,e[4]=p*a-u,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=u*a-p,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,u=l*f,p=c*h,x=c*f;e[0]=d-x*a,e[4]=-o*f,e[8]=p+u*a,e[1]=u+p*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,u=o*f,p=a*h,x=a*f;e[0]=l*h,e[4]=p*c-u,e[8]=d*c+x,e[1]=l*f,e[5]=x*c+d,e[9]=u*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,u=o*c,p=a*l,x=a*c;e[0]=l*h,e[4]=x-d*f,e[8]=p*f+u,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=u*f+p,e[10]=d-x*f}else if(t.order==="XZY"){let d=o*l,u=o*c,p=a*l,x=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=d*f+x,e[5]=o*h,e[9]=u*f-p,e[2]=p*f-u,e[6]=a*h,e[10]=x*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ey,t,iy)}lookAt(t,e,i){let n=this.elements;return on.subVectors(t,e),on.lengthSq()===0&&(on.z=1),on.normalize(),Vs.crossVectors(i,on),Vs.lengthSq()===0&&(Math.abs(i.z)===1?on.x+=1e-4:on.z+=1e-4,on.normalize(),Vs.crossVectors(i,on)),Vs.normalize(),Il.crossVectors(on,Vs),n[0]=Vs.x,n[4]=Il.x,n[8]=on.x,n[1]=Vs.y,n[5]=Il.y,n[9]=on.y,n[2]=Vs.z,n[6]=Il.z,n[10]=on.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],f=i[5],d=i[9],u=i[13],p=i[2],x=i[6],g=i[10],m=i[14],v=i[3],b=i[7],_=i[11],T=i[15],y=n[0],M=n[4],A=n[8],S=n[12],w=n[1],E=n[5],C=n[9],R=n[13],P=n[2],D=n[6],k=n[10],O=n[14],z=n[3],W=n[7],F=n[11],V=n[15];return r[0]=o*y+a*w+l*P+c*z,r[4]=o*M+a*E+l*D+c*W,r[8]=o*A+a*C+l*k+c*F,r[12]=o*S+a*R+l*O+c*V,r[1]=h*y+f*w+d*P+u*z,r[5]=h*M+f*E+d*D+u*W,r[9]=h*A+f*C+d*k+u*F,r[13]=h*S+f*R+d*O+u*V,r[2]=p*y+x*w+g*P+m*z,r[6]=p*M+x*E+g*D+m*W,r[10]=p*A+x*C+g*k+m*F,r[14]=p*S+x*R+g*O+m*V,r[3]=v*y+b*w+_*P+T*z,r[7]=v*M+b*E+_*D+T*W,r[11]=v*A+b*C+_*k+T*F,r[15]=v*S+b*R+_*O+T*V,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],d=t[10],u=t[14],p=t[3],x=t[7],g=t[11],m=t[15];return p*(+r*l*f-n*c*f-r*a*d+i*c*d+n*a*u-i*l*u)+x*(+e*l*u-e*c*d+r*o*d-n*o*u+n*c*h-r*l*h)+g*(+e*c*f-e*a*u-r*o*f+i*o*u+r*a*h-i*c*h)+m*(-n*a*h-e*l*f+e*a*d+n*o*f-i*o*d+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],d=t[10],u=t[11],p=t[12],x=t[13],g=t[14],m=t[15],v=f*g*c-x*d*c+x*l*u-a*g*u-f*l*m+a*d*m,b=p*d*c-h*g*c-p*l*u+o*g*u+h*l*m-o*d*m,_=h*x*c-p*f*c+p*a*u-o*x*u-h*a*m+o*f*m,T=p*f*l-h*x*l-p*a*d+o*x*d+h*a*g-o*f*g,y=e*v+i*b+n*_+r*T;if(y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let M=1/y;return t[0]=v*M,t[1]=(x*d*r-f*g*r-x*n*u+i*g*u+f*n*m-i*d*m)*M,t[2]=(a*g*r-x*l*r+x*n*c-i*g*c-a*n*m+i*l*m)*M,t[3]=(f*l*r-a*d*r-f*n*c+i*d*c+a*n*u-i*l*u)*M,t[4]=b*M,t[5]=(h*g*r-p*d*r+p*n*u-e*g*u-h*n*m+e*d*m)*M,t[6]=(p*l*r-o*g*r-p*n*c+e*g*c+o*n*m-e*l*m)*M,t[7]=(o*d*r-h*l*r+h*n*c-e*d*c-o*n*u+e*l*u)*M,t[8]=_*M,t[9]=(p*f*r-h*x*r-p*i*u+e*x*u+h*i*m-e*f*m)*M,t[10]=(o*x*r-p*a*r+p*i*c-e*x*c-o*i*m+e*a*m)*M,t[11]=(h*a*r-o*f*r-h*i*c+e*f*c+o*i*u-e*a*u)*M,t[12]=T*M,t[13]=(h*x*n-p*f*n+p*i*d-e*x*d-h*i*g+e*f*g)*M,t[14]=(p*a*n-o*x*n-p*i*l+e*x*l+o*i*g-e*a*g)*M,t[15]=(o*f*n-h*a*n+h*i*l-e*f*l-o*i*d+e*a*d)*M,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-n*l,c*l+n*a,0,c*a+n*l,h*a+i,h*l-n*o,0,c*l-n*a,h*l+n*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,o){return this.set(1,i,r,0,t,1,o,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,d=r*c,u=r*h,p=r*f,x=o*h,g=o*f,m=a*f,v=l*c,b=l*h,_=l*f,T=i.x,y=i.y,M=i.z;return n[0]=(1-(x+m))*T,n[1]=(u+_)*T,n[2]=(p-b)*T,n[3]=0,n[4]=(u-_)*y,n[5]=(1-(d+m))*y,n[6]=(g+v)*y,n[7]=0,n[8]=(p+b)*M,n[9]=(g-v)*M,n[10]=(1-(d+x))*M,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements,r=to.set(n[0],n[1],n[2]).length(),o=to.set(n[4],n[5],n[6]).length(),a=to.set(n[8],n[9],n[10]).length();this.determinant()<0&&(r=-r),t.x=n[12],t.y=n[13],t.z=n[14],Un.copy(this);let c=1/r,h=1/o,f=1/a;return Un.elements[0]*=c,Un.elements[1]*=c,Un.elements[2]*=c,Un.elements[4]*=h,Un.elements[5]*=h,Un.elements[6]*=h,Un.elements[8]*=f,Un.elements[9]*=f,Un.elements[10]*=f,e.setFromRotationMatrix(Un),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,n,r,o,a=zn,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(i-n),d=(e+t)/(e-t),u=(i+n)/(i-n),p,x;if(l)p=r/(o-r),x=o*r/(o-r);else if(a===zn)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===ma)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,r,o,a=zn,l=!1){let c=this.elements,h=2/(e-t),f=2/(i-n),d=-(e+t)/(e-t),u=-(i+n)/(i-n),p,x;if(l)p=1/(o-r),x=o/(o-r);else if(a===zn)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===ma)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},to=new G,Un=new ue,ey=new G(0,0,0),iy=new G(1,1,1),Vs=new G,Il=new G,on=new G,W0=new ue,q0=new Fn,Ii=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],o=n[4],a=n[8],l=n[1],c=n[5],h=n[9],f=n[2],d=n[6],u=n[10];switch(e){case"XYZ":this._y=Math.asin(Me(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Me(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Me(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Me(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Me(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-Me(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return W0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(W0,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return q0.setFromEuler(this),this.setFromQuaternion(q0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ii.DEFAULT_ORDER="XYZ";xa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ny=0,X0=new G,eo=new Fn,fs=new ue,Pl=new G,ea=new G,sy=new G,ry=new Fn,Y0=new G(1,0,0),Z0=new G(0,1,0),j0=new G(0,0,1),$0={type:"added"},oy={type:"removed"},io={type:"childadded",child:null},lf={type:"childremoved",child:null},ci=class s extends vs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ny++}),this.uuid=Ws(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new G,e=new Ii,i=new Fn,n=new G(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new ue},normalMatrix:{value:new ye}}),this.matrix=new ue,this.matrixWorld=new ue,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return eo.setFromAxisAngle(t,e),this.quaternion.multiply(eo),this}rotateOnWorldAxis(t,e){return eo.setFromAxisAngle(t,e),this.quaternion.premultiply(eo),this}rotateX(t){return this.rotateOnAxis(Y0,t)}rotateY(t){return this.rotateOnAxis(Z0,t)}rotateZ(t){return this.rotateOnAxis(j0,t)}translateOnAxis(t,e){return X0.copy(t).applyQuaternion(this.quaternion),this.position.add(X0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Y0,t)}translateY(t){return this.translateOnAxis(Z0,t)}translateZ(t){return this.translateOnAxis(j0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(fs.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Pl.copy(t):Pl.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),ea.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fs.lookAt(ea,Pl,this.up):fs.lookAt(Pl,ea,this.up),this.quaternion.setFromRotationMatrix(fs),n&&(fs.extractRotation(n.matrixWorld),eo.setFromRotationMatrix(fs),this.quaternion.premultiply(eo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent($0),io.child=t,this.dispatchEvent(io),io.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(oy),lf.child=t,this.dispatchEvent(lf),lf.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),fs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),fs.multiply(t.parent.matrixWorld)),t.applyMatrix4(fs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent($0),io.child=t,this.dispatchEvent(io),io.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,o=n.length;r<o;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ea,t,sy),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ea,ry,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let n=this.children;for(let r=0,o=n.length;r<o;r++)n[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(a=>({...a})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));n.material=a}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let a=0;a<this.children.length;a++)n.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];n.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),d=o(t.skeletons),u=o(t.animations),p=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),u.length>0&&(i.animations=u),p.length>0&&(i.nodes=p)}return i.object=n,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}};ci.DEFAULT_UP=new G(0,1,0);ci.DEFAULT_MATRIX_AUTO_UPDATE=!0;ci.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Nn=new G,ds=new G,cf=new G,ps=new G,no=new G,so=new G,K0=new G,hf=new G,uf=new G,ff=new G,df=new Ie,pf=new Ie,mf=new Ie,ms=class s{constructor(t=new G,e=new G,i=new G){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Nn.subVectors(t,e),n.cross(Nn);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){Nn.subVectors(n,e),ds.subVectors(i,e),cf.subVectors(t,e);let o=Nn.dot(Nn),a=Nn.dot(ds),l=Nn.dot(cf),c=ds.dot(ds),h=ds.dot(cf),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let d=1/f,u=(c*l-a*h)*d,p=(o*h-a*l)*d;return r.set(1-u-p,p,u)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,ps)===null?!1:ps.x>=0&&ps.y>=0&&ps.x+ps.y<=1}static getInterpolation(t,e,i,n,r,o,a,l){return this.getBarycoord(t,e,i,n,ps)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ps.x),l.addScaledVector(o,ps.y),l.addScaledVector(a,ps.z),l)}static getInterpolatedAttribute(t,e,i,n,r,o){return df.setScalar(0),pf.setScalar(0),mf.setScalar(0),df.fromBufferAttribute(t,e),pf.fromBufferAttribute(t,i),mf.fromBufferAttribute(t,n),o.setScalar(0),o.addScaledVector(df,r.x),o.addScaledVector(pf,r.y),o.addScaledVector(mf,r.z),o}static isFrontFacing(t,e,i,n){return Nn.subVectors(i,e),ds.subVectors(t,e),Nn.cross(ds).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Nn.subVectors(this.c,this.b),ds.subVectors(this.a,this.b),Nn.cross(ds).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,o,a;no.subVectors(n,i),so.subVectors(r,i),hf.subVectors(t,i);let l=no.dot(hf),c=so.dot(hf);if(l<=0&&c<=0)return e.copy(i);uf.subVectors(t,n);let h=no.dot(uf),f=so.dot(uf);if(h>=0&&f<=h)return e.copy(n);let d=l*f-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(no,o);ff.subVectors(t,r);let u=no.dot(ff),p=so.dot(ff);if(p>=0&&u<=p)return e.copy(r);let x=u*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(i).addScaledVector(so,a);let g=h*p-u*f;if(g<=0&&f-h>=0&&u-p>=0)return K0.subVectors(r,n),a=(f-h)/(f-h+(u-p)),e.copy(n).addScaledVector(K0,a);let m=1/(g+x+d);return o=x*m,a=d*m,e.copy(i).addScaledVector(no,o).addScaledVector(so,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},am={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gs={h:0,s:0,l:0},Dl={h:0,s:0,l:0};ge=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ci){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ue.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=Ue.workingColorSpace){return this.r=t,this.g=e,this.b=i,Ue.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=Ue.workingColorSpace){if(t=$2(t,1),e=Me(e,0,1),i=Me(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=gf(o,r,t+1/3),this.g=gf(o,r,t),this.b=gf(o,r,t-1/3)}return Ue.colorSpaceToWorking(this,n),this}setStyle(t,e=Ci){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=n[1],a=n[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ci){let i=am[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=xs(t.r),this.g=xs(t.g),this.b=xs(t.b),this}copyLinearToSRGB(t){return this.r=mo(t.r),this.g=mo(t.g),this.b=mo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ci){return Ue.workingToColorSpace(ki.copy(this),t),Math.round(Me(ki.r*255,0,255))*65536+Math.round(Me(ki.g*255,0,255))*256+Math.round(Me(ki.b*255,0,255))}getHexString(t=Ci){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ue.workingColorSpace){Ue.workingToColorSpace(ki.copy(this),e);let i=ki.r,n=ki.g,r=ki.b,o=Math.max(i,n,r),a=Math.min(i,n,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case i:l=(n-r)/f+(n<r?6:0);break;case n:l=(r-i)/f+2;break;case r:l=(i-n)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ue.workingColorSpace){return Ue.workingToColorSpace(ki.copy(this),e),t.r=ki.r,t.g=ki.g,t.b=ki.b,t}getStyle(t=Ci){Ue.workingToColorSpace(ki.copy(this),t);let e=ki.r,i=ki.g,n=ki.b;return t!==Ci?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Gs),this.setHSL(Gs.h+t,Gs.s+e,Gs.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Gs),t.getHSL(Dl);let i=Ku(Gs.h,Dl.h,e),n=Ku(Gs.s,Dl.s,e),r=Ku(Gs.l,Dl.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ki=new ge;ge.NAMES=am;ay=0,Mn=class extends vs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ay++}),this.uuid=Ws(),this.name="",this.type="Material",this.blending=yr,this.side=Ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ic,this.blendDst=nc,this.blendEquation=qs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ge(0,0,0),this.blendAlpha=0,this.depthFunc=br,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Rf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vr,this.stencilZFail=vr,this.stencilZPass=vr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==yr&&(i.blending=this.blending),this.side!==Ui&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ic&&(i.blendSrc=this.blendSrc),this.blendDst!==nc&&(i.blendDst=this.blendDst),this.blendEquation!==qs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==br&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Rf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==vr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==vr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==vr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=n(t.textures),o=n(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ze=class extends Mn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.combine=Vc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},gs=ly();va=class{static toHalfFloat(t){return ji(t)}static fromHalfFloat(t){return ca(t)}},di=new G,Ll=new Ot,cy=0,Be=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cy++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=oc,this.updateRanges=[],this.gpuType=Bn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ll.fromBufferAttribute(this,e),Ll.applyMatrix3(t),this.setXY(e,Ll.x,Ll.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)di.fromBufferAttribute(this,e),di.applyMatrix3(t),this.setXYZ(e,di.x,di.y,di.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)di.fromBufferAttribute(this,e),di.applyMatrix4(t),this.setXYZ(e,di.x,di.y,di.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)di.fromBufferAttribute(this,e),di.applyNormalMatrix(t),this.setXYZ(e,di.x,di.y,di.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)di.fromBufferAttribute(this,e),di.transformDirection(t),this.setXYZ(e,di.x,di.y,di.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=$i(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=we(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=$i(e,this.array)),e}setX(t,e){return this.normalized&&(e=we(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=$i(e,this.array)),e}setY(t,e){return this.normalized&&(e=we(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=$i(e,this.array)),e}setZ(t,e){return this.normalized&&(e=we(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=$i(e,this.array)),e}setW(t,e){return this.normalized&&(e=we(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=we(e,this.array),i=we(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=we(e,this.array),i=we(i,this.array),n=we(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=we(e,this.array),i=we(i,this.array),n=we(n,this.array),r=we(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==oc&&(t.usage=this.usage),t}},wr=class extends Be{constructor(t,e,i){super(new Uint16Array(t),e,i)}},ya=class extends Be{constructor(t,e,i){super(new Uint32Array(t),e,i)}},ba=class extends Be{constructor(t,e,i){super(new Uint16Array(t),e,i),this.isFloat16BufferAttribute=!0}getX(t){let e=ca(this.array[t*this.itemSize]);return this.normalized&&(e=$i(e,this.array)),e}setX(t,e){return this.normalized&&(e=we(e,this.array)),this.array[t*this.itemSize]=ji(e),this}getY(t){let e=ca(this.array[t*this.itemSize+1]);return this.normalized&&(e=$i(e,this.array)),e}setY(t,e){return this.normalized&&(e=we(e,this.array)),this.array[t*this.itemSize+1]=ji(e),this}getZ(t){let e=ca(this.array[t*this.itemSize+2]);return this.normalized&&(e=$i(e,this.array)),e}setZ(t,e){return this.normalized&&(e=we(e,this.array)),this.array[t*this.itemSize+2]=ji(e),this}getW(t){let e=ca(this.array[t*this.itemSize+3]);return this.normalized&&(e=$i(e,this.array)),e}setW(t,e){return this.normalized&&(e=we(e,this.array)),this.array[t*this.itemSize+3]=ji(e),this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=we(e,this.array),i=we(i,this.array)),this.array[t+0]=ji(e),this.array[t+1]=ji(i),this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=we(e,this.array),i=we(i,this.array),n=we(n,this.array)),this.array[t+0]=ji(e),this.array[t+1]=ji(i),this.array[t+2]=ji(n),this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=we(e,this.array),i=we(i,this.array),n=we(n,this.array),r=we(r,this.array)),this.array[t+0]=ji(e),this.array[t+1]=ji(i),this.array[t+2]=ji(n),this.array[t+3]=ji(r),this}},Ne=class extends Be{constructor(t,e,i){super(new Float32Array(t),e,i)}},hy=0,_n=new ue,xf=new ci,ro=new G,an=new Sn,ia=new Sn,Mi=new G,Xe=class s extends vs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hy++}),this.uuid=Ws(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(jf(t)?ya:wr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ye().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return _n.makeRotationFromQuaternion(t),this.applyMatrix4(_n),this}rotateX(t){return _n.makeRotationX(t),this.applyMatrix4(_n),this}rotateY(t){return _n.makeRotationY(t),this.applyMatrix4(_n),this}rotateZ(t){return _n.makeRotationZ(t),this.applyMatrix4(_n),this}translate(t,e,i){return _n.makeTranslation(t,e,i),this.applyMatrix4(_n),this}scale(t,e,i){return _n.makeScale(t,e,i),this.applyMatrix4(_n),this}lookAt(t){return xf.lookAt(t),xf.updateMatrix(),this.applyMatrix4(xf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ro).negate(),this.translate(ro.x,ro.y,ro.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let o=t[n];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ne(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Sn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];an.setFromBufferAttribute(r),this.morphTargetsRelative?(Mi.addVectors(this.boundingBox.min,an.min),this.boundingBox.expandByPoint(Mi),Mi.addVectors(this.boundingBox.max,an.max),this.boundingBox.expandByPoint(Mi)):(this.boundingBox.expandByPoint(an.min),this.boundingBox.expandByPoint(an.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let i=this.boundingSphere.center;if(an.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ia.setFromBufferAttribute(a),this.morphTargetsRelative?(Mi.addVectors(an.min,ia.min),an.expandByPoint(Mi),Mi.addVectors(an.max,ia.max),an.expandByPoint(Mi)):(an.expandByPoint(ia.min),an.expandByPoint(ia.max))}an.getCenter(i);let n=0;for(let r=0,o=t.count;r<o;r++)Mi.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(Mi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Mi.fromBufferAttribute(a,c),l&&(ro.fromBufferAttribute(t,c),Mi.add(ro)),n=Math.max(n,i.distanceToSquared(Mi))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Be(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let A=0;A<i.count;A++)a[A]=new G,l[A]=new G;let c=new G,h=new G,f=new G,d=new Ot,u=new Ot,p=new Ot,x=new G,g=new G;function m(A,S,w){c.fromBufferAttribute(i,A),h.fromBufferAttribute(i,S),f.fromBufferAttribute(i,w),d.fromBufferAttribute(r,A),u.fromBufferAttribute(r,S),p.fromBufferAttribute(r,w),h.sub(c),f.sub(c),u.sub(d),p.sub(d);let E=1/(u.x*p.y-p.x*u.y);isFinite(E)&&(x.copy(h).multiplyScalar(p.y).addScaledVector(f,-u.y).multiplyScalar(E),g.copy(f).multiplyScalar(u.x).addScaledVector(h,-p.x).multiplyScalar(E),a[A].add(x),a[S].add(x),a[w].add(x),l[A].add(g),l[S].add(g),l[w].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let A=0,S=v.length;A<S;++A){let w=v[A],E=w.start,C=w.count;for(let R=E,P=E+C;R<P;R+=3)m(t.getX(R+0),t.getX(R+1),t.getX(R+2))}let b=new G,_=new G,T=new G,y=new G;function M(A){T.fromBufferAttribute(n,A),y.copy(T);let S=a[A];b.copy(S),b.sub(T.multiplyScalar(T.dot(S))).normalize(),_.crossVectors(y,S);let E=_.dot(l[A])<0?-1:1;o.setXYZW(A,b.x,b.y,b.z,E)}for(let A=0,S=v.length;A<S;++A){let w=v[A],E=w.start,C=w.count;for(let R=E,P=E+C;R<P;R+=3)M(t.getX(R+0)),M(t.getX(R+1)),M(t.getX(R+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Be(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,u=i.count;d<u;d++)i.setXYZ(d,0,0,0);let n=new G,r=new G,o=new G,a=new G,l=new G,c=new G,h=new G,f=new G;if(t)for(let d=0,u=t.count;d<u;d+=3){let p=t.getX(d+0),x=t.getX(d+1),g=t.getX(d+2);n.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,r),f.subVectors(n,r),h.cross(f),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),a.add(h),l.add(h),c.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,u=e.count;d<u;d+=3)n.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),f.subVectors(n,r),h.cross(f),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Mi.fromBufferAttribute(t,e),Mi.normalize(),t.setXYZ(e,Mi.x,Mi.y,Mi.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,d=new c.constructor(l.length*h),u=0,p=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?u=l[x]*a.data.stride+a.offset:u=l[x]*h;for(let m=0;m<h;m++)d[p++]=c[u++]}return new Be(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let a in n){let l=n[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let d=c[h],u=t(d,i);l.push(u)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){let u=c[f];h.push(u.toJSON(t.data))}h.length>0&&(n[l]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},J0=new ue,gr=new _o,kl=new Yn,Q0=new G,Ul=new G,Nl=new G,zl=new G,vf=new G,Fl=new G,tp=new G,Bl=new G,xe=class extends ci{constructor(t=new Xe,e=new Ze){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let a=this.morphTargetInfluences;if(r&&a){Fl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(vf.fromBufferAttribute(f,t),o?Fl.addScaledVector(vf,h):Fl.addScaledVector(vf.sub(e),h))}e.add(Fl)}return e}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),kl.copy(i.boundingSphere),kl.applyMatrix4(r),gr.copy(t.ray).recast(t.near),!(kl.containsPoint(gr.origin)===!1&&(gr.intersectSphere(kl,Q0)===null||gr.origin.distanceToSquared(Q0)>(t.far-t.near)**2))&&(J0.copy(r).invert(),gr.copy(t.ray).applyMatrix4(J0),!(i.boundingBox!==null&&gr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,gr)))}_computeIntersections(t,e,i){let n,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=o[g.materialIndex],v=Math.max(g.start,u.start),b=Math.min(a.count,Math.min(g.start+g.count,u.start+u.count));for(let _=v,T=b;_<T;_+=3){let y=a.getX(_),M=a.getX(_+1),A=a.getX(_+2);n=Ol(this,m,t,i,c,h,f,y,M,A),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{let p=Math.max(0,u.start),x=Math.min(a.count,u.start+u.count);for(let g=p,m=x;g<m;g+=3){let v=a.getX(g),b=a.getX(g+1),_=a.getX(g+2);n=Ol(this,o,t,i,c,h,f,v,b,_),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=o[g.materialIndex],v=Math.max(g.start,u.start),b=Math.min(l.count,Math.min(g.start+g.count,u.start+u.count));for(let _=v,T=b;_<T;_+=3){let y=_,M=_+1,A=_+2;n=Ol(this,m,t,i,c,h,f,y,M,A),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{let p=Math.max(0,u.start),x=Math.min(l.count,u.start+u.count);for(let g=p,m=x;g<m;g+=3){let v=g,b=g+1,_=g+2;n=Ol(this,o,t,i,c,h,f,v,b,_),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}}};ri=class s extends Xe{constructor(t=1,e=1,i=1,n=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:o};let a=this;n=Math.floor(n),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],d=0,u=0;p("z","y","x",-1,-1,i,e,t,o,r,0),p("z","y","x",1,-1,i,e,-t,o,r,1),p("x","z","y",1,1,t,i,e,n,o,2),p("x","z","y",1,-1,t,i,-e,n,o,3),p("x","y","z",1,-1,t,e,i,n,r,4),p("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new Ne(c,3)),this.setAttribute("normal",new Ne(h,3)),this.setAttribute("uv",new Ne(f,2));function p(x,g,m,v,b,_,T,y,M,A,S){let w=_/M,E=T/A,C=_/2,R=T/2,P=y/2,D=M+1,k=A+1,O=0,z=0,W=new G;for(let F=0;F<k;F++){let V=F*E-R;for(let it=0;it<D;it++){let Q=it*w-C;W[x]=Q*v,W[g]=V*b,W[m]=P,c.push(W.x,W.y,W.z),W[x]=0,W[g]=0,W[m]=y>0?1:-1,h.push(W.x,W.y,W.z),f.push(it/M),f.push(1-F/A),O+=1}}for(let F=0;F<A;F++)for(let V=0;V<M;V++){let it=d+V+D*F,Q=d+V+D*(F+1),tt=d+(V+1)+D*(F+1),j=d+(V+1)+D*F;l.push(it,Q,j),l.push(Q,tt,j),z+=6}a.addGroup(u,z,S),u+=z,d+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};lm={clone:Dr,merge:Bi},dy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,py=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,De=class extends Mn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dy,this.fragmentShader=py,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Dr(t.uniforms),this.uniformsGroups=fy(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let o=this.uniforms[n].value;o&&o.isTexture?e.uniforms[n]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[n]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[n]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[n]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[n]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[n]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[n]={type:"m4",value:o.toArray()}:e.uniforms[n]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},ys=class extends ci{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ue,this.projectionMatrix=new ue,this.projectionMatrixInverse=new ue,this.coordinateSystem=zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Hs=new G,ep=new Ot,ip=new Ot,pi=class extends ys{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ac*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan($u*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ac*2*Math.atan(Math.tan($u*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Hs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Hs.x,Hs.y).multiplyScalar(-t/Hs.z),Hs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Hs.x,Hs.y).multiplyScalar(-t/Hs.z)}getViewSize(t,e){return this.getViewBounds(t,ep,ip),e.subVectors(ip,ep)}setViewOffset(t,e,i,n,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan($u*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*n/l,e-=o.offsetY*i/c,n*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},oo=-90,ao=1,Sr=class extends ci{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new pi(oo,ao,t,e);n.layers=this.layers,this.add(n);let r=new pi(oo,ao,t,e);r.layers=this.layers,this.add(r);let o=new pi(oo,ao,t,e);o.layers=this.layers,this.add(o);let a=new pi(oo,ao,t,e);a.layers=this.layers,this.add(a);let l=new pi(oo,ao,t,e);l.layers=this.layers,this.add(l);let c=new pi(oo,ao,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===zn)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ma)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,n),t.render(e,r),t.setRenderTarget(i,1,n),t.render(e,o),t.setRenderTarget(i,2,n),t.render(e,a),t.setRenderTarget(i,3,n),t.render(e,l),t.setRenderTarget(i,4,n),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,n),t.render(e,h),t.setRenderTarget(f,d,u),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},_a=class extends zi{constructor(t=[],e=Ir,i,n,r,o,a,l,c,h){super(t,e,i,n,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Mr=class extends mi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new _a(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new ri(5,5,5),r=new De({name:"CubemapFromEquirect",uniforms:Dr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Pi,blending:Ts});r.uniforms.tEquirect.value=e;let o=new xe(n,r),a=e.minFilter;return e.minFilter===xi&&(e.minFilter=Pe),new Sr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,n);t.setRenderTarget(r)}},Gi=class extends ci{constructor(){super(),this.isGroup=!0,this.type="Group"}},my={type:"move"},wo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Gi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Gi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Gi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,i),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,p=.005;c.inputState.pinching&&d>u+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=u-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(a.matrix.fromArray(n.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,n.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(n.linearVelocity)):a.hasLinearVelocity=!1,n.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(n.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(my)))}return a!==null&&(a.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Gi;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Zn=class extends ci{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ii,this.environmentIntensity=1,this.environmentRotation=new Ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},wa=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=oc,this.updateRanges=[],this.version=0,this.uuid=Ws()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let n=0,r=this.stride;n<r;n++)this.array[t+n]=e.array[i+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ws()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ws()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Vi=new G,So=class s{constructor(t,e,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Vi.fromBufferAttribute(this,e),Vi.applyMatrix4(t),this.setXYZ(e,Vi.x,Vi.y,Vi.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Vi.fromBufferAttribute(this,e),Vi.applyNormalMatrix(t),this.setXYZ(e,Vi.x,Vi.y,Vi.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Vi.fromBufferAttribute(this,e),Vi.transformDirection(t),this.setXYZ(e,Vi.x,Vi.y,Vi.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=$i(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=we(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=we(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=we(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=we(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=we(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=$i(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=$i(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=$i(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=$i(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=we(e,this.array),i=we(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=we(e,this.array),i=we(i,this.array),n=we(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=we(e,this.array),i=we(i,this.array),n=we(n,this.array),r=we(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return new Be(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},jn=class extends Mn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ge(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},na=new G,co=new G,ho=new G,uo=new Ot,sa=new Ot,cm=new ue,Vl=new G,ra=new G,Gl=new G,np=new Ot,yf=new Ot,sp=new Ot,bs=class extends ci{constructor(t=new jn){if(super(),this.isSprite=!0,this.type="Sprite",lo===void 0){lo=new Xe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new wa(e,5);lo.setIndex([0,1,2,0,2,3]),lo.setAttribute("position",new So(i,3,0,!1)),lo.setAttribute("uv",new So(i,2,3,!1))}this.geometry=lo,this.material=t,this.center=new Ot(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),co.setFromMatrixScale(this.matrixWorld),cm.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ho.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&co.multiplyScalar(-ho.z);let i=this.material.rotation,n,r;i!==0&&(r=Math.cos(i),n=Math.sin(i));let o=this.center;Hl(Vl.set(-.5,-.5,0),ho,o,co,n,r),Hl(ra.set(.5,-.5,0),ho,o,co,n,r),Hl(Gl.set(.5,.5,0),ho,o,co,n,r),np.set(0,0),yf.set(1,0),sp.set(1,1);let a=t.ray.intersectTriangle(Vl,ra,Gl,!1,na);if(a===null&&(Hl(ra.set(-.5,.5,0),ho,o,co,n,r),yf.set(0,1),a=t.ray.intersectTriangle(Vl,Gl,ra,!1,na),a===null))return;let l=t.ray.origin.distanceTo(na);l<t.near||l>t.far||e.push({distance:l,point:na.clone(),uv:ms.getInterpolation(na,Vl,ra,Gl,np,yf,sp,new Ot),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};Tn=class extends zi{constructor(t=null,e=1,i=1,n,r,o,a,l,c=Ri,h=Ri,f,d){super(null,o,a,l,c,h,n,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ki=class extends Be{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},fo=new ue,rp=new ue,Wl=[],op=new Sn,gy=new ue,oa=new xe,aa=new Yn,_s=class extends xe{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ki(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,gy)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Sn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,fo),op.copy(t.boundingBox).applyMatrix4(fo),this.boundingBox.union(op)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Yn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,fo),aa.copy(t.boundingSphere).applyMatrix4(fo),this.boundingSphere.union(aa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=n[o+a]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(oa.geometry=this.geometry,oa.material=this.material,oa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),aa.copy(this.boundingSphere),aa.applyMatrix4(i),t.ray.intersectsSphere(aa)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,fo),rp.multiplyMatrices(i,fo),oa.matrixWorld=rp,oa.raycast(t,Wl);for(let o=0,a=Wl.length;o<a;o++){let l=Wl[o];l.instanceId=r,l.object=this,e.push(l)}Wl.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ki(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Tn(new Float32Array(n*this.count),n,this.count,Kn,Bn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=n*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},bf=new G,xy=new G,vy=new ye,wn=class{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=bf.subVectors(i,e).cross(xy.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(bf),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/n;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||vy.getNormalMatrix(t),n=this.coplanarPoint(bf).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},xr=new Yn,yy=new Ot(.5,.5),ql=new G,Xs=class{constructor(t=new wn,e=new wn,i=new wn,n=new wn,r=new wn,o=new wn){this.planes=[t,e,i,n,r,o]}set(t,e,i,n,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(n),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=zn,i=!1){let n=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],d=r[6],u=r[7],p=r[8],x=r[9],g=r[10],m=r[11],v=r[12],b=r[13],_=r[14],T=r[15];if(n[0].setComponents(c-o,u-h,m-p,T-v).normalize(),n[1].setComponents(c+o,u+h,m+p,T+v).normalize(),n[2].setComponents(c+a,u+f,m+x,T+b).normalize(),n[3].setComponents(c-a,u-f,m-x,T-b).normalize(),i)n[4].setComponents(l,d,g,_).normalize(),n[5].setComponents(c-l,u-d,m-g,T-_).normalize();else if(n[4].setComponents(c-l,u-d,m-g,T-_).normalize(),e===zn)n[5].setComponents(c+l,u+d,m+g,T+_).normalize();else if(e===ma)n[5].setComponents(l,d,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),xr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),xr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(xr)}intersectsSprite(t){xr.center.set(0,0,0);let e=yy.distanceTo(t.center);return xr.radius=.7071067811865476+e,xr.applyMatrix4(t.matrixWorld),this.intersectsSphere(xr)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(ql.x=n.normal.x>0?t.max.x:t.min.x,ql.y=n.normal.y>0?t.max.y:t.min.y,ql.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(ql)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Mo=class extends Mn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ge(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},hc=new G,uc=new G,ap=new ue,la=new _o,Xl=new Yn,_f=new G,lp=new G,fc=class extends ci{constructor(t=new Xe,e=new Mo){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let n=1,r=e.count;n<r;n++)hc.fromBufferAttribute(e,n-1),uc.fromBufferAttribute(e,n),i[n]=i[n-1],i[n]+=hc.distanceTo(uc);t.setAttribute("lineDistance",new Ne(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,n=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Xl.copy(i.boundingSphere),Xl.applyMatrix4(n),Xl.radius+=r,t.ray.intersectsSphere(Xl)===!1)return;ap.copy(n).invert(),la.copy(t.ray).applyMatrix4(ap);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let u=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=u,g=p-1;x<g;x+=c){let m=h.getX(x),v=h.getX(x+1),b=Yl(this,t,la,l,m,v,x);b&&e.push(b)}if(this.isLineLoop){let x=h.getX(p-1),g=h.getX(u),m=Yl(this,t,la,l,x,g,p-1);m&&e.push(m)}}else{let u=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let x=u,g=p-1;x<g;x+=c){let m=Yl(this,t,la,l,x,x+1,x);m&&e.push(m)}if(this.isLineLoop){let x=Yl(this,t,la,l,p-1,u,p-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};cp=new G,hp=new G,Sa=class extends fc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let n=0,r=e.count;n<r;n+=2)cp.fromBufferAttribute(e,n),hp.fromBufferAttribute(e,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+cp.distanceTo(hp);t.setAttribute("lineDistance",new Ne(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},dc=class extends Mn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},up=new ue,If=new _o,Zl=new Yn,jl=new G,Ma=class extends ci{constructor(t=new Xe,e=new dc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,n=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Zl.copy(i.boundingSphere),Zl.applyMatrix4(n),Zl.radius+=r,t.ray.intersectsSphere(Zl)===!1)return;up.copy(n).invert(),If.copy(t.ray).applyMatrix4(up);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,f=i.attributes.position;if(c!==null){let d=Math.max(0,o.start),u=Math.min(c.count,o.start+o.count);for(let p=d,x=u;p<x;p++){let g=c.getX(p);jl.fromBufferAttribute(f,g),fp(jl,g,l,n,t,e,this)}}else{let d=Math.max(0,o.start),u=Math.min(f.count,o.start+o.count);for(let p=d,x=u;p<x;p++)jl.fromBufferAttribute(f,p),fp(jl,p,l,n,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};Tr=class extends zi{constructor(t,e,i,n,r,o,a,l,c){super(t,e,i,n,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ws=class extends zi{constructor(t,e,i=Cn,n,r,o,a=Ri,l=Ri,c,h=go,f=1){if(h!==go&&h!==Do)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,n,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new yo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Ta=class extends zi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ss=class s extends Xe{constructor(t=1,e=1,i=1,n=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;n=Math.floor(n),r=Math.floor(r);let h=[],f=[],d=[],u=[],p=0,x=[],g=i/2,m=0;v(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Ne(f,3)),this.setAttribute("normal",new Ne(d,3)),this.setAttribute("uv",new Ne(u,2));function v(){let _=new G,T=new G,y=0,M=(e-t)/i;for(let A=0;A<=r;A++){let S=[],w=A/r,E=w*(e-t)+t;for(let C=0;C<=n;C++){let R=C/n,P=R*l+a,D=Math.sin(P),k=Math.cos(P);T.x=E*D,T.y=-w*i+g,T.z=E*k,f.push(T.x,T.y,T.z),_.set(D,M,k).normalize(),d.push(_.x,_.y,_.z),u.push(R,1-w),S.push(p++)}x.push(S)}for(let A=0;A<n;A++)for(let S=0;S<r;S++){let w=x[S][A],E=x[S+1][A],C=x[S+1][A+1],R=x[S][A+1];(t>0||S!==0)&&(h.push(w,E,R),y+=3),(e>0||S!==r-1)&&(h.push(E,C,R),y+=3)}c.addGroup(m,y,0),m+=y}function b(_){let T=p,y=new Ot,M=new G,A=0,S=_===!0?t:e,w=_===!0?1:-1;for(let C=1;C<=n;C++)f.push(0,g*w,0),d.push(0,w,0),u.push(.5,.5),p++;let E=p;for(let C=0;C<=n;C++){let P=C/n*l+a,D=Math.cos(P),k=Math.sin(P);M.x=S*k,M.y=g*w,M.z=S*D,f.push(M.x,M.y,M.z),d.push(0,w,0),y.x=D*.5+.5,y.y=k*.5*w+.5,u.push(y.x,y.y),p++}for(let C=0;C<n;C++){let R=T+C,P=E+C;_===!0?h.push(P,P+1,R):h.push(P+1,P,R),A+=3}c.addGroup(m,A,_===!0?1:2),m+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},To=class s extends Ss{constructor(t=1,e=1,i=32,n=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,n,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},pc=class s extends Xe{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};let r=[],o=[];a(n),c(i),h(),this.setAttribute("position",new Ne(r,3)),this.setAttribute("normal",new Ne(r.slice(),3)),this.setAttribute("uv",new Ne(o,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let b=new G,_=new G,T=new G;for(let y=0;y<e.length;y+=3)u(e[y+0],b),u(e[y+1],_),u(e[y+2],T),l(b,_,T,v)}function l(v,b,_,T){let y=T+1,M=[];for(let A=0;A<=y;A++){M[A]=[];let S=v.clone().lerp(_,A/y),w=b.clone().lerp(_,A/y),E=y-A;for(let C=0;C<=E;C++)C===0&&A===y?M[A][C]=S:M[A][C]=S.clone().lerp(w,C/E)}for(let A=0;A<y;A++)for(let S=0;S<2*(y-A)-1;S++){let w=Math.floor(S/2);S%2===0?(d(M[A][w+1]),d(M[A+1][w]),d(M[A][w])):(d(M[A][w+1]),d(M[A+1][w+1]),d(M[A+1][w]))}}function c(v){let b=new G;for(let _=0;_<r.length;_+=3)b.x=r[_+0],b.y=r[_+1],b.z=r[_+2],b.normalize().multiplyScalar(v),r[_+0]=b.x,r[_+1]=b.y,r[_+2]=b.z}function h(){let v=new G;for(let b=0;b<r.length;b+=3){v.x=r[b+0],v.y=r[b+1],v.z=r[b+2];let _=g(v)/2/Math.PI+.5,T=m(v)/Math.PI+.5;o.push(_,1-T)}p(),f()}function f(){for(let v=0;v<o.length;v+=6){let b=o[v+0],_=o[v+2],T=o[v+4],y=Math.max(b,_,T),M=Math.min(b,_,T);y>.9&&M<.1&&(b<.2&&(o[v+0]+=1),_<.2&&(o[v+2]+=1),T<.2&&(o[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function u(v,b){let _=v*3;b.x=t[_+0],b.y=t[_+1],b.z=t[_+2]}function p(){let v=new G,b=new G,_=new G,T=new G,y=new Ot,M=new Ot,A=new Ot;for(let S=0,w=0;S<r.length;S+=9,w+=6){v.set(r[S+0],r[S+1],r[S+2]),b.set(r[S+3],r[S+4],r[S+5]),_.set(r[S+6],r[S+7],r[S+8]),y.set(o[w+0],o[w+1]),M.set(o[w+2],o[w+3]),A.set(o[w+4],o[w+5]),T.copy(v).add(b).add(_).divideScalar(3);let E=g(T);x(y,w+0,v,E),x(M,w+2,b,E),x(A,w+4,_,E)}}function x(v,b,_,T){T<0&&v.x===1&&(o[b]=v.x-1),_.x===0&&_.z===0&&(o[b]=T/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.details)}},An=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,n=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(n),e.push(r),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),n=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(n=Math.floor(a+(l-a)/2),c=i[n]-o,c<0)a=n+1;else if(c>0)l=n-1;else{l=n;break}if(n=l,i[n]===o)return n/(r-1);let h=i[n],d=i[n+1]-h,u=(o-h)/d;return(n+u)/(r-1)}getTangent(t,e){let n=t-1e-4,r=t+1e-4;n<0&&(n=0),r>1&&(r=1);let o=this.getPoint(n),a=this.getPoint(r),l=e||(o.isVector2?new Ot:new G);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new G,n=[],r=[],o=[],a=new G,l=new ue;for(let u=0;u<=t;u++){let p=u/t;n[u]=this.getTangentAt(p,new G)}r[0]=new G,o[0]=new G;let c=Number.MAX_VALUE,h=Math.abs(n[0].x),f=Math.abs(n[0].y),d=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(n[0],i).normalize(),r[0].crossVectors(n[0],a),o[0].crossVectors(n[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(n[u-1],n[u]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Me(n[u-1].dot(n[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(a,p))}o[u].crossVectors(n[u],r[u])}if(e===!0){let u=Math.acos(Me(r[0].dot(r[t]),-1,1));u/=t,n[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(n[p],u*p)),o[p].crossVectors(n[p],r[p])}return{tangents:n,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Aa=class extends An{constructor(t=0,e=0,i=1,n=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=n,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Ot){let i=e,n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=n;for(;r>n;)r-=n;r<Number.EPSILON&&(o?r=0:r=n),this.aClockwise===!0&&!o&&(r===n?r=-n:r=r-n);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,u=c-this.aY;l=d*h-u*f+this.aX,c=d*f+u*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},mc=class extends Aa{constructor(t,e,i,n,r,o){super(t,e,i,i,n,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};$l=new G,wf=new Kf,Sf=new Kf,Mf=new Kf,En=class extends An{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new G){let i=e,n=this.points,r=n.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=n[(a-1)%r]:($l.subVectors(n[0],n[1]).add(n[0]),c=$l);let f=n[a%r],d=n[(a+1)%r];if(this.closed||a+2<r?h=n[(a+2)%r]:($l.subVectors(n[r-1],n[r-2]).add(n[r-1]),h=$l),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),u),x=Math.pow(f.distanceToSquared(d),u),g=Math.pow(d.distanceToSquared(h),u);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),wf.initNonuniformCatmullRom(c.x,f.x,d.x,h.x,p,x,g),Sf.initNonuniformCatmullRom(c.y,f.y,d.y,h.y,p,x,g),Mf.initNonuniformCatmullRom(c.z,f.z,d.z,h.z,p,x,g)}else this.curveType==="catmullrom"&&(wf.initCatmullRom(c.x,f.x,d.x,h.x,this.tension),Sf.initCatmullRom(c.y,f.y,d.y,h.y,this.tension),Mf.initCatmullRom(c.z,f.z,d.z,h.z,this.tension));return i.set(wf.calc(l),Sf.calc(l),Mf.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new G().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};gc=class extends An{constructor(t=new Ot,e=new Ot,i=new Ot,n=new Ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new Ot){let i=e,n=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(fa(t,n.x,r.x,o.x,a.x),fa(t,n.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},xc=class extends An{constructor(t=new G,e=new G,i=new G,n=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new G){let i=e,n=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(fa(t,n.x,r.x,o.x,a.x),fa(t,n.y,r.y,o.y,a.y),fa(t,n.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},vc=class extends An{constructor(t=new Ot,e=new Ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ot){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},yc=class extends An{constructor(t=new G,e=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new G){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new G){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},bc=class extends An{constructor(t=new Ot,e=new Ot,i=new Ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Ot){let i=e,n=this.v0,r=this.v1,o=this.v2;return i.set(ua(t,n.x,r.x,o.x),ua(t,n.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ea=class extends An{constructor(t=new G,e=new G,i=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new G){let i=e,n=this.v0,r=this.v1,o=this.v2;return i.set(ua(t,n.x,r.x,o.x),ua(t,n.y,r.y,o.y),ua(t,n.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_c=class extends An{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ot){let i=e,n=this.points,r=(n.length-1)*t,o=Math.floor(r),a=r-o,l=n[o===0?o:o-1],c=n[o],h=n[o>n.length-2?n.length-1:o+1],f=n[o>n.length-3?n.length-1:o+2];return i.set(dp(a,l.x,c.x,h.x,f.x),dp(a,l.y,c.y,h.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new Ot().fromArray(n))}return this}},Ey=Object.freeze({__proto__:null,ArcCurve:mc,CatmullRomCurve3:En,CubicBezierCurve:gc,CubicBezierCurve3:xc,EllipseCurve:Aa,LineCurve:vc,LineCurve3:yc,QuadraticBezierCurve:bc,QuadraticBezierCurve3:Ea,SplineCurve:_c});Lf=class{static triangulate(t,e,i=2){return Cy(t,e,i)}},Pa=class s{static area(t){let e=t.length,i=0;for(let n=e-1,r=0;r<e;n=r++)i+=t[n].x*t[r].y-t[r].x*t[n].y;return i*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let i=[],n=[],r=[];mp(t),gp(i,t);let o=t.length;e.forEach(mp);for(let l=0;l<e.length;l++)n.push(o),o+=e[l].length,gp(i,e[l]);let a=Lf.triangulate(i,n);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};Da=class s extends pc{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Oe=class s extends Xe{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(n),c=a+1,h=l+1,f=t/a,d=e/l,u=[],p=[],x=[],g=[];for(let m=0;m<h;m++){let v=m*d-o;for(let b=0;b<c;b++){let _=b*f-r;p.push(_,-v,0),x.push(0,0,1),g.push(b/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<a;v++){let b=v+c*m,_=v+c*(m+1),T=v+1+c*(m+1),y=v+1+c*m;u.push(b,_,y),u.push(_,T,y)}this.setIndex(u),this.setAttribute("position",new Ne(p,3)),this.setAttribute("normal",new Ne(x,3)),this.setAttribute("uv",new Ne(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},Er=class s extends Xe{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new G,d=new G,u=[],p=[],x=[],g=[];for(let m=0;m<=i;m++){let v=[],b=m/i,_=0;m===0&&o===0?_=.5/e:m===i&&l===Math.PI&&(_=-.5/e);for(let T=0;T<=e;T++){let y=T/e;f.x=-t*Math.cos(n+y*r)*Math.sin(o+b*a),f.y=t*Math.cos(o+b*a),f.z=t*Math.sin(n+y*r)*Math.sin(o+b*a),p.push(f.x,f.y,f.z),d.copy(f).normalize(),x.push(d.x,d.y,d.z),g.push(y+_,1-b),v.push(c++)}h.push(v)}for(let m=0;m<i;m++)for(let v=0;v<e;v++){let b=h[m][v+1],_=h[m][v],T=h[m+1][v],y=h[m+1][v+1];(m!==0||o>0)&&u.push(b,_,y),(m!==i-1||l<Math.PI)&&u.push(_,T,y)}this.setIndex(u),this.setAttribute("position",new Ne(p,3)),this.setAttribute("normal",new Ne(x,3)),this.setAttribute("uv",new Ne(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Eo=class s extends Xe{constructor(t=1,e=.4,i=12,n=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:r},i=Math.floor(i),n=Math.floor(n);let o=[],a=[],l=[],c=[],h=new G,f=new G,d=new G;for(let u=0;u<=i;u++)for(let p=0;p<=n;p++){let x=p/n*r,g=u/i*Math.PI*2;f.x=(t+e*Math.cos(g))*Math.cos(x),f.y=(t+e*Math.cos(g))*Math.sin(x),f.z=e*Math.sin(g),a.push(f.x,f.y,f.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),d.subVectors(f,h).normalize(),l.push(d.x,d.y,d.z),c.push(p/n),c.push(u/i)}for(let u=1;u<=i;u++)for(let p=1;p<=n;p++){let x=(n+1)*u+p-1,g=(n+1)*(u-1)+p-1,m=(n+1)*(u-1)+p,v=(n+1)*u+p;o.push(x,g,v),o.push(g,m,v)}this.setIndex(o),this.setAttribute("position",new Ne(a,3)),this.setAttribute("normal",new Ne(l,3)),this.setAttribute("uv",new Ne(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},La=class s extends Xe{constructor(t=new Ea(new G(-1,-1,0),new G(-1,1,0),new G(1,1,0)),e=64,i=1,n=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:n,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new G,l=new G,c=new Ot,h=new G,f=[],d=[],u=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new Ne(f,3)),this.setAttribute("normal",new Ne(d,3)),this.setAttribute("uv",new Ne(u,2));function x(){for(let b=0;b<e;b++)g(b);g(r===!1?e:0),v(),m()}function g(b){h=t.getPointAt(b/e,h);let _=o.normals[b],T=o.binormals[b];for(let y=0;y<=n;y++){let M=y/n*Math.PI*2,A=Math.sin(M),S=-Math.cos(M);l.x=S*_.x+A*T.x,l.y=S*_.y+A*T.y,l.z=S*_.z+A*T.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,f.push(a.x,a.y,a.z)}}function m(){for(let b=1;b<=e;b++)for(let _=1;_<=n;_++){let T=(n+1)*(b-1)+(_-1),y=(n+1)*b+(_-1),M=(n+1)*b+_,A=(n+1)*(b-1)+_;p.push(T,y,A),p.push(y,M,A)}}function v(){for(let b=0;b<=e;b++)for(let _=0;_<=n;_++)c.x=b/e,c.y=_/n,u.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new Ey[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},Ji=class extends Mn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Th,this.normalScale=new Ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ka=class extends Ji{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ot(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Me(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ge(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ge(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ge(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},Cr=class extends Mn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Th,this.normalScale=new Ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.combine=Vc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Co=class extends Mn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=jp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},wc=class extends Mn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};Rr=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let o;e:{n:if(!(t<n)){for(let a=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=n,n=e[++i],t<n)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break i}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let o=0;o!==n;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Sc=class extends Rr{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Af,endingEnd:Af}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,o=t+1,a=n[r],l=n[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ef:r=t,a=2*e-i;break;case Cf:r=n.length-2,a=e+n[r]-n[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Ef:o=t,l=2*i-e;break;case Cf:o=1,l=i+n[1]-n[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,p=(i-e)/(n-e),x=p*p,g=x*p,m=-d*g+2*d*x-d*p,v=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*p+1,b=(-1-u)*g+(1.5+u)*x+.5*p,_=u*g-u*x;for(let T=0;T!==a;++T)r[T]=m*o[h+T]+v*o[c+T]+b*o[l+T]+_*o[f+T];return r}},Mc=class extends Rr{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(n-e),f=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*f+o[l+d]*h;return r}},Tc=class extends Rr{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},ln=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ql(e,this.TimeBufferType),this.values=Ql(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ql(t.times,Array),values:Ql(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Tc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Mc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Sc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case da:e=this.InterpolantFactoryMethodDiscrete;break;case rc:e=this.InterpolantFactoryMethodLinear;break;case tc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return da;case this.InterpolantFactoryMethodLinear:return rc;case this.InterpolantFactoryMethodSmooth:return tc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t}return this}trim(t,e){let i=this.times,n=i.length,r=0,o=n-1;for(;r!==n&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==n){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(n!==void 0&&qy(n))for(let a=0,l=n.length;a!==l;++a){let c=n[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===tc,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(n)l=!0;else{let f=a*i,d=f-i,u=f+i;for(let p=0;p!==i;++p){let x=e[f+p];if(x!==e[d+p]||x!==e[u+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*i,d=o*i;for(let u=0;u!==i;++u)e[d+u]=e[f+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,n}};ln.prototype.ValueTypeName="";ln.prototype.TimeBufferType=Float32Array;ln.prototype.ValueBufferType=Float32Array;ln.prototype.DefaultInterpolation=rc;Ys=class extends ln{constructor(t,e,i){super(t,e,i)}};Ys.prototype.ValueTypeName="bool";Ys.prototype.ValueBufferType=Array;Ys.prototype.DefaultInterpolation=da;Ys.prototype.InterpolantFactoryMethodLinear=void 0;Ys.prototype.InterpolantFactoryMethodSmooth=void 0;Ac=class extends ln{constructor(t,e,i,n){super(t,e,i,n)}};Ac.prototype.ValueTypeName="color";Ec=class extends ln{constructor(t,e,i,n){super(t,e,i,n)}};Ec.prototype.ValueTypeName="number";Cc=class extends Rr{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(n-e),c=t*a;for(let h=c+a;c!==h;c+=4)Fn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ua=class extends ln{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new Cc(this.times,this.values,this.getValueSize(),t)}};Ua.prototype.ValueTypeName="quaternion";Ua.prototype.InterpolantFactoryMethodSmooth=void 0;Zs=class extends ln{constructor(t,e,i){super(t,e,i)}};Zs.prototype.ValueTypeName="string";Zs.prototype.ValueBufferType=Array;Zs.prototype.DefaultInterpolation=da;Zs.prototype.InterpolantFactoryMethodLinear=void 0;Zs.prototype.InterpolantFactoryMethodSmooth=void 0;Rc=class extends ln{constructor(t,e,i,n){super(t,e,i,n)}};Rc.prototype.ValueTypeName="vector";ec={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},Ic=class{constructor(t,e,i){let n=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&n.onStart!==void 0&&n.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,n.onProgress!==void 0&&n.onProgress(h,o,a),o===a&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){let u=c[f],p=c[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},pm=new Ic,Ro=class{constructor(t){this.manager=t!==void 0?t:pm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Ro.DEFAULT_MATERIAL_NAME="__DEFAULT";po=new WeakMap,Pc=class extends Ro{constructor(t){super(t)}load(t,e,i,n){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=ec.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let f=po.get(o);f===void 0&&(f=[],po.set(o,f)),f.push({onLoad:e,onError:n})}return o}let a=xo("img");function l(){h(),e&&e(this);let f=po.get(this)||[];for(let d=0;d<f.length;d++){let u=f[d];u.onLoad&&u.onLoad(this)}po.delete(this),r.manager.itemEnd(t)}function c(f){h(),n&&n(f),ec.remove(`image:${t}`);let d=po.get(this)||[];for(let u=0;u<d.length;u++){let p=d[u];p.onError&&p.onError(f)}po.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ec.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}},Na=class extends Ro{constructor(t){super(t)}load(t,e,i,n){let r=new zi,o=new Pc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},i,n),r}},za=class extends ci{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ge(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Fa=class extends za{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ci.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ge(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Tf=new ue,xp=new G,vp=new G,kf=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ot(512,512),this.mapType=hi,this.map=null,this.mapPass=null,this.matrix=new ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xs,this._frameExtents=new Ot(1,1),this._viewportCount=1,this._viewports=[new Ie(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;xp.setFromMatrixPosition(t.matrixWorld),e.position.copy(xp),vp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(vp),e.updateMatrixWorld(),Tf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Tf,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Tf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ms=class extends ys{constructor(t=-1,e=1,i=1,n=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,o=i+t,a=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Uf=class extends kf{constructor(){super(new Ms(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ba=class extends za{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ci.DEFAULT_UP),this.updateMatrix(),this.target=new ci,this.shadow=new Uf}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},cn=class extends Xe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},Dc=class extends pi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}},Jf="\\[\\]\\.:\\/",Xy=new RegExp("["+Jf+"]","g"),Qf="[^"+Jf+"]",Yy="[^"+Jf.replace("\\.","")+"]",Zy=/((?:WC+[\/:])*)/.source.replace("WC",Qf),jy=/(WCOD+)?/.source.replace("WCOD",Yy),$y=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Qf),Ky=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Qf),Jy=new RegExp("^"+Zy+jy+$y+Ky+"$"),Qy=["material","materials","bones","map"],Nf=class{constructor(t,e,i){let n=i||ei.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ei=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Xy,"")}static parseTrackName(t){let e=Jy.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);Qy.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[n];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ei.Composite=Nf;ei.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ei.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ei.prototype.GetterByBindingType=[ei.prototype._getValue_direct,ei.prototype._getValue_array,ei.prototype._getValue_arrayElement,ei.prototype._getValue_toArray];ei.prototype.SetterByBindingTypeAndVersioning=[[ei.prototype._setValue_direct,ei.prototype._setValue_direct_setNeedsUpdate,ei.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ei.prototype._setValue_array,ei.prototype._setValue_array_setNeedsUpdate,ei.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ei.prototype._setValue_arrayElement,ei.prototype._setValue_arrayElement_setNeedsUpdate,ei.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ei.prototype._setValue_fromArray,ei.prototype._setValue_fromArray_setNeedsUpdate,ei.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];sT=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180")});function Fm(){let s=null,t=!1,e=null,i=null;function n(r,o){e(r,o),i=s.requestAnimationFrame(n)}return{start:function(){t!==!0&&e!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function r3(s){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,f=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),a.onUploadCallback();let u;if(c instanceof Float32Array)u=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?u=s.HALF_FLOAT:u=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=s.SHORT;else if(c instanceof Uint32Array)u=s.UNSIGNED_INT;else if(c instanceof Int32Array)u=s.INT;else if(c instanceof Int8Array)u=s.BYTE;else if(c instanceof Uint8Array)u=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){let h=l.array,f=l.updateRanges;if(s.bindBuffer(c,a),f.length===0)s.bufferSubData(c,0,h);else{f.sort((u,p)=>u.start-p.start);let d=0;for(let u=1;u<f.length;u++){let p=f[d],x=f[u];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++d,f[d]=x)}f.length=d+1;for(let u=0,p=f.length;u<p;u++){let x=f[u];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:n,remove:r,update:o}}function O_(s,t,e,i,n,r,o){let a=new ge(0),l=r===!0?0:1,c,h,f=null,d=0,u=null;function p(b){let _=b.isScene===!0?b.background:null;return _&&_.isTexture&&(_=(b.backgroundBlurriness>0?e:t).get(_)),_}function x(b){let _=!1,T=p(b);T===null?m(a,l):T&&T.isColor&&(m(T,1),_=!0);let y=s.xr.getEnvironmentBlendMode();y==="additive"?i.buffers.color.setClear(0,0,0,1,o):y==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(s.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(b,_){let T=p(_);T&&(T.isCubeTexture||T.mapping===Oa)?(h===void 0&&(h=new xe(new ri(1,1,1),new De({name:"BackgroundCubeMaterial",uniforms:Dr(Qn.backgroundCube.uniforms),vertexShader:Qn.backgroundCube.vertexShader,fragmentShader:Qn.backgroundCube.fragmentShader,side:Pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(y,M,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),Lr.copy(_.backgroundRotation),Lr.x*=-1,Lr.y*=-1,Lr.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Lr.y*=-1,Lr.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(B_.makeRotationFromEuler(Lr)),h.material.toneMapped=Ue.getTransfer(T.colorSpace)!==qe,(f!==T||d!==T.version||u!==s.toneMapping)&&(h.material.needsUpdate=!0,f=T,d=T.version,u=s.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new xe(new Oe(2,2),new De({name:"BackgroundMaterial",uniforms:Dr(Qn.background.uniforms),vertexShader:Qn.background.vertexShader,fragmentShader:Qn.background.fragmentShader,side:Ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=Ue.getTransfer(T.colorSpace)!==qe,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(f!==T||d!==T.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,f=T,d=T.version,u=s.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function m(b,_){b.getRGB(Ah,$f(s)),i.buffers.color.setClear(Ah.r,Ah.g,Ah.b,_,o)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,_=1){a.set(b),l=_,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,m(a,l)},render:x,addToRenderList:g,dispose:v}}function V_(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=d(null),r=n,o=!1;function a(w,E,C,R,P){let D=!1,k=f(R,C,E);r!==k&&(r=k,c(r.object)),D=u(w,R,C,P),D&&p(w,R,C,P),P!==null&&t.update(P,s.ELEMENT_ARRAY_BUFFER),(D||o)&&(o=!1,_(w,E,C,R),P!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(P).buffer))}function l(){return s.createVertexArray()}function c(w){return s.bindVertexArray(w)}function h(w){return s.deleteVertexArray(w)}function f(w,E,C){let R=C.wireframe===!0,P=i[w.id];P===void 0&&(P={},i[w.id]=P);let D=P[E.id];D===void 0&&(D={},P[E.id]=D);let k=D[R];return k===void 0&&(k=d(l()),D[R]=k),k}function d(w){let E=[],C=[],R=[];for(let P=0;P<e;P++)E[P]=0,C[P]=0,R[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:C,attributeDivisors:R,object:w,attributes:{},index:null}}function u(w,E,C,R){let P=r.attributes,D=E.attributes,k=0,O=C.getAttributes();for(let z in O)if(O[z].location>=0){let F=P[z],V=D[z];if(V===void 0&&(z==="instanceMatrix"&&w.instanceMatrix&&(V=w.instanceMatrix),z==="instanceColor"&&w.instanceColor&&(V=w.instanceColor)),F===void 0||F.attribute!==V||V&&F.data!==V.data)return!0;k++}return r.attributesNum!==k||r.index!==R}function p(w,E,C,R){let P={},D=E.attributes,k=0,O=C.getAttributes();for(let z in O)if(O[z].location>=0){let F=D[z];F===void 0&&(z==="instanceMatrix"&&w.instanceMatrix&&(F=w.instanceMatrix),z==="instanceColor"&&w.instanceColor&&(F=w.instanceColor));let V={};V.attribute=F,F&&F.data&&(V.data=F.data),P[z]=V,k++}r.attributes=P,r.attributesNum=k,r.index=R}function x(){let w=r.newAttributes;for(let E=0,C=w.length;E<C;E++)w[E]=0}function g(w){m(w,0)}function m(w,E){let C=r.newAttributes,R=r.enabledAttributes,P=r.attributeDivisors;C[w]=1,R[w]===0&&(s.enableVertexAttribArray(w),R[w]=1),P[w]!==E&&(s.vertexAttribDivisor(w,E),P[w]=E)}function v(){let w=r.newAttributes,E=r.enabledAttributes;for(let C=0,R=E.length;C<R;C++)E[C]!==w[C]&&(s.disableVertexAttribArray(C),E[C]=0)}function b(w,E,C,R,P,D,k){k===!0?s.vertexAttribIPointer(w,E,C,P,D):s.vertexAttribPointer(w,E,C,R,P,D)}function _(w,E,C,R){x();let P=R.attributes,D=C.getAttributes(),k=E.defaultAttributeValues;for(let O in D){let z=D[O];if(z.location>=0){let W=P[O];if(W===void 0&&(O==="instanceMatrix"&&w.instanceMatrix&&(W=w.instanceMatrix),O==="instanceColor"&&w.instanceColor&&(W=w.instanceColor)),W!==void 0){let F=W.normalized,V=W.itemSize,it=t.get(W);if(it===void 0)continue;let Q=it.buffer,tt=it.type,j=it.bytesPerElement,B=tt===s.INT||tt===s.UNSIGNED_INT||W.gpuType===qc;if(W.isInterleavedBufferAttribute){let X=W.data,ht=X.stride,yt=W.offset;if(X.isInstancedInterleavedBuffer){for(let mt=0;mt<z.locationSize;mt++)m(z.location+mt,X.meshPerAttribute);w.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let mt=0;mt<z.locationSize;mt++)g(z.location+mt);s.bindBuffer(s.ARRAY_BUFFER,Q);for(let mt=0;mt<z.locationSize;mt++)b(z.location+mt,V/z.locationSize,tt,F,ht*j,(yt+V/z.locationSize*mt)*j,B)}else{if(W.isInstancedBufferAttribute){for(let X=0;X<z.locationSize;X++)m(z.location+X,W.meshPerAttribute);w.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let X=0;X<z.locationSize;X++)g(z.location+X);s.bindBuffer(s.ARRAY_BUFFER,Q);for(let X=0;X<z.locationSize;X++)b(z.location+X,V/z.locationSize,tt,F,V*j,V/z.locationSize*X*j,B)}}else if(k!==void 0){let F=k[O];if(F!==void 0)switch(F.length){case 2:s.vertexAttrib2fv(z.location,F);break;case 3:s.vertexAttrib3fv(z.location,F);break;case 4:s.vertexAttrib4fv(z.location,F);break;default:s.vertexAttrib1fv(z.location,F)}}}}v()}function T(){A();for(let w in i){let E=i[w];for(let C in E){let R=E[C];for(let P in R)h(R[P].object),delete R[P];delete E[C]}delete i[w]}}function y(w){if(i[w.id]===void 0)return;let E=i[w.id];for(let C in E){let R=E[C];for(let P in R)h(R[P].object),delete R[P];delete E[C]}delete i[w.id]}function M(w){for(let E in i){let C=i[E];if(C[w.id]===void 0)continue;let R=C[w.id];for(let P in R)h(R[P].object),delete R[P];delete C[w.id]}}function A(){S(),o=!0,r!==n&&(r=n,c(r.object))}function S(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:a,reset:A,resetDefaultState:S,dispose:T,releaseStatesOfGeometry:y,releaseStatesOfProgram:M,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function G_(s,t,e){let i;function n(c){i=c}function r(c,h){s.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,f){f!==0&&(s.drawArraysInstanced(i,c,h,f),e.update(h,i,f))}function a(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,f);let u=0;for(let p=0;p<f;p++)u+=h[p];e.update(u,i,1)}function l(c,h,f,d){if(f===0)return;let u=t.get("WEBGL_multi_draw");if(u===null)for(let p=0;p<c.length;p++)o(c[p],h[p],d[p]);else{u.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,f);let p=0;for(let x=0;x<f;x++)p+=h[x]*d[x];e.update(p,i,1)}}this.setMode=n,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function H_(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let M=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function o(M){return!(M!==Qi&&i.convert(M)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(M){let A=M===Fi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(M!==hi&&i.convert(M)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&M!==Bn&&!A)}function l(M){if(M==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),b=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=p>0,y=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:_,vertexTextures:T,maxSamples:y}}function W_(s){let t=this,e=null,i=0,n=!1,r=!1,o=new wn,a=new ye,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let u=f.length!==0||d||i!==0||n;return n=d,i=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,u){let p=f.clippingPlanes,x=f.clipIntersection,g=f.clipShadows,m=s.get(f);if(!n||p===null||p.length===0||r&&!g)r?h(null):c();else{let v=r?0:i,b=v*4,_=m.clippingState||null;l.value=_,_=h(p,d,b,u);for(let T=0;T!==b;++T)_[T]=e[T];m.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,d,u,p){let x=f!==null?f.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=u+x*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let b=0,_=u;b!==x;++b,_+=4)o.copy(f[b]).applyMatrix4(v,a),o.normal.toArray(g,_),g[_+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function q_(s){let t=new WeakMap;function e(o,a){return a===Gc?o.mapping=Ir:a===Hc&&(o.mapping=Pr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Gc||a===Hc)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Mr(l.height);return c.fromEquirectangularTexture(s,o),t.set(o,c),o.addEventListener("dispose",n),e(c.texture,o.mapping)}else return null}}return o}function n(o){let a=o.target;a.removeEventListener("dispose",n);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}function Y_(s){let t=[],e=[],i=[],n=s,r=s-ko+1+mm.length;for(let o=0;o<r;o++){let a=Math.pow(2,n);e.push(a);let l=1/a;o>s-ko?l=mm[o-s+ko-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,f=1+c,d=[h,h,f,h,f,f,h,h,f,f,h,f],u=6,p=6,x=3,g=2,m=1,v=new Float32Array(x*p*u),b=new Float32Array(g*p*u),_=new Float32Array(m*p*u);for(let y=0;y<u;y++){let M=y%3*2/3-1,A=y>2?0:-1,S=[M,A,0,M+2/3,A,0,M+2/3,A+1,0,M,A,0,M+2/3,A+1,0,M,A+1,0];v.set(S,x*p*y),b.set(d,g*p*y);let w=[y,y,y,y,y,y];_.set(w,m*p*y)}let T=new Xe;T.setAttribute("position",new Be(v,x)),T.setAttribute("uv",new Be(b,g)),T.setAttribute("faceIndex",new Be(_,m)),t.push(T),n>ko&&n--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function vm(s,t,e){let i=new mi(s,t,e);return i.texture.mapping=Oa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Eh(s,t,e,i,n){s.viewport.set(t,e,i,n),s.scissor.set(t,e,i,n)}function Z_(s,t,e){let i=new Float32Array(Nr),n=new G(0,1,0);return new De({name:"SphericalGaussianBlur",defines:{n:Nr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:gd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ts,depthTest:!1,depthWrite:!1})}function ym(){return new De({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:gd(),fragmentShader:`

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
		`,blending:Ts,depthTest:!1,depthWrite:!1})}function bm(){return new De({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:gd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ts,depthTest:!1,depthWrite:!1})}function gd(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function j_(s){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Gc||l===Hc,h=l===Ir||l===Pr;if(c||h){let f=t.get(a),d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Rh(s)),f=c?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let u=a.image;return c&&u&&u.height>0||h&&u&&n(u)?(e===null&&(e=new Rh(s)),f=c?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function n(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function $_(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n;switch(i){case"WEBGL_depth_texture":n=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=s.getExtension(i)}return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&vo("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function K_(s,t,e,i){let n={},r=new WeakMap;function o(f){let d=f.target;d.index!==null&&t.remove(d.index);for(let p in d.attributes)t.remove(d.attributes[p]);d.removeEventListener("dispose",o),delete n[d.id];let u=r.get(d);u&&(t.remove(u),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(f,d){return n[d.id]===!0||(d.addEventListener("dispose",o),n[d.id]=!0,e.memory.geometries++),d}function l(f){let d=f.attributes;for(let u in d)t.update(d[u],s.ARRAY_BUFFER)}function c(f){let d=[],u=f.index,p=f.attributes.position,x=0;if(u!==null){let v=u.array;x=u.version;for(let b=0,_=v.length;b<_;b+=3){let T=v[b+0],y=v[b+1],M=v[b+2];d.push(T,y,y,M,M,T)}}else if(p!==void 0){let v=p.array;x=p.version;for(let b=0,_=v.length/3-1;b<_;b+=3){let T=b+0,y=b+1,M=b+2;d.push(T,y,y,M,M,T)}}else return;let g=new(jf(d)?ya:wr)(d,1);g.version=x;let m=r.get(f);m&&t.remove(m),r.set(f,g)}function h(f){let d=r.get(f);if(d){let u=f.index;u!==null&&d.version<u.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function J_(s,t,e){let i;function n(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,u){s.drawElements(i,u,r,d*o),e.update(u,i,1)}function c(d,u,p){p!==0&&(s.drawElementsInstanced(i,u,r,d*o,p),e.update(u,i,p))}function h(d,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,p);let g=0;for(let m=0;m<p;m++)g+=u[m];e.update(g,i,1)}function f(d,u,p,x){if(p===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<d.length;m++)c(d[m]/o,u[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(i,u,0,r,d,0,x,0,p);let m=0;for(let v=0;v<p;v++)m+=u[v]*x[v];e.update(m,i,1)}}this.setMode=n,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function Q_(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function tw(s,t,e){let i=new WeakMap,n=new Ie;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==f){let S=function(){M.dispose(),i.delete(a),a.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let u=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],b=0;u===!0&&(b=1),p===!0&&(b=2),x===!0&&(b=3);let _=a.attributes.position.count*b,T=1;_>t.maxTextureSize&&(T=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let y=new Float32Array(_*T*4*f),M=new ga(y,_,T,f);M.type=Bn,M.needsUpdate=!0;let A=b*4;for(let w=0;w<f;w++){let E=g[w],C=m[w],R=v[w],P=_*T*4*w;for(let D=0;D<E.count;D++){let k=D*A;u===!0&&(n.fromBufferAttribute(E,D),y[P+k+0]=n.x,y[P+k+1]=n.y,y[P+k+2]=n.z,y[P+k+3]=0),p===!0&&(n.fromBufferAttribute(C,D),y[P+k+4]=n.x,y[P+k+5]=n.y,y[P+k+6]=n.z,y[P+k+7]=0),x===!0&&(n.fromBufferAttribute(R,D),y[P+k+8]=n.x,y[P+k+9]=n.y,y[P+k+10]=n.z,y[P+k+11]=R.itemSize===4?n.w:1)}}d={count:f,texture:M,size:new Ot(_,T)},i.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let u=0;for(let x=0;x<c.length;x++)u+=c[x];let p=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function ew(s,t,e,i){let n=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,f=t.get(l,h);if(n.get(f)!==c&&(t.update(f),n.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),n.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),n.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;n.get(d)!==c&&(d.update(),n.set(d,c))}return f}function o(){n=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}function No(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=wm[n];if(r===void 0&&(r=new Float32Array(n),wm[n]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function vi(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function yi(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function Ph(s,t){let e=Sm[t];e===void 0&&(e=new Int32Array(t),Sm[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function iw(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function nw(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vi(e,t))return;s.uniform2fv(this.addr,t),yi(e,t)}}function sw(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(vi(e,t))return;s.uniform3fv(this.addr,t),yi(e,t)}}function rw(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vi(e,t))return;s.uniform4fv(this.addr,t),yi(e,t)}}function ow(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(vi(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),yi(e,t)}else{if(vi(e,i))return;Am.set(i),s.uniformMatrix2fv(this.addr,!1,Am),yi(e,i)}}function aw(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(vi(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),yi(e,t)}else{if(vi(e,i))return;Tm.set(i),s.uniformMatrix3fv(this.addr,!1,Tm),yi(e,i)}}function lw(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(vi(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),yi(e,t)}else{if(vi(e,i))return;Mm.set(i),s.uniformMatrix4fv(this.addr,!1,Mm),yi(e,i)}}function cw(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function hw(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vi(e,t))return;s.uniform2iv(this.addr,t),yi(e,t)}}function uw(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(vi(e,t))return;s.uniform3iv(this.addr,t),yi(e,t)}}function fw(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vi(e,t))return;s.uniform4iv(this.addr,t),yi(e,t)}}function dw(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function pw(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vi(e,t))return;s.uniform2uiv(this.addr,t),yi(e,t)}}function mw(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(vi(e,t))return;s.uniform3uiv(this.addr,t),yi(e,t)}}function gw(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vi(e,t))return;s.uniform4uiv(this.addr,t),yi(e,t)}}function xw(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?(_m.compareFunction=Ya,r=_m):r=Bm,e.setTexture2D(t||r,n)}function vw(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Vm,n)}function yw(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||Gm,n)}function bw(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Om,n)}function _w(s){switch(s){case 5126:return iw;case 35664:return nw;case 35665:return sw;case 35666:return rw;case 35674:return ow;case 35675:return aw;case 35676:return lw;case 5124:case 35670:return cw;case 35667:case 35671:return hw;case 35668:case 35672:return uw;case 35669:case 35673:return fw;case 5125:return dw;case 36294:return pw;case 36295:return mw;case 36296:return gw;case 35678:case 36198:case 36298:case 36306:case 35682:return xw;case 35679:case 36299:case 36307:return vw;case 35680:case 36300:case 36308:case 36293:return yw;case 36289:case 36303:case 36311:case 36292:return bw}}function ww(s,t){s.uniform1fv(this.addr,t)}function Sw(s,t){let e=No(t,this.size,2);s.uniform2fv(this.addr,e)}function Mw(s,t){let e=No(t,this.size,3);s.uniform3fv(this.addr,e)}function Tw(s,t){let e=No(t,this.size,4);s.uniform4fv(this.addr,e)}function Aw(s,t){let e=No(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Ew(s,t){let e=No(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Cw(s,t){let e=No(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Rw(s,t){s.uniform1iv(this.addr,t)}function Iw(s,t){s.uniform2iv(this.addr,t)}function Pw(s,t){s.uniform3iv(this.addr,t)}function Dw(s,t){s.uniform4iv(this.addr,t)}function Lw(s,t){s.uniform1uiv(this.addr,t)}function kw(s,t){s.uniform2uiv(this.addr,t)}function Uw(s,t){s.uniform3uiv(this.addr,t)}function Nw(s,t){s.uniform4uiv(this.addr,t)}function zw(s,t,e){let i=this.cache,n=t.length,r=Ph(e,n);vi(i,r)||(s.uniform1iv(this.addr,r),yi(i,r));for(let o=0;o!==n;++o)e.setTexture2D(t[o]||Bm,r[o])}function Fw(s,t,e){let i=this.cache,n=t.length,r=Ph(e,n);vi(i,r)||(s.uniform1iv(this.addr,r),yi(i,r));for(let o=0;o!==n;++o)e.setTexture3D(t[o]||Vm,r[o])}function Bw(s,t,e){let i=this.cache,n=t.length,r=Ph(e,n);vi(i,r)||(s.uniform1iv(this.addr,r),yi(i,r));for(let o=0;o!==n;++o)e.setTextureCube(t[o]||Gm,r[o])}function Ow(s,t,e){let i=this.cache,n=t.length,r=Ph(e,n);vi(i,r)||(s.uniform1iv(this.addr,r),yi(i,r));for(let o=0;o!==n;++o)e.setTexture2DArray(t[o]||Om,r[o])}function Vw(s){switch(s){case 5126:return ww;case 35664:return Sw;case 35665:return Mw;case 35666:return Tw;case 35674:return Aw;case 35675:return Ew;case 35676:return Cw;case 5124:case 35670:return Rw;case 35667:case 35671:return Iw;case 35668:case 35672:return Pw;case 35669:case 35673:return Dw;case 5125:return Lw;case 36294:return kw;case 36295:return Uw;case 36296:return Nw;case 35678:case 36198:case 36298:case 36306:case 35682:return zw;case 35679:case 36299:case 36307:return Fw;case 35680:case 36300:case 36308:case 36293:return Bw;case 36289:case 36303:case 36311:case 36292:return Ow}}function Em(s,t){s.seq.push(t),s.map[t.id]=t}function Gw(s,t,e){let i=s.name,n=i.length;for(ad.lastIndex=0;;){let r=ad.exec(i),o=ad.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===n){Em(e,c===void 0?new ld(a,s,t):new cd(a,s,t));break}else{let f=e.map[a];f===void 0&&(f=new hd(a),Em(e,f)),e=f}}}function Cm(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}function qw(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=n;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}function Xw(s){Ue._getMatrix(Rm,Ue.workingColorSpace,s);let t=`mat3( ${Rm.elements.map(e=>e.toFixed(4))} )`;switch(Ue.getTransfer(s)){case pa:return[t,"LinearTransferOETF"];case qe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Im(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+qw(s.getShaderSource(t),a)}else return r}function Yw(s,t){let e=Xw(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Zw(s,t){let e;switch(t){case Vp:e="Linear";break;case Gp:e="Reinhard";break;case Hp:e="Cineon";break;case Wp:e="ACESFilmic";break;case Xp:e="AgX";break;case Yp:e="Neutral";break;case qp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function jw(){Ue.getLuminanceCoefficients(Ch);let s=Ch.x.toFixed(4),t=Ch.y.toFixed(4),e=Ch.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $w(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Za).join(`
`)}function Kw(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Jw(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function Za(s){return s!==""}function Pm(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Dm(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function ud(s){return s.replace(Qw,eS)}function eS(s,t){let e=Se[t];if(e===void 0){let i=tS.get(t);if(i!==void 0)e=Se[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return ud(e)}function Lm(s){return s.replace(iS,nS)}function nS(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function km(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function sS(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Ff?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Lc?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===$n&&(t="SHADOWMAP_TYPE_VSM"),t}function rS(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Ir:case Pr:t="ENVMAP_TYPE_CUBE";break;case Oa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function oS(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Pr:t="ENVMAP_MODE_REFRACTION";break}return t}function aS(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Vc:t="ENVMAP_BLENDING_MULTIPLY";break;case Bp:t="ENVMAP_BLENDING_MIX";break;case Op:t="ENVMAP_BLENDING_ADD";break}return t}function lS(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function cS(s,t,e,i){let n=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=sS(e),c=rS(e),h=oS(e),f=aS(e),d=lS(e),u=$w(e),p=Kw(r),x=n.createProgram(),g,m,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Za).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Za).join(`
`),m.length>0&&(m+=`
`)):(g=[km(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Za).join(`
`),m=[km(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==As?"#define TONE_MAPPING":"",e.toneMapping!==As?Se.tonemapping_pars_fragment:"",e.toneMapping!==As?Zw("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Se.colorspace_pars_fragment,Yw("linearToOutputTexel",e.outputColorSpace),jw(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Za).join(`
`)),o=ud(o),o=Pm(o,e),o=Dm(o,e),a=ud(a),a=Pm(a,e),a=Dm(a,e),o=Lm(o),a=Lm(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===Zf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Zf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=v+g+o,_=v+m+a,T=Cm(n,n.VERTEX_SHADER,b),y=Cm(n,n.FRAGMENT_SHADER,_);n.attachShader(x,T),n.attachShader(x,y),e.index0AttributeName!==void 0?n.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&n.bindAttribLocation(x,0,"position"),n.linkProgram(x);function M(E){if(s.debug.checkShaderErrors){let C=n.getProgramInfoLog(x)||"",R=n.getShaderInfoLog(T)||"",P=n.getShaderInfoLog(y)||"",D=C.trim(),k=R.trim(),O=P.trim(),z=!0,W=!0;if(n.getProgramParameter(x,n.LINK_STATUS)===!1)if(z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,x,T,y);else{let F=Im(n,T,"vertex"),V=Im(n,y,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(x,n.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+D+`
`+F+`
`+V)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(k===""||O==="")&&(W=!1);W&&(E.diagnostics={runnable:z,programLog:D,vertexShader:{log:k,prefix:g},fragmentShader:{log:O,prefix:m}})}n.deleteShader(T),n.deleteShader(y),A=new Uo(n,x),S=Jw(n,x)}let A;this.getUniforms=function(){return A===void 0&&M(this),A};let S;this.getAttributes=function(){return S===void 0&&M(this),S};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=n.getProgramParameter(x,Hw)),w},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ww++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=y,this}function uS(s,t,e,i,n,r,o){let a=new xa,l=new fd,c=new Set,h=[],f=n.logarithmicDepthBuffer,d=n.vertexTextures,u=n.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return c.add(S),S===0?"uv":`uv${S}`}function g(S,w,E,C,R){let P=C.fog,D=R.geometry,k=S.isMeshStandardMaterial?C.environment:null,O=(S.isMeshStandardMaterial?e:t).get(S.envMap||k),z=O&&O.mapping===Oa?O.image.height:null,W=p[S.type];S.precision!==null&&(u=n.getMaxPrecision(S.precision),u!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",u,"instead."));let F=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,V=F!==void 0?F.length:0,it=0;D.morphAttributes.position!==void 0&&(it=1),D.morphAttributes.normal!==void 0&&(it=2),D.morphAttributes.color!==void 0&&(it=3);let Q,tt,j,B;if(W){let He=Qn[W];Q=He.vertexShader,tt=He.fragmentShader}else Q=S.vertexShader,tt=S.fragmentShader,l.update(S),j=l.getVertexShaderID(S),B=l.getFragmentShaderID(S);let X=s.getRenderTarget(),ht=s.state.buffers.depth.getReversed(),yt=R.isInstancedMesh===!0,mt=R.isBatchedMesh===!0,gt=!!S.map,Vt=!!S.matcap,U=!!O,Tt=!!S.aoMap,vt=!!S.lightMap,xt=!!S.bumpMap,ct=!!S.normalMap,ne=!!S.displacementMap,It=!!S.emissiveMap,Wt=!!S.metalnessMap,qt=!!S.roughnessMap,Dt=S.anisotropy>0,N=S.clearcoat>0,I=S.dispersion>0,K=S.iridescence>0,dt=S.sheen>0,_t=S.transmission>0,ut=Dt&&!!S.anisotropyMap,Xt=N&&!!S.clearcoatMap,At=N&&!!S.clearcoatNormalMap,Qt=N&&!!S.clearcoatRoughnessMap,ee=K&&!!S.iridescenceMap,Mt=K&&!!S.iridescenceThicknessMap,zt=dt&&!!S.sheenColorMap,de=dt&&!!S.sheenRoughnessMap,ie=!!S.specularMap,Ft=!!S.specularColorMap,_e=!!S.specularIntensityMap,Y=_t&&!!S.transmissionMap,Pt=_t&&!!S.thicknessMap,kt=!!S.gradientMap,jt=!!S.alphaMap,Et=S.alphaTest>0,bt=!!S.alphaHash,te=!!S.extensions,be=As;S.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(be=s.toneMapping);let Je={shaderID:W,shaderType:S.type,shaderName:S.name,vertexShader:Q,fragmentShader:tt,defines:S.defines,customVertexShaderID:j,customFragmentShaderID:B,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:u,batching:mt,batchingColor:mt&&R._colorsTexture!==null,instancing:yt,instancingColor:yt&&R.instanceColor!==null,instancingMorph:yt&&R.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:X===null?s.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:_r,alphaToCoverage:!!S.alphaToCoverage,map:gt,matcap:Vt,envMap:U,envMapMode:U&&O.mapping,envMapCubeUVHeight:z,aoMap:Tt,lightMap:vt,bumpMap:xt,normalMap:ct,displacementMap:d&&ne,emissiveMap:It,normalMapObjectSpace:ct&&S.normalMapType===Kp,normalMapTangentSpace:ct&&S.normalMapType===Th,metalnessMap:Wt,roughnessMap:qt,anisotropy:Dt,anisotropyMap:ut,clearcoat:N,clearcoatMap:Xt,clearcoatNormalMap:At,clearcoatRoughnessMap:Qt,dispersion:I,iridescence:K,iridescenceMap:ee,iridescenceThicknessMap:Mt,sheen:dt,sheenColorMap:zt,sheenRoughnessMap:de,specularMap:ie,specularColorMap:Ft,specularIntensityMap:_e,transmission:_t,transmissionMap:Y,thicknessMap:Pt,gradientMap:kt,opaque:S.transparent===!1&&S.blending===yr&&S.alphaToCoverage===!1,alphaMap:jt,alphaTest:Et,alphaHash:bt,combine:S.combine,mapUv:gt&&x(S.map.channel),aoMapUv:Tt&&x(S.aoMap.channel),lightMapUv:vt&&x(S.lightMap.channel),bumpMapUv:xt&&x(S.bumpMap.channel),normalMapUv:ct&&x(S.normalMap.channel),displacementMapUv:ne&&x(S.displacementMap.channel),emissiveMapUv:It&&x(S.emissiveMap.channel),metalnessMapUv:Wt&&x(S.metalnessMap.channel),roughnessMapUv:qt&&x(S.roughnessMap.channel),anisotropyMapUv:ut&&x(S.anisotropyMap.channel),clearcoatMapUv:Xt&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:At&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Qt&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:ee&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:Mt&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:zt&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:de&&x(S.sheenRoughnessMap.channel),specularMapUv:ie&&x(S.specularMap.channel),specularColorMapUv:Ft&&x(S.specularColorMap.channel),specularIntensityMapUv:_e&&x(S.specularIntensityMap.channel),transmissionMapUv:Y&&x(S.transmissionMap.channel),thicknessMapUv:Pt&&x(S.thicknessMap.channel),alphaMapUv:jt&&x(S.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(ct||Dt),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!D.attributes.uv&&(gt||jt),fog:!!P,useFog:S.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ht,skinning:R.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:it,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:s.shadowMap.enabled&&E.length>0,shadowMapType:s.shadowMap.type,toneMapping:be,decodeVideoTexture:gt&&S.map.isVideoTexture===!0&&Ue.getTransfer(S.map.colorSpace)===qe,decodeVideoTextureEmissive:It&&S.emissiveMap.isVideoTexture===!0&&Ue.getTransfer(S.emissiveMap.colorSpace)===qe,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Lt,flipSided:S.side===Pi,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:te&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(te&&S.extensions.multiDraw===!0||mt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Je.vertexUv1s=c.has(1),Je.vertexUv2s=c.has(2),Je.vertexUv3s=c.has(3),c.clear(),Je}function m(S){let w=[];if(S.shaderID?w.push(S.shaderID):(w.push(S.customVertexShaderID),w.push(S.customFragmentShaderID)),S.defines!==void 0)for(let E in S.defines)w.push(E),w.push(S.defines[E]);return S.isRawShaderMaterial===!1&&(v(w,S),b(w,S),w.push(s.outputColorSpace)),w.push(S.customProgramCacheKey),w.join()}function v(S,w){S.push(w.precision),S.push(w.outputColorSpace),S.push(w.envMapMode),S.push(w.envMapCubeUVHeight),S.push(w.mapUv),S.push(w.alphaMapUv),S.push(w.lightMapUv),S.push(w.aoMapUv),S.push(w.bumpMapUv),S.push(w.normalMapUv),S.push(w.displacementMapUv),S.push(w.emissiveMapUv),S.push(w.metalnessMapUv),S.push(w.roughnessMapUv),S.push(w.anisotropyMapUv),S.push(w.clearcoatMapUv),S.push(w.clearcoatNormalMapUv),S.push(w.clearcoatRoughnessMapUv),S.push(w.iridescenceMapUv),S.push(w.iridescenceThicknessMapUv),S.push(w.sheenColorMapUv),S.push(w.sheenRoughnessMapUv),S.push(w.specularMapUv),S.push(w.specularColorMapUv),S.push(w.specularIntensityMapUv),S.push(w.transmissionMapUv),S.push(w.thicknessMapUv),S.push(w.combine),S.push(w.fogExp2),S.push(w.sizeAttenuation),S.push(w.morphTargetsCount),S.push(w.morphAttributeCount),S.push(w.numDirLights),S.push(w.numPointLights),S.push(w.numSpotLights),S.push(w.numSpotLightMaps),S.push(w.numHemiLights),S.push(w.numRectAreaLights),S.push(w.numDirLightShadows),S.push(w.numPointLightShadows),S.push(w.numSpotLightShadows),S.push(w.numSpotLightShadowsWithMaps),S.push(w.numLightProbes),S.push(w.shadowMapType),S.push(w.toneMapping),S.push(w.numClippingPlanes),S.push(w.numClipIntersection),S.push(w.depthPacking)}function b(S,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),w.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),S.push(a.mask)}function _(S){let w=p[S.type],E;if(w){let C=Qn[w];E=lm.clone(C.uniforms)}else E=S.uniforms;return E}function T(S,w){let E;for(let C=0,R=h.length;C<R;C++){let P=h[C];if(P.cacheKey===w){E=P,++E.usedTimes;break}}return E===void 0&&(E=new cS(s,w,S,r),h.push(E)),E}function y(S){if(--S.usedTimes===0){let w=h.indexOf(S);h[w]=h[h.length-1],h.pop(),S.destroy()}}function M(S){l.remove(S)}function A(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:_,acquireProgram:T,releaseProgram:y,releaseShaderCache:M,programs:h,dispose:A}}function fS(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function i(o){s.delete(o)}function n(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function dS(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Um(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Nm(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function o(f,d,u,p,x,g){let m=s[t];return m===void 0?(m={id:f.id,object:f,geometry:d,material:u,groupOrder:p,renderOrder:f.renderOrder,z:x,group:g},s[t]=m):(m.id=f.id,m.object=f,m.geometry=d,m.material=u,m.groupOrder=p,m.renderOrder=f.renderOrder,m.z=x,m.group=g),t++,m}function a(f,d,u,p,x,g){let m=o(f,d,u,p,x,g);u.transmission>0?i.push(m):u.transparent===!0?n.push(m):e.push(m)}function l(f,d,u,p,x,g){let m=o(f,d,u,p,x,g);u.transmission>0?i.unshift(m):u.transparent===!0?n.unshift(m):e.unshift(m)}function c(f,d){e.length>1&&e.sort(f||dS),i.length>1&&i.sort(d||Um),n.length>1&&n.sort(d||Um)}function h(){for(let f=t,d=s.length;f<d;f++){let u=s[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:a,unshift:l,finish:h,sort:c}}function pS(){let s=new WeakMap;function t(i,n){let r=s.get(i),o;return r===void 0?(o=new Nm,s.set(i,[o])):n>=r.length?(o=new Nm,r.push(o)):o=r[n],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function mS(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new G,color:new ge};break;case"SpotLight":e={position:new G,direction:new G,color:new ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new ge,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new ge,groundColor:new ge};break;case"RectAreaLight":e={color:new ge,position:new G,halfWidth:new G,halfHeight:new G};break}return s[t.id]=e,e}}}function gS(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}function vS(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function yS(s){let t=new mS,e=gS(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new G);let n=new G,r=new ue,o=new ue;function a(c){let h=0,f=0,d=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let u=0,p=0,x=0,g=0,m=0,v=0,b=0,_=0,T=0,y=0,M=0;c.sort(vS);for(let S=0,w=c.length;S<w;S++){let E=c[S],C=E.color,R=E.intensity,P=E.distance,D=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)h+=C.r*R,f+=C.g*R,d+=C.b*R;else if(E.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(E.sh.coefficients[k],R);M++}else if(E.isDirectionalLight){let k=t.get(E);if(k.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let O=E.shadow,z=e.get(E);z.shadowIntensity=O.intensity,z.shadowBias=O.bias,z.shadowNormalBias=O.normalBias,z.shadowRadius=O.radius,z.shadowMapSize=O.mapSize,i.directionalShadow[u]=z,i.directionalShadowMap[u]=D,i.directionalShadowMatrix[u]=E.shadow.matrix,v++}i.directional[u]=k,u++}else if(E.isSpotLight){let k=t.get(E);k.position.setFromMatrixPosition(E.matrixWorld),k.color.copy(C).multiplyScalar(R),k.distance=P,k.coneCos=Math.cos(E.angle),k.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),k.decay=E.decay,i.spot[x]=k;let O=E.shadow;if(E.map&&(i.spotLightMap[T]=E.map,T++,O.updateMatrices(E),E.castShadow&&y++),i.spotLightMatrix[x]=O.matrix,E.castShadow){let z=e.get(E);z.shadowIntensity=O.intensity,z.shadowBias=O.bias,z.shadowNormalBias=O.normalBias,z.shadowRadius=O.radius,z.shadowMapSize=O.mapSize,i.spotShadow[x]=z,i.spotShadowMap[x]=D,_++}x++}else if(E.isRectAreaLight){let k=t.get(E);k.color.copy(C).multiplyScalar(R),k.halfWidth.set(E.width*.5,0,0),k.halfHeight.set(0,E.height*.5,0),i.rectArea[g]=k,g++}else if(E.isPointLight){let k=t.get(E);if(k.color.copy(E.color).multiplyScalar(E.intensity),k.distance=E.distance,k.decay=E.decay,E.castShadow){let O=E.shadow,z=e.get(E);z.shadowIntensity=O.intensity,z.shadowBias=O.bias,z.shadowNormalBias=O.normalBias,z.shadowRadius=O.radius,z.shadowMapSize=O.mapSize,z.shadowCameraNear=O.camera.near,z.shadowCameraFar=O.camera.far,i.pointShadow[p]=z,i.pointShadowMap[p]=D,i.pointShadowMatrix[p]=E.shadow.matrix,b++}i.point[p]=k,p++}else if(E.isHemisphereLight){let k=t.get(E);k.skyColor.copy(E.color).multiplyScalar(R),k.groundColor.copy(E.groundColor).multiplyScalar(R),i.hemi[m]=k,m++}}g>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Nt.LTC_FLOAT_1,i.rectAreaLTC2=Nt.LTC_FLOAT_2):(i.rectAreaLTC1=Nt.LTC_HALF_1,i.rectAreaLTC2=Nt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=d;let A=i.hash;(A.directionalLength!==u||A.pointLength!==p||A.spotLength!==x||A.rectAreaLength!==g||A.hemiLength!==m||A.numDirectionalShadows!==v||A.numPointShadows!==b||A.numSpotShadows!==_||A.numSpotMaps!==T||A.numLightProbes!==M)&&(i.directional.length=u,i.spot.length=x,i.rectArea.length=g,i.point.length=p,i.hemi.length=m,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=_+T-y,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=y,i.numLightProbes=M,A.directionalLength=u,A.pointLength=p,A.spotLength=x,A.rectAreaLength=g,A.hemiLength=m,A.numDirectionalShadows=v,A.numPointShadows=b,A.numSpotShadows=_,A.numSpotMaps=T,A.numLightProbes=M,i.version=xS++)}function l(c,h){let f=0,d=0,u=0,p=0,x=0,g=h.matrixWorldInverse;for(let m=0,v=c.length;m<v;m++){let b=c[m];if(b.isDirectionalLight){let _=i.directional[f];_.direction.setFromMatrixPosition(b.matrixWorld),n.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(n),_.direction.transformDirection(g),f++}else if(b.isSpotLight){let _=i.spot[u];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(b.matrixWorld),n.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(n),_.direction.transformDirection(g),u++}else if(b.isRectAreaLight){let _=i.rectArea[p];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(g),o.identity(),r.copy(b.matrixWorld),r.premultiply(g),o.extractRotation(r),_.halfWidth.set(b.width*.5,0,0),_.halfHeight.set(0,b.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),p++}else if(b.isPointLight){let _=i.point[d];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(g),d++}else if(b.isHemisphereLight){let _=i.hemi[x];_.direction.setFromMatrixPosition(b.matrixWorld),_.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:i}}function zm(s){let t=new yS(s),e=[],i=[];function n(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:n,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function bS(s){let t=new WeakMap;function e(n,r=0){let o=t.get(n),a;return o===void 0?(a=new zm(s),t.set(n,[a])):r>=o.length?(a=new zm(s),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}function SS(s,t,e){let i=new Xs,n=new Ot,r=new Ot,o=new Ie,a=new Co({depthPacking:$p}),l=new wc,c={},h=e.maxTextureSize,f={[Ui]:Pi,[Pi]:Ui,[Lt]:Lt},d=new De({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ot},radius:{value:4}},vertexShader:_S,fragmentShader:wS}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let p=new Xe;p.setAttribute("position",new Be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new xe(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ff;let m=this.type;this.render=function(y,M,A){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||y.length===0)return;let S=s.getRenderTarget(),w=s.getActiveCubeFace(),E=s.getActiveMipmapLevel(),C=s.state;C.setBlending(Ts),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let R=m!==$n&&this.type===$n,P=m===$n&&this.type!==$n;for(let D=0,k=y.length;D<k;D++){let O=y[D],z=O.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",O,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;n.copy(z.mapSize);let W=z.getFrameExtents();if(n.multiply(W),r.copy(z.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/W.x),n.x=r.x*W.x,z.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/W.y),n.y=r.y*W.y,z.mapSize.y=r.y)),z.map===null||R===!0||P===!0){let V=this.type!==$n?{minFilter:Ri,magFilter:Ri}:{};z.map!==null&&z.map.dispose(),z.map=new mi(n.x,n.y,V),z.map.texture.name=O.name+".shadowMap",z.camera.updateProjectionMatrix()}s.setRenderTarget(z.map),s.clear();let F=z.getViewportCount();for(let V=0;V<F;V++){let it=z.getViewport(V);o.set(r.x*it.x,r.y*it.y,r.x*it.z,r.y*it.w),C.viewport(o),z.updateMatrices(O,V),i=z.getFrustum(),_(M,A,z.camera,O,this.type)}z.isPointLightShadow!==!0&&this.type===$n&&v(z,A),z.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(S,w,E)};function v(y,M){let A=t.update(x);d.defines.VSM_SAMPLES!==y.blurSamples&&(d.defines.VSM_SAMPLES=y.blurSamples,u.defines.VSM_SAMPLES=y.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),y.mapPass===null&&(y.mapPass=new mi(n.x,n.y)),d.uniforms.shadow_pass.value=y.map.texture,d.uniforms.resolution.value=y.mapSize,d.uniforms.radius.value=y.radius,s.setRenderTarget(y.mapPass),s.clear(),s.renderBufferDirect(M,null,A,d,x,null),u.uniforms.shadow_pass.value=y.mapPass.texture,u.uniforms.resolution.value=y.mapSize,u.uniforms.radius.value=y.radius,s.setRenderTarget(y.map),s.clear(),s.renderBufferDirect(M,null,A,u,x,null)}function b(y,M,A,S){let w=null,E=A.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(E!==void 0)w=E;else if(w=A.isPointLight===!0?l:a,s.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){let C=w.uuid,R=M.uuid,P=c[C];P===void 0&&(P={},c[C]=P);let D=P[R];D===void 0&&(D=w.clone(),P[R]=D,M.addEventListener("dispose",T)),w=D}if(w.visible=M.visible,w.wireframe=M.wireframe,S===$n?w.side=M.shadowSide!==null?M.shadowSide:M.side:w.side=M.shadowSide!==null?M.shadowSide:f[M.side],w.alphaMap=M.alphaMap,w.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,w.map=M.map,w.clipShadows=M.clipShadows,w.clippingPlanes=M.clippingPlanes,w.clipIntersection=M.clipIntersection,w.displacementMap=M.displacementMap,w.displacementScale=M.displacementScale,w.displacementBias=M.displacementBias,w.wireframeLinewidth=M.wireframeLinewidth,w.linewidth=M.linewidth,A.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let C=s.properties.get(w);C.light=A}return w}function _(y,M,A,S,w){if(y.visible===!1)return;if(y.layers.test(M.layers)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&w===$n)&&(!y.frustumCulled||i.intersectsObject(y))){y.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,y.matrixWorld);let R=t.update(y),P=y.material;if(Array.isArray(P)){let D=R.groups;for(let k=0,O=D.length;k<O;k++){let z=D[k],W=P[z.materialIndex];if(W&&W.visible){let F=b(y,W,S,w);y.onBeforeShadow(s,y,M,A,R,F,z),s.renderBufferDirect(A,null,R,F,y,z),y.onAfterShadow(s,y,M,A,R,F,z)}}}else if(P.visible){let D=b(y,P,S,w);y.onBeforeShadow(s,y,M,A,R,D,null),s.renderBufferDirect(A,null,R,D,y,null),y.onAfterShadow(s,y,M,A,R,D,null)}}let C=y.children;for(let R=0,P=C.length;R<P;R++)_(C[R],M,A,S,w)}function T(y){y.target.removeEventListener("dispose",T);for(let A in c){let S=c[A],w=y.target.uuid;w in S&&(S[w].dispose(),delete S[w])}}}function TS(s,t){function e(){let Y=!1,Pt=new Ie,kt=null,jt=new Ie(0,0,0,0);return{setMask:function(Et){kt!==Et&&!Y&&(s.colorMask(Et,Et,Et,Et),kt=Et)},setLocked:function(Et){Y=Et},setClear:function(Et,bt,te,be,Je){Je===!0&&(Et*=be,bt*=be,te*=be),Pt.set(Et,bt,te,be),jt.equals(Pt)===!1&&(s.clearColor(Et,bt,te,be),jt.copy(Pt))},reset:function(){Y=!1,kt=null,jt.set(-1,0,0,0)}}}function i(){let Y=!1,Pt=!1,kt=null,jt=null,Et=null;return{setReversed:function(bt){if(Pt!==bt){let te=t.get("EXT_clip_control");bt?te.clipControlEXT(te.LOWER_LEFT_EXT,te.ZERO_TO_ONE_EXT):te.clipControlEXT(te.LOWER_LEFT_EXT,te.NEGATIVE_ONE_TO_ONE_EXT),Pt=bt;let be=Et;Et=null,this.setClear(be)}},getReversed:function(){return Pt},setTest:function(bt){bt?X(s.DEPTH_TEST):ht(s.DEPTH_TEST)},setMask:function(bt){kt!==bt&&!Y&&(s.depthMask(bt),kt=bt)},setFunc:function(bt){if(Pt&&(bt=MS[bt]),jt!==bt){switch(bt){case kc:s.depthFunc(s.NEVER);break;case Uc:s.depthFunc(s.ALWAYS);break;case Nc:s.depthFunc(s.LESS);break;case br:s.depthFunc(s.LEQUAL);break;case zc:s.depthFunc(s.EQUAL);break;case Fc:s.depthFunc(s.GEQUAL);break;case Bc:s.depthFunc(s.GREATER);break;case Oc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}jt=bt}},setLocked:function(bt){Y=bt},setClear:function(bt){Et!==bt&&(Pt&&(bt=1-bt),s.clearDepth(bt),Et=bt)},reset:function(){Y=!1,kt=null,jt=null,Et=null,Pt=!1}}}function n(){let Y=!1,Pt=null,kt=null,jt=null,Et=null,bt=null,te=null,be=null,Je=null;return{setTest:function(He){Y||(He?X(s.STENCIL_TEST):ht(s.STENCIL_TEST))},setMask:function(He){Pt!==He&&!Y&&(s.stencilMask(He),Pt=He)},setFunc:function(He,cs,qn){(kt!==He||jt!==cs||Et!==qn)&&(s.stencilFunc(He,cs,qn),kt=He,jt=cs,Et=qn)},setOp:function(He,cs,qn){(bt!==He||te!==cs||be!==qn)&&(s.stencilOp(He,cs,qn),bt=He,te=cs,be=qn)},setLocked:function(He){Y=He},setClear:function(He){Je!==He&&(s.clearStencil(He),Je=He)},reset:function(){Y=!1,Pt=null,kt=null,jt=null,Et=null,bt=null,te=null,be=null,Je=null}}}let r=new e,o=new i,a=new n,l=new WeakMap,c=new WeakMap,h={},f={},d=new WeakMap,u=[],p=null,x=!1,g=null,m=null,v=null,b=null,_=null,T=null,y=null,M=new ge(0,0,0),A=0,S=!1,w=null,E=null,C=null,R=null,P=null,D=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,O=0,z=s.getParameter(s.VERSION);z.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(z)[1]),k=O>=1):z.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),k=O>=2);let W=null,F={},V=s.getParameter(s.SCISSOR_BOX),it=s.getParameter(s.VIEWPORT),Q=new Ie().fromArray(V),tt=new Ie().fromArray(it);function j(Y,Pt,kt,jt){let Et=new Uint8Array(4),bt=s.createTexture();s.bindTexture(Y,bt),s.texParameteri(Y,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(Y,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let te=0;te<kt;te++)Y===s.TEXTURE_3D||Y===s.TEXTURE_2D_ARRAY?s.texImage3D(Pt,0,s.RGBA,1,1,jt,0,s.RGBA,s.UNSIGNED_BYTE,Et):s.texImage2D(Pt+te,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Et);return bt}let B={};B[s.TEXTURE_2D]=j(s.TEXTURE_2D,s.TEXTURE_2D,1),B[s.TEXTURE_CUBE_MAP]=j(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),B[s.TEXTURE_2D_ARRAY]=j(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),B[s.TEXTURE_3D]=j(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),X(s.DEPTH_TEST),o.setFunc(br),xt(!1),ct(zf),X(s.CULL_FACE),Tt(Ts);function X(Y){h[Y]!==!0&&(s.enable(Y),h[Y]=!0)}function ht(Y){h[Y]!==!1&&(s.disable(Y),h[Y]=!1)}function yt(Y,Pt){return f[Y]!==Pt?(s.bindFramebuffer(Y,Pt),f[Y]=Pt,Y===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=Pt),Y===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=Pt),!0):!1}function mt(Y,Pt){let kt=u,jt=!1;if(Y){kt=d.get(Pt),kt===void 0&&(kt=[],d.set(Pt,kt));let Et=Y.textures;if(kt.length!==Et.length||kt[0]!==s.COLOR_ATTACHMENT0){for(let bt=0,te=Et.length;bt<te;bt++)kt[bt]=s.COLOR_ATTACHMENT0+bt;kt.length=Et.length,jt=!0}}else kt[0]!==s.BACK&&(kt[0]=s.BACK,jt=!0);jt&&s.drawBuffers(kt)}function gt(Y){return p!==Y?(s.useProgram(Y),p=Y,!0):!1}let Vt={[qs]:s.FUNC_ADD,[wp]:s.FUNC_SUBTRACT,[Sp]:s.FUNC_REVERSE_SUBTRACT};Vt[Mp]=s.MIN,Vt[Tp]=s.MAX;let U={[Ap]:s.ZERO,[Ep]:s.ONE,[Cp]:s.SRC_COLOR,[ic]:s.SRC_ALPHA,[kp]:s.SRC_ALPHA_SATURATE,[Dp]:s.DST_COLOR,[Ip]:s.DST_ALPHA,[Rp]:s.ONE_MINUS_SRC_COLOR,[nc]:s.ONE_MINUS_SRC_ALPHA,[Lp]:s.ONE_MINUS_DST_COLOR,[Pp]:s.ONE_MINUS_DST_ALPHA,[Up]:s.CONSTANT_COLOR,[Np]:s.ONE_MINUS_CONSTANT_COLOR,[zp]:s.CONSTANT_ALPHA,[Fp]:s.ONE_MINUS_CONSTANT_ALPHA};function Tt(Y,Pt,kt,jt,Et,bt,te,be,Je,He){if(Y===Ts){x===!0&&(ht(s.BLEND),x=!1);return}if(x===!1&&(X(s.BLEND),x=!0),Y!==_p){if(Y!==g||He!==S){if((m!==qs||_!==qs)&&(s.blendEquation(s.FUNC_ADD),m=qs,_=qs),He)switch(Y){case yr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Hi:s.blendFunc(s.ONE,s.ONE);break;case Bf:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Of:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}else switch(Y){case yr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Hi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Bf:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Of:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}v=null,b=null,T=null,y=null,M.set(0,0,0),A=0,g=Y,S=He}return}Et=Et||Pt,bt=bt||kt,te=te||jt,(Pt!==m||Et!==_)&&(s.blendEquationSeparate(Vt[Pt],Vt[Et]),m=Pt,_=Et),(kt!==v||jt!==b||bt!==T||te!==y)&&(s.blendFuncSeparate(U[kt],U[jt],U[bt],U[te]),v=kt,b=jt,T=bt,y=te),(be.equals(M)===!1||Je!==A)&&(s.blendColor(be.r,be.g,be.b,Je),M.copy(be),A=Je),g=Y,S=!1}function vt(Y,Pt){Y.side===Lt?ht(s.CULL_FACE):X(s.CULL_FACE);let kt=Y.side===Pi;Pt&&(kt=!kt),xt(kt),Y.blending===yr&&Y.transparent===!1?Tt(Ts):Tt(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),o.setFunc(Y.depthFunc),o.setTest(Y.depthTest),o.setMask(Y.depthWrite),r.setMask(Y.colorWrite);let jt=Y.stencilWrite;a.setTest(jt),jt&&(a.setMask(Y.stencilWriteMask),a.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),a.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),It(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?X(s.SAMPLE_ALPHA_TO_COVERAGE):ht(s.SAMPLE_ALPHA_TO_COVERAGE)}function xt(Y){w!==Y&&(Y?s.frontFace(s.CW):s.frontFace(s.CCW),w=Y)}function ct(Y){Y!==yp?(X(s.CULL_FACE),Y!==E&&(Y===zf?s.cullFace(s.BACK):Y===bp?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ht(s.CULL_FACE),E=Y}function ne(Y){Y!==C&&(k&&s.lineWidth(Y),C=Y)}function It(Y,Pt,kt){Y?(X(s.POLYGON_OFFSET_FILL),(R!==Pt||P!==kt)&&(s.polygonOffset(Pt,kt),R=Pt,P=kt)):ht(s.POLYGON_OFFSET_FILL)}function Wt(Y){Y?X(s.SCISSOR_TEST):ht(s.SCISSOR_TEST)}function qt(Y){Y===void 0&&(Y=s.TEXTURE0+D-1),W!==Y&&(s.activeTexture(Y),W=Y)}function Dt(Y,Pt,kt){kt===void 0&&(W===null?kt=s.TEXTURE0+D-1:kt=W);let jt=F[kt];jt===void 0&&(jt={type:void 0,texture:void 0},F[kt]=jt),(jt.type!==Y||jt.texture!==Pt)&&(W!==kt&&(s.activeTexture(kt),W=kt),s.bindTexture(Y,Pt||B[Y]),jt.type=Y,jt.texture=Pt)}function N(){let Y=F[W];Y!==void 0&&Y.type!==void 0&&(s.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function I(){try{s.compressedTexImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function K(){try{s.compressedTexImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function dt(){try{s.texSubImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function _t(){try{s.texSubImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ut(){try{s.compressedTexSubImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Xt(){try{s.compressedTexSubImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function At(){try{s.texStorage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Qt(){try{s.texStorage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ee(){try{s.texImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Mt(){try{s.texImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function zt(Y){Q.equals(Y)===!1&&(s.scissor(Y.x,Y.y,Y.z,Y.w),Q.copy(Y))}function de(Y){tt.equals(Y)===!1&&(s.viewport(Y.x,Y.y,Y.z,Y.w),tt.copy(Y))}function ie(Y,Pt){let kt=c.get(Pt);kt===void 0&&(kt=new WeakMap,c.set(Pt,kt));let jt=kt.get(Y);jt===void 0&&(jt=s.getUniformBlockIndex(Pt,Y.name),kt.set(Y,jt))}function Ft(Y,Pt){let jt=c.get(Pt).get(Y);l.get(Pt)!==jt&&(s.uniformBlockBinding(Pt,jt,Y.__bindingPointIndex),l.set(Pt,jt))}function _e(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},W=null,F={},f={},d=new WeakMap,u=[],p=null,x=!1,g=null,m=null,v=null,b=null,_=null,T=null,y=null,M=new ge(0,0,0),A=0,S=!1,w=null,E=null,C=null,R=null,P=null,Q.set(0,0,s.canvas.width,s.canvas.height),tt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:X,disable:ht,bindFramebuffer:yt,drawBuffers:mt,useProgram:gt,setBlending:Tt,setMaterial:vt,setFlipSided:xt,setCullFace:ct,setLineWidth:ne,setPolygonOffset:It,setScissorTest:Wt,activeTexture:qt,bindTexture:Dt,unbindTexture:N,compressedTexImage2D:I,compressedTexImage3D:K,texImage2D:ee,texImage3D:Mt,updateUBOMapping:ie,uniformBlockBinding:Ft,texStorage2D:At,texStorage3D:Qt,texSubImage2D:dt,texSubImage3D:_t,compressedTexSubImage2D:ut,compressedTexSubImage3D:Xt,scissor:zt,viewport:de,reset:_e}}function AS(s,t,e,i,n,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ot,h=new WeakMap,f,d=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(N,I){return u?new OffscreenCanvas(N,I):xo("canvas")}function x(N,I,K){let dt=1,_t=Dt(N);if((_t.width>K||_t.height>K)&&(dt=K/Math.max(_t.width,_t.height)),dt<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let ut=Math.floor(dt*_t.width),Xt=Math.floor(dt*_t.height);f===void 0&&(f=p(ut,Xt));let At=I?p(ut,Xt):f;return At.width=ut,At.height=Xt,At.getContext("2d").drawImage(N,0,0,ut,Xt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+_t.width+"x"+_t.height+") to ("+ut+"x"+Xt+")."),At}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+_t.width+"x"+_t.height+")."),N;return N}function g(N){return N.generateMipmaps}function m(N){s.generateMipmap(N)}function v(N){return N.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?s.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(N,I,K,dt,_t=!1){if(N!==null){if(s[N]!==void 0)return s[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let ut=I;if(I===s.RED&&(K===s.FLOAT&&(ut=s.R32F),K===s.HALF_FLOAT&&(ut=s.R16F),K===s.UNSIGNED_BYTE&&(ut=s.R8)),I===s.RED_INTEGER&&(K===s.UNSIGNED_BYTE&&(ut=s.R8UI),K===s.UNSIGNED_SHORT&&(ut=s.R16UI),K===s.UNSIGNED_INT&&(ut=s.R32UI),K===s.BYTE&&(ut=s.R8I),K===s.SHORT&&(ut=s.R16I),K===s.INT&&(ut=s.R32I)),I===s.RG&&(K===s.FLOAT&&(ut=s.RG32F),K===s.HALF_FLOAT&&(ut=s.RG16F),K===s.UNSIGNED_BYTE&&(ut=s.RG8)),I===s.RG_INTEGER&&(K===s.UNSIGNED_BYTE&&(ut=s.RG8UI),K===s.UNSIGNED_SHORT&&(ut=s.RG16UI),K===s.UNSIGNED_INT&&(ut=s.RG32UI),K===s.BYTE&&(ut=s.RG8I),K===s.SHORT&&(ut=s.RG16I),K===s.INT&&(ut=s.RG32I)),I===s.RGB_INTEGER&&(K===s.UNSIGNED_BYTE&&(ut=s.RGB8UI),K===s.UNSIGNED_SHORT&&(ut=s.RGB16UI),K===s.UNSIGNED_INT&&(ut=s.RGB32UI),K===s.BYTE&&(ut=s.RGB8I),K===s.SHORT&&(ut=s.RGB16I),K===s.INT&&(ut=s.RGB32I)),I===s.RGBA_INTEGER&&(K===s.UNSIGNED_BYTE&&(ut=s.RGBA8UI),K===s.UNSIGNED_SHORT&&(ut=s.RGBA16UI),K===s.UNSIGNED_INT&&(ut=s.RGBA32UI),K===s.BYTE&&(ut=s.RGBA8I),K===s.SHORT&&(ut=s.RGBA16I),K===s.INT&&(ut=s.RGBA32I)),I===s.RGB&&(K===s.UNSIGNED_INT_5_9_9_9_REV&&(ut=s.RGB9_E5),K===s.UNSIGNED_INT_10F_11F_11F_REV&&(ut=s.R11F_G11F_B10F)),I===s.RGBA){let Xt=_t?pa:Ue.getTransfer(dt);K===s.FLOAT&&(ut=s.RGBA32F),K===s.HALF_FLOAT&&(ut=s.RGBA16F),K===s.UNSIGNED_BYTE&&(ut=Xt===qe?s.SRGB8_ALPHA8:s.RGBA8),K===s.UNSIGNED_SHORT_4_4_4_4&&(ut=s.RGBA4),K===s.UNSIGNED_SHORT_5_5_5_1&&(ut=s.RGB5_A1)}return(ut===s.R16F||ut===s.R32F||ut===s.RG16F||ut===s.RG32F||ut===s.RGBA16F||ut===s.RGBA32F)&&t.get("EXT_color_buffer_float"),ut}function _(N,I){let K;return N?I===null||I===Cn||I===Po?K=s.DEPTH24_STENCIL8:I===Bn?K=s.DEPTH32F_STENCIL8:I===Io&&(K=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):I===null||I===Cn||I===Po?K=s.DEPTH_COMPONENT24:I===Bn?K=s.DEPTH_COMPONENT32F:I===Io&&(K=s.DEPTH_COMPONENT16),K}function T(N,I){return g(N)===!0||N.isFramebufferTexture&&N.minFilter!==Ri&&N.minFilter!==Pe?Math.log2(Math.max(I.width,I.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?I.mipmaps.length:1}function y(N){let I=N.target;I.removeEventListener("dispose",y),A(I),I.isVideoTexture&&h.delete(I)}function M(N){let I=N.target;I.removeEventListener("dispose",M),w(I)}function A(N){let I=i.get(N);if(I.__webglInit===void 0)return;let K=N.source,dt=d.get(K);if(dt){let _t=dt[I.__cacheKey];_t.usedTimes--,_t.usedTimes===0&&S(N),Object.keys(dt).length===0&&d.delete(K)}i.remove(N)}function S(N){let I=i.get(N);s.deleteTexture(I.__webglTexture);let K=N.source,dt=d.get(K);delete dt[I.__cacheKey],o.memory.textures--}function w(N){let I=i.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),i.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let dt=0;dt<6;dt++){if(Array.isArray(I.__webglFramebuffer[dt]))for(let _t=0;_t<I.__webglFramebuffer[dt].length;_t++)s.deleteFramebuffer(I.__webglFramebuffer[dt][_t]);else s.deleteFramebuffer(I.__webglFramebuffer[dt]);I.__webglDepthbuffer&&s.deleteRenderbuffer(I.__webglDepthbuffer[dt])}else{if(Array.isArray(I.__webglFramebuffer))for(let dt=0;dt<I.__webglFramebuffer.length;dt++)s.deleteFramebuffer(I.__webglFramebuffer[dt]);else s.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&s.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&s.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let dt=0;dt<I.__webglColorRenderbuffer.length;dt++)I.__webglColorRenderbuffer[dt]&&s.deleteRenderbuffer(I.__webglColorRenderbuffer[dt]);I.__webglDepthRenderbuffer&&s.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let K=N.textures;for(let dt=0,_t=K.length;dt<_t;dt++){let ut=i.get(K[dt]);ut.__webglTexture&&(s.deleteTexture(ut.__webglTexture),o.memory.textures--),i.remove(K[dt])}i.remove(N)}let E=0;function C(){E=0}function R(){let N=E;return N>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+n.maxTextures),E+=1,N}function P(N){let I=[];return I.push(N.wrapS),I.push(N.wrapT),I.push(N.wrapR||0),I.push(N.magFilter),I.push(N.minFilter),I.push(N.anisotropy),I.push(N.internalFormat),I.push(N.format),I.push(N.type),I.push(N.generateMipmaps),I.push(N.premultiplyAlpha),I.push(N.flipY),I.push(N.unpackAlignment),I.push(N.colorSpace),I.join()}function D(N,I){let K=i.get(N);if(N.isVideoTexture&&Wt(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&K.__version!==N.version){let dt=N.image;if(dt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(dt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{B(K,N,I);return}}else N.isExternalTexture&&(K.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,K.__webglTexture,s.TEXTURE0+I)}function k(N,I){let K=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&K.__version!==N.version){B(K,N,I);return}e.bindTexture(s.TEXTURE_2D_ARRAY,K.__webglTexture,s.TEXTURE0+I)}function O(N,I){let K=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&K.__version!==N.version){B(K,N,I);return}e.bindTexture(s.TEXTURE_3D,K.__webglTexture,s.TEXTURE0+I)}function z(N,I){let K=i.get(N);if(N.version>0&&K.__version!==N.version){X(K,N,I);return}e.bindTexture(s.TEXTURE_CUBE_MAP,K.__webglTexture,s.TEXTURE0+I)}let W={[Ni]:s.REPEAT,[Xn]:s.CLAMP_TO_EDGE,[sc]:s.MIRRORED_REPEAT},F={[Ri]:s.NEAREST,[Zp]:s.NEAREST_MIPMAP_NEAREST,[Va]:s.NEAREST_MIPMAP_LINEAR,[Pe]:s.LINEAR,[Wc]:s.LINEAR_MIPMAP_NEAREST,[xi]:s.LINEAR_MIPMAP_LINEAR},V={[Jp]:s.NEVER,[sm]:s.ALWAYS,[Qp]:s.LESS,[Ya]:s.LEQUAL,[tm]:s.EQUAL,[nm]:s.GEQUAL,[em]:s.GREATER,[im]:s.NOTEQUAL};function it(N,I){if(I.type===Bn&&t.has("OES_texture_float_linear")===!1&&(I.magFilter===Pe||I.magFilter===Wc||I.magFilter===Va||I.magFilter===xi||I.minFilter===Pe||I.minFilter===Wc||I.minFilter===Va||I.minFilter===xi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(N,s.TEXTURE_WRAP_S,W[I.wrapS]),s.texParameteri(N,s.TEXTURE_WRAP_T,W[I.wrapT]),(N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY)&&s.texParameteri(N,s.TEXTURE_WRAP_R,W[I.wrapR]),s.texParameteri(N,s.TEXTURE_MAG_FILTER,F[I.magFilter]),s.texParameteri(N,s.TEXTURE_MIN_FILTER,F[I.minFilter]),I.compareFunction&&(s.texParameteri(N,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(N,s.TEXTURE_COMPARE_FUNC,V[I.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===Ri||I.minFilter!==Va&&I.minFilter!==xi||I.type===Bn&&t.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||i.get(I).__currentAnisotropy){let K=t.get("EXT_texture_filter_anisotropic");s.texParameterf(N,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,n.getMaxAnisotropy())),i.get(I).__currentAnisotropy=I.anisotropy}}}function Q(N,I){let K=!1;N.__webglInit===void 0&&(N.__webglInit=!0,I.addEventListener("dispose",y));let dt=I.source,_t=d.get(dt);_t===void 0&&(_t={},d.set(dt,_t));let ut=P(I);if(ut!==N.__cacheKey){_t[ut]===void 0&&(_t[ut]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,K=!0),_t[ut].usedTimes++;let Xt=_t[N.__cacheKey];Xt!==void 0&&(_t[N.__cacheKey].usedTimes--,Xt.usedTimes===0&&S(I)),N.__cacheKey=ut,N.__webglTexture=_t[ut].texture}return K}function tt(N,I,K){return Math.floor(Math.floor(N/K)/I)}function j(N,I,K,dt){let ut=N.updateRanges;if(ut.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,I.width,I.height,K,dt,I.data);else{ut.sort((Mt,zt)=>Mt.start-zt.start);let Xt=0;for(let Mt=1;Mt<ut.length;Mt++){let zt=ut[Xt],de=ut[Mt],ie=zt.start+zt.count,Ft=tt(de.start,I.width,4),_e=tt(zt.start,I.width,4);de.start<=ie+1&&Ft===_e&&tt(de.start+de.count-1,I.width,4)===Ft?zt.count=Math.max(zt.count,de.start+de.count-zt.start):(++Xt,ut[Xt]=de)}ut.length=Xt+1;let At=s.getParameter(s.UNPACK_ROW_LENGTH),Qt=s.getParameter(s.UNPACK_SKIP_PIXELS),ee=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,I.width);for(let Mt=0,zt=ut.length;Mt<zt;Mt++){let de=ut[Mt],ie=Math.floor(de.start/4),Ft=Math.ceil(de.count/4),_e=ie%I.width,Y=Math.floor(ie/I.width),Pt=Ft,kt=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,_e),s.pixelStorei(s.UNPACK_SKIP_ROWS,Y),e.texSubImage2D(s.TEXTURE_2D,0,_e,Y,Pt,kt,K,dt,I.data)}N.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,At),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Qt),s.pixelStorei(s.UNPACK_SKIP_ROWS,ee)}}function B(N,I,K){let dt=s.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(dt=s.TEXTURE_2D_ARRAY),I.isData3DTexture&&(dt=s.TEXTURE_3D);let _t=Q(N,I),ut=I.source;e.bindTexture(dt,N.__webglTexture,s.TEXTURE0+K);let Xt=i.get(ut);if(ut.version!==Xt.__version||_t===!0){e.activeTexture(s.TEXTURE0+K);let At=Ue.getPrimaries(Ue.workingColorSpace),Qt=I.colorSpace===hn?null:Ue.getPrimaries(I.colorSpace),ee=I.colorSpace===hn||At===Qt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,I.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,I.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let Mt=x(I.image,!1,n.maxTextureSize);Mt=qt(I,Mt);let zt=r.convert(I.format,I.colorSpace),de=r.convert(I.type),ie=b(I.internalFormat,zt,de,I.colorSpace,I.isVideoTexture);it(dt,I);let Ft,_e=I.mipmaps,Y=I.isVideoTexture!==!0,Pt=Xt.__version===void 0||_t===!0,kt=ut.dataReady,jt=T(I,Mt);if(I.isDepthTexture)ie=_(I.format===Do,I.type),Pt&&(Y?e.texStorage2D(s.TEXTURE_2D,1,ie,Mt.width,Mt.height):e.texImage2D(s.TEXTURE_2D,0,ie,Mt.width,Mt.height,0,zt,de,null));else if(I.isDataTexture)if(_e.length>0){Y&&Pt&&e.texStorage2D(s.TEXTURE_2D,jt,ie,_e[0].width,_e[0].height);for(let Et=0,bt=_e.length;Et<bt;Et++)Ft=_e[Et],Y?kt&&e.texSubImage2D(s.TEXTURE_2D,Et,0,0,Ft.width,Ft.height,zt,de,Ft.data):e.texImage2D(s.TEXTURE_2D,Et,ie,Ft.width,Ft.height,0,zt,de,Ft.data);I.generateMipmaps=!1}else Y?(Pt&&e.texStorage2D(s.TEXTURE_2D,jt,ie,Mt.width,Mt.height),kt&&j(I,Mt,zt,de)):e.texImage2D(s.TEXTURE_2D,0,ie,Mt.width,Mt.height,0,zt,de,Mt.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){Y&&Pt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,jt,ie,_e[0].width,_e[0].height,Mt.depth);for(let Et=0,bt=_e.length;Et<bt;Et++)if(Ft=_e[Et],I.format!==Qi)if(zt!==null)if(Y){if(kt)if(I.layerUpdates.size>0){let te=td(Ft.width,Ft.height,I.format,I.type);for(let be of I.layerUpdates){let Je=Ft.data.subarray(be*te/Ft.data.BYTES_PER_ELEMENT,(be+1)*te/Ft.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Et,0,0,be,Ft.width,Ft.height,1,zt,Je)}I.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Et,0,0,0,Ft.width,Ft.height,Mt.depth,zt,Ft.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Et,ie,Ft.width,Ft.height,Mt.depth,0,Ft.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Y?kt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,Et,0,0,0,Ft.width,Ft.height,Mt.depth,zt,de,Ft.data):e.texImage3D(s.TEXTURE_2D_ARRAY,Et,ie,Ft.width,Ft.height,Mt.depth,0,zt,de,Ft.data)}else{Y&&Pt&&e.texStorage2D(s.TEXTURE_2D,jt,ie,_e[0].width,_e[0].height);for(let Et=0,bt=_e.length;Et<bt;Et++)Ft=_e[Et],I.format!==Qi?zt!==null?Y?kt&&e.compressedTexSubImage2D(s.TEXTURE_2D,Et,0,0,Ft.width,Ft.height,zt,Ft.data):e.compressedTexImage2D(s.TEXTURE_2D,Et,ie,Ft.width,Ft.height,0,Ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Y?kt&&e.texSubImage2D(s.TEXTURE_2D,Et,0,0,Ft.width,Ft.height,zt,de,Ft.data):e.texImage2D(s.TEXTURE_2D,Et,ie,Ft.width,Ft.height,0,zt,de,Ft.data)}else if(I.isDataArrayTexture)if(Y){if(Pt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,jt,ie,Mt.width,Mt.height,Mt.depth),kt)if(I.layerUpdates.size>0){let Et=td(Mt.width,Mt.height,I.format,I.type);for(let bt of I.layerUpdates){let te=Mt.data.subarray(bt*Et/Mt.data.BYTES_PER_ELEMENT,(bt+1)*Et/Mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,bt,Mt.width,Mt.height,1,zt,de,te)}I.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Mt.width,Mt.height,Mt.depth,zt,de,Mt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,ie,Mt.width,Mt.height,Mt.depth,0,zt,de,Mt.data);else if(I.isData3DTexture)Y?(Pt&&e.texStorage3D(s.TEXTURE_3D,jt,ie,Mt.width,Mt.height,Mt.depth),kt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Mt.width,Mt.height,Mt.depth,zt,de,Mt.data)):e.texImage3D(s.TEXTURE_3D,0,ie,Mt.width,Mt.height,Mt.depth,0,zt,de,Mt.data);else if(I.isFramebufferTexture){if(Pt)if(Y)e.texStorage2D(s.TEXTURE_2D,jt,ie,Mt.width,Mt.height);else{let Et=Mt.width,bt=Mt.height;for(let te=0;te<jt;te++)e.texImage2D(s.TEXTURE_2D,te,ie,Et,bt,0,zt,de,null),Et>>=1,bt>>=1}}else if(_e.length>0){if(Y&&Pt){let Et=Dt(_e[0]);e.texStorage2D(s.TEXTURE_2D,jt,ie,Et.width,Et.height)}for(let Et=0,bt=_e.length;Et<bt;Et++)Ft=_e[Et],Y?kt&&e.texSubImage2D(s.TEXTURE_2D,Et,0,0,zt,de,Ft):e.texImage2D(s.TEXTURE_2D,Et,ie,zt,de,Ft);I.generateMipmaps=!1}else if(Y){if(Pt){let Et=Dt(Mt);e.texStorage2D(s.TEXTURE_2D,jt,ie,Et.width,Et.height)}kt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,zt,de,Mt)}else e.texImage2D(s.TEXTURE_2D,0,ie,zt,de,Mt);g(I)&&m(dt),Xt.__version=ut.version,I.onUpdate&&I.onUpdate(I)}N.__version=I.version}function X(N,I,K){if(I.image.length!==6)return;let dt=Q(N,I),_t=I.source;e.bindTexture(s.TEXTURE_CUBE_MAP,N.__webglTexture,s.TEXTURE0+K);let ut=i.get(_t);if(_t.version!==ut.__version||dt===!0){e.activeTexture(s.TEXTURE0+K);let Xt=Ue.getPrimaries(Ue.workingColorSpace),At=I.colorSpace===hn?null:Ue.getPrimaries(I.colorSpace),Qt=I.colorSpace===hn||Xt===At?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,I.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,I.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qt);let ee=I.isCompressedTexture||I.image[0].isCompressedTexture,Mt=I.image[0]&&I.image[0].isDataTexture,zt=[];for(let bt=0;bt<6;bt++)!ee&&!Mt?zt[bt]=x(I.image[bt],!0,n.maxCubemapSize):zt[bt]=Mt?I.image[bt].image:I.image[bt],zt[bt]=qt(I,zt[bt]);let de=zt[0],ie=r.convert(I.format,I.colorSpace),Ft=r.convert(I.type),_e=b(I.internalFormat,ie,Ft,I.colorSpace),Y=I.isVideoTexture!==!0,Pt=ut.__version===void 0||dt===!0,kt=_t.dataReady,jt=T(I,de);it(s.TEXTURE_CUBE_MAP,I);let Et;if(ee){Y&&Pt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,jt,_e,de.width,de.height);for(let bt=0;bt<6;bt++){Et=zt[bt].mipmaps;for(let te=0;te<Et.length;te++){let be=Et[te];I.format!==Qi?ie!==null?Y?kt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,te,0,0,be.width,be.height,ie,be.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,te,_e,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Y?kt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,te,0,0,be.width,be.height,ie,Ft,be.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,te,_e,be.width,be.height,0,ie,Ft,be.data)}}}else{if(Et=I.mipmaps,Y&&Pt){Et.length>0&&jt++;let bt=Dt(zt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,jt,_e,bt.width,bt.height)}for(let bt=0;bt<6;bt++)if(Mt){Y?kt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,zt[bt].width,zt[bt].height,ie,Ft,zt[bt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,_e,zt[bt].width,zt[bt].height,0,ie,Ft,zt[bt].data);for(let te=0;te<Et.length;te++){let Je=Et[te].image[bt].image;Y?kt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,te+1,0,0,Je.width,Je.height,ie,Ft,Je.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,te+1,_e,Je.width,Je.height,0,ie,Ft,Je.data)}}else{Y?kt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,ie,Ft,zt[bt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,_e,ie,Ft,zt[bt]);for(let te=0;te<Et.length;te++){let be=Et[te];Y?kt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,te+1,0,0,ie,Ft,be.image[bt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,te+1,_e,ie,Ft,be.image[bt])}}}g(I)&&m(s.TEXTURE_CUBE_MAP),ut.__version=_t.version,I.onUpdate&&I.onUpdate(I)}N.__version=I.version}function ht(N,I,K,dt,_t,ut){let Xt=r.convert(K.format,K.colorSpace),At=r.convert(K.type),Qt=b(K.internalFormat,Xt,At,K.colorSpace),ee=i.get(I),Mt=i.get(K);if(Mt.__renderTarget=I,!ee.__hasExternalTextures){let zt=Math.max(1,I.width>>ut),de=Math.max(1,I.height>>ut);_t===s.TEXTURE_3D||_t===s.TEXTURE_2D_ARRAY?e.texImage3D(_t,ut,Qt,zt,de,I.depth,0,Xt,At,null):e.texImage2D(_t,ut,Qt,zt,de,0,Xt,At,null)}e.bindFramebuffer(s.FRAMEBUFFER,N),It(I)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,dt,_t,Mt.__webglTexture,0,ne(I)):(_t===s.TEXTURE_2D||_t>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&_t<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,dt,_t,Mt.__webglTexture,ut),e.bindFramebuffer(s.FRAMEBUFFER,null)}function yt(N,I,K){if(s.bindRenderbuffer(s.RENDERBUFFER,N),I.depthBuffer){let dt=I.depthTexture,_t=dt&&dt.isDepthTexture?dt.type:null,ut=_(I.stencilBuffer,_t),Xt=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,At=ne(I);It(I)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,At,ut,I.width,I.height):K?s.renderbufferStorageMultisample(s.RENDERBUFFER,At,ut,I.width,I.height):s.renderbufferStorage(s.RENDERBUFFER,ut,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Xt,s.RENDERBUFFER,N)}else{let dt=I.textures;for(let _t=0;_t<dt.length;_t++){let ut=dt[_t],Xt=r.convert(ut.format,ut.colorSpace),At=r.convert(ut.type),Qt=b(ut.internalFormat,Xt,At,ut.colorSpace),ee=ne(I);K&&It(I)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ee,Qt,I.width,I.height):It(I)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ee,Qt,I.width,I.height):s.renderbufferStorage(s.RENDERBUFFER,Qt,I.width,I.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function mt(N,I){if(I&&I.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,N),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let dt=i.get(I.depthTexture);dt.__renderTarget=I,(!dt.__webglTexture||I.depthTexture.image.width!==I.width||I.depthTexture.image.height!==I.height)&&(I.depthTexture.image.width=I.width,I.depthTexture.image.height=I.height,I.depthTexture.needsUpdate=!0),D(I.depthTexture,0);let _t=dt.__webglTexture,ut=ne(I);if(I.depthTexture.format===go)It(I)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,_t,0,ut):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,_t,0);else if(I.depthTexture.format===Do)It(I)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,_t,0,ut):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,_t,0);else throw new Error("Unknown depthTexture format")}function gt(N){let I=i.get(N),K=N.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==N.depthTexture){let dt=N.depthTexture;if(I.__depthDisposeCallback&&I.__depthDisposeCallback(),dt){let _t=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,dt.removeEventListener("dispose",_t)};dt.addEventListener("dispose",_t),I.__depthDisposeCallback=_t}I.__boundDepthTexture=dt}if(N.depthTexture&&!I.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");let dt=N.texture.mipmaps;dt&&dt.length>0?mt(I.__webglFramebuffer[0],N):mt(I.__webglFramebuffer,N)}else if(K){I.__webglDepthbuffer=[];for(let dt=0;dt<6;dt++)if(e.bindFramebuffer(s.FRAMEBUFFER,I.__webglFramebuffer[dt]),I.__webglDepthbuffer[dt]===void 0)I.__webglDepthbuffer[dt]=s.createRenderbuffer(),yt(I.__webglDepthbuffer[dt],N,!1);else{let _t=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ut=I.__webglDepthbuffer[dt];s.bindRenderbuffer(s.RENDERBUFFER,ut),s.framebufferRenderbuffer(s.FRAMEBUFFER,_t,s.RENDERBUFFER,ut)}}else{let dt=N.texture.mipmaps;if(dt&&dt.length>0?e.bindFramebuffer(s.FRAMEBUFFER,I.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=s.createRenderbuffer(),yt(I.__webglDepthbuffer,N,!1);else{let _t=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ut=I.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ut),s.framebufferRenderbuffer(s.FRAMEBUFFER,_t,s.RENDERBUFFER,ut)}}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Vt(N,I,K){let dt=i.get(N);I!==void 0&&ht(dt.__webglFramebuffer,N,N.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),K!==void 0&&gt(N)}function U(N){let I=N.texture,K=i.get(N),dt=i.get(I);N.addEventListener("dispose",M);let _t=N.textures,ut=N.isWebGLCubeRenderTarget===!0,Xt=_t.length>1;if(Xt||(dt.__webglTexture===void 0&&(dt.__webglTexture=s.createTexture()),dt.__version=I.version,o.memory.textures++),ut){K.__webglFramebuffer=[];for(let At=0;At<6;At++)if(I.mipmaps&&I.mipmaps.length>0){K.__webglFramebuffer[At]=[];for(let Qt=0;Qt<I.mipmaps.length;Qt++)K.__webglFramebuffer[At][Qt]=s.createFramebuffer()}else K.__webglFramebuffer[At]=s.createFramebuffer()}else{if(I.mipmaps&&I.mipmaps.length>0){K.__webglFramebuffer=[];for(let At=0;At<I.mipmaps.length;At++)K.__webglFramebuffer[At]=s.createFramebuffer()}else K.__webglFramebuffer=s.createFramebuffer();if(Xt)for(let At=0,Qt=_t.length;At<Qt;At++){let ee=i.get(_t[At]);ee.__webglTexture===void 0&&(ee.__webglTexture=s.createTexture(),o.memory.textures++)}if(N.samples>0&&It(N)===!1){K.__webglMultisampledFramebuffer=s.createFramebuffer(),K.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let At=0;At<_t.length;At++){let Qt=_t[At];K.__webglColorRenderbuffer[At]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,K.__webglColorRenderbuffer[At]);let ee=r.convert(Qt.format,Qt.colorSpace),Mt=r.convert(Qt.type),zt=b(Qt.internalFormat,ee,Mt,Qt.colorSpace,N.isXRRenderTarget===!0),de=ne(N);s.renderbufferStorageMultisample(s.RENDERBUFFER,de,zt,N.width,N.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+At,s.RENDERBUFFER,K.__webglColorRenderbuffer[At])}s.bindRenderbuffer(s.RENDERBUFFER,null),N.depthBuffer&&(K.__webglDepthRenderbuffer=s.createRenderbuffer(),yt(K.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ut){e.bindTexture(s.TEXTURE_CUBE_MAP,dt.__webglTexture),it(s.TEXTURE_CUBE_MAP,I);for(let At=0;At<6;At++)if(I.mipmaps&&I.mipmaps.length>0)for(let Qt=0;Qt<I.mipmaps.length;Qt++)ht(K.__webglFramebuffer[At][Qt],N,I,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+At,Qt);else ht(K.__webglFramebuffer[At],N,I,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+At,0);g(I)&&m(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Xt){for(let At=0,Qt=_t.length;At<Qt;At++){let ee=_t[At],Mt=i.get(ee),zt=s.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(zt=N.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(zt,Mt.__webglTexture),it(zt,ee),ht(K.__webglFramebuffer,N,ee,s.COLOR_ATTACHMENT0+At,zt,0),g(ee)&&m(zt)}e.unbindTexture()}else{let At=s.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(At=N.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(At,dt.__webglTexture),it(At,I),I.mipmaps&&I.mipmaps.length>0)for(let Qt=0;Qt<I.mipmaps.length;Qt++)ht(K.__webglFramebuffer[Qt],N,I,s.COLOR_ATTACHMENT0,At,Qt);else ht(K.__webglFramebuffer,N,I,s.COLOR_ATTACHMENT0,At,0);g(I)&&m(At),e.unbindTexture()}N.depthBuffer&&gt(N)}function Tt(N){let I=N.textures;for(let K=0,dt=I.length;K<dt;K++){let _t=I[K];if(g(_t)){let ut=v(N),Xt=i.get(_t).__webglTexture;e.bindTexture(ut,Xt),m(ut),e.unbindTexture()}}}let vt=[],xt=[];function ct(N){if(N.samples>0){if(It(N)===!1){let I=N.textures,K=N.width,dt=N.height,_t=s.COLOR_BUFFER_BIT,ut=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Xt=i.get(N),At=I.length>1;if(At)for(let ee=0;ee<I.length;ee++)e.bindFramebuffer(s.FRAMEBUFFER,Xt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ee,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Xt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ee,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Xt.__webglMultisampledFramebuffer);let Qt=N.texture.mipmaps;Qt&&Qt.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Xt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Xt.__webglFramebuffer);for(let ee=0;ee<I.length;ee++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(_t|=s.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(_t|=s.STENCIL_BUFFER_BIT)),At){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Xt.__webglColorRenderbuffer[ee]);let Mt=i.get(I[ee]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Mt,0)}s.blitFramebuffer(0,0,K,dt,0,0,K,dt,_t,s.NEAREST),l===!0&&(vt.length=0,xt.length=0,vt.push(s.COLOR_ATTACHMENT0+ee),N.depthBuffer&&N.resolveDepthBuffer===!1&&(vt.push(ut),xt.push(ut),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,xt)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,vt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),At)for(let ee=0;ee<I.length;ee++){e.bindFramebuffer(s.FRAMEBUFFER,Xt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ee,s.RENDERBUFFER,Xt.__webglColorRenderbuffer[ee]);let Mt=i.get(I[ee]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Xt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ee,s.TEXTURE_2D,Mt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Xt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&l){let I=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[I])}}}function ne(N){return Math.min(n.maxSamples,N.samples)}function It(N){let I=i.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function Wt(N){let I=o.render.frame;h.get(N)!==I&&(h.set(N,I),N.update())}function qt(N,I){let K=N.colorSpace,dt=N.format,_t=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||K!==_r&&K!==hn&&(Ue.getTransfer(K)===qe?(dt!==Qi||_t!==hi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",K)),I}function Dt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=R,this.resetTextureUnits=C,this.setTexture2D=D,this.setTexture2DArray=k,this.setTexture3D=O,this.setTextureCube=z,this.rebindTextures=Vt,this.setupRenderTarget=U,this.updateRenderTargetMipmap=Tt,this.updateMultisampleRenderTarget=ct,this.setupDepthRenderbuffer=gt,this.setupFrameBufferTexture=ht,this.useMultisampledRTT=It}function ES(s,t){function e(i,n=hn){let r,o=Ue.getTransfer(n);if(i===hi)return s.UNSIGNED_BYTE;if(i===Xc)return s.UNSIGNED_SHORT_4_4_4_4;if(i===Yc)return s.UNSIGNED_SHORT_5_5_5_1;if(i===Wf)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===qf)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===Gf)return s.BYTE;if(i===Hf)return s.SHORT;if(i===Io)return s.UNSIGNED_SHORT;if(i===qc)return s.INT;if(i===Cn)return s.UNSIGNED_INT;if(i===Bn)return s.FLOAT;if(i===Fi)return s.HALF_FLOAT;if(i===Xf)return s.ALPHA;if(i===Yf)return s.RGB;if(i===Qi)return s.RGBA;if(i===go)return s.DEPTH_COMPONENT;if(i===Do)return s.DEPTH_STENCIL;if(i===Kn)return s.RED;if(i===Zc)return s.RED_INTEGER;if(i===Ga)return s.RG;if(i===jc)return s.RG_INTEGER;if(i===$c)return s.RGBA_INTEGER;if(i===Ha||i===Wa||i===qa||i===Xa)if(o===qe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ha)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ha)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Wa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===qa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Xa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Kc||i===Jc||i===Qc||i===th)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Kc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Jc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Qc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===th)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===eh||i===ih||i===nh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===eh||i===ih)return o===qe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===nh)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===sh||i===rh||i===oh||i===ah||i===lh||i===ch||i===hh||i===uh||i===fh||i===dh||i===ph||i===mh||i===gh||i===xh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===sh)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===rh)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===oh)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ah)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===lh)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ch)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===hh)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===uh)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===fh)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===dh)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ph)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===mh)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===gh)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===xh)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===vh||i===yh||i===bh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===vh)return o===qe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===yh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===bh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===_h||i===wh||i===Sh||i===Mh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===_h)return r.COMPRESSED_RED_RGTC1_EXT;if(i===wh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Sh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Mh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Po?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}function PS(s,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,$f(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function n(g,m,v,b,_){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),f(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&u(g,m,_)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,v,b):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Pi&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Pi&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let v=t.get(m),b=v.envMap,_=v.envMapRotation;b&&(g.envMap.value=b,kr.copy(_),kr.x*=-1,kr.y*=-1,kr.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(kr.y*=-1,kr.z*=-1),g.envMapRotation.value.setFromMatrix4(IS.makeRotationFromEuler(kr)),g.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,v,b){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=b*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function u(g,m,v){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Pi&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let v=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function DS(s,t,e,i){let n={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,b){let _=b.program;i.uniformBlockBinding(v,_)}function c(v,b){let _=n[v.id];_===void 0&&(p(v),_=h(v),n[v.id]=_,v.addEventListener("dispose",g));let T=b.program;i.updateUBOMapping(v,T);let y=t.render.frame;r[v.id]!==y&&(d(v),r[v.id]=y)}function h(v){let b=f();v.__bindingPointIndex=b;let _=s.createBuffer(),T=v.__size,y=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,T,y),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,b,_),_}function f(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let b=n[v.id],_=v.uniforms,T=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,b);for(let y=0,M=_.length;y<M;y++){let A=Array.isArray(_[y])?_[y]:[_[y]];for(let S=0,w=A.length;S<w;S++){let E=A[S];if(u(E,y,S,T)===!0){let C=E.__offset,R=Array.isArray(E.value)?E.value:[E.value],P=0;for(let D=0;D<R.length;D++){let k=R[D],O=x(k);typeof k=="number"||typeof k=="boolean"?(E.__data[0]=k,s.bufferSubData(s.UNIFORM_BUFFER,C+P,E.__data)):k.isMatrix3?(E.__data[0]=k.elements[0],E.__data[1]=k.elements[1],E.__data[2]=k.elements[2],E.__data[3]=0,E.__data[4]=k.elements[3],E.__data[5]=k.elements[4],E.__data[6]=k.elements[5],E.__data[7]=0,E.__data[8]=k.elements[6],E.__data[9]=k.elements[7],E.__data[10]=k.elements[8],E.__data[11]=0):(k.toArray(E.__data,P),P+=O.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,C,E.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function u(v,b,_,T){let y=v.value,M=b+"_"+_;if(T[M]===void 0)return typeof y=="number"||typeof y=="boolean"?T[M]=y:T[M]=y.clone(),!0;{let A=T[M];if(typeof y=="number"||typeof y=="boolean"){if(A!==y)return T[M]=y,!0}else if(A.equals(y)===!1)return A.copy(y),!0}return!1}function p(v){let b=v.uniforms,_=0,T=16;for(let M=0,A=b.length;M<A;M++){let S=Array.isArray(b[M])?b[M]:[b[M]];for(let w=0,E=S.length;w<E;w++){let C=S[w],R=Array.isArray(C.value)?C.value:[C.value];for(let P=0,D=R.length;P<D;P++){let k=R[P],O=x(k),z=_%T,W=z%O.boundary,F=z+W;_+=W,F!==0&&T-F<O.storage&&(_+=T-F),C.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=_,_+=O.storage}}}let y=_%T;return y>0&&(_+=T-y),v.__size=_,v.__cache={},this}function x(v){let b={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(b.boundary=4,b.storage=4):v.isVector2?(b.boundary=8,b.storage=8):v.isVector3||v.isColor?(b.boundary=16,b.storage=12):v.isVector4?(b.boundary=16,b.storage=16):v.isMatrix3?(b.boundary=48,b.storage=48):v.isMatrix4?(b.boundary=64,b.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),b}function g(v){let b=v.target;b.removeEventListener("dispose",g);let _=o.indexOf(b.__bindingPointIndex);o.splice(_,1),s.deleteBuffer(n[b.id]),delete n[b.id],delete r[b.id]}function m(){for(let v in n)s.deleteBuffer(n[v]);o=[],n={},r={}}return{bind:l,update:c,dispose:m}}var o3,a3,l3,c3,h3,u3,f3,d3,p3,m3,g3,x3,v3,y3,b3,_3,w3,S3,M3,T3,A3,E3,C3,R3,I3,P3,D3,L3,k3,U3,N3,z3,F3,B3,O3,V3,G3,H3,W3,q3,X3,Y3,Z3,j3,$3,K3,J3,Q3,tb,eb,ib,nb,sb,rb,ob,ab,lb,cb,hb,ub,fb,db,pb,mb,gb,xb,vb,yb,bb,_b,wb,Sb,Mb,Tb,Ab,Eb,Cb,Rb,Ib,Pb,Db,Lb,kb,Ub,Nb,zb,Fb,Bb,Ob,Vb,Gb,Hb,Wb,qb,Xb,Yb,Zb,jb,$b,Kb,Jb,Qb,t_,e_,i_,n_,s_,r_,o_,a_,l_,c_,h_,u_,f_,d_,p_,m_,g_,x_,v_,y_,b_,__,w_,S_,M_,T_,A_,E_,C_,R_,I_,P_,D_,L_,k_,U_,N_,z_,F_,Se,Nt,Qn,Ah,Lr,B_,ko,mm,Nr,id,gm,nd,sd,rd,od,Ur,Lo,xm,X_,Rh,Bm,_m,Om,Vm,Gm,wm,Sm,Mm,Tm,Am,ld,cd,hd,ad,Uo,Hw,Ww,Rm,Ch,Qw,tS,iS,hS,fd,dd,xS,_S,wS,MS,CS,RS,pd,md,kr,IS,Ih,fe=me(()=>{ed();ed();o3=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,a3=`#ifdef USE_ALPHAHASH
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
#endif`,l3=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,c3=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,h3=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,u3=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,f3=`#ifdef USE_AOMAP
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
#endif`,d3=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,p3=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,m3=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,g3=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,x3=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,v3=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,y3=`#ifdef USE_IRIDESCENCE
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
#endif`,b3=`#ifdef USE_BUMPMAP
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
#endif`,_3=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,w3=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,S3=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,M3=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,T3=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,A3=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,E3=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,C3=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,R3=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,I3=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,P3=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,D3=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,L3=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,k3=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,U3=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,N3="gl_FragColor = linearToOutputTexel( gl_FragColor );",z3=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,F3=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,B3=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,O3=`#ifdef USE_ENVMAP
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
#endif`,V3=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,G3=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,H3=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,W3=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,q3=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,X3=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Y3=`#ifdef USE_GRADIENTMAP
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
}`,Z3=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,j3=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,K3=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,J3=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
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
	#endif
#endif`,Q3=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,tb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,eb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ib=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,nb=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,sb=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
	vec3 f0 = material.specularColor;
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,rb=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,ob=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,ab=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ub=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,fb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,db=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,pb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,mb=`#if defined( USE_POINTS_UV )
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
#endif`,gb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,yb=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,bb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_b=`#ifdef USE_MORPHTARGETS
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
#endif`,wb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Mb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Tb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ab=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Eb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Cb=`#ifdef USE_NORMALMAP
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
#endif`,Rb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ib=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Pb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Db=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Lb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,kb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Ub=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Nb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Fb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Bb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ob=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vb=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Gb=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,Hb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Wb=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,qb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xb=`#ifdef USE_SKINNING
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
#endif`,Yb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Zb=`#ifdef USE_SKINNING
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
#endif`,jb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$b=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Kb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Jb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Qb=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,t_=`#ifdef USE_TRANSMISSION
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
#endif`,e_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,n_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,r_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,o_=`uniform sampler2D t2D;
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
}`,a_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,l_=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,c_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,h_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,u_=`#include <common>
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
}`,f_=`#if DEPTH_PACKING == 3200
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
}`,d_=`#define DISTANCE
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
}`,p_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,m_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,g_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,x_=`uniform float scale;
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
}`,v_=`uniform vec3 diffuse;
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
}`,y_=`#include <common>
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
}`,b_=`uniform vec3 diffuse;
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
}`,__=`#define LAMBERT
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
}`,w_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,S_=`#define MATCAP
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
}`,M_=`#define MATCAP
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
}`,T_=`#define NORMAL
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
}`,A_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,E_=`#define PHONG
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
}`,C_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,R_=`#define STANDARD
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
}`,I_=`#define STANDARD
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
#include <packing>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,P_=`#define TOON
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
}`,D_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,L_=`uniform float size;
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
}`,k_=`uniform vec3 diffuse;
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
}`,U_=`#include <common>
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
}`,N_=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,z_=`uniform float rotation;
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
}`,F_=`uniform vec3 diffuse;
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
}`,Se={alphahash_fragment:o3,alphahash_pars_fragment:a3,alphamap_fragment:l3,alphamap_pars_fragment:c3,alphatest_fragment:h3,alphatest_pars_fragment:u3,aomap_fragment:f3,aomap_pars_fragment:d3,batching_pars_vertex:p3,batching_vertex:m3,begin_vertex:g3,beginnormal_vertex:x3,bsdfs:v3,iridescence_fragment:y3,bumpmap_pars_fragment:b3,clipping_planes_fragment:_3,clipping_planes_pars_fragment:w3,clipping_planes_pars_vertex:S3,clipping_planes_vertex:M3,color_fragment:T3,color_pars_fragment:A3,color_pars_vertex:E3,color_vertex:C3,common:R3,cube_uv_reflection_fragment:I3,defaultnormal_vertex:P3,displacementmap_pars_vertex:D3,displacementmap_vertex:L3,emissivemap_fragment:k3,emissivemap_pars_fragment:U3,colorspace_fragment:N3,colorspace_pars_fragment:z3,envmap_fragment:F3,envmap_common_pars_fragment:B3,envmap_pars_fragment:O3,envmap_pars_vertex:V3,envmap_physical_pars_fragment:J3,envmap_vertex:G3,fog_vertex:H3,fog_pars_vertex:W3,fog_fragment:q3,fog_pars_fragment:X3,gradientmap_pars_fragment:Y3,lightmap_pars_fragment:Z3,lights_lambert_fragment:j3,lights_lambert_pars_fragment:$3,lights_pars_begin:K3,lights_toon_fragment:Q3,lights_toon_pars_fragment:tb,lights_phong_fragment:eb,lights_phong_pars_fragment:ib,lights_physical_fragment:nb,lights_physical_pars_fragment:sb,lights_fragment_begin:rb,lights_fragment_maps:ob,lights_fragment_end:ab,logdepthbuf_fragment:lb,logdepthbuf_pars_fragment:cb,logdepthbuf_pars_vertex:hb,logdepthbuf_vertex:ub,map_fragment:fb,map_pars_fragment:db,map_particle_fragment:pb,map_particle_pars_fragment:mb,metalnessmap_fragment:gb,metalnessmap_pars_fragment:xb,morphinstance_vertex:vb,morphcolor_vertex:yb,morphnormal_vertex:bb,morphtarget_pars_vertex:_b,morphtarget_vertex:wb,normal_fragment_begin:Sb,normal_fragment_maps:Mb,normal_pars_fragment:Tb,normal_pars_vertex:Ab,normal_vertex:Eb,normalmap_pars_fragment:Cb,clearcoat_normal_fragment_begin:Rb,clearcoat_normal_fragment_maps:Ib,clearcoat_pars_fragment:Pb,iridescence_pars_fragment:Db,opaque_fragment:Lb,packing:kb,premultiplied_alpha_fragment:Ub,project_vertex:Nb,dithering_fragment:zb,dithering_pars_fragment:Fb,roughnessmap_fragment:Bb,roughnessmap_pars_fragment:Ob,shadowmap_pars_fragment:Vb,shadowmap_pars_vertex:Gb,shadowmap_vertex:Hb,shadowmask_pars_fragment:Wb,skinbase_vertex:qb,skinning_pars_vertex:Xb,skinning_vertex:Yb,skinnormal_vertex:Zb,specularmap_fragment:jb,specularmap_pars_fragment:$b,tonemapping_fragment:Kb,tonemapping_pars_fragment:Jb,transmission_fragment:Qb,transmission_pars_fragment:t_,uv_pars_fragment:e_,uv_pars_vertex:i_,uv_vertex:n_,worldpos_vertex:s_,background_vert:r_,background_frag:o_,backgroundCube_vert:a_,backgroundCube_frag:l_,cube_vert:c_,cube_frag:h_,depth_vert:u_,depth_frag:f_,distanceRGBA_vert:d_,distanceRGBA_frag:p_,equirect_vert:m_,equirect_frag:g_,linedashed_vert:x_,linedashed_frag:v_,meshbasic_vert:y_,meshbasic_frag:b_,meshlambert_vert:__,meshlambert_frag:w_,meshmatcap_vert:S_,meshmatcap_frag:M_,meshnormal_vert:T_,meshnormal_frag:A_,meshphong_vert:E_,meshphong_frag:C_,meshphysical_vert:R_,meshphysical_frag:I_,meshtoon_vert:P_,meshtoon_frag:D_,points_vert:L_,points_frag:k_,shadow_vert:U_,shadow_frag:N_,sprite_vert:z_,sprite_frag:F_},Nt={common:{diffuse:{value:new ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ye},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ye}},envmap:{envMap:{value:null},envMapRotation:{value:new ye},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ye},normalScale:{value:new Ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0},uvTransform:{value:new ye}},sprite:{diffuse:{value:new ge(16777215)},opacity:{value:1},center:{value:new Ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ye},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0}}},Qn={basic:{uniforms:Bi([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.fog]),vertexShader:Se.meshbasic_vert,fragmentShader:Se.meshbasic_frag},lambert:{uniforms:Bi([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new ge(0)}}]),vertexShader:Se.meshlambert_vert,fragmentShader:Se.meshlambert_frag},phong:{uniforms:Bi([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new ge(0)},specular:{value:new ge(1118481)},shininess:{value:30}}]),vertexShader:Se.meshphong_vert,fragmentShader:Se.meshphong_frag},standard:{uniforms:Bi([Nt.common,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.roughnessmap,Nt.metalnessmap,Nt.fog,Nt.lights,{emissive:{value:new ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Se.meshphysical_vert,fragmentShader:Se.meshphysical_frag},toon:{uniforms:Bi([Nt.common,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.gradientmap,Nt.fog,Nt.lights,{emissive:{value:new ge(0)}}]),vertexShader:Se.meshtoon_vert,fragmentShader:Se.meshtoon_frag},matcap:{uniforms:Bi([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,{matcap:{value:null}}]),vertexShader:Se.meshmatcap_vert,fragmentShader:Se.meshmatcap_frag},points:{uniforms:Bi([Nt.points,Nt.fog]),vertexShader:Se.points_vert,fragmentShader:Se.points_frag},dashed:{uniforms:Bi([Nt.common,Nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Se.linedashed_vert,fragmentShader:Se.linedashed_frag},depth:{uniforms:Bi([Nt.common,Nt.displacementmap]),vertexShader:Se.depth_vert,fragmentShader:Se.depth_frag},normal:{uniforms:Bi([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,{opacity:{value:1}}]),vertexShader:Se.meshnormal_vert,fragmentShader:Se.meshnormal_frag},sprite:{uniforms:Bi([Nt.sprite,Nt.fog]),vertexShader:Se.sprite_vert,fragmentShader:Se.sprite_frag},background:{uniforms:{uvTransform:{value:new ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Se.background_vert,fragmentShader:Se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ye}},vertexShader:Se.backgroundCube_vert,fragmentShader:Se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Se.cube_vert,fragmentShader:Se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Se.equirect_vert,fragmentShader:Se.equirect_frag},distanceRGBA:{uniforms:Bi([Nt.common,Nt.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Se.distanceRGBA_vert,fragmentShader:Se.distanceRGBA_frag},shadow:{uniforms:Bi([Nt.lights,Nt.fog,{color:{value:new ge(0)},opacity:{value:1}}]),vertexShader:Se.shadow_vert,fragmentShader:Se.shadow_frag}};Qn.physical={uniforms:Bi([Qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ye},clearcoatNormalScale:{value:new Ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ye},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ye},sheen:{value:0},sheenColor:{value:new ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ye},transmissionSamplerSize:{value:new Ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ye},attenuationDistance:{value:0},attenuationColor:{value:new ge(0)},specularColor:{value:new ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ye},anisotropyVector:{value:new Ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ye}}]),vertexShader:Se.meshphysical_vert,fragmentShader:Se.meshphysical_frag};Ah={r:0,b:0,g:0},Lr=new Ii,B_=new ue;ko=4,mm=[.125,.215,.35,.446,.526,.582],Nr=20,id=new Ms,gm=new ge,nd=null,sd=0,rd=0,od=!1,Ur=(1+Math.sqrt(5))/2,Lo=1/Ur,xm=[new G(-Ur,Lo,0),new G(Ur,Lo,0),new G(-Lo,0,Ur),new G(Lo,0,Ur),new G(0,Ur,-Lo),new G(0,Ur,Lo),new G(-1,1,-1),new G(1,1,-1),new G(-1,1,1),new G(1,1,1)],X_=new G,Rh=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,n=100,r={}){let{size:o=256,position:a=X_}=r;nd=this._renderer.getRenderTarget(),sd=this._renderer.getActiveCubeFace(),rd=this._renderer.getActiveMipmapLevel(),od=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,n,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ym(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(nd,sd,rd),this._renderer.xr.enabled=od,t.scissorTest=!1,Eh(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ir||t.mapping===Pr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),nd=this._renderer.getRenderTarget(),sd=this._renderer.getActiveCubeFace(),rd=this._renderer.getActiveMipmapLevel(),od=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Pe,minFilter:Pe,generateMipmaps:!1,type:Fi,format:Qi,colorSpace:_r,depthBuffer:!1},n=vm(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=vm(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Y_(r)),this._blurMaterial=Z_(r,t,e)}return n}_compileMaterial(t){let e=new xe(this._lodPlanes[0],t);this._renderer.compile(e,id)}_sceneToCubeUV(t,e,i,n,r){let l=new pi(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,u=f.toneMapping;f.getClearColor(gm),f.toneMapping=As,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(n),f.clearDepth(),f.setRenderTarget(null));let x=new Ze({name:"PMREM.Background",side:Pi,depthWrite:!1,depthTest:!1}),g=new xe(new ri,x),m=!1,v=t.background;v?v.isColor&&(x.color.copy(v),t.background=null,m=!0):(x.color.copy(gm),m=!0);for(let b=0;b<6;b++){let _=b%3;_===0?(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[b],r.y,r.z)):_===1?(l.up.set(0,0,c[b]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[b],r.z)):(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[b]));let T=this._cubeSize;Eh(n,_*T,b>2?T:0,T,T),f.setRenderTarget(n),m&&f.render(g,l),f.render(t,l)}g.geometry.dispose(),g.material.dispose(),f.toneMapping=u,f.autoClear=d,t.background=v}_textureToCubeUV(t,e){let i=this._renderer,n=t.mapping===Ir||t.mapping===Pr;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=bm()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ym());let r=n?this._cubemapMaterial:this._equirectMaterial,o=new xe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Eh(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,id)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let n=this._lodPlanes.length;for(let r=1;r<n;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=xm[(n-r-1)%xm.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,n,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,n,"latitudinal",r),this._halfBlur(o,t,i,i,n,"longitudinal",r)}_halfBlur(t,e,i,n,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new xe(this._lodPlanes[n],c),d=c.uniforms,u=this._sizeLods[i]-1,p=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*Nr-1),x=r/p,g=isFinite(r)?1+Math.floor(h*x):Nr;g>Nr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Nr}`);let m=[],v=0;for(let M=0;M<Nr;++M){let A=M/x,S=Math.exp(-A*A/2);m.push(S),M===0?v+=S:M<g&&(v+=2*S)}for(let M=0;M<m.length;M++)m[M]=m[M]/v;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:b}=this;d.dTheta.value=p,d.mipInt.value=b-i;let _=this._sizeLods[n],T=3*_*(n>b-ko?n-b+ko:0),y=4*(this._cubeSize-_);Eh(e,T,y,3*_,2*_),l.setRenderTarget(e),l.render(f,id)}};Bm=new zi,_m=new ws(1,1),Om=new ga,Vm=new bo,Gm=new _a,wm=[],Sm=[],Mm=new Float32Array(16),Tm=new Float32Array(9),Am=new Float32Array(4);ld=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=_w(e.type)}},cd=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Vw(e.type)}},hd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,o=n.length;r!==o;++r){let a=n[r];a.setValue(t,e[a.id],i)}}},ad=/(\w+)(\])?(\[|\.)?/g;Uo=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let r=t.getActiveUniform(e,n),o=t.getUniformLocation(e,r.name);Gw(r,o,this)}}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let o=t[n];o.id in e&&i.push(o)}return i}};Hw=37297,Ww=0;Rm=new ye;Ch=new G;Qw=/^[ \t]*#include +<([\w\d./]+)>/gm;tS=new Map;iS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;hS=0,fd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,n=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(n)===!1&&(o.add(n),n.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new dd(t),e.set(t,i)),i}},dd=class{constructor(t){this.id=hS++,this.code=t,this.usedTimes=0}};xS=0;_S=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,wS=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;MS={[kc]:Uc,[Nc]:Bc,[zc]:Oc,[br]:Fc,[Uc]:kc,[Bc]:Nc,[Oc]:zc,[Fc]:br};CS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,RS=`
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

}`,pd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Ta(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new De({vertexShader:CS,fragmentShader:RS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new xe(new Oe(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},md=class extends vs{constructor(t,e){super();let i=this,n=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,d=null,u=null,p=null,x=typeof XRWebGLBinding<"u",g=new pd,m={},v=e.getContextAttributes(),b=null,_=null,T=[],y=[],M=new Ot,A=null,S=new pi;S.viewport=new Ie;let w=new pi;w.viewport=new Ie;let E=[S,w],C=new Dc,R=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let X=T[B];return X===void 0&&(X=new wo,T[B]=X),X.getTargetRaySpace()},this.getControllerGrip=function(B){let X=T[B];return X===void 0&&(X=new wo,T[B]=X),X.getGripSpace()},this.getHand=function(B){let X=T[B];return X===void 0&&(X=new wo,T[B]=X),X.getHandSpace()};function D(B){let X=y.indexOf(B.inputSource);if(X===-1)return;let ht=T[X];ht!==void 0&&(ht.update(B.inputSource,B.frame,c||o),ht.dispatchEvent({type:B.type,data:B.inputSource}))}function k(){n.removeEventListener("select",D),n.removeEventListener("selectstart",D),n.removeEventListener("selectend",D),n.removeEventListener("squeeze",D),n.removeEventListener("squeezestart",D),n.removeEventListener("squeezeend",D),n.removeEventListener("end",k),n.removeEventListener("inputsourceschange",O);for(let B=0;B<T.length;B++){let X=y[B];X!==null&&(y[B]=null,T[B].disconnect(X))}R=null,P=null,g.reset();for(let B in m)delete m[B];t.setRenderTarget(b),u=null,d=null,f=null,n=null,_=null,j.stop(),i.isPresenting=!1,t.setPixelRatio(A),t.setSize(M.width,M.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){a=B,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(B){c=B},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(n,e)),f},this.getFrame=function(){return p},this.getSession=function(){return n},this.setSession=async function(B){if(n=B,n!==null){if(b=t.getRenderTarget(),n.addEventListener("select",D),n.addEventListener("selectstart",D),n.addEventListener("selectend",D),n.addEventListener("squeeze",D),n.addEventListener("squeezestart",D),n.addEventListener("squeezeend",D),n.addEventListener("end",k),n.addEventListener("inputsourceschange",O),v.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(M),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ht=null,yt=null,mt=null;v.depth&&(mt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=v.stencil?Do:go,yt=v.stencil?Po:Cn);let gt={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(gt),n.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new mi(d.textureWidth,d.textureHeight,{format:Qi,type:hi,depthTexture:new ws(d.textureWidth,d.textureHeight,yt,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let ht={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(n,e,ht),n.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),_=new mi(u.framebufferWidth,u.framebufferHeight,{format:Qi,type:hi,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await n.requestReferenceSpace(a),j.setContext(n),j.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function O(B){for(let X=0;X<B.removed.length;X++){let ht=B.removed[X],yt=y.indexOf(ht);yt>=0&&(y[yt]=null,T[yt].disconnect(ht))}for(let X=0;X<B.added.length;X++){let ht=B.added[X],yt=y.indexOf(ht);if(yt===-1){for(let gt=0;gt<T.length;gt++)if(gt>=y.length){y.push(ht),yt=gt;break}else if(y[gt]===null){y[gt]=ht,yt=gt;break}if(yt===-1)break}let mt=T[yt];mt&&mt.connect(ht)}}let z=new G,W=new G;function F(B,X,ht){z.setFromMatrixPosition(X.matrixWorld),W.setFromMatrixPosition(ht.matrixWorld);let yt=z.distanceTo(W),mt=X.projectionMatrix.elements,gt=ht.projectionMatrix.elements,Vt=mt[14]/(mt[10]-1),U=mt[14]/(mt[10]+1),Tt=(mt[9]+1)/mt[5],vt=(mt[9]-1)/mt[5],xt=(mt[8]-1)/mt[0],ct=(gt[8]+1)/gt[0],ne=Vt*xt,It=Vt*ct,Wt=yt/(-xt+ct),qt=Wt*-xt;if(X.matrixWorld.decompose(B.position,B.quaternion,B.scale),B.translateX(qt),B.translateZ(Wt),B.matrixWorld.compose(B.position,B.quaternion,B.scale),B.matrixWorldInverse.copy(B.matrixWorld).invert(),mt[10]===-1)B.projectionMatrix.copy(X.projectionMatrix),B.projectionMatrixInverse.copy(X.projectionMatrixInverse);else{let Dt=Vt+Wt,N=U+Wt,I=ne-qt,K=It+(yt-qt),dt=Tt*U/N*Dt,_t=vt*U/N*Dt;B.projectionMatrix.makePerspective(I,K,dt,_t,Dt,N),B.projectionMatrixInverse.copy(B.projectionMatrix).invert()}}function V(B,X){X===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(X.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(n===null)return;let X=B.near,ht=B.far;g.texture!==null&&(g.depthNear>0&&(X=g.depthNear),g.depthFar>0&&(ht=g.depthFar)),C.near=w.near=S.near=X,C.far=w.far=S.far=ht,(R!==C.near||P!==C.far)&&(n.updateRenderState({depthNear:C.near,depthFar:C.far}),R=C.near,P=C.far),C.layers.mask=B.layers.mask|6,S.layers.mask=C.layers.mask&3,w.layers.mask=C.layers.mask&5;let yt=B.parent,mt=C.cameras;V(C,yt);for(let gt=0;gt<mt.length;gt++)V(mt[gt],yt);mt.length===2?F(C,S,w):C.projectionMatrix.copy(S.projectionMatrix),it(B,C,yt)};function it(B,X,ht){ht===null?B.matrix.copy(X.matrixWorld):(B.matrix.copy(ht.matrixWorld),B.matrix.invert(),B.matrix.multiply(X.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(X.projectionMatrix),B.projectionMatrixInverse.copy(X.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=ac*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(d===null&&u===null))return l},this.setFoveation=function(B){l=B,d!==null&&(d.fixedFoveation=B),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=B)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(C)},this.getCameraTexture=function(B){return m[B]};let Q=null;function tt(B,X){if(h=X.getViewerPose(c||o),p=X,h!==null){let ht=h.views;u!==null&&(t.setRenderTargetFramebuffer(_,u.framebuffer),t.setRenderTarget(_));let yt=!1;ht.length!==C.cameras.length&&(C.cameras.length=0,yt=!0);for(let U=0;U<ht.length;U++){let Tt=ht[U],vt=null;if(u!==null)vt=u.getViewport(Tt);else{let ct=f.getViewSubImage(d,Tt);vt=ct.viewport,U===0&&(t.setRenderTargetTextures(_,ct.colorTexture,ct.depthStencilTexture),t.setRenderTarget(_))}let xt=E[U];xt===void 0&&(xt=new pi,xt.layers.enable(U),xt.viewport=new Ie,E[U]=xt),xt.matrix.fromArray(Tt.transform.matrix),xt.matrix.decompose(xt.position,xt.quaternion,xt.scale),xt.projectionMatrix.fromArray(Tt.projectionMatrix),xt.projectionMatrixInverse.copy(xt.projectionMatrix).invert(),xt.viewport.set(vt.x,vt.y,vt.width,vt.height),U===0&&(C.matrix.copy(xt.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),yt===!0&&C.cameras.push(xt)}let mt=n.enabledFeatures;if(mt&&mt.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&x){f=i.getBinding();let U=f.getDepthInformation(ht[0]);U&&U.isValid&&U.texture&&g.init(U,n.renderState)}if(mt&&mt.includes("camera-access")&&x){t.state.unbindTexture(),f=i.getBinding();for(let U=0;U<ht.length;U++){let Tt=ht[U].camera;if(Tt){let vt=m[Tt];vt||(vt=new Ta,m[Tt]=vt);let xt=f.getCameraImage(Tt);vt.sourceTexture=xt}}}}for(let ht=0;ht<T.length;ht++){let yt=y[ht],mt=T[ht];yt!==null&&mt!==void 0&&mt.update(yt,X,c||o)}Q&&Q(B,X),X.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:X}),p=null}let j=new Fm;j.setAnimationLoop(tt),this.setAnimationLoop=function(B){Q=B},this.dispose=function(){}}},kr=new Ii,IS=new ue;Ih=class{constructor(t={}){let{canvas:e=rm(),context:i=null,depth:n=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let u;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=i.getContextAttributes().alpha}else u=o;let p=new Uint32Array(4),x=new Int32Array(4),g=null,m=null,v=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=As,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,T=!1;this._outputColorSpace=Ci;let y=0,M=0,A=null,S=-1,w=null,E=new Ie,C=new Ie,R=null,P=new ge(0),D=0,k=e.width,O=e.height,z=1,W=null,F=null,V=new Ie(0,0,k,O),it=new Ie(0,0,k,O),Q=!1,tt=new Xs,j=!1,B=!1,X=new ue,ht=new G,yt=new Ie,mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},gt=!1;function Vt(){return A===null?z:1}let U=i;function Tt(L,$){return e.getContext(L,$)}try{let L={alpha:!0,depth:n,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",kt,!1),e.addEventListener("webglcontextrestored",jt,!1),e.addEventListener("webglcontextcreationerror",Et,!1),U===null){let $="webgl2";if(U=Tt($,L),U===null)throw Tt($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let vt,xt,ct,ne,It,Wt,qt,Dt,N,I,K,dt,_t,ut,Xt,At,Qt,ee,Mt,zt,de,ie,Ft,_e;function Y(){vt=new $_(U),vt.init(),ie=new ES(U,vt),xt=new H_(U,vt,t,ie),ct=new TS(U,vt),xt.reversedDepthBuffer&&d&&ct.buffers.depth.setReversed(!0),ne=new Q_(U),It=new fS,Wt=new AS(U,vt,ct,It,xt,ie,ne),qt=new q_(_),Dt=new j_(_),N=new r3(U),Ft=new V_(U,N),I=new K_(U,N,ne,Ft),K=new ew(U,I,N,ne),Mt=new tw(U,xt,Wt),At=new W_(It),dt=new uS(_,qt,Dt,vt,xt,Ft,At),_t=new PS(_,It),ut=new pS,Xt=new bS(vt),ee=new O_(_,qt,Dt,ct,K,u,l),Qt=new SS(_,K,xt),_e=new DS(U,ne,xt,ct),zt=new G_(U,vt,ne),de=new J_(U,vt,ne),ne.programs=dt.programs,_.capabilities=xt,_.extensions=vt,_.properties=It,_.renderLists=ut,_.shadowMap=Qt,_.state=ct,_.info=ne}Y();let Pt=new md(_,U);this.xr=Pt,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let L=vt.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=vt.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(L){L!==void 0&&(z=L,this.setSize(k,O,!1))},this.getSize=function(L){return L.set(k,O)},this.setSize=function(L,$,ot=!0){if(Pt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=L,O=$,e.width=Math.floor(L*z),e.height=Math.floor($*z),ot===!0&&(e.style.width=L+"px",e.style.height=$+"px"),this.setViewport(0,0,L,$)},this.getDrawingBufferSize=function(L){return L.set(k*z,O*z).floor()},this.setDrawingBufferSize=function(L,$,ot){k=L,O=$,z=ot,e.width=Math.floor(L*ot),e.height=Math.floor($*ot),this.setViewport(0,0,L,$)},this.getCurrentViewport=function(L){return L.copy(E)},this.getViewport=function(L){return L.copy(V)},this.setViewport=function(L,$,ot,at){L.isVector4?V.set(L.x,L.y,L.z,L.w):V.set(L,$,ot,at),ct.viewport(E.copy(V).multiplyScalar(z).round())},this.getScissor=function(L){return L.copy(it)},this.setScissor=function(L,$,ot,at){L.isVector4?it.set(L.x,L.y,L.z,L.w):it.set(L,$,ot,at),ct.scissor(C.copy(it).multiplyScalar(z).round())},this.getScissorTest=function(){return Q},this.setScissorTest=function(L){ct.setScissorTest(Q=L)},this.setOpaqueSort=function(L){W=L},this.setTransparentSort=function(L){F=L},this.getClearColor=function(L){return L.copy(ee.getClearColor())},this.setClearColor=function(){ee.setClearColor(...arguments)},this.getClearAlpha=function(){return ee.getClearAlpha()},this.setClearAlpha=function(){ee.setClearAlpha(...arguments)},this.clear=function(L=!0,$=!0,ot=!0){let at=0;if(L){let J=!1;if(A!==null){let Ct=A.texture.format;J=Ct===$c||Ct===jc||Ct===Zc}if(J){let Ct=A.texture.type,Bt=Ct===hi||Ct===Cn||Ct===Io||Ct===Po||Ct===Xc||Ct===Yc,Jt=ee.getClearColor(),Yt=ee.getClearAlpha(),he=Jt.r,pe=Jt.g,le=Jt.b;Bt?(p[0]=he,p[1]=pe,p[2]=le,p[3]=Yt,U.clearBufferuiv(U.COLOR,0,p)):(x[0]=he,x[1]=pe,x[2]=le,x[3]=Yt,U.clearBufferiv(U.COLOR,0,x))}else at|=U.COLOR_BUFFER_BIT}$&&(at|=U.DEPTH_BUFFER_BIT),ot&&(at|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(at)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",kt,!1),e.removeEventListener("webglcontextrestored",jt,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),ee.dispose(),ut.dispose(),Xt.dispose(),It.dispose(),qt.dispose(),Dt.dispose(),K.dispose(),Ft.dispose(),_e.dispose(),dt.dispose(),Pt.dispose(),Pt.removeEventListener("sessionstart",qn),Pt.removeEventListener("sessionend",k0),fr.stop()};function kt(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function jt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let L=ne.autoReset,$=Qt.enabled,ot=Qt.autoUpdate,at=Qt.needsUpdate,J=Qt.type;Y(),ne.autoReset=L,Qt.enabled=$,Qt.autoUpdate=ot,Qt.needsUpdate=at,Qt.type=J}function Et(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function bt(L){let $=L.target;$.removeEventListener("dispose",bt),te($)}function te(L){be(L),It.remove(L)}function be(L){let $=It.get(L).programs;$!==void 0&&($.forEach(function(ot){dt.releaseProgram(ot)}),L.isShaderMaterial&&dt.releaseShaderCache(L))}this.renderBufferDirect=function(L,$,ot,at,J,Ct){$===null&&($=mt);let Bt=J.isMesh&&J.matrixWorld.determinant()<0,Jt=H2(L,$,ot,at,J);ct.setMaterial(at,Bt);let Yt=ot.index,he=1;if(at.wireframe===!0){if(Yt=I.getWireframeAttribute(ot),Yt===void 0)return;he=2}let pe=ot.drawRange,le=ot.attributes.position,Ee=pe.start*he,Ye=(pe.start+pe.count)*he;Ct!==null&&(Ee=Math.max(Ee,Ct.start*he),Ye=Math.min(Ye,(Ct.start+Ct.count)*he)),Yt!==null?(Ee=Math.max(Ee,0),Ye=Math.min(Ye,Yt.count)):le!=null&&(Ee=Math.max(Ee,0),Ye=Math.min(Ye,le.count));let ai=Ye-Ee;if(ai<0||ai===1/0)return;Ft.setup(J,at,Jt,ot,Yt);let ti,Ke=zt;if(Yt!==null&&(ti=N.get(Yt),Ke=de,Ke.setIndex(ti)),J.isMesh)at.wireframe===!0?(ct.setLineWidth(at.wireframeLinewidth*Vt()),Ke.setMode(U.LINES)):Ke.setMode(U.TRIANGLES);else if(J.isLine){let ce=at.linewidth;ce===void 0&&(ce=1),ct.setLineWidth(ce*Vt()),J.isLineSegments?Ke.setMode(U.LINES):J.isLineLoop?Ke.setMode(U.LINE_LOOP):Ke.setMode(U.LINE_STRIP)}else J.isPoints?Ke.setMode(U.POINTS):J.isSprite&&Ke.setMode(U.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)vo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ke.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(vt.get("WEBGL_multi_draw"))Ke.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let ce=J._multiDrawStarts,ii=J._multiDrawCounts,Fe=J._multiDrawCount,sn=Yt?N.get(Yt).bytesPerElement:1,jr=It.get(at).currentProgram.getUniforms();for(let rn=0;rn<Fe;rn++)jr.setValue(U,"_gl_DrawID",rn),Ke.render(ce[rn]/sn,ii[rn])}else if(J.isInstancedMesh)Ke.renderInstances(Ee,ai,J.count);else if(ot.isInstancedBufferGeometry){let ce=ot._maxInstanceCount!==void 0?ot._maxInstanceCount:1/0,ii=Math.min(ot.instanceCount,ce);Ke.renderInstances(Ee,ai,ii)}else Ke.render(Ee,ai)};function Je(L,$,ot){L.transparent===!0&&L.side===Lt&&L.forceSinglePass===!1?(L.side=Pi,L.needsUpdate=!0,Ml(L,$,ot),L.side=Ui,L.needsUpdate=!0,Ml(L,$,ot),L.side=Lt):Ml(L,$,ot)}this.compile=function(L,$,ot=null){ot===null&&(ot=L),m=Xt.get(ot),m.init($),b.push(m),ot.traverseVisible(function(J){J.isLight&&J.layers.test($.layers)&&(m.pushLight(J),J.castShadow&&m.pushShadow(J))}),L!==ot&&L.traverseVisible(function(J){J.isLight&&J.layers.test($.layers)&&(m.pushLight(J),J.castShadow&&m.pushShadow(J))}),m.setupLights();let at=new Set;return L.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let Ct=J.material;if(Ct)if(Array.isArray(Ct))for(let Bt=0;Bt<Ct.length;Bt++){let Jt=Ct[Bt];Je(Jt,ot,J),at.add(Jt)}else Je(Ct,ot,J),at.add(Ct)}),m=b.pop(),at},this.compileAsync=function(L,$,ot=null){let at=this.compile(L,$,ot);return new Promise(J=>{function Ct(){if(at.forEach(function(Bt){It.get(Bt).currentProgram.isReady()&&at.delete(Bt)}),at.size===0){J(L);return}setTimeout(Ct,10)}vt.get("KHR_parallel_shader_compile")!==null?Ct():setTimeout(Ct,10)})};let He=null;function cs(L){He&&He(L)}function qn(){fr.stop()}function k0(){fr.start()}let fr=new Fm;fr.setAnimationLoop(cs),typeof self<"u"&&fr.setContext(self),this.setAnimationLoop=function(L){He=L,Pt.setAnimationLoop(L),L===null?fr.stop():fr.start()},Pt.addEventListener("sessionstart",qn),Pt.addEventListener("sessionend",k0),this.render=function(L,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),Pt.enabled===!0&&Pt.isPresenting===!0&&(Pt.cameraAutoUpdate===!0&&Pt.updateCamera($),$=Pt.getCamera()),L.isScene===!0&&L.onBeforeRender(_,L,$,A),m=Xt.get(L,b.length),m.init($),b.push(m),X.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),tt.setFromProjectionMatrix(X,zn,$.reversedDepth),B=this.localClippingEnabled,j=At.init(this.clippingPlanes,B),g=ut.get(L,v.length),g.init(),v.push(g),Pt.enabled===!0&&Pt.isPresenting===!0){let Ct=_.xr.getDepthSensingMesh();Ct!==null&&Yu(Ct,$,-1/0,_.sortObjects)}Yu(L,$,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(W,F),gt=Pt.enabled===!1||Pt.isPresenting===!1||Pt.hasDepthSensing()===!1,gt&&ee.addToRenderList(g,L),this.info.render.frame++,j===!0&&At.beginShadows();let ot=m.state.shadowsArray;Qt.render(ot,L,$),j===!0&&At.endShadows(),this.info.autoReset===!0&&this.info.reset();let at=g.opaque,J=g.transmissive;if(m.setupLights(),$.isArrayCamera){let Ct=$.cameras;if(J.length>0)for(let Bt=0,Jt=Ct.length;Bt<Jt;Bt++){let Yt=Ct[Bt];N0(at,J,L,Yt)}gt&&ee.render(L);for(let Bt=0,Jt=Ct.length;Bt<Jt;Bt++){let Yt=Ct[Bt];U0(g,L,Yt,Yt.viewport)}}else J.length>0&&N0(at,J,L,$),gt&&ee.render(L),U0(g,L,$);A!==null&&M===0&&(Wt.updateMultisampleRenderTarget(A),Wt.updateRenderTargetMipmap(A)),L.isScene===!0&&L.onAfterRender(_,L,$),Ft.resetDefaultState(),S=-1,w=null,b.pop(),b.length>0?(m=b[b.length-1],j===!0&&At.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,v.pop(),v.length>0?g=v[v.length-1]:g=null};function Yu(L,$,ot,at){if(L.visible===!1)return;if(L.layers.test($.layers)){if(L.isGroup)ot=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update($);else if(L.isLight)m.pushLight(L),L.castShadow&&m.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||tt.intersectsSprite(L)){at&&yt.setFromMatrixPosition(L.matrixWorld).applyMatrix4(X);let Bt=K.update(L),Jt=L.material;Jt.visible&&g.push(L,Bt,Jt,ot,yt.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||tt.intersectsObject(L))){let Bt=K.update(L),Jt=L.material;if(at&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),yt.copy(L.boundingSphere.center)):(Bt.boundingSphere===null&&Bt.computeBoundingSphere(),yt.copy(Bt.boundingSphere.center)),yt.applyMatrix4(L.matrixWorld).applyMatrix4(X)),Array.isArray(Jt)){let Yt=Bt.groups;for(let he=0,pe=Yt.length;he<pe;he++){let le=Yt[he],Ee=Jt[le.materialIndex];Ee&&Ee.visible&&g.push(L,Bt,Ee,ot,yt.z,le)}}else Jt.visible&&g.push(L,Bt,Jt,ot,yt.z,null)}}let Ct=L.children;for(let Bt=0,Jt=Ct.length;Bt<Jt;Bt++)Yu(Ct[Bt],$,ot,at)}function U0(L,$,ot,at){let J=L.opaque,Ct=L.transmissive,Bt=L.transparent;m.setupLightsView(ot),j===!0&&At.setGlobalState(_.clippingPlanes,ot),at&&ct.viewport(E.copy(at)),J.length>0&&Sl(J,$,ot),Ct.length>0&&Sl(Ct,$,ot),Bt.length>0&&Sl(Bt,$,ot),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function N0(L,$,ot,at){if((ot.isScene===!0?ot.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[at.id]===void 0&&(m.state.transmissionRenderTarget[at.id]=new mi(1,1,{generateMipmaps:!0,type:vt.has("EXT_color_buffer_half_float")||vt.has("EXT_color_buffer_float")?Fi:hi,minFilter:xi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ue.workingColorSpace}));let Ct=m.state.transmissionRenderTarget[at.id],Bt=at.viewport||E;Ct.setSize(Bt.z*_.transmissionResolutionScale,Bt.w*_.transmissionResolutionScale);let Jt=_.getRenderTarget(),Yt=_.getActiveCubeFace(),he=_.getActiveMipmapLevel();_.setRenderTarget(Ct),_.getClearColor(P),D=_.getClearAlpha(),D<1&&_.setClearColor(16777215,.5),_.clear(),gt&&ee.render(ot);let pe=_.toneMapping;_.toneMapping=As;let le=at.viewport;if(at.viewport!==void 0&&(at.viewport=void 0),m.setupLightsView(at),j===!0&&At.setGlobalState(_.clippingPlanes,at),Sl(L,ot,at),Wt.updateMultisampleRenderTarget(Ct),Wt.updateRenderTargetMipmap(Ct),vt.has("WEBGL_multisampled_render_to_texture")===!1){let Ee=!1;for(let Ye=0,ai=$.length;Ye<ai;Ye++){let ti=$[Ye],Ke=ti.object,ce=ti.geometry,ii=ti.material,Fe=ti.group;if(ii.side===Lt&&Ke.layers.test(at.layers)){let sn=ii.side;ii.side=Pi,ii.needsUpdate=!0,z0(Ke,ot,at,ce,ii,Fe),ii.side=sn,ii.needsUpdate=!0,Ee=!0}}Ee===!0&&(Wt.updateMultisampleRenderTarget(Ct),Wt.updateRenderTargetMipmap(Ct))}_.setRenderTarget(Jt,Yt,he),_.setClearColor(P,D),le!==void 0&&(at.viewport=le),_.toneMapping=pe}function Sl(L,$,ot){let at=$.isScene===!0?$.overrideMaterial:null;for(let J=0,Ct=L.length;J<Ct;J++){let Bt=L[J],Jt=Bt.object,Yt=Bt.geometry,he=Bt.group,pe=Bt.material;pe.allowOverride===!0&&at!==null&&(pe=at),Jt.layers.test(ot.layers)&&z0(Jt,$,ot,Yt,pe,he)}}function z0(L,$,ot,at,J,Ct){L.onBeforeRender(_,$,ot,at,J,Ct),L.modelViewMatrix.multiplyMatrices(ot.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),J.onBeforeRender(_,$,ot,at,L,Ct),J.transparent===!0&&J.side===Lt&&J.forceSinglePass===!1?(J.side=Pi,J.needsUpdate=!0,_.renderBufferDirect(ot,$,at,J,L,Ct),J.side=Ui,J.needsUpdate=!0,_.renderBufferDirect(ot,$,at,J,L,Ct),J.side=Lt):_.renderBufferDirect(ot,$,at,J,L,Ct),L.onAfterRender(_,$,ot,at,J,Ct)}function Ml(L,$,ot){$.isScene!==!0&&($=mt);let at=It.get(L),J=m.state.lights,Ct=m.state.shadowsArray,Bt=J.state.version,Jt=dt.getParameters(L,J.state,Ct,$,ot),Yt=dt.getProgramCacheKey(Jt),he=at.programs;at.environment=L.isMeshStandardMaterial?$.environment:null,at.fog=$.fog,at.envMap=(L.isMeshStandardMaterial?Dt:qt).get(L.envMap||at.environment),at.envMapRotation=at.environment!==null&&L.envMap===null?$.environmentRotation:L.envMapRotation,he===void 0&&(L.addEventListener("dispose",bt),he=new Map,at.programs=he);let pe=he.get(Yt);if(pe!==void 0){if(at.currentProgram===pe&&at.lightsStateVersion===Bt)return B0(L,Jt),pe}else Jt.uniforms=dt.getUniforms(L),L.onBeforeCompile(Jt,_),pe=dt.acquireProgram(Jt,Yt),he.set(Yt,pe),at.uniforms=Jt.uniforms;let le=at.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(le.clippingPlanes=At.uniform),B0(L,Jt),at.needsLights=q2(L),at.lightsStateVersion=Bt,at.needsLights&&(le.ambientLightColor.value=J.state.ambient,le.lightProbe.value=J.state.probe,le.directionalLights.value=J.state.directional,le.directionalLightShadows.value=J.state.directionalShadow,le.spotLights.value=J.state.spot,le.spotLightShadows.value=J.state.spotShadow,le.rectAreaLights.value=J.state.rectArea,le.ltc_1.value=J.state.rectAreaLTC1,le.ltc_2.value=J.state.rectAreaLTC2,le.pointLights.value=J.state.point,le.pointLightShadows.value=J.state.pointShadow,le.hemisphereLights.value=J.state.hemi,le.directionalShadowMap.value=J.state.directionalShadowMap,le.directionalShadowMatrix.value=J.state.directionalShadowMatrix,le.spotShadowMap.value=J.state.spotShadowMap,le.spotLightMatrix.value=J.state.spotLightMatrix,le.spotLightMap.value=J.state.spotLightMap,le.pointShadowMap.value=J.state.pointShadowMap,le.pointShadowMatrix.value=J.state.pointShadowMatrix),at.currentProgram=pe,at.uniformsList=null,pe}function F0(L){if(L.uniformsList===null){let $=L.currentProgram.getUniforms();L.uniformsList=Uo.seqWithValue($.seq,L.uniforms)}return L.uniformsList}function B0(L,$){let ot=It.get(L);ot.outputColorSpace=$.outputColorSpace,ot.batching=$.batching,ot.batchingColor=$.batchingColor,ot.instancing=$.instancing,ot.instancingColor=$.instancingColor,ot.instancingMorph=$.instancingMorph,ot.skinning=$.skinning,ot.morphTargets=$.morphTargets,ot.morphNormals=$.morphNormals,ot.morphColors=$.morphColors,ot.morphTargetsCount=$.morphTargetsCount,ot.numClippingPlanes=$.numClippingPlanes,ot.numIntersection=$.numClipIntersection,ot.vertexAlphas=$.vertexAlphas,ot.vertexTangents=$.vertexTangents,ot.toneMapping=$.toneMapping}function H2(L,$,ot,at,J){$.isScene!==!0&&($=mt),Wt.resetTextureUnits();let Ct=$.fog,Bt=at.isMeshStandardMaterial?$.environment:null,Jt=A===null?_.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:_r,Yt=(at.isMeshStandardMaterial?Dt:qt).get(at.envMap||Bt),he=at.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,pe=!!ot.attributes.tangent&&(!!at.normalMap||at.anisotropy>0),le=!!ot.morphAttributes.position,Ee=!!ot.morphAttributes.normal,Ye=!!ot.morphAttributes.color,ai=As;at.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(ai=_.toneMapping);let ti=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,Ke=ti!==void 0?ti.length:0,ce=It.get(at),ii=m.state.lights;if(j===!0&&(B===!0||L!==w)){let Oi=L===w&&at.id===S;At.setState(at,L,Oi)}let Fe=!1;at.version===ce.__version?(ce.needsLights&&ce.lightsStateVersion!==ii.state.version||ce.outputColorSpace!==Jt||J.isBatchedMesh&&ce.batching===!1||!J.isBatchedMesh&&ce.batching===!0||J.isBatchedMesh&&ce.batchingColor===!0&&J.colorTexture===null||J.isBatchedMesh&&ce.batchingColor===!1&&J.colorTexture!==null||J.isInstancedMesh&&ce.instancing===!1||!J.isInstancedMesh&&ce.instancing===!0||J.isSkinnedMesh&&ce.skinning===!1||!J.isSkinnedMesh&&ce.skinning===!0||J.isInstancedMesh&&ce.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&ce.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&ce.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&ce.instancingMorph===!1&&J.morphTexture!==null||ce.envMap!==Yt||at.fog===!0&&ce.fog!==Ct||ce.numClippingPlanes!==void 0&&(ce.numClippingPlanes!==At.numPlanes||ce.numIntersection!==At.numIntersection)||ce.vertexAlphas!==he||ce.vertexTangents!==pe||ce.morphTargets!==le||ce.morphNormals!==Ee||ce.morphColors!==Ye||ce.toneMapping!==ai||ce.morphTargetsCount!==Ke)&&(Fe=!0):(Fe=!0,ce.__version=at.version);let sn=ce.currentProgram;Fe===!0&&(sn=Ml(at,$,J));let jr=!1,rn=!1,Jo=!1,ni=sn.getUniforms(),yn=ce.uniforms;if(ct.useProgram(sn.program)&&(jr=!0,rn=!0,Jo=!0),at.id!==S&&(S=at.id,rn=!0),jr||w!==L){ct.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),ni.setValue(U,"projectionMatrix",L.projectionMatrix),ni.setValue(U,"viewMatrix",L.matrixWorldInverse);let Zi=ni.map.cameraPosition;Zi!==void 0&&Zi.setValue(U,ht.setFromMatrixPosition(L.matrixWorld)),xt.logarithmicDepthBuffer&&ni.setValue(U,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(at.isMeshPhongMaterial||at.isMeshToonMaterial||at.isMeshLambertMaterial||at.isMeshBasicMaterial||at.isMeshStandardMaterial||at.isShaderMaterial)&&ni.setValue(U,"isOrthographic",L.isOrthographicCamera===!0),w!==L&&(w=L,rn=!0,Jo=!0)}if(J.isSkinnedMesh){ni.setOptional(U,J,"bindMatrix"),ni.setOptional(U,J,"bindMatrixInverse");let Oi=J.skeleton;Oi&&(Oi.boneTexture===null&&Oi.computeBoneTexture(),ni.setValue(U,"boneTexture",Oi.boneTexture,Wt))}J.isBatchedMesh&&(ni.setOptional(U,J,"batchingTexture"),ni.setValue(U,"batchingTexture",J._matricesTexture,Wt),ni.setOptional(U,J,"batchingIdTexture"),ni.setValue(U,"batchingIdTexture",J._indirectTexture,Wt),ni.setOptional(U,J,"batchingColorTexture"),J._colorsTexture!==null&&ni.setValue(U,"batchingColorTexture",J._colorsTexture,Wt));let bn=ot.morphAttributes;if((bn.position!==void 0||bn.normal!==void 0||bn.color!==void 0)&&Mt.update(J,ot,sn),(rn||ce.receiveShadow!==J.receiveShadow)&&(ce.receiveShadow=J.receiveShadow,ni.setValue(U,"receiveShadow",J.receiveShadow)),at.isMeshGouraudMaterial&&at.envMap!==null&&(yn.envMap.value=Yt,yn.flipEnvMap.value=Yt.isCubeTexture&&Yt.isRenderTargetTexture===!1?-1:1),at.isMeshStandardMaterial&&at.envMap===null&&$.environment!==null&&(yn.envMapIntensity.value=$.environmentIntensity),rn&&(ni.setValue(U,"toneMappingExposure",_.toneMappingExposure),ce.needsLights&&W2(yn,Jo),Ct&&at.fog===!0&&_t.refreshFogUniforms(yn,Ct),_t.refreshMaterialUniforms(yn,at,z,O,m.state.transmissionRenderTarget[L.id]),Uo.upload(U,F0(ce),yn,Wt)),at.isShaderMaterial&&at.uniformsNeedUpdate===!0&&(Uo.upload(U,F0(ce),yn,Wt),at.uniformsNeedUpdate=!1),at.isSpriteMaterial&&ni.setValue(U,"center",J.center),ni.setValue(U,"modelViewMatrix",J.modelViewMatrix),ni.setValue(U,"normalMatrix",J.normalMatrix),ni.setValue(U,"modelMatrix",J.matrixWorld),at.isShaderMaterial||at.isRawShaderMaterial){let Oi=at.uniformsGroups;for(let Zi=0,Zu=Oi.length;Zi<Zu;Zi++){let dr=Oi[Zi];_e.update(dr,sn),_e.bind(dr,sn)}}return sn}function W2(L,$){L.ambientLightColor.needsUpdate=$,L.lightProbe.needsUpdate=$,L.directionalLights.needsUpdate=$,L.directionalLightShadows.needsUpdate=$,L.pointLights.needsUpdate=$,L.pointLightShadows.needsUpdate=$,L.spotLights.needsUpdate=$,L.spotLightShadows.needsUpdate=$,L.rectAreaLights.needsUpdate=$,L.hemisphereLights.needsUpdate=$}function q2(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return y},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(L,$,ot){let at=It.get(L);at.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,at.__autoAllocateDepthBuffer===!1&&(at.__useRenderToTexture=!1),It.get(L.texture).__webglTexture=$,It.get(L.depthTexture).__webglTexture=at.__autoAllocateDepthBuffer?void 0:ot,at.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,$){let ot=It.get(L);ot.__webglFramebuffer=$,ot.__useDefaultFramebuffer=$===void 0};let X2=U.createFramebuffer();this.setRenderTarget=function(L,$=0,ot=0){A=L,y=$,M=ot;let at=!0,J=null,Ct=!1,Bt=!1;if(L){let Yt=It.get(L);if(Yt.__useDefaultFramebuffer!==void 0)ct.bindFramebuffer(U.FRAMEBUFFER,null),at=!1;else if(Yt.__webglFramebuffer===void 0)Wt.setupRenderTarget(L);else if(Yt.__hasExternalTextures)Wt.rebindTextures(L,It.get(L.texture).__webglTexture,It.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let le=L.depthTexture;if(Yt.__boundDepthTexture!==le){if(le!==null&&It.has(le)&&(L.width!==le.image.width||L.height!==le.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Wt.setupDepthRenderbuffer(L)}}let he=L.texture;(he.isData3DTexture||he.isDataArrayTexture||he.isCompressedArrayTexture)&&(Bt=!0);let pe=It.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(pe[$])?J=pe[$][ot]:J=pe[$],Ct=!0):L.samples>0&&Wt.useMultisampledRTT(L)===!1?J=It.get(L).__webglMultisampledFramebuffer:Array.isArray(pe)?J=pe[ot]:J=pe,E.copy(L.viewport),C.copy(L.scissor),R=L.scissorTest}else E.copy(V).multiplyScalar(z).floor(),C.copy(it).multiplyScalar(z).floor(),R=Q;if(ot!==0&&(J=X2),ct.bindFramebuffer(U.FRAMEBUFFER,J)&&at&&ct.drawBuffers(L,J),ct.viewport(E),ct.scissor(C),ct.setScissorTest(R),Ct){let Yt=It.get(L.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+$,Yt.__webglTexture,ot)}else if(Bt){let Yt=$;for(let he=0;he<L.textures.length;he++){let pe=It.get(L.textures[he]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+he,pe.__webglTexture,ot,Yt)}}else if(L!==null&&ot!==0){let Yt=It.get(L.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Yt.__webglTexture,ot)}S=-1},this.readRenderTargetPixels=function(L,$,ot,at,J,Ct,Bt,Jt=0){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Yt=It.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Bt!==void 0&&(Yt=Yt[Bt]),Yt){ct.bindFramebuffer(U.FRAMEBUFFER,Yt);try{let he=L.textures[Jt],pe=he.format,le=he.type;if(!xt.textureFormatReadable(pe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!xt.textureTypeReadable(le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=L.width-at&&ot>=0&&ot<=L.height-J&&(L.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Jt),U.readPixels($,ot,at,J,ie.convert(pe),ie.convert(le),Ct))}finally{let he=A!==null?It.get(A).__webglFramebuffer:null;ct.bindFramebuffer(U.FRAMEBUFFER,he)}}},this.readRenderTargetPixelsAsync=async function(L,$,ot,at,J,Ct,Bt,Jt=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Yt=It.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Bt!==void 0&&(Yt=Yt[Bt]),Yt)if($>=0&&$<=L.width-at&&ot>=0&&ot<=L.height-J){ct.bindFramebuffer(U.FRAMEBUFFER,Yt);let he=L.textures[Jt],pe=he.format,le=he.type;if(!xt.textureFormatReadable(pe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!xt.textureTypeReadable(le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ee=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Ee),U.bufferData(U.PIXEL_PACK_BUFFER,Ct.byteLength,U.STREAM_READ),L.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Jt),U.readPixels($,ot,at,J,ie.convert(pe),ie.convert(le),0);let Ye=A!==null?It.get(A).__webglFramebuffer:null;ct.bindFramebuffer(U.FRAMEBUFFER,Ye);let ai=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await om(U,ai,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Ee),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Ct),U.deleteBuffer(Ee),U.deleteSync(ai),Ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,$=null,ot=0){let at=Math.pow(2,-ot),J=Math.floor(L.image.width*at),Ct=Math.floor(L.image.height*at),Bt=$!==null?$.x:0,Jt=$!==null?$.y:0;Wt.setTexture2D(L,0),U.copyTexSubImage2D(U.TEXTURE_2D,ot,0,0,Bt,Jt,J,Ct),ct.unbindTexture()};let Y2=U.createFramebuffer(),Z2=U.createFramebuffer();this.copyTextureToTexture=function(L,$,ot=null,at=null,J=0,Ct=null){Ct===null&&(J!==0?(vo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ct=J,J=0):Ct=0);let Bt,Jt,Yt,he,pe,le,Ee,Ye,ai,ti=L.isCompressedTexture?L.mipmaps[Ct]:L.image;if(ot!==null)Bt=ot.max.x-ot.min.x,Jt=ot.max.y-ot.min.y,Yt=ot.isBox3?ot.max.z-ot.min.z:1,he=ot.min.x,pe=ot.min.y,le=ot.isBox3?ot.min.z:0;else{let bn=Math.pow(2,-J);Bt=Math.floor(ti.width*bn),Jt=Math.floor(ti.height*bn),L.isDataArrayTexture?Yt=ti.depth:L.isData3DTexture?Yt=Math.floor(ti.depth*bn):Yt=1,he=0,pe=0,le=0}at!==null?(Ee=at.x,Ye=at.y,ai=at.z):(Ee=0,Ye=0,ai=0);let Ke=ie.convert($.format),ce=ie.convert($.type),ii;$.isData3DTexture?(Wt.setTexture3D($,0),ii=U.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(Wt.setTexture2DArray($,0),ii=U.TEXTURE_2D_ARRAY):(Wt.setTexture2D($,0),ii=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,$.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,$.unpackAlignment);let Fe=U.getParameter(U.UNPACK_ROW_LENGTH),sn=U.getParameter(U.UNPACK_IMAGE_HEIGHT),jr=U.getParameter(U.UNPACK_SKIP_PIXELS),rn=U.getParameter(U.UNPACK_SKIP_ROWS),Jo=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,ti.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ti.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,he),U.pixelStorei(U.UNPACK_SKIP_ROWS,pe),U.pixelStorei(U.UNPACK_SKIP_IMAGES,le);let ni=L.isDataArrayTexture||L.isData3DTexture,yn=$.isDataArrayTexture||$.isData3DTexture;if(L.isDepthTexture){let bn=It.get(L),Oi=It.get($),Zi=It.get(bn.__renderTarget),Zu=It.get(Oi.__renderTarget);ct.bindFramebuffer(U.READ_FRAMEBUFFER,Zi.__webglFramebuffer),ct.bindFramebuffer(U.DRAW_FRAMEBUFFER,Zu.__webglFramebuffer);for(let dr=0;dr<Yt;dr++)ni&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,It.get(L).__webglTexture,J,le+dr),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,It.get($).__webglTexture,Ct,ai+dr)),U.blitFramebuffer(he,pe,Bt,Jt,Ee,Ye,Bt,Jt,U.DEPTH_BUFFER_BIT,U.NEAREST);ct.bindFramebuffer(U.READ_FRAMEBUFFER,null),ct.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(J!==0||L.isRenderTargetTexture||It.has(L)){let bn=It.get(L),Oi=It.get($);ct.bindFramebuffer(U.READ_FRAMEBUFFER,Y2),ct.bindFramebuffer(U.DRAW_FRAMEBUFFER,Z2);for(let Zi=0;Zi<Yt;Zi++)ni?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,bn.__webglTexture,J,le+Zi):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,bn.__webglTexture,J),yn?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Oi.__webglTexture,Ct,ai+Zi):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Oi.__webglTexture,Ct),J!==0?U.blitFramebuffer(he,pe,Bt,Jt,Ee,Ye,Bt,Jt,U.COLOR_BUFFER_BIT,U.NEAREST):yn?U.copyTexSubImage3D(ii,Ct,Ee,Ye,ai+Zi,he,pe,Bt,Jt):U.copyTexSubImage2D(ii,Ct,Ee,Ye,he,pe,Bt,Jt);ct.bindFramebuffer(U.READ_FRAMEBUFFER,null),ct.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else yn?L.isDataTexture||L.isData3DTexture?U.texSubImage3D(ii,Ct,Ee,Ye,ai,Bt,Jt,Yt,Ke,ce,ti.data):$.isCompressedArrayTexture?U.compressedTexSubImage3D(ii,Ct,Ee,Ye,ai,Bt,Jt,Yt,Ke,ti.data):U.texSubImage3D(ii,Ct,Ee,Ye,ai,Bt,Jt,Yt,Ke,ce,ti):L.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Ct,Ee,Ye,Bt,Jt,Ke,ce,ti.data):L.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Ct,Ee,Ye,ti.width,ti.height,Ke,ti.data):U.texSubImage2D(U.TEXTURE_2D,Ct,Ee,Ye,Bt,Jt,Ke,ce,ti);U.pixelStorei(U.UNPACK_ROW_LENGTH,Fe),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,sn),U.pixelStorei(U.UNPACK_SKIP_PIXELS,jr),U.pixelStorei(U.UNPACK_SKIP_ROWS,rn),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Jo),Ct===0&&$.generateMipmaps&&U.generateMipmap(ii),ct.unbindTexture()},this.initRenderTarget=function(L){It.get(L).__webglFramebuffer===void 0&&Wt.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?Wt.setTextureCube(L,0):L.isData3DTexture?Wt.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?Wt.setTexture2DArray(L,0):Wt.setTexture2D(L,0),ct.unbindTexture()},this.resetState=function(){y=0,M=0,A=null,ct.reset(),Ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ue._getUnpackColorSpace()}}});function ae(s,t){let e=wt(s),i=wt(t);s=zo(s-e),t=zo(t-i);let n=e&255,r=e+1&255,o=(i&255)<<8,a=(i+1&255)<<8;return nt(nt(Dh[n+o],Dh[r+o],s),nt(Dh[n+a],Dh[r+a],s),t)}function kS(s,t,e){let i=document.createElement("canvas");i.width=s,i.height=t;let n=i.getContext("2d",{willReadFrequently:!1});return e(n,s,t,i),i}function bi(s,t,e,i=!0){let n=new Tr(kS(s,t,e));return n.colorSpace=i?Ci:hn,n.anisotropy=8,n}function $s(s,t,e,i=!1){let n=bi(s,t,e);return new(i?Cr:Ze)({map:n,alphaTest:.25,side:Lt})}function Ce(s,t,e,i=0,n=0,r=0,o=!0){let a=new xe(t,e);return a.position.set(i,n,r),a.castShadow=a.receiveShadow=o,s.add(a),a}function Ae(s,t=0,e=0,i=0){let n=new Gi;return n.position.set(t,e,i),s&&s.add(n),n}function Wm(s,t,e,i,n,r,o,a,l=!0){let c=Ce(s,Cs,t,e,i,n,l);return c.scale.set(r,o,a),c}function un(s,t,e=null,i=null,n=null){let r=new Xe;function o(a,l,c){l&&r.setAttribute(a,new Ne(l,c))}return o("position",s,3),o("color",e,3),o("uv",i,2),t&&r.setIndex(t),n?o("normal",n,3):r.computeVertexNormals(),r}var Z,ft,ts,q,se,pt,st,ja,wt,es,Rt,Hm,Qe,Ut,Es,H,et,nt,lt,zo,rt,li,js,Zt,LS,Dh,Cs,oe,je,$t=me(()=>{fe();({sin:Z,cos:ft,sqrt:ts,abs:q,round:se,min:pt,max:st,pow:ja,floor:wt,exp:es,PI:Rt,atan2:Hm,hypot:Qe}=Math),Ut=Rt*2,Es=Rt/180,H=(s=0,t=0,e=0)=>new G(s,t,e),et=s=>new ge(s),nt=(s,t,e)=>s+(t-s)*e,lt=(s,t=0,e=1)=>st(t,pt(e,s)),zo=s=>s*s*(3-2*s),rt=(s,t,e)=>zo(lt((e-s)/(t-s))),li=(s,t,e,i)=>nt(s,t,1-es(-e*i)),js=s=>s-Ut*wt(s/Ut+.5),Zt=s=>()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296,LS=Zt(91281),Dh=Float32Array.from({length:65536},()=>LS()*2-1);Cs=new ri(1,1,1);oe=class{constructor(){this.p=[],this.c=[],this.uv=[],this.i=[],this.n=[]}v(t,e,i,n,r=0,o=0,a=null){return this.p.push(t,e,i),this.c.push(n.r,n.g,n.b),this.uv.push(r,o),a&&this.n.push(a.x,a.y,a.z),this.p.length/3-1}q(t,e,i,n,r,o=1,a=1,l=r){let c=this.v(t.x,t.y,t.z,r,0,0);this.v(e.x,e.y,e.z,r,o,0),this.v(i.x,i.y,i.z,l,o,a),this.v(n.x,n.y,n.z,l,0,a),this.i.push(c,c+1,c+2,c,c+2,c+3)}box(t,e,i,n,r,o,a,l=0,c=!1){let h=ft(l)*n/2,f=-Z(l)*n/2,d=Z(l)*o/2,u=ft(l)*o/2,p=e-r/2,x=e+r/2,g=H(t-h-d,p,i-f-u),m=H(t-h+d,p,i-f+u),v=H(t+h+d,p,i+f+u),b=H(t+h-d,p,i+f-u),_=H(g.x,x,g.z),T=H(m.x,x,m.z),y=H(v.x,x,v.z),M=H(b.x,x,b.z);this.q(_,T,y,M,a,n,o),this.q(g,m,T,_,a,o,r),this.q(m,v,y,T,a,n,r),this.q(v,b,M,y,a,o,r),this.q(b,g,_,M,a,n,r),c&&this.q(b,v,m,g,a,n,o)}rod(t,e,i,n,r=i,o=6,a=!0){let l=e.clone().sub(t).normalize(),c=H().crossVectors(l,q(l.y)>.9?H(1,0,0):H(0,1,0)).normalize(),h=H().crossVectors(l,c),f,d;for(let u=0;u<=o;u++){let p=Ut*u/o,x=c.clone().multiplyScalar(ft(p)).addScaledVector(h,Z(p)),g=t.clone().addScaledVector(x,i),m=e.clone().addScaledVector(x,r);f=this.v(g.x,g.y,g.z,n,0,u/o),this.v(m.x,m.y,m.z,n,1,u/o),u?(this.i.push(f-2,f,f+1,f-2,f+1,f-1),a&&u>1&&this.i.push(d+1,f-1,f+1,d,f,f-2)):d=f}}geometry(){return un(this.p,this.i,this.c,this.uv,this.n.length?this.n:null)}finish(t,e,i=!0){if(this.p.length){let n=Ce(t,this.geometry(),e,0,0,0,i);return this.p=[],this.c=[],this.uv=[],this.i=[],this.n=[],n}}},je=class{constructor(t,e){this.geo=t,this.mat=e,this.m=[],this.c=[]}place(t,e,i,n,r,o,a,l,c=0,h=0){let f=new ue().makeRotationFromEuler(new Ii(c,a,h,"YXZ")).scale(H(n,r,o)).setPosition(t,e,i);this.m.push(f),this.c.push(l)}finish(t,e=!0,i=!0){if(!this.m.length)return;let n=new _s(this.geo,this.mat,this.m.length);for(let r=0;r<this.m.length;r++)n.setMatrixAt(r,this.m[r]),this.c[r]&&n.setColorAt(r,this.c[r]);return n.castShadow=e,n.receiveShadow=i,t.add(n),this.m=[],this.c=[],n}}});async function Fr(s){if(!s)return new Uint8Array(0);if(Fo.has(s))return Fo.get(s);if(s.startsWith("data:")){let i=H1(s);return Fo.set(s,i),i}let t=await fetch(s);if(!t.ok)throw new Error(`Asset fetch failed (${t.status}): ${s}`);let e=new Uint8Array(await t.arrayBuffer());return Fo.set(s,e),e}function H1(s){let t=s.slice(s.indexOf(",")+1);if(Uint8Array.fromBase64)return Uint8Array.fromBase64(t);let e=atob(t),i=new Uint8Array(e.length);for(let n=0;n<e.length;n++)i[n]=e.charCodeAt(n);return i}function Bo(s){return Fo.has(s)?Fo.get(s):H1(s)}var Fo,Oo=me(()=>{Fo=new Map});var W1,q1=me(()=>{W1="https://raw.githubusercontent.com/n201n/fayfa-rush/8ea60c982c39f4776c7f1ee2fcf708970d41072d/assets/materials/thicket.webp"});var X1,Y1=me(()=>{X1="https://raw.githubusercontent.com/n201n/fayfa-rush/8ea60c982c39f4776c7f1ee2fcf708970d41072d/assets/materials/thicketN.jpg"});var Z1,j1=me(()=>{Z1="https://raw.githubusercontent.com/n201n/fayfa-rush/8ea60c982c39f4776c7f1ee2fcf708970d41072d/assets/materials/roadColor.webp"});var $1,K1=me(()=>{$1="https://raw.githubusercontent.com/n201n/fayfa-rush/8ea60c982c39f4776c7f1ee2fcf708970d41072d/assets/materials/roadNormal.jpg"});var J1,Q1=me(()=>{J1="https://raw.githubusercontent.com/n201n/fayfa-rush/8ea60c982c39f4776c7f1ee2fcf708970d41072d/assets/materials/fineNormal.jpg"});var tg,eg=me(()=>{tg="https://raw.githubusercontent.com/n201n/fayfa-rush/8ea60c982c39f4776c7f1ee2fcf708970d41072d/assets/materials/gutter.webp"});var ig,ng=me(()=>{ig="https://raw.githubusercontent.com/n201n/fayfa-rush/8ea60c982c39f4776c7f1ee2fcf708970d41072d/assets/materials/rock.webp"});var sg,rg=me(()=>{sg="https://raw.githubusercontent.com/n201n/fayfa-rush/8ea60c982c39f4776c7f1ee2fcf708970d41072d/assets/materials/rockN.jpg"});var og,ag=me(()=>{og="https://raw.githubusercontent.com/n201n/fayfa-rush/8ea60c982c39f4776c7f1ee2fcf708970d41072d/assets/materials/grass.webp"});var lg,cg=me(()=>{lg="https://raw.githubusercontent.com/n201n/fayfa-rush/8ea60c982c39f4776c7f1ee2fcf708970d41072d/assets/materials/stone.webp"});var hg,ug=me(()=>{hg="https://raw.githubusercontent.com/n201n/fayfa-rush/8ea60c982c39f4776c7f1ee2fcf708970d41072d/assets/materials/stoneN.jpg"});var fg,dg=me(()=>{fg="https://raw.githubusercontent.com/n201n/fayfa-rush/8ea60c982c39f4776c7f1ee2fcf708970d41072d/assets/materials/stucco.webp"});var pg,mg=me(()=>{pg="https://raw.githubusercontent.com/n201n/fayfa-rush/8ea60c982c39f4776c7f1ee2fcf708970d41072d/assets/materials/concrete.webp"});var gg,xg=me(()=>{gg="https://raw.githubusercontent.com/n201n/fayfa-rush/8ea60c982c39f4776c7f1ee2fcf708970d41072d/assets/materials/moss.webp"});var vg,yg=me(()=>{vg="https://raw.githubusercontent.com/n201n/fayfa-rush/8ea60c982c39f4776c7f1ee2fcf708970d41072d/assets/materials/monsoon.webp"});var bg,_g=me(()=>{bg="https://raw.githubusercontent.com/n201n/fayfa-rush/8ea60c982c39f4776c7f1ee2fcf708970d41072d/assets/materials/morning.webp"});var wg,Sg=me(()=>{wg="https://raw.githubusercontent.com/n201n/fayfa-rush/8ea60c982c39f4776c7f1ee2fcf708970d41072d/assets/materials/rain.webp"});var Mg,Tg=me(()=>{Mg="https://raw.githubusercontent.com/n201n/fayfa-rush/8ea60c982c39f4776c7f1ee2fcf708970d41072d/assets/materials/dusk.webp"});var Ag={};ju(Ag,{surfaces:()=>ZS});var ZS,Eg=me(()=>{q1();Y1();j1();K1();Q1();eg();ng();rg();ag();cg();ug();dg();mg();xg();yg();_g();Sg();Tg();ZS={roadColor:[Z1,!0],roadNormal:[$1,!1],fineNormal:[J1,!1],gutter:[tg,!0],rock:[ig,!0],rockN:[sg,!1],grass:[og,!0],groundCover:[W1,!0],groundCoverN:[X1,!1],stone:[lg,!0],stoneN:[hg,!1],stucco:[fg,!0],concrete:[pg,!0],moss:[gg,!0],monsoon:[vg,!1],morning:[bg,!1],rain:[wg,!1],dusk:[Mg,!1]}});var Cg,Rg=me(()=>{Cg="https://raw.githubusercontent.com/n201n/fayfa-rush/8ea60c982c39f4776c7f1ee2fcf708970d41072d/assets/flora/branches.bin"});var Ig,Pg=me(()=>{Ig="https://raw.githubusercontent.com/n201n/fayfa-rush/8ea60c982c39f4776c7f1ee2fcf708970d41072d/assets/flora/bark0.webp"});var Dg,Lg=me(()=>{Dg="https://raw.githubusercontent.com/n201n/fayfa-rush/8ea60c982c39f4776c7f1ee2fcf708970d41072d/assets/flora/bark1.webp"});var kg,Ug=me(()=>{kg="https://raw.githubusercontent.com/n201n/fayfa-rush/8ea60c982c39f4776c7f1ee2fcf708970d41072d/assets/flora/bark2.webp"});var Ng,zg=me(()=>{Ng="https://raw.githubusercontent.com/n201n/fayfa-rush/8ea60c982c39f4776c7f1ee2fcf708970d41072d/assets/flora/leaves0.webp"});var Fg,Bg=me(()=>{Fg="https://raw.githubusercontent.com/n201n/fayfa-rush/8ea60c982c39f4776c7f1ee2fcf708970d41072d/assets/flora/leaves1.webp"});var Og,Vg=me(()=>{Og="https://raw.githubusercontent.com/n201n/fayfa-rush/8ea60c982c39f4776c7f1ee2fcf708970d41072d/assets/flora/leaves2.webp"});var Gg,Hg=me(()=>{Gg="https://raw.githubusercontent.com/n201n/fayfa-rush/8ea60c982c39f4776c7f1ee2fcf708970d41072d/assets/flora/tree0.webp"});var Wg,qg=me(()=>{Wg="https://raw.githubusercontent.com/n201n/fayfa-rush/8ea60c982c39f4776c7f1ee2fcf708970d41072d/assets/flora/tree1.webp"});var Xg,Yg=me(()=>{Xg="https://raw.githubusercontent.com/n201n/fayfa-rush/8ea60c982c39f4776c7f1ee2fcf708970d41072d/assets/flora/tree2.webp"});var Zg,jg=me(()=>{Zg="https://raw.githubusercontent.com/n201n/fayfa-rush/8ea60c982c39f4776c7f1ee2fcf708970d41072d/assets/flora/tree3.webp"});var $g,Kg=me(()=>{$g="https://raw.githubusercontent.com/n201n/fayfa-rush/8ea60c982c39f4776c7f1ee2fcf708970d41072d/assets/flora/rockA.webp"});var Jg,Qg=me(()=>{Jg="https://raw.githubusercontent.com/n201n/fayfa-rush/8ea60c982c39f4776c7f1ee2fcf708970d41072d/assets/flora/fern.webp"});var tx,ex=me(()=>{tx="https://raw.githubusercontent.com/n201n/fayfa-rush/8ea60c982c39f4776c7f1ee2fcf708970d41072d/assets/flora/violets.webp"});var ix,nx=me(()=>{ix="https://raw.githubusercontent.com/n201n/fayfa-rush/8ea60c982c39f4776c7f1ee2fcf708970d41072d/assets/flora/verge.webp"});var sx,rx=me(()=>{sx="https://raw.githubusercontent.com/n201n/fayfa-rush/8ea60c982c39f4776c7f1ee2fcf708970d41072d/assets/flora/sward.webp"});var ox,ax=me(()=>{ox="https://raw.githubusercontent.com/n201n/fayfa-rush/8ea60c982c39f4776c7f1ee2fcf708970d41072d/assets/flora/thicket.webp"});var lx,cx=me(()=>{lx="https://raw.githubusercontent.com/n201n/fayfa-rush/8ea60c982c39f4776c7f1ee2fcf708970d41072d/assets/flora/bank.bin"});var hx={};ju(hx,{branches:()=>Cg,plants:()=>jS,rawGeometry:()=>$S,species:()=>KS});var jS,$S,KS,ux=me(()=>{Rg();Pg();Lg();Ug();zg();Bg();Vg();Hg();qg();Yg();jg();Kg();Qg();ex();nx();rx();ax();cx();jS={leaves0:[Ng,!0],leaves1:[Fg,!0],leaves2:[Og,!0],bark0:[Ig,!0],bark1:[Dg,!0],bark2:[kg,!0],tree0:[Gg,!0],tree1:[Wg,!0],tree2:[Xg,!0],tree3:[Zg,!0],rockA:[$g,!0],fern:[Jg,!0],violets:[tx,!0],verge:[ix,!0],sward:[sx,!0],thicket:[ox,!0]},$S=lx,KS={rockA0:["rockA",2741,15e3],rockA1:["rockA",4748,26982],fern0:["fern",544,2352],violets0:["violets",1636,4434],verge0:["verge",354,930],sward0:["sward",18,57],sward1:["sward",9,24],thicket0:["thicket",3600,15726]}});var Td,fx=me(()=>{Td="https://raw.githubusercontent.com/n201n/fayfa-rush/8ea60c982c39f4776c7f1ee2fcf708970d41072d/assets/terrain/relief.bin"});function dx(s,t){let e=q(s),i=st(0,e-t);return Math.sign(s)*(e*Br+Ad*i*i)}function px(s,t,e,i){let n=q(s);if(n<=Br*t)return e+s/Br;let r=(Math.sqrt(Br*Br+4*Ad*(n-t*Br))-Br)/(2*Ad),o=t+pt(Qa-1,wt(r)),a=e+o;return e+Math.sign(s)*(o+lt((n-i[a])/(i[a+1]-i[a])))}function Rs(s,t,e){let i=rs(t),n=os(e),r=pt(Te-2,wt(i)),o=pt(In-2,wt(n)),a=r+o*Te,l=i-r,c=n-o;return s[a]*(1-st(l,c))+s[a+Te+1]*pt(l,c)+(l>=c?s[a+1]*(l-c):s[a+Te]*(c-l))}async function mx(s){let t=new Blob([s]).stream().pipeThrough(new DecompressionStream("gzip")),e=new Uint8Array(await new Response(t).arrayBuffer());if(e.length!==Te*In*3)throw new Error("Unexpected terrain resolution");let i=new Float32Array(Te*In);for(let n=0,r=0;n<In;n++){let o=0,a=0;for(let l=0;l<Te;l++,r++)a=a+((e[r]|e[r+Te*In]<<8)<<16>>16)<<16>>16,o=o+a<<16>>16,i[r]=o/16}return{h:i,wet:e.subarray(Te*In*2)}}var Br,qh,Xh,Qa,Te,In,Yh,Zh,Ad,wi,Si,rs,os,Vo=me(()=>{$t();Br=2,qh=448,Xh=384,Qa=144,Te=2*(qh+Qa)+1,In=2*(Xh+Qa)+1,Yh=qh+Qa,Zh=Xh+Qa,Ad=.245;wi=Float64Array.from({length:Te},(s,t)=>dx(t-Yh,qh)),Si=Float64Array.from({length:In},(s,t)=>dx(t-Zh,Xh));rs=s=>px(s,qh,Yh,wi),os=s=>px(s,Xh,Zh,Si)});var gx={};ju(gx,{preloadRelief:()=>JS,readRelief:()=>QS});function JS(){return Fr(Td)}function QS(){return mx(Bo(Td))}var xx=me(()=>{fx();Vo();Oo()});fe();$t();fe();$t();var Xm=[[-810,510,-6],[-680,537,0],[-550,562,6],[-452,567,10],[-372,532,16],[-307,472,26],[-243,454,33],[-182,480,37],[-119,541,39],[-39,563,43],[35,541,51],[135,508,65],[224,524,69],[352,574,67],[415,563,72],[475,503,80],[569,478,87],[633,451,94],[650,410,99],[625,377,103],[572,371,107],[461,396,114],[370,384,121],[293,326,129],[259,244,135],[216,202,138],[151,189,141],[52,219,144],[-62,290,152],[-147,300,158],[-209,274,159],[-291,244,156],[-380,264,161],[-457,310,172],[-523,320,180],[-571,301,184],[-590,264,189],[-571,228,194],[-510,214,198],[-440,189,202],[-375,118,210],[-306,79,219],[-208,87,227],[-144,65,231],[-94,5,236],[-28,-23,243],[54,-16,248],[136,15,249],[236,12,252],[328,-34,260],[362,-108,267],[406,-140,272],[480,-138,275],[563,-128,279],[599,-149,284],[595,-189,289],[546,-222,294],[407,-265,305],[337,-260,311],[243,-207,319],[128,-201,325],[47,-249,332],[-12,-319,338],[-78,-338,336],[-230,-305,331],[-307,-326,336],[-370,-376,344],[-438,-387,352],[-502,-367,359],[-568,-374,363],[-598,-403,369],[-589,-446,373],[-532,-470,377],[-419,-503,383],[-344,-562,391],[-270,-572,398],[-190,-544,403],[-118,-490,410],[-53,-479,415],[38,-495,420],[105,-547,427],[182,-578,432],[336,-595,439],[495,-613,445]],$a=new En(Xm.map(([s,t,e])=>H(s,e,t)));$a.arcLengthDivisions=8e3;var Le=se($a.getLength()),ns=114,ss=Le-158,Ti=ss-ns,zr=6.15,Qs=[new Float32Array(Le+1),new Float32Array(Le+1)],Rn=[],xd=0;for(let s=0;s<=Le;s++){let t=$a.getPointAt(s/Le),e=$a.getPointAt(st(0,s-2)/Le),i=$a.getPointAt(pt(Le,s+2)/Le),n=Math.atan2(i.x-e.x,e.z-i.z);s&&(n=xd+js(n-xd)),xd=n,Rn.push({x:t.x,y:t.y,z:t.z,yaw:n,grade:(i.y-e.y)/Qe(i.x-e.x,i.z-e.z)})}var Ks=s=>Rn[lt(se(s),0,Le)];for(let s=0;s<=Le;s++){let t=Rn[s];t.k=(Ks(s+6).yaw-Ks(s-6).yaw)/12,t.bank=lt(-(Ks(s+19).yaw-Ks(s-19).yaw)*.087,-.098,.098)}function Gt(s,t=0,e=0){s=lt(s,0,Le-.001);let i=wt(s),n=Rn[i],r=Rn[i+1],o=s-i,a=nt(n.yaw,r.yaw,o),l=ft(a),c=Z(a),h=nt(n.bank,r.bank,o);return{x:nt(n.x,r.x,o)+l*t,y:nt(n.y,r.y,o)+e+t*h,z:nt(n.z,r.z,o)+c*t,yaw:a,rx:l,rz:c,bank:h,k:nt(n.k,r.k,o),grade:nt(n.grade,r.grade,o)}}function ke(s,t=0,e=0){let{x:i,y:n,z:r}=Gt(s,t,e);return H(i,n,r)}function US(s,t=0,e=1){let i=Gt(s,t*e);return i.yaw+=e<0?Rt:0,i.bank*=e,i.grade*=e,i.k*=e,i.rx*=e,i.rz*=e,i}var fn=(s,t)=>t===1?ns+s:ss-s,_i=(s,t,e)=>US(fn(s,e),t,e);function Ym(s,t,e){let i=lt(fn(s,t),0,Le-.001),n=wt(i),r=Rn[n],o=Rn[n+1],a=i-n;return e.x=nt(r.x,o.x,a),e.z=nt(r.z,o.z,a),e}var is=Xm.map(([s,t])=>{let e=1/0,i=0;for(let n=0;n<=Le;n++){let r=Rn[n],o=(r.x-s)**2+(r.z-t)**2;o<e&&(e=o,i=n)}return i}),vd=[[is[10]+12,is[12]-7],[is[45]+25,is[48]-18],[is[63]+24,is[64]-15]];function gi(s,t=0){return vd.some(([e,i])=>s>=e-t&&s<=i+t)}var kh=[is[19],is[36],is[54],is[70]],Zm=["Valley Run","Coffee Terraces","Cloud Viaduct","High Village","Summit Ridge"],Js=[];for(let s=ns;s<ss;s++){let t=Ks(s);if(q(t.k)>.006&&q(t.k)>=q(Ks(s-1).k)&&q(t.k)>q(Ks(s+1).k)){let e=Js[Js.length-1];if(e&&s-e.s<66&&t.k*e.k>0){if(q(e.k)>q(t.k))continue;Js.pop()}Js.push({s,k:t.k})}}var qm=48,Lh=new Map,jm=(s,t)=>wt(s/qm)*1e3+wt(t/qm);for(let s=0;s<=Le;s+=3){let t=Rn[s],e=jm(t.x,t.z);for(let i=-2;i<=2;i++)for(let n=-2;n<=2;n++){let r=e+i*1e3+n;Lh.has(r)||Lh.set(r,[]),Lh.get(r).push(s)}}function ze(s,t){let e=Lh.get(jm(s,t));if(!e)return{d:1e3,s:0,y:0,u:0};let i=1e8,n=0;for(let h=0;h<e.length;h++){let f=Rn[e[h]],d=(f.x-s)**2+(f.z-t)**2;d<i&&(i=d,n=e[h])}let r=Ks(n),o=ft(r.yaw),a=Z(r.yaw),l=(s-r.x)*o+(t-r.z)*a,c=lt((s-r.x)*a-(t-r.z)*o,-n,Le-n);return{d:ts(st(0,i-c*c)),s:n+c,y:r.y+c*r.grade+lt(l,-12,12)*r.bank,u:l}}fe();$t();fe();$t();fe();$t();var NS=`
 uniform float uClock;
 uniform vec3 uSunlight;
 uniform vec3 uSun;
 uniform float uShower;
 uniform vec4 uCars[6];
 uniform sampler2D uWater;
 attribute vec4 source;
 attribute vec4 locus;
 attribute vec4 normalX;
 varying vec4 vColor;
 varying vec2 coord;
 void main(){
   vec3 delta=source.xyz-cameraPosition;
   float dist=length(delta);
   float phase=fract(uClock*(1.49+locus.w*1.73)+source.w+locus.z);
   if(phase>=.167||dist>14.5){gl_Position=vec4(0.,0.,-4.,1.);return;}
   float cover=1.;
   for(int i=0;i<6;i++){
     vec2 dx=locus.yx-uCars[i].xy;
     if(abs(dx.y)<1.16&&abs(dx.x)<2.38)cover=0.;
   }
   float water=textureLod(uWater,vec2((locus.x+8.)*.0625,locus.y/2048.),0.).r;
   float amount=smoothstep(.18,.66,water+.093);
   float t=phase/.167;
   vec3 right=vec3(normalX.xy,normalX.z);
   vec3 fwd=vec3(normalX.z,normalX.w,-normalX.x);
   vec3 normal=normalize(cross(right,fwd));
   float r=(.009+phase*.312)/1.84;
   float seed=source.w*27.+locus.w*61.;
   float angle=uv.x*6.283185;
   float rim=sin(8.*angle+seed)*.23+.44+.23*cos(5.*angle-seed)+.15*sin(3.*angle+seed*1.43);
   float lift=sin(3.14159*sqrt(t))*(.006+.019*locus.w+.014*source.w)*(.39+.75*amount);
   float h=.0027+uv.y*lift*(.16+1.38*rim);
   vec3 move=right*(position.x-.09*uv.y)+fwd*position.z;
   vec3 p=source.xyz+move*r*(.84+.32*uv.y+.23*rim)+normal*h;
   gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
   float facing=pow(max(0.,dot(normalize(delta),uSun)),4.);
   vec3 tint=vec3(.51,.64,.77)+uSunlight*(.18+2.11*facing);
   float alpha=cover*uShower*(.035+.219*amount)*sin(sqrt(t)*3.14159)*(.27+1.1*rim)*(1.-smoothstep(5.8,14.5,dist));
   vColor=vec4(tint,alpha);coord=vec2(angle+seed,uv.y);
 }
`,zS=`
 varying vec4 vColor;
 varying vec2 coord;
 void main(){
  float crest=smoothstep(.61,.94,coord.y);
  float split=smoothstep(-.25,1.1,sin(coord.x*9.)+cos(coord.x*4.+coord.y));
  gl_FragColor=vec4(vColor.rgb,vColor.a*(.26+1.28*crest)*(.37+1.16*split));
 }
`,Uh=class{constructor(t,e){this.U=e;let i=this.geo=new cn,n=[],r=[],o=[];for(let c=0;c<=25;c++){let h=2*c,f=c/25;for(let d=0;d<=1;d++)n.push(ft(Ut*f),d,Z(Ut*f)),o.push(f,d);h&&r.push(h-2,h-1,h,h-1,h+1,h)}i.setIndex(r),i.setAttribute("position",new Ne(n,3)),i.setAttribute("uv",new Ne(o,2)),this.fields=["source","locus","normalX"].map(c=>{let h=new Ki(new Float32Array(22e3),4).setUsage(Jn);return i.setAttribute(c,h),h});let a=new De({vertexShader:NS,fragmentShader:zS,uniforms:e,side:Lt,transparent:!0,depthWrite:!1});a.forceSinglePass=!0;let l=this.mesh=new xe(i,a);l.frustumCulled=!1,l.renderOrder=4,l.visible=!1,l.layers.set(1),t.add(l),this.last=-1e4}refresh(t,e){if(this.mesh.visible=!e&&this.U.uShower.value>.001,!this.mesh.visible||Math.abs(this.last-t)<6.2)return;this.last=t;let i=this.U.uNoise.value.image.data,[n,r,o]=this.fields,a=0;for(let l of[3.068,61.75]){let c=l*19,h=l*4.3,f=wt(c),d=wt(h),u=c-f,p=h-d;for(let x=-12;x<12;x++)for(let g=-1;g<97;g++){let m=x+wt(l),v=g+wt((t-26)*1.84+l),b=w=>{let E=m+f&511,C=v+d&511,R=E+1&511,P=C+1&511,D=i[(C*512+E)*4+w]*(1-u)+i[(C*512+R)*4+w]*u,k=i[(P*512+E)*4+w]*(1-u)+i[(P*512+R)*4+w]*u;return(D*(1-p)+k*p)/255},_=b(2),T=b(1),y=b(3),M=(m+.5+(_-.5)*.633-l)/1.84,A=(v+.5+(y-.5)*.633-l)/1.84;if(A<0||A>Le||Math.abs(M)>6.08)continue;let S=Gt(A,M);n.setXYZW(a,S.x,S.y,S.z,_),r.setXYZW(a,M,A,l,T),o.setXYZW(a,S.rx,S.bank,S.rz,S.grade),a++}}this.geo.instanceCount=a,this.fields.forEach(l=>{l.needsUpdate=!0})}};$t();function $m(s){for(let t of["uHead","uAim","uAcross"])s[t]={value:H()};s.uChasers={value:Array.from({length:15},()=>H(0,-15e3,0))},s.uLamps={value:Array.from({length:8},()=>H(0,-15e3,0))}}function yd(s,t,e){let i=s.uChasers.value;for(let r=0;r<5;r++){let o=e?.[r+1]?.g;if(!o?.visible){i[r*3].set(0,-15e3,0);continue}let a=o.quaternion;i[r*3].set(0,.604,-2.37).applyQuaternion(a).add(o.position),i[r*3+1].set(0,-.019,-1).normalize().applyQuaternion(a),i[r*3+2].set(1,0,0).applyQuaternion(a)}let n=t.quaternion;s.uHead.value.set(0,.613,-2.375).applyQuaternion(n).add(t.position),s.uAim.value.set(0,-.019,-1).normalize().applyQuaternion(n),s.uAcross.value.set(1,0,0).applyQuaternion(n)}var FS=H(0,-15e3,0);function Km(s,t,e){if(s.uDusk.value<.09)return;let i=[];for(let n of t){if(!n.visible)continue;let r=n.position.distanceToSquared(e);r<11881&&i.push({p:n.position,d:r})}i.sort((n,r)=>n.d-r.d),s.uLamps.value.forEach((n,r)=>n.copy(i[r]?.p||FS))}var dn=`
uniform vec3 uHead;
uniform vec3 uAim;
uniform vec3 uAcross;
uniform vec3 uLamps[8];
uniform vec3 uChasers[15];
const vec3 led=vec3(.74,.883,1.);
const vec3 amber=vec3(1.,.548,.22);
float lampsAt(vec3 p,vec3 source,vec3 axis,vec3 across){
  vec3 v=p-source;
  float z=dot(v,axis);
  if(z<0.||z>70.)return 0.;
  float t=abs(dot(v,across));
  float h=dot(v,cross(across,axis));
  vec2 q=vec2(t-.732,h+.008*z)/vec2(.102+.213*z,.064+.077*z);
  float cone=exp(-dot(q,q));
  vec2 wide=vec2(t-.735,h)/vec2(.31+.36*z,.12+.17*z);
  float spill=exp(-dot(wide,wide));
  float cutoff=1.-.884*smoothstep(.115+.022*z,.153+.08*z,h);
  float falloff=(1.-smoothstep(41.,70.,z))/(1.+.00197*z*z);
  return (cone+.26*spill)*falloff*cutoff;
}
float mainBeams(vec3 p){return lampsAt(p,uHead,uAim,uAcross);}
float chasing(int i,vec3 p){return lampsAt(p,uChasers[i*3],uChasers[i*3+1],uChasers[i*3+2]);}
float beamsPower(){
 return .73*uDusk+1.12*uNight+.13*uRain;
}
`,Jm=`
vec3 lampDiffuse(vec3 p,vec3 N,vec3 albedo,float metal){
 vec3 rgb=vec3(0.);
 if(uDusk>.09){
   vec3 eye=normalize(cameraPosition-p);
   float halo=mainBeams(p);
   float lit=max(0.,dot(N,-uAim));
   rgb=(.082+lit)*led*halo*beamsPower()*(albedo*2.7+.035);
   if(distance(p,cameraPosition)<77.){
     float rivals=0.;
     for(int i=0;i<5;i++){
       if(uChasers[i*3].y==-15000.)continue;
       float beam=chasing(i,p);
       float impact=max(0.,dot(N,-uChasers[i*3+1]));
       rivals+=beam*(.08+impact);
     }
     rgb+=led*beamsPower()*min(.81,rivals*.7)*(albedo*1.2+.022);
   }
   if(distance(p,cameraPosition)<93.){
    for(int i=0;i<8;i++){
     if(uLamps[i].y==-15000.)break;
     vec3 delta=uLamps[i]-p;
     float d=dot(delta,delta);
     if(d>441.||delta.y<0.)continue;
     vec3 dir=delta*inversesqrt(.001+d);
     float att=(1.-smoothstep(187.,441.,d))*dir.y*dir.y/(24.+d);
     float spec=pow(max(0.,dot(N,normalize(dir+eye))),48.+89.*metal);
     rgb+=amber*(albedo*max(.0,dot(dir,N))+(.068+metal*.38)*spec)*att*158.*uDusk;
    }
   }
 }
 return rgb;
}
`,Qm=`
float beamsInMist(vec3 eye,vec3 ray,float reach,float jitter){
 float stepSize=min(64.,reach)/18.;
 float flux=0.;
 for(int i=0;i<18;i++){
   vec3 p=eye+ray*((float(i)+jitter)*stepSize);
   float instability=textureLod(uNoise,p.xz*.0071+vec2(.007,.002)*uClock,1.).x;
   flux+=mainBeams(p)*(.39+instability);
 }
 float forward=max(dot(-ray,uAim),0.);
 return flux*stepSize*(.0021+.0043*pow(forward,3.))*beamsPower();
}
float streetMist(vec3 eye,vec3 ray,float reach){
 float light=0.;
 for(int i=0;i<8;i++){
   if(uLamps[i].y==-15000.)break;
   vec3 toLamp=uLamps[i]-eye;
   float z=clamp(dot(ray,toLamp),0.,reach);
   vec3 p=toLamp-ray*z;
   float d=dot(p,p);
   if(d<124.){
    float bulb=exp(-3.2*d)*.089+.009*exp(-d*.093);
    float under=exp(-.072*d)*smoothstep(-.4,3.,p.y)*.026;
    light+=bulb+under;
   }
 }
 return light*uDusk;
}
`;var BS=`
uniform float uClock;
uniform float uDusk;
uniform float uNight;
uniform float uRain;
uniform float uShower;
uniform float uScreenHeight;
uniform vec3 uSun;
uniform vec3 uSunlight;
uniform vec3 travel;
uniform float cabin;
attribute vec4 offset4;
attribute vec4 shape;
varying vec4 shade;
varying vec2 local;
varying float taper;
`+dn+`
void main(){
  vec3 volume=vec3(33.,12.,33.);

  float t=uClock+shape.w*425.;
  float w=offset4.w;
  float falling=5.4+4.34*w;
  vec3 dropVelocity=vec3(1.2+.63*shape.x,-falling,-1.8);
  vec3 wind=vec3(sin(t*.71+shape.y)*.43,0.,1.1*cos(uClock*.7)+sin(uClock*.466)*.61);
  vec3 pos=mod(offset4.xyz*volume+dropVelocity*t+wind-cameraPosition+volume*.5,volume)-volume*.5;
  vec3 world=pos+cameraPosition;
  vec4 eye=viewMatrix*vec4(world,1.);
  float range=-eye.z;
  if(range<.29||shape.y>uShower*1.22){gl_Position=vec4(0.,0.,-3.,1.);return;}
  float d=length(pos);
  float nearFade=smoothstep(.31+1.18*cabin,1.17+1.44*cabin,d);
  float fade=(1.-smoothstep(11.,16.4,d))*(1.-smoothstep(3.72,5.96,abs(pos.y)))*nearFade;
  vec3 cameraMotion=mat3(viewMatrix)*(dropVelocity-travel);
  vec2 projected=cameraMotion.xy-eye.xy*cameraMotion.z/eye.z;
  float rate=length(projected);
  vec2 tangent=projected/max(rate,.001);
  vec2 widthDir=vec2(tangent.y,-tangent.x);
  float radius=(.00118+.00153*w)*(.85+.41*shape.y);
  float footprint=range*1.85/(uScreenHeight*projectionMatrix[1][1]);
  float halfWidth=max(footprint,radius);
  float span=rate*(.00313+.00453*shape.z)*mix(1.,.32,smoothstep(1.,53.,length(travel)));
  span=min(max(halfWidth,span),.043*range);
  taper=min(1.,halfWidth/span);
  eye.xy+=tangent*position.y*span+widthDir*position.x*halfWidth;
  gl_Position=projectionMatrix*eye;
  float sun=pow(max(0.,dot(pos/d,uSun)),5.);
  float flash=.47+.53*sin(w*56.+t*2.13+pos.y*1.72);
  vec3 tint=vec3(.46,.59,.81)+uSunlight*(.23+sun*(1.2+flash*2.47));
  tint+=led*mainBeams(world)*.89;
  float glint=.51+.68*flash+.45*shape.x;
  float coverage=clamp(radius/halfWidth,.22,1.);
  float alpha=fade*coverage*glint*(.163+.376*shape.z*shape.z)*(.65+.35*uShower);
  tint=mix(tint,vec3(.14,.156,.18),.89*step(.71,shape.w));
  shade=vec4(tint,alpha);
  local=position.xy;
}
`,OS=`
varying vec4 shade;
varying vec2 local;
varying float taper;
void main(){
 float d=local.x*local.x;
 float y=abs(local.y);
 float edge=1.-smoothstep(.36-taper*.32,1.,y);
 float profile=pow(max(0.,1.-d),1.47)*edge;
 gl_FragColor=vec4(shade.rgb,shade.a*profile);
}
`,Nh=class{constructor(t,e){let i=this.geom=new cn,n=new Oe(2,2);i.setIndex(n.index),i.setAttribute("position",n.attributes.position);let r=this.count=55920,o=Zt(53164);for(let c of["offset4","shape"]){let h=new Float32Array(r*4);for(let f=0;f<h.length;f++)h[f]=o();i.setAttribute(c,new Ki(h,4))}this.crowns=new Uh(t,e),this.travel=H(),this.cabin={value:0},this.U=e;let a=new De({uniforms:{...e,travel:{value:this.travel},cabin:this.cabin},vertexShader:BS,fragmentShader:OS,transparent:!0,depthWrite:!1}),l=this.mesh=new xe(i,a);l.frustumCulled=!1,l.renderOrder=8,l.layers.set(1),l.visible=!1,t.add(l)}move(t,e,i){if(this.mesh.visible=this.U.uShower.value>.001,this.crowns.refresh(this.U.uCars.value[0].x,i),!this.mesh.visible)return;this.geom.instanceCount=i?10100:this.count,this.cabin.value=this.U.uSeat.value;let n=this.travel.set(0,0,0);if(t&&e){let r=t.p,o=t.vx||0;n.set(r.rz*t.v+r.rx*o,r.grade*t.v+r.bank*o,-r.rx*t.v+r.rz*o)}}},t1=`
uniform float uShower;
vec3 impact(vec2 location,float salt,float limit){
 vec2 grid=location*1.84+salt;
 vec2 cell=floor(grid);
 vec3 rand=textureLod(uNoise,(cell+vec2(salt*19.,salt*4.3)+.5)/512.,0.).bga;
 float phase=fract(uClock*(1.49+rand.y*1.73)+rand.x+salt);
 vec2 d=fract(grid)-.5-(vec2(rand.x,rand.z)-.5)*.633;
 float r=length(d);
 float x=r-(.009+phase*.312);
 float envelope=1.-smoothstep(.04,.99,phase);
 envelope*=1.-smoothstep(.123,.196,r);
 float ring=cos(113.*x)*exp(-x*x*494.)*envelope;
 float splash=(1.-smoothstep(0.,.167,phase))*(1.-smoothstep(.001,.026,r))*(.38+rand.y);
 return vec3(ring*d/max(.0001,r),splash)*limit;
}
`;var e1=t1+`
uniform sampler2D uRoadColor;
uniform sampler2D uRoadNormal;
uniform sampler2D uFineNormal;
uniform sampler2D uGutter;
uniform sampler2D uWater;
uniform sampler2D uMirror;
uniform highp mat4 uMirrorView;
uniform vec4 uMirrorPlane;
uniform float uMirrorActive;
uniform float uWet;
uniform sampler2D uPrints;
uniform float uCentreS;
float satRoad(float f){return clamp(f,0.,1.);}
float expGlow(float x){return exp(-x*x);}
`,i1=`
float x=vStone.x,s=vStone.y;
float away=length(cameraPosition-vW);
vec2 roadUv=vec2(x,s);
vec4 macro=texture2D(uNoise,roadUv*vec2(.031,.0096));
vec4 longWear=texture2D(uNoise,roadUv*vec2(.213,.006));
vec4 micro=texture2D(uNoise,roadUv*.171);
float streak=(longWear.r-.5)*.92+(longWear.a-.5)*.29;
float puddleHeight=texture2D(uWater,vec2((x+8.)*.0625,s/2048.)).r+.29*(uWet-1.);
vec2 print=texture2D(uPrints,vec2((x+8.)*.0625,s/256.)).rg*(1.-smoothstep(74.,121.,abs(s-uCentreS)));
puddleHeight+=print.g*.18-print.r*.183;
float edge=smoothstep(5.05,6.27,abs(x)+.23*(micro.r-.5));
float wheelRuts=1.-smoothstep(.11,.54,abs(abs(abs(x)-2.42)-.89));
vec2 paving=roadUv/3.32+vec2(.164,.271)+.097*(macro.r-.5);
vec2 fineUV=mat2(.826,.563,-.563,.826)*roadUv*.626;
vec3 macroColor=texture2D(uRoadColor,paving).rgb;
vec3 pNormal=texture2D(uRoadNormal,paving).rgb;
vec3 qNormal=texture2D(uFineNormal,fineUV).rgb;
float aggregate=clamp(dot(macroColor,vec3(.27,.61,.12))*8.33,.085,2.04);
float breakup=(qNormal.b-.4)*.52+(pNormal.b-.77)*.45+(micro.g-.5)*.23;
float film=puddleHeight-.072*(aggregate-.85)-breakup*.31;
float aaFilm=clamp(fwidth(film)*.4,.018,.076);
float puddle=smoothstep(.528-aaFilm,.554+aaFilm,film);
float standing=smoothstep(.47,.72,puddleHeight);
float soaked=smoothstep(.10,.52,film+.1*wheelRuts);
float wet=clamp(.12+.33*soaked+.37*puddle+.18*standing,0.,1.);
float grain=(macro.a-.5)*.34+(micro.a-.5)*.16+(micro.g-.5)*.12+breakup*.92;
float wear=.98-print.r*.347+grain+streak*.59-wheelRuts*(.138+.28*(longWear.g-.5));
vec3 tarmac=mix(vec3(.055,.059,.064),vec3(.021,.024,.026),soaked)*mix(.48,1.04,aggregate)*wear;
if(edge>.001)tarmac=mix(tarmac,texture2D(uGutter,roadUv*.48).rgb*.72,edge*.9);
float line=abs(abs(x)-5.46);
float aa=min(.17,fwidth(x)*.52+.002);
float chips=(micro.g-.5)*.016+(qNormal.b-.4)*.011;
float border=1.-smoothstep(.089-aa,.089+aa,line+chips);
float stripe=1.-smoothstep(.062-aa,.062+aa,abs(x)+chips);
float dash=1.-smoothstep(1.76,1.83+min(.86,fwidth(s)),abs(mod(s,10.)-5.)+chips);
float white=max(stripe*dash,border);
vec3 paint=mix(vec3(.71,.70,.65),vec3(.95,.522,.041),step(5.,abs(x)));
float scars=.81-.33*smoothstep(.56,.73,micro.g)-.47*(1.-smoothstep(.19,.52,aggregate));
diffuseColor.rgb=mix(tarmac,paint*(.88+grain*.86)*(.93-.27*soaked),white*max(0.,scars));
diffuseColor.rgb*=1.-.49*smoothstep(5.43,6.27,abs(x));
`,n1=`
vec3 viewVec=normalize(cameraPosition-vW);
vec3 surfN=normalize(vWN);
vec3 rightN=normalize(vRoadX);
vec3 tangent=cross(surfN,rightN);
vec2 roughXY=(pNormal.xy-.5)*1.32+mat2(.826,-.563,.563,.826)*(qNormal.xy-.5)*1.02;
vec2 waterXY=vec2(micro.g-.5,micro.a-.5)*.039+vec2(macro.r-.5,longWear.r-.5)*.021;
vec2 rippled=mix(roughXY*.57,roughXY*.053+.24*waterXY,puddle)+waterXY;
rippled+=print.g*.37*(micro.ga-.5);
vec3 rainRipple=vec3(0.);
if(uShower>.001&&away<26.){
 float scale=uShower*(1.-smoothstep(7.,26.,away));
 rainRipple=impact(roadUv,3.068,scale)+impact(roadUv,61.75,scale);
 rippled+=rainRipple.xy*(.021+.078*puddle)+vec2(micro.b-.5,macro.g-.5)*scale*.034;
}
float atten=1.-smoothstep(15.,108.,away);
float grazing=satRoad(dot(surfN,viewVec));
float fres=.026+.974*pow(1.-grazing,4.8);
vec3 rn=normalize(surfN+atten*(rightN*rippled.x+tangent*rippled.y));
vec3 incident=reflect(-viewVec,rn);
float mirrorBlend=0.;
vec3 specularSky=skyTint(incident)*.49;
if(uMirrorActive>0.&&away<126.){
 float dev=dot(uMirrorPlane,vec4(vW,1.));
 vec4 mpos=uMirrorView*vec4(vW-uMirrorPlane.xyz*dev,1.);
 vec2 mc=mpos.xy/(2.*max(mpos.w,.001))+.5;
 vec2 bend=(viewMatrix*vec4(rn-surfN,0.)).xy;
 vec2 delta=vec2(bend.x,-bend.y)*vec2(.137,.39);
 vec2 specCoord=mc+delta*(.64+grazing*.7);
 vec2 safe=min(mc,1.-mc);
 float fade=smoothstep(0.,.04,min(safe.x,safe.y));
 float lod=clamp((1.-wet)*3.46+.15+(1.-puddle)*.34+abs(dev)*.33,0.,4.3);
 vec3 mirror=textureLod(uMirror,clamp(specCoord,.001,.999),lod).rgb;
 mirrorBlend=fade*(1.-smoothstep(61.,122.,away))*(1.-smoothstep(.32,3.8,abs(dev)))*uMirrorActive;
 specularSky=mix(specularSky,min(mirror,vec3(19.)),mirrorBlend);
}
float flatFres=mix(fres,.19+.81*fres,puddle*.94);
float strength=(.09+wet*.84)*flatFres;
strength+=mix(.014,.066,soaked)*(1.-puddle)*satRoad(1.+breakup);
float smoothRoad=mix(.66,.97,puddle);
float cavity=satRoad(aggregate*.69+.41+breakup*.75);
strength*=mix(cavity,1.,puddle)*smoothRoad*(1.-edge*.33);
vec3 ground=mix(outgoingLight,specularSky,satRoad(strength*(1.-print.x*.27)));
float sunHit=max(dot(incident,uSun),0.);
float sunBroad=.032*pow(sunHit,28.)+.31*pow(sunHit,162.)+1.79*pow(sunHit,1230.);
float lightLevel=satRoad((outgoingLight.g/max(diffuseColor.g,.0001)-.431)*1.91);
float glint=lightLevel*(.44+.65*wet)*mix(.56,.99,aggregate)*sunBroad;
ground+=glint*uSunlight*(1.-.84*uRain)*uSunPower*.40;
float dark=max(uDusk,uRain*.62);
if(uDusk>.09&&away<105.){
 vec3 pool=vec3(0.);
 for(int i=0;i<8;i++){
   vec3 delta=uLamps[i]-vW;
   float d=dot(delta,delta);
   if(d>2025.||delta.y<0.)continue;
   vec3 L=normalize(delta);
   float diffuse=max(dot(L,surfN),0.);
   float slant=pow(max(0.,dot(incident,L)),34.+172.*wet);
   float streakLight=pow(max(0.,dot(normalize(incident.xz),normalize(L.xz))),238.)*pow(max(0.,dot(incident,L)),13.);
   float cover=(1.-smoothstep(721.,2025.,d))*L.y/(18.+d);
   pool+=amber*(diffuseColor.rgb*diffuse*cover*188.+(.173+wet*.94)*(slant*.93+streakLight*.27)*(.66+.34*aggregate));
 }
 ground+=pool*uDusk*(1.-smoothstep(65.,105.,away));
}
if(away<118.){
 vec3 beamLight=vec3(0.);
 float ao=1.;
 for(int i=0;i<6;i++){
  vec4 car=uCars[i];
  float along=(s-car.x)*car.z;
  if(abs(along)>59.)continue;
  float dx=(x-car.y)*car.z;
  float h=car.w*car.z;
  float lateral=dx*cos(h)-along*sin(h);
  float ahead=along*cos(h)+dx*sin(h);
  float tw=abs(lateral);
  if(abs(ahead)<3.6){
   float contact=(1.-smoothstep(.83,1.31,tw))*(1.-smoothstep(1.84,2.75,abs(ahead)));
   float tyre=expGlow((tw-.91)*6.7)*expGlow((abs(ahead)-1.408)*4.7);
   ao*=1.-.54*contact-.39*tyre;
  }
  if(ahead>2.05&&ahead<56.){
    float mask=smoothstep(2.1,5.,ahead)*(1.-smoothstep(12.,55.,ahead));
    float spread=.91+.148*ahead;
    float cone=expGlow((tw-.78)/spread);
    float tinted=.132+.329*dark-.339*uNight;
    if(uDusk>.09){
      float intensity=i==0?mainBeams(vW):chasing(i-1,vW)*.533;
      float darkPuddle=(1.-.79*puddle*wet)*(1.-.19*standing);
      beamLight+=led*intensity*beamsPower()*smoothstep(1.95,3.38,ahead)*(1.-smoothstep(47.,55.,ahead))*(diffuseColor.rgb*2.05+.022)*darkPuddle;
    }
    beamLight+=tinted*led*mask*cone*(diffuseColor.rgb*1.61+.011);
  }else if(ahead< -1.98&&ahead> -14.){
    float diff=abs(tw-.72);
    float stop=uTail[i];
    if(stop<0.){
      float stream=expGlow((tw+stop)*4.07)*expGlow((ahead+2.82)*1.73);
      beamLight+=vec3(.113,.208,.673)*stream*(.15+wet*.28+.133*uDusk);
      stop=.39;
    }
    float tail=smoothstep(2.,2.45,-ahead)*exp((ahead+2.)*(.87-wet*.3))*expGlow(diff*2.56);
    beamLight+=vec3(1.,.012,.002)*tail*(.042+.11*uDusk+wet*.184)*stop;
  }
 }
 ground*=max(ao,.019);
 ground+=beamLight*clamp(1.+grain*.63+breakup*.89,.18,1.63)*(1.-smoothstep(72.,118.,away));
}
ground+=rainRipple.z*(.18+wet*.51)*(.41*uSunlight+vec3(.26,.37,.53));
outgoingLight=ground;
`;fe();fe();$t();var _d={n:208,h:96,width:5824,base:-256,height:960},{n:Wi,h:zh,width:VS,height:GS,base:bd}=_d;function HS(){let s=new Uint8Array(Wi*Wi*zh),t=Zt(703),e=Zt(4168),i=VS/Wi,n=GS/zh,r=[[-195,46,877,347,42,.61],[8,78,969,213,34,.62],[235,66,881,293,39,.58],[77,142,923,246,40,.715],[-202,127,1052,338,43,.748],[329,119,1078,355,58,.444],[-469,48,1070,304,36,.72],[-658,27,856,258,40,.47],[-946,64,422,324,44,.66],[902,67,105,297,36,.68],[1131,91,3,454,56,.62],[1090,167,-117,422,34,.6],[-1114,301,-108,481,49,.57],[-984,258,-186,321,32,.63]];for(let o=0;o<114+r.length;o++){let a=t()*Ut,l=896+t()*1633,c=Z(a)*l,h=ft(a)*l,f=(475+t()*938)*.51,d=(59+t()*129)*.493,u=155-h*.16+t()*138,p;o>=114&&([c,u,h,f,d,p]=r[o-114]);let x=e()*Ut,g=ft(x),m=Z(x),v=f*(.46+.55*e()),b=(p??.427+.21*e())/Math.sqrt(f*v),_=st(1,wt(Wi*.5+(c-f)/i)),T=pt(Wi-2,se(Wi*.5+(c+f)/i)),y=st(1,wt(Wi*.5+(h-f)/i)),M=pt(Wi-2,se(Wi*.5+(h+f)/i));for(let A=y;A<=M;A++)for(let S=_;S<=T;S++){let w=(S+.5-Wi*.5)*i,E=(A+.5-Wi*.5)*i,C=w-c,R=E-h,P=((C*g+R*m)/f)**2+((C*m-R*g)/v)**2;if(P>=1)continue;let D=u+ae(w*.005+23,E*.005-76)*d*.366,k=d*(1+.21*ae(w*.007+43,E*.0071-51)),O=lt(.82+.63*ae(w*.009+.743,E*.008+153),.32,1.44),z=st(1,wt((D-k-bd)/n)),W=pt(zh-2,se((D+k-bd)/n));for(let F=z;F<=W;F++){let V=bd+(F+.5)*n,it=1-P-((V-D)/k)**2;if(it<=0)continue;let Q=S+(A+F*Wi)*Wi;s[Q]=pt(255,s[Q]+se(32768*b*O*it*it))}}}return s}function s1(){let s=new bo(HS(),Wi,Wi,zh);return s.format=Kn,s.minFilter=Pe,s.magFilter=Pe,s.generateMipmaps=!1,s.unpackAlignment=1,s.needsUpdate=!0,s}var{width:Fh,base:wd,height:r1}=_d,o1=`
uniform highp sampler2DShadow uValleyShadow;
uniform sampler2D uRelief;
uniform mat4 uSunClip;
uniform float uShadowStep;
uniform float valleyAmount;
float sunlightAt(vec3 p){
 vec3 q=(uSunClip*vec4(p,1.)).xyz*.5+.5;
 float edge=max(abs(q.x-.5),abs(q.y-.5));
 q.z-=.00012;
 return mix(texture(uValleyShadow,q),.69,smoothstep(.433,.498,edge));
}
vec2 valleyAir(vec3 ray,float distanceToSurface,float j){
 float maxRange=min(distanceToSurface,1100.);
 if(maxRange<68.||uShadowStep==0.||valleyAmount<=0.)return vec2(0.);
 float tau=0.,sun=0.;
 int count=volumeSteps>22?20:volumeSteps>11?14:7;
 if(maxRange<278.)count=max(6,count/2);
 float ds=1./float(count);
 float wind=.83*uClock;
 for(int i=0;i<20;i++){
   if(i>=count)break;
   float f=(float(i)+j)*ds;
   float t=mix(68.,maxRange,.205*f+.795*f*f);
   float stepM=(maxRange-68.)*ds*(.205+1.59*f);
   vec3 p=camPos+ray*t;
   vec2 inMap=vec2(p.x,-p.z)/2560.+.5;
   float rise=p.y-textureLod(uRelief,inMap,0.).a;
   float valley=exp(-.018*abs(rise-22.));
   float loft=.51*exp(-.008*abs(p.y-214.));
   vec3 w=p-vec3(wind,.06*wind,wind*.37);
   vec2 a=(w.xz+vec2(1.42*w.y,-.92*w.y))*.00071;
   vec2 b=vec2(w.z*.843-w.x*.41,w.y*2.2+w.x*.42)*.00183;
   float noise=textureLod(uNoise,a,1.3).r*.79+textureLod(uNoise,b,1.5).g*.21;
   float cloud=smoothstep(.422,.657,noise);
   float density=.000113+.00057*cloud*(valley*1.47+loft);
   float extinct=exp(-t*.00156);
   float layer=stepM*extinct*density*uFog;
   sun+=sunlightAt(p)*layer*exp(-tau);
   tau+=layer;
 }
 return vec2(1.-exp(-tau),sun)*valleyAmount;
}

uniform highp sampler3D uBanks;
// Ray march the elongated banks only up to the first visible surface.
// This allows several forested ridges to disappear and re-emerge in
// the same valley without cutting any of their silhouettes.
vec2 mountainAir(vec3 ray,float reach,float j){
 vec2 air=valleyAir(ray,reach,j);
 if(reach<122.||valleyAmount<=0.)return air;
 float upper=min(reach,3270.);
 float lower=max(95.,610.-length(camPos.xz));
 if(upper<=lower)return air;
 vec3 wind=vec3(91.*sin(uClock*.011),2.8*sin(uClock*.027),54.*sin(uClock*.013));
 float extent=upper-lower;
 int count=volumeSteps>22?30:volumeSteps>11?21:11;
 float stepM=extent/float(count);
 float tau=0.,lit=0.;
 for(int i=0;i<30;i++){
   if(i>=count)break;
   float t=lower+(float(i)+.29+.42*j)*stepM;
   vec3 p=camPos+ray*t;
   vec3 w=p-wind;
   // Empty border texels clamp to zero. Keep the full possible vertical
   // displacement of the rolling cloud noise (36.5 + 9.5 metres).
   if(t<=125.||abs(w.x)>${Fh/2}.||abs(w.z)>${Fh/2}.||
       w.y<${wd-46}.||w.y>${wd+r1+46}.)continue;
   vec4 roll=textureLod(uNoise,w.xz*.000647+vec2(.0003,-.0002)*uClock,1.5);
   w.y+=(roll.r-.5)*73.+(roll.g-.5)*19.;
   vec3 coord=w.xzy-vec3(0.,0.,${wd}.);
   vec3 loc=coord/vec3(${Fh}.,${Fh}.,${r1}.)+vec3(.5,.5,0.);
   float cloud=textureLod(uBanks,loc,0.).r;
   if(cloud>.0008){
     // Soften the near edge. Preserve the view of the racing line.
     vec2 noiseUV=w.xz*.0012+vec2(w.y*.0016,w.y*-.0017);
     vec4 turbulence=textureLod(uNoise,noiseUV,1.4);
     float curl=smoothstep(.318,.701,turbulence.r*.81+turbulence.g*.19)*1.61+.204;
     float s=cloud*(255./32768.)*curl*smoothstep(125.,543.,t)*stepM;
     float sk=uShadowStep>0.?sunlightAt(p):.68;
     lit+=s*(.704+.366*sk);
     tau+=s;
   }
 }
 float cloud=(1.-exp(-tau*.914))*valleyAmount;
 float opacity=(1.-air.x)*cloud;
 return air+vec2(opacity,opacity*lit/max(tau,.0001));
}
`,a1=`
 vec4 lighting=localLights/max(fac,.0001);
 vec3 highHaze=mix(uMist,vec3(.32,.39,.51),.065)*(1.-.34*uDusk);
 float forwardScatter=.149+.123*pow(sn,4.)+.652*pow(sn,19.);
 vec3 shaftLight=uSunlight*forwardScatter*(.79+.61*sn)*uSunPower+vec3(.028,.068,.105)*(1.-.9*uDusk);
 color=mix(color,highHaze,lighting.z)+lighting.w*shaftLight;
`;$t();var Bh=`
uniform highp sampler2D zBuffer;
uniform vec4 frustum;
uniform vec2 clipRange;
uniform mat4 viewToWorld;
uniform vec2 screenStep;
uniform float uRain;
uniform vec3 uSun;
uniform vec3 uMist;
uniform vec3 uSunlight;
uniform float uFog;
uniform float uDusk;
uniform float uNight;
float linearDepth(float z){
 return clipRange.x*clipRange.y/(clipRange.y*(1.-z)+clipRange.x*z);
}
float metres(vec2 uv){return linearDepth(texture2D(zBuffer,uv).r);}
vec3 rayAt(vec2 uv){return vec3((2.*uv-1.+frustum.zw)*frustum.xy,-1.);}
// Resolve reduced-resolution pixels to a single depth texel. Derive both
// tangents from integer neighbours of that texel, even on pixel boundaries.
ivec2 screenTexel(vec2 uv){return ivec2(floor(uv*vec2(textureSize(zBuffer,0))+.01));}
vec3 eyeTexel(ivec2 i){
 ivec2 q=clamp(i,ivec2(0),textureSize(zBuffer,0)-1);
 float d=linearDepth(texelFetch(zBuffer,q,0).r);
 return rayAt((vec2(i)+.5)*screenStep)*d;
}
vec3 eyeAt(vec2 uv){return eyeTexel(screenTexel(uv));}
float random(vec2 n){return fract(52.982*fract(dot(n,vec2(.06711,.005837))));}
`,l1=Bh+dn+`
layout(location=1) out highp vec4 localLight;
varying vec2 vUv;
uniform sampler2D uNoise;
uniform vec3 camPos;
uniform float uClock;
uniform float uSunPower;
uniform mat4 shaftMatrix;
uniform sampler2D shadowTex;
uniform int volumeSteps;
uniform int aoSteps;
${Qm}
${o1}
float occlusion(vec3 center,float j){
 float reach=aoSteps>=10?529.:155.;
 if(-center.z>reach||aoSteps==0)return 0.;
 // The close kernel covers hinges and tyres. At altitude, keep a roughly
 // constant pixel footprint for the contact of houses and trees with soil.
 float broad=smoothstep(44.,367.,-center.z);
 float radius=1.+broad*3.94;
 vec2 pixel=screenStep;
 ivec2 q=screenTexel(vUv);
 vec3 right=eyeTexel(q+ivec2(1,0))-center;
 vec3 left=center-eyeTexel(q-ivec2(1,0));
 vec3 up=eyeTexel(q+ivec2(0,1))-center;
 vec3 down=center-eyeTexel(q-ivec2(0,1));
 vec3 N=normalize(cross(abs(right.z)<abs(left.z)?right:left,abs(up.z)<abs(down.z)?up:down));
 vec2 r=min(vec2(.039,.065),vec2(.45*radius)/(-center.z*frustum.xy));
 float bright=0.,n=0.;
 vec2 v=vec2(cos(j*6.283),sin(j*6.283));
 for(int i=0;i<18;i++){
  if(i>=aoSteps)break;
  float scale=(float(i)+.435+.5*j)/float(aoSteps);
  v=mat2(-.7374,.6755,-.6755,-.7374)*v;
  vec2 u=vUv+v*(r*scale*scale+pixel*1.41);
  vec3 delta=eyeAt(u)-center;
  float dist=length(delta);
  float atten=1.-smoothstep(.025,1.14*radius,dist);
  bright+=max(0.,dot(N,delta)/max(.0001,dist)-.149)*atten;
  n+=1.;
 }
 return min(.69,bright/max(n,1.)*2.63)*(1.-broad*.13)*(1.-smoothstep(.58*reach,reach,-center.z));
}
float direct(vec3 coord){
 float edges=max(abs(coord.x-.5),abs(coord.y-.5));
 if(edges>.5||coord.z<0.||coord.z>1.)return .68;
 vec4 p=texture2D(shadowTex,coord.xy);
 float depth=dot(p,vec4(.99609375,.003890991,.0000152,.0000000596));
 float lit=smoothstep(-.0012,.00019,depth-coord.z);
 return mix(lit,.68,smoothstep(.424,.5,edges));
}
void main(){
 vec3 eye=eyeAt(vUv);
 float reach=min(length(eye),105.);
 vec3 ray=normalize(mat3(viewToWorld)*eye);
 float j=random(gl_FragCoord.xy);
 float ao=occlusion(eye,j);
 float scattering=0.,density=0.;
 vec3 p0=(shaftMatrix*vec4(camPos,1.)).xyz;
 vec3 ds=(shaftMatrix*vec4(ray,0.)).xyz;
 float stepLen=reach/float(volumeSteps);
 float h=0.;
 for(int i=0;i<34;i++){
   if(i>=volumeSteps)break;
   float d=(float(i)+j)*stepLen;
   vec3 p=camPos+ray*d;
   vec2 st=(p.xz+vec2(p.y*.72,p.y*1.72)+vec2(uClock*.52,.28*uClock))*.0047;
   vec4 a=textureLod(uNoise,st,.6);
   vec4 b=textureLod(uNoise,st.yx*.27+p.y*.006,1.4);
   float turbulence=.66*a.r+.14*a.a+.2*b.g;
   float cloud=smoothstep(.475,.758,turbulence);
   float uplift=exp(-abs(p.y-camPos.y)*.056);
   float moisture=(.35+(.38+cloud*1.7)*uplift)*(.00093+.00067*uRain)*uFog;
   float sigma=moisture*stepLen;
   vec3 q=p0+ds*d;
   float lit=direct(q);
   if(uShadowStep>0.){
     float gap=max(abs(q.x-.5),abs(q.y-.5));
     if(gap>.403)lit=mix(lit,sunlightAt(p),smoothstep(.403,.5,gap));
   }
   scattering+=lit*sigma*exp(-density);
   density+=sigma;
 }
 localLight=vec4(0.,0.,mountainAir(ray,length(eye),fract(j+.417)));
 if(uDusk>.09){
   float beams=beamsInMist(camPos,ray,reach,j);
   float sodium=streetMist(camPos,ray,reach);
   localLight.xy=vec2(beams,sodium);
 }
 // Reserve B for eye-space obscurance, and A for depth-aware resampling.
 gl_FragColor=vec4(density,scattering,ao,min(1.,log2(1.-eye.z)/12.));
}
`,c1=Bh+dn+`
uniform sampler2D streetVolume;
uniform sampler2D atmosphere;
uniform vec2 fogStep;
uniform float uSunPower;
vec3 resolveAir(vec3 color,vec2 uv){
 float z=metres(uv);
 vec3 volume=vec3(0.);
 vec4 localLights=vec4(0.);
 float fac=0.;
 vec2 offset=fract(uv/fogStep-.5);
 vec2 mid=uv-offset*fogStep;
 for(int i=0;i<4;i++){
  vec2 corner=vec2(float(i%2),float(i/2));
  vec4 d=texture2D(atmosphere,mid+corner*fogStep);
  vec2 uvw=1.-abs(offset-corner);
  float dz=abs(min(z,4095.)+1.-exp2(d.a*12.));
  float weight=(uvw.x*uvw.y+.067)/(1.+dz*28./max(1.,z));
  localLights+=texture2D(streetVolume,mid+corner*fogStep)*weight;
  volume+=d.rgb*weight;fac+=weight;
 }
 volume/=max(fac,.0001);
 color*=1.-volume.b*.89;
 vec3 ray=normalize(mat3(viewToWorld)*rayAt(uv));
 float sn=max(0.,dot(ray,uSun));
 float phase=.108+.42*pow(sn,4.)+1.82*pow(sn,25.);
 float fog=1.-exp(-volume.r);
 vec3 ambient=mix(uMist*.55,vec3(.26,.37,.49),.22)*(1.-.55*uDusk);
 vec3 direct=uSunlight*(.59+.41*sn)*phase*uSunPower*.72;
 ${a1}
 color=mix(color,ambient,fog)+volume.g*direct;
 color+=(led*localLights.x+amber*localLights.y)/max(fac,.0001);
 return color;
}
`,qi=s=>({value:s});function h1(s){return{...s,uBanks:qi(s1()),valleyAmount:qi(1),zBuffer:qi(null),viewToWorld:qi(new ue),frustum:qi(new Ie),clipRange:qi(new Ot),screenStep:qi(new Ot),camPos:qi(H()),shaftMatrix:qi(new ue),shadowTex:qi(null),aoSteps:qi(11),volumeSteps:qi(19),atmosphere:qi(null),streetVolume:qi(null),fogStep:qi(new Ot)}}function u1(s,t,e,i,n,r){let o=t.projectionMatrix.elements;s.viewToWorld.value.copy(t.matrixWorld),s.frustum.value.set(1/o[0],1/o[5],o[8],o[9]),s.clipRange.value.set(t.near,t.far),s.camPos.value.copy(t.position),s.shadowTex.value=e.shadow.map.texture,s.shaftMatrix.value.copy(e.shadow.matrix),s.zBuffer.value=i.depthTexture,s.screenStep.value.set(1/i.width,1/i.height),s.streetVolume.value=n.textures[1],s.atmosphere.value=n.texture,s.fogStep.value.set(1/n.width,1/n.height),s.aoSteps.value=r===0?6:r===4?16:11,s.volumeSteps.value=r===0?10:r===4?30:20}fe();fe();$t();var Oh=class{constructor(t,e,i){let n=Math.min(i?2048:4096,t.capabilities.maxTextureSize);this.r=t,this.u=e,this.source=new Ms(-1184,1184,933,-933,1,4490);let r=new ws(n,n,Cn);r.compareFunction=Ya,r.minFilter=Pe,r.magFilter=Pe,r.name="Ridge sunlight",this.map=new mi(n,n,{format:Kn,minFilter:Ri,magFilter:Ri,depthTexture:r}),this.materials=new Map,e.uValleyShadow.value=r,e.uShadowStep.value=1/n}depth(t){let e=t.alphaTest>0?t.map:null,i=(e?.uuid??"-")+"/"+t.alphaTest;if(this.materials.has(i))return this.materials.get(i);let n=new Co({map:e,alphaTest:t.alphaTest,colorWrite:!1,side:Lt});return this.materials.set(i,n),n}bake(t){let e=this.r,i=this.u,n=this.source,r=i.uSun.value;if(this.lastSun?.dot(r)>.999999&&this.map.depthTexture.version)return;let o=H(0,207,0);n.position.copy(o).addScaledVector(r,2200),n.lookAt(o),n.updateMatrixWorld();let a=e.getRenderTarget(),l=e.shadowMap.autoUpdate,c=[],h=[];try{t.traverseVisible(f=>{let d=f.material;if(d){if(!f.isMesh||d.transparent||!d.userData?.surfaceCapture||Array.isArray(d)){c.push(f),f.visible=!1;return}h.push([f,d]),f.material=this.depth(d)}}),e.shadowMap.autoUpdate=!1,e.setRenderTarget(this.map),e.render(t,n),i.uSunClip.value.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this.lastSun=r.clone()}finally{e.setRenderTarget(a),e.shadowMap.autoUpdate=l;for(let f of c)f.visible=!0;for(let[f,d]of h)f.material=d}}};function f1(s){s.uValleyShadow={value:null},s.uSunClip={value:new ue},s.uShadowStep={value:0},s.uShadowOrigin={value:H()}}var d1=`
 uniform highp sampler2DShadow uValleyShadow;
 uniform float uShadowStep;
 uniform mat4 uSunClip;
 uniform vec3 uShadowOrigin;
 float ridgeVisibility(vec3 point,vec3 n){
   float grazing=1.-clamp(dot(n,uSun),0.,1.);
   vec3 p=point+n*(.34+grazing*.66)*uShadowStep*4096.;
   vec3 q=(uSunClip*vec4(p,1.)).xyz*.5+.5;
   float edge=max(abs(q.x-.5),abs(q.y-.5));
   if(edge>=.497)return 1.;
   q.z-=.00013;
   vec3 a=vec3(.82,.38,0.)*uShadowStep;
   vec3 b=vec3(-.38,.82,0.)*uShadowStep;
   float sum=texture(uValleyShadow,q)*2.;
   sum+=texture(uValleyShadow,q+a)+texture(uValleyShadow,q-a);
   sum+=texture(uValleyShadow,q+b)+texture(uValleyShadow,q-b);
   return mix(sum/6.,1.,smoothstep(.451,.498,edge));
 }
`;$t();var WS="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",qS=`
varying vec2 vUv;
uniform sampler2D heightColor;
uniform sampler2D sourceLight;
uniform sampler2D baseLight;
uniform vec3 sunlight;
uniform vec3 ambient;
uniform vec3 sunDir;
uniform float texel;
uniform int iteration;
float altitude(vec2 p){return texture2D(heightColor,p).a;}
float castSun(float h){
 vec2 delta=normalize(vec2(sunDir.x,-sunDir.z));
 float slope=sunDir.y/length(sunDir.xz);
 float shadow=0.;
 for(int j=1;j<=36;j++){
   float t=float(j);
   float d=2.1+t*1.21+.019*t*t*t;
   vec2 q=vUv+delta*(d/2560.);
   float dy=altitude(q)-(h+.82+d*slope);
   float mask=1.-smoothstep(.468,.499,max(abs(q.x-.5),abs(q.y-.5)));
   shadow=max(shadow,smoothstep(-.65-d*.013,.96+d*.013,dy)*mask);
 }
 return 1.-shadow;
}
void main(){
 vec4 base=texture2D(heightColor,vUv);
 float h=base.a;
 if(iteration==0){
   vec2 ts=vec2(texel,0.);
   vec3 normal=normalize(vec3(altitude(vUv-ts)-altitude(vUv+ts),5120.*texel,altitude(vUv+ts.yx)-altitude(vUv-ts.yx)));
   float sun=castSun(h);
   vec3 L=(ambient*(.77+.23*normal.y)+sunlight*max(0.,dot(normal,sunDir))*sun)*.3183099;
   gl_FragColor=vec4(L*base.rgb,sun);
   return;
 }
 vec3 ei=vec3(0.);
 float blocked=0.;
 vec2 unit=vec2(.9659258,.258819);
 for(int dir=0;dir<12;dir++){
   unit=mat2(.8660254,.5,-.5,.8660254)*unit;
   float prev=0.;
   for(int stepIndex=0;stepIndex<7;stepIndex++){
     float d=2.8*exp2(float(stepIndex)*.902);
     vec2 q=vUv+unit*(d/2560.);
     float dz=max(0.,altitude(q)-h-.49);
     float elevation=dz*inversesqrt(d*d+dz*dz);
     // Integrate the additional visible band in projected solid angle.
     float omega=max(0.,elevation-prev);
     vec3 Li=texture2D(sourceLight,q).rgb;
     ei+=Li*omega;
     blocked+=omega;
     prev=max(elevation,prev);
   }
 }
 ei*=.0833333;blocked*=.0833333;
 if(iteration==1){
   vec3 direct=texture2D(baseLight,vUv).rgb;
   gl_FragColor=vec4(direct*(1.-blocked*.30)+ei*base.rgb,blocked);
 }else{
   gl_FragColor=vec4(ei,blocked);
 }
}`,pn=s=>({value:s});function p1(s){f1(s),s.uBake=pn(0),s.uCacheReady=pn(0),s.uGI=pn(0),s.uFirstBounce=pn(null),s.uIrradiance=pn(null),s.uRelief=pn(null)}var m1=d1+`
 uniform sampler2D uFirstBounce;
 uniform sampler2D uIrradiance;
 uniform sampler2D uRelief;
 uniform float uGI;
 uniform float uCacheReady;
 uniform float uBake;
`,g1=`
 if(uCacheReady>.5){
   vec2 q=vec2(vW.x,-vW.z)/2560.+.5;
   float inBounds=1.-smoothstep(.432,.498,max(abs(q.x-.5),abs(q.y-.5)));
   vec4 field=texture2D(uIrradiance,q);
   float occluded=texture2D(uFirstBounce,q).a;
   float heightDelta=abs(texture2D(uRelief,q).a-vW.y);
   float keep=(1.-smoothstep(3.,22.,heightDelta))*inBounds;
   float solar=mix(1.,mix(.144,1.,occluded),keep);
   float wide=smoothstep(33.,56.,length(vW-uShadowOrigin));
   if(wide>.001&&uShadowStep>0.){
     vec3 N=inverseTransformDirection(normal,viewMatrix);
     float direct=ridgeVisibility(vW,N);
     solar=mix(solar,min(solar,.092+.908*direct),wide);
     reflectedLight.indirectDiffuse*=1.-wide*.12*(1.-direct);
   }
   reflectedLight.directDiffuse*=solar;
   reflectedLight.directSpecular*=solar;
   reflectedLight.indirectDiffuse*=1.-field.w*keep*.685;
   reflectedLight.indirectDiffuse+=diffuseColor.rgb*field.rgb*keep*uGI;
 }else if(uShadowStep>0.&&uBake<.5){
   // On low precision targets keep direct ridge shadows without the cache.
   float fade=smoothstep(33.,56.,length(vW-uShadowOrigin));
   if(fade>.001){
     vec3 N=inverseTransformDirection(normal,viewMatrix);
     float sun=mix(1.,.092+.908*ridgeVisibility(vW,N),fade);
     reflectedLight.directDiffuse*=sun;
     reflectedLight.directSpecular*=sun;
   }
 }
`,Vh=class{constructor(t,e,i=!1){if(this.r=t,this.u=e,this.active=t.extensions.has("EXT_color_buffer_float"),this.valley=new Oh(t,e,i||!this.active),!this.active)return;let n=this.n=i?768:1280,r=(a,l=!1)=>new mi(a,a,{minFilter:Pe,magFilter:Pe,type:Fi,depthBuffer:l});this.surface=r(i?1280:2048,!0),this.direct=r(n),this.one=r(n),this.two=r(n),this.top=new Ms(-1280,1280,1280,-1280,1,2500),this.top.position.set(0,1310,0),this.top.up.set(0,0,-1),this.top.lookAt(0,0,0),this.screen=new Zn,this.eye=new ys,this.uniforms={heightColor:pn(this.surface.texture),sourceLight:pn(null),baseLight:pn(null),texel:pn(1/n),sunlight:pn(et()),ambient:pn(et()),sunDir:e.uSun,iteration:pn(0)};let o=new De({vertexShader:WS,fragmentShader:qS,uniforms:this.uniforms,depthWrite:!1,depthTest:!1});Ce(this.screen,new Oe(2,2),o,0,0,0,!1).frustumCulled=!1}capture(t){if(this.valley.bake(t),!this.active||this.captured)return;let e=this.r,i=e.shadowMap.autoUpdate,n=e.getRenderTarget(),r=[];t.traverseVisible(o=>{o.material&&!o.material.userData.surfaceCapture&&(o.visible=!1,r.push(o))}),e.shadowMap.autoUpdate=!1,this.u.uBake.value=1,this.u.uGI.value=0;try{e.setRenderTarget(this.surface),e.render(t,this.top),this.captured=!0}finally{for(let o of r)o.visible=!0;e.setRenderTarget(n),e.shadowMap.autoUpdate=i,this.u.uBake.value=0}}bake(t){if(!this.active)return;let e=this.r,i=this.uniforms,n=e.getRenderTarget();i.sunlight.value.copy(t.sun.color).multiplyScalar(t.sun.intensity),i.ambient.value.copy(t.hemi.color).multiplyScalar(t.hemi.intensity);for(let[r,o]of[this.direct,this.one,this.two].entries())i.iteration.value=r,i.sourceLight.value=r===0?null:r===1?this.direct.texture:this.one.texture,i.baseLight.value=r===0?null:this.direct.texture,e.setRenderTarget(o),e.render(this.screen,this.eye);this.u.uFirstBounce.value=this.direct.texture,this.u.uIrradiance.value=this.two.texture,this.u.uRelief.value=this.surface.texture,this.u.uGI.value=1.48,this.u.uCacheReady.value=1,e.setRenderTarget(n)}};var x1=`
 uniform sampler2D uStone;
 uniform sampler2D uStoneN;
 uniform sampler2D uMoss;
 uniform sampler2D uConcrete;
 uniform sampler2D uStucco;
 uniform sampler2D uRock;
 uniform sampler2D uRockN;
 uniform sampler2D uGrass;
 uniform sampler2D uGroundCover;
 uniform sampler2D uGroundCoverN;
 uniform sampler2D uGutter;

 vec3 faceWorld(vec3 p){return normalize(cross(dFdx(p),dFdy(p)));}
 mat3 surfaceFrame(vec3 N,vec3 pos,vec2 coord){
   vec3 dx=dFdx(pos),dy=dFdy(pos);
   vec2 a=dFdx(coord),b=dFdy(coord);
   vec3 side=cross(dy,N),up=cross(N,dx);
   vec3 T=side*a.x+up*b.x;
   vec3 B=side*a.y+up*b.y;
   float l=inversesqrt(max(1.e-15,max(dot(T,T),dot(B,B))));
   return mat3(T*l,B*l,N);
 }
 vec2 wallUv(vec3 p){
   vec3 n=abs(faceWorld(p));
   if(n.y>max(n.x,n.z))return p.xz;
   return vec2(n.x>n.z?p.z:p.x,p.y);
 }
 vec3 blendAxes(sampler2D sheet,vec3 p,vec3 n){
   vec3 wt=n*n;wt*=wt;wt/=max(.0001,dot(wt,vec3(1.)));
   return texture2D(sheet,p.zy).rgb*wt.x+texture2D(sheet,p.xz).rgb*wt.y+texture2D(sheet,p.xy).rgb*wt.z;
 }
`,v1=`
vec3 shape=normalize(vWN);
float zEye=length(cameraPosition-vW);
vec2 catchment=vW.xz+vW.y*vec2(.318,-.163);
vec4 moisture=texture2D(uNoise,catchment*.00112);
vec4 drift=texture2D(uNoise,vec2(vW.x-.8*vW.z,vW.y+.14*vW.x)*.0057);
vec4 rind=texture2D(uNoise,catchment*.0345+drift.ra*.042);
vec4 grass=texture2D(uNoise,vec2(dot(vW.xz,vec2(.7,.9)),vW.y-dot(vW.xz,vec2(.19,.22)))*.118);
vec3 stoneUv=vW*vec3(.128,.155,.125)+.072*(rind.arg-.5);
vec3 flake=blendAxes(uRock,stoneUv,shape);
vec3 deepRock=blendAxes(uRock,vW*vec3(.061,.051,.073)+.155*drift.rag,shape);
float weather=mix(moisture.g,drift.r,.54);
float grit=rind.r-.5;
vec3 outcrop=mix(flake*vec3(1.07,1.24,1.48),deepRock*vec3(1.29,1.18,1.03),smoothstep(.36,.634,weather));
float clefts=smoothstep(.17,.47,rind.a*.61+drift.a*.39);
float grey=dot(outcrop,vec3(.245,.678,.077));
vec3 shale=mix(outcrop,vec3(.85,.98,1.03)*grey,.59);
float ferric=smoothstep(.49,.731,drift.a+.35*grit);
shale*=mix(vec3(.71,.83,.93),vec3(.984,.949,.89),ferric);
shale*=.48+clefts*.39+.44*drift.a+.22*grass.r;
vec3 turf=blendAxes(uGrass,vW*.103+moisture.arg*.18,shape);
float leaf=clamp(5.58*dot(turf,vec3(.19,.58,.155)),.41,1.41);
float lush=smoothstep(.393,.72,drift.r*.48+rind.r*.52+.24*(grass.r-.5));
vec3 lichen=diffuseColor.rgb*mix(vec3(.56,.682,.86),vec3(1.089,1.011,.89),lush);
lichen*=mix(vec3(1.),vec3(1.23,1.16,.81),vStone.y*.73);
// A high frequency scan of broadleaf ground cover, ferns and shaded
// gravel, projected on the banks and in the pockets between rock faces.
vec3 coverCoord=vW*vec3(.159,.171,.164)+.123*(drift.arg-.5)+.46*moisture.raa;
vec3 broadleaf=blendAxes(uGroundCover,coverCoord,shape);
vec3 leafTone=clamp(broadleaf*vec3(4.58,4.52,8.95),vec3(.061),vec3(2.31));
float under=texture2D(uNoise,vec2(vW.x-.72*vW.z,vW.y+.46*vW.z)*.013).r;
float roadside=1.-smoothstep(56.,138.,zEye);
vec3 gravelAlbedo=vec3(0.);
if(roadside>.001){
  vec3 dryBed=blendAxes(uGutter,vW*.264+drift.rga*.13,shape);
  float wear=smoothstep(.42,.69,.29*grass.a+.35*rind.r+.36*drift.g+.163*(leaf-.75));
  gravelAlbedo=dryBed*vec3(1.16,1.23,1.19)*wear;
  lichen=mix(lichen,lichen*leafTone,roadside*.92);
  float bank=smoothstep(.254,.796,vStone.x);
  lichen=mix(lichen,gravelAlbedo,roadside*(.554+.285*bank)*wear);
  lichen*=mix(vec3(1.),vec3(.72,.81,.89),roadside*(1.-.54*vStone.y));
}
lichen*=mix(vec3(1.),leafTone,(1.-roadside)*.86);
float lightShift=.753*(grass.a-.5)+.412*(rind.g-.5)+.15*(grass.b-.5);
lichen*=max(.16,.64+leaf*.36+.87*grit+.9*(moisture.r-.5)+lightShift+.348*(under-.5));
float face=vStone.x+.38*(drift.a-.5)+.56*grit+.28*(grass.r-.5);
float rootCover=smoothstep(.271,.633,moisture.a*.26+under*.42+drift.r*.32);
float cut=smoothstep(.67,.972,face-.264*vStone.y-.393*rootCover-.285*(drift.g-.5));
float wet=clamp(.24+.4*uRain+.37*weather+.24*drift.g,0.,1.);
vec3 rockN=texture2D(uRockN,vec2(vW.x*.087-vW.z*.138,vW.y*.143+vW.z*.026)+.058*drift.ar).rgb*2.-1.;
vec3 moss=mix(lichen*.78,shale*(1.-wet*.21),smoothstep(.44,.96,face));
diffuseColor.rgb=max(vec3(.0018),mix(lichen,moss,cut));
`,y1=`
 vec3 rockPerturbation=vec3(rockN.r,rockN.g,rockN.r*.61);
 vec3 leafNorm=texture2D(uGroundCoverN,coverCoord.xz).rgb*2.-1.;
 vec3 frond=vec3(leafNorm.r,leafNorm.b-.745,leafNorm.g)*(.973*roadside+.222);
 rockPerturbation=mix(frond,rockPerturbation,cut);
 float strength=(.41+.49*cut)*(1.-.64*smoothstep(18.,184.,zEye));
 normal=normalize(normal+mat3(viewMatrix)*rockPerturbation*strength);
`,b1=`
vec3 cragAxis=faceWorld(vW);
vec2 direction=vec2(dot(vW.xz,vec2(.714,-.703)),vW.y+.17*vW.x+.183*vW.z);
vec4 breaking=texture2D(uNoise,direction*vec2(.0134,.0178));
vec4 crystal=texture2D(uNoise,direction*.0931+breaking.ra*.052);
vec4 longWave=texture2D(uNoise,vW.xz*.0043+vW.y*.0017);
vec3 rockCoord=vec3(vW.x,vW.y+vW.x*.176+vW.z*.188,vW.z)*vec3(.136,.182,.121);
rockCoord+=.087*(breaking.ara-.5);
vec3 roughRock=blendAxes(uRock,rockCoord,cragAxis);
vec3 fractured=blendAxes(uRock,vW*vec3(.239,.352,.252),cragAxis);
vec3 body=mix(roughRock,fractured,.06+.58*smoothstep(.27,.654,breaking.r));
vec4 grit=texture2D(uNoise,vec2(vW.x+vW.z*.674,vW.y)*vec2(.092,.018));
float metal=smoothstep(.36,.67,.6*longWave.r+.51*breaking.a);
float waterRock=clamp(.24+.36*uRain+.46*grit.r-.28*cragAxis.y,0.,1.);
float coat=smoothstep(.55,.73,.36*crystal.r+.57*breaking.r+.158*grit.a+.125*cragAxis.y);
vec3 shadowMoss=texture2D(uGroundCover,wallUv(vW)*.121+breaking.ra*.13).rgb;
vec3 stone=body*mix(vec3(.828,1.02,1.18),vec3(1.034,.98,.92),metal);
float split=abs(sin(direction.y*2.71+2.4*breaking.a+.482*crystal.a-.27*longWave.g));
float narrow=max(.053,min(.86,.38*fwidth(split)));
float joint=(1.-smoothstep(.0,narrow+.06,split))*(1.-smoothstep(.17,.79,fwidth(split)));
stone*=1.-joint*.72*smoothstep(.29,.62,breaking.g);
float grain=clamp(.72+1.02*(crystal.g-.5)+.58*breaking.a+.38*(grit.a-.5),.28,1.46);
diffuseColor.rgb*=mix(stone,shadowMoss*vec3(.64,.933,.724),.73*coat)*grain*(1.-waterRock*.31);
`,_1=`
 vec3 fissure=texture2D(uRockN,wallUv(vW)*vec2(.139,.181)+breaking.ra*.048).xyz*2.-1.;
 float fadeN=1.-smoothstep(42.,191.,length(cameraPosition-vW));
 vec3 weathered=surfaceFrame(cragAxis,vW,wallUv(vW))*vec3(fissure.xy,0.);
 normal=normalize(normal+(mat3(viewMatrix)*weathered)*(.26+.93*fadeN));
`,w1=`
 vec3 eyeRock=normalize(cameraPosition-vW);
 vec3 nRock=normalize(normal*mat3(viewMatrix));
 vec3 spec=reflect(-eyeRock,nRock);
 float rockShape=1.-max(0.,dot(eyeRock,nRock));
 float rockLit=smoothstep(.008,.47,reflectedLight.directDiffuse.g/max(.001,diffuseColor.g));
 float shine=pow(max(0.,dot(spec,uSun)),43.);
 vec3 sheen=skyTint(spec)*(.022+.18*pow(rockShape,4.))*.29*smoothstep(-.05,.88,spec.y);
 outgoingLight+=waterRock*waterRock*(1.-.84*coat)*(sheen*(1.-.81*uDusk)+uSunlight*shine*rockLit*.174);
`,Gh=`
vec2 masonryUv=vStone;
float wetFoot=1.-smoothstep(.95,2.1,masonryUv.y);
#ifdef RETAINING
 float wallTop=vRoadX.y;
 float wallHeight=masonryUv.y-1.;
 float underRim=wallTop-wallHeight;
 float lane=vRoadX.z;
 masonryUv.x+=lane*127.81;
#endif
vec4 wallNoise=texture2D(uNoise,masonryUv*vec2(.0194,.048));
vec4 grit=texture2D(uNoise,masonryUv*vec2(.183,.021));
vec4 strata=texture2D(uNoise,masonryUv*vec2(.0053,.0135));
vec4 lime=texture2D(uNoise,masonryUv*vec2(.56,.18));
// The stone faces are scanned in two different courses. A wide mask
// chooses patches of masonry. Gradual warp varies the bond across a bend.
vec2 blockCoord=masonryUv/2.68+.043*(wallNoise.ra-.5);
vec2 inset=vec2(-.758,1.056)*blockCoord+strata.rr*.178;
float older=smoothstep(.415,.546,.74*strata.r+.18*wallNoise.r+.08*wallNoise.a);
vec3 rockTexture=mix(texture2D(uStone,blockCoord).rgb,texture2D(uStone,inset).rgb,older);
vec3 stoneData1=texture2D(uStoneN,blockCoord).rgb;
vec3 stoneData2=texture2D(uStoneN,inset).rgb;
stoneData2.r=1.-stoneData2.r;
vec3 stoneData=mix(stoneData1,stoneData2,older);
vec3 moss=texture2D(uMoss,inset*vec2(1.3,1.12)).rgb;
float mossMask=smoothstep(.52,.631,wallNoise.r+.22*(grit.r-.5)+.34*(lime.a-.5)+.07*wetFoot);
float runoff=smoothstep(.46,.74,.39*grit.r+.42*wallNoise.r+.13*grit.a+.06*lime.r);
float deposit=smoothstep(.56,.67,grit.a*.41+strata.r*.36+lime.r*.23);
float seam=0.,stain=0.,underCap=0.;
#ifdef RETAINING
 // Pipe outlets are positioned at the same stagger as the damp streaks.
 float line=mod(vStone.x-lane*.9375,4.)-2.;
 float fromPipe=1.31-wallHeight;
 float below=smoothstep(-.03,.13,fromPipe);
 float drift=.067*(wallNoise.g-.5)+.048*(grit.r-.48);
 float distPipe=abs(line+drift*fromPipe+(.072+below*.22)*(lime.r-.5));
 float runoffWidth=.102+max(0.,fromPipe)*.142;
 float trail=1.-smoothstep(runoffWidth*.35,runoffWidth,distPipe);
 float halo=1.-smoothstep(.069,.276,length(vec2(line,fromPipe)));
 stain=max(halo,trail*below*(.37+grit.a*.83));
 float joint=abs(mod(vStone.x+.014*(lime.a-.5)+6.,12.)-6.);
 seam=(1.-smoothstep(.002,.026+fwidth(joint),joint))*(1.-smoothstep(.024,.16,fwidth(joint)));
 underCap=(1.-smoothstep(.16,.59,underRim+.12*(wallNoise.a-.5)));
 mossMask=max(mossMask,smoothstep(.41,.68,grit.r)*underCap);
#endif
#ifdef FIELD_WALL
  // Soil at the top of a cultivated retaining wall spills over in irregular
  // patches. Water darkens the joints, particularly beside the lower bank.
  vec4 growth=texture2D(uNoise,(vW.xz+vW.y*vec2(.57,-.42))*.024);
  float age=.36*growth.a+.28*grit.g+.36*growth.r;
  float verdant=smoothstep(.39,.682,age+.179*(wallNoise.r-.5)+wetFoot*.068);
  mossMask=max(mossMask,verdant);
#endif
vec3 stoneTone=rockTexture*vec3(.96,1.0,1.06)*(.32+.72*stoneData.z);
stoneTone=mix(stoneTone,vec3(.73,1.24,.66)*moss,mossMask*.92);
stoneTone=mix(stoneTone,vec3(.095,.146,.061),smoothstep(.62,.85,.57*grit.r+.25*lime.g+.18*strata.a)*mossMask*.51);
stoneTone*=.72+strata.a*.5+.47*(wallNoise.g-.5)+.25*(lime.g-.5);
stoneTone+=vec3(.083,.079,.062)*deposit*(1.-.7*mossMask);
float wallWater=clamp(.19*wetFoot+.79*runoff+.81*stain+.24*uRain,0.,1.);
stoneTone*=1.-.48*wallWater;
stoneTone*=(1.-.41*wetFoot)*(1.-.75*seam)*(1.-.65*underCap);
#ifdef FIELD_WALL
 vec3 turf=texture2D(uGroundCover,masonryUv*.23+growth.ar*.27).rgb;
 float green=smoothstep(.417,.736,age+.16*(lime.g-.5));
 stoneTone=mix(stoneTone*vec3(.67,.81,.89),turf*vec3(.44,.75,.54),.89*green);
 stoneTone*=.42+.73*growth.g+.28*(wallNoise.a-.5);
#endif
#ifdef RETAINING
 diffuseColor.rgb=stoneTone;
#else
 diffuseColor.rgb=stoneTone*(.89+.65*diffuseColor.rgb);
#endif
`,S1=`
 vec2 gritNormal=stoneData.xy*2.-1.;
 normal=normalize(mat3(viewMatrix)*surfaceFrame(faceWorld(vW),vW,blockCoord)*normalize(vec3(gritNormal*1.18,1.)));
`,M1=`
 vec3 eyeRock=normalize(cameraPosition-vW);
 vec3 nRock=normalize(normal*mat3(viewMatrix));
 vec3 rockRay=reflect(-eyeRock,nRock);
 float wetAngle=1.-abs(dot(eyeRock,nRock));
 float sheen=.026+.37*pow(max(0.,wetAngle),4.7);
 float specRock=max(0.,dot(rockRay,uSun));
 float selfShade=smoothstep(.03,.89,reflectedLight.directDiffuse.g/max(.0001,diffuseColor.g));
 float rockFlash=(.12*pow(specRock,29.)+.54*pow(specRock,127.))*selfShade;
 float shiny=wallWater*wallWater*(1.-.91*mossMask)*(1.-underCap)*(.36+lime.a*.88);
 float skySpace=.07+.48*smoothstep(-.08,.62,rockRay.y);
 outgoingLight+=shiny*(skySpace*skyTint(rockRay)*sheen*(1.-.84*uDusk)+uSunlight*rockFlash*uSunPower*.54);
`,T1=`
 vec2 track=vW.xz*.26;
 vec4 grit=texture2D(uNoise,track*.18);
 vec3 slab=texture2D(uConcrete,track).rgb;
 diffuseColor.rgb*=(.43+grit.a)*(.37+slab*vec3(3.34,3.47,3.68));
`,A1=`
 vec2 parcel=vW.xz+vec2(.016,.017)*vW.y;
 vec4 grassNoise=texture2D(uNoise,parcel*.088);
 vec4 cropShift=texture2D(uNoise,parcel*.008);
 vec3 blade=texture2D(uGroundCover,parcel*.111+cropShift.rr*.16).rgb;
 float strands=clamp(dot(blade,vec3(1.51,3.06,.43)),.19,1.43);
 vec3 dry=vec3(1.08,1.04,.82),cool=vec3(.64,.87,.96);
 diffuseColor.rgb*=mix(cool,dry,smoothstep(.23,.683,cropShift.r+.19*(grassNoise.g-.5)))*max(.32,.49+.72*strands+.73*(grassNoise.r-.5));
`,E1=`
 vec2 st=wallUv(vW);
 vec3 face=texture2D(uConcrete,st*.254).rgb;
 vec3 cement=texture2D(uStucco,st*vec2(.42,.56)).rgb;
 vec4 seep=texture2D(uNoise,st*vec2(.081,.0063));
 vec4 lichen=texture2D(uNoise,st*vec2(.015,.041));
 float variability=.61+.36*seep.a+.39*lichen.r;
 float stain=smoothstep(.43,.71,.74*seep.r+.26*lichen.a);
 float micro=dot(cement,vec3(.31,.60,.09))*3.97;
 vec3 castCement=diffuseColor.rgb*(face*vec3(3.37,3.76,4.31)+.08)*(.49+.52*micro);
 diffuseColor.rgb=castCement*variability*mix(vec3(1.),vec3(.55,.58,.50),stain*.86);
`,C1=`
 vec2 st=wallUv(vW);
 vec4 noiseBrick=texture2D(uNoise,st*vec2(.073,.018));
 vec4 stains=texture2D(uNoise,st*vec2(.015,.021));
 vec3 coat=texture2D(uStucco,st*.26+noiseBrick.r*.033).rgb;
 float wornPatch=smoothstep(.51,.69,stains.r*.56+noiseBrick.a*.44);
 float roughness=dot(coat,vec3(.33,.56,.11))*4.25;
 float textureGain=mix(1.,.48+.55*roughness,.54+.38*wornPatch);
 float mildew=.88+.21*noiseBrick.g-.31*wornPatch;
 vec3 face=faceWorld(vW);
 float toe=(1.-smoothstep(.19,2.05,vStone.y+.43*(noiseBrick.a-.5)))*(1.-abs(face.y));
 vec3 stained=mix(vec3(1.),vec3(.47,.51,.425),toe*(.66+.51*stains.r));
 diffuseColor.rgb*=textureGain*mildew*vec3(.94,.955,.967)*stained;
`,R1=`
 vec2 st=wallUv(vW);
 vec4 zinc=texture2D(uNoise,st*vec2(.07,.16));
 vec4 oil=texture2D(uNoise,st*vec2(.151,.018));
 float rust=smoothstep(.62,.78,zinc.r*.46+oil.a*.31+oil.r*.23);
 diffuseColor.rgb*=.39+.21*zinc.g+.24*oil.a+.16*zinc.b;
 diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.55,.26,.15),rust);
`,I1=`
 vec3 nv=normalize(normal*mat3(viewMatrix));
 vec3 rr=reflect(normalize(vW-cameraPosition),nv);
 float reflected=max(0.,dot(rr,uSun));
 float fresnel=pow(1.-abs(dot(nv,normalize(vW-cameraPosition))),3.);
 vec3 horizon=mix(vec3(.026,.029,.019),skyTint(rr),smoothstep(-.15,.4,rr.y));
 outgoingLight+=horizon*(.032+.19*fresnel)*(.6+.6*zinc.r);
 outgoingLight+=uSunlight*(pow(reflected,56.)*.65+pow(reflected,430.)*1.77)*(.53+.69*zinc.g)*(1.-uRain*.85);
`,P1=`
 vec3 windowN=normalize(normal*mat3(viewMatrix));
 vec3 windowR=reflect(normalize(vW-cameraPosition),windowN);
 vec3 windowSky=skyTint(windowR);
 float glassFres=pow(1.-abs(dot(windowN,normalize(vW-cameraPosition))),4.);
 vec2 glazing=wallUv(vW);
 float blind=.7+.22*step(.5,fract(glazing.y*9.4));
 vec2 aperture=abs(vStone-.5);
 vec2 da=max(fwidth(vStone)*.6,vec2(.003));
 float sash=1.-smoothstep(.017-da.x,.017+da.x,aperture.x);
 float crossbar=1.-smoothstep(.014-da.y,.014+da.y,abs(vStone.y-.72));
 float casing=max(smoothstep(.458-da.x,.458+da.x,aperture.x),smoothstep(.459-da.y,.459+da.y,aperture.y));
 float frame=max(casing,max(sash,crossbar))*(1.-smoothstep(.075,.42,da.x));
 float shade=.85+.15*smoothstep(.014,.29,vStone.y);
 float slat=texture2D(uNoise,vW.xy*.116+vW.z*.07).r;
 float drape=smoothstep(.16,.52,aperture.x+.37*(slat-.41));
 float lit=smoothstep(.06,.13,diffuseColor.r);
 outgoingLight+=windowSky*(.073+.26*glassFres)*(.18+smoothstep(.015,.45,windowR.y)*.85)*(1.-uDusk*.76);
 outgoingLight+=vec3(2.76,1.15,.33)*max(uDusk*.83,uRain*.28)*lit*blind;
 outgoingLight=mix(outgoingLight*shade,vec3(.14,.10,.063)*(.39+slat),drape*.61);
 outgoingLight=mix(outgoingLight,vec3(.162,.146,.123)*(.34+.79*slat)*(1.-uDusk*.71),frame*.78);
`;var D1=`
uniform sampler2D uSkyMap;
uniform sampler2D uStormMap;
uniform float uShower;
uniform vec4 uSkyFrame;
varying vec3 ray;
void main(){
 vec3 d=normalize(ray);
 float sn=max(0.,dot(d,uSun));
 float az=atan(d.z,d.x)-atan(uSun.z,uSun.x);
 float pitch=asin(clamp(d.y,-1.,1.));
 float elev=max(.005,asin(uSun.y));
 float altitude=mix(pitch*uSkyFrame.y/elev,uSkyFrame.y+(pitch-elev)*(1.570796-uSkyFrame.y)/(1.570796-elev),step(elev,pitch));
 vec2 uv=vec2(uSkyFrame.x+az*.15915494,clamp(altitude*.6366198,.0001,.9999));
 float lod=clamp(log2(max(1.,length(fwidth(d))*280.)),0.,3.);
 vec3 radiance=(exp2(textureLod(uSkyMap,uv,lod).rgb*8.5)-1.)*.125*uSkyFrame.z;
 vec3 cool=vec3(.71,.87,1.08);
 vec3 lit=mix(cool,vec3(1.74,1.11,.55),pow(sn,3.7)*uSkyFrame.w);
 vec3 cloud=max(vec3(.003),radiance*lit);
 vec3 c=mix(skyTint(d)*.6,cloud,.94);
 if(uNight>.5){
   c*=vec3(.43,.61,1.21);
   c+=vec3(.004,.008,.016)+.049*uSunlight*pow(sn,15.);
 }else if(uDusk>.4){
   c*=vec3(.61,.75,1.4);
   c+=uHorizon*pow(sn,5.)*1.06;
 }
 if(uShower>.01){
   vec2 humid=vec2(uv.x-.14+uClock*.00039,clamp(uv.y*1.31+.059,0.,1.));
   vec3 grey=(exp2(textureLod(uStormMap,humid,lod).rgb*8.5)-1.)*.125;
   float edge=grey.g*.25+.16*textureLod(uNoise,humid*1.98,1.).r;
   float cover=smoothstep(.164,.42,pitch+.052*(edge-.55))*(1.-.78*pow(sn,85.));
   vec3 bank=pow(max(grey,vec3(.013)),vec3(1.53))*vec3(.021,.027,.046);
   bank+=vec3(.018,.023,.035)+(.16*pow(sn,12.)+.48*pow(sn,45.))*uSunlight;
   c=mix(c,bank,.927*cover);
 }
 float sun=.36*pow(sn,33.)+1.05*pow(sn,265.)+3.97*pow(sn,1690.);
 float disc=smoothstep(.999952,.99997,sn)*21.;
 c+=uSunlight*(sun*(1.-.7*uNight)+disc*(1.+uNight*.8))*(1.-uRain*.984);
 vec3 low=mix(uMist,uHorizon,.49)+uSunlight*pow(sn,6.)*.73;
 c=mix(low,c,smoothstep(-.026,.137,d.y));
 gl_FragColor=vec4(min(c,vec3(34.)),1.);
}
`;fe();$t();function L1(){let t=new Uint8Array(4194304),e=Zt(68054);for(let n=0;n<t.length;n+=4)t[n]=t[n+1]=128;for(let n=0;n<8400;n++){let r=e()*1024,o=e()*1024,a=.87+Math.pow(e(),4.7)*5.28,l=a*(.77+.32*e()),c=a*(.89+.56*e()),h=e()*Ut;for(let f=Math.floor(r-l-2);f<=r+l+2;f++)for(let d=Math.floor(o-c-2);d<=o+c+2;d++){let u=((d+1024)%1024*1024+(f+1024)%1024)*4,p=(f-r)/l,x=(d-o)/c,g=Math.atan2(p,x),m=Math.sqrt(p*p+x*x)*(1+.073*Z(3*g+h)+.042*ft(6*g-h));if(m>1.12)continue;let v=1-rt(.814,1.105,m);t[u+2]>v*255||(t[u]=se(128+116*lt(p,-1,1)*v),t[u+1]=se(128+116*lt(x,-1,1)*v),t[u+2]=se(v*255),t[u+3]=se(255*rt(.47,.93,m)*v))}}let i=new Tn(t,1024,1024,Qi);return i.minFilter=xi,i.magFilter=Pe,i.generateMipmaps=!0,i.wrapS=i.wrapT=Ni,i.anisotropy=4,i.needsUpdate=!0,i}var k1=["paint","windscreen","carbon","satin"],U1=`
uniform sampler2D uDrops;
uniform highp samplerCube uStreetCube;
uniform float uCapture;
varying vec3 vLocal;
varying vec3 vAxis;
vec2 paintUV(vec3 p,vec3 n){
 vec3 a=abs(n);
 return a.y>=max(a.x,a.z)?p.xz:a.x>a.z?p.zy:p.xy;
}
`,N1=`
 vec2 anchor=paintUV(vLocal,vAxis);
 vec4 meniscus=texture2D(uDrops,anchor*1.406+.31);
 float droplet=smoothstep(.041,.75,meniscus.b);
 vec2 microSlope=meniscus.rg*2.-1.00392;
 float flake=texture2D(uNoise,anchor*1.22).b;
 diffuseColor.rgb*=1.+(flake-.5)*.16;
`,z1=`
 vec2 braid=vec2(anchor.x+anchor.y,anchor.x-anchor.y)*1050.;
 float weaveMask=1.-smoothstep(1.6,7.3,length(fwidth(braid)));
 float thread=(sin(braid.x)+cos(braid.y)+.47*sin(5.*braid.y));
 diffuseColor.rgb*=1.+.28*weaveMask*thread;
`;function F1(s){let t={paint:[.094,1.11,.4],windscreen:[.209,.64,.74],carbon:[.035,2.27,.29],satin:[.083,1.65,.48]}[s];return`
 if(uCapture<.5){
   vec3 V=normalize(vW-cameraPosition);
   vec3 N=normalize(normal*mat3(viewMatrix));
   vec3 T=normalize(abs(N.y)>.97?cross(N,vec3(0,0,1)):cross(N,vec3(0,1,0)));
   vec3 B=cross(N,T);
   float ndv=max(dot(N,-V),0.);
   float edge=pow(1.-ndv,4.);
   float coat=${t[0]}+edge*${t[2]};
   float glaze=texture2D(uNoise,anchor*.072).g-.5;
   vec3 slick=normalize(N+(T*glaze+B*(flake-.5))*.023);
   vec3 r=reflect(V,slick);
   vec3 envSpec=textureLod(uStreetCube,r,${t[1]}+glaze*.8).rgb;
   vec3 bead=normalize(slick+.85*(microSlope.x*T+microSlope.y*B));
   vec3 ray=reflect(V,bead);
   vec3 flash=textureLod(uStreetCube,ray,.62).rgb;
   envSpec=mix(envSpec,min(flash,vec3(5.2)),droplet*.9);
   float sunSpot=pow(max(0.,dot(ray,uSun)),115.)*droplet;
   float occl=smoothstep(.09,.46,vLocal.y);
   outgoingLight=mix(outgoingLight,min(envSpec,vec3(7.6)),min(.97,coat+.23*droplet)*(.33+.67*occl));
   outgoingLight+=uSunlight*sunSpot*uSunPower*.42;
   outgoingLight*=1.-meniscus.a*.24;
 }
`}var Sd=`
uniform sampler2D uSidewall;
varying vec3 vLocal;
varying vec3 vAxis;
`,B1=`
 float diam=length(vLocal.yz);
 float run=atan(vLocal.y,vLocal.z)*.159154943;
 float width=vLocal.x;
 float longitudinal=abs(fract((width+.009)*20.)-.5);
 float grooved=(1.-smoothstep(.05,.114,longitudinal))*step(abs(width),.095);
 float slit=abs(fract(run*62.-abs(width)*11.)-.5);
 float carve=1.-smoothstep(.034,.143,slit);
 carve*=smoothstep(.019,.072,abs(width));
 float rim=1.-smoothstep(.055,.12,abs(fract(run*99.)-.5));
 float grip=mix(.21*rim,max(grooved,carve),smoothstep(.351,.365,diam));
 float raised=texture2D(uSidewall,vec2(run+.5,(diam-.285)*15.68)).r*step(.119,width);
 float mottled=texture2D(uNoise,vec2(width,run*2.)*.934).g;
 diffuseColor.rgb*=(.64+.65*mottled)*(1.-grip*.78);
`,O1=`
 outgoingLight*=1.-grip*.62;
 outgoingLight=outgoingLight*(1.+.67*raised)+vec3(.063,.066,.07)*raised;
 outgoingLight+=vec3(.011,.012,.015)*(1.-grip)*mottled*smoothstep(.24,.37,diam);
`,V1=`
uniform sampler2D uVinyl;
uniform float uStriped;
uniform float uTeam;
`,G1=`
 float positionX=abs(vLocal.x);
 float sideMask=smoothstep(.667,.723,positionX)*(1.-smoothstep(.86,.982,vLocal.y))*smoothstep(.114,.154,vLocal.y);
 vec2 panel=vec2(.5+vLocal.z/5.12,vLocal.y/2.56);
 if(vLocal.x>0.)panel.x=1.-panel.x;
 else panel.y+=.5;
 vec4 wrapPaint=texture2D(uVinyl,panel);
 float label=uTeam*sideMask*wrapPaint.a;
 float brightness=dot(diffuseColor.rgb,vec3(.32,.54,.14));
 float white=1.-smoothstep(.042,.088,brightness);
 vec3 primary=mix(vec3(.004,.006,.012),vec3(.935,.884,.748),white);
 vec3 trimPaint=mix(vec3(.91,.903,.76),vec3(.64,.292,.033),white);
 float w=max(.001,fwidth(positionX));
 float bar=smoothstep(.021-w,.021+w,positionX)-smoothstep(.178-w,.178+w,positionX);
 float trim=smoothstep(.19-w,.19+w,positionX)-smoothstep(.203-w,.203+w,positionX);
 float across=smoothstep(.446,.493,vLocal.y)*uStriped;
 diffuseColor.rgb=mix(diffuseColor.rgb,primary,across*bar);
 diffuseColor.rgb=mix(diffuseColor.rgb,trimPaint,across*trim);
 diffuseColor.rgb=mix(diffuseColor.rgb,wrapPaint.rgb,label);
`;fe();$t();var Hh=128,Wh=8192,Ka=null;function Md(){if(Ka)return Ka;Ka=new Uint8Array(Hh*Wh);for(let s=0,t=0;s<Wh;s++){let e=(s+.5)*.25,i=ae(3.1,e*.125),n=ae(41.2,e*.25);for(let r=0;r<Hh;r++){let o=(r+.5)/8-8,a=1-rt(.08,.55,q(q(q(o)-2.42)-.89)),l=rt(4.35,5.95,q(o)),c=ae(o*.64+2.7,e*.25+9.6)*.194+ae(o*1.25,e*.5)*.097+ae(o*2.4,e+38)*.069+ae(o*4.5,e*2)*.038,h=ae(o*2.8+.11*n,e*.125)*.076+ae(o*7.65,e*.375)*.031,f=.42+i*.124+.079*n+c+h+.058*a+.154*l;Ka[t++]=Math.round(255*lt(f))}}return Ka}function XS(s,t,e=1){let i=Md(),n=lt(t*8+63.5,0,126.999),r=s*4-.5,o=wt(n),a=wt(r),l=(a&8191)*128+o,c=(a+1&8191)*128+o,h=nt(nt(i[l],i[l+1],n-o),nt(i[c],i[c+1],n-o),r-a)/255;return rt(.455,.76,h+(e-1)*.29)}var YS=()=>[-1,1].flatMap(s=>[0,1].map(t=>({side:s,i:t,lateral:s*(t?.928:.877),forward:t?-1.38:1.428,x:0,s:0,water:0})));function Ja(s,t){let e=s.patches||(s.patches=YS()),i=fn(s.d,s.dir),n=Z(s.angle),r=ft(s.angle),o=s.p.k,a=0,l=0;for(let c of e){let h=s.x+c.lateral*r+c.forward*n,f=(c.forward*r-c.lateral*n)/(1-lt(o*h,-.23,.23));c.s=i+f*s.dir,c.x=(h-.5*o*f*f)*s.dir,c.water=XS(c.s,c.x,t),a+=c.water,l+=c.water*c.side}s.water=a*.25,s.waterSide=l*.5}Oo();var Ed,Cd,Rd,Id,Di={};function Pd(s,t,e,i=!0){let n=new Tn(s,t,e,Kn,hi);return n.minFilter=i?xi:Pe,n.magFilter=Pe,n.generateMipmaps=i,n.wrapS=Xn,n.wrapT=Ni,n.needsUpdate=!0,n}function tM(s,t){let e=s.image,i=e.width,n=e.height,o=["monsoon","morning","rain","dusk"].includes(t)?2048:/^leaves/.test(t)?1782:/^tree/.test(t)?1008:["roadColor","roadNormal","fineNormal"].includes(t)?1024:768;if(i<=o)return;let a=document.createElement("canvas");a.width=o,a.height=Math.round(n*o/i);let l=a.getContext("2d");l&&(l.imageSmoothingQuality="high",l.drawImage(e,0,0,a.width,a.height),s.image=a,s.needsUpdate=!0)}async function vx(s=!1){let[{surfaces:t},e,i]=await Promise.all([Promise.resolve().then(()=>(Eg(),Ag)),Promise.resolve().then(()=>(ux(),hx)),Promise.resolve().then(()=>(xx(),gx))]);await Promise.all([Fr(e.rawGeometry),Fr(e.branches),i.preloadRelief()]);let n=i.readRelief(),{plants:r}=e;Ed=e.rawGeometry,Cd=e.species,Id=e.branches;let o=new Na;o.setCrossOrigin("anonymous");let a=Object.entries({...t,...r}).map(async([l,[c,h]])=>{let f=await o.loadAsync(c);s&&tM(f,l),f.name=l,f.colorSpace=h?Ci:hn,f.wrapS=Ni,["monsoon","morning","rain","dusk"].includes(l)||(f.wrapT=Ni),f.anisotropy=["roadColor","roadNormal","fineNormal","gutter"].includes(l)?s?8:12:s?2:4,Di[l]=f});Di.water=Pd(Md(),Hh,Wh),Di.water.anisotropy=8,[Rd]=await Promise.all([n,...a])}var yx=`
uniform vec3 uFocus;
float blurDisk(float z){
 return clamp((z-uFocus.x)/max(.34,z)*uFocus.y,-.045,.037);
}
vec3 portrait(vec2 uv,vec3 c,float angle){
 float z0=metres(uv);
 float focal=abs(blurDisk(z0));
 float reach=max(focal,.0041);
 vec2 span=vec2(screenStep.x/screenStep.y,1.)*reach;
 vec3 total=c;
 float weight=1.;
 vec2 dir=vec2(cos(angle),sin(angle));
 for(int i=0;i<38;i++){
  float x=sqrt((float(i)+.61)/38.);
  vec2 coord=uv+dir*x*span;
  float z=metres(coord);
  float blur=abs(blurDisk(z));
  float cover=1.-smoothstep(blur,blur+.0032,x*reach);
  if(z>z0+1.)cover*=smoothstep(.00017,.0061,focal);
  vec3 s=texture2D(src,coord).rgb;
  float w=cover*(.67+.5*clamp(max(s.r,max(s.g,s.b)),0.,2.));
  total+=s*w;weight+=w;
  dir=mat2(-.737368,.67549,-.67549,-.737368)*dir;
 }
 return total/weight;
}
`;var bx=`
uniform sampler2D uDrops;
uniform sampler2D uNoise;
uniform sampler2D uSpatter;
uniform float uSeat;
uniform mat3 uGlassRay;
uniform vec3 uGlassOrigin;
void lens(inout vec3 image,vec2 uv){
 vec3 q=rayAt(uv);
 vec3 ray=uGlassRay*q;
 float fz=max(.1,-ray.z+1.31*ray.y);
 float d=(.89+uGlassOrigin.z-1.31*uGlassOrigin.y)/fz;
 vec2 pt=(uGlassOrigin.xy+ray.xy*d)*vec2(1.,1.64806);
 // Separate side glass on the driver's left.
 bool side=pt.x<-.444;
 if(side){
  d=(.47+uGlassOrigin.x)/max(.05,-ray.x);
  pt=uGlassOrigin.zy+ray.zy*d;
 }
 float path=metres(uv);
 if(path<max(d-.031,side?.772:1.052)||side&&pt.y<-.265)return;
 float gap=length(pt-vec2(.312,-.53));
 float rhs=length(pt-vec2(1.018,-.53));
 float edge=abs(gap-.788);
 float wet=smoothstep(.771,.808,gap)*smoothstep(.687,.721,rhs);
 wet=max(wet,1.-smoothstep(-.48,-.388,pt.y));
 if(side)wet=.58;
 vec4 film=texture2D(uDrops,pt*vec2(.944,.819)+.05);
 float mask=film.b*(.031+wet*.952);
 if(!side){
    vec4 splash=texture2D(uSpatter,(pt+vec2(.5,.4))/vec2(1.6,.8));
    if(splash.b>mask){mask=splash.b*.76;film=splash;}
 }
 float glisten=texture2D(uNoise,pt*.087).g;
 float residue=texture2D(uNoise,vec2(gap*.93,.78)).a;
 vec2 bend=(film.rg-.502)*vec2(.048,.092);
 vec3 blurred=texture2D(src,uv+bend).rgb;
 vec3 rd=normalize(mat3(viewToWorld)*q);
 float facing=pow(max(0.,dot(rd,uSun)),7.)*(1.-.84*uRain);
 vec3 spec=vec3(.27,.29,.303)+uSunlight*facing*1.17;
 image=mix(image,blurred*.72,mask);
 image+=mask*spec*(.35+max(0.,film.g-film.r)*2.27);
 image*=1.-film.a*mask*.81;
 float sweep=1.-smoothstep(.0006,.0025,edge);
 float streak=smoothstep(.42,.62,glisten)*.018+residue*.019+.016*wet;
 image=image*vec3(.961,.996,.985)+spec*(streak+sweep*(side?0.:.14));
}
`;$t();var eM=`
float gustAt(vec2 anchor){
  float phase=dot(anchor,vec2(.272,.099));
  return sin(uClock*1.92-phase)*.62+sin(uClock*.779-phase*.61)*.38;
}
`,jh=`
#ifdef USE_INSTANCING
 vec3 root=instanceMatrix[3].xyz;
 float top=clamp(position.y,0.,1.);
 float breeze=gustAt(root.xz+position.xz*.4);
 float tips=sin(dot(root.xz,vec2(.81,.535))+uClock*3.81+position.x*2.82+position.z)*.29;
 float sway=top*top*(breeze+tips)*(.014+uShower*.012);
 transformed.x+=sway;
 transformed.z+=.61*sway;
#endif
`,iM=`
 float gust=gustAt(position.xz);
 float phase=dot(position.xz,vec2(1.13,1.56));
 float end=uv.y;
 float flap=sin(uClock*5.93-phase+end*4.1)*.047+sin(uClock*10.63-phase*2.03+uv.x*2.7)*.022;
 float roll=end*((.12+.081*uShower)*gust+end*flap);
 transformed.x+=roll*.72;
 transformed.z+=roll;
 transformed.y+=abs(roll)*.16+.032*end*gust;
`,nM=`
#ifdef USE_INSTANCING
 vec2 pole=instanceMatrix[3].xz;
 float end=mod(float(gl_InstanceID),2.)<.5?1.-uv.x:uv.x;
 float gust=gustAt(pole);
 float wave=sin(3.4*uClock+pole.x*1.12-end*4.42+uv.y*3.5);
 float flutter=sin(8.3*uClock-uv.y*7.7-end*9.13+pole.y*.445);
 transformed.z+=end*(gust*(.11+.09*uShower)+.052*wave+.022*flutter*end);
 transformed.y+=end*(.006*wave-.014);
#endif
`,sM=`
#ifdef USE_INSTANCING
 vec2 pos=instanceMatrix[3].xz;
 float breeze=dot(pos,vec2(.38,.113))+transformed.x*.7;
 float droop=max(0.,-transformed.y);
 transformed.x+=droop*(.038*gustAt(pos)+.013*cos(4.76*uClock+1.8*breeze));
 transformed.z+=droop*.039*sin(.74*breeze+uClock*2.);
#endif
`,_x={tree:jh,copse:jh,bough:jh,bark:jh,ivy:sM,pennant:iM,banner:nM};function wx(s){return Object.hasOwn(_x,s)?{head:`uniform float uShower;uniform float uClock;
`+eM,body:_x[s]}:{head:"",body:""}}function Sx(s,t,e,i,n,r){for(let l=0;l<=7;l++)for(let c=0;c<=6;c++){let h=c/6,f=l/7,d=t.clone().lerp(e,.026+.948*h).lerp(i,f);d.z+=(1-f)*f*Z(h*8.41+f*2.7+r)*.146,d.x+=Z(f*3.81+h*1.38+r)*.054*f*(1-f);let u=n.clone().multiplyScalar((c===0||c===6?.64:1)*(1-.23*f+.071*Z(10*h+r)));l===0&&u.lerp(et(15719868),.32);let p=s.v(d.x,d.y,d.z,u,h,f);if(c&&l){let x=p-6-1;s.i.push(x-1,x,p-1),l<7&&s.i.push(p-1,x,p)}}}fe();var Mx=`
uniform mat4 lastClip;
uniform mat4 inCar[6];
uniform mat4 carToClip[6];
uniform vec4 carCentre[6];
uniform float exposureRatio;
uniform float spanLimit;
uniform int tapLimit;

vec2 streak(vec2 uv,float d){
 vec4 eye=vec4(rayAt(uv)*d,1.);
 vec4 prev=lastClip*eye;
 for(int j=0;j<6;j++){
   vec3 c=carCentre[j].xyz;
   vec3 rel=c-eye.xyz;
   if(dot(rel,rel)>8.68)continue;
   vec4 local=inCar[j]*eye;
   // A tight chassis volume above the contact plane excludes the asphalt.
   // The two mirrors and the rear wing need extra room on either side.
   float halfWidth=local.y>.714&&local.y<1.18?1.189:1.098;
   if(abs(local.z)>2.506||abs(local.x)>halfWidth||local.y<.018||local.y>1.57)continue;
   prev=carToClip[j]*local;
   break;
 }
 if(prev.w<=0.)return vec2(0.);
 vec2 travel=(uv-(prev.xy/prev.w*.5+.5))*exposureRatio;
 vec2 p=travel/screenStep;
 float px=sqrt(dot(p,p));
 return travel*(min(1.,spanLimit/max(.01,px))*smoothstep(.47,1.4,px));
}
vec3 expose(vec2 uv,vec3 base,float grain){
 if(exposureRatio<=0.)return base;
 float depth=metres(uv);
 if(uSeat>.5&&depth<1.7)return base;
 vec2 delta=streak(uv,depth);
 float extent=length(delta/screenStep);
 if(extent<.51)return base;
 // Fewer samples over short paths. Give the centre a little more weight
 // to preserve fine markings. Reject foreground objects crossing the path.
 float taps=min(float(tapLimit),ceil(1.+extent*.86));
 float w=1.46;
 vec3 sum=w*base;
 float scale=1./max(.07,depth*.235);
 for(int i=0;i<12;i++){
   if(float(i)>=taps)break;
   float t=(float(i)+.19+.62*grain)/taps-.57;
   vec2 xy=uv+delta*t;
   float dz=abs(metres(xy)-depth)*scale;
   float k=(1.-smoothstep(.36,1.,dz))*(1.-abs(t)*.54);
   sum+=texture2D(src,xy).rgb*k;
   w+=k;
 }
 return sum/w;
}
`,Dd=()=>Array.from({length:6},()=>new ue),Or=s=>({value:s}),$h=class{constructor(){this.uniforms={lastClip:Or(new ue),inCar:Or(Dd()),carToClip:Or(Dd()),carCentre:Or(Array.from({length:6},()=>new Ie)),exposureRatio:Or(0),spanLimit:Or(0),tapLimit:Or(0)},this.clip=new ue,this.oldCars=Dd(),this.prevVisible=new Array(6).fill(!1),this.pos=new G,this.rot=new Fn,this.prev=-1,this.lens=null}update(t,e,i,n,r,o,a=0){let l=this.uniforms,c=i-this.prev,h=this.prev>=0&&i>=0&&c>1e-4&&c<.14&&this.lens===n&&this.pos.distanceToSquared(t.position)<121&&Math.abs(t.quaternion.dot(this.rot))>.99;if(l.exposureRatio.value=0,h){let f=.00271+a*.00314;l.exposureRatio.value=Math.min(1.2,f/c),l.spanLimit.value=o*(.0138+a*.0106),l.tapLimit.value=r===0?5:r===4?12:9,l.lastClip.value.multiplyMatrices(this.clip,t.matrixWorld)}if(this.prev=i,this.lens=n,!(i<0)){for(let f=0;f<6;f++){let d=e[f]?.g,u=!!d?.visible,p=l.carCentre.value[f].set(0,1e5,0,0);if(u){if(h&&this.prevVisible[f]){let x=l.inCar.value[f];x.multiplyMatrices(t.matrixWorldInverse,d.matrixWorld),p.set(0,.716,0,1).applyMatrix4(x),x.invert(),l.carToClip.value[f].multiplyMatrices(this.clip,this.oldCars[f])}this.oldCars[f].copy(d.matrixWorld)}this.prevVisible[f]=u}this.clip.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this.pos.copy(t.position),this.rot.copy(t.quaternion)}}};fe();$t();function rM(s,t){let e=Gt(s-1.4,t),i=Gt(s+1.4,t),n=Gt(s,t),r=H(n.rx,n.bank,n.rz).cross(H(i.x-e.x,i.y-e.y,i.z-e.z)).normalize();return new wn().setFromNormalAndCoplanarPoint(r,H(n.x,n.y,n.z))}var Kh=class{constructor(t,e){this.r=t,this.u=e,this.mirror=new pi,this.rt=new mi(32,32,{type:t.extensions.has("EXT_color_buffer_float")?Fi:hi,minFilter:xi,magFilter:Pe,generateMipmaps:!0,depthBuffer:!0,samples:0}),this.rt.texture.name="Wet road reflection",this.u.uMirror={value:this.rt.texture},this.u.uMirrorView={value:new ue},this.u.uMirrorPlane={value:new Ie},this.u.uMirrorActive={value:0}}resize(t,e,i){let n=i===4?.9:i===0?.46:.692;this.rt.setSize(st(4,se(t*n)),st(4,se(e*n)))}render(t,e,i,n,r,o){let a=this.mirror,l=this.r,c=this.u,h=rM(i,n),f=h.normal,d=h.distanceToPoint(e.position);if(d<=.05||d>105){c.uMirrorActive.value=0;return}c.uMirrorActive.value=lt(1-(d-30)/75),c.uMirrorPlane.value.set(f.x,f.y,f.z,h.constant);let u=a.position.copy(e.position).addScaledVector(f,-2*d),p=e.getWorldDirection(H()).reflect(f);a.up.set(0,1,0).applyQuaternion(e.quaternion).reflect(f),a.lookAt(p.add(u)),a.near=e.near,a.far=e.far,a.updateMatrixWorld();let x=a.projectionMatrix.copy(e.projectionMatrix),g=x.elements;g[0]*=.963,g[5]*=.963,g[8]*=.963,g[9]*=-.963,c.uMirrorView.value.multiplyMatrices(x,a.matrixWorldInverse),h.constant+=.011,h.applyMatrix4(a.matrixWorldInverse);let m=new Ie(...h.normal.toArray(),h.constant),v=new Ie(Math.sign(m.x),Math.sign(m.y),1,1).applyMatrix4(x.clone().invert());m.multiplyScalar(2/m.dot(v)),g[2]=m.x,g[6]=m.y,g[10]=m.z+1,g[14]=m.w,a.projectionMatrixInverse.copy(x).invert();let b=l.shadowMap.autoUpdate,_=l.getRenderTarget(),T=o.position.clone();r.visible=!1,o.position.copy(u),l.shadowMap.autoUpdate=!1;try{l.setRenderTarget(this.rt),l.render(t,a)}finally{l.setRenderTarget(_),l.shadowMap.autoUpdate=b,r.visible=!0,o.position.copy(T)}}};var Ge=s=>({value:s}),Ax=["uNight","uClock","uDusk","uRain","uFog","uSunPower"],Ex=["uZenith","uMist","uHorizon","uSunlight","uSun"],eu={};for(let s of Ax)eu[s]=Ge(0);for(let s of Ex)eu[s]=Ge(H());var St=eu;p1(St);$m(St);St.uGroveEye=Ge(new Ie(0,-1e4,0,106));St.uScreenHeight=Ge(900);St.uShower=Ge(0);St.uCars=Ge(Array.from({length:6},()=>new Ie(-200,0,1,0)));St.uTail=Ge(new Float32Array(6));function Cx(s){for(let t=0;t<6;t++){let e=s[t];e?(St.uCars.value[t].set(e.s,e.x,e.dir,e.angle),St.uTail.value[t]=e.brake?1:e.boost?-(e.model===1?.11:.672):.45):St.uCars.value[t].x=-200}}function oM(){let s=512,t=Zt(722),e=new Uint8Array(s*s*4),i=new Float32Array(256*256);for(let o=0;o<i.length;o++)i[o]=t();function n(o,a,l){o*=l,a*=l;let c=o|0,h=a|0,f=l-1,d=c+1&f,u=(h+1&f)<<8;return o=zo(o-c),a=zo(a-h),h<<=8,nt(nt(i[c+h],i[d+h],o),nt(i[c+u],i[d+u],o),a)}for(let o=0;o<s*s;o++){let a=o%s/s,l=(o/s|0)/s,c=n(a,l,8),h=n(a,l,16),f=n(a,l,32),d=n(a,l,64),u=n(a,l,128),p=n(a,l,256),x=o*4;e[x]=255*(.36*c+.25*h+.16*f+.11*d+.07*u+.05*p),e[x+1]=255*(.46*d+.26*u+.18*p+.1*t()),e[x+2]=255*t(),e[x+3]=255*(.42*f+.25*d+.16*u+.12*p+.05*t())}let r=new Tn(e,s,s);return r.magFilter=Pe,r.minFilter=xi,r.generateMipmaps=!0,r.wrapS=r.wrapT=Ni,r.needsUpdate=!0,r}var Rx=`uniform vec4 uCars[6];uniform float uTail[6];uniform sampler2D uNoise;
`+Ax.map(s=>"uniform float "+s+";").join(`
`)+`
`+Ex.map(s=>"uniform vec3 "+s+";").join(`
`)+`
`,Ix=`
vec3 skyTint(vec3 dir){
 float h=max(dir.y,0.);
 float facing=max(0.,dot(dir,uSun));
 return mix(uHorizon,uZenith,1.-exp(-4.15*h)) + uSunlight*(.33*pow(facing,6.)+.30*pow(facing,19.))*(1.-uRain*.72);
}
vec3 haze(vec3 c,vec3 w){
 vec3 v=w-cameraPosition;
 float d=length(v);
 vec3 dir=v/d;
 float h=clamp(-dir.y,0.,1.);
 float sunlight=pow(max(dot(dir,uSun),0.),5.);
 float reach=max(0.,d-22.);
 float fog=reach*(.000269+.000276*smoothstep(301.,2410.,d))*uFog;
 float low=1.+h*.98+.57*clamp((135.-w.y)*.003,0.,1.);
 float peak=clamp(.48+.64*(w.y-129.)/344.,0.,1.);
 vec3 valley=mix(vec3(.61,.956,1.042),vec3(.573,.784,.917),peak);
 vec3 fCol=mix(uMist*valley,skyTint(dir),smoothstep(692.,4270.,d)*(.67-.31*peak))+uSunlight*sunlight*.081;
 float weight=exp(-fog*low);
 vec3 mist=mix(c,fCol,1.-weight);
 return mist+uSunlight*pow(max(0.,dot(dir,uSun)),35.)*.059*(1.-uRain)*smoothstep(10.,217.,d);
}
`,aM=i1,lM=n1,cM=`
vec3 eye=normalize(cameraPosition-vW);
float scatter=pow(max(dot(-eye,uSun),.0),3.);
vec3 backGlow=mix(vec3(.78,.92,.72),uSunlight*vec3(1.,1.22,.83),scatter);
outgoingLight=outgoingLight*.76+diffuseColor.rgb*backGlow*(.42+scatter*.83)*(1.0-.69*uDusk)*(1.-.876*uNight);
outgoingLight*=vec3(.94,1.09,.98);
`,Tx=`
 // Remove the top projection when looking up from the road.
 if(vMapUv.x>.66667)diffuseColor.a*=smoothstep(.061,.329,normalize(cameraPosition-vW).y);
`,hM={tree:Tx,copse:Tx,lane:T1,garden:A1,crag:b1,terrain:v1,stone:Gh,terrace:Gh,bank:Gh,road:aM,house:C1,steel:R1,concrete:E1},uM=["lane","garden","crag","terrain","house","steel","concrete","stone","terrace","bank","window"];function ui(s,t=""){return s.userData.surfaceKind=t,s.customProgramCacheKey=()=>t+"AIR",s.userData.surfaceCapture=!!s.isMeshLambertMaterial&&!s.transparent,s.onBeforeCompile=e=>{Object.assign(e.uniforms,eu),t==="paint"&&Object.assign(e.uniforms,s.userData.finish);let i=t==="bank"||t==="stone"||t==="terrace",n=t==="road"||i||t==="window"||t==="terrain"||t==="house",r=k1.includes(t),o=t==="tread",a=r||o,l=r?N1+(t==="carbon"?z1:t==="paint"?G1:""):o?B1:"",c=r?F1(t):o?O1:"",h=wx(t),f=t==="bough"||t==="bark"||t==="copse",d=t==="tree"||t==="bough"||t==="copse",u=f?"uniform vec4 uGroveEye;varying float vTreeLod;":"",p=f?"uniform float uBake;"+u:"",x=f?`if(uBake<.5&&vTreeLod${t==="copse"?"<=0.":">=1."})gl_Position=vec4(2.,2.,2.,1.);`:"",g=f?`
    if(uBake<.5){
      float threshold=fract(52.982*(fract(dot(gl_FragCoord.xy,vec2(.06711,.005838)))));
      if(vTreeLod ${t==="copse"?"<=":">"} threshold)discard;
    }
    `:"";e.vertexShader=p+h.head+(a?Sd:"")+`varying vec3 vW; varying vec3 vWN; varying vec2 vStone;varying vec3 vRoadX;
`+e.vertexShader.replace("#include <project_vertex>",`
    ${h.body}
    ${f?"vTreeLod=smoothstep(uGroveEye.w-32.,uGroveEye.w,distance(uGroveEye.xyz,instanceMatrix[3].xyz));":""}
    #include <project_vertex>
    ${x}
    vW=(vec4(mvPosition.xyz, 1.)*viewMatrix).xyz + cameraPosition;
    vWN=vec3(0.,1.,0.);
    ${a?"vLocal=position;vAxis=normal;":""}
    ${["terrain","road"].includes(t)?"vWN=normal;":""}
    ${n?"vStone=uv;":""}
    ${t==="road"||t==="bank"?"vRoadX=color.rgb;":""}
   `);let m=t==="road"||t==="lamp"?"":s.isMeshLambertMaterial||s.isMeshStandardMaterial?"outgoingLight+=lampDiffuse(vW,inverseTransformDirection(normal,viewMatrix),diffuseColor.rgb,"+(r?".86":t==="steel"?".52":".0")+");":s.isMeshBasicMaterial&&s.map?"outgoingLight*=1.-.73*uNight;outgoingLight+=uNight*mainBeams(vW)*diffuseColor.rgb*3.11;":"";e.fragmentShader=u+(t==="bank"?`#define RETAINING
`:t==="terrace"?`#define FIELD_WALL
`:"")+(r?U1:o?Sd:"")+(t==="paint"?V1:"")+`varying vec3 vW; varying vec3 vWN; varying vec2 vStone;varying vec3 vRoadX;
`+Rx+Ix+m1+dn+Jm+(t==="road"?e1:uM.includes(t)?x1:"")+e.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+g+(hM[t]||l)).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+(d?`if(!gl_FrontFacing)normal=-normal;
`:"")+(t==="terrain"?y1:t==="crag"?_1:i?S1:"")).replace("#include <alphatest_fragment>",`#include <alphatest_fragment>
 if(uBake>.5){gl_FragColor=vec4(clamp(diffuseColor.rgb,.008,.94),vW.y);return;}
`).replace("#include <aomap_fragment>",`#include <aomap_fragment>
`+(s.isMeshLambertMaterial||s.isMeshStandardMaterial?g1:"")).replace("#include <opaque_fragment>",(t==="road"?lM:t==="crag"?w1:i?M1:d||t==="herb"||t==="ivy"?cM:t==="lamp"?"outgoingLight+=vec3(5.,3.,1.23)*max(uDusk,uRain*.24);":t==="window"?P1:t==="steel"?I1:c)+`
`+m+`
 outgoingLight=haze(outgoingLight,vW);
#include <opaque_fragment>`)},s}function Kt(s="",t={}){return ui(new Cr({vertexColors:!0,...t}),s)}var fM=Rx+Ix+D1,as=[{name:"Afterglow",map:"monsoon",frame:[.637329,.22473,.91,.92],sun:[.84,.203,.65],sky:3567260,horizon:16768163,haze:7836579,light:16759401,amb:12703222,power:4.86,hemi:1.71,fog:1.08,dusk:.04,rain:0},{name:"Mountain air",map:"morning",frame:[.613,.21,.89,.13],sun:[-.55,.44,.6],sky:2651564,horizon:14939391,haze:8892353,light:16771e3,amb:12901887,power:3.76,hemi:2.1,fog:.88,dusk:0,rain:0},{name:"After rain",map:"rain",frame:[.467,.606,.48,.32],sun:[.55,.44,-.66],sky:6716301,horizon:13226444,haze:10007739,light:16772041,amb:13754095,power:1.18,hemi:1.96,fog:1.99,dusk:.18,rain:1},{name:"Blue hour",map:"dusk",frame:[.59155,.219,.204,.96],sun:[-.83,.18,.36],sky:1585505,horizon:16742219,haze:5401489,light:16748382,amb:8759010,power:1.64,hemi:1.23,fog:1.35,dusk:1,rain:0},{name:"Midnight",map:"monsoon",frame:[.637329,.22473,.055,.018],sun:[-.62,.32,-.58],sky:595247,horizon:1781828,haze:1584191,light:10141183,amb:7245246,power:.71,hemi:.79,fog:1.83,dusk:1,rain:0,night:1},{name:"Sunshower",map:"monsoon",frame:[.637329,.22473,.612,.83],sun:[.84,.228,.65],sky:4152188,horizon:13610639,haze:7111055,light:16760435,amb:10993121,power:3.76,hemi:1.41,fog:1.48,dusk:.265,rain:.375,shower:1}],Qh=class{constructor(t,e){St.uNoise=Ge(oM()),St.uSeat=Ge(0),St.uSpatter=Ge(null),St.uFocus=Ge(H(0,0,1)),St.uSeatLook=Ge(H(1,0,0)),St.uGlassOrigin=Ge(H()),St.uGlassRay=Ge(new ye),St.uDrops=Ge(L1()),St.uCapture=Ge(0),St.uStreetCube=Ge(null),St.uSkyMap=Ge(null),St.uStormMap=Ge(Di.rain),St.uSkyFrame=Ge(new Ie),St.uWet=Ge(1);for(let[n,r]of Object.entries(Di))St["u"+n[0].toUpperCase()+n.slice(1)]=Ge(r);this.scene=t,this.renderer=e,this.sky=Ce(t,new Er(5900,48,20),new De({uniforms:St,vertexShader:"varying vec3 ray; void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:fM,side:Pi,depthWrite:!1}),0,0,0,!1),this.sky.renderOrder=9;let i=this.sun=new Ba;t.add(i,i.target),this.hemi=new Fa,t.add(this.hemi),e.shadowMap.enabled=!0,e.shadowMap.type=Lc,i.castShadow=!0,i.shadow.mapSize.set(2048,2048),Object.assign(i.shadow.camera,{near:1,far:260,left:-60,right:60,bottom:-60,top:60}),i.shadow.camera.updateProjectionMatrix(),i.shadow.bias=-14e-5,i.shadow.normalBias=.035,i.shadow.intensity=.88,this.set(0)}set(t){let e=this.state=as[t];St.uSkyMap.value=Di[e.map],St.uSkyFrame.value.set(...e.frame),St.uShower.value=e.shower||0,St.uNight.value=e.night||0,St.uSunPower.value=e.power,St.uWet.value=e.rain?1.28:1,St.uSun.value.set(...e.sun).normalize(),St.uRain.value=e.rain,St.uDusk.value=e.dusk,St.uFog.value=e.fog;for(let[i,n]of[["uZenith",e.sky],["uMist",e.haze],["uHorizon",e.horizon],["uSunlight",e.light]]){let r=et(n);St[i].value.set(r.r,r.g,r.b)}St.uSunlight.value.multiplyScalar(e.night?.136:1-e.dusk*.73),this.sun.color.set(e.light),this.sun.intensity=e.power,this.hemi.color.set(e.amb),this.hemi.intensity=e.hemi,this.hemi.groundColor.set(e.night?1515829:e.dusk>.5?4603495:8549993),this.sky.material.uniformsNeedUpdate=!0}follow(t,e,i){St.uClock.value=e,St.uShower.value=(this.state.shower||0)*(.846+.093*Z(.479*e)+.061*Z(.984*e)),this.sky.position.copy(t.position);let n=St.uSun.value,r=this.sun,o=H(0,1,0).cross(n).normalize(),a=n.clone().cross(o),l=120/r.shadow.mapSize.x,c=r.target.position.copy(i);c.addScaledVector(o,Math.round(c.dot(o)/l)*l-c.dot(o)),c.addScaledVector(a,Math.round(c.dot(a)/l)*l-c.dot(a)),St.uShadowOrigin.value.copy(c),r.position.copy(c).addScaledVector(n,135)}},dM="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",Jh=(s,t,e=dM)=>new De({vertexShader:e,fragmentShader:s,uniforms:t,depthTest:!1,depthWrite:!1}),Ld="varying vec2 vUv;uniform sampler2D src;uniform vec2 px;",pM=Ld+`
uniform float firstPass;
void main(){
 vec3 col=texture2D(src,vUv).rgb*4.;
 col+=texture2D(src,vUv+px).rgb;
 col+=texture2D(src,vUv-px).rgb;
 col+=texture2D(src,vUv+vec2(px.x,-px.y)).rgb;
 col+=texture2D(src,vUv+vec2(-px.x,px.y)).rgb;
 col*=.125;
 float lum=max(max(col.r,col.g),col.b);
 col*=mix(1.,smoothstep(.65,1.55,lum),firstPass);
 gl_FragColor=vec4(min(col,vec3(5.)),1.);
}`,mM=Ld+`
void main(){
 vec3 col=texture2D(src,vUv).rgb*.227027;
 col+=(texture2D(src,vUv+px*1.384615).rgb+texture2D(src,vUv-px*1.384615).rgb)*.316216;
 col+=(texture2D(src,vUv+px*3.230769).rgb+texture2D(src,vUv-px*3.230769).rgb)*.070270;
 gl_FragColor=vec4(col,1.);
}`,gM=Bh+`
varying vec2 vUv;
flat out float sunVisibility;
uniform vec3 sunPos;
void main(){
 vUv=uv;
 gl_Position=vec4(position.xy,0.,1.);
 sunVisibility=0.;
 if(sunPos.z>.001&&min(sunPos.x,sunPos.y)>.0&&max(sunPos.x,sunPos.y)<1.){
   for(int j=0;j<7;j++){
     float theta=float(j)*2.4;
     sunVisibility+=smoothstep(340.,4550.,metres(sunPos.xy+vec2(cos(theta),sin(theta))*.007))/7.;
   }
 }
}`,xM=Ld+c1+bx+yx+Mx+`
uniform sampler2D glow1;uniform sampler2D glow2;uniform sampler2D glow3;
uniform float clock;uniform float dusk;uniform float aspect;
uniform vec3 sunPos;
flat in float sunVisibility;
vec3 film(vec3 v){
 v=max(vec3(0.),v-.004);
 return clamp((v*(2.51*v+0.03))/(v*(2.43*v+.59)+.14),0.,1.);
}

void main(){
 vec2 uv=vUv;vec2 off=uv-vec2(.5,.52);
 float radius=dot(off,off);
 float r=random(gl_FragCoord.xy+fract(clock)*100.);
 vec3 col=texture2D(src,uv).rgb;
 col=expose(uv,col,r);
 if(uFocus.y>0.)col=portrait(uv,col,r*6.283185);
 if(uSeat>.5)lens(col,uv);
 col=resolveAir(col,uv);
 vec3 glow=texture2D(glow1,uv).rgb*.23+texture2D(glow2,uv).rgb*.28+texture2D(glow3,uv).rgb*.49;
 col+=glow*(.245+dusk*.19);
 if(sunVisibility>0.){
   vec2 path=(sunPos.xy-uv)*vec2(aspect,1.);
   float radial=length(path);
   vec2 s=sunPos.xy-.5;
   float lens=length((off+s*.69)*vec2(aspect,1.));
   float star=0.;
   if(radial*4.7<1.)star=pow(max(0.,cos(atan(path.y,path.x)*6.)),34.)*.48*pow(max(0.,1.-radial*4.7),4.);
   col+=((star+.13*pow(max(1.-radial*1.4,0.),4.))*uSunlight+vec3(.016,.036,.021)*(1.-smoothstep(.032,.065,lens)))*sunPos.z*sunVisibility;
 }
 col*=1.-smoothstep(.05,.59,radius)*.36;
 col=film(col*(.88+.13*dusk)*uFocus.z);
 col=pow(col,vec3(.455));
 float l=dot(col,vec3(.22,.64,.14));
 col=mix(vec3(l),col,.96);
 col+=vec3(-.009,.008,.023)*(1.-l);
 col+=(r-.5)*.012;
 gl_FragColor=vec4(col,1.);
}`,tu=class{constructor(t){this.r=t,this.mirror=new Kh(t,St),this.scene=new Zn,this.cam=new ys,this.q=Ce(this.scene,new Oe(2,2),null,0,0,0,!1),this.q.frustumCulled=!1;let e=Ge(null),i=Ge(new Ot);this.down=Jh(pM,{src:e,px:i,firstPass:Ge(0)}),this.blur=Jh(mM,{src:e,px:i}),this.volume=h1(St),this.scatter=Jh(l1,this.volume),this.shutter=new $h,this.final=Jh(xM,{...this.volume,...this.shutter.uniforms,src:Ge(null),glow1:Ge(null),glow2:Ge(null),glow3:Ge(null),clock:St.uClock,dusk:St.uDusk,sunPos:Ge(H()),aspect:Ge(1)},gM),this.hdr=t.extensions.has("EXT_color_buffer_float"),this.targets=[]}size(t,e,i=2){if(this.w===t&&this.h===e&&this.samples===i)return;this.w=t,this.h=e,St.uScreenHeight.value=e,this.samples=i;for(let o of this.targets)o.dispose();this.r.setSize(t,e,!1),this.mirror.resize(t,e,i);let n=(o,a=!1,l=1)=>new mi(st(2,t/o|0),st(2,e/o|0),{count:l,samples:a?i:0,depthBuffer:a,type:this.hdr?Fi:hi});this.targets=[n(1,!0),n(3),n(3),n(6),n(6),n(12),n(12),n(i===0?3:2,!1,2)],this.targets[0].depthTexture=new ws(t,e,Cn),this.targets[0].depthTexture.name="Scene depth";let r=this.final.uniforms;r.src.value=this.targets[0].texture,r.glow1.value=this.targets[1].texture,r.glow2.value=this.targets[3].texture,r.glow3.value=this.targets[5].texture,r.aspect.value=t/e}draw(t,e,i,n,r,o,a){let l=this.r,c=this.targets;l.setRenderTarget(c[0]),l.render(t,e);let h=(g,m)=>{this.q.material=g,l.setRenderTarget(m),l.render(this.scene,this.cam)};u1(this.volume,e,a,c[0],c[7],this.samples),h(this.scatter,c[7]);let f=c[0],d=this.down.uniforms;for(let g=1;g<=5;g+=2)d.src.value=f.texture,d.px.value.set(1/f.width,1/f.height),d.firstPass.value=+(g===1),h(this.down,c[g]),d.src.value=c[g].texture,d.px.value.set(1/c[g].width,0),h(this.blur,c[g+1]),d.src.value=c[g+1].texture,d.px.value.set(0,1/c[g].height),h(this.blur,c[g]),f=c[g];let u=this.final.uniforms;this.shutter.update(e,i,n,r,this.samples,this.h,o);let p=u.sunPos.value.copy(St.uSun.value).multiplyScalar(100).add(e.position).project(e),x=p.z;p.set(p.x*.5+.5,p.y*.5+.5,x>1?0:(1-St.uRain.value)*(1-St.uDusk.value*.7)*lt(1.75-st(q(p.x),q(p.y))*1.1)),h(this.final,null)}};fe();$t();fe();$t();fe();$t();fe();$t();fe();$t();Oo();function vM(){let s=Bo(Ed),t=new DataView(s.buffer),e=0,i={};for(let[n,[r,o,a]]of Object.entries(Cd)){let l=[],c=[],h=[],f=[];for(let u=0;u<o;u++){for(let p=0;p<3;p++)l.push(t.getInt16(e+p*2,!0)/32760),c.push(t.getInt8(e+p+6)/127);h.push(t.getInt16(e+10,!0)/8191,t.getInt16(e+12,!0)/8191),e+=14}for(let u=0;u<a;u++)f.push(t.getUint16(e,!0)),e+=2;let d=Kt(r==="rockA"?"rockBody":"herb",{map:Di[r],vertexColors:!1,side:Lt,alphaTest:r==="rockA"?0:.44});d.shadowSide=Lt,i[n]=new je(un(l,f,null,h,c),d)}return i}function Pn(s,t=!1,e="tree"){let i=Di["tree"+s],n=[],r=[],o=[],a=[],c=s===1?.57:s===2?.48:s===3?.13:.41,h=t?1:4,f=t?1:4;for(let p=0;p<3;p++){if(t&&p===2){let x=n.length/3;n.push(0,.96,0),o.push(5/6,.5),a.push(0,1,0);for(let[g,m]of[[-.5,.5],[.5,.5],[.5,-.5],[-.5,-.5]])n.push(g,c+.13,m),a.push(g*1.16,.83,m*1.16),o.push((2.5+.982*g)/3,.5-m*.982);for(let g=0;g<4;g++)r.push(x,x+1+g,x+1+(g+1)%4);continue}for(let x=0;x<=f;x++)for(let g=0;g<=h;g++){let m=g/h,v=x/f,b=m-.5,_=v-.5,T=n.length/3;if(p===2){let y=b*b+_*_,M=c+(1-c)*(.88-1.88*y)+.041*Z((g+x*7)*3.66);n.push(b,M,-_),a.push(b*1.55,.91,-_*1.55)}else{let y=t?0:(Z((x*19+g)*3.9)-.24)*v*.065;n.push(p?y:b,v,p?b:y),a.push(p?.12:b*1.43,.47+v*.42,p?b*1.43:.12)}o.push((p+.006+m*.988)/3,.006+v*.988),g&&x&&r.push(T-h-2,T-h-1,T,T-h-2,T,T-1)}}let d=un(n,r,null,o,a),u=Kt(e,{map:i,vertexColors:!1,side:Lt,alphaTest:t?.14:.31});return u.shadowSide=Lt,new je(d,u)}function Px(s,t,e){let i=vM(),n=Zt(177611),r=[],o=Zt(17115),a=et(12174244),l=et(14477996),c=et(8106126);function h(p,x){let g=Gt(p,x*(10.7+13.5*o()));if(t(g.x,g.z)<g.y-.26||e(g.x,g.z,.35))return;let v=ae(g.x*.171,g.z*.144);if(v<-.3||o()<.153)return;let b=6+o()*9,_=a.clone().lerp(v<0?c:l,o()*.69);for(let T=0;T<b;T++){let y=o()*Ut,M=o()*2.71,A=g.x+Z(y)*M,S=g.z+ft(y)*M;if(e(A,S,.244))continue;let w=t(A,S),E=o(),C=E<.027?"verge0":E<.049?"fern0":E<.66?"sward0":"sward1",R=(.71+v*.48)*(.57+o()*.955);E<.049&&(R*=1.86);let P=_.clone().multiplyScalar(.53+o()*.55);i[C].place(A,w-R*.116,S,R*(.8+o()*.54),R,R*.87,Ut*o(),P,(o()-.5)*.412,(o()-.5)*.412)}}let f=()=>et(13358522).lerp(et(15530198),n()).multiplyScalar(.77+n()*.43);function d(p,x,g,m=.25,v=.03){let b=t(x.x,x.z);q(b-x.y)>4.7||i[p].place(x.x,b-v*g,x.z,g*(.68+n()*.49),g*(.8+.51*n()),g,n()*Ut,f(),m*(n()-.5),m*(n()-.5))}function u(p){let x=Ae(s),g=Ae(s),m=Ae(s);for(let[v,b]of Object.entries(i)){let _=v.startsWith("rock");b.finish(_?x:v.startsWith("sward")||v.startsWith("verge")?m:g,_||v.startsWith("thicket"),!0)}r.push({rock:x,near:g,crop:m,p:Gt(p)})}for(let p=0;p<Le;p+=1)if(p>0&&p%68===0&&u(p-34),!gi(p,2.21))for(let x of[-1,1]){h(p,x);let g=Gt(p,x*(8.5+5.12*n())),m=t(g.x,g.z)-g.y,v=.59+.54*ae(g.x*.09,g.z*.09);if(n()<.14&&m>-.7&&m<5.2&&!e(g.x,g.z)){let _=n()<.54?0:1,T=1.55+3.61*n();ze(g.x,g.z).d>7.94+T*.52&&d("rockA"+_,g,T,1.24,.23)}n()<.098&&m>.96&&d("thicket0",g,1.2+n()*1.4,.75,.11);let b=Gt(p+n(),x*(7.38+2.13*n()));n()<.24*v&&d("fern0",b,1.1+1.91*n(),.6,.11),n()<.17*v&&d("violets0",b,.45+.65*n(),.28,.11),n()<.46*v&&d("verge0",b,.61+.68*n(),.43,.11);for(let _=0;_<4;_++){let T=Gt(p+n(),x*(6.94+n()*1.4));n()<v&&d(n()<.66?"sward0":"sward1",T,.44+n()*.72,.42,.11)}}return u(Le-25),(p,x)=>{for(let{p:g,rock:m,near:v,crop:b}of r){let _=(p.x-g.x)**2+(p.y-g.y)**2+(p.z-g.z)**2;m.visible=_<(x?73:138)**2,v.visible=_<(x?46:96)**2,b.visible=_<(x?48:118)**2}}}function tl(s,t,e){let i=Zt(s),n=new oe;function r(o,a,l,c,h){let f=[o,o.clone().lerp(a,.47).addScaledVector(l,-c),a,o.clone().lerp(a,.47).addScaledVector(l,c),o.clone().lerp(a,.46)];f[4].z+=.028;let d=[[.607,.441],[.557,.513],[.558,.617],[.594,.547],[.581,.542]],u=n.p.length/3;for(let p=0;p<f.length;p++){let x=f[p],g=h.clone().multiplyScalar([.52,1.07,.83,.82,1.19][p]);n.v(x.x,x.y,x.z,g,...d[p])}n.i.push(u,u+1,u+4,u+1,u+2,u+4,u+2,u+3,u+4,u+3,u,u+4)}for(let o=0;o<t;o++){let a=(o+.5+i()*.7)/t-.5,l=i()*2*Rt,c=i()*.28-.14,h=(.5+.55*i())*(1-.82*Math.abs(a)),f=7+wt(i()*8*e),d=i()*.151,u=x=>H(a*.91+c*x+.052*Z(x*6+l),.036-h*x,.067+d+.043*ft(x*11+l)+x*.052),p=u(0);for(let x=1;x<=f;x++){let g=x/f,m=u(g),v=x%2===0?1:-1,b=.007*(1-g*.68);n.q(p.clone().add(H(b,0,0)),m.clone().add(H(b,0,0)),m.clone().sub(H(b,0,0)),p.clone().sub(H(b,0,0)),et(7954491),.23,.25);let _=(.071+i()*.14)*(1-g*.43)*e,T=v*(.42+i()*.98),y=m.clone().add(H(_*Z(T),-_*ft(T),.015+i()*_*.7)),M=et(9029463).lerp(et(16773005),.055+i()*.4).multiplyScalar((.48+.84*i())*(.7+.65*d+.26*g)*1.93);if(r(m,y,H(ft(T),Z(T),i()-.5),_*(.24+.191*i()),M),i()>.44){let A=m.clone().add(H(-_*.77*Z(T),-_*.71*ft(T),.073));r(m,A,H(ft(T),-Z(T),i()-.5),_*.26,M.clone().multiplyScalar(.89))}p=m}}return n.geometry()}var yM=et(6581095),bM=et(9997689),_M=et(1251349),wM=et(3159598),iu=class{constructor(){let t=Kt("ivy",{side:Lt,map:Di.thicket,alphaTest:0});t.shadowSide=Lt,this.hangs=[new je(tl(24933,7,1.21),t),new je(tl(64861,5,.87),t),new je(tl(12396,4,1.03),t)],this.outlets=new oe,this.holes=new oe,this.iron=Kt("steel",{side:Lt}),this.dark=Kt("",{side:Lt}),this.groups=[],this.rand=Zt(69583),this.growth=Zt(31072),this.edge=Pn(3)}row(t,e,i){let n=7.29+i*.21,r=this.rand,o=this.growth;if(o()<.46||t%12===0||t%12===11){let h=n+.15+o()*.85,f=i-.29,d=Gt(t+o(),h*e,f),u=1.69+2.61*o();this.edge.place(d.x,d.y,d.z,u,.69+o()*1.41,u*.71,o()*Rt*2,et(15466448).multiplyScalar(.68+.63*o()))}if(t%4===2){let h=t+.9375*e,f=6.95+(n-6.95)*2.31/(i+1),d=p=>ke(h,e*(f-p),1.31-p*.12),u=.121+.026*r();this.outlets.rod(d(-.055),d(.034),.153,wM,.139,10),this.outlets.rod(d(.02),d(u),.097,yM,.098,10),this.outlets.rod(d(u-.012),d(u+.006),.11,bM,.11,10),this.holes.rod(d(u+.006),d(u+.009),.079,_M,.078,10)}let a=ae(t*.064,349+e*7)+ae(t*.42,e*67)*.42,l=rt(-.45,.72,a);if(r()>.049+.85*l)return;let c=1+wt((.71+l)*r()*2.04);for(let h=0;h<c;h++){let f=t+(h+r())/c,d=Gt(f,n*e,i+.038),u=.78+r()*.96,p=(.4+r()**1.26*(i*.857-.21))*(.69+.42*l),x=(n-6.95)/(i+1),g=.69+r()*.62,m=this.hangs[wt(r()*this.hangs.length)],v=m.m.length,b=et(14940057).lerp(et(10143628),r()*.91).multiplyScalar(.76+r()*.53);m.place(0,0,0,1,1,1,0,b);let _=H(d.rz,d.grade,-d.rx).multiplyScalar(u*e),T=H(d.rx*e,0,d.rz*e),y=H(0,1,0).addScaledVector(T,x).multiplyScalar(p);m.m[v].makeBasis(_,y,T.multiplyScalar(-g)).setPosition(d.x,d.y,d.z)}}flush(t,e){let i=Ae(t);this.edge.finish(i,!0,!0);for(let r of this.hangs)r.finish(i,!0,!0);this.outlets.finish(i,this.iron,!0);let n=this.holes.finish(i,this.dark,!1);n&&(n.receiveShadow=!0),i.visible=!1,this.groups.push({g:i,p:Gt(e)})}update(t,e){for(let{g:i,p:n}of this.groups)i.visible=(n.x-t.x)**2+(n.z-t.z)**2+(n.y-t.y)**2<(e?123:258)**2}};function Dx(s){let t=Zt(127196),e=Zt(123797),i=new oe,n=Kt("concrete",{side:Lt}),r=new je(tl(6673,5,1.11),Kt("ivy",{side:Lt,map:Di.thicket})),o=et(5785912),a=et(9601908),l=et(10008685);function c(m){for(let v=1;v<m.length;v++){let b=m[v-1],_=m[v],T=e;if(pt(b.rise,_.rise)<.32)continue;let y=ze(_.rim.x,_.rim.z);if(y.d>108||_.rim.y<y.y-6)continue;let M=_.rim.clone().sub(b.rim),A=M.length();if(A<.14)continue;M.divideScalar(A);let S=_.rim.clone().sub(_.lip);S.y=0,S.normalize();let w=rt(-.46,.52,ae(_.rim.x*.062,_.rim.z*.048)+.33*ae(_.rim.x*.26,_.rim.z*.24)),E=Math.atan2(-M.z,M.x);if(y.d<57){let C=3+wt(2.23*T());for(let R=0;R<C;R++){if(T()<.14+.29*w)continue;let P=(R+.51)/C,D=b.rim.clone().lerp(_.rim,P).addScaledVector(S,-.122+T()*.136),k=.126+T()*.148,O=o.clone().lerp(a,.29+T()*.537);i.box(D.x,D.y+.026+T()*.062,D.z,A/C*(.82+T()*.25),k,.267+.23*T(),O,E+.337*(T()-.5))}}if(T()<.247+.71*w){let C=.035+.37*T(),R=T(),P=b.rim.clone().lerp(_.rim,R).addScaledVector(S,-C),D=(.776+T()*1.147)*(.84+.69*w),k=D*(.32+.319*T()),O=u.clone().lerp(d,T()*.51).multiplyScalar(1.42);if(f.place(P.x,P.y-.296*k,P.z,D,k,.791*D,T()*Ut,O),T()<w*.51){let z=P.clone().addScaledVector(S,-.75);h.place(z.x,z.y-D*.44,z.z,D*1.52,D*1.23,D*1.47,T()*Ut,l)}}if(y.d<59&&T()<.223+w*.72){let C=1+wt(T()*1.95);for(let R=0;R<C;R++){let P=b.rim.clone().lerp(_.rim,(R+T())/C),D=.66+T()*1.21,k=.57+T()*.84,O=(.416+T()*.83)*pt(1.41,b.rise),z=H(-S.z,0,S.x).multiplyScalar(D),W=H(0,1,0).addScaledVector(S,-.106).multiplyScalar(O),F=r.m.length;r.place(0,0,0,1,1,1,0,et(14221245).multiplyScalar(.89+T()*.72)),r.m[F].makeBasis(z,W,S.clone().multiplyScalar(k)).setPosition(P.x,P.y+.035,P.z)}}}}let h=Pn(2,!0),f=Pn(3,!0),d=et(11784047),u=et(7907942),p=et(15001992);function x(m){r.m.length>=45&&r.finish(s,!1,!0),c(m);let v=m[0],b=m.at(-1),_=ae(v.rim.x*.012+6,v.rim.z*.016),T=rt(-.74,.62,_);if(t()>.742+.34*T)return;let y=t()>.446+.42*T,M=(y?1.42:2.36)+t()*.53,A=u.clone().lerp(d,t()*.62+.38*T),S=1;for(let w=.78+t()*M;w<b.run-1.08;w+=M*(.83+t()*.33)){for(;S<m.length-1&&m[S].run<w;)S++;let E=m[S-1],C=m[S],R=(w-E.run)/(C.run-E.run);if(t()<.13||E.rise<.65||C.rise<.69)continue;let P=.353+.165*t(),D=E.rim.clone().lerp(E.inside,P).lerp(C.rim.clone().lerp(C.inside,P),R),k=M*(.87+.42*t()),O=k*((y?.42:.691)+.24*t()),z=A.clone().lerp(p,t()*.39).multiplyScalar((y?1.1:1.3)*(.83+.54*t()));y?f.place(D.x,D.y-O*.205,D.z,k,O,k*.936,t()*Ut,z):h.place(D.x,D.y-O*.32,D.z,k,O,k*.91,t()*Ut,z)}}function g(){let m=i.finish(s,n,!1);m&&(m.receiveShadow=!0),r.finish(s,!1,!0);for(let v of[h,f]){let b=v.finish(s,!1,!0);b&&(b.name="Upland gardens")}}return{row:x,flush:g}}var Lx=et(6179123),kx=et(11440240),SM=et(8476728),_C=et(7767617),MM=et(4350762),TM=Kt("stone",{side:Lt}),AM=Kt("",{side:Lt}),EM=Kt("concrete",{side:Lt}),Go=2,Ho=870,Wo=748;function el(s,t,e,i=!1){let n=s.finish(t,e,i);n&&(n.receiveShadow=!0)}function CM(s,t,e,i){let n=Ho+1,r=n*(Wo+1),o=new Map,a=new Float32Array(r),l=new Float32Array(r);for(let u=0,p=0;u<=Wo;u++)for(let x=0;x<=Ho;x++,p++){let g=x*Go-Ho,m=u*Go-Wo,v=s(g,m);l[p]=v;let b=3.62*ae(g*.0054+3.28,m*.005)+.64*ae(g*.019+9,m*.018);a[p]=(v+b+.741*Z(v*.271)+.592*Z(v*.133))/3.62}function c(u,p,x){p<u&&([u,p]=[p,u]);let g=p-u===1?0:p-u===n?1:2,m=u*9+g*3+(x%3+3)%3,v=o.get(m);if(v)return v;let b=lt((x-a[u])/(a[p]-a[u])),_=nt(u%n,p%n,b)*Go-Ho,T=nt(wt(u/n),wt(p/n),b)*Go-Wo,y={x:_,z:T,y:nt(l[u],l[p],b),links:[],seen:!1};return o.set(m,y),y}function h(u,p,x){a[p]<a[u]&&([u,p]=[p,u]),a[x]<a[p]&&([p,x]=[x,p]),a[p]<a[u]&&([u,p]=[p,u]);for(let g=wt(a[u])+1;g<=a[x];g++){let m=c(u,x,g),v=g<=a[p]?c(u,p,g):c(p,x,g);m.links.push(v),v.links.push(m)}}for(let u=0;u<Wo;u++)for(let p=0;p<Ho;p++){let x=u*n+p,g=x+1,m=x+n,v=m+1,b=pt(a[x],a[g],a[v],a[m]),_=st(a[x],a[g],a[v],a[m]);if(wt(b)===wt(_))continue;let T=p*Go-Ho+1,y=u*Go-Wo+1,M=(s(T+3,y)-s(T-3,y))/6,A=(s(T,y+3)-s(T,y-3))/6,S=Qe(M,A);if(S<.176||S>1.083||e(T,y,S,i(T,y))<.412||t(T,y,3.41))continue;let w=ze(T,y);w.d<15||gi(w.s,9)&&w.d<24||(h(x,m,v),h(x,v,g))}let f=[];function d(u){let p=[],x=u,g=0;for(;x&&!x.seen;){p.push({...x,run:g}),x.seen=!0;let _=x.links.find(T=>!T.seen);_&&(g+=Qe(_.x-x.x,_.z-x.z)),x=_}if(g<9.61)return;let m=[],v=1,b=Math.ceil(g/2.041);for(let _=0;_<=b;_++){let T=g*_/b;for(;v<p.length-1&&p[v].run<T;)v++;let y=p[v-1],M=p[v],A=(T-y.run)/st(1e-4,M.run-y.run);m.push({x:nt(y.x,M.x,A),z:nt(y.z,M.z,A),y:nt(y.y,M.y,A),run:T})}f.push(m)}for(let u of o.values())u.links.length===1&&!u.seen&&d(u);for(let u of o.values())u.seen||d(u);return f}function Ux(s,t,e,i,n){let r=new oe,o=new oe,a=Dx(s),l=CM(t,e,i,n),c=Zt(4432),h=Kt("garden",{side:Lt}),f=Kt("terrace",{side:Lt}),d=et(9543229),u=et(7628083),p=et(6852935),x=et(13154192),g=b=>wt(b[0].x/294)*12+wt(b[0].z/338);l.sort((b,_)=>g(b)-g(_));let m;function v(){el(r,s,f),el(o,s,h),a.flush()}for(let b of l){let _=g(b);_!==m&&(v(),m=_);let T=b.at(-1).run,y=p.clone().lerp(c()<.23?u:d,.16+c()*.76),M=1.12+c()*.894,A=[],S=c()*101;for(let w=0;w<b.length;w++){let vt=function(It,Wt,qt,Dt){return r.v(Wt.x,Wt.y,Wt.z,qt,It.run+S,Dt)},{x:E,z:C,y:R,run:P}=b[w],D=b[st(0,w-1)],k=b[pt(b.length-1,w+1)],O=D.z-k.z,z=k.x-D.x,W=st(.01,Qe(O,z));O/=W,z/=W;let F=t(E+2,C)-t(E-2,C),V=t(E,C+2)-t(E,C-2);O*F+z*V<0&&(O=-O,z=-z);let it=lt(Qe(F,V)*.25,.253,1.1),Q=rt(0,4.55,pt(P,T-P))*(.84+.223*ae(E*.068,C*.071)+.122*ae(E*.26,C*.29)+.084*c())*pt(M,it*5.26),tt=t(E,C),j=tt-.489,B=nt(R,tt,.23)+Q,X=H(E,j,C),ht=H(E+O*.136,B,C+z*.136),yt=lt(Q/it+.69,.41,4.95),mt=E+O*yt,gt=C+z*yt,Vt=H(mt,pt(B-.06,t(mt,gt)-.135),gt),U=ht.clone().lerp(Vt,pt(.81,.38/yt));if(U.y=B+.061,A.push({rim:ht,inside:Vt,floorPos:X,lip:U,run:P,rise:Q}),!w)continue;let Tt=A[w-1],xt=A[w],ct=vt(Tt,Tt.floorPos,Lx,0);vt(xt,xt.floorPos,Lx,0),vt(xt,ht,kx,Q+.53),vt(Tt,Tt.rim,kx,Tt.rise+.53),r.i.push(ct,ct+1,ct+2,ct,ct+2,ct+3);let ne=x.clone().lerp(SM,c()*.631);o.q(Tt.rim,ht,U,Tt.lip,ne,1,1,y),o.q(Tt.lip,U,Vt,Tt.inside,y,1,1,y.clone().lerp(MM,.73))}a.row(A)}return v(),l.length}function Nx(s,t,e,i=()=>!1,n=[]){let r=t.filter(b=>b.near<180),o=[],a=Zt(273);for(let b=0;b<r.length;b++){let _=r[b];_.degree=0;for(let T=0;T<b;T++){let y=r[T],M=y.x-_.x,A=y.z-_.z,S=y.y-_.y;if(q(M)>54||q(A)>54)continue;let w=Qe(M,A);w>54||w<_.r+y.r+2||q(S)>w*.718||o.push({a:_,b:y,d:w,x:M/w,z:A/w,cost:w+1.8*q(S)})}}o.sort((b,_)=>b.cost-_.cost);let l=new oe,c=new oe,h=new oe,f=0,d=et(8875861),u=et(13547930),p=et(9732978),x=et(8873029);function g(b,_,T){if(b.outward)return b.radius*(b.radius>1.9?1.238:.908);let y=ft(b.ry),M=Z(b.ry);return pt((b.w*.5+.47)/st(.001,q(_*y-T*M)),(b.d*.5+.47)/st(.001,q(_*M+T*y)))}function m({a:b,b:_,d:T,x:y,z:M}){if(!b.outward&&(b.degree>=3||_.degree>=3||b.degree>=2&&_.degree>=1||_.degree>=2&&b.degree>=1))return;let A=g(b,y,M),S=T-g(_,y,M),w=S-A;if(w<1.56||q(b.y-_.y)>w*.693)return;let E=(V,it=0)=>H(b.x+y*V-M*it,0,b.z+M*V+y*it),C=pt(3.7,w*(b.outward?.09:.23))*(2*a()-1),R=Math.ceil(w/1.6),P=[];for(let V=0;V<=R;V++){let it=V/R,Q=E(nt(A,S,it),Z(it*Math.PI)*C),tt=ze(Q.x,Q.z);if((!b.outward||V>1)&&i(Q.x,Q.z,.6)||tt.d<10.47||gi(tt.s,2)&&tt.d<13.5)return;let j=e(Q.x,Q.z);if(q(j-nt(b.y,_.y,it))>3.53||V%2===0&&r.some(B=>B!==b&&B!==_&&(B.x-Q.x)**2+(B.z-Q.z)**2<(B.r+1.16)**2))return;P.push(j)}let D=b.outward?.733:a()<.26?1.29:.866,k=q(_.y-b.y)>.221*w,O=Math.ceil(st(w/(k?.49:1.17),q(b.y-_.y)/.221)),z=k?u.clone().lerp(p,a()):p.clone().lerp(x,a()*.62),W,F=0;for(let V=0;V<=O;V++){let it=V/O,Q=Z(it*Math.PI)*C,tt=nt(A,S,it),j=E(tt,Q-D),B=E(tt,Q+D);j.y=e(j.x,j.z),B.y=e(B.x,B.z);let X=it*R,ht=pt(R-1,wt(X)),yt=nt(b.y,_.y,it)+.49,mt=nt(P[ht],P[ht+1],X-ht),gt=st(mt,j.y,B.y)+.104,Vt=st(gt,yt+lt(gt-yt,-2.73,2.98)*pt(1,it*w*.24,(1-it)*w*.24));if(V){let[U,Tt]=W,vt=k?st(F,Vt):F,xt=k?vt:Vt,ct=(N,I)=>H(N.x,I,N.z),ne=ct(U,vt),It=ct(Tt,vt),Wt=ct(j,xt),qt=ct(B,xt);c.q(ne,Wt,qt,It,z),k&&(F<Vt?c.q(ne,It,ct(Tt,F-.057),ct(U,F-.057),p):c.q(Wt,qt,ct(B,Vt-.057),ct(j,Vt-.057),p));let Dt=k?.43:.87;if(l.q(ct(U,U.y-.59),ct(j,j.y-.59),Wt,ne,d,Dt,1.2),l.q(ct(Tt,Tt.y-.59),ct(B,B.y-.59),qt,It,d,Dt,1.2),!k)for(let[N,I,K]of[[ne,Wt,1],[It,qt,-1]]){let dt=H(-M*.19*K,.089,y*.19*K);h.q(N,I,I.clone().add(dt),N.clone().add(dt),u)}}W=[j,B],F=Vt}b.degree++,b.outward||_.degree++,f++,f%39===0&&v()}function v(){el(l,s,TM),el(c,s,EM),el(h,s,AM)}for(let b of o)m(b);for(let b of n){let _=[];b.degree=0;for(let T of t){let y=T.x-b.x,M=T.z-b.z,A=Qe(y,M);if(A>57||A<.1)continue;let S=y/A,w=M/A,E=S*b.outward.x+w*b.outward.z;E<-.635||q(b.y-T.y)>A*.69||_.push({a:b,b:T,d:A,x:S,z:w,cost:A+q(b.y-T.y)*1.32-4*E})}_.sort((T,y)=>T.cost-y.cost);for(let T of _)if(m(T),b.degree)break}return v(),f}fe();$t();function RM(s){let t=Zt(1011+839*s),e=new oe,i=et(16777215),n=.12+.23*t(),r=t()*.39-.185,o=.18*(t()-.5),a=.19*(2*t()-1),l=8,c=[];for(let m=0;m<l;m++){let v=(m-.5+(t()-.5)*.51)*Ut/l,b=y=>Math.sign(y)*Math.pow(q(y),.58),_=b(Z(v))*(.48+t()*.126),T=b(ft(v))*(.46+t()*.12);c.push({x:_,z:T,shear:.22*(.5-t()),split:t()>.79?.13+.12*t():0})}let h=[[-.68,.59,.54],[-.12-t()*.16,1,.84],[.5-n,.94,1.04],[.5,.48+t()*.38,1.18]];s%3===2&&h.splice(2,0,[.064,.889,.67]);let f,d;for(let m=0;m<h.length;m++){let[v,b,_]=h[m],T=m===h.length-1,y=c.map(({x:A,z:S,shear:w,split:E})=>{let C=b+(.5-t())*.143-(m===2?E:0);return H(A*C+o*v,v+A*r-S*.123+w*(T?.58:1)+(t()-.5)*.103,S*C+a*v-.173*v)}),M=i.clone().multiplyScalar(_);if(f)for(let A=0;A<l;A++){let S=(A+1)%l;e.q(f[A],f[S],y[S],y[A],d,1,1,M)}if(T||!f){let A=e.v(o*v,v+(T?.046:-.088),a*v,M);for(let S of y)e.v(S.x,S.y,S.z,M);for(let S=0;S<l;S++){let w=A+S+1,E=A+1+(S+1)%l;e.i.push(A,T?w:E,T?E:w)}}f=y,d=M}let u=e.geometry(),p=u.attributes.position,x=u.attributes.normal,g=new Map;for(let m=0;m<p.count;m++){let v=H().fromBufferAttribute(p,m).toArray().map(b=>b.toFixed(4)).join("_");g.has(v)||g.set(v,[]),g.get(v).push(m)}for(let m of g.values()){let v=H();for(let b of m)v.add(H().fromBufferAttribute(x,b));v.normalize();for(let b of m){let _=H().fromBufferAttribute(x,b).lerp(v,.29).normalize();x.setXYZ(b,_.x,_.y,_.z)}}return u}function zx(s,t,e,i,n,r,o,a){let l=Zt(548442),c=Kt("crag",{side:Lt}),h=Array.from({length:6},(g,m)=>new je(RM(m),c)),f=et(11188931),d=et(7432551),u=et(12295286),p=0;function x(g,m){let v=e(g,m,3.8);if(v.grade<.51)return;let b=i(g,m),_=ae(g*.014+8.2,m*.018)+.46*ae(g*.032-.6,m*.041),T=rt(.62,1.07,v.grade+_*.34-.23*b);if(l()>.61*T||r(g,m,v.grade,b)>.43)return;let y=ze(g,m);if(y.d<12||y.d<24&&gi(y.s,7)||n(g,m,3.8))return;let M=Hm(-v.x,-v.z),A=ft(M),S=Z(M),w=pt(6.61+l()**1.11*15.1,1.02*(y.d-8.56)),E=f.clone().lerp(u,rt(-.73,.57,ae(g*.009,m*.008))).lerp(d,.114+l()*.38),C=.153*ae(g*.002,m*.003)+.17*(l()-.5),R=.258+l()*.16,P=1+wt(l()*2.71+.6*T),D=l()>.5?-1:1;for(let k=0;k<P;k++){let O=(k?(.14+.28*k)*D:0)*w,z=(k?.254*(l()-.3):0)*w,W=g+O*A+z*S,F=m-O*S+z*A,V=w*(k?.31+.49*l():.88+.22*l());if(k&&(ze(W,F).d<8.94+V*.69||n(W,F,.52*V)))continue;let it=t(W,F),Q=V*R,tt=V*(.186+l()*.196+pt(1.1,v.grade-.46)*.354),j=E.clone().multiplyScalar((.85+l()*.38)*2.03),B=M+.21*ae(g*.04,m*.037)+.46*(l()-.5);if(h[wt(l()*h.length)].place(W,it-tt*(.199+.279*l()),F,V,tt,Q,B,j,-.13-l()*.145,C+(l()-.5)*.196),p++,l()<.77){let X=W+.26*V*A*D-.15*Q*S,ht=F-.26*V*S*D-.15*Q*A;!n(X,ht,1)&&ze(X,ht).d>10.8&&o(X,ht,pt(5.6,V*(.34+l()*.31)))}}}for(let g=-3;g<3;g++)for(let m=-2;m<2;m++){for(let v=0;v<805;v++)x((g+l())*325,(m+l())*404);for(let v of h){let b=v.finish(s,!1,!0);b&&(b.name="Exposed bedrock",a(b))}}return p}fe();$t();Oo();function IM(){let s=Bo(Id),t=new DataView(s.buffer),e=0,i=()=>{let r=t.getFloat32(e,!0);return e+=4,r},n=[];for(let r=0;r<3;r++){let u=function(S,w,E){let C=w*h,R=st(0,C-.13)*1.38;return H(S*c-R*f,C,E*c-R*d)},o=t.getUint16(e,!0),a=t.getUint16(e+2,!0),l=t.getUint16(e+4,!0);e+=8;let c=i(),h=i(),f=[.013,.05,.048][r],d=[-.031,.181,.241][r],p=[],x=[],g=[],m=[],v=[];for(let S=0;S<o;S++){let w=u(t.getInt16(e,!0)/6200,t.getInt16(e+2,!0)/6200,t.getInt16(e+4,!0)/6200);p.push(...w.toArray()),g.push(t.getInt8(e+6)/127,t.getInt8(e+7)/127,t.getInt8(e+8)/127),m.push(t.getInt16(e+10,!0)/4096,t.getInt16(e+12,!0)/4096);let E=.47+.57*lt(w.y*5.2);v.push(E,E,E),e+=14}for(let S=0;S<a;S++,e+=2)x.push(t.getUint16(e,!0));let b=un(p,x,v,m,g),_=new oe;for(let S=0;S<l*l;S++){let w=i(),E=i(),C=i(),R=i(),P=i(),D=ft(R),k=Z(R),O=u(w,E,C),z=et(16777215),W=H(O.x,.52*(O.y-.26),O.z),F=.49+.41*lt((O.y-.34)*1.33)+.59*pt(1,W.length()*1.83);for(let V=0;V<3;V++){let it=_.p.length/3;for(let[Q,tt]of[[0,0],[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]]){let j=Q?0:.041*Z(S*3.38+V),B=V===1?j:Q,X=V<2?tt:j,ht=V===0?j:V===1?-Q:-tt,yt=(D*B+k*ht)*P,mt=(D*ht-k*B)*P,gt=u(w+yt,E+P*X,C+mt),Vt=W.clone().multiplyScalar(.85).add(H(yt*.46,.126+X*P*.271,mt*.46)).normalize(),U=z.clone().multiplyScalar(F*(1+X*.321)),Tt=(.5+Q*.987+S%l)/l,vt=1-(.5-tt*.987+wt(S/l))/l;_.v(gt.x,gt.y,gt.z,U,(Tt+V)/3,vt,Vt)}for(let Q=0;Q<4;Q++)_.i.push(it,it+1+Q,it+1+(Q+1)%4)}}let T=_.geometry(),y=Kt("bough",{map:Di["leaves"+r],side:Lt,alphaTest:.275});y.shadowSide=Lt;let M=Kt("bark",{map:Di["bark"+r],side:Lt}),A=Pn(r,!0,"copse");n.push({branches:T,trunk:b,bark:M,mat:y,proxy:A})}if(e!==s.length)throw Error("Damaged tree geometry");return n}function Fx(s,t){let e=IM(),i=new Map,n=new Map,r=()=>e.map(f=>({bark:new je(f.trunk,f.bark),leaf:new je(f.branches,f.mat)})),o=0;function a(f,d,u,p,x,g,m,v,b,_,T){if(f>2||g<2.66||x<2.37)return!1;let y=ze(d,p);if(y.d>38||y.d<7.014+.64*st(x,m)||y.d>23&&g<4)return!1;let M=wt(y.s/41),A=wt(M/5);i.has(M)||i.set(M,{bounds:new Sn,group:r()});let S=i.get(M);S.bounds.expandByPoint(H(d,u,p)),n.has(A)||n.set(A,e.map(P=>new je(P.proxy.geo,P.proxy.mat)));let{bark:w,leaf:E}=S.group[f],C=n.get(A)[f],R=b.clone().multiplyScalar(.985);return w.place(d,u,p,x,g,m,v,et(13682359),_,T),E.place(d,u,p,x,g,m,v,R,_,T),C.place(d,u,p,x,g,m,v,b,_,T),o++,!0}function l(){for(let f of i.values()){f.near=Ae(s),f.near.name="Branch meshes";for(let{bark:d,leaf:u}of f.group)d.finish(f.near),u.finish(f.near);f.near.visible=!1,f.group=null}for(let f of n.values())for(let d of f){let u=d.finish(s,!1,!0);u&&(u.name="Roadside trees",t(u))}return n.clear(),o}function c(){for(let f of i.values())f.near.visible=!1}function h(f,d,u=!1){St.uGroveEye.value.set(f.x,f.y,f.z,u?42:d?69:106);let p=St.uGroveEye.value.w+1.5;for(let{bounds:x,near:g}of i.values())g.visible=x.distanceToPoint(f)<p}return{plant:a,finish:l,reset:c,update:h}}fe();$t();Vo();var kd=new Map;function Bx(s,t,e){let i=s*8192+t*8+e;if(kd.has(i))return kd.get(i);let n=[],r=(h,f)=>f*s+h;function o(h){let f=[0];for(let d=e;d<h-1;d+=e)(e===1||d!==h-2)&&f.push(d);return f.push(h-1),f}let a=o(s),l=o(t);for(let h=1;h<l.length;h++)for(let f=1;f<a.length;f++){let d=a[f-1],u=l[h-1],p=a[f],x=l[h];if(p-d<2||x-u<2)for(let g=u;g<x;g++)for(let m=d;m<p;m++){let v=r(m,g);n.push(v,v+s,v+s+1,v,v+s+1,v+1)}else if(d===0||u===0||p===s-1||x===t-1){let g=r(d+p>>1,u+x>>1),m=r(d,u),v=(b,_)=>{let T=r(b,_);n.push(g,m,T),m=T};if(d===0)for(let b=u+1;b<x;b++)v(d,b);if(v(d,x),x===t-1)for(let b=d+1;b<p;b++)v(b,x);if(v(p,x),p===s-1)for(let b=x-1;b>u;b--)v(p,b);if(v(p,u),u===0)for(let b=p-1;b>d;b--)v(b,u);v(d,u)}else n.push(r(d,u),r(d,x),r(p,x),r(d,u),r(p,x),r(p,u))}let c=new wr(n,1);return kd.set(i,c),c}function Ox(s,t){return Bx(s,t,1)}function PM(s,t,e,i){let n=s.geometry;n.computeBoundingBox(),n.computeBoundingSphere();let r=[n];for(let o of[2,4,7]){let a=new Xe;for(let l in n.attributes)a.setAttribute(l,n.getAttribute(l));a.setIndex(Bx(t,e,o)),a.boundingBox=n.boundingBox,a.boundingSphere=n.boundingSphere,r.push(a)}return r}var nu=128,Ud=nu/4,Vr=[46,70,100,134,176,223,278,340,419,517,655,825,1081,1472,1924],su=class{constructor(t){this.grid=t,this.groups=[],this.pos=H(0,-1e6,0),this.profiles=Array.from({length:4},()=>Vr.map(()=>new Float32Array(nu)))}watch(t,e=0,i=0,n=4){if(!t)return;let r=e?PM(t,e,i,n):null,o;t.isInstancedMesh?(t.computeBoundingBox(),t.computeBoundingSphere(),o=t.boundingBox):(t.geometry.boundingBox||t.geometry.computeBoundingBox(),o=t.geometry.boundingBox);let a=n===4?2:n===2?1:0;this.groups.push({box:o,o:t,levels:r,maxLevel:a})}reset(){for(let{o:t,levels:e}of this.groups)t.visible=!0,e&&(t.geometry=e[0]);this.pos.y=-1e6}skyline(t){let{grid:e,pos:i}=this,n=t>=2,r=t%2?-1:1,o=this.profiles[t],a=n?i.z:i.x,l=n?i.x:i.z,c=n?Si:wi,h=n?os:rs,f=n?rs:os,d=n?1:Te;for(let u=0;u<Vr.length;u++){let p=se(h(a+r*Vr[u])),x=o[u],g=(c[p]-a)*r;if(g<12){x.fill(-1e8);continue}let m=n?Te*p:p,v=wt(f(l-2*g));for(let b=0;b<nu;b++){let _=f(l+((b+1)/Ud-2)*g),T=1/0;for(let M=v;M<=Math.ceil(_);M++)T=pt(T,e[m+M*d]);let y=(T-i.y-4.8)/(g+(T>i.y+4.8?2:-2));x[b]=u?st(o[u-1][b],y):y,v=wt(_)}}}blocked(t,e,i,n,r,o){if(e<91)return!1;let a=Vr.length-1;for(;a>=0&&Vr[a]+34>=e;)a--;if(a<0)return!1;let l=(2+pt(n/e,n/i)-11/pt(e,Vr[0]))*Ud,c=(2+st(r/e,r/i)+11/pt(e,Vr[0]))*Ud;if(l<.1||c>nu-.1)return!1;let h=(o+1.89)/(o+1.89>0?e-7:i+7),f=this.profiles[t][a];for(let d=wt(l);d<=wt(c);d++)if(f[d]<=h)return!1;return!0}update(t,e,i=!1){let n=this.pos;if(n.distanceToSquared(t)<5.76&&e===this.lite&&i===this.compact)return;this.lite=e,this.compact=i,n.copy(t);for(let l=0;l<4;l++)this.skyline(l);let r=0,o=0,a=0;for(let{o:l,box:c,levels:h,maxLevel:f}of this.groups){let d=c.min.x-n.x,u=c.max.x-n.x,p=c.min.z-n.z,x=c.max.z-n.z,g=st(d,-u,0),m=st(p,-x,0),v=c.max.y-n.y,b=g>m?this.blocked(d>0?0:1,g,st(u,-d),p,x,v):this.blocked(p>0?2:3,m,st(x,-p),d,u,v);if(l.visible=!b,b){r++;continue}if(!h)continue;let _=g*g+m*m,T=_<(i?85:e?201:375)**2?0:_<(i?213:e?474:847)**2?1:2;i&&_>686**2&&f>0&&(T=3);let y=i?f===0&&_<442**2?1:3:f;l.geometry=h[pt(T,y)],T===0?o++:a++}this.last={hidden:r,detailed:o,soft:a,total:this.groups.length}}};fe();$t();function Nd(s){let t=s.getAttribute("normal");if(t?.array instanceof Float32Array&&!t.normalized){let e=t.array,i=new Int8Array(e.length);for(let n=0;n<e.length;n++)i[n]=Math.round(Math.min(1,Math.max(-1,e[n]))*127);s.setAttribute("normal",new Be(i,t.itemSize,!0))}for(let e of["color","uv"]){let i=s.getAttribute(e);if(!(i?.array instanceof Float32Array)||i.normalized||i.isInterleavedBufferAttribute)continue;let n=i.array,r=0,o=0;for(let a=0;a<n.length;a++)n[a]<r&&(r=n[a]),n[a]>o&&(o=n[a]);if(r>=0&&o<=1){let a=e==="color"?new Uint8Array(n.length):new Uint16Array(n.length),l=e==="color"?255:65535;for(let c=0;c<a.length;c++)a[c]=Math.round(n[c]*l);s.setAttribute(e,new Be(a,i.itemSize,!0))}else if(e==="color"&&o<=128&&r>=-128){let a=new ba(n.length,i.itemSize);for(let l=0;l<n.length;l++)a.array[l]=va.toHalfFloat(n[l]);s.setAttribute(e,a)}}}var ru={ivy:[31,0,!1],bark:[42,0,!1],bough:[42,0,!1],herb:[47,0,!1],rockBody:[72,0,!1],crag:[287,0,!1],terrain:[1/0,1/0,!0],tree:[762,128,!0],copse:[433,181,!1],garden:[402,0,!1],concrete:[252,86,!0],steel:[197,107,!0],stone:[317,74,!0],bank:[237,89,!0],terrace:[389,0,!1],house:[1256,423,!0],window:[1256,136,!1],lane:[542,131,!1],pennant:[257,157,!1],road:[1/0,1/0,!1],sky:[1/0,1/0,!1],default:[225,104,!0]};function DM(s){if(s.name==="Highland canopy")return ru.tree;if(s.name==="Upland gardens")return[283,0,!1];let t=s.material.userData.surfaceKind;return t==="tree"&&s.isInstancedMesh&&s.geometry.attributes.position.count>50?[79,54,!1]:s.material.isShaderMaterial||s.isSprite||!s.frustumCulled?ru.sky:ru[t]||ru.default}var LM=new Set(["bark","bough","ivy","herb","crag","rockBody"]);function kM(s,t){let e=s.instanceMatrix,i=s.instanceColor,n=s.count,r,o;function a(d,u){if(!d||!u)return;let p=Math.max(u*d.itemSize,d.updateRanges[0]?.count||0);d.clearUpdateRanges(),d.addUpdateRange(0,p),d.needsUpdate=!0}let l=e.array,c=i?.array;return{select:d=>{r||(r=e.clone().setUsage(Jn),o=i?.clone().setUsage(Jn)),s.instanceMatrix!==r&&(s.instanceMatrix=r,s.instanceColor=o||null);let u=r.array,p=o?.array,x=0,g=!1;for(let m=0;m<n;m++){let v=m*16,b=x*16,_=d.x-l[v+12],T=d.y-l[v+13],y=d.z-l[v+14];if(!(_*_+T*T+y*y>t*t)){if(u[b+12]!==l[v+12]||u[b+13]!==l[v+13]||u[b+14]!==l[v+14]||x>=s.count){for(let M=0;M<16;M++)u[b+M]=l[v+M];if(p)for(let M=0;M<3;M++)p[x*3+M]=c[m*3+M];g=!0}x++}}g&&(a(r,x),a(o,x)),s.count=x},reset:()=>{s.instanceMatrix=e,s.instanceColor=i,s.count=n}}}var ou=class{constructor(t,e=!1,i=null){let n=new Set;this.scene=t,this.objects=[],this.primaryOnly=[],this.prev=H(0,-1e5,0),t.updateMatrixWorld(!0),t.traverse(r=>{if(!r.isMesh||!r.geometry?.attributes.position||!r.frustumCulled||r.material.isShaderMaterial)return;e&&r.geometry.attributes.position.count>=100&&!n.has(r.geometry)&&(Nd(r.geometry),n.add(r.geometry));let[o,a,l]=DM(r),c=r.isInstancedMesh?r:r.geometry;c.boundingBox||c.computeBoundingBox(),c.boundingSphere||c.computeBoundingSphere();let h=c.boundingBox.clone().applyMatrix4(r.matrixWorld),f=r.material.userData.surfaceKind,d=r.isInstancedMesh&&LM.has(f)&&r.count>1?kM(r,o):null;this.objects.push({o:r,bounds:h,distance:o,reflected:a,shade:l,roots:d,mask:r.layers.mask,cast:r.castShadow,on:!0,wet:!0})}),this.views=i?.bindMobile(this.objects),this.active=!1}reset(){if(this.active){this.views?.reset();for(let{o:t,cast:e,roots:i,mask:n}of this.objects)i?.reset(),t.castShadow=e,t.layers.mask=n;this.active=!1,this.primaryOnly.length=0,this.prev.y=-1e5}}update(t,e){if(!e){this.reset();return}if(!(this.prev.distanceToSquared(t)<4)){this.active=!0,this.prev.copy(t),this.primaryOnly.length=0;for(let i of this.objects){let{o:n,bounds:r,distance:o,reflected:a,shade:l,roots:c,cast:h,mask:f}=i,d=r.distanceToPoint(t);c&&d<=o&&c.select(t),i.on=d<=o&&(!n.isInstancedMesh||n.count>0),i.wet=i.on&&a>0&&d<a,i.on&&!i.wet&&this.primaryOnly.push(i),n.castShadow=h&&l&&d<140,n.layers.mask=i.on?f:0}this.views?.update()}}secondary(t){if(this.active){this.views?.secondary(t);for(let e of this.primaryOnly)e.o.layers.mask=t?0:e.mask}}};$t();Vo();var Vx=[[-647,458,-511,430],[646,174,756,83],[-271,-544,-419,-399],[-295,-605,54,-596],[278,538,449,471],[103,-158,227,-161],[163,374,204,253],[-350,736,-181,614],[-36,-500,44,-592],[363,-290,544,-383],[376,209,382,345],[-474,-260,-284,-297],[554,680,644,608],[-698,656,-588,699],[-652,-626,-510,-512],[-104,165,20,140],[-26,-360,161,-383],[-450,-55,-385,-151],[-466,465,-260,414],[49,125,351,107],[353,-139,476,-176],[271,623,369,683],[-191,-226,68,-79],[591,-456,740,-568],[-434,275,-330,211],[-273,-529,-164,-474],[-533,726,-399,695],[234,-400,272,-267],[-278,294,-72,353],[-120,685,165,639],[-686,-384,-457,-205],[278,460,496,444],[-210,-354,-26,-360]],Gx=[];for(let s=-2;s<=2;s++)for(let t=-2;t<=2;t++)(q(s)+q(t)===1||q(s*t)===1||q(s*t)===2)&&Gx.push([s*2+Te*t*2,Qe(s,t)*4]);var zd=class{constructor(){this.nodes=[]}put(t,e){let i=this.nodes,n={index:t,f:e},r=i.length;for(;r;){let o=r-1>>1;if(i[o].f<=e)break;i[r]=i[o],r=o}i[r]=n}take(){let t=this.nodes,e=t[0].index,i=t.pop();if(t.length){let n=0;for(;;){let r=n*2+1;if(r>=t.length||(r+1<t.length&&t[r+1].f<t[r].f&&r++,t[r].f>=i.f))break;t[n]=t[r],n=r}t[n]=i}return e}};function Fd(s,t,e,i,n){let r=t*Rt,o=n*e*Z(r)*(i?1.19:1.47),a=e*ft(r)*(1+.42*Z(r));return H(s.x+s.u*a-s.v*o,s.y,s.z+s.v*a+s.u*o)}function Hx(s,t){let{occupied:e,contact:i,footprint:n}=t,r=new Int8Array(s.length),o=new Float32Array(s.length),a=new Uint8Array(s.length),l=new Int32Array(s.length),c=[],h=new Uint8Array(s.length),f=y=>wi[y%Te],d=y=>Si[y/Te|0],u=y=>{if(r[y])return r[y]===1;let M=f(y),A=d(y),S=q(M)<848&&q(A)<746&&!e(M,A,5.04);if(S){let w=ze(M,A);S=w.d>12.4&&(!gi(w.s,9)||w.d>24)}return r[y]=S?1:-1,S};function p(y,M){let A=1/0,S=-1;for(let w=-20;w<=20;w+=4)for(let E=-20;E<=20;E+=4){let C=Yh+2*se((y+w)*.25)+(Zh+2*se((M+E)*.25))*Te,R=(f(C)-y)**2+(d(C)-M)**2;R<A&&u(C)&&(A=R,S=C)}return S}let x=y=>h[y]>12,g=(y,M)=>Rs(s,y,M);function m(y,M,A){if(y<0||M<0||y===M)return;let S=f(M),w=d(M),E=new zd,C=D=>1.14*Qe(f(D)-S,d(D)-w)+.82*q(s[M]-s[D]),R=C(y)*3.5+50;E.put(y,0),o[y]=0,a[y]=A,l[y]=-1;let P=0;for(;E.nodes.length&&P++<16100;){let D=E.take();if(D===M){let O=[];for(let z=M;z!==-1;z=l[z])O.push({x:f(z),y:s[z],z:d(z)});return O}if(a[D]===A+128)continue;a[D]=A+128;let k=l[D];for(let[O,z]of Gx){let W=D+O;if(a[W]===A+128||!u(W))continue;let F=q(s[D]-s[W])/z;if(F>.722||x(W))continue;let V=(D+W)*.5;if(i[V]>23||e(f(V),d(V),4.375)||h[V]>6||q(s[V]-(s[D]+s[W])*.5)>1.57)continue;let it=0;if(k>=0){let tt=f(D)-f(k),j=d(D)-d(k);if(it=1-(tt*(f(W)-f(D))+j*(d(W)-d(D)))/(z*Qe(tt,j)),it>1.13)continue}let Q=o[D]+z*(1+F*F*4.1+st(0,F-.255)**2*32)+it*11;Q>R||a[W]===A&&Q>=o[W]||(a[W]=A,l[W]=D,o[W]=Q,E.put(W,Q+C(W)))}}}function v(y){if(!y||y.length<6)return;for(let R=0;R<3;R++)y=y.map((P,D)=>{if(!D||D===y.length-1)return P;let k=y[D-1],O=y[D+1],z=P.x*.52+.24*(k.x+O.x),W=P.z*.52+.24*(k.z+O.z);if(e(z,W,4.49))return P;let F=nt((k.y+P.y*2+O.y)*.25,g(z,W),.26);return{x:z,y:lt(F,g(z,W)-.75,g(z,W)+.75),z:W}});let M=[],A=0,S=0,w=0;for(let R=1;R<y.length;R++){let P=y[R-1],D=y[R],k=Qe(D.x-P.x,D.z-P.z),O=Math.ceil(k/1.13),z=q(P.y-D.y)/k;S=st(S,z),z>.323&&(w+=k);for(let W=0;W<O;W++){let F=W/O,V=nt(P.x,D.x,F),it=nt(P.z,D.z,F);if(e(V,it,3.674)||ze(V,it).d<10.75)return;M.push({x:V,z:it,y:nt(P.y,D.y,F),run:A+k*F})}A+=k}if(M.push({...y.at(-1),run:A}),S>.802||w>.361*A)return;let E=S>.405||w>A*.083,C=E?1.21:2.12;for(let R=0;R<M.length;R++){let P=M[st(R-1,0)],D=M[pt(R+1,M.length-1)],k=M[R],O=Qe(D.x-P.x,D.z-P.z);k.u=(D.z-P.z)/O,k.v=(P.x-D.x)/O;let z=se(rs(k.x)),W=se(os(k.z));for(let F=W-6;F<=W+6;F++)for(let V=z-6;V<=z+6;V++){let it=V+F*Te,Q=wi[V]-k.x,tt=Si[F]-k.z,j=Qe(Q,tt)-C;if(j>9.9)continue;let B=lt(se(107-10*j),1,255);B<=h[it]||(h[it]=B)}}c.push({route:M,radius:C,foot:E,length:A,maxGrade:S})}for(let y=0;y<Vx.length;y++){let[M,A,S,w]=Vx[y];v(m(p(M,A),p(S,w),y+1))}let b=s.slice(),_=new Float32Array(s.length);for(let{route:y,radius:M}of c)for(let A of y){let S=se(rs(A.x)),w=se(os(A.z));for(let E=w-3;E<=w+3;E++)for(let C=S-3;C<=S+3;C++){let R=C+E*Te,P=wi[C]-A.x,D=Si[E]-A.z;if(n[R]||Qe(P,D)>6.2)continue;let k=1-rt(1.47,4.44,Qe(P,D)-M);if(k<=0||ze(wi[C],Si[E]).d<8.91)continue;let O=18*k-Qe(P,D);_[R]&&O<=_[R]||(_[R]=O,s[R]=nt(b[R],A.y-.468,k))}}for(let y of c){let{route:M,radius:A,foot:S}=y;for(let E of M){let C=E.y;for(let R=-10;R<=10;R++){let P=A*R*.1;C=st(C,g(E.x+E.u*P,E.z+E.v*P)+.126)}E.y=C}for(let E of[-1,1]){let C=E<0?M[0]:M.at(-1);for(let R=0;R<=32;R++)for(let P=1;P<=4;P++){let D=Fd(C,R/32,P*A*.25,S,E);C.y=st(C.y,g(D.x,D.z)+.117)}}let w=S?.791:.405;for(let E=1;E<M.length;E++){let C=M[E],R=M[E-1];C.y=st(C.y,R.y-w*(C.run-R.run))}for(let E=M.length-2;E>=0;E--){let C=M[E],R=M[E+1];C.y=st(C.y,R.y-w*(R.run-C.run))}y.maxGrade=0;for(let E=1;E<M.length;E++){let C=M[E],R=M[E-1];y.maxGrade=st(y.maxGrade,q(C.y-R.y)/(C.run-R.run))}}function T(y,M,A=0){return Rs(h,y,M)>101-10*pt(A,9.4)}return{paths:c,taken:T}}$t();Vo();function Wx(s,t){let e=Zt(261755),i=[],n=[],r=[],o=36,a=new Map;function l(y,M){return Math.floor(y/o)*2e3+Math.floor(M/o)}function c(y){let M=l(y.x,y.z);for(let A=-1;A<=1;A++)for(let S=-1;S<=1;S++){let w=M+A*2e3+S;a.has(w)||a.set(w,[]),a.get(w).push(y)}}function h(y,M,A=0){let S=a.get(l(y,M));if(!S)return!1;for(let w of S){let E=y-w.x,C=M-w.z;if(q(E*w.c-C*w.s)<w.w*.5+1.1+A&&q(E*w.s+C*w.c)<w.d*.5+1.2+A)return!0}return!1}function f(y,M){return Rs(s,y,M)}function d(y,M){let A=ze(y,M);if(A.d<92)return A.d;let S=1e12;for(let w=10;w<Le;w+=32){let E=Gt(w);S=pt(S,(E.x-y)**2+(E.z-M)**2)}return Math.sqrt(S)}function u(y,M,{toward:A,mosque:S=!1,round:w=!1,hamlet:E=!1,compact:C=!1,lock:R=0}={}){if(q(y)>938||q(M)>812)return;let P=ze(y,M);if(P.d<16||P.d<37&&gi(P.s,18))return;let D=f(y+5,M)-f(y-5,M),k=f(y,M+5)-f(y,M-5),O=Qe(D,k)*.1;if(O>(S?.77:w?.66:E?.73:.61)||Rs(t,y,M)>22)return;let z=A??Math.atan2(-D,-k)+.35*(e()-.5),W=ft(z),F=Z(z),V=S?14.86:w?9.84:C?7.1+e()*4.44:7.8+e()*8.41,it=S?11.32:w?9.84:C?6.03+e()*2.81:6.73+e()*5.49,Q=Qe(V,it)*.5+.83;if(P.d<Q+9.6||h(y,M,Q+2.52)||a.get(l(y,M))?.some(gt=>Qe(y-gt.x,M-gt.z)<Q+gt.r+2.32))return;let j=1e5,B=-1e5,X=0;for(let gt=-1;gt<=1;gt++)for(let Vt=-1;Vt<=1;Vt++){let U=gt*(V*.5+.33),Tt=Vt*(it*.5+.48),vt=y+U*W+Tt*F,xt=M-U*F+Tt*W,ct=f(vt,xt);if(j=pt(j,ct),B=st(B,ct),X+=ct/9,P.d<35&&ze(vt,xt).d<10.35)return}if(B-j>(w?6.2:S?8.81:E?7.44:6.95))return;let ht=nt(X,j,.093),yt=S?2:w?3:R||1+wt(Math.pow(e(),1.24)*(C?2.69:3.52)),mt={x:y,z:M,y:ht,r:Q,w:V,d:it,ry:z,c:W,s:F,near:d(y,M),mosque:S,round:w,stories:yt,grade:O,seed:wt(e()*1e8)};return c(mt),r.push(mt),w?n.push(mt):i.push(mt),mt}function p(y,M,A){for(let S=0;S<40;S++){let w=Gt(y+(S?e()-.5:0)*pt(82,3*S+4),M*(S===0?24:20+e()*(S>19?29:11))),E=-w.yaw+(M<0?0:Rt);if(u(w.x,w.z,{toward:E,mosque:!A,round:A}))return}}for(let[y,M]of[[280,-1],[1854,1],[3252,-1],[4721,1],[6123,-1]])p(y,M,!1);for(let[y,M]of[[762,-1],[1661,-1],[2694,-1],[3618,1],[4483,-1],[5564,1],[5907,1],[6691,1]])p(y,M,!0);function x(y,M,A,S=53){let w=0;for(let E=0;E<A*9&&w<A;E++){let C=e()*Ut,R=Math.sqrt(e())*S;u(y+Z(C)*R,M+ft(C)*R*.862,{hamlet:!0,compact:e()<.65})&&w++}}for(let[y,M,A,S]of[[-491,485,6,53],[-519,427,4,36],[-353,337,6,60],[-493,363,4,46],[420,10,7,67],[486,-9,5,50],[408,-181,6,46],[-619,309,5,40],[579,322,6,46],[178,251,6,61],[384,258,6,61],[-307,-271,6,71],[-220,160,7,46],[141,-121,8,67],[-428,-27,8,56]])x(y,M,A,S);for(let[y,M,A]of[[230,-1,5],[574,-1,4],[1210,-1,6],[1819,1,6],[2335,-1,6],[2795,1,4],[3255,1,7],[4148,-1,4],[4794,1,8],[5141,-1,6],[6053,1,6],[6607,-1,6]])for(let S=-A;S<=A;S++){let w=Gt(y+S*19,M*(18+e()*12));u(w.x,w.z,{toward:-w.yaw+(M<0?0:Rt)})||(w=Gt(y+S*19+3,M*(31+e()*21)),u(w.x,w.z,{compact:!0}))}for(let y=0;y<73;y++){let M=Gt((y+.33*e())/73*Le,(e()>.5?1:-1)*(62+147*e()));x(M.x,M.z,4+wt(7*e()),43+30*e())}for(let y=0;y<61;y++){let M=(e()-.5)*1820,A=(e()-.5)*1560;ze(M,A).d>94&&x(M,A,3+wt(7*e()),38+28*e())}for(let[y,M]of[[-555,450],[-349,264],[502,416],[19,-461],[451,-119],[-235,-309],[375,228],[-436,-537]])for(let A=0;A<37;A++){let S=A*2.4,w=7.84*Math.sqrt(A),E=y+Z(S)*w,C=M+ft(S)*w;if(!n.some(R=>Qe(E-R.x,C-R.z)<86)&&u(E,C,{round:!0,hamlet:!0}))break}for(let y of r){if(y.round||y.near>67)continue;let M=ze(y.x,y.z),A=Gt(M.s),S=A.x-y.x,w=A.z-y.z,E=y.ry,C=Math.round((Math.atan2(S,w)-E)*2/Rt);y.ry+=C*Rt*.5,C%2&&([y.w,y.d]=[y.d,y.w]),y.c=ft(y.ry),y.s=Z(y.ry)}let g=new Set;for(let y of r){if(q(y.x)>887||q(y.z)>758){g.add(y);continue}for(let M of a.get(l(y.x,y.z))){if(M===y)break;if(g.has(M))continue;let A=M.x-y.x,S=M.z-y.z,w=q(y.y-M.y);if(w<5)continue;let E=Qe(A,S),C=R=>(q(A*R.c-S*R.s)*R.w+q(A*R.s+S*R.c)*R.d)*.5/E;E-C(y)-C(M)<3+w*.587&&g.add(y)}}for(let y of[i,n,r,...a.values()])for(let M=y.length-1;M>=0;M--)g.has(y[M])&&y.splice(M,1);let m=new Uint8Array(s.length),v=new Uint8Array(s.length),b=new Float32Array(s.length).fill(1/0),_=s.slice();for(let{x:y,z:M,r:A,y:S,w,d:E,c:C,s:R}of r){let P=A+9,D=w*.5+.719,k=E*.5+.719,O=q(C)*D+q(R)*k+2,z=q(R)*D+q(C)*k+2,W=q(C+R)*D+q(C-R)*k+2,F=.719+2*st(q(C),q(R),q(C-R)),V=.719+2*st(q(C),q(R),q(C+R)),it=wt(rs(y-P)),Q=Math.ceil(rs(y+P)),tt=wt(os(M-P)),j=Math.ceil(os(M+P));for(let B=tt;B<=j;B++)for(let X=it;X<=Q;X++){let ht=wi[X]-y,yt=Si[B]-M,mt=q(ht*C-yt*R)-w*.5,gt=q(ht*R+yt*C)-E*.5,Vt=Qe(st(0,mt),st(0,gt));if(q(ht)<=O&&q(yt)<=z&&q(ht-yt)<=W&&mt<=F&&gt<=V&&(m[X+B*Te]=1),Vt>7.9)continue;let U=ze(wi[X],Si[B]);if(U.d<9.4)continue;let Tt=(1-rt(2.44,7.75+ae(wi[X]*.19,Si[B]*.19)*.3,Vt))*rt(9.4,11,U.d),vt=X+B*Te;if(Vt>=b[vt])continue;b[vt]=Vt;let xt=S+lt(_[vt]-S,-.17,.13);s[vt]=nt(_[vt],xt,Tt),v[vt]=st(v[vt],Math.round(255*(1-rt(.2,4.3,Vt))))}}let T=[];for(let y=0;y<b.length;y++)b[y]>2.476&&b[y]<7.89&&T.push(y);for(let y=0;y<7;y++)for(let M of T){let A=(s[M-1]+s[M+1]+s[M-Te]+s[M+Te])*.25;s[M]=nt(s[M],A,.58*rt(2.476,4.316,b[M])*(1-rt(5.2,7.88,b[M])))}for(let y of r){let M=1/0,A=-1/0;for(let S=0;S<=12;S++)for(let w of[-1,1])for(let E=0;E<2;E++){let C=S/6-1,R=(y.w*.5+.665)*(E?C:w),P=(y.d*.5+.665)*(E?w:C),D=f(y.x+R*y.c+P*y.s,y.z-R*y.s+P*y.c);M=pt(M,D),A=st(A,D)}y.low=M,y.high=A,y.embed=st(.48,y.y-y.low+.37)}return{homes:i,rounds:n,all:r,contact:v,occupied:h,footprint:m}}Vo();var tn,Ai,au,ls;function $e(s,t){return Rs(Ai,s,t)}function Bd(s,t){return Rs(au,s,t)/31}function qx(s,t,e=3.5){let i=($e(s+e,t)-$e(s-e,t))/(2*e),n=($e(s,t+e)-$e(s,t-e))/(2*e);return{x:i,z:n,grade:Math.sqrt(i*i+n*n)}}function lu(s,t,e,i){let n=ae(s*.0079+14.34,t*.0081+3.71),r=ae(s*.0165+1.1,t*.0158+2.1),o=rt(-.026,.279,n*.72+r*.28+ae(s*.031,t*.027)*.14),a=(h,f,d,u)=>st(0,1-((s-h)/d)**2-((t-f)/u)**2),l=st(a(-570,466,104,60),a(-314,313,142,91),a(402,426,111,60),a(-41,-415,125,72),a(436,-184,85,55));return st(o,rt(.19,.705,l+.16*r))*rt(.064,.224,e)*(1-rt(.741,1.131,e))*(1-rt(.63,.92,i))}function Xx(s,t=Rd,e=!1){Ai=t.h.slice(),au=t.wet,tn=Wx(Ai,au),tn.access=Hx(Ai,tn),ls=new su(Ai);let i=Kt("terrain",{side:Lt}),n=et(5736771),r=et(8496459),o=et(2516031),a=et(1922613),l=et(2380605),c=et(9600075),h=et(8364860),f=et(),d=H(),u=Zt(247),p=84;for(let x=0;x<In-1;x+=p)for(let g=0;g<Te-1;g+=p){let m=pt(p,Te-g-1)+1,v=pt(p,In-1-x)+1,b=new Float32Array(m*v*3),_=new Float32Array(b.length),T=new Float32Array(b.length),y=new Float32Array(m*v*2),M=0;for(let C=x;C<x+v;C++)for(let R=g;R<g+m;R++,M++){let P=R+C*Te,D=wi[R],k=Si[C],O=Ai[P],z=au[P]/31,W=st(0,R-1),F=pt(Te-1,R+1),V=st(0,C-1),it=pt(In-1,C+1),Q=(Ai[F+C*Te]-Ai[W+C*Te])/(wi[F]-wi[W]),tt=(Ai[R+it*Te]-Ai[R+V*Te])/(Si[it]-Si[V]);d.set(-Q,1,-tt).normalize();let j=Math.sqrt(Q*Q+tt*tt),B=ae(D*.006+13,k*.006-8),X=ae(D*.024-9,k*.021+5),ht=ae(D*.103,k*.077+4),yt=lu(D,k,j,z),mt=.23+.6*B+.59*X+.28*ht-.44*z+.16*d.z;f.copy(n).lerp(r,lt(mt)).lerp(o,lt(.41-mt)).lerp(a,rt(.23,.81,z)*.75),f.lerp(c,lt((.49*X+.28*ht+.47*B-.11)*.76)),f.lerp(h,yt*.55),f.lerp(l,rt(741,2410,st(q(D),q(k)))*.62);let gt=0;if(R>9&&R<Te-10&&C>9&&C<In-10){let Tt=Ai[P+2]+Ai[P-2]+Ai[P-Te*2]+Ai[P+Te*2]-4*O,vt=Ai[P+9]+Ai[P-9]+Ai[P-Te*9]+Ai[P+Te*9]-4*O;gt=lt((Tt*.083+vt*.024)*pt(1,8/(wi[R+1]-D+Si[C+1]-k)),-.19,.47)}let Vt=j+.208*X+.161*ht+.25*B-.31*z;f.multiplyScalar((.84+.34*u()-gt)*(.98+.28*ae(D*.054+54,k*.051))*(1-tn.contact[P]*.00235));let U=M*3;b[U]=D,b[U+1]=O,b[U+2]=k,_[U]=d.x,_[U+1]=d.y,_[U+2]=d.z,T[U]=f.r,T[U+1]=f.g,T[U+2]=f.b,y[2*M]=lt(Vt*.644),y[2*M+1]=yt}let A=new Xe,S=(C,R,P=3)=>A.setAttribute(C,new Be(R,P));S("position",b),S("normal",_),S("color",T),S("uv",y,2),A.setIndex(Ox(m,v)),e&&Nd(A);let w=Ce(s,A,i);w.name="Highland relief";let E=st((wi[g+m-1]-wi[g])/(m-1),(Si[x+v-1]-Si[x])/(v-1));ls.watch(w,m,v,E<3?4:E<9?2:1)}return ls}var tr=(s,t,e=0)=>tn.occupied(s,t,e)||tn.access.taken(s,t,e);function Yx(s){let t=Zt(5438),e=Fx(s,A=>ls.watch(A)),i=[0,1,2,3].map(A=>Pn(A,!0)),n=[0,1,2,3].map(A=>Pn(A,!1)),r=[],o=et(8175003),a=et(15138786),l=et(11790727),c=et(14143108),h=et(8965505),f=et(7319196);function d(){return o.clone().lerp(a,t()*.91).multiplyScalar(.79+t()*.51)}function u(A,S,w,E,C,R,P,D=-1){let k=C*(.82+t()*.31),O=t()*Rt*2,z=.093*(t()-.5),W=.076*(t()-.5);D>=0&&e.plant(D,S,w,E,C,R,k,O,P,z,W)||A.place(S,w,E,C,R,k,O,P,z,W)}let p=Zt(68431);function x(A,S,w){let E=p()<.69?2:3,C=w*(.51+.39*p()),R=h.clone().lerp(c,p()*.67).lerp(f,p()*.54).multiplyScalar(.89+.79*p());u(i[E],A,$e(A,S)-C*(E===2?.32:.15),S,w,C,R)}let g=Zt(179371),m=(A,S,w,E,C)=>{if(w<.971||E+.48*C<.012||g()>.5)return;let R=1+g()*3;for(let P=0;P<R;P++){let D=Ut*g(),k=2+g()*6,O=2.3+g()*4,z=A+k*Z(D),W=S+k*ft(D);if(ze(z,W).d>14&&!tr(z,W,.26*O)){let F=g()<.63?2:3,V=h.clone().lerp(f,g()*.83).lerp(c,g()*.31).multiplyScalar(1+g()*.4);i[F].place(z,$e(z,W)-O*(F===2?.26:.11),W,O*1.49,O,O*1.37,g()*Ut,V)}}},v=zx(s,$e,qx,Bd,tr,lu,x,A=>ls.watch(A));for(let A of i)ls.watch(A.finish(s,!1,!0));let b=0;for(let A=-9;A<9;A++)for(let S=-8;S<8;S++){let w=q(A+.5)>5||q(S+.5)>4,E=204;for(let C=0;C<(w?358:1464);C++){let R=(A+t())*E,P=(S+t())*E,D=ze(R,P),k=D.d;if(k<11.91||k<24&&gi(D.s,2)||!w&&tr(R,P,.8))continue;let O=$e(R,P),z=Bd(R,P),W=.68*ae(R*.017+17,P*.018-7)+ae(R*.061,P*.069)*.37+.49*ae(R*.005-8.39,P*.006+4.8),F=w?.5:qx(R,P).grade,V=rt(.78,1.65,F),it=w?0:lu(R,P,F,z),Q=rt(857,1378,st(q(R),q(P)));w||m(R,P,F,W,z);let tt=.691+.61*W+.39*z-.653*it-.126*V;if(t()>tt){!w&&it<.59&&t()<.29+V*.37&&x(R,P,2.4+t()*4.6);continue}let j=ae(R*.018+39,P*.015-15),B=rt(-.36,.793,.6*j-.34*z+.37*ae(R*.008+3,P*.011)),X=t()<.44?0:t()<.45+.21*j?1:2,ht=(.51+t()*.83)*(.9+.73*Q+.14*st(-.56,W)+z*.22)*(1-.139*V),yt=[9.4,10.2,6.94][X]*ht,mt=yt*[1.14,.87,1.24][X];if(!w){if(mt>4&&tr(R,P,.344*mt))continue;if(k<68){let Vt=(k-6.6)*1.74;O<D.y-.5&&k<35&&(Vt=pt(Vt,st(1.9,(D.y-O+.71)*1.05))),mt>Vt&&(yt*=Vt/mt,mt=Vt)}}let gt=d().lerp(c,B*.71).lerp(f,(1-B)*.33).multiplyScalar((1-.37*Q)*(X===1?1.09:1.29));if(u(i[X],R,O-.112*yt,P,mt,yt,gt,k<38?X:-1),!w&&t()<.42+W*.31){let Vt=R+mt*(t()-.5)*.91,U=P+mt*(t()-.5)*.91;!tr(Vt,U,.27)&&ze(Vt,U).d>10.1&&x(Vt,U,mt*(.45+.36*t()))}b++}if(S%2!==0||S===-1)for(let C of i){let R=C.finish(s,!w,!w);R&&(R.name="Highland canopy",ls.watch(R))}}function _(A){let S=Ae(s);for(let w of n)w.finish(S,!0,!0);r.push({o:S,p:Gt(A)})}for(let A=0;A<Le;A++)if(A>0&&A%92===0&&_(A-46),!gi(A,4))for(let S of[-1,1]){let w=S*(9.14+t()*10.7),E=Gt(A,w),C=E.x,R=E.z,P=$e(C,R),D=P-E.y<.58;if(!tr(C,R)&&t()<(D?.125:.47)){let k=pt((q(w)-6.7)*1.67,D?1.6+t()*2.35:3.3+t()*6.7),O=t()<.6?0:t()<.6?1:2,z=k*(O===1?1.4:.92),W=d().multiplyScalar(1.32);u(n[O],C,P-.18*z,R,k,z,W,O),t()>.26&&u(n[2],C,P-.34*z,R,k*.88,z*.71,W)}for(let k=0;k<2;k++){let O=Gt(A+t(),S*(7.38+t()*3.4)),z=.59+t()*1.55,W=$e(O.x,O.z);q(W-O.y)<4.32&&u(n[3],O.x,W-.18*z,O.z,z*1.65,z,l.clone().lerp(a,t()*.8).multiplyScalar(1.01+t()*.37))}}_(Le-36);let T=Ux(s,$e,tr,lu,Bd),y=Px(s,$e,tr),M=e.finish();return{benches:T,crags:v,trees:b,view:ls,scans:M,reset(){ls.reset(),e.reset()},update(A,S,w=!1){e.update(A,S,w),ls.update(A,S,w),y(A,S);for(let{o:E,p:C}of r)E.visible=(A.x-C.x)**2+(A.y-C.y)**2+(A.z-C.z)**2<(S?140:312)**2}}}fe();$t();var il=et(8883601),Is=et(1844779),Gr=et(2704460),On=et(15001308),UM=et(2439747),Zx=et(1383455),nl=et(14942e3),jx=et(13224897),$x=et(15221010);function NM(){let s=$s(1536,192,(t,e,i)=>{t.fillStyle="#0c252b",t.fillRect(0,0,e,i),t.fillStyle="#daff2e",t.fillRect(0,0,e,8),t.fillRect(0,i-8,e,8),t.fillStyle="#ffffff",t.font="italic 800 118px Barlow",t.fillText("FAYFA  //  SERVICE",62,136,812),t.fillStyle="#dbff29",t.fillRect(925,50,4,94),t.textAlign="right",t.font="700 99px Cairo",t.fillText("صيانة السباق",e-56,127,492)});return s.side=Ui,ui(s)}function Kx(s){let t=NM(),e=Kt("house",{side:Lt}),i=Kt("steel",{side:Lt}),n=Kt("lamp",{side:Lt}),r=Kt("",{side:Lt});for(let o of[1,-1]){let g=function(T,y,M){let A=Gt(a+o*M,T*o,y);return H(A.x,A.y,A.z)},m=function(T,y,M,A,S,w,E,C=f){let R=g(T,y,M);C.box(R.x,R.y,R.z,A,S,w,E,x(M),!0)},_=function(T,y,M){let A=y*3.89,S=1.853,w=[[-1,-1],[-1,1],[1,1],[1,-1]],E=g(A,3.71,T);for(let P=0;P<4;P++){let[D,k]=w[P],[O,z]=w[(P+1)%4],W=A+S*D,F=T+S*k,V=A+S*O,it=T+S*z,Q=g(W,2.813,F),tt=g(V,2.813,it),j=Q.clone().lerp(E,.38),B=tt.clone().lerp(E,.38);j.y-=.082,B.y-=.082;let X=M.clone().multiplyScalar(.79+.13*(P%2)+c()*.08);u.q(Q,tt,B,j,X);let ht=u.v(j.x,j.y,j.z,X);u.v(B.x,B.y,B.z,X),u.v(E.x,E.y,E.z,X),u.i.push(ht,ht+1,ht+2),u.q(g(W,2.477,F),g(V,2.477,it),tt,Q,P%2?M:Gr),u.q(g(W,2.443,F),g(V,2.443,it),g(V,2.506,it),g(W,2.506,F),nl),v([W,0,F],[W,2.802,F],.041,il),m(W,.044,F,.288,.084,.291,Is),v([W,2.11,F],[W*.814+V*.186,2.653,F*.814+it*.186],.027,il)}m(A,2.451,T,1.24,.069,.094,On,d);let C=A+y*.981;m(C,.583,T,.85,1.088,1.943,$x),m(C,1.176,T,.896,.109,1.996,Is);for(let P=0;P<5;P++)m(C-y*.436,.258+.169*P,T,.031,.037,1.82,jx);for(let P of[-1,1])m(C,1.42,T+P*.571,.256,.394,.252,P<0?Gr:On);let R=A-y*.576;for(let P=0;P<(y>0?4:3);P++){let D=P*.247;v([R,D,T-.814],[R,D+.238,T-.814],.37,Zx,.37,15),v([R,D+.23,T-.814],[R,D+.24,T-.814],.212,Is,.212,15)}},a=o>0?0:Le,l=Ae(s),c=Zt(619+o),h=new oe,f=new oe,d=new oe,u=new oe,p=T=>Gt(a+o*T),x=T=>-p(T).yaw+(o<0?Rt:0),v=(T,y,M,A,S=M,w=8)=>f.rod(g(...T),g(...y),M,A,S,w);m(0,2.12,3.8,12.7,6.8,7.51,On,h),m(0,5.64,3.91,13.42,.27,8.25,Gr),m(0,4.24,8.05,13.08,.126,1.38,Is);let b=Ce(l,new Oe(10.81,1.18),t,...g(0,4.875,7.61).toArray());b.rotation.y=x(7.61)+Rt;for(let T of[-1,0,1]){let y=T*4.13;m(y,1.978,7.63,3.81,3.96,.18,Is),m(y,1.91,7.742,3.45,3.82,.106,il);for(let M=0;M<26;M++)m(y,.09+M*.145,7.819,3.41,.026,.049,Gr);m(y,2.53,7.84,3.42,.55,.063,Is);for(let M of[-1,0,1])m(y+M*1.084,2.53,7.883,.98,.42,.048,UM);m(y,4.124,8.32,2.17,.082,.21,On,d);for(let M of[-1,1]){m(y+M*1.895,1.979,7.73,.09,3.89,.086,jx),v([y+M*1.93,0,8.49],[y+M*1.93,.89,8.49],.093,Is);for(let A of[.32,.67])v([y+M*1.93,A,8.49],[y+M*1.93,A+.13,8.49],.097,nl)}}for(let T=-5;T<=5;T++)m(T,5.818,3.91,.096,.115,8.09,il);for(let T of[-1,1]){let y=T*4.86;m(y,6.26,3.36,1.54,1.02,2.1,il);for(let M=0;M<6;M++)m(y,5.923+.13*M,4.42,1.36,.057,.054,Is)}_(14.43,-1,On),_(18.46,-1,nl),_(14.43,1,nl),_(18.46,1,On),o<0&&(_(25.13,-1,On),_(29.26,-1,Gr),_(25.13,1,Gr),_(29.26,1,On));for(let T of[-1,1]){let y=o>0?33:61;for(let S=20.75;S<y;S+=2.3){let w=(1.89+(S-20)*.099)*T;m(w,.036,S,.414,.069,.414,Zx),v([w,.07,S],[w,.664,S],.176,$x,.041),v([w,.292,S],[w,.437,S],.132,On,.096),v([w,.49,S],[w,.554,S],.089,On,.074)}let M=o>0?26.51:42.8,A=T*4.91;m(A,.51,M,1.53,1.01,3.15,On);for(let S=0;S<3;S++)m(A,1.116,M-1.11+S*1.11,1.52,.218,1.072,T>0?nl:Gr),m(A-T*.774,.784,M-1.11+S*1.11,.025,.12,.55,Is)}h.finish(l,e),f.finish(l,i),u.finish(l,r),d.finish(l,n,!1)}}fe();$t();fe();$t();var Hd=et(9608352),sl=et(8883857),Wd=et(12895682),rl=et(4540492),ev=et(4870738),Od=et(15197647),Vd=et(12594707),zM=et(16166162),Gd=[[6.34,.587],[6.234,.624],[6.224,.676],[6.303,.737],[6.303,.79],[6.224,.856],[6.234,.91],[6.349,.956],[6.358,.944]],FM=[sl,Hd,Wd,rl,sl,Hd,Wd,sl];function iv(s,t,e,i,n,r){let o=.89+.091*ae(468.9,e*.082)+.074*ae(718.15,e*.26);for(let c=0;c<Gd.length-1;c++){let[h,f]=Gd[c],[d,u]=Gd[c+1];t(s,e,e+1,h*i,f,d*i,u,FM[c].clone().multiplyScalar(o))}if(e%3!==0)return;let a=Gt(e);function l(c,h,f,d,u,p,x,g=0){let m=Gt(e+g,i*h,f);c.place(m.x,m.y,m.z,d,u,p,-m.yaw,x)}l(n,6.442,.48,.138,.946,.108,sl),l(n,6.37,.48,.023,.947,.156,Hd),l(n,6.44,.177,.192,.043,.204,rl),l(n,6.441,.952,.162,.018,.153,Wd),l(n,6.339,.767,.073,.251,.16,rl);for(let c of[.655,.885])l(n,6.216,c,.023,.041,.044,ev);e%9===0&&(l(n,6.209,.775,.052,.192,.272,rl),l(r,6.178,.785,.026,.132,.188,i>0?Od:Vd),l(r,6.22,.77,.117,.096,.031,i>0?Od:Vd,-.142),l(r,6.22,.77,.117,.096,.031,i>0?Vd:Od,.142))}function nv(s,t,e,i){let n=(r,o,a,l,c,h,f)=>{let d=Gt(s,t*o,a);r.place(d.x,d.y,d.z,l,c,h,-d.yaw,f)};n(e,6.974,.702,.151,.272,.28,rl),n(i,6.887,.695,.043,.116,.189,zM),n(e,6.942,.472,.173,.108,.121,ev)}var Jx=[6373671,5454108,7293465,5400866,8938284,11703878,3819808,5462824].map(et),Qx=et(4802621),tv=et(1251612),cu=class{constructor(){this.random=Zt(5308),this.ground=new oe,this.plates=new oe,this.material=Kt("",{side:Lt}),this.metal=Kt("steel",{side:Lt}),this.sectors=[]}patch(t,e){let i=this.random,n=this.ground,r=Gt(t,6.04*e),o=lt(.52+ae(e*38,t*.052)*.67+ae(3,t*.29)*.26);if(gi(t,1)&&(o*=.12),i()<o*.45){let a=wt(3+i()*16*o);for(let l=0;l<a;l++){let c=e*(6.106-i()**2*.95),h=t+i()*1.94,f=Gt(h,c),d=i()*Ut,u=.018+i()*.074,p=(x,g,m)=>{let v=(ft(d)*x+Z(d)*g)*u,b=(Z(d)*x-ft(d)*g)*u;return H(f.x+v*f.rx+b*f.rz,f.y+.009+f.bank*v+f.grade*b+m*u,f.z+v*f.rz-b*f.rx)};if(i()>.28){let x=Jx[wt(i()*Jx.length)],g=p(.09,1,.093+i()*.23),m=p(0,-1,.03),v=p(0,0,.055),b=p(-.53,.17,.027),_=p(.47,-.21,.09);n.q(m,b,g,v,x),n.q(m,v,g,_,x.clone().multiplyScalar(.76))}else{let x=Qx.clone().multiplyScalar(.58+i()*1.14),g=p(-.36,-.19,.01),m=p(.26,-.33,.01),v=p(.32,.46,.03),b=p(-.31,.36,0),_=p(0,0,.16+i()*.24);n.q(g,m,_,b,x),n.q(m,v,b,_,x)}}}if((t+(e===1?9:0))%31===0&&!gi(t)){let a=(l,c,h,f,d,u)=>this.plates.q(ke(t+c-f,e*(l-h),d),ke(t+c+f,e*(l-h),d),ke(t+c+f,e*(l+h),d),ke(t+c-f,e*(l+h),d),u);a(5.964,0,.177,.466,.009,tv),a(5.964,0,.153,.441,.011,Qx);for(let l=-5;l<=5;l++)a(5.964,l*.074,.12,.021,.014,tv);a(5.966,0,.012,.434,.018,sl)}}flush(t,e){let i=Ae(t);this.ground.finish(i,this.material,!1),this.plates.finish(i,this.metal,!1);for(let n of i.children)n.receiveShadow=!0;this.sectors.push({grp:i,p:Gt(e)})}update(t,e){for(let{p:i,grp:n}of this.sectors)n.visible=(i.x-t.x)**2+(i.z-t.z)**2+(i.y-t.y)**2<(e?96:160)**2}};fe();$t();var qd=et(9608610),hu=et(9544877),er=et(12634052),uu=et(14475740),sv=et(5332322),Xd=et(5661035),fu=class{constructor(){this.parts=new oe}sign(t,e,i,n){let r=!1,o=Qs[i===1?1:0];for(let m=-5;m<=3;m++)o[e+i*m]>.39&&(r=!0);let a=r?3.31:8.55,l=r?6.44:3.42,c=Gt(e,i*a),h=-c.yaw+(i<0?Rt:0),f=this.parts,d=(m,v,b)=>H(c.x+ft(h)*m+Z(h)*b,c.y+l+v,c.z-Z(h)*m+ft(h)*b);function u(m,v,b,_,T,y,M=hu){let A=d(m,v,b);f.box(A.x,A.y,A.z,_,T,y,M,h,!0)}let p=(m,v,b,_,T,y,M,A=qd,S=9)=>f.rod(d(m,v,b),d(_,T,y),M,A,M,S),x=d(0,0,.023),g=Ce(t,new Oe(4.3,1.97),n,x.x,x.y,x.z);g.rotation.y=h,u(0,0,-.024,4.332,2.002,.064,hu);for(let m of[-1,1])u(0,m*.991,-.062,4.365,.05,.157,er),u(m*2.158,0,-.062,.05,2.018,.157,er),u(m*2.136,.005,.024,.016,1.965,.007,uu),u(0,m*.961,.024,4.26,.014,.007,uu);for(let m of[-1,0,1])u(0,m*.728,-.088,4.18,.102,.08,sv),u(0,m*.728+.049,-.093,4.22,.031,.094,er),u(0,m*.728-.049,-.093,4.22,.023,.104,hu);for(let m of[-.97,.97]){for(let v of[-.728,.728])u(m,v,-.196,.18,.16,.161,Xd),p(m,v,.022,m,v,.035,.037,sv),p(m,v,.033,m,v,.047,.024,uu,6);if(r){u(m,0,-.226,.092,1.822,.116,qd);for(let v of[-1,1])u(m,v*.563,-.34,.156,.18,.276,er)}else{p(m,-l-3.75,-.218,m,.912,-.218,.077);for(let v of[-.732,0,.732])u(m,v,-.243,.193,.116,.149,er);p(m,.912,-.218,m,.957,-.218,.091,uu),p(m,-l-.44,-.218,m,-l+.261,-.218,.129,Xd),p(m,-l+.26,-.218,m,-l+.312,-.218,.138,er)}}if(r){let m=6.557-a;p(m,-l-.4,-.41,m,.94,-.41,.149,qd,12);for(let v of[-l+.68,-l+.86,-l+1.04,-.63,.53,.93])p(m,v,-.41,m,v+.061,-.41,.186,er,12);p(m,-l,-.41,m,.87-l,-.41,.23,Xd,12);for(let v of[-1,1])p(m+.05,v*.566,-.41,-1.97,v*.566,-.41,.089,hu);p(m,-1.88,-.41,m-1.61,.548,-.41,.07);for(let v=0;v<5;v++){let b=m-v*1.046,_=v%2===0?-1:1;p(b,_*.566,-.41,b-1.046,-_*.566,-.41,.048,er,7)}}}finish(t){this.parts.finish(t,Kt("steel",{side:Lt}))}};function rv(s,t,e){let i=Zt(1360),n=s.createLinearGradient(0,0,0,e);n.addColorStop(0,"#addbc216"),n.addColorStop(.36,"#35644b08"),n.addColorStop(.95,"#0b1f2224"),n.addColorStop(1,"#070c1377"),s.fillStyle=n,s.fillRect(0,0,t,e);for(let r=0;r<112;r++){let o=i()*t,a=i()*e*.12,l=e*(.16+.84*i());s.fillStyle=r%5===0?"#06242012":"#042a1d08",s.fillRect(o,a,.93+2.41*i(),l)}for(let r=0;r<4e3;r++){s.fillStyle=r%3===0?"#fbebca11":"#0115170f";let o=.64+i()*1.14;s.fillRect(t*i(),e*i(),o,o)}}var Zd=et(16381415),BM=et(16760085),ol=et(9672859),Hr=et(2107179),du=et(9075817),Ps=et(11185582),pu=et(3553594),ER=et(13121050),ir={side:Lt},ov=Kt("steel",ir),av=Kt("concrete",ir),lv=Kt("",ir),OM=Kt("stone",ir),VM=Kt("bank",ir);function cv(s){let t=new iu,e=new oe,i=new oe,n=Kt("garden",ir),r=new oe,o=new oe,a=new oe,l=new oe,c=Kt("road",ir),h=new je(Cs,Kt("steel",{vertexColors:!1})),f=new je(Cs,ui(new Ze)),d=new je(Cs,Kt("",{vertexColors:!1})),u=new je(Cs,Kt("lamp",{vertexColors:!1})),p=[],x=new cu;function g(y,M,A,S,w,E,C,R,P=0,D=1,k=1){let O=ke(M,S,w),z=ke(M,E,C),W=ke(A,S,w),F=ke(A,E,C),V=y.v(O.x,O.y,O.z,R,P,0);y.v(z.x,z.y,z.z,R,P,k),y.v(F.x,F.y,F.z,R,D,k),y.v(W.x,W.y,W.z,R,D,0),y.i.push(V,V+1,V+2,V,V+2,V+3)}for(let y=0;y<Le;y+=120){let M=pt(y+120,Le),A=Ae(s);p.push({o:A,p:Gt(y+60)});for(let w=y;w<=M;w+=1){let E=Gt(w),C=H(-E.rx*E.bank-E.rz*E.grade,1,-E.rz*E.bank+E.rx*E.grade).normalize();for(let R of[-zr,zr]){let P=ke(w,R),D=r.v(P.x,P.y,P.z,{r:E.rx,g:E.bank,b:E.rz},R,w,C);R>0&&w>y&&r.i.push(D-3,D-2,D,D-3,D,D-1)}if(w===M)break;for(let R of[-1,1]){let P=R*zr,D=R*(zr+.72);x.patch(w,R);let k=gi(w,3);if(g(a,w,w+1,P,0,D,.04,Ps),g(a,w,w+1,D,.04,D,-1.08,pu),k)Qs[R>0?1:0][w]=.29,g(a,w,w+1,D,.04,D,1.04,Ps),g(a,w,w+1,D,1.04,P,1.04,Zd),g(a,w,w+1,P,1.04,P,0,Ps),g(a,w,w+1,P*.999,.08,P*.999,.32,w%4<2?BM:Hr),g(a,w,w+1,P*.999,.79,P*.999,.89,pu);else{let O=R*6.4;g(a,w,w+1,O,.05,O,.18,du),g(a,w,w+1,O,.18,D,.18,Ps);let z=ke(wt(w/12)*12+6,R*14.55),W=$e(z.x,z.z)-z.y;if(W>1.79){Qs[R>0?1:0][w]=lt(W/3.84);let F=W>3.1?3.19:1.98,V=R*6.95,it=R*(7.29+F*.21);g(e,w,w+1,V,-1,it,F,{r:1,g:F,b:R},w,w+1,F+1),t.row(w,R,F),g(l,w,w+1,it,F,it+R*.67,F,du,w,w+1,.67);let Q=B=>ke(B,it+R*.67,F),tt=B=>{let X=ke(B,R*14.68);return X.y=$e(X.x,X.z)-.471,X},j=et(6586691);if(i.q(Q(w),tt(w),tt(w+1),Q(w+1),j,1,1,j),w%12===0||w%12===11){let B=w%12===0?w:w+1,X=tt(B),ht=H(X.x,X.y-2.6,X.z);l.q(ke(B,V,-1),ke(B,it+R*.67,-1),Q(B),ke(B,it,F),du,1.55,F+1),l.q(ke(B,it+R*.67,-1),ht,X,Q(B),du,6,F+1)}g(a,w,w+1,it-.06*R,F-.18,it-.06*R,F+.06,Ps),w%6===0&&nv(w,R,h,f)}else iv(o,g,w,R,h,f)}}if(w%10===0){let R=Gt(w,0,.016);f.place(R.x,R.y,R.z,.105,.023,.19,-R.yaw,Zd)}}x.flush(s,y+60),t.flush(s,y+60),e.finish(s,VM),i.finish(s,n);let S=r.finish(s,c,!1);S.receiveShadow=!0,a.finish(s,av),l.finish(s,OM),o.finish(A,ov),h.finish(A),f.finish(A,!1,!1)}for(let[y,M]of vd){for(let A=y-1;A<M+1;A+=2)g(a,A,A+2,-6.89,-1.01,6.89,-1.01,pu);for(let A=y+7;A<M;A+=33){let S=Gt(A);a.box(S.x,S.y-2.21,S.z,13.9,2.41,4.2,Ps,-S.yaw,!0);let w=S.y-6;for(let E of[-1,1])for(let C of[-1,1]){let R=S.x+S.rx*3.65*E+S.rz*2.03*C,P=S.z+S.rz*3.65*E-S.rx*2.03*C;w=pt(w,$e(R,P)-1.34)}if(a.box(S.x,(w+S.y-3.14)*.5,S.z,7.1,S.y-3.14-w,3.8,Ps,-S.yaw,!0),S.y-w>10){a.box(S.x,w+1.41,S.z,9.27,2.18,5.46,Ps,-S.yaw,!0);for(let E of[-1,1]){let C=S.x+S.rx*E*2.96,R=S.z+S.rz*E*2.96;a.box(C,(w+S.y-3.27)*.5,R,.917,S.y-w-3.26,4.12,Ps,-S.yaw,!0)}}}}a.finish(s,av);let m=[-1,1].map(y=>new je(new Oe(1,1),ui($s(128,128,(M,A,S)=>{M.fillStyle="#272520",M.fillRect(0,0,A,S),M.fillStyle="#ffb816",M.fillRect(4,4,A-8,S-8),M.fillStyle="#141716",M.translate(64,64),M.scale(y,1),M.beginPath(),M.moveTo(-46,-54),M.lineTo(2,-54),M.lineTo(46,0),M.lineTo(2,54),M.lineTo(-46,54),M.lineTo(-2,0),M.fill()}))));for(let{s:y,k:M}of Js){if(q(M)<.0109)continue;let A=Math.sign(M),S=q(M)>.022,w=S?9:4;for(let E=0;E<w;E++){let C=y+(E-w/2+.5)*(S?10:13),R=Gt(C,-A*6.82);d.place(R.x,R.y+1.09,R.z,.091,2.21,.095,-R.yaw,ol);for(let P of[-1,1]){let D=-R.yaw+A*P*.44+(P<0?Rt:0),k=A*P;m[k===1?1:0].place(R.x+Z(D)*.064,R.y+2.12,R.z+ft(D)*.064,1.12,1.15,1,D,null)}}}d.finish(s);for(let y of m)y.finish(s,!1,!1);let v=new oe,b=[],_=bi(128,128,(y,M,A)=>{let S=y.createRadialGradient(64,64,0,64,64,64);S.addColorStop(0,"#ffecd1"),S.addColorStop(.08,"#fff0d1da"),S.addColorStop(.172,"#ffde905e"),S.addColorStop(.37,"#ffbd6a20"),S.addColorStop(.67,"#ffe3bf06"),S.addColorStop(1,"#ffdeb100"),y.fillStyle=S,y.fillRect(0,0,M,A)}),T=new jn({map:_,transparent:!0,blending:Hi,depthWrite:!1});for(let y=20;y<Le;y+=31){let M=gi(y);if(!(M||y<330||y>Le-410||y>1890&&y<2230||y>3110&&y<3500||y>4660&&y<5300))continue;let S=y<158?y-10:y;for(let w of M||y<250||y>Le-360?[-1,1]:[1]){let E=ke(S,w*7.15,-1.7),C=ke(S,w*7.15,7.55),R=ke(S,w*5.4,8.33),P=ke(S,w*4.64,8.33);v.rod(E,C,.115,ol,.068),v.rod(C,R,.068,ol,.06),v.rod(R,P,.13,pu,.121);let D=Gt(S,w*4.95,8.22);u.place(D.x,D.y,D.z,1.03,.085,.235,-D.yaw,et(16772555));let k=new bs(T);k.scale.set(5.3,3.36,1),k.position.set(D.x,D.y-.04,D.z),s.add(k),b.push(k)}}return v.finish(s,ov),u.finish(s,!1,!1),{surf:c,update(y,M){x.update(y,M),t.update(y,M),T.opacity=St.uDusk.value*.54;for(let A of b)A.visible=T.opacity>.06&&A.position.distanceToSquared(y)<258**2;Km(St,b,y);for(let{o:A,p:S}of p)A.visible=(y.x-S.x)**2+(y.z-S.z)**2<(M?240:545)**2}}}function GM(s,t,e){s.save(),s.fillStyle="#14ada3";for(let i=-e;i<2*t;i+=e*.48)s.beginPath(),s.moveTo(i,0),s.lineTo(i+e*.3,0),s.lineTo(i-e*.45,e),s.lineTo(i-e*.75,e),s.fill();s.restore()}function Yd(s,t=!1){return ui($s(1536,192,(e,i,n)=>{e.fillStyle="#0b222a",e.fillRect(0,0,i,n),GM(e,i,n),e.fillStyle="#0b222a",e.beginPath(),e.moveTo(300,0),e.lineTo(i-155,0),e.lineTo(i-300,n),e.lineTo(155,n),e.fill(),e.fillStyle="#e4ff30",e.fillRect(0,0,i,9),e.fillRect(0,n-9,i,9),e.font=t?"900 133px Cairo":"italic 800 138px Barlow",e.fillStyle="#fff",e.textAlign="center",t&&(e.direction="rtl"),e.fillText(s,i/2,t?130:141)}))}function HM(s,t){return ui($s(768,352,(e,i,n)=>{e.fillStyle="#07583f",e.fillRect(0,0,i,n),e.strokeStyle="white",e.lineWidth=8,e.beginPath(),e.roundRect(12,12,i-24,n-24,18),e.stroke(),e.fillStyle="#ffffff",e.textAlign="center",e.font="700 94px Cairo",e.fillText(t,319,144,529),e.font="600 71px Outfit",e.fillText(s,319,266,542),e.lineWidth=19,e.beginPath(),e.moveTo(651,236),e.lineTo(651,112),e.moveTo(601,163),e.lineTo(651,106),e.lineTo(701,163),e.stroke(),rv(e,i,n)}))}function hv(s,t){let e=new oe,i=new oe,n=[],r=ui($s(128,512,(g,m,v)=>{g.fillStyle="#dafa36",g.fillRect(0,0,m,v),g.fillStyle="#082127",g.translate(m*.72,v*.92),g.rotate(-Rt/2),g.font="italic 800 89px Barlow",g.fillText("FAYFA  //",0,0)}),"banner"),o=[Yd("FAYFA   //   RUSH"),Yd("FINISH")],a=new je(new Oe(1,1,9,16),r);function l(g,m,v){for(let b=-m;b<=m;b++)for(let _ of[-1,1]){let T=g+b*v;if(q(T-g)<2)continue;let y=Gt(T,_*6.8);i.rod(H(y.x,y.y-1,y.z),H(y.x,y.y+5.1,y.z),.044,ol),a.place(y.x+_*y.rx*.42,y.y+3.18,y.z+_*y.rz*.42,.94,3.76,1,-y.yaw+_*.43,null)}}function c(g){let m=Gt(g),v=Ae(s,m.x,m.y,m.z);v.rotation.y=-m.yaw;let b=new Oe(14.45,1.83),_=Ce(v,b,o[0],0,6.46,.52),T=Ce(v,b,o[0],0,6.46,-.52);T.rotation.y=Rt,n.push([_,T]),i.box(m.x,m.y+6.46,m.z,14.47,1.85,1.02,Hr,-m.yaw,!0);for(let y of[-1,1]){let M=Gt(g,y*6.79);i.box(M.x,m.y+2.58,M.z,.84,6.4,.94,Hr,-m.yaw),i.box(M.x-y*M.rx*.425,m.y+3.6,M.z-y*M.rz*.425,.04,4.5,.97,et(14350902),-m.yaw)}for(let y=-12;y<12;y++)for(let M=0;M<2;M++)e.q(ke(g+M*.5,y*.5,.024),ke(g+M*.5,y*.5+.5,.024),ke(g+.5+M*.5,y*.5+.5,.024),ke(g+.5+M*.5,y*.5,.024),(y+M)%2?Zd:Hr);l(g,3,7.53)}c(ns),c(ss);let h=new oe,f=[570523,16764441,15726298,1801060,13982002].map(et);for(let g of[203,238,1925,1954,1987,3182,3212,3241,4765,4793,4829,6607,6647]){let m=ke(g,-7.27,7.42),v=ke(g,7.27,7.42);for(let _ of[-1,1])i.rod(ke(g,_*7.27,-2.4),ke(g,_*7.27,7.67),.067,ol,.053);let b=_=>{let T=m.clone().lerp(v,_);return T.y-=1.03*4*_*(1-_),T};for(let _=0;_<23;_++){let T=b(_/23),y=b((_+1)/23),M=b((_+.53)/23);M.y-=.66+.12*Z(g+_),M.x+=.1,M.z+=.16,i.rod(T,y,.014,Hr,.014,4,!1),Sx(h,T,y,M,f[(_+g)%5],_+.1*g)}}h.finish(s,Kt("pennant",ir));let d=ui($s(256,1024,(g,m,v)=>{g.fillStyle="#0f3838",g.fillRect(0,0,m,v),g.fillStyle="#e2ff2f",g.fillRect(0,0,m,161),g.fillRect(0,v-161,m,161),g.save(),g.translate(174,790),g.rotate(-Rt/2),g.fillStyle="#fff",g.font="italic 800 151px Barlow",g.fillText("SECTOR",0,0,580),g.restore()}));d.side=Ui;for(let g of kh)for(let m of[-1,1]){let v=Gt(g,m*7.41),b=Ce(s,new Oe(1.24,4.96),d,v.x,v.y+3.62,v.z);b.rotation.y=-v.yaw;let _=b.clone();_.rotation.y+=Rt,_.position.add(H(-v.rz,0,v.rx).multiplyScalar(.06)),s.add(_),i.box(v.x,v.y+2.49,v.z,.24,7.22,.18,Hr,-v.yaw),i.box(v.x,v.y+3.621,v.z,1.228,4.947,.68,Hr,-v.yaw),b.position.add(H(-v.rz,0,v.rx).multiplyScalar(.36)),_.position.add(H(v.rz,0,-v.rx).multiplyScalar(.42))}let u=new fu,p=[["Fayfa","فيفاء"],["Mountain Pass","الممر الجبلي"],["Al Qimmah","القمة"],["Jazan","جازان"],["Valley Road","طريق الوادي"]].map(g=>HM(...g));for(let g of p)g.side=Ui;for(let[g,m,v]of[[289,0,1],[845,1,1],[1980,0,1],[2740,1,1],[3540,2,1],[4698,0,1],[5610,2,1],[6568,2,1],[6570,3,-1],[5183,4,-1],[4240,3,-1],[3285,4,-1],[2524,3,-1],[1840,4,-1],[538,3,-1]])u.sign(s,g,v,p[m]);u.finish(s),i.finish(s,lv),e.finish(s,lv),a.finish(s);let x;return function(g){let m=t?.ar?x??=Yd(t.l("gameTitle"),!0):o[0];for(let v=0;v<2;v++)for(let b of n[v])b.material=v===(g===1?0:1)?m:o[1]}}fe();$t();fe();$t();var WM=et(15591119),mu=et(10318166),jd=et(5256747),al=et(2436401),uv=et(3565400),fv=et(14800060),Wr=et(9465945),ll=et(10981492);function dv(s,t){let e=new oe,i=new oe,n=new oe;for(let{x:o,y:a,z:l,ry:c,seed:h,embed:f,near:d}of t){let u=Zt(h),p=32,x=12.36+u()*4.79,g=4.79+u()*.38,m=w=>g-.052*w,v=(w,E,C=0)=>H(o+Z(w)*(m(E)+C),a+E,l+ft(w)*(m(E)+C)),b=Ut/p,_=u()>.5?WM:fv,T=w=>c+w*b,y=(w,E,C,R,P=n)=>{for(let D=0;D<p;D++){let k=T(D),O=k+b;P.q(v(k,w,C),v(O,w,C),v(O,E,C),v(k,E,C),R),P.q(v(k,E,C),v(O,E,C),v(O,E,-.16),v(k,E,-.16),R)}},M=Math.round(Ut*(g-.35)/2.68)*2.68;for(let w=0;w<p;w++){let E=T(w),C=E+b,R=(z,W,F)=>{let V=v(z,W);return e.v(V.x,V.y,V.z,ll,F*M/p,W)},P=R(E,-f-.14,w);R(C,-f-.14,w+1),R(C,x,w+1),R(E,x,w),e.i.push(P,P+1,P+2,P,P+2,P+3);let D=(z,W,F=.054)=>v(E+z*b,W,F),k=_.clone().multiplyScalar(.66+.29*u()),O=x-1.36;if(n.q(D(.064,O),D(.937,O+.037),D(.731,O+.279),D(.5,O+.417),k),w%2===0){let z=v(E,x+.351,-.176);i.box(z.x,z.y,z.z,.62+u()*.16,.52+u()*.29,.482,k,E,!0)}}y(.48,.691,.072,Wr),y(x-.78,x-.453,.098,_),y(x-.26,x+.18,.151,_),y(x-1.63,x-1.51,.089,_);for(let w=1;w<=3;w++){let E=w*(x-1.4)/4;y(E-.16,E+.038,.052,_.clone().multiplyScalar(.774));for(let C=0;C<p;C+=4){let R=T(C+(w===2?1:0)),P=v(R,E+1.31,.028);i.box(P.x,P.y,P.z,.61,.98,.144,al,R);let D=v(R,E+1.858,.093);i.box(D.x,D.y,D.z,.888,.117,.233,_,R);let k=v(R,E+.754,.092);i.box(k.x,k.y,k.z,.777,.105,.278,Wr,R)}}let A=v(c,1.38,.02);i.box(A.x,A.y,A.z,1.39,2.66,.282,jd,c);let S=v(c,2.87,.114);i.box(S.x,S.y,S.z,1.981,.276,.472,_,c);for(let w=0;w<3;w++){let E=v(c,.5-w*.184,.205+.306*w);i.box(E.x,E.y-.23,E.z,1.92,.69,.421,ll,c)}i.rod(H(o,a+x-.565,l),H(o,a+x-.381,l),m(x),mu,m(x),32)}let r=e.finish(s,Kt("stone",{side:Lt}));r&&(r.name="Round stone houses"),n.finish(s,Kt("house",{side:Lt})),i.finish(s,Kt("house"))}function pv(s,t,e,i,n,r,o,a,l){let{w:c,d:h,near:f,stories:d,mosque:u,seed:p,y:x}=s,g=Zt(p+1673),m=u?2.5:1.44+2.34*g(),v=c*(.55+.36*g()),b=(g()-.5)*(c-v),_=h*.5+m,T=uv.clone().lerp(mu,g()),y=(D,k)=>{let[O,z]=i(D,k);return e(O,z)-x},M=(D,k)=>{let[O,z]=i(D,k);return ze(O,z).d>9.84&&!t.access.taken(O,z,.13)&&!t.occupied(O,z,-.21)};if(!M(b-v*.5,_)||!M(b+v*.5,_)||!M(b,_))return;let A=y(b-v*.5,_),S=y(b+v*.5,_),w=y(b,_),E=st(A,S,w),C=pt(A,S,w);if(E>.42||C<-3.1||f>326)return;let R=.623-pt(C,y(b-v*.5,h*.5+m*.5),y(b+v*.5,h*.5+m*.5));n(b,.377-R*.5,h*.5+m*.5,v,R,m,Wr,l),n(b,.442,h*.5+m*.5,v+.16,.115,m+.169,fv,a);let P=pt(2.01,v*.35);for(let D of[-1,1]){let k=b+D*(v*.5-.137);(C<-.69||g()>.4)&&(n(k,.894,h*.5+m*.5,.24,.811,m,r,a),n(k,1.338,h*.5+m*.5,.294,.112,m+.16,o,a));let O=(v-P)*.5;n(b+D*(O*.5+P*.5),.834,_-.095,O,.72,.215,r,a),f<137&&n(b+D*(O*.5+P*.5),1.221,_-.095,O+.072,.083,.301,o,a)}if(f<161&&w>-.387)for(let D=0;D<4;D++){let k=_+.14+D*.322,O=.416-D*.182,z=y(b,k);if(z>O||O-z>1.655||!M(b,k))break;let W=z;for(let F of[-1,1])for(let V of[-.174,.174])W=pt(W,y(b+F*P*.5,k+V),y(b+F*P*.25,k+V));if(W-=.194,n(b,(O+W)*.5-.026,k,P,O-W-.05,.324,Wr,l),n(b,O-.021,k+.012,P+.063,.064,.351,ll,a),O-W>1.11)for(let F of[-1,1]){let V=b+F*(P*.5+.099),it=pt(W,y(V,k+.164)-.29);n(V,(it+O+.194)*.5,k,.21,O+.194-it,.326,Wr,l),n(V,O+.196,k,.243,.066,.338,o,a)}}if(p%4===1||u){let D=3.53+pt(d-1,1)*.277;for(let k of[-1,1])n(b+k*(v*.5-.24),D*.5,_-.315,.271,D,.281,r,a);if(n(b,D,h*.5+m*.5,v+.41,.251,m+.328,o,a),f<156)for(let k=-1;k<=1;k++){let O=v/3;n(b+k*O,D-.224,_+.129,O-.029,.241,.09,k===0?T:mu,a)}}}function mv(s,t,e,i,n,r,o,a){let{seed:l,y:c,w:h,d:f,near:d}=s,u=Zt(l+237195);if(d>299||u()>.864)return;let p=et(9484388),x=et(13494147),g=et(6442292);for(let m of[-1,1]){if(u()<.376)continue;let v=1.35+u()*1.11,b=f*(.235+.165*u()),_=(u()>.52?.275:-.275)*f,T=m*(h*.5+.52+v*.5),y=0,M=!0;for(let E of[-1,0,1])for(let C of[-1,0,1]){let[R,P]=i(T+m*v*E*.5,_+b*C*.5),D=e(R,P)-c;(D>.359||D<-1.75||ze(R,P).d<9.56||t.access.taken(R,P,.28))&&(M=!1),E===1&&t.occupied(R,P,-.48)&&(M=!1),y=pt(y,D)}if(!M)continue;let A=y-.247;n(T,(A+.471)*.5,_,v,.471-A,b,Wr,r),n(T,.486,_,v+.071,.08,b+.085,ll,o),n(T,.531,_,v-.307,.03,b-.326,g,o);let S=3+wt(2.17*u()),w=p.clone().lerp(x,u()*.89);for(let E=0;E<S;E++){let[C,R]=i(T+(u()-.5)*v*.435,_+((E+.5)/S-.5)*b*.942),P=pt(v*1.22,1.12+u()*.84),D=P*(.5+.538*u());a.place(C,c+.512-.164*D,R,P,D,P*.893,Ut*u(),w.clone().multiplyScalar(.784+.637*u()))}}}function gv(s,t,e,i,n,r,o){let{w:a,d:l,stories:c,near:h,seed:f,mosque:d}=s,u=Zt(f+18813);if(d||h>242)return;let p=f%13;if(p===3||p===5||p===9){let x=a*.17,g=l*.247,m=i+2.772,v=p===5?uv:p===3?mu:Wr;e(x,m,g,a*.5,.154,l*.332,v,o);for(let b of[-1,1])for(let _ of[-1,1])e(x+b*a*.21,i+1.59,g+_*l*.127,.123,2.25,.119,al,o);if(h<135){for(let b=-4;b<=4;b++)e(x+b*a*.056,m+.104,g,.065,.068,l*.366,ll,o);e(x,m-.12,g+l*.159,a*.5,.253,.113,jd,o)}}else if((p===1||p===6||p===8)&&c>=2){let x=-a*.29,g=-l*.25;e(x,i+1.93,g,a*.312,3.16,l*.433,n,o),e(x,i+3.54,g,a*.312+.232,.204,l*.433+.261,r,o);for(let m of[-1,1])e(x+m*a*.074,i+2.411,g+l*.219,.429,.72,.131,al,o)}if(h<180&&u()<.46){let x=a*.239;e(x,i+2.812,-l*.391,.051,5.12,.057,al,o),e(x,i+5.38,-l*.391,1.81,.06,.051,al,o);for(let g=-2;g<=2;g++)e(x+g*.361,i+5.325,-l*.391,.038,.04,.487+.06*g,jd,o)}}fe();$t();function xv(s,t,e){let i=[],n=new oe,r=new oe,o=new oe,a=new oe,l=Kt("lane",{side:Lt}),c=Kt("stone",{side:Lt}),h=Kt("concrete",{side:Lt}),f=Kt("steel",{side:Lt}),d=et(11905427),u=et(15130571),p=et(10323057),x=et(3883075),g=et(7693138),m=et(9210233),v=et(4867907),b=Zt(6128);function _(){let y=n.finish(s,l);r.finish(s,c),o.finish(s,h),a.finish(s,f),y&&(y.name="Village road")}let T=0;for(let{route:y,radius:M,foot:A,length:S}of t.paths){let w=A?p.clone().lerp(d,b()):x.clone().lerp(v,b()*.5),E=[-1,1],C=(P,D,k=0)=>H(P.x+D*P.u,P.y+k,P.z+D*P.v),R=P=>e(P.x,P.z);for(let P=1;P<y.length;P++){let D=y[P-1],k=y[P],O=k.y-D.y,z=k.run-D.run,W=C(D,-M),F=C(D,M),V=C(k,-M),it=C(k,M);if(!A)n.q(W,F,it,V,w);else if(q(O)<.171*z)o.q(W,F,it,V,w);else{let Q=Math.ceil(q(O)/.211);for(let tt=1;tt<=Q;tt++){let j=(tt-1)/Q,B=tt/Q,X=W.clone().lerp(V,j),ht=F.clone().lerp(it,j),yt=W.clone().lerp(V,B),mt=F.clone().lerp(it,B),gt=st(X.y,yt.y);O>0?o.q(X,ht,H(ht.x,gt,ht.z),H(X.x,gt,X.z),g):o.q(yt,mt,H(mt.x,gt,mt.z),H(yt.x,gt,yt.z),g),yt.y=mt.y=X.y=ht.y=gt,o.q(X,ht,mt,yt,p.clone().lerp(d,.516+b()*.372))}}for(let Q=0;Q<2;Q++){let tt=E[Q],j=tt*M,B=C(D,j,.051),X=C(k,j,.051),ht=C(D,j-.161*tt,.051),yt=C(k,j-.161*tt,.051),mt=R(B),gt=R(X),Vt=C(D,j,mt-D.y-.76),U=C(k,j,gt-k.y-.76);if(r.q(Vt,U,X,B,g,z,1.07,p),o.q(B,X,yt,ht,d),o.q(ht,yt,C(k,j-.161*tt,-.08),C(D,j-.161*tt,-.08),g),!A){let xt=(M-.34)*tt;n.q(C(D,xt,.018),C(k,xt,.018),C(k,xt-.067*tt,.018),C(D,xt-.067*tt,.018),u)}let Tt=C(D,j+3.14*tt);if(Tt.y-R(Tt)>.78&&D.run>1.6&&k.run<S-1.5){let xt=A?.496:.701,ct=C(D,j,xt),ne=C(k,j,xt);r.q(B,X,ne,ct,p,z,xt),o.q(ct,ne,C(k,j-tt*.184,xt),C(D,j-tt*.184,xt),d),P%7===2&&!A&&(a.rod(C(D,j-.11*tt,xt),C(D,j-.11*tt,xt+.432),.048,m,.051,5),a.box(ct.x-tt*D.u*.11,ct.y+.383,ct.z-tt*D.v*.11,.115,.231,.109,u))}}}for(let P of[-1,1]){let D=P>0?y.at(-1):y[0],k=H(-P*D.v,0,P*D.u),O=(tt,j=0)=>Fd(D,tt,M-j,A,P),z=A?9:16,W=C(D,0),F=A?o:n,V,it,Q;for(let tt=0;tt<=z;tt++){let j=tt/z,B=O(j),X=O(j,.173),ht=B.clone();ht.y=pt(B.y-.53,R(B)-.585);let yt=B.clone();if(yt.y+=.075,X.y+=.075,tt){let mt=A?d:w,gt=F.v(W.x,W.y,W.z,mt);F.v(V.x,D.y,V.z,mt),F.v(B.x,D.y,B.z,mt),F.i.push(gt,gt+1,gt+2),r.q(Q,ht,yt,V,p,V.distanceTo(yt),1.18),o.q(V,yt,X,it,d),o.q(it,X,H(X.x,X.y-.134,X.z),H(it.x,it.y-.134,it.z),g)}!A&&(tt===3||tt===13)&&(a.rod(X,X.clone().add(H(0,.64,0)),.101,m,.078,7),a.rod(X.clone().add(H(0,.64,0)),X.clone().add(H(0,.75,0)),.078,u,.081,7)),V=yt,it=X,Q=ht}i.push({x:D.x,z:D.z,y:D.y-.434,outward:k,radius:M})}T+=S,T>721&&(_(),T=0)}return _(),i}var vv=["#f2e4c7","#f4cac0","#e6c597","#fff1da","#f4e3cd","#e4e3d9","#ffecb9","#c59165","#edb493","#dbd5c5","#f7f0db","#ffe0a7","#d4e3d9"],Xi=et(15655623),$d=et(2110784),Ds=et(9601905),yv=et(7359538),cl=et(1472360),Vn=et(4805211);function bv(s){let t=Zt(2937),e=t,i=new oe,n=new oe,r=Kt("house"),o=Kt(""),a=Kt("window",{vertexColors:!1}),l=new je(Cs,a),c=Pn(3,!0),h=F=>wt(F.x/401)*20+wt(F.z/428),f=tn.homes.slice().sort((F,V)=>h(F)-h(V)),d=bi(512,96,(F,V,it)=>{F.fillStyle="#40382d",F.fillRect(0,0,V,it);for(let Q=0;Q<2;Q++)F.fillStyle="#d8a552",F.fillRect(0,Q?88:0,V,8),F.fillStyle="#f9eed6",F.fillRect(0,Q?79:12,V,5);for(let Q=0;Q<8;Q++){let tt=Q*64;F.fillStyle=Q%2?"#eabb57":"#dd6740",F.beginPath(),F.moveTo(tt+2,74),F.lineTo(tt+32,24),F.lineTo(tt+62,74),F.fill(),F.fillStyle="#154b4c",F.beginPath(),F.moveTo(tt+16,68),F.lineTo(tt+32,40),F.lineTo(tt+48,68),F.fill(),F.fillStyle="#ebf3dd",F.beginPath(),F.moveTo(tt+3,25),F.lineTo(tt+24,25),F.lineTo(tt+3,58),F.fill(),F.beginPath(),F.moveTo(tt+61,25),F.lineTo(tt+40,25),F.lineTo(tt+61,58),F.fill()}});d.wrapS=Ni;let u=Kt("house",{map:d,side:Lt}),p=new oe,x=new oe,g=Kt("stone",{side:Lt}),m=Kt("house",{vertexColors:!1}),v=new je(Cs,m),b=new oe,_=Zt(93059),T=et(10331038),y=et(2567217),M=et(12956311),A=et(10244152),S=et(8219477),w=new je(new Da(1,1),Kt("herb",{vertexColors:!1}));function E(F,V,it,Q,tt,j,B,X,ht,yt){let mt=(U,Tt,vt)=>{let[xt,ct]=F(U,vt);return H(xt,B+Tt,ct)},gt=(U,Tt,vt,xt,ct,ne,It,Wt=T)=>b.rod(mt(U,Tt,vt),mt(xt,ct,ne),It,Wt,It,6);if(ht<153){for(let U of[-1,1])V(0,tt+1.041,U*(Q/2-.14),it+.155,.146,.411,M,n),V(U*(it/2-.14),tt+1.041,0,.404,.144,Q+.089,M,n),V(U*(it/2-.421),tt*.51,U*(Q/2+.062),.091,tt+.27,.14,S,n),V(U*(it/2+.069),tt*.5,-U*(Q/2-.437),.137,tt,.083,Xi,n);if(!X&&_()<.59){let U=it*.21,Tt=Q*.176;gt(U,tt+.41,Tt,U,tt+2.12,Tt,.049),b.rod(mt(U,tt+1.78,Tt),mt(U+.29,tt+2.12,Tt+.21),.114,Xi,.66,14),b.rod(mt(U+.29,tt+2.12,Tt+.21),mt(U+.33,tt+2.16,Tt+.25),.646,Ds,.657,14),gt(U,tt+1.87,Tt,U+.68,tt+2.53,Tt+.53,.029,y),V(U+.68,tt+2.53,Tt+.53,.115,.111,.13,T,b)}}if(X||ht>77)return;let Vt=[cl,A,et(8871992),et(2379869),et(11705731)][Math.floor(_()*5)];for(let U of[-1,1]){let Tt=wt(it/3);for(let vt=0;vt<Tt;vt++){let xt=(vt+.5-Tt/2)*(it/Tt);for(let ct=0;ct<j;ct++){let ne=2.13+3.36*ct;if(!(vt===1&&U===1&&ct===0)){if(_()<.29){let It=U*(Q/2+.45);V(xt,ne+1.01,It,1.87,.115,1.03,Vt,n),V(xt,ne+.91,It+U*.476,1.87,.153,.083,Vt,n);for(let Wt of[-1,1])gt(xt+Wt*.78,ne+.44,It-U*.44,xt+Wt*.78,ne+.96,It+U*.21,.016,y)}else if(_()<.61){let It=U*(Q/2+.09);for(let Wt of[-1,1])V(xt+Wt*.728,ne,It,.095,1.734,.21,M,n),ct%2===0&&V(xt+Wt*.948,ne,It,.321,1.571,.096,Vt,n);V(xt,ne+.862,It,1.58,.118,.226,M,n)}if(ct>0&&_()<.3){let It=U*(Q*.5+.192);V(xt,ne-.826,It,1.041,.312,.35,A,n);for(let Wt=-1;Wt<=1;Wt++){let[qt,Dt]=F(xt+.367*Wt,It);w.place(qt,B+ne-.63,Dt,.27,.17+_()*.23,.241,_(),et(6456632).multiplyScalar(.68+_()*.56))}}}}}}for(let U=0;U<j;U++){let Tt=U%2===0?-1:1,vt=Tt*(it*.5+.31),xt=Q*.331;V(vt,1.33+3.36*U,xt,.582,.612,.91,Xi,n);for(let ct=0;ct<6;ct++)V(vt+Tt*.312,1.134+3.36*U+ct*.068,xt,.033,.03,.736,Vn,n);gt(vt,1.4+3.36*U,xt+.42,vt,1.4+3.36*U,xt+.68,.03),gt(vt,1.4+3.36*U,xt+.68,vt,.15+3.36*U,xt+.68,.03)}}function C(F,V,it,Q,tt,j,B,X,ht,yt,mt,gt,Vt){let U=q(wt(F+V))%4===0||Vt;if(!(yt.d>137)){for(let Tt of[-1,1]){if(U){let vt=(Wt,qt,Dt)=>{let[N,I]=X(Wt,qt);return H(N,Dt,I)},xt=Tt*(tt*.5+.023),ct=Tt*(Q*.5+.023),ne=it+j-.99,It=ne+.49;p.q(vt(-Q*.5,xt,ne),vt(Q*.5,xt,ne),vt(Q*.5,xt,It),vt(-Q*.5,xt,It),et(16777215),se(Q/4)),p.q(vt(ct,-tt*.5,ne),vt(ct,tt*.5,ne),vt(ct,tt*.5,It),vt(ct,-tt*.5,It),et(16777215),se(tt/4))}for(let vt of[-1,1])ht(Tt*(Q/2-.05),j*.5,vt*(tt/2-.05),.341,j,.34,gt,n)}if(mt>1&&wt(q(F*3))%3!==0){let Tt=tt*.5+1.29,vt=Q*.65;ht(0,3.75,tt*.5+.54,vt+.25,.27,1.71,gt,n),ht(0,4.69,Tt,vt,.08,.066,Vn,n),ht(0,4.29,Tt,vt,.048,.052,Vn,n);for(let xt=0;xt<=14;xt++){let[ct,ne]=X((xt/14-.5)*vt,Tt);v.place(ct,it+4.29,ne,.054,.83,.05,B,Vn)}for(let xt of[-1,1])ht(xt*vt/2,4.69,Tt-.65,.067,.077,1.31,Vn,n)}for(let Tt=1;Tt<mt;Tt++)ht(0,Tt*3.36+.4,0,Q+.16,.13,tt+.16,gt,n)}}let R=(F,V,it,Q)=>{let tt=H(F,it,V);function j(B,X,ht,yt,mt,gt=12){n.rod(H(F,it+B,V),H(F,it+B+yt,V),X,mt,ht,gt)}i.box(F,it,V,4.8,17,4.8,Xi,Q);for(let B of[4,7.9])i.box(F,it+B,V,5.05,.34,5.05,Ds,Q);j(8,2.39,1.65,10,Xi,8);for(let B=0;B<3;B++)j(15+B*.93,2,1.85,.24,cl,8);j(17.7,2.35,2.75,.82,Xi),j(18.5,1.6,1.1,5.4,Xi,8),j(18.7,2.6,2.55,.83,cl),j(23.5,1.73,1.73,.55,Xi),j(24,1.3,1.12,.84,cl),j(24.84,1.22,.115,1.91,cl),j(26.6,.1,.065,1.56,Xi);for(let B=0;B<8;B++){let X=B*Rt*.25;l.place(F+Z(X)*1.32,it+21.36,V+ft(X)*1.32,.58,2.46,.25,X,et(8998163))}};function P(F){let{x:V,z:it,ry:Q,y:tt,w:j,d:B,stories:X,mosque:ht,embed:yt}=F,mt={d:F.near},gt=X*3.36+.4,Vt=mt.d>144,U=Zt(F.seed),Tt=ht?Xi:et(vv[wt(U()*vv.length)]),vt=U()>.7?Ds:Xi,xt=(qt,Dt)=>[V+qt*ft(Q)+Dt*Z(Q),it-qt*Z(Q)+Dt*ft(Q)];function ct(qt,Dt,N,I,K,dt,_t,ut=i){let[Xt,At]=xt(qt,N);ut.box(Xt,tt+Dt,At,I,K,dt,_t,Q)}let ne=et(6839628).lerp(Ds,U()*.6);if(ct(0,(.4-yt)*.5,0,j+1.23,.43+yt,B+1.23,ne,x),ct(0,.389,0,j+1.43,.11,B+1.43,vt,n),!ht&&F.seed%9===3){let qt=X>1?3.771:gt;ct(0,qt*.5,0,j,qt,B,Ds,x),gt>qt&&ct(0,(qt+gt)*.5,0,j,gt-qt,B,Tt),ct(0,qt-.052,0,j+.33,.172,B+.33,Xi,n)}else ct(0,gt/2,0,j,gt,B,Tt);pv(F,tn,$e,xt,ct,Tt,vt,n,x),mv(F,tn,$e,xt,ct,x,n,c),gv(F,xt,ct,gt,Tt,vt,n),ct(0,gt-.18,0,j+.46,.46,B+.46,vt),ct(0,gt+.22,0,j+.08,.52,B+.08,Tt);let It=U();It>.41&&ct(j*.18,gt+1.48,-B*.18,j*.5,2.3,B*.4,Tt);let Wt=mt.d>220;if(mt.d<220){let qt=Zt(wt(75129+V*1949+it*89453));if(Vt){for(let Dt of[-1,1])ct(Dt*(j/2-.143),gt+.718,0,.33,.71,B,vt,n),ct(0,gt+.718,Dt*(B/2-.141),j,.71,.33,vt,n);if(qt()>.296){let[Dt,N]=xt(-j*.274,B*.25);n.rod(H(Dt,tt+gt+.42,N),H(Dt,tt+gt+2.07,N),.845,qt()>.2?Xi:Vn,.81,9),n.rod(H(Dt,tt+gt+2.05,N),H(Dt,tt+gt+2.29,N),.811,Ds,.618,9)}}if(It>.41&&(ct(j*.18,gt+2.689,-B*.18,j*.5+.29,.144,B*.4+.29,vt,n),ct(j*.179,gt+1.539,B*.028,.957,1.991,.079,yv,n),ct(j*.18,gt+2.626,B*.064,1.48,.12,.73,Ds,n)),!ht&&![3,5,9].includes(F.seed%13)&&qt()<.438){let Dt=j*.196,N=B*.297,I=qt()<.56?Vn:et(3426651);ct(Dt,gt+.74,N,j*.333,.53,B*.179,Ds,n);for(let K=-1;K<=1;K++)ct(Dt+K*j*.116,gt+1.07,N,j*.108,.146,B*.181,I,n)}}if(Wt){if(mt.d<675)for(let qt of[-1,1])for(let Dt=0;Dt<X;Dt++)for(let N=-1;N<=1;N++){let[I,K]=xt(N*j*.302,qt*(B*.5+.05));l.place(I,tt+2.13+Dt*3.36,K,1.36,1.46,.12,Q,$d);let[dt,_t]=xt(qt*(j*.5+.05),N*B*.302);l.place(dt,tt+2.13+Dt*3.36,_t,.12,1.46,1.36,Q,$d)}return}for(let qt=0;qt<4;qt++){let Dt=qt%2===0,N=Dt?j:B,I=Dt?B:j,K=qt<2?1:-1;Vt||ct(Dt?0:K*(j/2-.14),gt+.72,Dt?K*(B/2-.14):0,Dt?j:.28,.65,Dt?.28:B,vt,n);let dt=wt(N/3);for(let _t=0;_t<dt;_t++)for(let ut=0;ut<X;ut++){let Xt=(_t+.5-dt/2)*(N/dt),At=(I*.5+.041)*K,[Qt,ee]=xt(Dt?Xt:At,Dt?At:Xt),Mt=ut===0&&_t===1&&qt===0,zt=Mt?yv:U()<.18?et(11498816).multiplyScalar(.51):$d.clone().multiplyScalar(.38+U()*.85);l.place(Qt,tt+ut*3.36+(Mt?1.78:2.13),ee,Dt?1.33:.119,Mt?2.61:1.56,Dt?.119:1.33,Q,zt),!Vt&&!Mt&&(ct(Dt?Xt:At,ut*3.36+1.26,Dt?At:Xt,Dt?1.62:.37,.16,Dt?.37:1.62,vt,n),U()<.2&&ct(Dt?Xt:At,ut*3.36+.89,Dt?At:Xt,Dt?.89:.62,.5,Dt?.62:.89,Xi,n))}}if(!Vt){if(C(V,it,tt,j,B,gt,Q,xt,ct,mt,X,vt,ht),E(xt,ct,j,B,gt,X,tt,ht,mt.d,_),U()>.29){let[qt,Dt]=xt(-j*.28,B*.24);n.rod(H(qt,tt+gt+.41,Dt),H(qt,tt+gt+2.04,Dt),.82,U()<.38?Vn:Xi,.82,10),n.rod(H(qt,tt+gt+1.92,Dt),H(qt,tt+gt+2.21,Dt),.83,vt,.51,10)}if(U()>.62){let[qt,Dt]=xt(j*.33,B*.32);n.rod(H(qt,tt+gt+.42,Dt),H(qt,tt+gt+4.9,Dt),.046,Vn)}}if(ht){let[qt,Dt]=xt(-j*.41,-B*.45);R(qt,Dt,tt,Q)}}let D=Kt("steel",{side:Lt});function k(){i.finish(s,r),n.finish(s,o),l.finish(s,!1,!0),b.finish(s,D),w.finish(s,!0,!0),c.finish(s,!1,!0),p.finish(s,u,!1),v.finish(s,!1,!0),x.finish(s,g,!0)}for(let F=0;F<f.length;F++)P(f[F]),(F===f.length-1||h(f[F])!==h(f[F+1]))&&k();let O=xv(s,tn.access,$e);Nx(s,tn.homes,$e,tn.access.taken,O),dv(s,tn.rounds);let z=new oe,W=[];for(let[F,V,it]of[[42,8,-1],[1839,8,1],[3120,7,-1],[4695,10,1],[6560,9,-1]]){let Q;for(let tt=0;tt<V;tt++){let j=Gt(F+tt*36,it*8.6),B=st(j.y,$e(j.x,j.z));z.rod(H(j.x,j.y-3,j.z),H(j.x,B+9,j.z),.137,Ds,.089),z.box(j.x,B+8.58,j.z,3.4,.14,.15,Vn,-j.yaw);for(let X=-1;X<=1;X++){let ht=H(j.x+X*1.4*j.rx,B+8.87,j.z+X*1.4*j.rz);if(z.rod(ht.clone().add(H(0,-.3,0)),ht,.084,Vn),Q){let yt=H(Q.x+X*1.4*Q.rx,Q.y+8.87,Q.z+X*1.4*Q.rz),mt=yt;for(let gt=1;gt<=8;gt++){let Vt=gt/8,U=yt.clone().lerp(ht,Vt);U.y-=Vt*(1-Vt)*5.2,W.push(mt,U),mt=U}}}Q={...j,y:B}}}return z.finish(s,o),s.add(new Sa(new Xe().setFromPoints(W),ui(new Mo({color:2631718,opacity:.6,transparent:!0})))),f.length}fe();fe();function wv(s,t=!1){let e=s[0].index!==null,i=new Set(Object.keys(s[0].attributes)),n=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,l=new Xe,c=0;for(let h=0;h<s.length;++h){let f=s[h],d=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let u in f.attributes){if(!i.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;r[u]===void 0&&(r[u]=[]),r[u].push(f.attributes[u]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let u in f.morphAttributes){if(!n.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[u]===void 0&&(o[u]=[]),o[u].push(f.morphAttributes[u])}if(t){let u;if(e)u=f.index.count;else if(f.attributes.position!==void 0)u=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,u,h),c+=u}}if(e){let h=0,f=[];for(let d=0;d<s.length;++d){let u=s[d].index;for(let p=0;p<u.count;++p)f.push(u.getX(p)+h);h+=s[d].attributes.position.count}l.setIndex(f)}for(let h in r){let f=_v(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<f;++d){let u=[];for(let x=0;x<o[h].length;++x)u.push(o[h][x][d]);let p=_v(u);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}return l}function _v(s){let t,e,i,n=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(n===-1&&(n=h.gpuType),n!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Be(o,e,i),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let f=l/e;for(let d=0,u=h.count;d<u;d++)for(let p=0;p<e;p++){let x=h.getComponent(d,p);a.setComponent(d+f,p,x)}}else o.set(h.array,l);l+=h.count*e}return n!==void 0&&(a.gpuType=n),a}fe();var hl=new G;function Dn(s,t,e,i,n,r){let o=2*Math.PI*n/4,a=Math.max(r-2*n,0),l=Math.PI/4;hl.copy(t),hl[i]=0,hl.normalize();let c=.5*o/(o+a),h=1-hl.angleTo(s)/l;return Math.sign(hl[e])===1?h*c:a/(o+a)+c+c*(1-h)}var gu=class s extends ri{constructor(t=1,e=1,i=1,n=2,r=.1){let o=n*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:n,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new G,c=new G,h=new G(t,e,i).divideScalar(2).subScalar(r),f=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,p=f.length/6,x=new G,g=.5/o;for(let m=0,v=0;m<f.length;m+=3,v+=2)switch(l.fromArray(f,m),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),f[m+0]=h.x*Math.sign(l.x)+c.x*r,f[m+1]=h.y*Math.sign(l.y)+c.y*r,f[m+2]=h.z*Math.sign(l.z)+c.z*r,d[m+0]=c.x,d[m+1]=c.y,d[m+2]=c.z,Math.floor(m/p)){case 0:x.set(1,0,0),u[v+0]=Dn(x,c,"z","y",r,i),u[v+1]=1-Dn(x,c,"y","z",r,e);break;case 1:x.set(-1,0,0),u[v+0]=1-Dn(x,c,"z","y",r,i),u[v+1]=1-Dn(x,c,"y","z",r,e);break;case 2:x.set(0,1,0),u[v+0]=1-Dn(x,c,"x","z",r,t),u[v+1]=Dn(x,c,"z","x",r,i);break;case 3:x.set(0,-1,0),u[v+0]=1-Dn(x,c,"x","z",r,t),u[v+1]=1-Dn(x,c,"z","x",r,i);break;case 4:x.set(0,0,1),u[v+0]=1-Dn(x,c,"x","y",r,t),u[v+1]=1-Dn(x,c,"y","x",r,e);break;case 5:x.set(0,0,-1),u[v+0]=Dn(x,c,"x","y",r,t),u[v+1]=1-Dn(x,c,"y","x",r,e);break}}static fromJSON(t){return new s(t.width,t.height,t.depth,t.segments,t.radius)}};$t();fe();$t();function Sv(){return bi(2048,128,(t,e,i)=>{t.fillStyle="#000",t.fillRect(0,0,e,i);for(let n=0;n<=1;n++){let r=n*1024;t.fillStyle="#cfcfcf",t.font="italic 800 46px Barlow",t.fillText("S I R A J",r+24,80),t.font="bold 20px Arial",t.fillStyle="#777",t.fillText("305 / 35  R 21    108 Y",r+212,72),t.font="italic 800 42px Barlow",t.fillStyle="#bdbdbd",t.fillText("F A Y F A    G T",r+469,79),t.font="bold 19px Arial",t.fillStyle="#777",t.fillText("TUBELESS   •   RADIAL",r+734,70);for(let o=0;o<6;o++)t.beginPath(),t.moveTo(r+960+8*o,84),t.lineTo(r+973+8*o,42),t.lineWidth=o<3?5:3,t.strokeStyle="#c8c8c8",t.stroke()}},!1)}function Mv(){let s={omega:{value:0},design:{value:0},...St};return new De({uniforms:s,transparent:!0,depthWrite:!1,side:Ui,vertexShader:`
 varying vec2 v;
 varying vec3 eye;
 varying vec3 facing;
 void main(){
   v=position.yz;
   eye=(modelMatrix*vec4(position,1.)).xyz-cameraPosition;
   facing=(modelMatrix*vec4(normal,0.)).xyz;
   gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }
 `,fragmentShader:`
 varying vec2 v;
 varying vec3 eye;
 varying vec3 facing;
 uniform float omega; uniform vec3 uSun; uniform vec3 uSunlight; uniform float uDusk;
 uniform highp samplerCube uStreetCube;
 uniform float uCapture;
 uniform float design;
 float p;
 float integral(float a,float halfWidth){
   // Integral of a periodic rectangular pulse over angle.
   a+=halfWidth;
   float n=floor(a/p);
   return n*2.*halfWidth+min(a-n*p,2.*halfWidth);
 }
 float swept(float a,float h,float travel){
   return (integral(a+travel,h)-integral(a-travel,h))/(2.*travel);
 }
 void main(){
  float r=length(v);
  p=design<.5?1.25663706:design<1.5?1.04719755:.62831853;
  float q=clamp((r-.057)/.215,0.,1.);
  float theta=atan(v.x,v.y)-q*(design<.5?.094:design<1.5?.399:.022);
  float travel=max(.013,abs(omega)*.00315);
  float w=(design<.5?mix(.021,.011,q):design<1.5?mix(.026,.015,q):mix(.012,.0068,q))/r;
  float w2=abs(design-1.)<.5?mix(.016,.006,q)/r:w;
  float arc=design<.5?.241*smoothstep(.08,.95,q):design<1.5?.191*smoothstep(.36,1.,q):.078*q;
  float core=min(1.,swept(theta-arc,w,travel)+swept(theta+arc,w2,travel));
  float trim=min(core,swept(theta-arc-w*.438,w*.366,travel)+swept(theta+arc+w2*.438,w2*.366,travel));
  vec3 N=normalize(facing);
  vec3 I=normalize(eye);
  vec3 glint=vec3(.22);
  if(uCapture<.5)glint=min(vec3(1.48),textureLod(uStreetCube,reflect(I,N),3.4).rgb);
  float rim=pow(1.-abs(dot(N,I)),4.);
  vec3 shade=vec3(.026,.028,.032)+glint*(.059+.24*rim);
  vec3 silver=vec3(.19,.205,.23)+glint*.65+uSunlight*pow(max(0.,dot(N,uSun)),4.)*.75;
  vec3 col=mix(shade,silver,trim/max(core,.001))*(1.-uDusk*.4);
  if(abs(design-1.)<.5)col*=vec3(1.28,.75,.38);
  gl_FragColor=vec4(col,clamp(core,0.,1.));
 }`})}fe();$t();var re=(s,t)=>Array.from({length:s+1},(e,i)=>t(i/s,i)),en=(s,t,e)=>s.map((i,n)=>nt(i,t[n],e));function fi(s,t){let e=lt(t)*(s.length-1),i=pt(wt(e),s.length-2),n=s[st(0,i-1)],r=s[i],o=s[i+1],a=s[pt(i+2,s.length-1)];return qM(n,r,o,a,e-i)}function qM(s,t,e,i,n){return t.map((r,o)=>r+.5*n*(e[o]-s[o]+n*(2*s[o]-5*r+4*e[o]-i[o]+n*(3*(r-e[o])+i[o]-s[o]))))}function ul(s,t){let e=0;for(;e<s.length-2&&t>s[e+1][0];)e++;let i=s[st(0,e-1)],n=s[e],r=s[e+1],o=s[pt(e+2,s.length-1)],a=r[0]-n[0],l=lt((t-n[0])/a);return n.map((c,h)=>{if(h===0)return t;let f=(r[h]-c)/a,d=(x,g)=>x*g>0?2*x*g/(x+g):0,u=e?d((c-i[h])/(n[0]-i[0]),f):f,p=e+2<s.length?d(f,(o[h]-r[h])/(o[0]-r[0])):f;return nt(c,r[h],l*l*(3-2*l))+l*(1-l)*a*((1-l)*u-l*p)})}function Ls(s,t,e,i,n,r=(a,l)=>[a,l,0],o=4){let a=[];n=pt(e/2,i/2,n);for(let l=0;l<4;l++){let c=s+(l===0||l===3?1:-1)*(e*.5-n),h=t+(l<2?1:-1)*(i*.5-n);for(let f=0;f<=o;f++){let d=(l+f/o)*Rt*.5;a.push(r(c+n*ft(d),h+n*Z(d)))}}return a}var mn=class{constructor(){this.parts=new Map}piece(t){return this.parts.has(t)||this.parts.set(t,{p:[],uv:[],tri:[]}),this.parts.get(t)}patch(t,e,i=!1){let{p:n,uv:r,tri:o}=this.piece(t),a=e[0].length;for(let l=0;l<e.length;l++)for(let c=0;c<a;c++){let h=n.length/3,f=e[l][c];if(n.push(f[0],f[1],f[2]),r.push(f[3]??c/(a-1),f[4]??l/(e.length-1)),l&&c){let d=h-a-1,u=h-a,p=h-1;i?o.push(d,p,h,d,h,u):o.push(d,u,h,d,h,p)}}}grid(t,e,i,n,r=!1){this.patch(t,re(i,o=>re(e,a=>n(a,o))),r)}join(t,e){this.patch(t,e.map(i=>[...i,i[0]]))}face(t,e,i=!1){let{p:n,tri:r,uv:o}=this.piece(t),a=n.length/3;for(let l=0;l<e.length;l++){let c=e[l];if(n.push(...c.slice(0,3)),o.push(c[3]??0,c[4]??0),l>1){let h=a+l;i?r.push(a,h,h-1):r.push(a,h-1,h)}}}flat(t,e,i=2){let n=i===2?[0,1]:i===0?[2,1]:[0,2],r=e.map(f=>new Ot(f[n[0]],f[n[1]])),o=Pa.triangulateShape(r,[]),{p:a,tri:l,uv:c}=this.piece(t),h=a.length/3;for(let f of e)a.push(...f.slice(0,3)),c.push(f[3]??0,f[4]??0);for(let f of o)l.push(h+f[0],h+f[1],h+f[2])}plate(t,e,i,n=2){let r=e.map(o=>o.map((a,l)=>a+i[l]));this.flat(t,e,n),this.join(t,[e,r]),this.flat(t,r,n)}rod(t,e,i,n=.01,r=n,o=8,a=!0){let l=H(...e),c=H(...i),h=c.clone().sub(l).normalize(),f=H().crossVectors(h,q(h.y)<.91?H(0,1,0):H(1,0,0)).normalize(),d=H().crossVectors(h,f),u=(g,m)=>re(o,v=>g.clone().addScaledVector(f,ft(Ut*v)*m).addScaledVector(d,Z(Ut*v)*m).toArray()),p=u(l,n),x=u(c,r);this.patch(t,[p,x]),a&&(this.face(t,p.slice(0,o),!0),this.face(t,x.slice(0,o)))}line(t,e,i=.004,n=5,r=1,o=!1){let a=e.map(f=>H(...f)),l=r===1?a:new En(a,o).getPoints((a.length-1)*r);o&&r===1&&l.push(l[0]);let c=H(0,1,0),h=l.map((f,d)=>{let u=H().subVectors(l[pt(d+1,l.length-1)],l[st(d-1,0)]).normalize();q(c.dot(u))>.992&&(c=q(u.x)>.55?H(0,1,0):H(1,0,0));let p=H().crossVectors(u,c).normalize();c=H().crossVectors(p,u).normalize();let x=typeof i=="function"?i(d/(l.length-1)):i;return re(n,g=>f.clone().addScaledVector(p,ft(g*Ut)*x).addScaledVector(c,Z(g*Ut)*x).toArray())});this.patch(t,h)}cuboid(t,e,i,n=0,r=null){let o=n?[[.001,0],[.708,.293],[1,1],[1,2],[.708,2.707],[.001,3]]:[[1,0],[1,3]],[a,l,c]=i,h=pt(n,a,l,c),f=o.map(([d,u])=>{let p=u<=1?-c+u*h:c-(3-u)*h;return Ls(0,0,2*(a-h*(1-d)),2*(l-h*(1-d)),h*d,(x,g)=>{let m=H(x,g,p);return r&&m.applyEuler(new Ii(...r)),m.add(H(...e)).toArray()},n?2:.9)});n||(f=[-c,c].map(d=>[[a,l,d],[-a,l,d],[-a,-l,d],[a,-l,d]].map(u=>{let p=H(...u);return r&&p.applyEuler(new Ii(...r)),p.add(H(...e)).toArray()}))),this.join(t,f),this.face(t,f[0],!0),this.face(t,f.at(-1))}build(){let t=new Map;for(let[e,{p:i,tri:n,uv:r}]of this.parts){if(i.some(a=>!Number.isFinite(a)))throw Error("Invalid surface on "+e);let o=un(i,n,null,r);o.computeBoundingSphere(),t.set(e,o)}return t}};function ks(s,t,e,i,n){let r=[];for(let[o,a]of t){if(n&&!n(o))continue;let l=e[o];if(!l)throw Error("Missing car material "+o);let c=Ce(s,a,l,0,0,0,!1);c.name=o,c.castShadow=!!i?.has(o),c.receiveShadow=!0,r.push(c)}return r}$t();$t();var vu=["Saqr GT","Barq R","Nimr"],Ln=[-1.428,1.38],Ve=[-1,1],Yi=.158,xu=[[[-2.402,.964,.586,.643,.584],[-2.338,.979,.632,.67,.633],[-2.08,1.004,.674,.755,.709],[-1.76,1.018,.708,.854,.773],[-1.47,1.031,.74,.899,.827],[-1.26,1.027,.766,.887,.812],[-1.01,1.001,.798,.845,.765],[-.75,.964,.822,.822,.737],[-.13,.948,.847,.817,.742],[.24,.961,.831,.842,.755],[.67,1.01,.833,.897,.81],[.98,1.062,.841,.96,.857],[1.36,1.092,.88,1.001,.883],[1.65,1.084,.922,.991,.892],[1.95,1.051,.958,.979,.885],[2.18,1.012,.963,.974,.884],[2.303,.995,.985,.969,.867],[2.343,.985,.951,.927,.845]],[[-2.415,.958,.452,.588,.523],[-2.317,.989,.492,.631,.575],[-2.09,1.015,.583,.711,.65],[-1.73,1.039,.665,.834,.782],[-1.461,1.045,.701,.874,.81],[-1.27,1.036,.739,.852,.802],[-1.01,.994,.759,.809,.745],[-.63,.949,.762,.78,.718],[-.05,.93,.757,.766,.71],[.36,.958,.746,.79,.718],[.67,1.013,.746,.879,.779],[1.032,1.089,.759,.974,.844],[1.27,1.108,.796,.994,.856],[1.55,1.107,.843,.973,.865],[1.87,1.083,.89,.944,.859],[2.166,1.04,.938,.932,.83],[2.246,1.018,.922,.906,.811]],[[-2.457,.958,.735,.756,.667],[-2.363,.981,.78,.808,.705],[-2.08,1.005,.823,.835,.759],[-1.69,1.025,.859,.897,.816],[-1.419,1.029,.865,.913,.838],[-1.065,1.003,.852,.872,.812],[-.709,.977,.837,.852,.784],[-.12,.96,.83,.84,.778],[.54,.984,.851,.881,.789],[.936,1.06,.896,.958,.848],[1.336,1.097,.935,1.012,.903],[1.663,1.079,.958,1.007,.901],[1.961,1.047,.939,.973,.886],[2.225,1.006,.95,.955,.877],[2.361,.973,1.005,1.012,.896],[2.404,.96,.968,.974,.882]]],Tv=(s,t=0)=>ul(xu[t],s),gn=(s,t,e)=>es(-((s-t)*(s-t))/(e*e)),qo=class{constructor(t){this.t=t,this.a=xu[t][0][0],this.b=xu[t].at(-1)[0],this.fascia=t===1?.214:t===0?.194:.155,this.tail=t===1?.224:.157,this.rows=re(86,e=>nt(this.a,this.b,e));for(let e of Ln)this.rows=this.rows.filter(i=>q(e-i)>.459),this.rows.push(e-.452,e-.44,e-.425,...re(32,i=>e-.415*ft(i*Rt)),e+.425,e+.44,e+.452);for(let[e]of xu[t])this.rows.every(i=>q(i-e)>.006)&&this.rows.push(e);this.rows.sort((e,i)=>e-i)}d(t){return Tv(t,this.t)}warp(t,e,i){let n=q(e),r=.23*n*n+.77*n**5;return t+(this.fascia*r+.064*rt(.46,.155,i))*rt(this.a+.478,this.a,t)-(this.tail*r+.055*rt(.615,.202,i))*rt(this.b-.44,this.b,t)}deck(t,e,i=this.d(e)){let[,n,r,o,a]=i,l=q(t),c=rt(.1,.82,l),h=rt(.835,1,l),f=nt(nt(r,o,c),a,h),d=rt(-.47,-1.06,e)*rt(this.a,this.a+.26,e),u=rt(.24,1.12,e)*rt(this.b,this.b-.38,e);if(this.t===0){let p=.581+.054*(e+1.5);f+=d*(.016*gn(l,p,.056)-.029*gn(l,p-.102,.117)-.02*gn(l,.678,.069)),f-=.024*u*gn(l,.52,.11)}else if(this.t===1){let p=.46+.196*(e+1.62);f+=d*(-.066*gn(l,p,.18)+.014*gn(l,p+.161,.044)),f-=.035*u*gn(l,.58,.185)}else f+=d*(.06*(1-rt(.26,.39,l))+.012*gn(l,.465,.059)-.024*gn(l,.558,.14)),f-=.02*u*gn(l,.48,.12);return[n*t,f,this.warp(e,t,f)]}over(t,e,i=0){let n=this.d(e),r=this.deck(t/n[1],e,n);return r[1]+=i,r}arch(t){let e=pt(q(t-Ln[0]),q(t-Ln[1]));return e>.415?nt(.37,Yi,rt(.415,.452,e)):.37+ts(st(0,.415**2-e*e))}side(t,e,i,n=0,r=this.d(e)){let[,o,,,a]=r,l=lt((a-i)/(a-Yi)),c=pt(q(e-Ln[0]),q(e-Ln[1])),h=ts(c*c+st(0,i-.37)**2)-.415,f=1-rt(.001,.139,h),d=rt(-1.17,-.738,e)*rt(1.169,.62,e),u=this.t===1?.061+.095*rt(.002,.406,e):this.t===0?.076:.048,p=[.63,.5,.59][this.t]+.113*e,x=o-.032*l-.048*l*l+.009*gn(l,.137,.09)*rt(0,.06,l)-d*(u*gn(l,p,.26)+.027*rt(.22,.86,l))+.009*gn(l,.93,.055);return x=nt(x,o+.018*(1-rt(.005,.041,h))-.022*l,f),[t*(x+n),i,this.warp(e,1,i)]}end(t,e,i,n=0){let r=t<0?this.a:this.b,o=this.d(r);return[nt(o[1],q(this.side(1,r,i,0,o)[0]),rt(.63,1,q(e)))*e,i,this.warp(r,e,i)+t*n]}};function Av(s,t){let{a:e,b:i,t:n,rows:r}=t;s.patch("paint",r.map(o=>{let a=t.d(o);return re(48,l=>t.deck(Z((l-.5)*Rt),o,a))}),!0);for(let o of Ve){s.patch("paint",r.map(a=>{let l=t.d(a),c=t.arch(a);return[0,.047,.089,.139,.196,.25,.298,.348,.4,.45,.5,.55,.6,.65,.7,.75,.8,.85,.884,.926,.971,1].map(h=>t.side(o,a,nt(c,l[4],h),0,l))}),o<0),s.patch("black",r.map(a=>{let l=t.arch(a),c=t.side(o,a,l);return[c,[c[0]-o*.036,l-.012,c[2]],[o*.581,l-.007,c[2]],[o*.581,Yi,c[2]]]}));for(let a of Ln){let l=r.filter(h=>q(h-a)<.454);s.patch(n===1?"carbon":"paint",l.map(h=>{let f=t.arch(h),d=(h-a)/.415,u=st(0,f-.37)/.415;return[[0,-.002],[.005,.004],[.017,.003],[.024,-.001]].map(([p,x])=>t.side(o,h+p*d,f+p*u,x))}));let c=l.map(h=>t.side(o,h,t.arch(h)-.006,-.004));s.line("black",c,.009,5)}YM(s,t,o),ZM(s,t,o),XM(s,t,o)}s.cuboid("black",[0,.156,0],[.608,.036,2.13]);for(let o of[e,i]){let a=o<0?1:-1;s.grid("carbon",22,3,(l,c)=>{let h=o+a*c*.366;return[t.side(1,h,Yi)[0]*(2*l-1),Yi-.004,t.warp(h,2*l-1,Yi)]})}}function XM(s,t,e){let{t:i}=t,n=(r,o)=>{let a=nt(-.974,.919,r),l=rt(i===1?.433:.646,1,r),c=rt(.246,0,r),h=i===1?.111:i===0?.057:.023,f=.971+r*.017+c*.025+l*.091,d=[[.735,.158],[f-.076,.149],[f,.139],[f+.029,.118],[f+.027,.101],[f-.022,.093],[.687,.099]],u=[[.724,.171+l*h],[f-.12,.181+l*h],[f-.028,.155+l*h*.76],[f-.01,.139],[.79,.135]];return(o?u:d).map(([p,x])=>[e*p,x,a])};for(let r of[0,1]){let o=r===0?"carbon":i===1?"satin":"paint",a=re(23,l=>n(l,r));s.patch(o,a);for(let l of[a[0],a.at(-1)])s.flat(o,l)}if(i===1){let r=[[-.068,.144],[.293,.198],[.691,.289],[.866,.354],[.901,.214],[.878,.155],[.642,.126]];s.plate("carbon",r.map(([o,a])=>[e*(1.014+.034*o),a,o]),[-e*.052,0,0],0),s.line("satin",r.slice(0,4).map(([o,a])=>[e*(1.014+.034*o),a,o]),.006,5,4)}}function YM(s,t,e){let{t:i}=t,n=[-.907,-.926,-.786][i],r=[.687,.51,.77][i],o=[[n+.045,t.d(n)[4]],[n,.646],[n+.043,.39],[n+.126,.246],[-.381,.226],[.13,.233],[r-.112,.284],[r-.052,.433],[r,.682],[r-.015,t.d(r)[4]]];s.line("black",re(53,f=>{let[d,u]=fi(o,f);return t.side(e,d,u,.001)}),.00355,4);for(let f of[n+.045,r-.015])s.line("black",re(7,d=>t.deck(e*(1-d*.189),f+.008*d)),.00345,4);let a=r-.23,l=t.d(a)[4]-.057,c=(f,d,u)=>t.side(e,f,d,u);for(let[f,d,u,p]of[["black",.184,.037,.003],["satin",.149,.022,.008],["silver",.122,.004,.011]]){let x=Ls(a,l+(f==="silver"?.008:0),d,u,u*.489,(g,m)=>c(g,m,p),4);s.face(f,x)}let h=(f,d)=>{s.grid("black",12,12,(u,p)=>{let[x,g]=en(fi(f[0],u),fi(f[1],u),p);return t.side(e,x,g,d+.006)})};if(i===2){let f=[[[-.901,.714],[-.632,.678],[-.415,.635]],[[-.848,.517],[-.602,.539],[-.398,.62]]];h(f,.004);for(let d=0;d<3;d++)s.grid("silver",2,7,(u,p)=>{let[x,g]=en(fi(f[0],.08+d*.238+.04*u),fi(f[1],.158+d*.238+.04*u),p);return t.side(e,x,g,.014+Z(Rt*u)*.013)})}else{let f=i===1?[[[.239,.548],[.515,.67],[.832,.79],[.992,.829]],[[.258,.495],[.485,.326],[.724,.248],[.868,.334]]]:[[[.52,.355],[.66,.537],[.823,.604],[.927,.617]],[[.613,.291],[.744,.239],[.839,.237],[.896,.252]]];if(h(f,.005),s.grid("carbon",10,5,(d,u)=>{let p=Math.round(u*5),x=fi(f[0],d),[g,m]=en(x,fi(f[1],d),[.062,.025,0,-.027,-.071,-.116][p]);return t.side(e,g,m,[.004,.025,.039,.037,.015,-.012][p]*Z(Rt*d)+.005)}),s.grid("paint",10,10,(d,u)=>{let[p,x]=en(fi(f[0],.77+.23*u),fi(f[1],.71+.29*u),d),g=t.side(e,p,x,.016),m=t.side(e,p-.014,x);return[nt(q(m[0])+.02+.051*Z(Rt*d),q(g[0])-.026*u*u,u)*e,x,m[2]+.017*u]}),i===0){for(let u=0;u<3;u++)s.grid("carbon",7,2,(p,x)=>{let[g,m]=en(fi(f[0],.361+.436*p),fi(f[1],.333+.436*p),.35+.198*u+.047*x);return t.side(e,g,m,.027+Z(Rt*x)*.004)});let d=[[[-.992,.684],[-.823,.674],[-.666,.694]],[[-.944,.476],[-.806,.499],[-.663,.683]]];h(d,.005);for(let u=0;u<3;u++)s.grid("satin",9,2,(p,x)=>{let[g,m]=en(fi(d[0],.046+.818*p),fi(d[1],.041+.818*p),.164+.274*u+.048*x);return t.side(e,g,m,.025-.009*x)})}}}function ZM(s,t,e){let i=t.t,n=[-.648,-.768,-.482][i],r=[.918,.856,.955][i],o=[[e*.826,r-.112,n+.098],[e*.896,r-.069,n+.043],[e*.984,r-.035,n+.018],[e*1.025,r,n]];s.line("satin",o,c=>nt(.038,.021,Z(Rt*c)),7,3);let a=(c,h,f)=>[e*(1.026+.132*h*ft(c)),r+.065*h*Z(c)+.016*h*ft(c),n+f+.064*h*ft(c)],l=(c,h)=>re(18,f=>a(f*2*Rt,c,h));s.patch(i===0?"carbon":"paint",[[.015,-.107],[.465,-.099],[.843,-.06],[1,-.014],[.988,.023],[.924,.041]].map(([c,h])=>l(c,h))),s.patch("black",[l(.924,.04),l(.866,.046),l(.793,.036),l(.004,.035)]),s.patch("mirror",[l(.821,.041),l(.52,.044),l(.004,.047)]),s.grid("silver",9,1,(c,h)=>a(nt(-1.14,-.06,c),1.006,.009*h-.016))}$t();var jM=[[[-1.018,.788,.8,.824,.224],[-.865,.887,.76,.84,.192],[-.377,1.191,.682,.855,.129],[-.149,1.282,.649,.858,.085],[.078,1.319,.635,.858,.018],[.345,1.321,.632,.857,-.013],[.637,1.276,.657,.85,-.059],[.936,1.185,.696,.85,-.101],[1.316,1.043,.753,.847,-.148],[1.756,.891,.792,.835,-.174]],[[-1.273,.674,.784,.821,.255],[-1.116,.781,.759,.834,.231],[-.712,1.023,.702,.846,.176],[-.408,1.162,.65,.851,.104],[-.13,1.219,.62,.853,.033],[.165,1.228,.626,.862,-.008],[.437,1.209,.65,.86,-.064],[.676,1.133,.672,.854,-.084],[1.137,1.038,.725,.873,-.073],[1.396,.969,.751,.884,-.061],[1.683,.829,.811,.886,-.127]],[[-.81,.817,.799,.834,.168],[-.639,.947,.78,.849,.149],[-.271,1.225,.721,.857,.105],[-.064,1.311,.691,.864,.074],[.198,1.36,.68,.867,.024],[.53,1.353,.686,.862,-.023],[.773,1.312,.703,.86,-.081],[1.12,1.202,.726,.854,-.119],[1.43,1.063,.757,.848,-.149],[1.82,.894,.796,.849,-.2]]];function Kd(s){let t=s.t,e=jM[t],i=e[0][0],n=e.at(-1)[0],r=[-.207,-.413,-.073][t],o=[.675,.497,.837][t],a=(c,h,f=0)=>{let[,d,u,,p]=ul(e,c),x=q(h),g=u*h,m=x*x,v=st(0,d-s.over(g,c+p*m)[1]);return[g,d-v*(.096*m+.033*m*m*m)-.017*m+f,c+p*m]};return{start:i,end:n,nose:r,back:o,top:a,side:(c,h,f,d=0)=>{let[,,u,p,x]=ul(e,c),g=a(c,f),m=s.over(p*f,c+x,-.016),v=en(g,m,h);return v[0]+=f*(.024*Z(h*Rt)+d),v}}}function Ev(s,t){let{start:e,end:i,nose:n,back:r,top:o,side:a}=Kd(t),l=t.t,c=l===1?.934:.948,h=l===1?.745:l===2?.853:.899,f=(u,p,x,g,m,v=16,b=15,_=0)=>{s.grid(u,v,b,(T,y)=>o(nt(p,x,y),nt(g,m,T),_),!0)};f("glass",e,n,-c,c,26),f(l===1?"bayglass":"glass",r,i,-h,h,26);let d=l===1?.863:.812;f(l===2?"paint":"carbon",n,r,-d,d,24,14);for(let u of Ve){f("paint",n,r,u*d,u,4,14);for(let[y,M,A]of[[e,n,c],[r,i,h]])f(l===1?"satin":"paint",y,M,u*A,u,5,16),s.line("black",re(16,S=>o(nt(y,M,S),u*A)),.009,5);s.line("black",re(22,y=>o(nt(n,r,y),u*d)),.0037,4),s.line("paint",re(32,y=>o(nt(e,i,y),u,-.009)),.014,6);let p=e+.177,x=[.439,.241,.59][l],g=[1.08,.814,1.244][l],m=y=>.066+.038*rt(n,p,y)+.12*rt(x,g,y),v=y=>.939-.72*rt(x+.038,g+.152,y)-.077*rt(n,p,y),b=(y,M,A=0)=>a(y,nt(m(y),v(y),M),u,A);s.grid("paint",6,6,(y,M)=>a(nt(e,p,y),M,u)),s.grid("paint",15,9,(y,M)=>a(nt(g,i,y),M,u)),s.grid("paint",34,2,(y,M)=>{let A=nt(p,g,y);return a(A,M*m(A),u)}),s.grid("satin",34,2,(y,M)=>{let A=nt(p,g,y);return a(A,nt(v(A),1,M),u)});for(let[y,M,A,S]of[["glass",p,x,20],["black",x,x+.048,2],["glass",x+.048,g,9]])s.grid(y,S,8,(w,E)=>b(nt(M,A,w),E));for(let y of[p,x,x+.048,g])s.line("black",re(8,M=>b(y,M)),.009,5);for(let y of[0,1])s.line(l===2&&y?"silver":"black",re(30,M=>b(nt(p,g,M),y)),y?.007:.011,5);if(l===1){let y=(M,A)=>{let S=nt(.471,1.702,M),w=o(S,u*.931),E=t.over(u*(.76+.061*M),S),C=en(w,E,A);return C[0]-=u*.053*Z(M*Rt)*Z(A*Rt),C[1]+=(.051+.056*Z(A*Rt))*Z(M*Rt),C};s.grid("paint",15,6,y),s.line("satin",re(16,M=>y(M,0)),.012),s.grid("satin",16,3,(M,A)=>en(y(M,0),o(nt(.471,1.702,M),u*.763),A))}let _=u*.359,T=re(8,y=>o(e+.127+.037*y,_-.382+.744*y,.011));s.line("black",T,.008,5),s.line("black",[o(e+.074,_-.255),T[5]],.009,5)}for(let[u,p]of[[n,c],[r,h]])s.line("black",re(20,x=>o(u,(2*x-1)*p)),.011,5);if(f("black",n-.048,n,-c,c,26,2,-.004),f("black",e,e+.101,-c,c,26,2,-.005),f("black",r,r+.025,-h,h,26,1,-.002),f("black",i-.14,i,-h,h,26,2,-.003),l===1)$M(s,t,o);else{for(let u=0;u<9;u++){let p=r+.071+u*.083;s.line("wire",re(12,x=>o(p,h*(2*x-1),-.0055)),.00192,4)}f("black",r+.047,r+.114,-.296,.296,10,1,-.007),f("stop",r+.065,r+.09,-.267,.267,10,1,.003)}if(l===0){let u=o(.462,0);s.grid("satin",9,10,(p,x)=>{let g=p*Ut,m=1-.86*x;return[ft(g)*.032*m,u[1]-.017+.088*x,u[2]+.081*Z(g)*m+.056*x]})}KM(s,t,o)}function $M(s,t,e){s.grid("black",14,9,(i,n)=>t.over((i*2-1)*.565,.601+n*.994,.009));for(let i of Ve){let n=(r,o,a=0)=>[i*r,.954-.113*(o-.752)+a,o];s.cuboid("black",n(.273,1.056,-.063),[.169,.047,.345],.021,[.117,0,0]),s.cuboid("red",n(.241,1.048,-.023),[.096,.043,.316],.021,[.113,0,0]);for(let r=0;r<6;r++){let o=.8+r*.094;s.line("alloy",[n(.013,o,-.021),n(.111,o,.031),n(.154,o,.016),n(.2,o,-.024)],.027,7,3),s.rod("silver",n(.289,o,.019),n(.289,o,.024),.008,.008,6),s.line("satin",[n(.336,o,-.028),n(.401,o,-.009),n(.43,o,-.054)],.019,6,3)}for(let r=0;r<3;r++)s.line("silver",[n(.199+r*.019,.791,.021),n(.199+r*.019,1.316,.021)],.0035);s.rod("alloy",[.426*i,1.061,.731],[-.415*i,.932,1.36],.013,.013,8),s.rod("satin",[.42*i,.897,1.36],[.42*i,.944,1.36],.035,.035,9);for(let r=0;r<3;r++)s.grid("carbon",8,4,(o,a)=>e(.716+.13*r+a*.067,i*(.737-.163*o),.009+.023*a))}s.cuboid("black",[0,.937,1.071],[.041,.029,.302],.018,[.123,0,0]),s.rod("silver",[0,.996,1.049],[0,1.011,1.049],.037,.031,12)}function KM(s,t,e){let i=t.t,n=[0,-.137,.137][i],r=[.802,.748,.839][i],o=r-.802;s.grid("black",18,23,(a,l)=>{let c=nt([-.94,-1.16,-.726][i],[1.554,.652,1.63][i],l);return t.over((2*a-1)*.813,c,.008)},!0),s.cuboid("black",[0,.847+o,-.52+n],[.737,.043,.183],.041),s.cuboid("satin",[-.35,.893+o,-.438+n],[.176,.047,.107],.041),s.rod("black",[-.354,.807+o,-.554+n],[-.354,.817+o,-.226+n],.047),s.line("black",re(28,a=>[-.354+.169*Z(Ut*a),.816+o+.162*ft(Ut*a),-.241+n-.044*ft(Ut*a)]),.019,6),s.cuboid("black",[0,e(-.197+n,0)[1]-.086,-.22+n],[.132,.036,.026],.013);for(let a of Ve){let l=a*.349,c=.332+n;s.cuboid("black",[l,.903+o,c],[.219,.105,.063],.057,[-.148,0,0]),s.cuboid("black",[l,1.115+o,c+.024],[.135,.067,.051],.041,[-.124,0,0]);for(let h of Ve)s.line("black",[[l+h*.196,.862+o,c-.062],[l+h*.207,.969+o,c-.056],[l+h*.124,1.051+o,c+.021],[l+h*.101,1.139+o,c+.015]],.036,6,3),s.line("red",[[l+h*.093,.821+o,c-.086],[l+h*.086,.986+o,c-.073],[l+h*.082,1.027+o,c],[l+h*.075,1.002+o,c+.181],[l+h*.066,.869+o,c+.383]],.017,5,2);s.cuboid("black",[l,1.026+o,c+.026],[.019,.071,.038],.013),i!==1?(s.rod("alloy",[.611*a,.838+o,c+.292],[-.578*a,1.16+o,c+.251],.021,.021,8),s.line("satin",[[.752*a,.843+o,c+.257],[.617*a,1.149+o,c+.224],[.517*a,1.191+o,c+.235],[0,1.211+o,c+.238]],.023,7,3)):s.cuboid("black",[.282*a,.92,c+.4],[.301,.203,.042],.018)}}$t();$t();function fl(s,t,e,i,n=.003,r=3,o=!1){s.line(t,re((i.length-1)*r,a=>e(...fi(i,a))),n,5,1,o)}function qr(s,t,e,i,n,r=12,o=2){s.grid(t,r,o,(a,l)=>e(...en(fi(i,a),fi(n,a),l)))}function Jd(s,t,e,i,n){let r=t.t,o=e<0?t.a:t.b,a=v=>t.deck(v*i,o)[1],l=e>0,c=v=>l?[.596+.063*rt(.44,.94,v),.643+.041*rt(.28,.932,v),.634+.046*rt(.58,.99,v)][r]:[.448+.029*rt(.49,1,v),.335+.111*rt(.374,.98,v),.477+.02*rt(.42,1,v)][r],h=v=>a(v)-(l?[.057,.075,.059]:[.059,.042,.072])[r],f=(v,b)=>b*rt(1,.923,v),d=(v,b,_=0)=>t.end(e,v*i,nt(h(v),c(v),b),f(v,_-.039)),u=(v,b,_)=>t.end(e,v*i,b,f(v,_)),p=re(24,v=>v);s.patch("paint",p.map(v=>[t.deck(v*i,o),u(v,nt(a(v),h(v),.408),.012),u(v,nt(a(v),h(v),.809),.012),u(v,h(v),.003),d(v,0)])),s.patch("paint",p.map(v=>[d(v,1),u(v,c(v)-.008,.006),u(v,c(v)-.029,.019),u(v,c(v)-.052,.007),u(v,c(v)-.058,-.076)]));for(let[v,b,_]of n){let T=_==="paint",y=st(3,Math.ceil((b-v)*27));if(s.grid(_,y,4,(M,A)=>d(nt(v,b,M),A,T?.046+.005*Z(A*Rt):0)),T)for(let M of[v,b])s.grid(_,1,4,(A,S)=>d(M,S,.046*A))}s.grid("grille",28,6,(v,b)=>{let _=u(v,nt(Yi,c(v)-.043,b),-.088);return[..._,_[0]*6,_[1]*6]});let x=(v,b,_)=>u(v,nt(c(v)-.05,Yi,b),_);s.patch("carbon",p.map(v=>[x(v,.921,-.092),x(v,.966,.007),x(v,1,.021),u(v,.127,.013),u(v,.138,-.084)]));let g=p.map(v=>{let b=(_,T)=>{let y=t.end(e,i*v,_,T+.012*rt(.47,.84,v));return y[0]+=i*(.019+.049*rt(.68,1,v))*v,y};return[b(.152,-.118),b(.146,.06),b(.137,.075),b(.114,.072),b(.109,-.051),b(.125,-.187)]});for(let v=1;v<=9;v++){let b=v/9,_=t.side(i,o-e*.414*b,Yi),T=_[0]*i+(1-b)*.068;g.push([[T-.139,.178],[T,.154],[T+.01,.141],[T+.006,.109],[T-.09,.104],[T-.151,.14]].map(([y,M])=>[y*i,M,_[2]]))}s.patch("carbon",g),s.flat("carbon",g.at(-1));let m=l?r===1?.923:.895:.906;return s.patch("paint",re(7,v=>{let b=nt(m,1,v);return[x(b,0,-.035),x(b,.034,.012),x(b,.151,.016),x(b,.425,.018),x(b,.736,.011),x(b,.932,.01),x(b,1,0)]})),s.grid("black",1,7,(v,b)=>x(m,b,nt(-.09,.009,v))),{F:d,G:x,edge:u,upper:a,lower:c,y0:h}}function Cv(s,t,e,i,n,r){let a=[[.985,.005],[1,.014],[.847,.02],[.733,.016],[.663,.024],[.06,.035]].map(([l,c])=>Ls(e,i,n*l,r*l,r*.112*l,(h,f)=>t(h,f,c),3));for(let[l,c]of["alloy","silver","satin","ice","head"].entries())s.join(c,[a[l],a[l+1]]);s.face("head",a.at(-1))}function JM(s,t,e,i){let n=t.t;if(n===0){let r=[[.504,.204],[.632,.191],[.801,.212],[.916,.251],[.965,.201]];qr(s,"ice",(o,a)=>i(o,a,.021),r,r.map(([o,a])=>[o,a+.293])),qr(s,"head",(o,a)=>i(o,a,.027),r,r.map(([o,a])=>[o,a+.126]));for(let o=0;o<4;o++)Cv(s,i,.58+.09*o,.659,.069,.316);s.line("amber",[i(.948,.463,.023),i(.977,.361,.023)],.0065),s.line("silver",re(14,o=>i(.531+.389*o,.883-.09*o,.011)),.0037,4)}else if(n===1){let r=[[.55,.774],[.695,.609],[.853,.336],[.971,.134]];qr(s,"head",(o,a)=>i(o,a,.03),r,r.map(([o,a])=>[o,a+.126])),qr(s,"head",(o,a)=>i(o,a,.028),[[.73,.55],[.878,.727],[.922,.822]],[[.73,.657],[.865,.83],[.91,.923]],9);for(let o=0;o<3;o++)Cv(s,i,.65+.064*o,.302-.034*o,.043,.185);s.line("amber",[i(.927,.546,.02),i(.956,.361,.02)],.006)}else{for(let r=0;r<2;r++){let o=.587+r*.209,a=.485,l=(h,f)=>re(24,d=>i(o+.096*h*ft(d*Ut),a+.418*h*Z(d*Ut),f)),c=[[1,.004],[.991,.02],[.904,.034],[.787,.034],[.713,.02],[.476,.02],[.356,.026],[.049,.033]].map(h=>l(...h));for(let[h,f]of["satin","silver","head","ice","black","alloy","head"].entries())s.patch(f,[c[h],c[h+1]])}s.line("amber",[i(.932,.257,.012),i(.932,.843,.014)],.007)}}function QM(s,t,e,i){let n=t.t,r=(o,a,l,c,h,f=.021,d=-.084)=>{s.patch(o,re(9,u=>{let p=nt(a,l,u),x=nt(c,h,u)*(1+.39*ja(q(u*2-1),7));return[[-1,d],[-1,f-.017],[-.812,f],[.808,f],[1,f-.021],[1,d]].map(([g,m])=>i(p+g*x,u,m))}))};if(n===0){r("paint",.541,.678,.052,.048),r("carbon",.46,.61,.014,.018,-.006),r("paint",.917,.918,.037,.034);for(let o=0;o<6;o++)r("satin",.034+o*.073,.048+.094*o,.009,.009,-.036);for(let o=0;o<3;o++){let a=(l,c)=>i(nt(.614+.114*c,.936,l),c,.015*Z(Rt*l)-.015);s.grid("satin",8,2,(l,c)=>a(l,.207+.247*o+.074*c)),s.grid("alloy",8,1,(l,c)=>a(l,.207+.247*o+.013*c))}}else if(n===1)r("paint",.081,.317,.073,.067,.031),r("paint",.892,.858,.061,.06),r("carbon",.671,.409,.044,.053,-.002),r("carbon",.748,.609,.016,.017,.017),s.grid("paint",13,4,(o,a)=>i(.133*o,a*.47,.026-.031*a)),s.grid("ice",8,1,(o,a)=>i(.86-.068*o,.152+.551*o+.024*a,.021));else{r("paint",.709,.616,.123,.075,.023),r("paint",.902,.892,.058,.087);for(let o=0;o<3;o++)s.grid("alloy",11,2,(a,l)=>i(.586*a,.232+.265*o+.039*l,-.018+Z(Rt*l)*.008));s.grid("head",8,1,(o,a)=>i(.746+o*.119,.644+.064*a,.008))}}function t4(s,t,e){let i=t.t;for(let n=0;n<(i===2?1:2);n++){let r=t.a,o=.187+.106*n,a=[[.727,.037,.021],[.896,.008,.072],[.986,.027,.173],[1.027,.077,.323],[1.012,.112,.498]],l=re(15,c=>{let[h,f,d]=fi(a,c),u=Z(Rt*c);return[[-.163,.006],[-.014,.007],[.011,.001],[.008,-.007],[-.131,-.007]].map(([p,x])=>[e*(h+p-.02*n),o+f+x,r+d+.033*n])});s.patch("carbon",l),s.flat("carbon",l[0]),s.flat("carbon",l.at(-1))}}function Rv(s,t){let e=t.t;for(let i of Ve){let n=e===2?[[0,.466,"grille"],[.466,.972,"black"],[.972,1,"paint"]]:[[0,e===0?.476:.509,"paint"],[e===0?.476:.509,.986,"black"],[.986,1,"paint"]],{F:r,G:o}=Jd(s,t,-1,i,n);if(JM(s,t,i,r),QM(s,t,i,o),t4(s,t,i),e===2){for(let a=0;a<3;a++)s.grid("alloy",12,1,(l,c)=>r(.491*l,.177+.29*a+.057*c,.01));s.line("silver",re(14,a=>r(.486*a,.912,.021)),.004)}}Qd(s,t)}function Qd(s,t){let e=t.t;for(let i of Ve){let n=(c,h,f=.004)=>t.over(i*c,h,f);fl(s,"black",(c,h)=>n(c,h,.001),e===0?[[.468,-2.379],[.594,-2.108],[.621,-1.654],[.632,-1.132],[.754,-.824]]:e===1?[[.458,-2.402],[.513,-2.114],[.658,-1.693],[.719,-1.371],[.8,-1.049]]:[[.571,-2.426],[.653,-2.218],[.643,-1.571],[.672,-1.053],[.788,-.631]],.0029,7);let o=e===0?[[.264,-1.991],[.344,-1.824],[.433,-1.637],[.499,-1.411]]:e===1?[[.181,-1.966],[.222,-1.818],[.308,-1.624],[.406,-1.435]]:[[.312,-1.451],[.313,-1.341],[.328,-1.142],[.338,-1.031]],a=e===0?[[.244,-1.946],[.267,-1.757],[.296,-1.556],[.315,-1.327]]:e===1?[[.17,-1.934],[.167,-1.744],[.186,-1.568],[.21,-1.381]]:[[.471,-1.51],[.48,-1.331],[.491,-1.202],[.502,-1.049]];qr(s,"black",n,o,a,18,8),fl(s,"satin",n,o,.005,4),fl(s,"satin",n,a,.005,4);let l=e===0?6:e===1?3:5;for(let c=0;c<l;c++)s.grid("carbon",7,3,(h,f)=>{let d=(c+1+.587*f)/(l+1.16),[u,p]=en(fi(o,d),fi(a,d),h);return n(u,p,.007+.019*f*Z(Rt*h))});if(e!==2)for(let c=0;c<(e===0?3:2);c++){let h=-1.375+.083*c;s.grid("black",12,3,(f,d)=>n(.723+.204*f,h+.08*f+.053*d*Z(f*Rt),.006)),s.grid("carbon",12,3,(f,d)=>n(.731+.201*f,h+.08*f+.032*d*Z(f*Rt),.008+.021*d*Z(Rt*f)))}}yu(s,t.t,(i,n,r)=>t.over(i,t.a+.144+n,.007+r),.05)}function yu(s,t,e,i){let n=[[[-1,.71],[0,.89],[1,.71],[.81,.14],[0,-1],[-.81,.14]],[[-1,.568],[0,1],[1,.568],[0,-1]],[[-.86,.76],[.86,.76],[.86,-.325],[0,-1],[-.86,-.325]]][t],r=(o,a)=>n.map(([l,c])=>e(i*l*o,i*c*o,a));s.join("silver",[r(1,0),r(.842,.0021)]),s.face("black",r(.842,.0017));for(let o of Ve){let a=[[[0,-.67],[0,.294],[.756,.491],[.537,.161],[.251,.107]],[[0,-.706],[.17,.134],[.516,.291],[0,.65]],[[0,-.558],[0,.522],[.546,.522],[.546,-.243],[.319,.304],[.211,.236]]][t];s.face(t===1?"amber":"silver",a.map(([l,c])=>e(o*i*l,i*c,.0033)))}}function Iv(s,t){return[[t*.726,.789,2.318],[t*.757,.747,2.177],[t*.694,.785,2.376]][s]}function nr(s,t){return[[t*.664,.283,2.339],[t*.11,.497,2.278],[t*.683,.282,2.408]][s]}function e4(s,t,e){let i=(n,r,o,a=.024,l=16)=>qr(s,n,(c,h)=>e(c,h,a),r,o,l);if(t===0){let n=[[0,.165],[.28,.157],[.573,.156],[.812,.146],[.959,.119]],r=[[.359,.746],[.579,.752],[.818,.661],[.919,.414],[.969,.17]];i("red",n,n.map(([o,a])=>[o,a+.233]),.015,24),i("tail",n,n.map(([o,a])=>[o,a+.091]),.031,24),i("red",r.map(([o,a])=>[o-.013,a-.133]),r.map(([o,a])=>[o+.02,a+.104]),.015),i("tail",r,r.map(([o,a])=>[o+.013,a+.075]),.026);for(let o=0;o<8;o++){let a=.459+o*.053,c=.634-rt(.639,.86,a)*.103;i("ruby",[[a-.047,.321],[a-.013,c]],[[a-.018,.321],[a+.027,c]],.024,2),i("tail",[[a-.047,.331],[a-.014,c]],[[a-.04,.331],[a-.004,c]],.029,2)}s.grid("silver",11,1,(o,a)=>e(.366+.287*o,.917-.054*o+.034*a,.018))}else if(t===1){let n=[[.154,.346],[.281,.267],[.479,.246],[.714,.277],[.977,.181]];i("red",n,n.map(([r,o])=>[r,o+.237]),.016,21),i("tail",n,n.map(([r,o])=>[r,o+.092]),.031,21);for(let r=0;r<3;r++){let o=.376+r*.18,a=[[o,.343],[o+.098,.666],[o+.142,.79]],l=[[o+.061,.338],[o+.093,.464],[o+.178,.768]];i("ruby",a,l,.022,9),i("tail",a,a.map(([c,h])=>[c+.021,h]),.033,9)}i("tail",[[.519,.799],[.766,.731],[.885,.412],[.969,.229]],[[.534,.879],[.794,.805],[.912,.47],[.979,.25]],.028),s.grid("silver",8,1,(r,o)=>e(.192+.141*r,.508+.053*o-.085*r,.026))}else for(let n=0;n<2;n++){let r=.527+n*.263,o=.464,a=n?.118:.115,l=n?.456:.433,c=(f,d)=>re(36,u=>e(r+a*f*ft(Ut*u),o+l*f*Z(Ut*u),d)),h=[[1,0],[.996,.019],[.946,.033],[.875,.038],[.746,.043],[.676,.033],[.601,.02],[.508,.018],[.462,.017],[.274,.017],[.221,.022],[.03,.022]].map(f=>c(...f));for(let[f,d]of["satin","silver","red","tail","ruby","red","black","ruby","satin","silver","ruby"].entries())s.patch(d,[h[f],h[f+1]]);s.face("ruby",h.at(-1));for(let f=0;f<15;f++)s.grid("tail",2,1,(d,u)=>{let p=(f+.65*d)*Ut/15;return e(r+a*(.435-.102*u)*ft(p),o+l*(.435-.102*u)*Z(p),.027)})}}function i4(s,t,e,{G:i,lower:n,edge:r}){let o=t.t,a=(p,x,g,m,v,b=.013)=>{s.patch(p,re(8,_=>{let T=nt(x,g,_),y=nt(m,v,_)*(1+.26*ja(q(_*2-1),5));return[[-1,-.091],[-1,b-.019],[-.889,b],[.834,b],[1,b-.015],[1,-.089]].map(([M,A])=>i(T+y*M,_,A))}))},l=p=>n(p)-.038,c=p=>[.401+.018*rt(.231,.5,p)+.017*rt(.663,.933,p),.508-.137*rt(.078,.41,p)+.089*rt(.543,.951,p),.423+.033*rt(.206,.791,p)][o],h=p=>[.498+.053*rt(.212,.361,p)-.094*rt(.78,.972,p),.486-.082*rt(.138,.514,p)+.059*rt(.489,.955,p),.597-.034*rt(.41,.825,p)][o];if(o!==1)if(s.patch("paint",re(25,p=>{let x=c(p),g=h(p);return[[g,-.084],[g,.007],[g-.014,.027],[nt(g,x,.724),.034],[x,.014],[x-.014,-.067]].map(([m,v])=>r(p,m,v))})),a("paint",.915,.895,.028,.043),o===2)a("paint",.805,.817,.046,.034),s.grid("satin",10,2,(p,x)=>i(.519+.236*p,.13+.038*x,.003));else{a("carbon",.845,.805,.016,.012,-.018);for(let p=0;p<3;p++)s.grid("satin",8,2,(x,g)=>i(.444+.396*x,.045+.091*p+.031*g,-.044+.012*g))}else{a("paint",.908,.76,.076,.065),a("carbon",.374,.517,.034,.052,-.018);for(let p=0;p<4;p++)s.grid("satin",7,2,(x,g)=>i(.571+.29*x,.143+.137*p+.052*g,-.037+.018*g));s.patch("paint",re(24,p=>{let x=.229+.714*p,g=c(x),m=Z(Rt*p);return[[g+.066*m,-.091],[g+.066*m,-.009],[g+.061*m,.026],[g+.025*m,.009],[g,-.064]].map(([v,b])=>r(x,v,b))}))}let f=(p,x)=>r(p*.91,nt(.132,c(p*.91)+.005,x),-.041+.077*Z(Rt*x));if(s.grid("carbon",21,9,f),o!==1){let[,p,x]=nr(o,e),g=o===0?.664:.683,m=(b,_,T,y)=>Ls(g,p,b,_,T,(M,A)=>[e*M,A,x+y-(M-g)*.272],6),v=[m(.461,.297,.086,-.081),m(.447,.257,.112,-.008),m(.425,.239,.11,.007),m(.411,.225,.101,.009),m(.403,.22,.097,-.025)];for(let[b,_]of["carbon","carbon","satin","black"].entries())s.join(_,[v[b],v[b+1]]);s.face("black",v.at(-1))}s.grid("ruby",9,2,(p,x)=>r(.782+.124*p,o===1?.23+.04*p+.019*x:.424+.019*p+.015*x,.042)),s.grid("red",9,1,(p,x)=>r(.778+.131*p,o===1?.252+.04*p+.009*x:.444+.019*p+.009*x,.042));let d=o===1?.684:o===2?.438:.452,u=(p,x,g)=>[e*p,x,t.b+g*.717-.079*p*p];s.patch("carbon",re(19,p=>{let x=d*p,g=o===1?.337:.319,m=g-.077*rt(.812,1,p);return[u(x,m,-.029),u(x,m,.041),u(x,m-.03,.076),u(x,.132,.104),u(x,.102,.078),u(x,.117,-.525)]}));for(let p=0;p<(o===1?4:3);p++){let x=d*(p+1)/(o===1?4:3),g=p*.012,m=[[.093,-.328],[.077,.109-g],[.092,.159-g],[.204,.15-g],[.301,.102-g],[.343,.006],[.261,-.12]];s.plate("carbon",m.map(([v,b])=>u(x,v,b)),[-e*.021,0,0],0),s.line("satin",m.slice(1,5).map(([v,b])=>u(x-.011,v,b)),.005)}if(o===1||o===0){s.cuboid("black",[0,.185,t.b+.077],[.085,.04,.017],.009);for(let p=0;p<3;p++)for(let x=0;x<4;x++)s.face("stop",Ls(.011*e+.019*x*e,.161+.023*p,.013,.013,.003,(g,m)=>[g,m,t.b+.097],2))}}function n4(s,t,e){let i=t.t,[n,r,o]=nr(i,e);for(let a=0;a<(i===0?2:1);a++){let l=n+e*(i===0?(a-.5)*.177:0),c=i===0?.084:i===1?.103:.173,h=i===2?.081:c,f=(u,p)=>{let x=(g,m)=>[l+c*g*u,r+h*m*u,o-(i===1?.069:.271)*(q(l+c*u*g)-q(n))+.015*m+p];return i===2?Ls(0,0,2,2,.489,(g,m)=>x(g+.172*e*m,m),5):re(25,g=>x(ft(Ut*g),Z(Ut*g))).slice(0,-1)},d=[[1.069,-.117],[1.055,-.01],[1.038,-.008],[1.003,-.007],[.995,.037],[.986,.049],[.936,.053],[.846,.053],[.789,.047],[.759,-.004],[.678,-.113]].map(u=>f(...u));for(let[u,p]of["black","carbon","black","alloy",i===2?"silver":"titanium","silver","silver","alloy","soot","void"].entries())s.join(p,[d[u],d[u+1]]);s.face("void",d.at(-1)),i!==2&&s.join("satin",[f(.78,.039),f(.77,.033)])}}function s4(s,t){let e=(n,r,o)=>{let a=.082*n*n,l=rt(.696,1,q(n)),c=1.839+.351*r+a;return[n*1.063,1.211+.053*(r-.5)+.049*l-.014*Z(Rt*r)+.038*(o-.5)*(.28+.72*ts(Z(Rt*r))),c]};s.grid("carbon",24,10,(n,r)=>e(2*n-1,r,1)),s.grid("carbon",24,10,(n,r)=>e(2*n-1,r,0));for(let n of[0,1])s.grid("satin",24,1,(r,o)=>e(2*r-1,n,o));s.grid("carbon",24,1,(n,r)=>{let o=e(2*n-1,1,1);return o[1]+=.021*r,o});for(let n of Ve){let r=[[1.197,1.871],[1.283,1.897],[1.371,2.258],[1.352,2.343],[1.213,2.334],[1.143,2.236],[1.137,2.029]];s.plate("carbon",r.map(([l,c])=>[n*1.053,l,c]),[n*.021,0,0],0),s.plate("paint",[[1.233,1.878],[1.278,1.903],[1.368,2.262],[1.354,2.342],[1.322,2.331]].map(([l,c])=>[n*1.076,l,c]),[n*.003,0,0],0);for(let l=0;l<3;l++){let c=2.104+.063*l;s.face("silver",[[1.176,c],[1.271,c+.061],[1.275,c+.098],[1.18,c+.034]].map(([h,f])=>[n*1.078,h,f]))}let o=.481*n,a=[[.924,1.736],[1.027,1.736],[1.218,1.953],[1.226,2.082],[1.102,2.012],[.931,1.979]];s.plate("carbon",a.map(([l,c])=>[o-.022,l,c]),[.044,0,0],0),s.cuboid("satin",[o,.952,1.85],[.065,.029,.157],.018),s.cuboid("satin",[o,1.189,2.009],[.049,.012,.116],.006,[-.18,0,0]);for(let[l,c]of[[1.18,1.968],[1.18,2.023],[1.007,1.809],[1.007,1.923]])s.rod("silver",[o-.024,l,c],[o+.024,l,c],.009,.009,6)}}function r4(s,t){let{t:e,b:i}=t,n=(o,a,l)=>{let c=t.deck(o*.919,i+l);return c[1]+=a*(1-.561*ja(q(o),6)),c},r=e===1?[[-.011,-.277],[.032,-.202],[.039,-.105],[.073,-.025],[.067,.02],[.039,.02],[.024,-.111],[-.011,-.208]]:[[-.008,-.141],[.034,-.058],[.067,-.021],[.071,.007],[.045,.021],[-.012,.015]];s.patch("carbon",re(32,o=>r.map(([a,l])=>n(o*2-1,a,l))));for(let o of Ve)s.face("carbon",r.map(([a,l])=>n(o,a,l)));if(e===1)for(let o of Ve)s.grid("paint",4,6,(a,l)=>n(o*(.854+.14*a),(.008+.094*Z(l*Rt))*(1-a),nt(-.29,-.01,l)))}function o4(s,t){let{t:e,b:i}=t,n=e===1?.314:e===2?.512:.5,r=i+(e===1?.111:.062),o=e===1?.365:.434,a=.261*o;s.cuboid("black",[0,n,r-.052],[o*.541,a*.626,.056],.015),s.cuboid("alloy",[0,n,r+.002],[o*.513,a*.548,.004],.003),s.grid("plate",1,1,(h,f)=>[(h-.5)*o,n+(f-.5)*a,r+.007,h,f]);for(let h of Ve)s.rod("alloy",[o*.466*h,n,r+.007],[o*.466*h,n,r+.011],.004,.004,7);let l=[.689,.804,.741][e],c=[.351,.215,.327][e];s.grid("brand",12,1,(h,f)=>{let d=(h-.5)*c;return[...t.end(1,d,l+(f-.5)*c*.178,-.017),h,f]}),e===2&&yu(s,e,(h,f,d)=>t.end(1,h,.836+f,-.015+d),.042),e===1&&yu(s,e,(h,f,d)=>t.end(1,h,.723+f,-.021+d),.038);for(let h of Ve){let f=[[.706,1.463],[.748,1.731],[.778,i-.265],[.847,i-.098],[.857,i-.012]];if(fl(s,"black",(d,u)=>t.over(h*d,u,8e-4),f,.0032,5),e===1)for(let d=0;d<6;d++){let u=1.575+.081*d;s.grid("black",12,3,(p,x)=>t.over(h*(.094+p*.557),u+.068*x+.09*p,.004)),s.grid("satin",12,2,(p,x)=>t.over(h*(.107+p*.525),u+.053*x+.09*p,.007+.016*x))}}}function Pv(s,t){for(let e of Ve){let i=Jd(s,t,1,e,[[0,.987,"black"],[.987,1,"paint"]]);e4(s,t.t,i.F),i4(s,t,e,i),n4(s,t,e)}o4(s,t),t.t===0?s4(s,t):r4(s,t)}function a4(s){for(let t of Ve)for(let e=0;e<2;e++){let i=e?.928:.877,n=(r,o)=>re(15,a=>[t*(i+r),.365+Z(a*Ut)*o,Ln[e]+ft(a*Ut)*o]);s.patch("black",[[.15,.258],[.151,.326],[.116,.371],[-.121,.371],[-.142,.28]].map(r=>n(...r))),s.patch("alloy",[[.15,.279],[.156,.266],[.149,.264],[.131,.058]].map(r=>n(...r))),s.face("black",n(.133,.065).slice(0,-1));for(let r=0;r<6;r++)s.grid("black",1,1,(o,a)=>{let l=(r+o*.65+.313*a)*Ut/6,c=.069+.181*a;return[t*(i+.152),.365+c*Z(l),Ln[e]+c*ft(l)]})}}function l4(s,t){let{top:e,side:i,nose:n,back:r,start:o,end:a}=Kd(t);for(let[l,c,h]of[[o,n,"satin"],[n,r,t.t===2?"paint":"black"],[r,a,"satin"]]){s.grid(h,8,5,(f,d)=>e(nt(l,c,d),2*f-1));for(let f of Ve)s.grid(c===a?"paint":"satin",5,2,(d,u)=>i(nt(l,c,d),u,f))}for(let l of Ve)s.line("paint",re(10,c=>e(nt(o,a,c),l)),.022,4),s.rod("satin",e(n,l),i(o+.195,.98,l),.021,.018,5),s.rod("black",i(n,.86,l),[l*1.08,.867,n-.254],.026,.039,5),s.cuboid("paint",[l*1.044,.888,n-.258],[.086,.04,.058])}function c4(s,t,e,i){let n=t.t,r=i===1?t.b:t.a,o=i===1,a=c=>o?[.611,.633,.615][n]+.054*rt(.47,.94,c):[.438,.335,.472][n]+[.03,.107,.019][n]*rt(.44,.973,c),l=(c,h,f)=>t.end(i,e*c,nt(t.deck(e*c,r)[1]-.047,a(c),h),f);if(s.patch("paint",re(13,c=>[t.deck(e*c,r),l(c,0,0),l(c,0,-.023)])),s.patch("paint",re(13,c=>[l(c,1,-.024),l(c,1,.011),l(c,1.258,.015)])),s.grid("black",14,3,(c,h)=>l(c,h,-.024)),s.grid("black",14,3,(c,h)=>t.end(i,e*c,nt(a(c)-.041,.096,h),-.024)),s.grid("paint",2,3,(c,h)=>t.end(i,e*(.886+c*.114),nt(a(c),Yi,h),.006*(1-c))),s.grid("black",12,1,(c,h)=>t.end(i,e*c,.104+.042*h,.048)),o){n!==1?s.grid("paint",13,2,(d,u)=>t.end(i,e*d,.422+d*.025+u*(n===0?.101:.159),.013)):s.grid("paint",6,2,(d,u)=>t.end(i,e*(.895-.131*u-.102*d),nt(a(.866),Yi,u),.011));let[c,h,f]=nr(n,e);for(let d=0;d<(n===0?2:1);d++){let u=c+(n===0?(d-.5)*.177:0),p=n===1?.103:.084,x=(g,m)=>[u+(n===2?.167:p)*ft(Ut*g)*m,h+p*Z(Ut*g)*m,f+.053*m-.271*(q(u)-q(c))];s.patch("alloy",[re(10,g=>x(g,1.09)),re(10,g=>x(g,.786))]),s.face("black",re(10,g=>x(g,.786)).slice(0,-1))}if(n===0){s.grid("tail",14,1,(d,u)=>l(.958*d,.172+.139*u,.003)),s.grid("tail",10,1,(d,u)=>l(.354+.605*d,.846-.47*d*d*d-.123*u,.001));for(let d=0;d<5;d++)s.grid("tail",1,1,(u,p)=>l(.439+.081*d+.042*u+.049*p,.362+.273*p,.004))}else if(n===1){s.grid("tail",11,1,(d,u)=>l(.19+.748*d,.218+.144*u,.004));for(let d=0;d<3;d++)s.grid("tail",1,1,(u,p)=>l(.344+.176*d+.042*u+.146*p,.346+.413*p,.004))}}else n!==2&&s.grid("paint",8,2,(c,h)=>l((n===0?.479:.485)*c,h,.001)),n===0&&s.grid("head",9,1,(c,h)=>l(.498+.453*c,.203+.245*h,.008)),n===1&&s.grid("head",9,1,(c,h)=>l(.557+.389*c,.755-.601*c+.16*h,.007)),s.grid("paint",1,2,(c,h)=>t.end(i,e*(n===1?.041+.296*h+.111*c:.484+.119*h+.091*c),nt(a(.58)-.04,Yi,h),.014));if(n===2)for(let c=0;c<2;c++)s.grid(o?"tail":"head",16,1,(h,f)=>{let d=.719+.281*f,u=h*Ut,p=o?.532+.256*c:.585+.209*c;return l(p+(o?.111:.095)*ft(u)*d,.48+.414*Z(u)*d,.006)})}function Dv(s){let t=new mn,e=s.t,i=s.rows.filter((r,o)=>!o||o===s.rows.length-1||o%3===0||Ln.some(a=>{let l=q(r-a);return l>.408&&l<.453||l<.42&&o%2===0}));t.patch("paint",i.map(r=>re(16,o=>s.deck(Z((o-.5)*Rt),r))));for(let r of Ve){t.patch("paint",i.map(o=>[0,.258,.498,.746,1].map(a=>s.side(r,o,nt(s.arch(o),s.d(o)[4],a))))),t.patch("black",i.map(o=>[s.side(r,o,s.arch(o)),[r*.637,.121,s.warp(o,1,Yi)]])),t.cuboid("black",[r*.841,.144,0],[.14,.046,.948]);for(let o of Ve)c4(t,s,r,o);e===1&&t.face("black",[[r*.905,.552,.249],[r*1.049,.812,.918],[r*1.036,.249,.834]])}if(t.cuboid("black",[0,.177,0],[.749,.061,2.191]),e===0){for(let r of Ve)t.cuboid("black",[r*.491,1.073,1.94],[.019,.151,.103],0,[.54,0,0]),t.cuboid("black",[r*1.058,1.245,2.152],[.009,.083,.193]);t.grid("black",10,1,(r,o)=>{let a=q(2*r-1);return[(2*r-1)*1.065,1.18+.074*o+.038*a**5,1.865+.333*o+.083*a*a]})}else t.cuboid("black",[0,e===2?1.013:.985,s.b-.081],[.886,.031,.079]);let n=e===1?.311:.505;return t.grid("plate",1,1,(r,o)=>[(r-.5)*.408,n+(o-.5)*.109,s.b+.072,r,o]),l4(t,s),a4(t),t.build()}$t();fe();$t();$t();function Lv(){return bi(768,768,(s,t,e)=>{let i=Zt(33712),n=t/.489;s.translate(t/2,e/2),s.fillStyle="#757373",s.fillRect(-t/2,-e/2,t,e);for(let r=0;r<460;r++){let o=Math.round(142+i()*42);s.strokeStyle="rgb("+o+","+o+","+(o-1)+")",s.lineWidth=.8+i()*.81,s.beginPath(),s.arc(0,0,(.104+r*26e-5)*n,0,Ut),s.stroke()}for(let r of[.134,.135,.216,.2175,.222])s.strokeStyle="#686262",s.beginPath(),s.arc(0,0,r*n,0,Ut),s.stroke();for(let r=0;r<28;r++)for(let o=0;o<4;o++){let a=(.147+.018*o+.003*(r%2))*n,l=r*Ut/28+o*.057,c=a*ft(l),h=a*Z(l);s.fillStyle="#eeeeed",s.beginPath(),s.arc(c,h+1.75,6.8,0,Ut),s.fill(),s.fillStyle="#211e1f",s.beginPath(),s.arc(c,h,6.75,0,Ut),s.fill()}})}function Xr(s,t,e){return[s,t*Z(e),t*ft(e)]}function Gn(s,t,e,i=48,n=!1){s.patch(t,e.map(([r,o])=>re(i,a=>{let l=Xr(o,r,Ut*a);return n?[...l,.5+l[2]/.489,.5+l[1]/.489]:l})))}function kv(s,t,e){let i=.057+.215*t,n=[.094*t,.399*t,.022*t][s],r=[.241*rt(.08,.95,t),.191*rt(.36,1,t),.078*t][s],o=[nt(.021,.011,t),e===1?nt(.026,.015,t):nt(.016,.006,t),nt(.012,.0068,t)][s],a=.13+.035*Z(t*Rt*.869)+.012*t-(s===2?.013*t:0);return{r:i,mid:n+e*r,w:o/i,d:a}}function h4(s,t){let e=[5,6,10][t];for(let i=0;i<e;i++)for(let n of Ve){let r=(l,c,h)=>{let{r:f,mid:d,w:u,d:p}=kv(t,l,n);return Xr(p+h-.003*c*n,f,Ut*i/e+d+c*u)},o=[[-1,-.032],[-1,-.006],[-.791,0],[.784,0],[1,-.004],[1,-.029],[-1,-.032]],a=t===0?"satin":t===1?"copper":"alloy";s.patch(a,re(8,l=>o.map(([c,h])=>r(l,c,h)))),s.face(a,o.map(([l,c])=>r(0,l,c))),s.face(a,o.map(([l,c])=>r(1,l,c))),s.grid(t===1?"gold":"silver",9,1,(l,c)=>r(.116+.884*l,n*nt(t===0?.024:.28,.793,c),.001))}}function u4(s){let t=new mn,e=(n,r,o)=>Xr(r,o,n),i=[[.162,.054],[.176,.094],[.19,.104],[.226,.103],[.244,.09],[.244,-.02],[.168,-.017]];t.patch("caliper",re(14,n=>i.map(([r,o])=>e(nt(-.62,.62,n),o,r-.019*rt(.351,.5,q(n-.5))))));for(let n of Ve){t.face("caliper",i.map(([r,o])=>e(n*.62,o,r-.019)));for(let r=0;r<2;r++)t.rod("black",e(n*(.446-.139*r),.103,.208),e(n*(.446-.139*r),.111,.208),.007,.006,6)}return t.grid("brakeMark",5,1,(n,r)=>[...e((n-.5)*.569,.107,.188+r*.033),n,r]),t.build()}function Uv(s){let t=new mn,e=new mn,i=new mn;Gn(t,"rubber",[[.267,-.147],[.31,-.153],[.339,-.148],[.365,-.117],[.371,-.087],[.371,.097],[.367,.119],[.358,.137],[.343,.147],[.32,.155],[.294,.154],[.287,.158],[.281,.158],[.279,.141],[.267,.141]],56),Gn(t,"rubber",[[.332,.15],[.334,.154],[.337,.151]],56),Gn(t,"black",[[.279,-.148],[.255,-.133],[.255,.122],[.286,.156]],48),Gn(t,"alloy",[[.273,.092],[.256,.129],[.257,.158],[.267,.164],[.274,.162],[.28,.158],[.286,.143]],56),Gn(t,s===1?"copper":"silver",[[.267,.16],[.267,.165],[.273,.165],[.278,.161]],56),Gn(t,"satin",[[.248,.121],[.255,.14],[.256,.16],[.261,.161]],48),Gn(t,"rotor",[[.218,-.014],[.222,.003],[.222,.016],[.217,.023],[.104,.023],[.097,.021]],48,!0),Gn(t,"black",[[.126,.021],[.117,.037],[.085,.037],[.077,.105],[.064,.116]],32),Gn(t,s===1?"copper":"satin",[[.069,.086],[.082,.119],[.071,.142],[.042,.151],[.031,.153],[.001,.151]],32),Gn(t,"silver",[[.046,.144],[.041,.156],[.039,.155]],32);for(let n=0;n<5;n++){let r=n*Ut/5;t.rod("black",Xr(.141,.056,r),Xr(.149,.056,r),.011,.012,8),t.rod("silver",Xr(.148,.056,r),Xr(.156,.056,r),.008,.007,6)}return t.rod(s===1?"black":s===2?"alloy":"red",[.146,0,0],[.168,0,0],.035,.029,s===0?6:16),t.rod(s===2?"silver":"black",[.168,0,0],[.172,0,0],.022,.022,14),t.rod("alloy",[.172,0,0],[.174,0,0],.013,.011,10),h4(e,s),Gn(i,"swept",re(6,n=>{let{r,d:o}=kv(s,n,1);return[r,o]}),42),{wheel:t.build(),spokes:e.build(),caliper:u4(s),blur:i.build()}}var dl=s=>ui(new Ze({color:s,side:Lt}));function Ei(s,t=.6,e=.27,i=.85,n=""){return ui(new Ji({color:s,metalness:t,roughness:e,envMapIntensity:i,side:Lt}),n)}function bu(s,t,e){let i=dl(16777215);return i.color.setRGB(s,t,e),i}function t0(s,t,e){return ui(new Ze({map:bi(s,t,e),alphaTest:.43,side:Lt}))}function f4(){let s=Ei(16777215,.44,.42,.256);return s.map=bi(512,512,(t,e,i)=>{t.fillStyle="#030509",t.fillRect(0,0,e,i);for(let n=-1;n<=13;n++)for(let r=-1;r<=9;r++){let o=e*(r+n%2*.5)/8,a=i*n/10,l=(c,h,f)=>{t.fillStyle=f,t.beginPath();for(let d=0;d<6;d++){let u=Ut*d/6;t.lineTo(o+Z(u)*h,a+ft(u)*h+c)}t.closePath(),t.fill()};l(0,34.5,"#656871"),l(-2,31.1,"#22252c"),l(-4,28,"#08090d")}}),s.map.wrapS=s.map.wrapT=Ni,s}var e0,Nv,i0=["07","38","24","63","91","12"];function zv(s){return t0(512,136,(t,e,i)=>{let n="0"+i0[s],r=n.split("").map(o=>"٠١٢٣٤٥٦٧٨٩"[+o]);t.fillStyle="#e7e7dc",t.fillRect(0,0,e,i),t.strokeStyle="#181d24",t.lineWidth=5,t.strokeRect(4,4,504,128),t.fillStyle="#171c24",t.textAlign="center",t.font="bold 48px Cairo",t.fillText("ف ي ف",331,51),t.font="bold 44px Arial",t.fillText(r.join(" "),115,47),t.fillRect(8,63,430,4),t.fillRect(223,6,4,125),t.fillRect(440,6,4,125),t.font="bold 51px Arial",t.fillText(n.split("").join(" "),116,117),t.fillText("F Y F",332,117),t.font="bold 24px Arial",t.fillText("KSA",475,114),t.fillStyle="#007453",t.fillRect(453,14,42,68),t.strokeStyle="white",t.lineWidth=3;for(let o=-2;o<=2;o++)t.beginPath(),t.moveTo(474,57),t.quadraticCurveTo(474,21,474+8*o,26+Math.abs(o)*7),t.stroke();for(let o of[-1,1])t.beginPath(),t.moveTo(474-o*13,69),t.lineTo(474+o*13,55),t.stroke()})}function d4(){St.uSidewall={value:Sv()};let s=Ei(1318958,.37,.09,.26,"windscreen");s.transparent=!0,s.depthWrite=!1,s.opacity=.62,s.forceSinglePass=!0;let t=Ei(1187885,.27,.124,.17,"windscreen");t.transparent=!0,t.depthWrite=!1,t.opacity=.42,t.forceSinglePass=!0;let e=Ei(14343393,.74,.44,.68);e.map=Lv();let i=bi(128,128,(n,r,o)=>{let a=n.createRadialGradient(64,64,0,64,64,64);a.addColorStop(0,"rgba(255,255,255,1)"),a.addColorStop(.16,"rgba(255,255,255,.64)"),a.addColorStop(.4,"rgba(255,255,255,.16)"),a.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=a,n.fillRect(0,0,r,o)});e0={rubber:Ei(1776413,.045,.54,.29,"tread"),carbon:Ei(1974828,.51,.296,.37,"carbon"),black:Ei(527120,.18,.41,.235),silver:Ei(14606822,.861,.183,.928),alloy:Ei(6383734,.81,.256,.817),satin:Ei(2566453,.744,.242,.455,"satin"),glass:s,bayglass:t,mirror:Ei(14542577,.956,.068,1.04,"windscreen"),red:Ei(13048343,.36,.21,.46),titanium:Ei(3491474,.775,.202,.977),copper:Ei(9851689,.817,.259,.84),gold:Ei(16760434,.773,.166,.824),wire:Ei(3087121,.54,.351,.37),soot:Ei(1381920,.298,.386,.27),void:dl(197380),head:bu(2.56,2.799,3.14),ice:bu(.41,.584,.81),amber:bu(1.14,.206,.018),ruby:bu(.757,.019,.011),grille:f4(),rotor:e,glow:i},Nv=["SAQR","BARQ","NIMR"].map((n,r)=>({...e0,brand:t0(512,92,(o,a,l)=>{o.fillStyle="#f6f7ff",o.textAlign="center",o.font="italic bold 75px Arial",o.fillText(n.split("").join("   "),256,73)}),brakeMark:t0(256,64,(o,a,l)=>{o.fillStyle="white",o.textAlign="center",o.font="italic bold 56px Arial",o.fillText(n,128,56)}),caliper:Ei([16455457,16757771,15876374][r],.31,.228,.709)}))}function _u(s){return e0||d4(),Nv[s]}var n0=new Map,xn="#f5f6e9",Hn="#0b111b",s0="#edbb67",r0="#dfff36";function Fv(s,t,e,i,n){s.save(),s.translate(1024,512),s.scale(t,1),s.translate(-1024,-512);let r=(u,p)=>{s.fillStyle=u,s.beginPath();for(let[x,g]of p)s.lineTo(x,g);s.closePath(),s.fill()},o=(u,p,x)=>{s.lineWidth=x,s.strokeStyle=u,s.beginPath();for(let[g,m]of p)s.lineTo(g,m);s.stroke()},a=(u,p,x,g,m,v=1)=>{s.save(),s.translate(x,g),s.scale(t*v,1),s.fillStyle=m,s.textAlign="center",s.font=p,s.fillText(u,0,0),s.restore()},l=(u,p,x,g)=>{s.save(),s.translate(u,p),s.scale(x,x),r(g,[[-58,19],[-27,-22],[-12,-22],[-39,19]]),r(g,[[-30,19],[2,-24],[42,19],[6,19],[-5,6],[14,6],[2,-6],[-14,19]]),s.restore()},c=i0[e],h=["S A Q R","B A R Q","N I M R"][i],f=i===1?959:i===2?1006:993,d=i===1?2:i===2?-17:0;if(n===1){r(Hn,[[28,365],[264,315],[505,412],[773,403],[1304,358],[1524,271],[1837,259],[2048,145],[2048,508],[30,508]]),r("#192331",[[439,462],[1204,393],[1820,203],[1546,435]]),r(xn,[[312,381],[778,407],[1061,391],[1307,361],[1334,362],[1059,402],[792,417]]),r(r0,[[333,369],[772,401],[1071,386],[937,398],[693,403]]);let u=i===1?-28:0;r(Hn,[[1069,399],[1253,320],[1556,126+u],[1724,113+u],[1394,274],[1178,404]]),r(Hn,[[1209,389],[1728,133+u],[1831,129+u],[1542,286],[1341,361]]),r(Hn,[[1453,333],[1830,158+u],[1991,167+u],[1741,224],[1518,367]]),r(xn,[[1189,332],[1555,115+u],[1672,108+u],[1554,121+u]]),r(r0,[[1444,264],[1756,138+u],[1858,138+u],[1745,146+u]]),r("#ffffff75",[[1533,326],[1851,183+u],[1961,175+u],[1796,215+u]]),r(Hn,[[2048,329],[1936,246],[1791,244],[1598,373],[1618,466],[2048,461]]);for(let x=0;x<10;x++){let g=1144+12*x;o("#dfff3699",[[g,379-x*2],[g+16,361-x*2]],3)}s.save(),s.translate(f,d),r(Hn,[[-159,391],[-102,212],[133,212],[89,368],[-93,391]]),o(xn,[[-151,393],[-97,219],[131,219]],3.5),r(r0,[[-96,211],[140,211],[131,237],[-105,237]]);for(let x=0;x<3;x++)r(Hn,[[101+x*11,216],[108+x*11,216],[99+x*11,233],[92+x*11,233]]);a("F A Y F A   /   G T","italic 800 22px Barlow",-4,232,Hn),a(c,"italic 800 177px Barlow",-13,367,xn,1.13),s.restore();for(let x=0;x<3;x++){let g=186+x*22;r(Hn,[[g-54,313],[g+15,249],[g+32,249],[g-25,313]])}a(h,"italic 800 29px Barlow",1007,441,xn,1.09),a("M O T O R S P O R T","700 13px Barlow",1154,438,xn),l(1887,315,.715,xn),o(Hn,[[604,211],[671,220],[891,226]],4.5),r(Hn,[[138,268],[172,206],[332,178],[381,178],[193,213]]),r(xn,[[181,203],[298,175],[473,169],[302,181]])}else{let u="#081e21";r(u,[[0,387],[351,312],[781,366],[1002,387],[1210,340],[1541,229],[2048,281],[2048,512],[0,512]]);let p=[[36,305],[201,281],[272,295],[414,211],[646,359],[777,332],[917,392],[1047,371],[1286,209],[1343,248],[1576,134],[1800,266],[1869,233],[2048,265]];r(xn,[...p,[2050,411],[0,397]]);let x=p.map(([v,b],_)=>[v-11,b+27+13*ft(_*2)]);r(u,[...x,[2050,428],[0,428]]),o(s0,p.map(([v,b])=>[v-6,b-7]),4.5);for(let v=0;v<17;v++){let b=Array.from({length:131},(_,T)=>{let y=T*16,M=82*Z(y*.0043-2.43)+46*Z(.008*y+1)+23*ft(.005*y-2)+9*ft(.034*y+1.83)+6*Z(.073*y+v*.203);return[y,341+v*8.4+M*(1-.034*v)+v*3*Z(y*.009)]});o(v%5===0?"#f4b858":"#f9d58d8e",b,v%5===0?3.21:1.12)}let g=f+4,m=301+d;for(let[v,b]of[[102,u],[97,s0],[92,u],[84,xn]])s.beginPath(),s.arc(g,m,v,0,2*Rt),s.fillStyle=b,s.fill();a(c,"italic 800 126px Barlow",g-3,m+44,u),a("فيفاء","700 47px Cairo",1843,352,xn),a("F A Y F A","700 19px Barlow",1843,378,s0),a(h,"italic 800 29px Barlow",981,446,xn,1.22),l(204,376,.633,xn)}s.restore()}function Bv(s,t,e){let i=s+10*t+100*e;if(!n0.has(i)){let n=s===0?1:.5,r=bi(2048*n,1024*n,o=>{o.scale(n,n),Fv(o,1,s,t,e),o.translate(0,512),Fv(o,-1,s,t,e)});r.name="Livery "+i,n0.set(i,r)}return n0.get(i)}fe();function p4(s){let t=[];for(let e of Ve){let[i,n,r]=nr(s,e);for(let o=0;o<(s===0?2:1);o++){let a=s===0?(o-.5)*.177:0;t.push([i+a*e,n,r+.032-.271*a,s===2?.127:s===1?.078:.063,s===1?.078:.065])}}return t}var m4=new ri,g4=`
varying vec3 at,eye;
varying float phase;
void main(){
 mat4 local=modelViewMatrix*instanceMatrix;
 eye=inverse(local)[3].xyz;
 phase=instanceMatrix[3].x*49.7;
 at=position;
 gl_Position=projectionMatrix*local*vec4(position,1.);
}
`,x4=`
uniform float seconds;
varying vec3 at,eye;
varying float phase;
void main(){
 vec3 rd=normalize(at-eye)+vec3(.000001);
 vec3 farSide=(sign(rd)*.5-at)/rd;
 float run=max(0.,min(farSide.x,min(farSide.y,farSide.z)));
 float beat=seconds*34.+phase;
 float pulse=.52+.236*sin(beat)+.147*sin(beat*1.873)+.094*sin(beat*2.954);
 float amber=smoothstep(.693,.89,pulse);
 float scale=.43+.573*pulse;
 vec3 rgb=vec3(0.);
 for(int i=0;i<9;i++){
   vec3 p=at+rd*(run*((float(i)+.5)/9.));
   float z=(p.z+.5)/scale;
   vec2 q=p.xy*3.95;
   q+=z*vec2(sin(z*9.-beat),sin(z*11.+beat*1.341)-.32)*.153;
   float rip=sin(z*27.-beat*1.427+q.x*4.8-q.y*2.7);
   float diam=max(.01,(.81-.667*z+.091*rip));
   float edge=dot(q,q)/(diam*diam);
   float glow=exp2(-2.37*edge)*max(0.,1.-z);
   float core=exp2(-6.1*edge-4.45*z);
   rgb+=mix(vec3(.177,.311,1.49),vec3(1.65,.352,.046),amber)*glow*(1.31+.41*rip);
   rgb+=vec3(.537,1.31,1.74)*core*2.;
 }
 gl_FragColor=vec4(rgb*(run*.34)*(.61+pulse),1.);
}
`;function Ov(s){let t=p4(s),e=new De({uniforms:{seconds:{value:0}},vertexShader:g4,fragmentShader:x4,transparent:!0,depthWrite:!1,blending:Hi,toneMapped:!1}),i=new _s(m4,e,t.length),n=s===1?.676:.546;return t.forEach(([r,o,a,l,c],h)=>{i.setMatrixAt(h,new ue().makeScale(l*4,c*4,n).setPosition(r,o,a+n*.5))}),i.name="Exhaust gas",i.visible=!1,i}var sr=[["Solar flare","#ff520e"],["Pearl","#e8f2fa"],["Jade","#00b592"],["Velocity","#beeb14"],["Cobalt","#3361fc"],["Crimson","#d31438"],["Violet","#ad4eff"],["Carbon","#212635"]];function We(s,t,e,i,n,r,o,a,l=.02){return Ce(s,new gu(r,o,a,2,l),t,e,i,n)}function rr(s,t,e,i,n,r=n,o=12){let a=i.clone().sub(e),l=e.clone().lerp(i,.5),c=Ce(s,new Ss(r,n,a.length(),o),t,l.x,l.y,l.z);return c.quaternion.setFromUnitVectors(H(0,1,0),a.normalize()),c}function oi(s,t,e,i=.01,n=5){let r=e.map(a=>H(...a)),o=new En(r);return Ce(s,new La(o,(e.length-1)*n,i,6,!1),t)}function Gv(s,t,e,i=!1){let n=[],r=[],o=[],a=e[0].length;for(let l=0;l<e.length;l++)for(let c=0;c<a;c++){let h=n.length/3;n.push(...e[l][c]),o.push(c/(a-1),l/(e.length-1)),c&&l&&(i?r.push(h-a-1,h-1,h,h-a-1,h,h-a):r.push(h-a-1,h-a,h,h-a-1,h,h-1))}return Ce(s,un(n,r,null,o),t)}function Us(s){s.updateMatrixWorld(!0);let t=new Map,e=s.matrixWorld.clone().invert();for(let i of[...s.children]){if(!i.isMesh)continue;let n=i.geometry.clone();n.applyMatrix4(e.clone().multiply(i.matrixWorld)),n.attributes.uv||n.setAttribute("uv",new Be(new Float32Array(n.attributes.position.count*2),2)),t.has(i.material)||t.set(i.material,[]),t.get(i.material).push(n.index?n.toNonIndexed():n),s.remove(i)}for(let[i,n]of t)Ce(s,wv(n),i)}var o0=new Map,a0=new Set(["paint","carbon","glass","black","rubber","satin"]);function Vv(s){if(!o0.has(s)){let t=new mn,e=new qo(s);Av(t,e),Ev(t,e),Rv(t,e),Pv(t,e),o0.set(s,{skin:t.build(),distance:Dv(e),...Uv(s)})}return o0.get(s)}var pl=class{constructor(t,e=0,i=!1,n=!1,r=0,o=[0,1,2,1,0,2][r]){this.g=Ae(t),this.g.rotation.order="YXZ",this.id=r,this.hero=i,this.phantom=n,this.paint=ui(new ka({color:sr[e][1],metalness:.344,roughness:.208,clearcoat:1,clearcoatRoughness:.083,envMapIntensity:.412,side:Lt}),"paint");let a={value:r===2||r===5?1:0};this.paint.userData.finish={uVinyl:{value:null},uTeam:{value:0},uStriped:a},this.stripes={get visible(){return!!a.value},set visible(l){a.value=l?1:0}},this.kit=[1,2,0,1,2,1][r],this.light=dl(16717572),this.stop=dl(16717572),this.rim=Mv(),this.parts=new Map,n?this.ghostMat=ui(new Ze({color:5570530,transparent:!0,opacity:.26,depthWrite:!1,side:Lt,forceSinglePass:!0})):this.plate=zv(r),this.choose(o)}build(t,e){let{skin:i,distance:n}=Vv(t),{wheel:r,spokes:o,caliper:a,blur:l}=Vv(e),c=_u(t),h={...c,paint:this.paint,tail:this.light,stop:this.stop,plate:this.plate,swept:this.rim};if(this.phantom)for(let v of Object.keys(h))h[v]=this.ghostMat;let f=Ae(),d=Ae(f),u=[],p=[],x=[];ks(d,i,h,this.phantom?null:a0,this.phantom?v=>v==="paint"||v==="glass"||v==="carbon":null);for(let v of Ve)for(let b=0;b<2;b++){let _=Ae(f,v*(b?.928:.877),.365,Ln[b]);_.rotation.y=v>0?0:Rt;let T=Ae(_),y=Ae(T);if(!this.phantom){let A=Ae(_);A.rotation.x=(v===1?0:Rt)+(b===0?0:Rt),ks(A,a,h),ks(y,o,h)}ks(T,r,h,this.phantom?null:a0,this.phantom?A=>A==="rubber"||A==="alloy":null);let M=ks(T,l,h)[0];M.visible=!1,u.push({side:v,i:b,hub:_,wh:T,swept:M,spokes:y})}if(!this.phantom)for(let v of Ve)for(let b=0;b<2;b++){let _=new bs(new jn({map:c.glow,color:b?16747581:16717059,transparent:!0,blending:Hi,opacity:.4,depthWrite:!1}));_.position.set(...b?nr(t,v):Iv(t,v)),_.position.z+=b?.139:.084,_.scale.set(b?.61:.934,b?.524:.316,1),d.add(_),b?(x.push(_),_.visible=!1):p.push(_)}let g=this.phantom?null:Ov(t);g&&d.add(g);let m=Ae();return this.phantom||ks(m,n,h,a0),m.visible=!1,{root:f,body:d,wheels:u,halos:p,burn:x,proxy:m,jets:g}}choose(t,e=t){let i=t*3+e;this.model===t&&this.wheelDesign===e||(this.parts.has(i)||this.parts.set(i,this.build(t,e)),this.root&&this.g.remove(this.root,this.proxy),this.model=t,this.wheelDesign=e,Object.assign(this,this.parts.get(i)),this.g.add(this.root,this.proxy),this.root.visible=!0,this.proxy.visible=!1,this.rim.uniforms.design.value=e,this.livery(this.kit),this.signals(!1,!1,0,0))}detail(t,e,i,n=!1){if(this.phantom||!this.g.visible)return;let r=this.g.position.distanceToSquared(t),o=n?this.hero?86:218:this.hero?49:i?76:61,a=n?this.hero?8:5.8:this.hero?12:i?12.6:14.5,c=Math.max(a,e/o)*(n||this.far?1:1.13),h=r>c*c;n||(this.far=h),this.root.visible=!h,this.proxy.visible=h,h&&(this.proxy.quaternion.copy(this.body.quaternion),this.proxy.position.copy(this.body.position))}livery(t){if(this.phantom)return;this.kit=t;let e=this.paint.userData.finish;e.uVinyl.value=t?Bv(this.id,this.model,t):null,e.uTeam.value=t?1:0}signals(t,e,i,n){if(!this.phantom){this.light.color.setRGB(t?6.9:2.57,t?.086:.021,.008),this.stop.color.setRGB(t?6.37:.186,t?.063:.004,.003);for(let r of this.halos)r.material.opacity=t?.741:.268;this.jets.visible=!!e,this.jets.material.uniforms.seconds.value=i+this.id*3.712;for(let r of this.burn)r.visible=!!e,r.material.color.setRGB(.181,.36,1.06),r.material.opacity=.441+.213*Z(i*52.5)+.116*Z(i*19.1)}this.rim.uniforms.omega.value=n/.371;for(let{swept:r,spokes:o}of this.wheels)r.visible=!this.phantom&&n>8.7,o.visible=!r.visible}pose(t,e=0,i=0,n=0,r=0,o=0,a=!1,l=!1,c=0,h=null,f=0){this.g.position.set(t.x,t.y,t.z);let d=H(-t.rx*t.bank-t.rz*t.grade,1,-t.rz*t.bank+t.rx*t.grade).normalize(),u=h?.map(g=>{let m=Gt(g.s,g.x);return H(m.x,m.y,m.z)});if(u){let g=u[2].clone().sub(u[0]).add(u[3]).sub(u[1]),m=u[0].clone().sub(u[1]).add(u[2]).sub(u[3]);d.crossVectors(g,m).normalize()}let p=H(-Z(t.yaw+e),0,ft(t.yaw+e));p.y=-(d.z*p.z+d.x*p.x)/d.y,p.normalize();let x=H().crossVectors(d,p).normalize();this.g.quaternion.setFromRotationMatrix(new ue().makeBasis(x,d,p)),this.body.position.y=(Z(c*27.2)*.003+Z(c*15.9)*.006)*rt(3,44,f),this.body.rotation.z=i,this.body.rotation.x=n,this.signals(a,l,c,f);for(let[g,{i:m,hub:v,side:b,wh:_}]of this.wheels.entries()){let T=u?d.dot(u[g].sub(this.g.position)):0;v.position.y=.365+lt(T,-.047,.047),m||(v.rotation.y=(b===1?0:Rt)-r*.32),_.rotation.x=-o*b}}},wu=class{constructor(t,e){this.r=t,this.scene=e,this.rt=new Mr(256,{type:t.extensions.has("EXT_color_buffer_float")?Fi:hi,generateMipmaps:!0,minFilter:xi}),this.cam=new Sr(.2,6100,this.rt),this.local=new Mr(256,{type:this.rt.texture.type,generateMipmaps:!0,minFilter:xi}),this.local.texture.name="Clear coat local radiance",this.probe=new Sr(.22,6220,this.local),this.prev=H(0,-1e6,0),this.face=0,this.frame=0}update(t){let e=this.scene,i=this.r,n=i.shadowMap.autoUpdate;i.shadowMap.autoUpdate=!1,e.environment=null,this.cam.position.copy(t),this.cam.update(i,e),e.environment=this.rt.texture,i.shadowMap.autoUpdate=n,this.prev.y=-1e6}capture(t,e,i){let n=t.g.position.clone();n.y+=1.19;let r=this.prev.distanceTo(n),o=r>9;if(r<.06||!o&&i===1&&++this.frame%3!==0)return;let a=this.scene,l=this.r,c=l.shadowMap.autoUpdate,h=t.g.visible,f=e.position.clone(),d=l.getRenderTarget(),u=St.uMirrorActive.value;l.shadowMap.autoUpdate=!1,t.g.visible=!1,e.position.copy(n),St.uMirrorActive.value=0,St.uCapture.value=1,St.uStreetCube.value=null,this.probe.position.copy(n);let p=this.local.texture,x=p.generateMipmaps;try{if(o)this.probe.update(l,a);else{this.probe.updateMatrixWorld();let g=i===3?2:1;for(let m=0;m<g;m++){let v=this.face;this.face=(this.face+1)%6,p.generateMipmaps=x&&m===g-1,l.setRenderTarget(this.local,v),l.render(a,this.probe.children[v])}}this.prev.copy(n)}finally{p.generateMipmaps=x,l.setRenderTarget(d),e.position.copy(f),t.g.visible=h,l.shadowMap.autoUpdate=c,St.uMirrorActive.value=u,St.uCapture.value=0,St.uStreetCube.value=this.local.texture}}};$t();var or=32,v4=["YOU","Reem","Faris","Noura","Zaid","Saad"],Hv=["Tour","Sport","Expert"],Su=()=>({gas:0,brake:0,turn:0,boost:!1,drift:!1}),Xo=Ti+or,Ns=s=>Math.max(0,Math.round(s*3.6)),vn=(s,t=!1)=>{if(!Number.isFinite(s)||s<0)return t?"–:––.––":"–:––.–––";let e=wt(s*(t?100:1e3)),i=t?100:1e3;return wt(e/(60*i))+":"+(wt(e/i)%60+"").padStart(2,"0")+"."+(e%i+"").padStart(t?2:3,"0")},y4=[24.8,23.6,22.7],Yr=[13.4,22.4,32,41.8,52,69];function ar(s){return Yr.findIndex(t=>s<t)+1||6}function b4(s,t){let e=s.gear;s.shift=st(0,s.shift-t),!(s.shift>0&&s.v>2)&&(s.gear<6&&s.v>=Yr[s.gear-1]?s.gear++:s.gear>1&&s.v<Yr[s.gear-2]*.917&&(s.gear=st(1,pt(s.gear-1,ar(s.v)))),s.gear!==e&&(s.shift=s.gear>e?.124:.09))}function Mu(s,t=ar(s)){let e=t===1?0:Yr[t-2]-.25;return lt(nt(t===1?.13:.63,1,(s-e)/(Yr[t-1]-e)),.12,1)}var l0=class{constructor(t,e){this.id=t,this.dir=e,this.name=v4[t],this.d=-or+wt(t/2)*11.75+t%2*3.85,this.x=t%2===0?-2.08:2.08,this.v=this.vx=this.slip=this.steer=this.angle=this.turn=this.lean=this.nod=this.spin=0,this.gear=1,this.throttle=0,this.charge=.56,this.boost=this.brake=this.drift=!1,this.wall=0,this.stun=0,this.kick=0,this.draft=0,this.done=0,this.pass=0,this.side=0,this.float=0,this.shift=0,this.p=_i(this.d,this.x,e)}},ml=class{constructor(t=null){this.data=t||[]}push(t,e){t*12+1>this.data.length/3&&this.data.push(se(e.d*25),se(e.x*120),se(e.angle*1024))}at(t){let e=st(0,wt(t*12)),i=t*12-e,n=e*3,r=this.data;return n+5>=r.length?null:{d:nt(r[n],r[n+3],i)/25,x:nt(r[n+1],r[n+4],i)/120,angle:nt(r[n+2],r[n+5],i)/1024}}};function _4(s,t){let e=Xo+1,i=new Float32Array(e),n=new Float32Array(e);for(let r=e-1;r>=0;r--){let o=fn(r-or,s),a=0,l=0;for(let h=-8;h<=8;h+=2){let f=Rn[o+h].k*s;a+=q(f),l+=f}n[r]=l/9;let c=pt(55,ts((t?15.55:17.36)/st(1e-5,a/9)));i[r]=r===e-1?c:pt(c,ts(i[r+1]**2+25))}return{p:i,curv:n}}var Zr=class{constructor(t=1,e=!1,i=1,n=!1){this.dir=t,this.trial=e,this.level=i,this.rain=n,this.clock=0,this.wet=n?1.28:1;let{p:r,curv:o}=_4(t,n);this.profile=r,this.k=o,this.cars=Array.from({length:e?1:6},(a,l)=>new l0(l,t)),this.you=this.cars[0],e&&(this.you.x=0,this.you.p=_i(this.you.d,0,t));for(let a of this.cars)Ja(a,this.wet);this.order=[...this.cars].reverse(),this.trace=new ml,this.maxSpeed=0,this.drifted=0,this.hits=0,this.rank=this.cars.length,this.splits=[],this.check=kh.map(a=>t>0?a-ns:ss-a).sort((a,l)=>a-l),this.turns=Js.map(({s:a,k:l})=>({d:t>0?a-ns:ss-a,k:l*t})).sort((a,l)=>a.d-l.d).filter((a,l,c)=>q(a.k)>.009||!c.slice(l+1,l+3).some(h=>h.d-a.d<93&&q(h.k)>q(a.k)*1.47)),this.turnIndex=0,this.combo=0,this.events=[],this.clean=0,this.boosted=0,this.bestDrift=0}ref(t){return this.profile[lt(se(t+or),0,Xo)]}curve(t){return this.k[lt(se(t+or),0,Xo)]}event(t,e){this.events.push({name:t,arg:e})}reset(){let t=this.you;t.x=0,t.vx=0,t.v=pt(11,t.v*.55),t.gear=ar(t.v),t.shift=0,t.steer=0,t.angle=0,t.wall=.25,t.kick=0,t.stun=.65,t.slip=0,t.p=_i(t.d,0,this.dir),this.event("reset",0)}drive(t,e,i){let{gas:n,turn:r,brake:o,boost:a,drift:l}=e,c=t.v,h=t.p.k;t.steer=li(t.steer,r,q(r)<q(t.steer)||r*t.steer<0?13.8:7.7,i);let f=l&&c>11&&(q(t.steer)>.21||q(h)>.007);t.drift=f,t.slip=li(t.slip,f?1:0,f?4.4:3.3,i);let d=t.slip;t.boost=a&&t.charge>(t.boost?0:.085)&&c>2&&t.stun<=0&&o<.25;let u=this.cars.some(A=>A!==t&&A.d-t.d>4.4&&A.d-t.d<35&&q(A.x-t.x)<1.84);t.draft=li(t.draft,u&&c>17?1:0,4,i);let p=this.ref(t.d+2);this.level===0&&!t.boost&&c>p*1.1&&n>.05&&(o=st(o,lt((c-p*1.1)*.72))),t.brake=o>.08||f,t.throttle=n;let x=(10.85-.105*c)*n*(1-.38*rt(52,60,c))-(.47+.00142*c*c);c<.25&&n<.02?x=-.1:x-=t.p.grade*7.4,t.boost?(x+=12.1,t.charge=st(0,t.charge-i*.225),this.boosted+=i):t.charge=pt(1,t.charge+i*(c>12?.012+.112*t.draft+.123*d:0)),x+=1.65*t.draft,x-=o*(n>0?24.6:17.7)+d*8.45+q(t.steer)*.74,t.stun>0&&(x=pt(x,-1.2)),!t.boost&&c>55.7&&(x-=(c-55.7)*.92),x-=t.water*c*c*33e-5,t.v=lt(c+x*i,0,69.25);let g=c*c*h/(1-h*t.x),m=(y4[this.level]+d*7.7)*(this.rain?.928:1)*(1-.068*t.water*rt(14,48,c)),v=[.48,.27,.105][this.level],b=t.steer*(17.4+pt(c*.31,13.8)),_=lt(g*v+b,-m,m),T=lt(_-g,-47,47)-.34*t.x+t.waterSide*c*c*32e-5,y=2.84-.65*d;t.vx+=(T-t.vx*y)*i,t.vx=lt(t.vx,-pt(c*.47,12.5),pt(c*.47,12.5)),t.turn=_;let M=lt(Math.atan2(t.vx,st(c,10))*.74+t.steer*.053+(t.steer*.24+lt(h*5,-.12,.12))*d,-.53,.53);t.angle=li(t.angle,M,7.4,i),t.nod=li(t.nod,lt(x*.002,-.047,.033),6.2,i),d>.46&&q(t.steer)>.25&&c>13&&t.wall===0?(this.drifted+=c*i,this.combo+=c*i):this.combo>0&&d<.32&&(this.combo>=14&&(this.event("drift",se(this.combo)),this.bestDrift=st(this.bestDrift,this.combo)),this.combo=0),this.maxSpeed=st(this.maxSpeed,t.v)}ai(t,e){let{id:i,v:n,d:r,x:o}=t,a=this.you,l=r-a.d,h=[.902,1.027,1.136][this.level]-(5-i)*.026+lt(-l*44e-5,-.061,.068)+.013*Z(r*.006+i),f=this.ref(r+3)*h,d=this.curve(r+pt(33,7+n*.68)),u=lt(d*111,-1,1),p=(i%2?1:-1)*(1.27+.68*Z(.0113*r+i*.244)),x=nt(p,2.12*u,.47)+.46*Z(r*.016+i*1.7);r<32&&(x=nt(t.id%2?2.08:-2.08,x,rt(1,32,r)));let g=null,m=1e5;for(let b of this.cars){if(t===b||b.stun>.28)continue;let _=o-b.x,T=b.d-r;if(T>0&&T<m&&q(_)<2.5&&(m=T,g=b),q(T)<6.7&&q(_)<2.95){let y=_===0?i%2?1:-1:Math.sign(_);x=b.x+y*2.97,q(_)<2.18&&(t.vx+=y*e*8)}}t.pass=st(0,t.pass-e),g&&m<22&&f>g.v+.52&&t.pass<=0&&r>4&&(t.side=g.x>.25?-1:g.x<-.25||i%2?1:-1,t.pass=1.6),t.pass>0&&(x=t.side*3.63),g&&m<9.5&&q(o-g.x)<2.11&&(f=pt(f,st(0,g.v+(m-6.07)*2.65))),x=lt(x,-4.08,4.08);let v=lt((f-n)*3.52,-15.94,(10.05-.112*n)*h*(1+.018*i));t.brake=v<-3,t.throttle=lt((v+3)/6),t.boost=l<-80&&v>3&&i>=3&&n>32,t.v=st(0,n+(v-t.water*n*n*33e-5)*e),t.vx=li(t.vx,lt((x-o)*2.35,-4.2,4.2),4.9,e)*pt(1,t.v*.15),t.turn=n*n*t.p.k,t.steer=lt(t.turn/27+t.vx*.13,-1,1),t.angle=li(t.angle,Math.atan2(t.vx,st(n,9))*.86+t.steer*.036,7.3,e),t.nod=li(t.nod,lt(v*.0017,-.043,.021),6,e)}tick(t,e){this.clock+=t;for(let n of this.cars){if(n.wall=st(0,n.wall-t),n.stun=st(0,n.stun-t),n.kick=li(n.kick,0,6,t),!n.done)n.id===0?this.drive(n,e,t):this.ai(n,t);else{let a=st(0,n.park-n.d);n.v=a<.055?0:st(0,n.v-pt(52,n.v*n.v/(2*a))*t);let l=rt(.27,.92,(n.d-Ti)/(n.park-Ti));n.vx=lt((nt(n.exitX,3.24,l)-n.x)*4.25,-5,5),n.angle*=.91,n.brake=!0,n.boost=!1,n.throttle=0,n.drift=!1,n.slip*=.96}n.x+=(n.vx+n.kick)*t;let r=5.16-q(Z(n.angle))*1.26;if(q(n.x)>r){let a=Math.sign(n.x);n.x=a*r,n.id===0&&n.v>2&&(n.wall<=0&&n.vx*a>.68?(n.v*=st(.36,.674-q(n.vx)*.032),n.kick=-a*6.75,n.stun=.244,this.event("wall",a),this.hits++,this.clean=0,this.combo=0):n.v=st(0,n.v-t*(11.9+q(n.vx)*1.27))),n.wall=.43,n.vx=pt(n.vx*a,0)*a}let o=n.v*t*(1-lt(q(n.vx)*.006,0,.23))/(1-lt(n.p.k*n.x,-.15,.15));n.d+=o,n.spin+=t*n.v/.372,!n.done&&n.d>=Ti&&(n.park=Ti+76-7.36*this.cars.filter(a=>a.done).length,n.exitX=n.x,n.done=this.clock-t*lt((n.d-Ti)/st(o,1e-5)),this.event("finish",n.id)),n.lean=li(n.lean,lt(n.turn*.0022,-.063,.063),6.7,t)}for(let n=0;n<this.cars.length;n++)for(let r=n+1;r<this.cars.length;r++){let o=this.cars[n],a=this.cars[r],l=a.d-o.d,c=a.x-o.x;if(q(l)>=4.62||q(c)>=2.037||o.done||a.done||o.stun>.3||a.stun>.3)continue;let h=n===0;if(4.62-q(l)<(2.037-q(c))*2.16){let f=l>0?o:a,d=l>0?a:o,u=st(0,f.v-d.v),p=4.62-q(l);f.d-=p*.6,d.d+=p*.4,f.v=st(0,f.v-u*.714),d.v+=u*.35,f.vx+=Math.sign(f.x-d.x)*pt(2,u*.33),h&&u>2.7&&o.wall<=0&&(this.event("hit",Math.sign(c)),o.wall=.34)}else{let f=Math.sign(c)||1,d=(2.037-q(c))*.5*f;o.x=lt(o.x-d,-5.11,5.11),a.x=lt(a.x+d,-5.11,5.11);let u=lt((o.vx-a.vx)*f*.71,0,4.2);o.vx-=u*f,a.vx+=u*f,h&&u>1.3&&o.wall<=0&&(this.event("hit",f),o.wall=.33)}}for(let n of this.cars){n.p=_i(n.d,n.x,this.dir),Ja(n,this.wet);let r=n.gear;b4(n,t),n.id===0&&n.gear>r&&this.event("shift",n.gear)}this.order.sort((n,r)=>n.done&&r.done?n.done-r.done:n.done?-1:r.done?1:r.d-n.d);let i=this.you;for(this.rank=this.order.indexOf(i)+1,this.trace.push(this.clock,i),this.splits.length<4&&i.d>=this.check[this.splits.length]&&(this.splits.push(this.clock),i.charge=pt(1,i.charge+.23),this.event("split",this.splits.length));this.turnIndex<this.turns.length&&i.d>this.turns[this.turnIndex].d+13;)this.turnIndex++;this.clean+=t}};$t();var Wv="https://raw.githubusercontent.com/n201n/fayfa-rush/8ea60c982c39f4776c7f1ee2fcf708970d41072d/assets/audio/load0.wav";var qv="https://raw.githubusercontent.com/n201n/fayfa-rush/8ea60c982c39f4776c7f1ee2fcf708970d41072d/assets/audio/load1.wav";var Xv="https://raw.githubusercontent.com/n201n/fayfa-rush/8ea60c982c39f4776c7f1ee2fcf708970d41072d/assets/audio/load2.wav";var Yv="https://raw.githubusercontent.com/n201n/fayfa-rush/8ea60c982c39f4776c7f1ee2fcf708970d41072d/assets/audio/load3.wav";var Zv="https://raw.githubusercontent.com/n201n/fayfa-rush/8ea60c982c39f4776c7f1ee2fcf708970d41072d/assets/audio/load4.wav";var jv="https://raw.githubusercontent.com/n201n/fayfa-rush/8ea60c982c39f4776c7f1ee2fcf708970d41072d/assets/audio/load5.wav";var $v="https://raw.githubusercontent.com/n201n/fayfa-rush/8ea60c982c39f4776c7f1ee2fcf708970d41072d/assets/audio/load6.wav";var Kv="https://raw.githubusercontent.com/n201n/fayfa-rush/8ea60c982c39f4776c7f1ee2fcf708970d41072d/assets/audio/load7.wav";var Jv="https://raw.githubusercontent.com/n201n/fayfa-rush/8ea60c982c39f4776c7f1ee2fcf708970d41072d/assets/audio/load8.wav";var Qv="https://raw.githubusercontent.com/n201n/fayfa-rush/8ea60c982c39f4776c7f1ee2fcf708970d41072d/assets/audio/load9.wav";var t2="https://raw.githubusercontent.com/n201n/fayfa-rush/8ea60c982c39f4776c7f1ee2fcf708970d41072d/assets/audio/coast0.wav";var e2="https://raw.githubusercontent.com/n201n/fayfa-rush/8ea60c982c39f4776c7f1ee2fcf708970d41072d/assets/audio/coast1.wav";var i2="https://raw.githubusercontent.com/n201n/fayfa-rush/8ea60c982c39f4776c7f1ee2fcf708970d41072d/assets/audio/coast2.wav";var n2="https://raw.githubusercontent.com/n201n/fayfa-rush/8ea60c982c39f4776c7f1ee2fcf708970d41072d/assets/audio/idle.wav";var s2="https://raw.githubusercontent.com/n201n/fayfa-rush/8ea60c982c39f4776c7f1ee2fcf708970d41072d/assets/audio/key.wav";var r2="https://raw.githubusercontent.com/n201n/fayfa-rush/8ea60c982c39f4776c7f1ee2fcf708970d41072d/assets/audio/intake.wav";var o2="https://raw.githubusercontent.com/n201n/fayfa-rush/8ea60c982c39f4776c7f1ee2fcf708970d41072d/assets/audio/freewheel.wav";var a2="https://raw.githubusercontent.com/n201n/fayfa-rush/8ea60c982c39f4776c7f1ee2fcf708970d41072d/assets/audio/roll.mp3";var l2="https://raw.githubusercontent.com/n201n/fayfa-rush/8ea60c982c39f4776c7f1ee2fcf708970d41072d/assets/audio/spray.wav";var c2="https://raw.githubusercontent.com/n201n/fayfa-rush/8ea60c982c39f4776c7f1ee2fcf708970d41072d/assets/audio/select.wav";var h2="https://raw.githubusercontent.com/n201n/fayfa-rush/8ea60c982c39f4776c7f1ee2fcf708970d41072d/assets/audio/clutch.wav";var u2="https://raw.githubusercontent.com/n201n/fayfa-rush/8ea60c982c39f4776c7f1ee2fcf708970d41072d/assets/audio/shift.wav";var f2="https://raw.githubusercontent.com/n201n/fayfa-rush/8ea60c982c39f4776c7f1ee2fcf708970d41072d/assets/audio/metal.wav";var d2="https://raw.githubusercontent.com/n201n/fayfa-rush/8ea60c982c39f4776c7f1ee2fcf708970d41072d/assets/audio/impact.wav";var p2="https://raw.githubusercontent.com/n201n/fayfa-rush/8ea60c982c39f4776c7f1ee2fcf708970d41072d/assets/audio/pool.wav";var m2="https://raw.githubusercontent.com/n201n/fayfa-rush/8ea60c982c39f4776c7f1ee2fcf708970d41072d/assets/audio/chirp.wav";var g2="https://raw.githubusercontent.com/n201n/fayfa-rush/8ea60c982c39f4776c7f1ee2fcf708970d41072d/assets/audio/skid.wav";var x2="https://raw.githubusercontent.com/n201n/fayfa-rush/8ea60c982c39f4776c7f1ee2fcf708970d41072d/assets/audio/air.mp3";var v2="https://raw.githubusercontent.com/n201n/fayfa-rush/8ea60c982c39f4776c7f1ee2fcf708970d41072d/assets/audio/canopy.mp3";var y2="https://raw.githubusercontent.com/n201n/fayfa-rush/8ea60c982c39f4776c7f1ee2fcf708970d41072d/assets/audio/wipe.wav";var b2="https://raw.githubusercontent.com/n201n/fayfa-rush/8ea60c982c39f4776c7f1ee2fcf708970d41072d/assets/audio/rainRoof.mp3";var _2="https://raw.githubusercontent.com/n201n/fayfa-rush/8ea60c982c39f4776c7f1ee2fcf708970d41072d/assets/audio/rainField.mp3";var w2={rainRoof:[b2,0],rainField:[_2,0],wipe:[y2,0],load0:[Wv,77.896844],load1:[qv,97.279412],load2:[Xv,113.173653],load3:[Yv,125.442478],load4:[Zv,153.349325],load5:[jv,165.238766],load6:[$v,191.764072],load7:[Kv,209.700428],load8:[Jv,236.866072],load9:[Qv,253.08949],coast0:[t2,74.050234],coast1:[e2,93.607264],coast2:[i2,112.789326],idle:[n2,46],key:[s2,0],intake:[r2,174],freewheel:[o2,164],roll:[a2,0],spray:[l2,0],select:[c2,0],clutch:[h2,0],shift:[u2,0],metal:[f2,0],impact:[d2,0],pool:[p2,0],chirp:[m2,0],skid:[g2,0],air:[x2,0],canopy:[v2,0]};Oo();var gl={},w4;function S2(){return w4??=(async()=>{try{let s=new OfflineAudioContext(2,32,44100);await Promise.all(Object.entries(w2).map(async([t,[e,i]])=>{let n=await Fr(e);gl[t]={clip:await s.decodeAudioData(n.buffer.slice(0)),hz:i}}))}catch(s){console.warn("Audio decoding unavailable",s.message)}})()}var h0=[0,...Yr],c0=(s,t)=>lt(s*264/h0[t],42,271),Tu=class{constructor(t){this.entry=t,this.muted=!1,this.volume=.8,this.ready=!1,this.random=Zt(7791),this.reset(),this.lastParam=-1,this.far=1}reset(){this.freq=46,this.gear=1,this.cut=0,this.engage=0,this.load=.1,this.lastSplash=-1,this.ignition=-20,this.wet=.2,this.lastBrake=!1,this.lastBoost=!1,this.lastSlide=0,this.lastCar=null,this.lastLoad=0,this.lastRelease=-1}start(){if(!(this.muted||!gl.idle)){if(this.entry){this.ready||(this.entry.onContext=t=>this.connect(t)),this.entry.wake();return}this.ready||this.connect(new AudioContext({latencyHint:"interactive"}))}}connect(t){if(!this.ready)try{this.ctx=t,this.master=t.createGain(),this.master.gain.value=this.muted?0:this.volume*.635;let e=t.createDynamicsCompressor();e.threshold.value=-9,e.knee.value=7,e.ratio.value=8,e.attack.value=.004,e.release.value=.157,this.monitor=t.createGain(),this.output=e,this.master.connect(e),e.connect(this.monitor),this.monitor.connect(t.destination),this.bus=this.gain(0),this.amb=this.gain(0),this.drive=this.filter("lowpass",14500,.56,this.bus),this.low=this.filter("lowshelf",212,.69,this.drive),this.low.gain.value=2.1,this.edge=this.filter("peaking",1320,.79,this.low),this.edge.gain.value=-1.35,this.motor=this.gain(.953,this.edge),this.air=this.loop("air",this.amb),this.field=this.loop("rainField",this.amb),this.roof=this.loop("rainRoof",this.amb),this.birds=this.loop("canopy",this.amb),this.rumble=this.loop("roll",this.drive),this.spray=[this.loop("spray",this.drive,-.74,.13),this.loop("spray",this.drive,.74,.44)],this.skid=this.loop("skid",this.drive),this.supercharger=this.loop("intake",this.drive,.16,.22),this.rpm=t.createConstantSource(),this.rpm.offset.value=46,this.layers=Array.from({length:10},(i,n)=>this.loop("load"+n,this.motor,0,0,!0)),this.decel=Array.from({length:3},(i,n)=>this.loop("coast"+n,this.motor,0,0,!0)),this.idle=this.loop("idle",this.motor),this.block=this.loop("intake",this.motor,-.14,.147),this.off=this.loop("freewheel",this.motor,.07,.36),this.rpm.start(),this.others=Array.from({length:5},(i,n)=>{let r=this.filter("lowpass",3900,.68,this.drive),o=t.createStereoPanner();return o.connect(r),{f:r,pan:o,main:this.loop("load"+[5,4,7,3,6][n],o,0,.11*n),bass:this.loop("idle",o,0,.19*n)}}),this.returns=[[-.67,.046,.14,2650],[.79,.073,.13,2110],[-.25,.16,.067,1830]].map(([i,n,r,o])=>{let a=t.createStereoPanner();a.pan.value=i,a.connect(this.drive);let l=this.gain(r,a),c=this.filter("lowpass",o,.64,l),h=t.createDelay(.4);return h.delayTime.value=n,h.connect(c),this.motor.connect(h),l.gain}),this.ready=!0,this.entry&&(this.entry.onContext=null)}catch(e){console.warn("Audio disabled",e.message)}}gain(t,e=this.master){let i=this.ctx.createGain();return i.gain.value=t,i.connect(e),i}filter(t,e,i,n){let r=this.ctx.createBiquadFilter();return r.type=t,r.frequency.value=e,r.Q.value=i,r.connect(n),r}loop(t,e,i=0,n=0,r=!1){let o=this.ctx,a=this.gain(0,e),l=o.createBufferSource(),{clip:c,hz:h}=gl[t];if(l.buffer=c,l.loop=!0,i){let f=o.createStereoPanner();f.pan.value=i,f.connect(a),l.connect(f)}else l.connect(a);if(r){l.playbackRate.value=0;let f=this.gain(1/h,l.playbackRate);this.rpm.connect(f)}return l.start(o.currentTime,n),{g:a.gain,f:l.playbackRate,hz:h}}set(t,e,i=.038){t.setTargetAtTime(e,this.ctx.currentTime,i)}mix(t,e,i=1,n=.038){this.set(t.g,e,n),this.set(t.f,i,n)}play(t,e,i=1,n=0,r=this.drive,o=0){if(!this.ready||this.muted||!gl[t])return;let a=this.ctx,l=this.gain(e,r),c=a.createBufferSource(),h;c.buffer=gl[t].clip,c.playbackRate.value=i,n?(h=a.createStereoPanner(),h.pan.value=lt(n,-1,1),h.connect(l),c.connect(h)):c.connect(l),c.start(a.currentTime+o),c.onended=()=>{c.disconnect(),l.disconnect(),h?.disconnect()}}tick(){this.play("select",.19,1.25+this.random()*.1,0,this.master)}event(t,e){if(!this.ready||this.muted)return;let i=this.random();t==="wall"||t==="hit"?(this.play("metal",.97,.74+.22*i,(e||0)*.59),this.play("impact",t==="wall"?.95:.54,1+i*.38,(e||0)*.4)):t==="wipe"?this.play("wipe",.345,1,.1):t==="begin"?(this.reset(),this.ignition=this.ctx.currentTime,this.play("key",.65,1.08,0,this.drive)):t==="go"?this.play("clutch",.49,.96):t==="count"&&this.play("select",.265,1.13)}bands(t,e,i){let n=0;for(;n+1<t.length&&e>t[n+1].hz;)n++;let r=n+1<t.length?rt(t[n].hz,t[n+1].hz,e):0;for(let o=0;o<t.length;o++){let a=o===n?ft(r*Rt*.5):o===n+1?Z(r*Rt*.5):0;this.set(t[o].g,a*i,.018)}}rivals(t,e){for(let i=0;i<5;i++){let n=this.others[i],r=t.cars[i+1];if(!r||q(r.d-e.d)>74){this.set(n.main.g,0),this.set(n.bass.g,0);continue}let o=(r.x||0)-(e.x||0),a=r.d-e.d,l=Math.hypot(o,a,2.8),c=lt(344/(344+(r.v-e.v)*a/l),.76,1.31),h=c0(r.v,r.gear||ar(r.v))*c*(.941+i*.031),f=(1-rt(30,74,l))*.424/(1+l*.18);this.set(n.pan.pan,o/l*.94),this.set(n.f.frequency,1280+4800/(1+.087*l)*(a>0?1:.61)),this.mix(n.main,f*rt(0,7,r.v)*(r.brake?.46:.78+.22*(r.throttle??1)),lt(h/n.main.hz,.54,1.81)),this.mix(n.bass,f*.65*(1-rt(.5,10,r.v)),.81+i*.067+pt(.37,r.v*.04))}}update(t,e,i,n,r,o=0,a=7,l=1,c=0){if(!this.ready)return;let h=this.ctx.currentTime;if(h-this.lastParam<.005)return;r=lt(h-this.lastParam,.001,.1),this.lastParam=h,this.set(this.master.gain,this.muted?0:this.volume*.635,.014);let f=t&&i&&!n,d=1/(1+st(0,a-7)*.064);this.set(this.bus.gain,f?d:0,.042),this.set(this.amb.gain,n?0:1,.25);let u=f?t.you.v:0,p=rt(1,69,u);this.mix(this.air,.059+.086*p,1+p*.41),this.mix(this.birds,.039*(1-rt(0,19,u))*(1-c),1);let x=f&&o===5;if(this.mix(this.field,c*(x?.079:.306+.071*p),1,.23),this.mix(this.roof,x?c*(.29+p*.21):0,1+.114*p,.12),!f||this.muted)return;let g=t.you,m=g.v,v=g.slip||0,b=lt(e.gas||0),_=+!!g.brake,T=t.clock===0,y=this.lastCar!==g||q(this.prevD-g.d)>8;y&&(this.gear=g.gear||ar(m),this.freq=c0(m,this.gear),this.cut=0,this.lastCar=g,this.prevDist=a),this.prevD=g.d;let M=Z(h*12.71)*.53+Z(h*29.04)*.32+Z(h*53.45)*.15,A=lt((a-this.prevDist)/r,-66,66);this.prevDist=a,this.far=li(this.far,344/(344+A),16,r);let S=o===5||o===2,w=o===4,E=this.gear;if(this.cut=st(0,this.cut-r),g.gear?E=g.gear:(m>=h0[E]-.03&&E<6&&!this.cut&&E++,m<h0[E-1]*.917&&E>1&&!this.cut&&E--),E!==this.gear){let yt=E>this.gear;this.cut=yt?.129:.094,this.play("clutch",yt?.242:.196,.88+this.random()*.23),this.play("shift",yt?.194:.138,1.49+this.random()*.21,.12,this.drive,.043),this.gear=E}let C=rt(.43,1.38,h-this.ignition),R=45.7+M*.62+Z(h*4)*.57,P=T?R+C*b*(121+M*6):st(R,c0(m,E)+v*13+b*lt(1-m/8)*42);b&&m<3&&this.freq>124&&(P=st(P,125)),!y&&this.lastLoad>.58&&b<.32&&m>19&&h-this.lastRelease>.42&&(this.play("intake",.117+rt(19,49,m)*.079,1.24+this.random()*.12,-.09,this.motor),this.lastRelease=h),this.lastLoad=b;let D=(T?b:b*(1-.55*_))*(1-.97*rt(.018,.072,this.cut));this.load=li(this.load,D,D>this.load?14:29,r),this.freq=li(this.freq,pt(273,P),this.cut>0?29:b?15:9.2,r);let k=(this.freq+M*(.35+.74*this.load))*this.far,O=rt(44,83,this.freq),z=(.37+.63*this.load)*O;this.set(this.rpm.offset,k,.015),this.set(this.drive.frequency,nt(o===5?3260:S?5210:w?13e3:15300,2150,1-d),.09),this.set(this.low.gain,o===5?3.41:S?2.77:1.96,.12),this.mix(this.idle,C*(1-rt(43,86,this.freq))*.65,lt(k/46,.8,1.64)),this.bands(this.layers,k,z*(.672+.064*O+.11*+!!g.boost)*(S?.75:w?.728:1)),this.bands(this.decel,k,(1-this.load)*O*.57*(1-.82*rt(111,202,k))),this.mix(this.off,(1-this.load)*O*(.25+.36*rt(90,184,k)),lt(k/164,.55,1.49)),this.mix(this.block,z*(S?.45:.301),lt(k/174,.64,1.71)),this.mix(this.supercharger,g.boost?.25:0,lt(k/156,1,1.78));let W=g.water||0,F=g.waterSide||0;this.wet=li(this.wet,W,37,r);let V=rt(.7,24,m),it=(t.rain?.169:.096)+p*.105+v*.084;this.mix(this.rumble,Math.sqrt(lt(m/46))*(S?.44:w?.65:.43),.59+.014*m);for(let yt=0;yt<2;yt++){let mt=lt(W+(yt-.5)*F),gt=l<0?yt===0:yt===1;this.mix(this.spray[yt],V*(it+.25*mt)*(S?.62:w?gt?1.95:1.19:1),.72+.007*m+.065*yt,.029)}m>5&&W>.33&&W-this.wet>.074&&h-this.lastSplash>.24&&(this.play("pool",(.101+.18*W)*V*(w?1.72:1),1.09+this.random()*.33+m*.011,F*.82),this.lastSplash=h);let Q=rt(.75,1.44,q(g.turn||0)/22)*.22+_*.084;this.mix(this.skid,(Q+v*.45)*V*(1-.64*W),.77+.082*v+.108*p+.027*M),v>.34&&this.lastSlide<=.34&&m>13&&this.play("chirp",.26,.78+.14*this.random(),-(g.steer||0)*.63),this.lastSlide=v;let tt=(g.x||0)*.011,j=g.dir||1,B=Math.round(fn(g.d,j)),X=Qs[j>0?0:1][B]||0,ht=Qs[j>0?1:0][B]||0;this.set(this.returns[0],.098+X*.179-tt,.138),this.set(this.returns[1],.092+ht*.182+tt,.138),this.set(this.returns[2],.043+.051*(X+ht),.4),this.rivals(t,g)}};function M2(s=window){let t={ctx:null,muted:!1,wake:e};try{t.muted=JSON.parse(s.localStorage.getItem("fayfa-rush-1:settings"))?.audio===0}catch{}function e(){if(!(t.muted||s.document.hidden))try{let i=t.ctx??=new s.AudioContext({latencyHint:"interactive"});(i.state==="suspended"||i.state==="interrupted")&&i.resume().catch(()=>{}),t.onContext&&t.onContext(i)}catch{}}for(let i of["pointerdown","pointerup","touchend","click","keydown"])s.addEventListener(i,()=>{(t.ctx?.state!=="running"||t.onContext)&&e()},{capture:!0,passive:!0});return t}$t();var f0=24,Au=16,xl=512,vl=class{constructor(t){this.count=t.cars.length,this.dir=t.dir,this.rain=t.rain,this.pages=[],this.num=0,this.last=0,this.shots=[],this.write(t)}write(t){if(this.last=t.clock,this.num*5>se(t.clock*120))return;let e=wt(this.num/xl),i=this.num%xl*this.count*Au,n=this.pages[e]||(this.pages[e]=new Float32Array(xl*this.count*Au));for(let r of t.cars)n[i++]=r.d,n[i++]=r.x,n[i++]=r.v,n[i++]=r.angle,n[i++]=r.steer,n[i++]=r.lean,n[i++]=r.nod,n[i++]=r.spin,n[i++]=r.slip,n[i++]=r.boost?2:r.brake?1:0,n[i++]=r.charge,n[i++]=r.draft,n[i++]=r.gear,n[i++]=r.throttle,n[i++]=r.vx,n[i++]=r.turn;this.num++}get(t,e=0){let i=lt(t,0,this.num-1),n=wt(i/xl),r=(i%xl*this.count+e)*Au;return this.pages[n].subarray(r,r+Au)}timeAt(t){let e=0,i=this.num-1;for(;i>e;){let n=e+i>>1;this.get(n)[0]<t?e=n+1:i=n}return e/f0}populate(t,e){let i=e*f0,n=wt(i);i-=n;for(let r of t.cars){let o=this.get(n,r.id),a=this.get(n+1,r.id);r.d=nt(o[0],a[0],i),r.x=nt(o[1],a[1],i),r.v=nt(o[2],a[2],i),r.angle=nt(o[3],a[3],i),r.steer=nt(o[4],a[4],i),r.lean=nt(o[5],a[5],i),r.nod=nt(o[6],a[6],i),r.spin=nt(o[7],a[7],i),r.slip=nt(o[8],a[8],i),r.boost=o[9]===2,r.brake=o[9]===1,r.charge=nt(o[10],a[10],i),r.draft=nt(o[11],a[11],i),r.gear=o[12],r.throttle=nt(o[13],a[13],i),r.vx=nt(o[14],a[14],i),r.turn=nt(o[15],a[15],i),r.p=_i(r.d,r.x,t.dir),Ja(r,t.wet)}t.clock=e}};function S4(s,t){let e=s.you,i=e.x,n=s.curve(e.d+.245*e.v),r=e.v,o=lt(n*75,-1,1)*2.5,a=(r*r*n*.73+(o-i)*5.6-e.vx*1.6)/26,l=s.cars.find(c=>c!==e&&c.d-e.d<pt(15,e.v*.46)&&c.d>e.d&&q(c.x-i)<2.6);l&&(a+=(l.x>0?-1:1)*.62),t.turn=lt(a,-1,1),t.drift=q(n)>.014&&q(a)>.29&&r>25,t.boost=e.charge>.14&&r>24&&s.ref(e.d+38)>46,t.brake=+(r>s.ref(e.d+5)*1.113),t.gas=1-t.brake}function T2(s=1,t=!1){let e=new Zr(s,!1,1,t),i=new vl(e),n=Su();for(;!e.you.done&&e.clock<240;){S4(e,n);for(let r=0;r<4&&!e.you.done;r++)e.tick(1/120,n),i.write(e);e.events.length=0}return i}var u0=[[1913,5.82,8],[196,4.27,15],[605,3.26,2],[724,3.31,14],[1013,4.28,4],[1627,4.57,5],[2715,5.49,9],[2563,3.95,6],[3178,5.03,0],[3860,5.24,1],[3166,4.51,3],[4716,3.67,14],[4828,3.8,2],[5890,5.33,4],[6810,4.55,7]],Eu=class{constructor(t,e=!1){if(this.film=t,this.preview=e,this.time=0,this.playing=!0,this.style=0,this.hide=!1,this.scene=new Zr(t.dir,t.count===1,1,t.rain),this.clips=[],e){let i=0,n=t.dir===1?u0:[u0[0],...u0.slice(1).reverse()];for(let[r,o,a]of n){let l=t.dir===1?r-ns:ss-r,c=lt(t.timeAt(l)-o*.5,0,st(0,t.last-o));this.clips.push({t:i,dt:o,from:c,cam:a}),i+=o}this.duration=i}else{let i=[1,15,4,14,0,6,2,7,5,15,0,3];this.duration=t.last;for(let n=0,r=0;n<t.last;r++){let o=pt([5.5,6.5,5.75,4.5][r%4],t.last-n);this.clips.push({t:n,dt:o,from:n,cam:i[r%i.length]}),n+=o}}this.seek(0)}seek(t){this.time=lt(t,0,this.duration);let e=this.clips.find(n=>this.time<n.t+n.dt)||this.clips.at(-1),i=this.time-e.t;this.clip=e,this.fraction=i/e.dt,this.film.populate(this.scene,e.from+i)}tick(t){this.playing&&(this.time+t>=this.duration?this.preview?this.seek(0):(this.seek(this.duration),this.playing=!1):this.seek(this.time+t))}view(){return this.style===0?this.clip.cam>=10?this.clip.cam-10:-1:this.style>=5?[4,5,2,0][this.style-5]:-1}camera(t){let{scene:e,clip:i,fraction:n,film:r}=this,o=e.you,a=o.p,l=H(a.x,a.y+.79,a.z),c=e.dir,h=this.style===0?i.cam:[0,1,4,6,7][this.style],f=c,d=(_,T=0,y=0)=>{let M=_i(_,T,c);return H(M.x,M.y+y,M.z)},u=a.yaw,p=47,x=0,g=r.get(se((i.from+i.dt*.5)*f0))[0],m=d(g),v=H(),b=t.aspect<1.2;switch(h){case 0:{let _=u-.24*Z(this.time*.62);v.set(a.x-7.35*Z(_),a.y+2.12-7.35*a.grade,a.z+7.35*ft(_)),l.y+=.44,p=49;break}case 1:{let _=this.style?Z(this.time*.58):-.91;v=d(o.d-5.77,lt(o.x+_*3.78,-4.92,4.92),1.39+.207*ft(this.time)),l.y+=.14,p=41;break}case 2:{v=d(o.d+7.36,lt(o.x+f*(1.52+1.83*n),-4.8,4.8),1.035+.44*n),p=34.7+n*4.2;break}case 3:{let _=_i(g,0,c),T=_.yaw+Rt*.54+n*.48,y=92+23*n;v.set(m.x+Z(T)*y,m.y+127-53*n,m.z-ft(T)*y),v.lerp(d(o.d),.27),v.y+=28,l.lerp(m,.63),l.y-=7,p=61;break}case 4:{v=d(o.d-52,0,39),l.copy(d(o.d+12,0,1)),p=57;break}case 5:{let _=_i(g,0,c),T=_.k>0?-1:1,y=_.yaw+T*(Rt*.5+nt(.76,-.76,n));v.set(_.x+Z(y)*54,_.y+25+21*n,_.z-ft(y)*54),l.lerp(m,.21),p=42;break}case 6:{v=d(o.d+12.5,-3.6,5.17),l.y+=.25,p=37;break}case 8:case 9:{let _=h===8,T=Gt(_?1913:2715),y=(_?nt(155,178,n):nt(118,96,n))*Es,M=_?nt(258,142,n):nt(177,115,n),A=_?nt(219,108,n):nt(112,70,n);v.set(T.x-M*Z(y),T.y+A,T.z+M*ft(y)),l.lerp(H(T.x,T.y+(_?3:0),T.z),_?.931:.863),p=_?nt(47,53,n):nt(55,48,n);break}case 7:{v=d(g,5.76,3.17);let _=v.distanceTo(l);p=lt(498/(_+2),11.4,64),l.y+=pt(1,_*.011);break}}if(h===3||h===4||h===5||h===8||h===9){let _=$e(v.x,v.z)+11-v.y;_>0&&(v.y+=_);for(let T=1;T<=5;T++){let y=T/6,M=v.clone().lerp(l,y),A=$e(M.x,M.z)+2-M.y;A>0&&(v.y+=A/(1-y))}}if(h<3||h===6||h===7){for(let _ of e.cars)if(_!==o&&q(_.d-o.d)<17){let T=v.distanceTo(H(_.p.x,_.p.y+1,_.p.z));T<5&&(v.y+=2.7*rt(5,1.6,T))}}return t.position.copy(v),t.lookAt(l),t.rotateZ(x),t.fov=b?pt(98,p*1.58):p,H(a.x,a.y,a.z)}};$t();var Yo=s=>document.getElementById(s),M4={lens:[["Deep focus","Portrait","Close-up"],["عمق كامل","عزل الخلفية","مقرّب"]],mode:[["Orbit","At the wheel","Top down","Race camera"],["دوران","قرب العجلة","من الأعلى","كاميرا السباق"]],indirect:[["Bounce off","Bounce on"],["إضاءة مرتدة معطلة","إضاءة مرتدة مفعّلة"]]},Cu=class{constructor(t){this.g=t,this.prev=t.state,this.panel=t.panel,this.pointers=new Map,this.mode=0,this.lens=0,this.exposure=0,this.initialGI=St.uGI.value,this.indirect=+(this.initialGI>0),this.sky=t.s.weather,this.highRes=!1,this.allow4K=t.renderer.capabilities.maxTextureSize>=3840&&!t.touch;let e=t.cam;this.shot={position:e.position.clone(),orient:e.quaternion.clone(),fov:e.fov,visible:t.car.g.visible,seat:t.cabin.g.visible,eye:St.uSeatLook.value.clone()},this.reset()}reset(){let t=this.mode===0,e=this.mode===1;this.yaw=t?.63:e?1.13:0,this.pitch=t?.18:e?-.074:1.545,this.dist=t?6.76:e?3.59:14.2,this.focusHeight=e?.542:.787,this.refresh()}refresh(){for(let e of["mode","indirect","lens"]){let i=Yo("picture-"+e);i.textContent=M4[e][this.g.s.ar][this[e]],i.dataset.active=String(+!!this[e])}Yo("picture-sky").textContent=this.g.ui.choice("weather",this.sky),Yo("picture-sky").dataset.active=String(+(this.g.s.weather!==this.sky));let t=Yo("picture-resolution");t.hidden=!this.allow4K,t.textContent=this.highRes?"4K PNG":this.g.s.ar?"حجم الشاشة":"Screen PNG",t.dataset.active=String(+this.highRes),Yo("picture-indirect").hidden=!this.g.bounce.active,Yo("picture-exp").textContent=(this.exposure>=0?"+":"")+this.exposure.toFixed(2)+" EV"}action(t,e){t==="mode"?(this.mode=(this.mode+1)%(this.prev==="result"?3:4),this.reset()):t==="indirect"&&this.g.bounce.active?(this.indirect=1-this.indirect,St.uGI.value=this.initialGI*this.indirect,this.g.ref.prev.y=-1e5):t==="sky"?(this.sky=(this.sky+1)%as.length,this.g.changeLight(this.sky),St.uGI.value=this.initialGI*this.indirect,this.g.cabin.lastDraw=-1e3):t==="resolution"&&this.allow4K?this.highRes=!this.highRes:t==="lens"?this.lens=(this.lens+1)%3:t==="exp"&&(this.exposure=lt(this.exposure+.25*e,-2,2)),this.refresh()}pointerDown(t){this.pointers.set(t.pointerId,{x:t.clientX,y:t.clientY})}pointerMove(t){let e=this.pointers.get(t.pointerId);if(!e)return;let i=t.clientX-e.x,n=t.clientY-e.y;if(!(i===0&&n===0)){if(this.move(),this.pointers.size===1)this.yaw+=i*.008,this.pitch=lt(this.pitch+n*.008,-.113,1.555);else{let r=Array.from(this.pointers.values()).find(l=>l!==e),o=Math.hypot(e.x-r.x,e.y-r.y),a=Math.hypot(t.clientX-r.x,t.clientY-r.y);this.dist=lt(this.dist*st(14,o)/st(14,a),2.93,24)}this.pointerDown(t)}}move(){(this.mode===3||this.mode===2)&&(this.mode===3?(this.mode=0,this.reset()):(this.mode=0,this.refresh()))}place(t,e,i,n,r){let o=this.g,a=o.keys,l=+a.has("ArrowRight")-+a.has("ArrowLeft"),c=+a.has("ArrowUp")-+a.has("ArrowDown"),h=+a.has("KeyS")-+a.has("KeyW");(l||c||h)&&this.move(),this.yaw+=l*n*1.48,this.pitch=lt(this.pitch+c*n,-.113,1.555),this.dist=lt(this.dist+h*n*5,2.93,24);let f=H(e.x,e.y+this.focusHeight,e.z);if(o.car.g.visible=!0,this.mode===3){let x=this.shot;t.position.copy(x.position),t.quaternion.copy(x.orient),t.fov=x.fov,o.car.g.visible=x.visible,x.seat&&(o.cabin.g.visible=!0,St.uSeat.value=1,St.uSeatLook.value.copy(x.eye))}else{let x=this.dist*ft(this.pitch),g=e.yaw+this.yaw;t.position.set(f.x-Z(g)*x,f.y+this.dist*Z(this.pitch)-e.grade*x*ft(this.yaw)-e.bank*x*Z(this.yaw),f.z+ft(g)*x);let m=ze(t.position.x,t.position.z),v=$e(t.position.x,t.position.z)+.287;if(m.d<=6.08)v=st(v,m.y+.208);else if(m.d<18){let _=$e(t.position.x-Z(g)*3,t.position.z+ft(g)*3)>m.y+.89?4.1:1.44;v=st(v,m.y+_)}t.position.y=st(v,t.position.y),t.lookAt(f),t.fov=r?72:this.mode===1?44:45}o.followAt=f;let u=t.position.distanceTo(f)-(this.mode===2?.4:1.62),p=this.film?this.film.view():o.s.view;this.mode===3&&(u=p===5?.684:p===4?1.57:p>=2?16:u),St.uFocus.value.set(st(.53,u),[0,.009,.022][this.lens],2**this.exposure)}restore(){this.sky!==this.g.s.weather&&(this.g.changeLight(this.g.s.weather),this.g.cabin.lastDraw=-1e3),St.uGI.value=this.initialGI,St.uFocus.value.set(0,0,1),this.g.ref.prev.y=-1e5,this.g.cabin.g.visible=!1,this.g.car.g.visible=!0}};fe();$t();$t();var d0=[{x:.312,y:-.53,r0:.139,r1:.788,rest:.096,swing:1.646},{x:1.018,y:-.53,r0:.124,r1:.703,rest:.102,swing:1.564}],p0=1.31,A2=Math.hypot(1,p0),Zo=1.142,yl=.569,m0=(s,t)=>{if(t<0||t>=Zo)return s.rest;let e=lt(t<=yl?t/yl:(Zo-t)/(Zo-yl));return s.rest+s.swing*.5*(1-ft(Rt*e))};function E2(s,t,e,i,n=.009){for(let r of d0){let o=r.x-s,a=t-r.y,l=Math.hypot(o,a);if(l<r.r0-n||l>r.r1+n)continue;let c=m0(r,e),h=m0(r,i),f=Math.min(c,h),d=e<=yl&&i>=yl?r.rest+r.swing:Math.max(c,h),u=Math.atan2(a,o);if(u>=f-n/l&&u<=d+n/l)return!0}return!1}var Ru=class{constructor(t,e,i){let n=i.black,r=i.metal,o=i.silver;this.blades=d0.map(a=>{let l=Ae(t,e+a.x,1.174+a.y/A2,-.714+p0*a.y/A2);l.rotation.x=Math.atan(p0);let c=Ae(l),h=(a.r0+a.r1)/2;rr(c,r,H(0,0,-.023),H(0,0,.003),.023,.021,14),rr(c,n,H(0,0,-.02),H(0,0,-.029),.015,.015,12),oi(c,r,[[0,0,-.014],[-.105,-.013,-.026],[-h*.47,-.029,-.041],[-h*.89,-.021,-.047],[-h,.001,-.028]],.008),oi(c,n,[[-a.r0,0,0],[-h,0,-.002],[-a.r1,.001,0]],.0066),oi(c,r,[[-a.r0-.006,0,-.009],[-h,0,-.021],[-a.r1+.005,0,-.009]],.0055),We(c,r,-h,0,-.024,.077,.019,.028,.004);for(let f of[-1,1]){let d=f*(a.r1-a.r0);oi(c,r,[[-h,0,-.027],[-h+d*.145,0,-.023],[-h+d*.296,0,-.006]],.0031),We(c,n,-h+d*.346,0,-.006,.03,.014,.009,.003)}return rr(c,o,H(-h,0,-.045),H(-h,0,-.049),.0053,.0047,8),Us(c),c}),this.pose(-1)}pose(t){this.blades.forEach((e,i)=>e.rotation.z=-m0(d0[i],t))}};fe();$t();var C2=(s,t,e)=>H(s*.001,t*.001,e*.001);function g0(s,t,e,i=14){let n=[],r=[],o=[],a=e.map(([f,d,u])=>C2(f,d,u)),l=new En(a),c=(e.length-1)*4,h=l.computeFrenetFrames(c,!1);for(let f=0;f<=c;f++){let d=f/c,u=l.getPointAt(d),p=d*(e.length-1),x=Math.min(Math.floor(p),e.length-2),g=e[x][3]+(p-x)*(e[x+1][3]-e[x][3]);for(let m=0;m<i;m++){let v=m*Ut/i,b=u.clone().addScaledVector(h.normals[f],.001*g*Z(v)).addScaledVector(h.binormals[f],.001*g*ft(v));n.push(b.x,b.y,b.z),o.push(m/i,d);let _=f*i+m,T=f*i+(m+1)%i;f&&r.push(_-i,T-i,_,T-i,T,_)}}return Ce(s,un(n,r,null,o),t)}function lr(s,t,e,i=!1){let n=[],r=[],o=[];for(let[l,[c,h,f,d,u,p=0]]of e.entries())for(let x=0;x<36;x++){let g=x*Ut/36,m=Math.sign(Z(g))*Math.abs(Z(g))**.79,v=Math.sign(ft(g))*Math.abs(ft(g))**.79,b=d*m,_=u*v,T=(c+ft(p)*b+Z(p)*_)*.001,y=(h-Z(p)*b+ft(p)*_)*.001,M=f*.001;n.push(T,i?M:y,i?y:M),o.push(x/36,l/(e.length-1));let A=l*36+x,S=l*36+(x+1)%36;l&&r.push(A-36,S-36,A,S-36,S,A)}Ce(s,un(n,r,null,o),t)}function T4(s,t,e){let{fabric:i,knit:n,hide:r,grip:o,signal:a,piping:l}=e,c=Ae(s);c.rotation.z=.336*t;let h=Ae(c,t*.179,0,0);h.scale.x=t;function f(d,u,p){oi(h,d,u.map(x=>x.map(g=>g*.001)),p*.001,4)}lr(h,i,[[24,1,-7,2,28],[25,1,2,7,41,.06],[20,2,13,14,44,.09],[17,3,23,20,45,.07],[15,2,31,25,46,.06],[16,1,39,27,45,.02],[18,-2,51,27,43,-.05],[20,-8,61,24,40,-.1],[21,-15,76,21,35,-.13],[20,-19,93,21,34,-.12],[17,-20,106,17,29,-.11]]);for(let d=0;d<4;d++){let u=[35,12,-10,-31][d],p=[11.8,12.1,11.25,10.6][d],x=[1.02,1,.95,.82][d],g=-(u*u)/360,m=[[24+g,u-3,29,p*.75],[30+g,u,14,p],[30+g,u,1,p],[24+g,u,-18*x,p*.94],[9+g,u-1,-28*x,p*.9],[-11+g,u+1,-28*x,p*.83],[-21+g,u+3,-18*x,p*.78],[-22+g,u+6,-14*x,.21]];g0(h,d===0?i:n,m);let v=[[34+g,u-4,30],[41+g,u-2,14],[41+g,u,1],[36+g,u,-14],[30+g,u,-22]];f(d===0||d===3?a:o,v,d===0?1.84:1.2),d<3&&f(r,[[31+g,u-10,24],[36+g,u-10,14],[36+g,u-11,1],[31+g,u-11,-12]],1.39)}g0(h,n,[[14,5,52,15],[1,18,39,18],[-13,27,31,16.7],[-24,37,22,15.4],[-31,53,11,13.6],[-30,65,6,11],[-29,71,8,3]]),g0(h,r,[[-28,44,22,4.5],[-32,54,19,7.8],[-32,64,14,6.3],[-30,68,12,.5]]),f(a,[[7,37,45],[-7,39,40],[-18,46,34],[-24,52,27],[-26,62,20]],1.4),f(l,[[1,39,32],[-13,46,27],[-18,56,25],[-20,62,16]],.89);for(let d=0;d<3;d++){let u=d*7.4;f(o,[[31,33-u,19],[37,28-u,28],[40,23-u,38],[42,14-u,51]],2.31)}return f(a,[[20,47,17],[24,47,30],[27,45,41],[25,40,52],[26,33,62],[28,22,73]],2.18),f(l,[[24,39,31],[29,39,41],[33,34,52],[36,25,62],[36,13,74]],.94),lr(h,r,[[21,-13,65,23.1,38.4,-.15],[21,-13,68,26.4,41.8,-.17],[22,-17,83,25,38,-.17],[21,-19,102,26,38,-.13]]),lr(h,a,[[21,-15,72,27,41,-.15],[21,-15,75.5,26.56,41,-.15]]),lr(h,n,[[21,-18,94,27,39,-.16],[21,-19,99,28,39,-.14],[18,-20,108,22,34,-.09]]),Us(h),{g:h,side:t,grasp:C2(20,-17,86),local:H(),arm:null}}var Iu=class{constructor(t,e,i){this.hub=e,this.hands=[-1,1].map(n=>{let r=T4(e,n,i),o=Ae(t);return lr(o,i.fabric,[[0,0,-31,18,23],[0,0,23,24,30],[0,0,48,30,34],[0,0,69,34,39],[0,0,87,36,42],[0,0,113,35,38],[0,0,156,42,44],[1,0,183,42,44],[1,0,201,46,51],[0,0,226,46,51],[0,0,361,49,55],[0,0,403,48,54],[0,0,442,53,55],[0,0,478,55,57],[0,0,550,57,58],[0,0,776,58,60],[0,0,1e3,59,62]],!0),lr(o,i.knit,[[0,0,89,38,43],[0,0,185,45,47]],!0),lr(o,i.signal,[[0,0,142,43,45.3],[0,0,151,44,46]],!0),lr(o,i.piping,[[0,0,158,44,46.2],[0,0,165,44,46.6]],!0),Us(o),r.arm=o,r}),this.y=H(0,1,0),this.dir=H(),this.pose()}pose(){let t=this.hub;for(let{arm:e,side:i,g:n,grasp:r,local:o}of this.hands){o.copy(r),o.x*=i,o.add(n.position).applyQuaternion(n.parent.quaternion),o.applyQuaternion(t.quaternion).add(t.position);let a=this.dir.set(t.position.x+.264*i,.594,.091).sub(o);e.position.copy(o),e.scale.set(1,a.length(),1),e.quaternion.setFromUnitVectors(this.y,a.normalize())}}};fe();$t();var y0="#e6f2ff",bl="#98a8b8",Pu="#5dffe8",x0="#ffd246",v0="#ff4a27",jo=(s,t,e,i,n,r,o=0)=>{s.fillStyle=t,s.beginPath(),s.roundRect(e,i,n,r,o),s.fill()};function Wn(s,t,e,i,n,r=y0,o="Barlow",a="center",l=!1){s.fillStyle=r,s.textAlign=a,s.font=(l?"italic 800 ":"700 ")+n+"px "+o,s.fillText(t,e,i)}var Du=class{constructor(){this.tex=bi(1024,368,t=>this.g=t),this.tex.anisotropy=4,this.tex.minFilter=Pe,this.tex.generateMipmaps=!1,this.last=-1e3}tick(t,e,i,n){if(!n&&i>=this.last&&i-this.last<1/36)return;this.last=i;let r=this.g,o=Ns(t.v);r.clearRect(0,0,1024,368),jo(r,"#070c14",0,0,1024,368);let a=r.createRadialGradient(514,296,3,514,296,416);a.addColorStop(0,"#354b62"),a.addColorStop(.29,"#203039"),a.addColorStop(1,"#0a1117"),jo(r,a,0,2,1024,363);let l=Mu(t.v,t.gear),c=e.dir;for(let h=0;h<36;h++){let f=h/35,d=Rt*(1.16+.68*f),u=512+ft(d)*406,p=345+Z(d)*294,x=f<.64?Pu:f<.83?x0:v0;r.save(),r.translate(u,p),r.rotate(d+Rt*.5),jo(r,l>f?x:"#334458",-9,-15,18,32,3),r.restore()}for(let h=0;h<9;h++){let f=Rt*(1.16+.68*h/8);Wn(r,h,512+ft(f)*356,357+Z(f)*271,25,h>6?v0:y0)}Wn(r,o,507,244,186,y0,"Barlow","center",!0),Wn(r,"KM / H",505,282,27,bl,"Outfit"),Wn(r,t.gear,709,217,98,x0,"Barlow","center",!0),Wn(r,"GEAR",709,249,22,bl,"Outfit"),Wn(r,t.boost?"BOOST":"CHARGE",297,171,23,t.boost?Pu:bl,"Outfit");for(let h=0;h<12;h++)jo(r,t.charge*12>h?Pu:"#334655",234+h*11,188,8,19,2);Wn(r,Math.floor(t.charge*100)+"%",297,243,30),Wn(r,vn(e.clock,!0),59,62,38),Wn(r,this.model,960,62,31,bl,"Outfit","right"),Wn(r,(c===1?"▲":"▼")+"   "+Math.round(t.p.y)+" M",41,349,21,bl,"Outfit","left"),Wn(r,t.brake?"BRAKE":t.slip>.3?"SLIP":"SPORT",965,349,28,t.brake?v0:t.slip>.3?x0:Pu,"Outfit","right"),jo(r,"#243542",305,336,416,5,2),jo(r,"#bddd49",305,336,416*lt((t.d+32)/6812),5,2),this.tex.needsUpdate=!0}};var zs=-.344;function cr(s,t=.52,e=.12,i=.27){return new Ji({color:s,roughness:t,metalness:e,envMapIntensity:i,side:Lt})}function $o(s,t=3.4){let e=cr(s,.81,.09);return e.onBeforeCompile=i=>{Object.assign(i.uniforms,St),i.vertexShader=`varying vec3 localTex;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
localTex=position;`),i.fragmentShader=`uniform sampler2D uNoise;varying vec3 localTex;
`+i.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
   vec2 uvL=vec2(localTex.x+localTex.z*.56,localTex.y+localTex.z);
   vec4 grain=texture2D(uNoise,uvL*${t.toFixed(2)});
   vec4 scuff=texture2D(uNoise,uvL*.39);
   diffuseColor.rgb*=(.54+grain.g*.45+grain.b*.31+scuff.r*.37);
  `).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
   normal=normalize(normal+vec3(grain.ba-.5,scuff.g-.5)*.16);
  `)},e.customProgramCacheKey=()=>String(t)+"suede",e}var hr=(s,t,e,i,n,r,o)=>Ce(s,new Eo(r,o,10,72),t,e,i,n),b0=(s,t,e,i,n,r,o=.012)=>rr(s,t,H(e,i,n),H(e,i,n+o),r,r,48);function A4(s,t,e,i,n,r){let{black:o,silver:a,metal:l,red:c}=t;b0(s,o,e,i,n,r),hr(s,a,e,i,n+.015,r*.93,.0037),hr(s,l,e,i,n+.013,r*.74,.007),hr(s,c,e,i,n+.016,r*.84,.0011);for(let h=-3;h<4;h++){let f=h*r*.185,d=2*Math.sqrt(r*r*.52-f*f);We(s,l,e,i+f,n+.018,d,.005,.012,.0018).rotation.x=-.34}We(s,o,e,i,n+.02,.027,.013,.016,.003),We(s,a,e,i,n+.029,.025,.004,.003,.001)}function E4(s,t){let{leather:e,black:i,metal:n,silver:r,red:o,trim:a}=t,l=Ae(s,zs,.749,-.298);l.rotation.x=-.29;let c=.179;hr(l,e,0,0,0,c,.02),hr(l,i,0,0,.012,c-.014,.0024),hr(l,a,0,0,.015,c-.012,9e-4);for(let d=0;d<84;d++){let u=d*Ut/84,p=(x,g)=>H(Z(x)*(c-g),ft(x)*(c-g),.016);rr(l,a,p(u,.012),p(u+.036,.0092),81e-5,79e-5,3)}for(let d of[-1,1]){let u=d;We(l,i,u*.151,.009,0,.041,.114,.034,.017).rotation.z=-d*.08,oi(l,e,[[u*.142,.029,.005],[u*.146,.069,.009],[u*.156,.087,.005]],.013),oi(l,r,[[u*.044,.014,0],[u*.124,.005,.003],[u*.147,.011,0]],.004),We(l,n,u*.103,-.025,.006,.111,.059,.017,.015).rotation.z=-u*.168;for(let p=-1;p<=1;p++)We(l,i,u*.103,p*.012-.026,.016,.036,.009,.006,.002);We(l,o,u*.125,-.039,.017,.009,.02,.004,.002),oi(l,n,[[u*.039,-.026,.001],[u*.028,-.105,.009],[u*.018,-.169,.006]],.019),oi(l,r,[[u*.018,-.062,.018],[u*.009,-.09,.018],[u*.009,-.163,.015]],.002),We(l,n,u*.138,.011,-.067,.035,.159,.018,.005).rotation.z=-u*.12,We(l,r,u*.138,.077,-.059,.023,.003,.003,.001)}let h=Ce(l,new Eo(c,.02055,14,14,.119),a);h.rotation.z=Rt*.5-.0595,We(l,e,0,-.009,.002,.16,.118,.047,.022),b0(l,i,0,-.009,.018,.049,.008),hr(l,r,0,-.009,.027,.047,.0018);let f=t.badge=new Ze({transparent:!0,depthWrite:!1});return Ce(l,new Oe(.074,.02),f,0,-.01,.027),Us(l),l}function C4(s,t,e){let{leather:i,black:n,metal:r,silver:o,red:a,trim:l}=t;We(s,i,0,.565,-.733,1.8,.496,.69,.103),We(s,n,0,.673,-.486,1.75,.094,.249,.047);let c=[],h=[],f=[];for(let u=0;u<=80;u++){let p=(u/40-1)*.879,x=Math.abs(p-zs),g=1-rt(.185,.303,x),m=-.478+.049*g-.08*p*p+.049*p,v=.81+.12*g-.04*p*p;c.push([[p,.68,m-.01],[p,v-.029,m+.021],[p,v-.003,m],[p,v+.006,m-.063],[p,v-.007,m-.136],[p,.822,-.921],[p,.82,-1.12]]),h.push([p,v-.028,m+.023]),f.push([p,v-.012,m+.014])}Gv(s,i,c),oi(s,r,h,.0048,1),oi(s,l,f,.0014,1),We(s,n,zs,.828,-.425,.411,.179,.082,.034),We(s,r,zs,.825,-.381,.358,.142,.016,.009),We(s,n,zs,.826,-.371,.353,.135,.015,.008),Ce(s,new Oe(.338,.122),new Ze({map:e.tex}),zs,.826,-.362);for(let u=-8;u<9;u++)We(s,r,zs+.018*u,.905,-.383,.013,.004,.012,.001);oi(s,r,[[-.881,.693,-.342],[-.66,.695,-.332],[-.304,.693,-.326],[.31,.689,-.346],[.837,.709,-.412]],.029),oi(s,o,[[-.881,.696,-.311],[-.66,.698,-.301],[-.304,.697,-.295],[.31,.693,-.315],[.837,.712,-.381]],.0031),oi(s,a,[[-.87,.709,-.316],[-.66,.711,-.306],[-.304,.71,-.299],[.31,.706,-.319],[.837,.725,-.386]],.0019);for(let u of[-.7,-.021,.13,.672])A4(s,t,u,.755,-.38,.063);We(s,n,.055,.621,-.33,.275,.108,.113,.016);let d=bi(1024,228,(u,p,x)=>{u.fillStyle="#09191c",u.fillRect(0,0,p,x),u.textAlign="left",u.fillStyle="#fbffff",u.font="italic 800 116px Barlow",u.fillText("S A Q R",61,117),u.fillStyle="#d5ff31",u.fillText("G T",425,117),u.fillStyle="#93ffe1",u.font="600 36px Outfit",u.fillText("F A Y F A    /    S A U D I   A R A B I A",68,184),u.textAlign="center",u.font="700 89px Cairo",u.fillText("فيفاء",835,132)});Ce(s,new Oe(.246,.056),new Ze({map:d}),.055,.636,-.271);for(let u of[-.1,.21])b0(s,n,u,.603,-.302,.03,.05),hr(s,o,u,.603,-.252,.028,.0028)}function R4(s,t,e,i){let{leather:n,black:r,metal:o,silver:a,red:l,trim:c}=t;for(let u of[-1,1]){let p=u,x=[[p*.825,.784,-1.08],[p*.797,.942,-.887],[p*.759,1.14,-.598],[p*.694,1.351,-.263],[p*.673,1.394,.124]];oi(s,r,x,.041),oi(s,n,x.map(([b,_,T])=>[b*.975,_+.004,T+.022]),.033),oi(s,o,x.map(([b,_,T])=>[b*.952,_+.016,T+.004]),.021),oi(s,r,[[p*.81,.8,-1.08],[p*.845,.835,-.109],[p*.86,.87,.37]],.053),We(s,n,p*.834,.543,-.262,.18,.562,1.42,.056),We(s,r,p*.83,.862,-.776,.129,.087,.235,.039).rotation.x=.52,rr(s,o,H(p*.813,.865,-.792),H(p*1.085,.942,-.722),.031,.022),We(s,e,p*1.087,.94,-.739,.295,.139,.195,.049).rotation.y=-p*.24,We(s,r,p*1.087,.94,-.669,.279,.12,.085,.038).rotation.y=-p*.24;let g=new Oe(.244,.091),m=g.getAttribute("uv");for(let b=0;b<4;b++){let _=m.getX(b),T=m.getY(b);m.setXY(b,(p<0?.993:.428)-_*.391,.23+T*.58)}let v=new De({uniforms:{rear:{value:i},drops:St.uDrops},vertexShader:"varying vec2 u;varying vec2 v;void main(){u=uv;v=vec2((uv.x-(uv.x<.5?.2325:.7975))*.624,(uv.y-.52)*.157);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",fragmentShader:`varying vec2 u;varying vec2 v;
    uniform sampler2D rear;uniform sampler2D drops;
    void main(){
      vec4 film=texture2D(drops,v*1.73);
      vec2 q=max(abs(v)-vec2(.109,.033),0.);
      if(length(q)>.012)discard;
      vec3 color=texture2D(rear,u+.05*(film.rg-.5)).rgb;
      gl_FragColor=vec4(color*vec3(.59,.68,.74)*(1.-.65*film.a)+vec3(.024,.027,.035),1.);
    }`});Ce(s,g,v,p*1.087,.94,-.612).rotation.y=-p*.24}oi(s,r,[[-.81,.854,-1.033],[0,.842,-1.123],[.81,.854,-1.033]],.027),oi(s,r,[[-.694,1.382,-.321],[0,1.435,-.391],[.694,1.382,-.321]],.059),We(s,n,0,1.482,.038,1.426,.216,.814,.074);let h=Ae(s,.034,1.295,-.468);h.rotation.y=-.27,We(s,r,.03,1.399,-.505,.037,.185,.05,.011).rotation.x=-.205,We(h,r,0,0,0,.309,.094,.047,.01),We(h,o,0,0,.021,.296,.082,.014,.007),We(h,r,0,-.044,.011,.065,.024,.035,.006);let f=new Oe(.285,.071),d=f.getAttribute("uv");for(let u=0;u<4;u++)d.setXY(u,.869-.738*d.getX(u),.13+.738*d.getY(u));Ce(h,f,new Ze({map:i,color:12700631}),0,0,.03),Us(h)}var Lu=class{constructor(t,e,i){this.scene=t,this.r=i,this.cluster=new Du,this.rt=new mi(640,160,{type:i.extensions.has("EXT_color_buffer_float")?Fi:hi}),this.rt.texture.name="Interior rear view",this.mirrorCam=new pi(27,4,.25,6360);let n=this.g=Ae(t),r={leather:$o(2500910,2.4),metal:cr(3685186,.35,.71),black:cr(724242),silver:cr(10329764,.19,.72,.65),red:cr(10363668,.43,.2),trim:cr(14704947,.28,.26,.17),glass:ui(cr(7439764,.16,.72,.6),"windscreen")};this.materials=r,this.bonnets=new Map,this.wipers=new Ru(n,zs,r),this.steer=E4(n,r),C4(n,r,this.cluster),R4(n,r,e.paint,this.rt.texture),this.driver=new Iu(n,this.steer,{fabric:$o(3685443,8.86),knit:$o(2238512,12.7),hide:cr(1382685,.48,.14,.23),grip:$o(566e4,9.6),signal:$o(15552546,12.53),piping:$o(14738399,7.85)}),Us(n),n.traverse(o=>{o.isMesh&&(o.layers.set(1),o.castShadow=!1,o.receiveShadow=!0)}),this.select(e),n.visible=!1,this.lastDraw=-1e3}select(t){if(this.model!==t.model){this.model=t.model;let e=t.model,i=_u(e);if(this.hood&&this.g.remove(this.hood),!this.bonnets.has(e)){let n=new mn,r=new qo(e),o=Ae();n.patch("paint",r.rows.filter(a=>a<-.948).map(a=>{let l=r.d(a);return re(48,c=>r.deck(Z((c-.5)*Rt),a,l))}),!0),Qd(n,r);for(let a of ks(o,n.build(),{...i,paint:t.paint}))a.layers.set(1);this.bonnets.set(e,o)}this.hood=this.bonnets.get(e),this.g.add(this.hood),this.materials.badge.map=i.brand.map,this.materials.badge.needsUpdate=!0,this.cluster.model=vu[e].toUpperCase(),this.cluster.last=-1e4}this.materials.trim.color.copy(t.paint.color).multiplyScalar(.62)}pose(t,e,i,n,r,o,a,l){let c=e.you,h=this.g;h.visible=!0,h.position.copy(i.g.position),h.quaternion.copy(i.g.quaternion),h.rotateX(c.nod*.58),h.rotateZ(c.lean*.69);let f=lt(.32*c.angle-l*.59,-.198,.198),d=H(zs-c.lean*.41,1.174+r*.62,.176+.39*c.nod);t.position.copy(d.applyQuaternion(h.quaternion)).add(h.position),t.quaternion.copy(h.quaternion),t.rotateY(f),t.rotateX(-.092-c.nod*.56),t.rotateZ(-c.lean*.42),St.uSeat.value=1;let u=.092+c.nod*.56;St.uSeatLook.value.set(ft(u),Z(u),-f),St.uGlassOrigin.value.set(-c.lean*.41,r*.62,.39*c.nod),St.uGlassRay.value.setFromMatrix4(new ue().makeRotationFromQuaternion(h.quaternion.clone().invert().multiply(t.quaternion))),t.fov=(o?90:68.5)+rt(26,61,c.v)*2.7+a*3.8,this.steer.rotation.order="XYZ",this.steer.rotation.z=lt(-.755*c.steer+c.slip*c.angle*.82,-.768,.768),this.driver.pose(),this.cluster.tick(c,e,n,n!==this.lastDraw&&Math.abs(n-this.lastDraw)>.24)}renderBehind(t,e,i,n){if(!this.g.visible||n&&Math.abs(i-this.lastDraw)<.052)return;let r=this.r,o=this.mirrorCam,a=r.shadowMap.autoUpdate,l=r.getRenderTarget(),c=St.uMirrorActive.value,h=e.position.clone();this.lastDraw=i,o.position.set(0,1.235,1.26).applyQuaternion(t.g.quaternion).add(t.g.position),o.quaternion.copy(t.g.quaternion),o.rotateY(Rt),o.rotateX(-.049),r.shadowMap.autoUpdate=!1,St.uMirrorActive.value=0,e.position.copy(o.position);try{r.setRenderTarget(this.rt),r.render(this.scene,o)}finally{r.setRenderTarget(l),e.position.copy(h),r.shadowMap.autoUpdate=a,St.uMirrorActive.value=c}}};$t();function _0(s,t,e=!1){let i=s.you,n=i.p.yaw+i.angle,r=1e3;for(let o of e?[-.98,-1.48,-1.91]:[2.65,1.9,.94]){let a=e?0:1.63*t,l=i.p.x+ft(n)*a-Z(n)*o,c=i.p.z+Z(n)*a+ft(n)*o,h=_i(i.d-o,0,i.dir);r=pt(r,zr-q((l-h.x)*h.rx+(c-h.z)*h.rz));for(let f of s.cars){if(f===i||q(f.d-i.d)>8)continue;let d=f.p.yaw+f.angle,u=l-f.p.x,p=c-f.p.z,x=q(ft(d)*u+Z(d)*p)-1.09,g=q(ft(d)*p-Z(d)*u)-2.46;r=pt(r,st(x,g))}}return r}function I4(s,t=1,e=-1){let i=t||1,n=_0(s,i),r=_0(s,-i);n<.28&&r>n+.26&&(i=-i,n=r),n<.16&&(e=s.clock+.48),e-s.clock>.5&&(e=-1);let o=s.clock<e,a=o?_0(s,i,!0):n;return{side:i,hood:o,gap:a,holdUntil:e}}function R2(s,t,e,i,n,r,o){let a=t.you,l=s.userData,c=I4(t,i,l.mountRace===t?l.holdUntil:-1);l.mountRace=t,l.holdUntil=c.holdUntil;let{side:h,hood:f}=c,d=.434+.026*lt(a.v/57)+n*.16,u=f?H(0,1.224,-.98):H(h*1.63,d,2.64);s.position.copy(u.applyQuaternion(e)).add(H(a.p.x,a.p.y,a.p.z));let p=H(f?0:h*(r?.01:-.042),f?-.083:-.028,-1).applyQuaternion(e);return s.up.set(0,1,0).applyQuaternion(e),s.lookAt(p.add(s.position)),s.up.set(0,1,0),s.fov=r?94:67+3*lt(a.v/57)+o*5,h}fe();$t();fe();$t();function I2(s,t){let e=Zt(75613),i=new Xe,n=new Float32Array(3900*3),r=new Float32Array(3900*4);for(let l=0;l<3900;l++)n.set([e()*34,e()*15,e()*34],l*3),r.set([e(),e(),e(),e()],l*4);i.setAttribute("position",new Be(n,3)),i.setAttribute("traits",new Be(r,4));let o=new De({uniforms:t,transparent:!0,depthTest:!0,depthWrite:!1,blending:Hi,vertexShader:`
   uniform float uNight;
   uniform float uClock;
   uniform vec3 uSun;
   uniform vec3 uSunlight;
   uniform float uDusk;
   uniform float uRain;
   uniform float uScreenHeight;
   ${dn}
   attribute vec4 traits;
   varying vec4 vColor;
   void main(){
     vec3 space=vec3(34.,15.,34.);
     float t=uClock*(.64+traits.y*.67);
     vec3 wind=vec3(t*.86+.36*sin(t+traits.z*23.),-t*(.037+.15*traits.z)+.29*sin(t*.73+traits.x*27.),.21*t+.3*cos(t*1.42+traits.w*22.));
     vec3 delta=mod(position+wind-cameraPosition+space*.5,space)-space*.5;
     vec3 w=delta+cameraPosition;
     float d=length(delta);
     float falloff=(1.-smoothstep(7.,16.,d))*(1.-smoothstep(4.2,7.3,abs(delta.y)))*smoothstep(.45,1.65,d);
     float glint=pow(max(0.,dot(normalize(delta),uSun)),5.);
     float sparkle=.5+.5*sin(t*2.3+traits.y*64.);
     float alpha=(.085+.19*traits.z+.19*glint)*falloff*pow(traits.w,1.5)*(.52+.77*sparkle);
     vec3 radiance=vec3(.54,.68,.82)+uSunlight*(.32+glint*3.1)*(1.-.75*uRain);
     radiance*=1.-.748*uNight;
     radiance+=led*mainBeams(w)*beamsPower()*12.;
     vColor=vec4(radiance,alpha*(1.-.66*uDusk));
     vec4 eye=viewMatrix*vec4(w,1.);
     gl_Position=projectionMatrix*eye;
     float diameter=(.004+.017*traits.x)*uScreenHeight*projectionMatrix[1][1];
     gl_PointSize=clamp(.94+diameter/max(1.,d),1.05,17.);
   }`,fragmentShader:`
   varying vec4 vColor;
   void main(){
     vec2 off=gl_PointCoord-.5;
     float r=dot(off,off);
     gl_FragColor=vec4(vColor.rgb,vColor.a*(exp(-r*23.)+.07*exp(-r*6.)));
   }`}),a=new Ma(i,o);a.frustumCulled=!1,a.renderOrder=9,a.layers.set(1),s.add(a)}fe();$t();var ku=896,w0=448,S0=560,Uu=class{constructor(t){this.U=t,this.r=Zt(26014),this.bytes=new Uint8Array(ku*w0*4);let e=new Tn(this.bytes,ku,w0);e.minFilter=Pe,e.magFilter=Pe,e.needsUpdate=!0,this.texture=e,e.name="Fresh windscreen impacts",t.uSpatter.value=e,this.reset()}reset(){this.drops=[],this.latest=null,this.pending=0,this.shown=!1,this.sweep=-1,this.amount=0,this.cooldown=.36,this.triggered=!1,this.bytes.fill(0),this.texture.needsUpdate=!0}startSweep(){return this.sweep>=0?!1:(this.sweep=0,this.cooldown=3.3-1.66*this.U.uShower.value,this.amount=0,this.triggered=!0,!0)}sweepGlass(t){this.cooldown=st(0,this.cooldown-t);let e=0;for(let r of this.drops)r.y>-.278&&r.x>-.36&&r.x<.84&&r.age<1.1&&(e+=.37+r.size*r.size*.19);if(this.amount=lt(this.amount+(e-17)*t,0,65),this.amount>=18&&this.sweep<0&&this.cooldown<=0&&e>16&&this.U.uSeat.value>.5&&this.startSweep(),this.sweep<0)return;let i=this.sweep,n=pt(Zo,i+t);this.sweep=n>=Zo?-1:n,this.drops=this.drops.filter(r=>!E2(r.x,r.y,i,n,.009+r.size/S0))}hit(t,e,i){let n=this.r;this.drops.push({x:t,y:e,size:i,age:0,life:.43+1.02*n(),offset:n()*7,dy:0,dx:(n()-.5)*.13})}paint(t){let e=(t.x+.5)*S0,i=(t.y+.4)*S0,n=t.size,r=t.age/t.life,o=1-rt(.39,1,r),a=1+q(t.dy)*.57,l=st(0,wt(e-n)),c=pt(ku-1,wt(e+n)),h=st(0,wt(i-n*a)),f=pt(w0-1,wt(i+n*a));for(let d=h;d<=f;d++)for(let u=l;u<=c;u++){let p=(d-i)/(n*a),x=(u-e)/n,g=x*x+p*p;if(g>1)continue;let m=(d*ku+u)*4,v=(1-rt(.58,1,g))*o;this.bytes[m+2]>v*255||(this.bytes[m]=127+x*118,this.bytes[m+1]=127+p*118,this.bytes[m+2]=255*v,this.bytes[m+3]=255*g*v)}}advance(t,e){let i=t.you,n=this.r;if(this.latest!==null&&q(i.d-this.latest)>9&&this.reset(),this.latest=i.d,this.sweepGlass(e),this.pending+=e,this.pending<1/48)return;e=pt(.1,this.pending),this.pending=0;let r=rt(11,51,i.v),o=this.drops.length,a=this.U.uShower.value;if(a>.001&&this.U.uSeat.value>.5){let l=wt(e*(129+r*151)*a+n());for(;l-- >0&&this.drops.length<430;){let c=n()*1.57-.48,h=n()*.72-.345,f=1.07+n()**3*3.32;this.hit(c,h,f),f>3.3&&this.hit(c+.011,h+.013,f*.43)}}for(let l of t.cars){let c=l.d-i.d,h=l.x-i.x;if(c<2.7||c>25||q(h)>3.74||l.v<11||i.v<10)continue;let d=(1-rt(.81,3.81,q(h)))*(1-rt(6,24,c))*r*(.21+1.66*l.water),u=wt(e*d*73+n());for(;u-- >0&&this.drops.length<410;){let p=.25+h*.137+(n()-.5)*1.25,x=(n()+n()-.95)*.37,g=1.02+n()**2*3.67;if(this.hit(p,x,g),g>2.7)for(let m=0;m<4;m++)this.hit(p+(n()-.5)*.067,x+(n()-.5)*.052,1.06+n()*1.23)}}if(!(!o&&!this.drops.length&&!this.shown)&&(this.drops=this.drops.filter(l=>{if(l.age+=e,l.age>l.life||l.y>.407||l.y<-.403)return!1;let c=rt(.09,.67,l.age)*rt(1.2,3.3,l.size);return l.dy+=e*((r*.54-.129)*c-l.dy)*4.7,l.y+=e*l.dy,l.x+=e*(l.dx+.065*Z(l.age*23+l.offset)-.021*i.turn)*c*.49,!0}),!(this.U.uSeat.value<.5))){this.shown=!!this.drops.length,this.bytes.fill(0);for(let l of this.drops)this.paint(l);this.texture.needsUpdate=!0}}};fe();$t();fe();$t();fe();$t();var P4=`
attribute vec4 footprint;
attribute vec4 rightEdge;
attribute vec4 behind;
attribute vec4 roadUp;
attribute vec4 initial;
attribute vec3 scatter;
uniform float uClock;
uniform float uRain;
uniform float uDusk;
uniform float uNight;
uniform vec3 uSun;
uniform vec3 uSunlight;
uniform float uScreenHeight;
varying vec2 vUv;
varying vec4 vTint;
`+dn+`
void main(){
 float wet=footprint.w;
 float v=behind.w;
 float side=rightEdge.w;
 float id=roadUp.w;
 vec3 root=footprint.xyz;
 vec3 away=root-cameraPosition;
 if(dot(away,away)>1156.||scatter.z>.21+.79*wet){
   gl_Position=vec4(0.,0.,-4.,1.);return;
 }
 float rate=(8.1+7.3*v)/(.76+.53*scatter.y);
 float cycle=uClock*rate+scatter.x+id;
 float phase=fract(cycle);
 float pulse=fract(17.13*initial.w+.739*floor(cycle));
 float t=phase*(.29+.42*initial.x+.58*scatter.y);
 float span=(.065+.54*wet)*(.58+.49*v);
 float x=side*(.118+.11*initial.w+(.18+1.193*span)*(.24+.95*initial.y+.48*pulse)*t);
 float z=.033+.154*initial.x+t*(.385+.89*v)*(.39+.87*initial.z);
 float h=.008+.029*initial.w+t*span*side*(.159+initial.x*.64+pulse*.32)-t*t*(.031+.19*span);
 vec3 point=root+rightEdge.xyz*x+behind.xyz*z+roadUp.xyz*h;
 vec4 eye=viewMatrix*vec4(point,1.);
 vec3 axis=normalize(rightEdge.xyz*x+behind.xyz*z+roadUp.xyz*(h-.118*t*t));
 vec3 tilt=mat3(viewMatrix)*axis;
 vec2 unit=normalize(tilt.xy-tilt.z*eye.xy/eye.z+vec2(1.e-4));
 vec2 px=vec2(unit.y,-unit.x);
 float diameter=.00051+.00271*initial.z*initial.w+.00074*wet;
 float radius=max(min(.0047,(-eye.z)*.81/uScreenHeight),diameter);
 float lengthScale=1.+(1.3+2.65*initial.x)*abs(dot(tilt,vec3(unit,0.)));
 eye.xy+=radius*(px*position.x+unit*position.y*lengthScale);
 gl_Position=projectionMatrix*eye;
 float sun=pow(max(0.,dot(normalize(away),uSun)),9.);
 vec3 glow=vec3(.31,.41,.52)*(1.-uDusk*.83)+uSunlight*(.12+sun*1.87)*(1.-uRain*.71);
 if(uDusk>.09)glow+=mainBeams(point)*beamsPower()*led*.31;
 float sparkle=.29+1.74*pulse*pulse;
 float alpha=(1.-smoothstep(.43,1.,phase))*smoothstep(0.,.081,phase)*smoothstep(.002,.019,h);
 alpha*=v*(.26+.58*wet)*(.39+.74*initial.w)*smoothstep(.235,.77,-eye.z);
 alpha*=1.-smoothstep(17.,34.,-eye.z);
 vTint=vec4(glow*sparkle,alpha);
 vUv=position.xy;
}
`,D4=`
 varying vec2 vUv;
 varying vec4 vTint;
 void main(){
   float r2=dot(vUv,vUv);
   float alpha=1.-smoothstep(.05,.99,r2);
   gl_FragColor=vec4(vTint.rgb,vTint.a*alpha);
 }
`;function P2(s,t,e){let i=new cn,n=242,r=Zt(70991),o=new Float32Array(n*4*3),a=new Float32Array(n*4*4),l=new Float32Array(n*4*3),c=[];for(let d=0;d<n;d++){let u=4*d,p=[r(),r(),r(),r()],x=[r(),r(),r()];for(let g=0;g<4;g++)a.set(p,(u+g)*4),l.set(x,(u+g)*3),o.set([g%2?1:-1,g>1?1:-1,0],(u+g)*3);c.push(u,u+1,u+2,u+1,u+3,u+2)}i.setIndex(c),i.setAttribute("position",new Be(o,3)),i.setAttribute("initial",new Be(a,4)),i.setAttribute("scatter",new Be(l,3));for(let d of["footprint","roadUp","rightEdge","behind"])i.setAttribute(d,e.getAttribute(d));let h=new De({vertexShader:P4,fragmentShader:D4,uniforms:t,transparent:!0,depthWrite:!1}),f=new xe(i,h);return f.frustumCulled=!1,f.renderOrder=6,s.add(f),i}var L4=`
uniform float uClock;
uniform sampler2D uNoise;
uniform vec3 uSun;
uniform vec3 uSunlight;
uniform float uRain;
uniform float uDusk;
attribute vec4 footprint;
attribute vec4 rightEdge;
attribute vec4 behind;
attribute vec4 roadUp;
varying vec2 vUv;
varying vec2 vFlow;
varying vec4 vTint;
varying float cover;
void main(){
 float h=uv.x,l=uv.y;
 float wet=footprint.w;
 float id=roadUp.w;
 float speed=behind.w;
 float spread=rightEdge.w;
 vUv=uv;
 float tt=uClock*(.67+speed*.95);
 vec2 st=vec2(h*.184-tt,l*.243+id+sin(h*3.-tt)*.022);
 vFlow=st;
 vec3 jitter=texture2D(uNoise,st).rgb-.5;
 float width=spread*(.136+h*(.139+l*.59)*(.42+wet)+jitter.y*.17*h);
 float tail=.096+h*(.765+.73*speed)*(.71+.5*wet)*(1.11-.38*l);
 float lip=(.173+.38*l+.295*wet+.136*jitter.y+.19*jitter.x+.048*jitter.z);
 float lift=.016+lip*h*(1.-.71*h)*(.34+.43*speed)*spread;
 vec3 w=footprint.xyz+behind.xyz*tail+rightEdge.xyz*width+roadUp.xyz*lift;
 vec3 V=normalize(w-cameraPosition);
 float glint=pow(max(dot(uSun,V),0.),8.);
 vec3 tint=vec3(.48,.62,.75)*(1.-.64*uDusk)+uSunlight*(.15+glint*1.3)*(1.-.61*uRain);
 float fade=(.108+.371*wet)*speed*spread*spread;
 vTint=vec4(tint,fade);
 cover=1.-smoothstep(42.,66.,length(w-cameraPosition));
 gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);
}
`,k4=`
uniform sampler2D uNoise;
varying vec2 vUv;
varying vec2 vFlow;
varying vec4 vTint;
varying float cover;
void main(){
 vec4 f=texture2D(uNoise,vFlow);
 vec4 k=texture2D(uNoise,vFlow*vec2(.6,3.5));
 float h=vUv.x,l=vUv.y;
 float strand=(.1+smoothstep(.26,.72,f.r*.44+k.g*.56))*(.32+.81*f.b);
 float splash=smoothstep(.57,.82,f.g*.53+k.b*.47);
 float breakup=mix(strand,splash,smoothstep(.05,.78,h));
 breakup*=smoothstep(.31,.59,f.a*.65+k.r*.35);
 float fan=smoothstep(0.,.094,h)*(1.-smoothstep(.075,.81,h));
 float mask=fan*smoothstep(0.,.27,l)*(1.-smoothstep(.56,1.,l));
 gl_FragColor=vec4(vTint.rgb*(.73+.69*splash),min(.93,vTint.a*mask*breakup*cover*1.27));
}
`,Nu=class{constructor(t){let e=this.geo=new cn,i=new Oe(1,1,28,13);e.setIndex(i.index),e.setAttribute("position",i.attributes.position),e.setAttribute("uv",i.attributes.uv),this.attr=["footprint","rightEdge","behind","roadUp"].map(o=>{let a=new Ki(new Float32Array(192),4).setUsage(Jn);return e.setAttribute(o,a),a});let n=new De({vertexShader:L4,fragmentShader:k4,uniforms:St,side:Lt,transparent:!0,depthWrite:!1});n.forceSinglePass=!0;let r=new xe(e,n);r.renderOrder=5,r.frustumCulled=!1,t.add(r),this.mist=P2(t,St,e),this.reset()}reset(){this.mist.instanceCount=this.geo.instanceCount=0}advance(t,e){let i=0,n=t.clock||0,[r,o,a,l]=this.attr;for(let c of t.cars){if(c.v<2||!c.patches||q(c.d-t.you.d)>(e?32:65))continue;let h=rt(1.6,28,c.v);for(let f of c.patches){let d=Gt(f.s,f.x),u=c.angle+(f.i?0:c.steer*.115),p=Z(u),x=ft(u),g=H(d.rx,d.bank,d.rz),m=H(d.rz,d.grade,-d.rx),v=H().crossVectors(g,m).normalize(),b=m.clone().multiplyScalar(-x*c.dir).addScaledVector(g,-p*c.dir),_=g.multiplyScalar(x*c.dir).addScaledVector(m,-p*c.dir);for(let T of e?[f.side]:[f.side,-f.side]){let y=T===f.side?1:.67;r.setXYZW(i,d.x,d.y,d.z,lt(f.water+.15*c.slip)),o.setXYZW(i,_.x*T,_.y*T,_.z*T,y),a.setXYZW(i,b.x,b.y,b.z,h),l.setXYZW(i,v.x,v.y,v.z,f.side*.127+f.i*.473+T*.123+c.id*.046),i++}}}this.geo.instanceCount=i,this.mist.instanceCount=e?0:i;for(let c of this.attr)c.needsUpdate=!0}};var M0=class{constructor(){this.width=160,this.height=1536,this.data=new Uint8Array(2*this.width*this.height),this.texture=Pd(this.data,this.width,this.height,!1),this.texture.format=Ga,St.uPrints={value:this.texture},St.uCentreS={value:0},this.reset()}reset(){this.data.fill(0),this.texture.needsUpdate=!0,this.visits=new Map,this.prev=null,this.fade=0,St.uCentreS.value=-500}advance(t,e){let i=fn(e.d,e.dir);if(this.prev!==null&&q(i-this.prev)>9&&this.reset(),St.uCentreS.value=this.prev=i,this.fade+=t,this.fade>.04){let n=.985**(this.fade*60),r=.922**(this.fade*60);for(let o=0;o<this.data.length;o+=2)this.data[o]*=n,this.data[o+1]*=r;this.fade=0}this.texture.needsUpdate=!0}stamp(t,e){let i=e.id*4+(t.side+1)+t.i,n=this.visits.get(i),r=(t.x+8)*10-.5,o=t.s*6-.5;if(this.visits.set(i,{x:r,s:o}),!n||e.v<1||q(o-n.s)>40)return;let a=Math.ceil(st(q(r-n.x),q(o-n.s))*1.36),l=132+90*e.slip+22*t.water;for(let c=1;c<=a;c++){let h=nt(n.x,r,c/a),f=Math.round(nt(n.s,o,c/a)),d=f%1536*320;for(let u=wt(h)-3;u<=wt(h)+4;u++){let p=q(u-h),x=d+2*u;this.data[x]=st(this.data[x],l*(1-rt(.85,1.78,p))),this.data[x+1]=st(this.data[x+1],(53+t.water*201)*(1-rt(.07,1.12,q(p-2.1))))}}}},U4=`
 attribute vec4 origin;
 attribute vec4 motion;
 attribute vec4 seed;
 uniform vec3 uSun;
 uniform float uDusk;
 uniform float uRain;
 uniform float uNight;
 ${dn}
 varying vec2 vUv;
 varying vec4 vShade;
 varying vec3 vRand;
 void main(){
   vec4 eye=viewMatrix*vec4(origin.xyz,1.);
   vec3 dir=normalize(origin.xyz-cameraPosition);
   vec3 speed=(viewMatrix*vec4(motion.xyz,0.)).xyz;
   vec2 dV=speed.xy-speed.z*(eye.xy/eye.z);
   vec2 head=(length(dV)>.001)?normalize(dV):vec2(0.,1.);
   float edge=pow(max(0.,dot(dir,uSun)),7.);
   float fleck=step(.0,origin.w);
   float radius=abs(origin.w);
   vec2 corner=position.xy;
   vec2 sheet=head*corner.y*(radius+min(.068,length(dV)*(.00031+.000715*seed.y))*fleck);
   sheet+=vec2(head.y,-head.x)*corner.x*radius;
   eye.xy+=sheet;
   float backlight=(.1+.9*edge)*(1.-uRain*.74);
   float nearFade=smoothstep(.24,1.19,-eye.z);
   vec3 color=mix(vec3(.48,.6,.71),vec3(1.26,1.13,.94),backlight);
   color*=1.-uDusk*.66;
   if(uDusk>.09)color+=led*mainBeams(origin.xyz)*beamsPower()*.51;
   color*=.92+fleck*(.37+1.82*seed.x+edge);
   color+=vec3(1.,.082,.019)*seed.w;
   vShade=vec4(color,motion.w*nearFade);
   vUv=corner;vRand=vec3(seed.xy,fleck);
   gl_Position=projectionMatrix*eye;
 }
`,N4=`
 uniform sampler2D uNoise;
 varying vec2 vUv;varying vec4 vShade;varying vec3 vRand;
 void main(){
  float r=dot(vUv,vUv);
  if(r>=1.)discard;
  float alpha=vShade.a;
  if(vRand.z>.5){
    alpha*=(1.-smoothstep(.06,1.,r));
  }else{
    vec4 f=texture2D(uNoise,vUv*.187+vRand.xy);
    alpha*=max(0.,1.-r)*max(0.,1.-r)*(0.17+.92*f.r+.86*f.a-.193*f.b);
  }
  gl_FragColor=vec4(vShade.rgb,min(1.,alpha));
 }
`,zu=class{constructor(t){this.jets=new Nu(t),this.capacity=7800,this.random=Zt(34744),this.prints=new M0;let e=new Oe(2,2),i=this.geo=new cn;i.setIndex(e.index),i.setAttribute("position",e.attributes.position);let n=a=>{let l=new Ki(new Float32Array(this.capacity*4),4);return l.setUsage(Jn),i.setAttribute(a,l),l};this.origin=n("origin"),this.motion=n("motion"),this.seed=n("seed");let r=new De({uniforms:St,vertexShader:U4,fragmentShader:N4,depthWrite:!1,transparent:!0}),o=new xe(i,r);o.frustumCulled=!1,o.renderOrder=6,t.add(o),this.pool=Array.from({length:this.capacity},()=>({p:H(),v:H(),normal:H()})),this.reset()}reset(){this.jets.reset(),this.prints.reset(),this.count=this.geo.instanceCount=0,this.previous=null}emit(t,e,i,n){if(!e||(this.prints.stamp(e,t),t.v<1.65))return;let r=this.random,o=e.water,a=t.v,l=t.slip||0,c=rt(1.6,28,a),h=(e.i?1:.47)*c*n,f=(226+a*6.4+o*1184+356*l)*h,d=(83+o*154+l*68)*h,u=Gt(e.s,e.x),p=H(u.rx,u.bank,u.rz),x=H(u.rz,u.grade,-u.rx),g=H().crossVectors(p,x).normalize(),m=ft(t.angle),v=Z(t.angle),b=x.clone().multiplyScalar(m).addScaledVector(p,v).multiplyScalar(t.dir),_=p.clone().multiplyScalar(m).addScaledVector(x,-v).multiplyScalar(t.dir),T=x.multiplyScalar(t.dir*a).addScaledVector(p,t.dir*(t.vx||0));for(let y=0;y<2;y++){let M=wt(i*(y?d:f)+r());for(let A=0;A<M&&this.count<this.capacity;A++){let S=this.pool[this.count++],w=r(),E=r(),C=r(),R=2*r()-1,P=e.side*(.5+E*2.2)*(1+o*1.72+l*.69),D=y?.36+r()*(.98+o*1.36):.55+C*(2.1+2.61*o+l*1.4),k=w*i;S.p.set(u.x,u.y,u.z).addScaledVector(T,-k).addScaledVector(b,-.08-r()*.22).addScaledVector(_,.316*(r()-.5)).addScaledVector(g,.03+E*.057),S.v.copy(T).addScaledVector(b,-a*(.2+.83*r())).addScaledVector(_,P*(r()>.17?1:-.48)+R*.72).addScaledVector(g,D*(.48+c*.52)),S.normal.copy(g),S.ground=g.dot(S.p)-.038-E*.059,S.drag=y?3.9+r()*2.9:.46+r()*1.6,S.t=-k,S.life=y?.29+r()*.31:.104+r()*.233,S.mist=y,S.scale=y?.064+r()*.139:.0014+r()**2*.0056+o*.0023,S.alpha=y?(.057+o*.104+l*.051)*(.58+c*.42):.18+r()*.56,S.a=r(),S.b=r(),S.tail=e.i*(t.brake?.35:.083)}}}advance(t,e,i){let n=t.you;if(e<=0)return;this.previous!==null&&q(this.previous-n.d)>9&&this.reset(),this.previous=n.d,this.prints.advance(e,n),this.jets.advance(t,i);for(let o of t.cars){if(q(o.d-n.d)>(i?47:93)||!o.patches)continue;let a=(i?.68:1)*(o===n?1:.78-.49*rt(8,65,q(o.d-n.d)));for(let l of o.patches)this.emit(o,l,e,a)}let r=0;for(let o=0;o<this.count;o++){let a=this.pool[o],l=a.t<0?-a.t:e;if(a.t=st(0,a.t)+l,a.t>=a.life||(a.v.y-=(a.mist?.42:10.7)*l,a.v.multiplyScalar(es(-a.drag*l)),a.p.addScaledVector(a.v,l),!a.mist&&a.p.dot(a.normal)<a.ground))continue;let c=a.t/a.life,h=(1-rt(.09,1,c))*(a.mist?rt(0,.17,c):1),f=a.mist?-a.scale*(.81+3.4*c):a.scale;this.origin.setXYZW(r,a.p.x,a.p.y,a.p.z,f),this.motion.setXYZW(r,a.v.x,a.v.y,a.v.z,a.alpha*h),this.seed.setXYZW(r,a.a,a.b,c,a.tail*(1-c)**3),this.pool[o]=this.pool[r],this.pool[r]=a,r++}this.count=this.geo.instanceCount=r;for(let o of[this.origin,this.motion,this.seed])o.clearUpdateRanges(),r&&(o.addUpdateRange(0,r*4),o.needsUpdate=!0)}};var Fu=class{constructor(t){let e=this.r=Zt(703);this.glass=new Uu(St),this.spray=new zu(t),I2(t,St);let i=new Ze({color:et(16755764).multiplyScalar(4)});this.sparks=Array.from({length:46},()=>{let n=Wm(t,i,0,0,0,.025,.025,.24,!1);return n.visible=!1,n.v=H(),n.age=0,n})}reset(){this.spray.reset(),this.glass.reset();for(let t of this.sparks)t.visible=!1}hit(t,e){for(let i of this.sparks){i.visible=!0,i.age=.14+this.r()*.38;let n=t.p;i.position.set(n.x+n.rx*e,n.y+.4,n.z+n.rz*e);let r=this.r()*9;i.v.set(-n.rz*12-r*n.rx*e,this.r()*5,-r*n.rz*e+n.rx*12),i.lookAt(i.position.clone().add(i.v))}}drive(t,e,i=!1){this.spray.advance(t,e,i),this.glass.advance(t,e);for(let n of this.sparks)n.visible&&(n.age-=e,n.v.y-=e*13,n.position.addScaledVector(n.v,e),n.visible=n.age>0)}};fe();var Bu=class extends ci{seal(t,e){super.updateMatrixWorld(!0),this.fixed=!0;let i=this.entries=[],n=[],r=[],o=new Xs,a=new ue,l=this.children;this.traverse(c=>{if(!c.isMesh||!c.frustumCulled||c.children.length||c.material.isShaderMaterial)return;let h=c.geometry;if(!h?.attributes.position||(h.index?.count||h.attributes.position.count)*(c.isInstancedMesh?c.count:1)<720)return;let d=c.isInstancedMesh?c:h;d.boundingBox||d.computeBoundingBox();let u=d.boundingBox.clone().applyMatrix4(c.matrixWorld);u.isEmpty()||(u.expandByScalar(2.5),i.push({o:c,box:u}))}),t.onBeforeRender=(c,h,f)=>{o.setFromProjectionMatrix(a.multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse));let d=c.shadowMap,u=d.enabled&&(d.autoUpdate||d.needsUpdate);u&&e.shadow.updateMatrices(e);let p=u&&e.shadow.getFrustum();this.view&&(this.children=this.view.children);let x=this.view?.entries||i;for(let g=0;g<x.length;g++){let{o:m,box:v}=x[g];if(!(!m.visible||!m.parent.visible||!m.layers.test(f.layers))){if(p&&m.castShadow){if(p.intersectsBox(v))continue;r.push(m),m.castShadow=!1}o.intersectsBox(v)||(n.push(m),m.visible=!1)}}},t.onAfterRender=()=>{this.children=l;for(let c=0;c<n.length;c++)n[c].visible=!0;for(let c=0;c<r.length;c++)r[c].castShadow=!0;n.length=r.length=0}}bindMobile(t){let e=new Map(t.map(o=>[o.o,o])),i=this.children.map(o=>({o,q:o.children.length?null:e.get(o)}));for(let o of this.entries)o.q=e.get(o.o);let n={entries:[],children:[]},r={entries:[],children:[]};return{update:()=>{n.children.length=r.children.length=0,n.entries.length=r.entries.length=0;for(let{o,q:a}of i)(!a||a.on)&&n.children.push(o),(!a||a.wet)&&r.children.push(o);for(let o of this.entries)(!o.q||o.q.on)&&n.entries.push(o),(!o.q||o.q.wet)&&r.entries.push(o);this.view=n},secondary:o=>{this.view=o?r:n},reset:()=>{this.view=null}}}updateMatrixWorld(t){this.fixed||super.updateMatrixWorld(t)}};$t();var _l=[[37,1.37,7.68,0,.67,0,.288],[146,1.044,7.56,0,.641,0,.279],[90,1.135,8.63,0,.659,0,.248],[78,.568,2.497,-.89,.432,-1.354,.264],[19,.919,3.682,0,.646,1.864,.254],[128,5.74,5.867,0,.69,0,.382]],T0=([s,t,e,i,n,r,o])=>[s*Es,t,e,i,n,r,o],Ou=class{constructor(t){this.g=t,this.angle=0,this.spin=!1,this.zoom=1,this.pointers=new Map,this.pose=T0(_l[0]),this.to=this.pose.slice(),this.reveal=!0}cue(t){this.spin=!1,this.zoom=1,this.reveal=!1,this.angle=(this.angle+t+_l.length)%_l.length,this.to=T0(_l[this.angle]),this.g.ui.showroom()}free(){let t=this.angle;if(t>0){let e=this.to[0];this.angle=0,this.to=T0(_l[0]),this.to[0]=e,t<3&&(this.to[1]=this.pose[1])}(this.reveal||t)&&(this.reveal=!1,this.g.ui.showroom())}rotate(){this.free(),this.spin=!this.spin,this.g.ui.showroom()}down(t){this.pointers.set(t.pointerId,{x:t.clientX,y:t.clientY})}move(t){let e=this.pointers.get(t.pointerId);if(!e)return;let i=t.clientX-e.x,n=t.clientY-e.y;if(!(i===0&&n===0)){if(this.spin&&(this.spin=!1,this.g.ui.showroom()),this.pointers.size>1){let r=[...this.pointers.values()].find(l=>l!==e),o=Math.hypot(e.x-r.x,e.y-r.y),a=Math.hypot(t.clientX-r.x,t.clientY-r.y);this.magnify(o/st(10,a))}else{this.free();let r=this.g.display;this.to[0]+=i*6.2/st(460,r.w),this.to[1]=lt(this.to[1]+n*7/r.h,.284,5.9)}e.x=t.clientX,e.y=t.clientY}}magnify(t){this.zoom=lt(this.zoom*t,.568,1.4),this.reveal=!1,this.g.ui.showroom()}place(t,e){let{car:i,keys:n,display:r}=this.g,o=this.to,a=+n.has("KeyD")-+n.has("KeyA"),l=+n.has("KeyW")-+n.has("KeyS");(a||l)&&(this.free(),this.to[0]+=a*1.71*e,this.to[1]=lt(this.to[1]+l*2.84*e,.284,5.9)),this.spin&&(this.to[0]+=e*.276);let c=this.pose;c[0]+=js(this.to[0]-c[0])*(1-es(-10*e));for(let A=1;A<c.length;A++)c[A]=li(c[A],this.to[A]*(A===6?this.zoom:1),10,e);let[h,f,d,u,p,x,g]=c,m=i.g;m.updateMatrixWorld(!0);let v=m.localToWorld(H(u,p,x));t.position.copy(m.localToWorld(H(u-Z(h)*d,f,x+ft(h)*d))),t.lookAt(v);let{w:b,h:_}=r,T=b/_,y=T<1.115,M=st(1,1.456/T);return t.fov=2*Math.atan(g*M)/Es,t.setViewOffset(b,_,0,_*(y?.113:.062),b,_),m.position.clone()}};function D2(s,t,e=!1){let i=s[t];if(!i)throw Error("Incomplete WebM field");let n=1,r=128;for(;!(i&r);)n++,r>>=1;if(t+n>s.length)throw Error("Truncated WebM field");let o=e?i:i&r-1,a=o===r-1;for(let l=1;l<n;l++)o=o*256+s[t+l],a=a&&s[t+l]===255;return{value:o,n,open:a}}function Vu(s,t){let e=D2(s,t,!0),i=t+e.n,n=D2(s,i),r=i+n.n;return{id:e.value,start:r,pos:i,len:n,end:r+n.value}}async function L2(s,t){if(!(t>0&&Number.isFinite(t)))return s;try{let e=new Uint8Array(await s.slice(0,16384).arrayBuffer()),i=Vu(e,0);if(i.id!==440786851)return s;let n=Vu(e,i.end);if(n.id!==408125543||!n.len.open)return s;let r=Vu(e,n.start);if(r.id!==357149030||r.end>e.length)return s;let o=1e6;for(let f=r.start;f<r.end;){let d=Vu(e,f);if(d.end>r.end||d.len.open||d.id===17545||d.id===191)return s;if(d.id===2807729){o=0;for(let u=d.start;u<d.end;u++)o=o*256+e[u]}f=d.end}let a=new Uint8Array(11);if(a.set([68,137,136]),!o)return s;new DataView(a.buffer).setFloat64(3,t*1e6/o);let l=r.len.n,c=2**(l*7),h=r.len.value+a.length;if(l>4||h>=c-1)return s;h+=c;for(let f=l-1;f>=0;f--)e[r.pos+f]=h%256,h=Math.floor(h/256);return new Blob([e.subarray(0,r.end),a,s.slice(r.end)],{type:s.type})}catch{return s}}$t();var nn=s=>document.getElementById(s),k2=s=>String(wt(s/6e4)).padStart(2,"0")+":"+String(wt(s/1e3)%60).padStart(2,"0"),z4=(s,t,e)=>s+" "+new Date(t).toISOString().replace("T"," ").replace(/:/g,"-").slice(0,19)+"."+e;function F4(s,t,e){let i=pt(1,(e?1280:1920)/st(s,t),(e?720:1080)/pt(s,t));return[st(2,se(s*i/2)*2),st(2,se(t*i/2)*2)]}function B4(s,t){let e=s.getAudioTracks().length>0,i=["video/mp4;codecs=avc1.42E028"+(e?",mp4a.40.2":""),"video/mp4","video/webm;codecs=vp8"+(e?",opus":""),"video/webm",""];for(let n of i)try{if(n&&MediaRecorder.isTypeSupported&&!MediaRecorder.isTypeSupported(n))continue;return new MediaRecorder(s,{...n?{mimeType:n}:{},videoBitsPerSecond:t?49e5:115e5,audioBitsPerSecond:16e4})}catch{}throw Error("No supported video encoder")}var Gu=class{constructor(t){this.g=t,this.active=null,this.clips=[],this.open=!1,this.surface=nn("world"),this.video=nn("playback"),this.enabled=!!(window.MediaRecorder&&this.surface.captureStream),this.refresh()}refresh(){let t=i=>this.g.ui.l(i),e=this.active;document.querySelectorAll('[data-a="record"]').forEach(i=>{let n=t(e?"stopRec":"startRec");i.setAttribute("aria-label",n),i.setAttribute("aria-pressed",String(!!e)),i.title=n+" [O]",i.classList.toggle("live",!!e),i.disabled=!!e?.ending,i.hidden=!this.enabled;let r=i.querySelector("time");r&&(r.textContent=e?k2(e.elapsed):t("rec"));let o=i.querySelector("span");o&&(o.textContent=n)}),document.querySelectorAll('[data-a="library"]').forEach(i=>{i.hidden=!!e||!this.clips.length,i.setAttribute("aria-label",t("clips")),i.title=t("clips")})}toggle(){this.active?this.stop():this.start()}start(){if(this.active||this.open)return;let t=this.g;if(!this.enabled){t.ui.notice(t.ui.l("noRecord"));return}let[e,i]=F4(this.surface.width,this.surface.height,t.touch),n=document.createElement("canvas");n.width=e,n.height=i;let r={canvas:n,w:e,h:i,elapsed:0,then:performance.now(),last:-1/0,parts:[],date:Date.now()};try{if(r.ctx=n.getContext("2d",{alpha:!1}),!r.ctx)throw Error("No drawing context");if(r.stream=n.captureStream(30),t.audio.ready&&t.audio.ctx.createMediaStreamDestination){r.mix=t.audio.ctx.createMediaStreamDestination(),t.audio.output.connect(r.mix);for(let a of r.mix.stream.getAudioTracks())r.stream.addTrack(a)}let o=r.rec=B4(r.stream,t.touch);o.ondataavailable=a=>{a.data.size&&r.parts.push(a.data)},o.onstop=()=>this.finish(r),o.onerror=()=>{r.failed=!0,this.stop()},this.active=r,o.start(1e3),this.refresh(),t.movie&&(t.movie.hide=!1,t.movieActive=performance.now())}catch{this.clean(r),this.active=null,this.refresh(),t.ui.notice(t.ui.l("noRecord"),4e3)}}clean(t){if(t.mix)try{this.g.audio.output.disconnect(t.mix)}catch{}t.stream?.getTracks().forEach(e=>e.stop()),t.canvas.width=t.canvas.height=1}sync(){let t=this.active;if(!t||t.ending)return;let e=this.g,i=performance.now(),n=!!(document.hidden||e.panel||e.state==="photo"||e.movie&&!e.movie.playing);try{n&&t.rec.state==="recording"&&t.rec.pause(),!n&&t.rec.state==="paused"&&(t.rec.resume(),t.then=i)}catch{this.stop()}if(!n){let r=wt(t.elapsed/1e3);t.elapsed+=i-t.then,wt(t.elapsed/1e3)!==r&&this.refresh()}t.then=i}frame(){let t=this.active;if(!t||t.ending||t.rec.state!=="recording")return;let e=performance.now();if(e-t.last<31.5)return;t.last=st(e-5,t.last+1e3/30);let{w:i,h:n,ctx:r}=t,o=this.surface;if(!o.width||!o.height)return;let a=pt(i/o.width,n/o.height),l=se((i-o.width*a)*.5),c=se((n-o.height*a)*.5);(l||c)&&(r.fillStyle="#010507",r.fillRect(0,0,i,n)),r.drawImage(o,l,c,i-2*l,n-2*c)}stop(t=!0){let e=this.active;!e||e.ending||(e.ending=!0,e.show=t,this.refresh(),e.rec.state!=="inactive"&&e.rec.stop())}async finish(t){if(this.active===t){if(t.ending=!0,this.clean(t),t.parts.length){let e=(t.parts[0].type||t.rec.mimeType||"video/webm").split(";")[0],i=z4(this.g.ui.l("gameTitle"),t.date,e.includes("mp4")?"mp4":"webm"),n=e.includes("webm")?[await L2(new Blob(t.parts,{type:e}),t.elapsed)]:t.parts,r=new File(n,i,{type:e,lastModified:t.date});this.active=null;let o={file:r,url:URL.createObjectURL(r),w:t.w,h:t.h,elapsed:t.elapsed,failed:t.failed};this.clips.push(o),(this.g.panel==="pause"||this.g.panel==="result")&&this.g.ui.dialog(),t.show!==!1&&this.review()}else this.active=null,this.g.ui.notice(this.g.ui.l("noClip"),3800);this.refresh()}}review(t=this.clips.length-1){if(!this.clips.length||this.active)return;let e=this.g;this.open||(this.returnFocus=document.activeElement,e.pause(),e.movie&&(e.movie.playing=!1,e.movieActive=performance.now()),e.keys.clear(),e.clearTouch(),this.open=!0,nn("shell").inert=!0,nn("clips").hidden=!1,e.audio.monitor&&(e.audio.monitor.gain.value=0)),this.index=(t+this.clips.length)%this.clips.length;let i=this.clips[this.index];this.video.pause(),this.video.src=i.url,this.video.load();let n=this.index+1+" / "+this.clips.length;nn("clipTitle").textContent=e.ui.l("clips")+"   "+(e.s.ar?"⁦"+n+"⁩":n),nn("clipDetails").textContent=k2(i.elapsed)+"    ·    "+i.w+" × "+i.h+"    ·    "+(i.file.size/1048576).toFixed(1)+" "+e.ui.l("mb"),nn("clipTip").textContent=e.ui.l(i.failed?"partialClip":"clipTip"),nn("clipPrev").hidden=nn("clipNext").hidden=this.clips.length<2;let r=!1;try{r=!!(navigator.share&&navigator.canShare?.({files:[i.file]}))}catch{}nn("shareClip").hidden=!r,nn("saveClip").focus({preventScroll:!0})}close(){this.open&&(this.video.pause(),this.video.removeAttribute("src"),this.video.load(),nn("clips").hidden=!0,nn("shell").inert=!1,this.open=!1,this.g.audio.monitor&&(this.g.audio.monitor.gain.value=1),this.g.last=performance.now(),this.g.keys.clear(),this.returnFocus?.focus?.({preventScroll:!0}))}action(t){let e=this.clips[this.index];if(e){if(t==="closeClip"&&this.close(),(t==="older"||t==="newer")&&this.review(this.index+(t==="older"?-1:1)),t==="saveClip"){let i=document.createElement("a");i.download=e.file.name,i.href=e.url,document.body.append(i),i.click(),i.remove()}t==="shareClip"&&(this.video.pause(),navigator.share({files:[e.file],title:this.g.ui.l("gameTitle")}).catch(i=>{i.name!=="AbortError"&&(nn("clipTip").textContent=this.g.ui.l("useSave"))}))}}};function U2({ua:s="",platform:t="",touches:e=0}){return/iPad/i.test(s)||/^iPad/i.test(t)?!0:/iPhone|iPod|Windows NT|Android|CrOS/i.test(s)?!1:(t==="MacIntel"||/Macintosh/i.test(s))&&e>0}function O4({ua:s="",mobile:t=!1,coarse:e=!1,touches:i=0,shortSide:n=1/0,platform:r=""}){return U2({ua:s,platform:r,touches:i})?!0:/Tablet|Kindle|Silk\//i.test(s)?!1:/iPhone|iPod|Windows Phone|IEMobile|Android.+Mobile/i.test(s)?!0:/Windows NT|Macintosh|CrOS|X11|Android/i.test(s)?!1:t&&n<=620?!0:e&&i>0&&n<=540}function V4(s,t,e){let i=e&&s<t;return{rotated:i,w:i?t:s,h:i?s:t}}function G4(s,t,e){return s.rotated?{x:e,y:s.h-t}:{x:t,y:e}}var Hu=class{constructor(){let t=navigator,e={ua:t.userAgent,platform:t.platform,touches:t.maxTouchPoints,mobile:t.userAgentData?.mobile,coarse:matchMedia("(pointer:coarse)").matches,shortSide:Math.min(screen.width,screen.height)};this.phone=O4(e),this.stage=document.getElementById("stage"),this.stage.toggleAttribute("data-ipad",U2(e)),this.stage.classList.toggle("handset",this.phone),this.update()}update(){let{w:t,h:e,rotated:i}=V4(innerWidth,innerHeight,this.phone),n=this.w!==t||this.h!==e||this.rotated!==i;return n&&(this.w=t,this.h=e,this.rotated=i,this.stage.style.width=t+"px",this.stage.style.height=e+"px",this.stage.classList.toggle("turned",i)),n}event(t){if(!this.rotated)return t;let{x:e,y:i}=G4(this,t.clientX,t.clientY);return{pointerId:t.pointerId,clientX:e,clientY:i}}async fullscreen(){try{let t=document.documentElement;!document.fullscreenElement&&!document.webkitFullscreenElement&&(t.requestFullscreen?await t.requestFullscreen({navigationUI:"hide"}):t.webkitRequestFullscreen&&await t.webkitRequestFullscreen()),this.phone&&(document.fullscreenElement||document.webkitFullscreenElement)&&await screen.orientation?.lock?.("landscape")}catch{}}toggle(){try{document.fullscreenElement?document.exitFullscreen()?.catch(()=>{}):document.webkitFullscreenElement?document.webkitExitFullscreen?.():this.fullscreen()}catch{}}},Wu=class{constructor(t){this.game=t,this.keys=t.touches,this.pads=document.getElementById("touch"),this.pads.hidden=!t.touch,document.getElementById("hud").classList.toggle("touch",t.touch),this.banks=new Map,this.buttons=Array.from(this.pads.querySelectorAll("button[data-key]")),this.pads.addEventListener("contextmenu",e=>e.preventDefault()),this.pads.addEventListener("lostpointercapture",e=>this.release(e.pointerId)),this.auto(!1)}auto(t){this.autoGas=this.game.touch&&t,document.getElementById("autoGas").setAttribute("aria-pressed",String(this.autoGas))}assign(t,e){let i=this.keys.get(t);if(e?this.keys.set(t,e.dataset.key):this.keys.delete(t),i!==e?.dataset.key)for(let n of this.buttons)n.classList.toggle("active",[...this.keys.values()].includes(n.dataset.key))}down(t,e){if(!(!this.game.touch||this.game.panel||!["count","run"].includes(this.game.state))){t.preventDefault(),this.banks.set(t.pointerId,e.closest(".drivekeys")),this.assign(t.pointerId,e);try{e.setPointerCapture(t.pointerId)}catch{}}}move(t){if(!this.banks.has(t.pointerId))return;let e=this.banks.get(t.pointerId),i=document.elementFromPoint(t.clientX,t.clientY)?.closest("button[data-key]");if(i&&i.closest(".drivekeys")===e)this.assign(t.pointerId,i);else if(e){let n=e.getBoundingClientRect(),r=t.clientX,o=t.clientY;(r<n.left-20||r>n.right+20||o<n.top-20||o>n.bottom+20)&&this.assign(t.pointerId,null)}}release(t){this.banks.delete(t),this.assign(t,null)}clear(){this.banks.clear(),this.keys.clear(),this.buttons.forEach(t=>t.classList.remove("active"))}};var H4=[{id:754775,title:"Sports Car Accelerating/Speeding Up Fast - Exhaust",author:"EvanBoyerman",link:"https://freesound.org/people/EvanBoyerman/sounds/754775/",license:"https://creativecommons.org/licenses/by/4.0/",label:"Load and coast"},{id:640609,title:"VEHCar_loud car starting and driving away_TK_SASSMKH8020.wav",author:"tim.kahn",link:"https://freesound.org/people/tim.kahn/sounds/640609/",license:"https://creativecommons.org/licenses/by/4.0/",label:"Ignition and idle"}];function N2(s){let t=(o,a)=>'<a href="'+a+'" target="_blank" rel="noopener noreferrer">'+o+"</a>",e=t("CC BY 4.0","https://creativecommons.org/licenses/by/4.0/"),i=t("Poly Haven","https://polyhaven.com/license"),n=t("Freesound","https://freesound.org/"),r=`<div class="credits">
  <a class="creatorLink" href="https://x.com/NawafAi_" target="_blank" rel="noopener noreferrer" dir="ltr" aria-label="${s?"حساب الصانع على منصة X":"Creator on X"} @NawafAi_">
   <svg aria-hidden="true" viewBox="0 0 24 24"><path fill="currentColor" d="M18.9 2H22l-7.6 8.7L23 22h-6.7l-5.2-6.8L5.2 22H2l7.6-8.7L1.3 2h6.8l4.7 6.2L18.9 2Zm-1.2 18h1.8L7.1 3.9h-2L17.7 20Z"/></svg>
   <span>@NawafAi_</span>
   <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 19 19 5M6 5h13v13"/></svg>
  </a>
  <div class="creditModel"><span>${s?"النموذج المستخدم":"Model used"}</span><bdi dir="ltr">GPT 6.3 Astra . Codex</bdi></div>
  <h3>${s?"المصادر":"Sources"}</h3>
  <div dir="ltr">`;for(let{title:o,author:a,link:l}of H4)r+="<p>"+t(o,l)+"<br><strong>"+a+"</strong> &nbsp; · &nbsp; "+e+"</p>";return r+='<p dir="auto">'+(s?"تم تقطيع تسجيلات المحرك وتعديل الترددات والسرعة ومزجها وفق حركة السيارة.":"The recordings were trimmed, filtered, resampled, looped and mixed in response to your driving.")+"</p>",r+="<p>"+i+" &nbsp; · &nbsp; "+n+" &nbsp; · &nbsp; CC0</p>",r+='<p dir="auto">'+(s?"بيانات الارتفاعات من هيئة المسح الجيولوجي الأمريكية":"SRTM data courtesy of the U.S. Geological Survey")+" &nbsp; · &nbsp; "+t("Mapzen Terrain Tiles","https://registry.opendata.aws/terrain-tiles/")+"</p>",r+="<p>Three.js &nbsp; · &nbsp; Barlow Condensed &nbsp; · &nbsp; Cairo &nbsp; · &nbsp; Outfit</p>",r+"</div></div>"}$t();var Ht=s=>document.getElementById(s),W4={auto:'<path d="M4 18H2v-6l2-3 2-5h12l2 5 2 3v6h-2v2h-3v-2H7v2H4zM4 10h16M2 8h2m16 0h2M5 13l3 1m8 0 3-1M9 17h6"/>',rotate:'<path d="M5 9C2 10 1 11 1 13c0 3 5 5 11 5s11-2 11-5c0-2-2-4-6-5M7 5l-3 4 4 2m11 10 3-4-4-2"/>',library:'<path d="M5 3h14v3H5zM2 9h20v12H2z"/><path d="m10 12 5 3-5 3z" fill="currentColor"/>',record:'<circle cx="12" cy="12" r="9"/><rect x="8" y="8" width="8" height="8" fill="#ff5347" stroke="none"/>',wipe:'<path d="M2 6Q12 1 22 6L18 16Q12 13 6 16Z"/><path d="M12 20 5 7m-.6.8L9 15"/>',rear:'<path d="M6 5h12q2 0 3 3l1 6q0 2-3 2H5q-3 0-3-2l1-6q1-3 3-3Zm6 11v3m-4 0h8M6 11l3-3m0 5 4-4"/>',skid:'<path d="m5 10 1-6h12l1 6m-15 4V9h16v5zm3-2h1m8 0h1M7 16q-5 2-1 3t-1 3m12-6q-5 2-1 3t-1 3"/>',stop:'<rect x="5" y="6" width="14" height="12" rx="2"/><path d="M2 4v16M22 4v16m-12-9v2m4-2v2"/>',film:'<path d="M3 5h18v14H3z" /><path fill="currentColor" stroke-width="1" d="m10 9 5 3-5 3z"/>',save:'<path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"/>',mark:'<path fill="currentColor" stroke="none" d="M0 22 15.8 2l3.5 4.5L7.1 22zm10.3 0L26 2l16 20H22.5l-3-4h13l-6.4-8.25L16.7 22z"/>',left:'<path d="m15 5-7 7 7 7"/>',right:'<path d="m9 5 7 7-7 7"/>',double:'<path stroke-width="3" d="m4 5 6 7-6 7M14 5l6 7-6 7"/>',sound:'<path d="M3 9h4l5-4v14l-5-4H3zM16 8q4 4 0 8m3-11q7 7 0 14"/>',mute:'<path d="M3 9h4l5-4v14l-5-4H3zM16 9l6 6m-6 0 6-6"/>',pad:'<path d="M7 5h10q3 0 4 5l1 5q1 7-4 3l-3-3H9l-3 3q-5 4-4-3l1-5q1-5 4-5Z"/><path d="M6 10.5h4M8 8.5v4M15 11.5h.1M18 9.5h.1"/>',full:'<path d="M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6"/>',flag:'<path d="M4 21V4c6-4 9 4 16 0v11c-7 4-10-4-16 0"/><path fill="currentColor" stroke="none" d="M4 4h5v5H4zm5 5h5v6H9zm5-4h6v5h-6Z"/>',tune:'<path d="M3 7h6m4 0h8M3 17h9m4 0h5"/><circle cx="10.5" cy="7" r="2.5"/><circle cx="14" cy="17" r="2.5"/>',moon:'<path d="M21 14.2A9.45 9.45 0 0 1 9.8 3 9.55 9.55 0 1 0 21 14.2Z"/><path d="M17.35 2.4v5.2m-2.6-2.6h5.2"/>',wet:'<path d="M6 15a4.3 4.3 0 0 1 0-8.6 6.46 6.46 0 0 1 12.2.8 4 4 0 0 1 0 7.8M10 13l-2 5m6-3-2 6m6-3-1 3"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',pause:'<path stroke-width="4" d="M8 5v14m8-14v14"/>',x:'<path d="m5 5 14 14M19 5 5 19"/>',zap:'<path fill="currentColor" stroke="none" d="m13 0-11 14h8l-2 10 14-16h-9l4-8z"/>',cam:'<path d="M3 7h4l2-3h6l2 3h4v13H3z"/><circle cx="12" cy="13" r="4"/>',restart:'<path d="M4 4v6h6M4 10a8.5 8.5 0 1 1 .9 6"/>',home:'<path d="m2 11 10-8 10 8M5 9v12h5v-7h4v7h5V9"/>',resume:'<path fill="currentColor" d="m6 4 14 8-14 8Z"/>'};function ur(s){return'<svg xmlns="http://www.w3.org/2000/svg" viewBox="'+(s==="mark"?"0 0 42 25":"0 0 24 24")+'" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">'+W4[s]+"</svg>"}document.querySelectorAll("[data-i]").forEach(s=>s.innerHTML=ur(s.dataset.i));var q4={gameTitle:["Fayfa Rush","سباق فيفاء"],ar:["Language","اللغة"],loading:["Building the mountain","جارٍ تجهيز الجبل"],location:["JAZAN  /  SAUDI ARABIA","جازان  /  المملكة العربية السعودية"],speedUnit:["KM/H","كم/س"],sec:["s","ث"],rec:["REC","تسجيل"],mb:["MB","م.ب"],close:["Close","إغلاق"],previous:["Previous","السابق"],next:["Next","التالي"],prevRace:["Previous race","السباق السابق"],nextRace:["Next race","السباق التالي"],seek:["Seek","تحديد موضع العرض"],playPause:["Play or pause replay","تشغيل العرض أو إيقافه مؤقتًا"],switchCam:["Switch camera","تغيير الكاميرا"],focus:["Depth of field","عمق المجال"],indirect:["Indirect light","الإضاءة غير المباشرة"],resolution:["Photo resolution","دقة الصورة"],darker:["Lower exposure","خفض التعريض"],brighter:["Raise exposure","زيادة التعريض"],restoring:["Graphics reset · Restoring…","جارٍ استعادة الرسومات…"],noGraphics:["Could not start 3D graphics. Open this file in Chrome or Edge with hardware acceleration enabled.","تعذّر تشغيل الرسومات ثلاثية الأبعاد. افتح الملف في كروم أو إيدج بعد تفعيل تسريع الرسومات."],garage:["Garage","المرآب"],kit:["Livery","التصميم"],rims:["Wheels","الجنوط"],bars:["Stripes","الخطوط"],raceNow:["Race","انطلق"],orbitTip:["Drag to orbit   ·   Scroll to zoom","اسحب للتدوير   ·   مرّر للتقريب"],phoneOrbit:["Drag to orbit   ·   Pinch to zoom","اسحب للتدوير   ·   قرّب بإصبعين"],rotate:["Auto rotate","دوران تلقائي"],nextCar:["Next car","السيارة التالية"],previousCar:["Previous car","السيارة السابقة"],garageKey:["Press V in the main menu to visit the garage.","اضغط V في القائمة الرئيسية لدخول المرآب."],startRec:["Record video","تسجيل فيديو"],stopRec:["Stop recording","إيقاف التسجيل"],clips:["Clips","المقاطع"],shareClip:["Share","مشاركة"],saveClip:["Save video","حفظ الفيديو"],clipTip:["Save to keep this clip after closing the game.","احفظ المقطع للاحتفاظ به بعد إغلاق اللعبة."],useSave:["Couldn’t share. Use Save video.","تعذرت المشاركة. استخدم حفظ الفيديو."],noRecord:["Video recording is unavailable in this browser.","تسجيل الفيديو غير متاح في هذا المتصفح."],noClip:["No frames captured. Try a longer clip.","لم تُسجّل أي لقطة. جرّب تسجيل مقطع أطول."],partialClip:["Recording stopped early. You can save the captured part.","توقف التسجيل مبكرًا. يمكنك حفظ الجزء المسجل."],recordTip:["Tap the red circle to record. Tap again to review and save the video.","اضغط على الدائرة الحمراء للتسجيل ثم اضغط عليها مجددًا لمشاهدة المقطع وحفظه."],filmKey:["Press O to start or stop video recording.","اضغط O لبدء تسجيل الفيديو أو إيقافه."],autoGas:["Auto gas","تسارع تلقائي"],gasLabel:["Gas","تسارع"],wipe:["Wipers","المسّاحات"],thumbMode:["Touch controls","التحكم باللمس"],drivingTip:["Hold Gas to accelerate. Slide up to Boost, or across to Brake. Hold Drift while steering.","اضغط مطولًا للتسارع. اسحب للأعلى للتعزيز أو لليسار للفرملة. اضغط على الانجراف أثناء التوجيه."],handsFree:["Tap Auto gas to keep accelerating. Brake takes priority. Hold the mirror to look back.","اضغط على تسارع تلقائي لمواصلة التسارع. الفرامل لها الأولوية. اضغط مطولًا على المرآة للنظر للخلف."],phoneView:["Tap the camera to change view. In the driver’s seat, tap the wiper to clear the glass.","اضغط على الكاميرا لتغيير المنظور. من مقعد السائق اضغط على المسّاحات لتنظيف الزجاج."],preview:["Flyover","جولة جوية"],exit:["Exit","خروج"],replay:["Watch replay","إعادة العرض"],replayTitle:["Race replay","إعادة السباق"],director:["Director","تلقائي"],trackside:["Trackside","جانب الطريق"],drone:["Aerial","جوي"],front:["Front","أمامي"],quarter:["Rear","خلفي"],start:["Start race","ابدأ السباق"],setup:["Race setup","إعدادات السباق"],drive:["Drive","قيادة"],drift:["Drift","انجراف"],boost:["Boost","تعزيز"],cam:["Camera","الكاميرا"],brake:["Brake","فرامل"],time:["Race time","الوقت"],pause:["Paused","توقف مؤقت"],guide:["Controls","طريقة اللعب"],credits:["Credits","الصانع والمصادر"],shortcut:["Use 1–6 for direct camera selection. X or RB sweeps the wipers in the driver’s seat. H hides the display, V opens photo mode, M mutes sound and F switches full screen.","الأرقام 1–6 لاختيار الكاميرا، وX أو RB لمسح الزجاج من مقعد السائق، وH لإخفاء واجهة السباق، وV للتصوير، وM لكتم الصوت، وF لملء الشاشة."],resume:["Resume","متابعة"],restart:["Restart race","إعادة السباق"],menu:["Main menu","القائمة الرئيسية"],playAgain:["Race again","سباق جديد"],photo:["Photo mode","وضع التصوير"],pinchTip:["Drag to orbit  ·  Pinch to zoom","اسحب للتدوير · باعد بين إصبعين للتقريب"],photoTip:["Drag to orbit  ·  Scroll to zoom  ·  H hides controls","اسحب للتدوير · مرّر للتقريب · H لإخفاء الأزرار"],back:["Back","رجوع"],capture:["Save photo","حفظ الصورة"],motion:["Motion blur","ضبابية الحركة"],stripe:["Racing stripes","خطوط السباق"],weather:["Conditions","الأجواء"],race:["Event","السباق"],level:["Difficulty","الصعوبة"],view:["Camera","الكاميرا"],quality:["Graphics","الرسومات"],volume:["Volume","مستوى الصوت"],audio:["Sound","الصوت"],on:["On","تشغيل"],off:["Off","إيقاف"],apply:["Done","تم"],rank:["Position","المركز"],progress:["Progress","التقدم"],best:["Best","الأفضل"],yourBest:["Personal best","أفضل وقت لك"],split:["Sector","القطاع"],turn:["Bend","منعطف"],hard:["Tight turn","منعطف حاد"],hairpin:["Hairpin","منعطف دبوسي"],left:["Left","يسار"],right:["Right","يمين"],finish:["Finish","النهاية"],go:["GO!","انطلق"],hold:["Hold W or ↑ to accelerate","اضغط مطولًا على W أو ↑ للانطلاق"],touchHold:["Hold the right pedal to accelerate","اضغط مطولًا على الدواسة اليمنى للانطلاق"],tapSound:["Click anywhere for engine sound","انقر في أي مكان لتشغيل صوت المحرك"],controllerHold:["Hold RT to accelerate","اضغط مطولًا على RT للانطلاق"],charged:["Boost ready","التعزيز جاهز"],high:["Top speed","أعلى سرعة"],sliding:["Drift distance","مسافة الانجراف"],clean:["Wall hits","اصطدامات بالحواجز"],podium:["Podium finish","على منصة التتويج"],victory:["Victory","الفوز"],complete:["Race complete","انتهى السباق"],newBest:["New record","رقم قياسي جديد"],run:["Time trial","سباق الزمن"],score:["Finish position","الترتيب"],keyboard:["Keyboard","لوحة المفاتيح"],gamepad:["Controller","وحدة التحكم"],steer:["Steer","توجيه"],gas:["Accelerate","تسارع"],reset:["Recover car","استعادة السيارة"],pauseAction:["Pause","توقف مؤقت"],rear:["Look back","انظر للخلف"],fullscreen:["Fullscreen","ملء الشاشة"],mute:["Toggle sound","كتم الصوت"],hint:["Brake before hairpins. Hold drift while steering to slide. Draft behind rivals or drift to refill boost.","خفّف السرعة قبل المنعطفات الحادة. اضغط زر الانجراف مع التوجيه. اشحن التعزيز بالانجراف أو القيادة خلف المنافسين."],ghostHint:["Your best time trial saves a ghost for these conditions and difficulty on this device.","يُحفظ أفضل أداء لك في سباق الزمن على هذا الجهاز لتتسابق مع شبحك في الأجواء ومستوى الصعوبة نفسيهما."],tourHint:["Tour helps you turn and brakes for tight corners.","يساعدك وضع الجولة في التوجيه والفرملة قبل المنعطفات."],sportHint:["Sport gives light steering assistance. You control the brakes.","مساعدة خفيفة في التوجيه، وأنت تتحكم في الفرامل."],expertHint:["Expert has the fastest rivals and minimal steering assistance.","منافسون أسرع مع أقل قدر من مساعدة التوجيه."],local:["Record saved on this device","تم حفظ الرقم على هذا الجهاز"],unsaved:["Local saving unavailable","الحفظ المحلي غير متاح"],recover:["Back on track","عدت إلى المسار"],m:["m","م"],km:["km","كم"],six:["6 cars","٦ سيارات"],solo:["Solo","فردي"]},X4=[["Summit sprint","سباق القمة"],["Valley descent","نزول الوادي"],["Uphill time trial","توقيت الصعود"],["Downhill time trial","توقيت النزول"]],Y4={model:[vu,["صقر GT","برق R","نمر"]],kit:[["Street","Works","Peaks"],["أساسي","حلبة","القمم"]],rims:[["Blade","Turbine","Mesh"],["شفرة","توربين","شبكي"]],angles:[["Orbit","Front","Side","Wheel","Rear","High"],["دوران","أمام","جانب","عجلة","خلف","أعلى"]],volume:[["20%","40%","60%","80%","100%"],["٢٠٪","٤٠٪","٦٠٪","٨٠٪","١٠٠٪"]],level:[Hv,["جولة","رياضي","خبير"]],weather:[as.map(s=>s.name),["وهج الغروب","صباح الجبل","بعد المطر","الشفق","منتصف الليل","مطر وشمس"]],view:[["Chase","Far chase","Bonnet","Bumper","Wheel cam","Driver’s seat"],["مطاردة","مطاردة بعيدة","غطاء المحرك","مقدمة السيارة","كاميرا العجلة","مقعد السائق"]],quality:[["Auto","Performance","High","Ultra"],["تلقائي","أداء","عالي","فائق"]],colors:[sr.map(s=>s[0]),["شمسي","لؤلؤي","يشمي","ليموني","كوبالت","قرمزي","بنفسجي","كربوني"]],sector:[Zm,["طريق الوادي","مدرجات البن","جسر السحاب","القرية العليا","طريق القمة"]]},F2="fayfa-rush-1:";function A0(s,t=null){try{return JSON.parse(localStorage.getItem(F2+s))??t}catch{return t}}function E0(s,t){try{return localStorage.setItem(F2+s,JSON.stringify(t)),!0}catch{return!1}}var C0={model:3,kit:3,rims:3,mode:4,weather:as.length,level:3,view:6,quality:4,paint:8,volume:5,audio:2,ar:2,stripe:2,motion:2};function B2(){let s={model:0,kit:1,rims:0,mode:0,level:1,weather:0,view:0,quality:0,paint:0,volume:3,audio:1,ar:0,stripe:0,motion:1},t=A0("settings",{});for(let e in s)Number.isInteger(t[e])&&t[e]>=0&&t[e]<C0[e]&&(s[e]=t[e]);return s.languageChosen=t.languageChosen===!0,s.languageChosen||(s.ar=0),s}var Z4=s=>5*se(Math.sqrt(17.36/q(s))*.72),Re=(s,t)=>{let e=Ht(s);e.textContent!==String(t)&&(e.textContent=t)},z2=(s,t,e,i=!1)=>'<button data-a="'+s+'" class="'+(i?"action":"menuButton")+'"><i>'+ur(t)+"</i><span>"+e+"</span></button>",qu=class{constructor(t){this.game=t,this.s=t.s,this.ar=this.s.ar,this.lang(),this.select=-1,this.pulse=0,this.noticeTime=0}l(t){return q4[t]?.[this.ar]||t}choice(t,e=this.s[t]){return t==="ar"?e?"العربية":"English":t==="mode"?X4[e][this.ar]:t==="audio"||t==="stripe"||t==="motion"?this.l(e?"on":"off"):Y4[t][this.ar][e]}lang(){this.ar=this.s.ar,document.documentElement.lang=this.ar?"ar":"en",document.documentElement.dir=this.ar?"rtl":"ltr";let t=this.l("gameTitle");document.title=t+(this.ar?" • جازان، السعودية":" • Jazan, Saudi Arabia"),document.body.classList.toggle("ar",!!this.ar),Re("lang",this.ar?"English":"العربية"),Ht("lang").lang=this.ar?"en":"ar",this.game.state==="loading"&&Re("loading",this.l("loading"));let e=t.toUpperCase().split(" "),i=document.querySelector("#home h1");i.setAttribute("aria-label",e.join(" ")),i.firstElementChild.textContent=e[0],i.lastElementChild.firstChild.data=e[1];for(let r of document.querySelectorAll("#cardtop strong,.loader strong"))r.firstChild.data=e[0]+" ",r.lastElementChild.textContent=e[1];document.querySelectorAll("[data-l]").forEach(r=>r.textContent=this.l(r.dataset.l));let n=(r,o,a="")=>{for(let l of document.querySelectorAll(r))l.title=this.l(o)+(a&&!this.game.touch?" ["+a+"]":""),l.setAttribute("aria-label",this.l(o))};for(let[r,o,a]of[["audio","mute","M"],["full","fullscreen","F"],["guide","guide","H"],["preview","preview"],["prev","prevRace"],["carBack","previousCar"],["carNext","nextCar"],["bars","stripe"],["rotate","rotate"],["lens","switchCam","C"],["wipe","wipe","X"],["pause","pauseAction","P"],["closeClip","close"],["older","previous"],["newer","next"],["save","capture"],["photo","photo","V"],["toggle","playPause"]])n('[data-a="'+r+'"]',o,a);n("#raceSel button:last-child","nextRace"),n("#scrub","seek"),n("#cardtop button","close"),n("#compensate button:first-child","darker"),n("#compensate button:last-child","brighter");for(let[r,o,a]of[["mode","cam","C"],["lens","focus","B"],["sky","weather","T"],["indirect","indirect","I"],["resolution","resolution","K"]])Ht("picture-"+r).title=this.l(o)+(this.game.touch?"":" ["+a+"]");Ht("weather").title=this.l("weather")+(this.game.touch?"":" [T]");for(let[r,o]of Object.entries({KeyQ:"rear",ShiftLeft:"boost",KeyW:"gasLabel"}))document.querySelector('#touch [data-key="'+r+'"]').setAttribute("aria-label",this.l(o));document.querySelector("#steerPad [data-key=KeyA]").setAttribute("aria-label",this.ar?"انعطف يسارًا":"Steer left"),document.querySelector("#steerPad [data-key=KeyD]").setAttribute("aria-label",this.ar?"انعطف يمينًا":"Steer right"),Ht("garageBtn").title=this.l("garage")+(this.game.touch?"":" [V]"),Ht("carTip").querySelector("span").textContent=this.l(this.game.touch?"phoneOrbit":"orbitTip"),this.home(),this.game.clips?.refresh()}home(){let t=this.s;Re("event",this.choice("mode")),Re("stats",this.ar?this.l(t.mode<2?"six":"solo")+"  •  "+this.choice("level")+"  •  ٦٫٧٨ كم":"6.78 KM  •  "+this.l(t.mode<2?"six":"solo")+"  •  "+this.choice("level")),Re("conditions",this.choice("weather")),document.querySelector("#weather i").innerHTML=ur(t.weather===4?"moon":as[t.weather].rain?"wet":"sun"),Re("modelname",this.choice("model").toUpperCase()),Re("colorname",this.choice("colors",t.paint)),Ht("swatches").innerHTML=sr.map((e,i)=>'<button data-a="paint" data-n="'+i+'" title="'+this.choice("colors",i)+'" aria-label="'+this.choice("colors",i)+'" aria-pressed="'+(t.paint===i)+'" style="--paint:'+e[1]+'"></button>').join(""),document.querySelector("[data-a=audio] i").innerHTML=ur(t.audio?"sound":"mute"),this.game.garage&&this.showroom()}showroom(){let t=this.game.garage,e=this.s;if(!t)return;Re("modelTitle",this.choice("model").toUpperCase());let i="0"+(e.model+1)+" / 03";Re("carSeries",this.ar?"السيارة  ⁦"+i+"⁩":"CAR  "+i),Re("garageColor",this.choice("colors",e.paint)),Re("garageWeather",this.choice("weather")),Re("angleName",this.choice("angles",t.angle)),Re("kitCode",this.choice("kit")),Re("rimType",this.choice("rims",(e.rims+e.model)%3)),Ht("garageSky").querySelector("i").innerHTML=Ht("weather").querySelector("i").innerHTML,Ht("turntable").setAttribute("aria-pressed",String(t.spin)),Ht("bars").setAttribute("aria-pressed",String(!!e.stripe)),Ht("carTip").classList.toggle("gone",!t.reveal),Ht("palette").dataset.color!==e.paint+"-"+e.ar&&(Ht("palette").innerHTML=Ht("swatches").innerHTML.replaceAll("data-n=","data-tone="),Ht("palette").dataset.color=e.paint+"-"+e.ar)}state(){let{state:t,panel:e}=this.game,i=t==="menu";Ht("home").hidden=!i||!!e,Ht("garage").hidden=t!=="garage",t==="garage"&&this.showroom(),Ht("shade").style.opacity=i||t==="result"?1:0,Ht("hud").hidden=!!e||!["run","count"].includes(t),Ht("dialog").hidden=!e,Ht("photoHud").hidden=t!=="photo",t==="photo"&&(document.querySelector('[data-l="photoTip"]').textContent=this.l(this.game.touch?"pinchTip":"photoTip")),Ht("cinema").hidden=t!=="cinema",e&&this.dialog(),this.game.clips?.refresh()}dialog(t=!1){let e=this.game,i=this.s,n=e.panel,r=d=>this.l(d),o=e.race,a="",l=r(n);Ht("card").className=n==="guide"?"guidance":n;let c=(d,u,p=d)=>z2(d,u,r(p)),h=(d,u,p=d)=>z2(d,u,r(p),!0),f="<p>"+r(["tourHint","sportHint","expertHint"][i.level])+"</p>";if(Ht("cardtop").querySelector("button").hidden=n==="result",n==="setup"){let d=["view","quality","motion","volume","audio","ar"];e.state==="menu"&&d.unshift("mode","weather","level","stripe"),a=d.map(u=>'<button class="opt" data-a="option" data-id="'+u+'"><span>'+r(u==="mode"?"race":u)+'</span><b><i class="backOpt">'+ur("right")+"</i>"+this.choice(u)+"<i>"+ur("right")+"</i></b></button>").join("")+(e.state==="menu"?f:"")+h("back","right","apply")}else if(n==="guide"){let d=[["gas","W  /  ↑","RT"],["brake","S  /  ↓","LT"],["steer","A D  /  ← →",this.ar?"العصا اليسرى":"Left stick"],["drift","SPACE","A"],["boost","SHIFT","X"],["view","C","Y"],["rear","Q","LB"],["reset","R","B"],["pauseAction","ESC  /  P","MENU"]];e.touch?a='<small class="caption">'+r("thumbMode")+"</small>"+["drivingTip","handsFree","phoneView","recordTip","hint","ghostHint"].map(u=>"<p>"+r(u)+"</p>").join("")+c("credits","right")+h("back","left","back"):a='<small class="caption">'+r("keyboard")+"  /  "+r("gamepad")+"</small>"+d.map(([u,p,x])=>'<div class="helpRow"><span>'+r(u)+"</span><b>"+p+" &nbsp; · &nbsp; "+x+"</b></div>").join("")+"<p>"+r("hint")+"</p><p>"+r("ghostHint")+"</p><p>"+r("shortcut")+" "+r("filmKey")+" "+r("garageKey")+"</p>"+c("credits","right")+h("back","left","back")}else if(n==="credits")l=this.ar?"الصانع":"Creator",a=N2(this.ar)+h("back","left","back");else if(n==="pause")a="<p>"+this.choice("mode")+" &nbsp; / &nbsp; "+vn(o.clock)+"</p>"+h("resume","resume")+(e.touch&&e.state==="run"?c("recover","restart","reset"):"")+c("restart","restart")+(e.film?.last>=2?c("replay","film"):"")+c("photo","cam")+c("setup","tune")+c("guide","pad")+c("menu","home");else if(n==="result"){l=r(o.trial?e.pb?"newBest":"complete":o.rank===1?"victory":o.rank<4?"podium":"complete");let d=[[o.trial?"yourBest":"score",o.trial?vn(e.record?.time??o.you.done):o.rank+" / 6"],["high",Ns(o.maxSpeed)+" "+r("speedUnit")],["sliding",se(o.drifted)+" "+r("m")],["clean",o.hits]];a='<b class="resultTime">'+vn(o.you.done)+'</b><small class="caption">'+(e.pb?e.saved?r("newBest")+" · "+r("local"):r("unsaved"):r("best")+" "+vn(e.record?.time))+'</small><div class="table">'+d.map(([u,p])=>"<div>"+r(u)+"<b>"+p+"</b></div>").join("")+"</div>"+h("restart","restart","playAgain")+c("replay","film")+c("photo","cam")+c("menu","home")}if((n==="pause"||n==="result")&&e.clips){let d=e.clips.active?c("record","record","stopRec"):e.clips.clips.length?c("library","library","clips"):"";a=a.replace(c("menu","home"),d+c("menu","home"))}Re("dialogtitle",l),Ht("content").innerHTML=a,t?this.focus(0):(Ht("card").scrollTop=0,this.select=-1)}list(){let t=this.game;return[...document.querySelectorAll(t.panel?"#content button":t.state==="menu"?"#play,#garageBtn,#setupBtn,#raceLabel,#weather,#home nav button":t.state==="garage"?"#garage button":"#photoHud button")].filter(e=>e.offsetWidth)}focus(t){let e=this.list();if(!e.length)return;if(!this.game.panel&&this.game.state==="menu"){let n=["play","garage","setup","next","conditions","record","library","preview","lang","audio","guide","full"];e.sort((r,o)=>n.indexOf(r.dataset.a)-n.indexOf(o.dataset.a))}this.select<0?this.select=0:this.select=(this.select+e.length+t)%e.length;let i=e[this.select];i.focus({preventScroll:!0}),this.game.panel&&i.scrollIntoView({block:"nearest"})}movie(){let t=this.game,e=t.movie,i=a=>this.l(a);Re("movieTitle",i(e.preview?"preview":"replayTitle")),Re("filmLens",e.style<5?i(["director","quarter","drone","front","trackside"][e.style]):this.choice("view",[4,5,2,0][e.style-5]));let n=a=>wt(a/60)+":"+String(wt(a)%60).padStart(2,"0");Re("filmTime",n(e.time)+" / "+n(e.duration));let r=e.time/e.duration;Ht("scrub").value=1e3*r,Ht("scrub").style.setProperty("--progress",100*r+"%");let o=e.playing?"pause":"resume";Ht("filmPlay").dataset.i!==o&&(Ht("filmPlay").dataset.i=o,Ht("filmPlay").innerHTML=ur(o)),Ht("cinema").classList.toggle("dim",!!(e.hide||e.playing&&!t.clips?.active&&performance.now()-t.movieActive>3300))}notice(t,e=1700){Re("notice",t),Ht("notice").hidden=!1,clearTimeout(this.noticeTime),this.noticeTime=setTimeout(()=>Ht("notice").hidden=!0,e)}ready(t){Ht("trackLine").innerHTML="<em></em>"+t.check.map(e=>'<span style="left:'+100*(e+or)/Xo+'%"></span>').join(""),this.meter=Ht("trackLine").querySelector("em"),this.key=null,this.pulse=0,this.select=-1,Ht("pop").hidden=!0,Ht("flash").style.opacity=0,Re("rankTitle",this.l(t.trial?"progress":"rank")),Re("total",t.trial?"%":"/ 6"),Re("pb",this.game.record?.time?this.l("best")+"  "+vn(this.game.record.time):""),Re("ready",""),Re("prompt",""),Re("drift","")}message(t,e,i="var(--acid)"){let n=Ht("pop");n.hidden=!1,n.querySelector("b").textContent=t,n.querySelector("small").textContent=e,n.style.color=i,n.style.opacity=1,this.pulse=1.91}turn(t,e){let i=t.turns[t.turnIndex],n=i?i.d-e.d:Ti-e.d,r=!!i,o=i?q(i.k):0,a=i?.k>0?1:-1,l=o>.022?2:o>.012?1:0,c=Ht("navigator");if(c.hidden=n>228||!r&&n>400,c.hidden)return;if(this.key!==t.turnIndex){this.key=t.turnIndex,Re("turnName",r?this.l(["turn","hard","hairpin"][l])+" · "+this.l(a>0?"right":"left"):this.l("finish"));let d=["M7 27 L7 20 Q7 8 24 8 M17 2 L24 8 17 14","M7 27 L7 12 Q7 7 12 7 H24 M17 1 L24 7 17 13","M6 27 V12 C6 -1 24 -1 24 12 V23 M18 17 L24 24 30 17"][l];Ht("arrow").innerHTML=r?'<svg viewBox="-1 -1 34 34"><path transform="'+(a<0?"translate(32 0) scale(-1 1)":"")+'" stroke="currentColor" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round" fill="none" d="'+d+'"/></svg>':ur("flag")}let h=r&&e.v>t.ref(e.d+6)*1.085;Re("turnSpeed",n<7?h?this.l("brake"):r?se(Z4(i.k))+" "+this.l("speedUnit").toLowerCase():this.l("finish"):se(n/5)*5+" "+this.l("m")+(h?"  ·  "+this.l("brake"):""));let f=h?"#ff7852":l===2?"#ffbd45":"var(--acid)";c.style.setProperty("--accent",f),Ht("turnSpeed").style.color=h?f:"white"}hud(t){let e=this.game,i=e.race,n=i.you;Ht("hud").classList.toggle("seat",e.s.view===5&&!e.input.look&&e.state==="run");let r=lt((n.d+or)/Xo),o=this.choice("sector",i.dir===1?i.splits.length:4-i.splits.length);Re("place",i.trial?wt(r*100):i.rank),Re("timer",vn(i.clock)),Re("speed",Ns(n.v)),Re("gear",n.gear),Re("area",o),Re("left",Ti-n.d>999?((Ti-st(0,n.d))/1e3).toFixed(2)+" "+this.l("km"):st(0,se(Ti-n.d))+" "+this.l("m")),this.meter.style.width=r*100+"%",Ht("rev").firstChild.style.clipPath="inset(0 "+(1-Mu(n.v,n.gear))*100+"% 0 0)",Ht("bar").firstChild.style.width=n.charge*100+"%",Ht("nitro").classList.toggle("firing",n.boost);let a=e.state==="count"?Math.ceil(e.count):i.clock<.74?this.l("go"):"";Re("ready",a),Re("prompt",n.v<.4&&i.clock<14&&(!e.input.gas||i.clock===0)?this.l(e.gamepad?"controllerHold":e.touch?"touchHold":"hold"):""),Re("drift",i.combo>5?this.l("drift")+(this.ar?"  ⁦+":"  +")+se(i.combo)+(this.ar?"⁩ ":" ")+this.l("m"):n.boost?this.l("boost"):""),Ht("flash").style.opacity=e.shake*1.59,this.pulse>0&&(this.pulse-=t,Ht("pop").style.opacity=lt(this.pulse*3.2),this.pulse<=0&&(Ht("pop").hidden=!0)),this.turn(i,n),this.map(i)}map(t){let e=Ht("navmap"),i=e.getContext("2d");i.clearRect(0,0,510,450);let n=t.you,r=n.p,o=1.16,a=r.rx,l=r.rz,c=p=>[255+o*((p.x-r.x)*a+(p.z-r.z)*l),298+o*((p.z-r.z)*a-(p.x-r.x)*l)];i.lineCap="round",i.lineJoin="round",i.beginPath();let h=pt(n.d+481,Ti),f={x:0,z:0};function d(p){Ym(p,t.dir,f);let x=f.x-r.x,g=f.z-r.z;i.lineTo(255+o*(x*a+g*l),298+o*(g*a-x*l))}for(let p=n.d-150;p<=h;p+=4)d(p);d(h),i.strokeStyle="#03171cbd",i.lineWidth=22,i.stroke(),i.strokeStyle="#e8f8f8",i.lineWidth=9,i.stroke(),i.beginPath();for(let p=n.d;p<=h;p+=4)d(p);i.strokeStyle="#cbff1e",i.lineWidth=8,i.stroke();function u(p,x,g=10){let[m,v]=c(p);i.beginPath(),i.arc(m,v,g,0,Ut),i.fillStyle=x,i.fill(),i.strokeStyle="#061a20",i.lineWidth=3.5,i.stroke()}Ti-n.d<460&&u(_i(Ti,0,t.dir),"white",14);for(let p of t.cars)p!==n&&q(p.d-n.d)<412&&u(p.p,"#ff8849");if(i.save(),i.translate(255,298),i.rotate(n.angle),i.beginPath(),i.moveTo(0,-23),i.lineTo(17,18),i.lineTo(0,11),i.lineTo(-17,18),i.closePath(),i.fillStyle="#54ffea",i.fill(),i.strokeStyle="#061c20",i.lineWidth=4.5,i.stroke(),i.restore(),!this.mapFade){let p=this.mapFade=i.createRadialGradient(255,225,115,255,225,224);p.addColorStop(0,"#000"),p.addColorStop(1,"#0000")}i.fillStyle=this.mapFade,i.globalCompositeOperation="destination-in",i.fillRect(0,0,510,450),i.globalCompositeOperation="source-over"}};fe();var R0="fayfa-rush",j4="fayfa_rush",$4=18e3,K4=70,J4=2e4,O2=[16731960,2282478,16436245,11032055,3462041,16478597];function Q4(){let s=new URLSearchParams(location.search),t=s.get("uid")||"",e=s.get("handle")||"";try{t||(t=localStorage.getItem("clay_uid")||""),t||(t="fr_"+Math.random().toString(36).slice(2,10)+Date.now().toString(36).slice(-4),localStorage.setItem("clay_uid",t)),e||(e=localStorage.getItem("clay_handle")||""),e||(e="Rally-"+(100+Math.floor(Math.random()*899)),localStorage.setItem("clay_handle",e))}catch{t||(t="fr_"+Math.random().toString(36).slice(2,10)),e||(e="Rally-"+(100+Math.floor(Math.random()*899)))}return{uid:t,handle:e.slice(0,20)}}function tT(s){let t=0;for(let e=0;e<s.length;e++)t=t*33+s.charCodeAt(e)|0;return O2[Math.abs(t)%O2.length]}function eT(){let s="abcdefghjkmnpqrstuvwxyz23456789",t="";for(let e=0;e<6;e++)t+=s[Math.floor(Math.random()*s.length)];return t}function V2(s,t,e,i,n,r){let o=s.getContext("2d");if(!o)return;let a=s.width,l=s.height;o.clearRect(0,0,a,l),o.fillStyle=r?"rgba(14, 48, 62, 0.92)":"rgba(8, 22, 27, 0.88)",o.strokeStyle=r?"#38f8ff":"#f5b841",o.lineWidth=4,o.beginPath(),o.roundRect(8,8,a-16,l-16,18),o.fill(),o.stroke(),o.textAlign="center",o.textBaseline="middle",o.fillStyle="#f6fbf9",o.font="700 28px system-ui, -apple-system, sans-serif",o.fillText(e,a/2,38),o.fillStyle=r?"#67f8ff":"#ffd166",o.font="700 22px ui-monospace, SFMono-Regular, monospace",o.fillText(`${i} KM/H  ·  ${n}%`,a/2,74),t.needsUpdate=!0}function I0(s,t,e){let i=tT(s),n=new Gi;n.name=`clay-rally-rival-${s}`;let r=new Gi;n.add(r);let o=new Ji({color:i,roughness:.28,metalness:.55}),a=new Ji({color:1382685,roughness:.72,metalness:.2}),l=new Ji({color:1057323,roughness:.12,metalness:.8}),c=new Ji({color:16251644,roughness:.35,metalness:.25}),h=new Ji({color:14279916,roughness:.25,metalness:.85}),f=new Ze({color:16774868}),d=new Ze({color:16722746}),u=new xe(new ri(1.88,.56,4.35),o);u.position.set(0,.58,0),r.add(u);let p=new xe(new ri(.38,.04,4.37),c);p.position.set(0,.865,0),r.add(p);let x=new xe(new ri(1.52,.5,2.05),l);x.position.set(0,1.08,.22),r.add(x);let g=new xe(new ri(1.44,.08,1.6),o);g.position.set(0,1.35,.25),r.add(g);let m=new xe(new ri(1.82,.08,.36),a);m.position.set(0,1.18,1.98),r.add(m);for(let F of[-.62,.62]){let V=new xe(new ri(.08,.34,.22),a);V.position.set(F,1,1.96),r.add(V)}let v=new xe(new ri(1.94,.1,.35),a);v.position.set(0,.28,-2.08),r.add(v);for(let F of[-.64,.64]){let V=new xe(new ri(.36,.16,.08),f);V.position.set(F,.66,-2.18),r.add(V)}let b=new Ze({color:16774345,transparent:!0,opacity:.22,blending:Hi,depthWrite:!1}),_=new To(1.45,9.5,12,1,!0);for(let F of[-.6,.6]){let V=new xe(_,b);V.rotation.x=Math.PI/2,V.position.set(F,.6,-6.9),r.add(V)}let T=new xe(new ri(1.74,.14,.08),d);T.position.set(0,.72,2.18),r.add(T);let y=new Gi,M=new Ze({color:3929599,transparent:!0,opacity:.85,blending:Hi,depthWrite:!1});for(let F of[-.42,.42]){let V=new xe(new To(.18,1.45,10),M);V.rotation.x=Math.PI/2,V.position.set(F,.38,2.85),y.add(V)}let A=new xe(new Oe(2.3,4.6),new Ze({color:2550015,transparent:!0,opacity:.32,blending:Hi,depthWrite:!1,side:Lt}));A.rotation.x=-Math.PI/2,A.position.set(0,.08,.1),y.add(A),y.visible=!1,r.add(y);let S=[],w=new Ss(.35,.35,.28,14);w.rotateZ(Math.PI/2);let E=new Ss(.22,.22,.3,8);E.rotateZ(Math.PI/2);let C=new ri(.32,.38,.06),R=[[-.96,.35,-1.32],[.96,.35,-1.32],[-.96,.35,1.32],[.96,.35,1.32]];for(let[F,V,it]of R){let Q=new Gi;Q.position.set(F,V,it),Q.add(new xe(w,a)),Q.add(new xe(E,h)),Q.add(new xe(C,a)),r.add(Q),S.push(Q)}let P=new Gi,D=[],k=new Er(.34,8,8);for(let F=0;F<8;F++){let V=new Ze({color:15134194,transparent:!0,opacity:0,depthWrite:!1}),it=new xe(k,V);P.add(it),D.push({mesh:it,phase:F/8,side:F%2===0?-.9:.9})}r.add(P);let O=document.createElement("canvas");O.width=448,O.height=108;let z=new Tr(O);V2(O,z,t,Ns(e.speed||0),e.pct||0,!!e.boost);let W=new bs(new jn({map:z,transparent:!0,depthTest:!1}));return W.scale.set(4.2,1,1),W.position.set(0,2.55,0),n.add(W),n.position.set(e.x,e.y,e.z),{root:n,body:r,wheels:S,tailMat:d,boostGroup:y,smokePuffs:D,tagCanvas:O,tagTex:z,lastTagKey:"",curPos:new G(e.x,e.y,e.z),curYaw:e.yaw||0,curGrade:e.grade||0,curBank:e.bank||0,wheelRot:0}}var P0=class{constructor(){this.identity=Q4();let t=new URLSearchParams(location.search);this.room=(t.get("room")||"public").replace(/[^a-zA-Z0-9_-]/g,"").slice(0,24)||"public",this.wsOverride=t.get("ws"),this.ws=null,this.bc=null,this.wsOpen=!1,this.reconnectTimer=null,this.reconnectDelay=1200,this.pingTimer=null,this.lastSendAt=0,this.lastBoardRender=0,this.game=null,this.peers=new Map,this.boardOpen=!1,this.uiMounted=!1,this.clock=0}mountUI(){if(this.uiMounted)return;this.uiMounted=!0;let t=document.createElement("style");t.textContent=`
      #clay-mp-bar {
        position: fixed;
        top: 14px;
        left: 44%;
        transform: translateX(-50%);
        z-index: 95;
        direction: ltr;
        display: flex;
        align-items: center;
        gap: 6px;
        padding: 5px 10px;
        border-radius: 999px;
        background: rgba(8, 24, 29, 0.86);
        border: 1px solid rgba(114, 232, 198, 0.36);
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.44);
        backdrop-filter: blur(10px);
        -webkit-backdrop-filter: blur(10px);
        color: #effaf7;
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
        background: #34d399;
        box-shadow: 0 0 8px #34d399;
      }
      #clay-mp-bar .cmp-room {
        padding: 3px 7px;
        border-radius: 999px;
        background: rgba(52, 211, 153, 0.16);
        border: 1px solid rgba(114, 232, 198, 0.34);
        color: #8bf5d0;
        font-size: 11px;
        font-family: ui-monospace, SFMono-Regular, monospace;
      }
      #clay-mp-bar button {
        appearance: none;
        border: 1px solid rgba(255, 255, 255, 0.16);
        background: rgba(255, 255, 255, 0.08);
        color: #effaf7;
        border-radius: 999px;
        padding: 5px 9px;
        font: 600 11px/1 system-ui, -apple-system, sans-serif;
        cursor: pointer;
        transition: background 0.15s ease, border-color 0.15s ease;
      }
      #clay-mp-bar button:hover {
        background: rgba(52, 211, 153, 0.3);
        border-color: rgba(114, 232, 198, 0.65);
      }
      #clay-mp-bar button.cmp-primary {
        background: rgba(245, 184, 65, 0.85);
        border-color: rgba(255, 226, 148, 0.7);
        color: #151c1b;
      }
      #clay-mp-standings {
        position: fixed;
        top: 52px;
        left: 50%;
        transform: translateX(-50%);
        z-index: 94;
        direction: ltr;
        width: min(360px, calc(100vw - 24px));
        border-radius: 12px;
        background: rgba(8, 22, 27, 0.92);
        border: 1px solid rgba(114, 232, 198, 0.34);
        box-shadow: 0 12px 32px rgba(0, 0, 0, 0.52);
        backdrop-filter: blur(12px);
        color: #effaf7;
        font: 500 12px/1.35 system-ui, -apple-system, sans-serif;
        pointer-events: auto;
        overflow: hidden;
      }
      #clay-mp-standings[hidden] { display: none; }
      .cmp-s-head {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 9px 12px;
        background: linear-gradient(90deg, rgba(16, 94, 78, 0.7), rgba(14, 42, 48, 0.75));
        border-bottom: 1px solid rgba(255, 255, 255, 0.12);
        font-weight: 700;
        letter-spacing: 0.02em;
      }
      .cmp-s-list {
        max-height: 220px;
        overflow-y: auto;
        padding: 6px;
        display: flex;
        flex-direction: column;
        gap: 4px;
      }
      .cmp-s-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        padding: 6px 8px;
        border-radius: 7px;
        background: rgba(255, 255, 255, 0.05);
      }
      .cmp-s-row.is-me {
        background: rgba(52, 211, 153, 0.18);
        border: 1px solid rgba(114, 232, 198, 0.3);
      }
      .cmp-s-rank {
        width: 22px;
        font-weight: 800;
        color: #ffd166;
        font-family: ui-monospace, SFMono-Regular, monospace;
      }
      .cmp-s-meta { flex: 1; display: flex; flex-direction: column; min-width: 0; }
      .cmp-s-name { font-weight: 700; color: #fff; }
      .cmp-s-sub { font-size: 11px; color: #9adfd0; font-family: ui-monospace, SFMono-Regular, monospace; }
      .cmp-s-warp {
        border: 1px solid rgba(255, 212, 102, 0.45);
        background: rgba(245, 184, 65, 0.3);
        color: #fff6d9;
        border-radius: 6px;
        padding: 4px 8px;
        font: 600 11px/1 system-ui, sans-serif;
        cursor: pointer;
      }
      .cmp-s-warp:hover { background: rgba(245, 184, 65, 0.55); }
      .cmp-s-foot {
        padding: 7px 12px;
        border-top: 1px solid rgba(255, 255, 255, 0.08);
        font-size: 11px;
        color: #88b4ac;
        display: flex;
        justify-content: space-between;
      }
      #clay-mp-toast {
        position: fixed;
        top: 56px;
        left: 50%;
        transform: translateX(-50%);
        z-index: 96;
        direction: ltr;
        padding: 7px 14px;
        border-radius: 999px;
        background: rgba(12, 68, 59, 0.95);
        border: 1px solid rgba(114, 232, 198, 0.55);
        color: #fff;
        font: 600 12px/1.2 system-ui, sans-serif;
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.45);
        pointer-events: none;
        opacity: 0;
        transition: opacity 0.18s ease;
      }
      #clay-mp-toast.show { opacity: 1; }
    `,document.head.appendChild(t);let e=document.createElement("div");e.id="clay-mp-bar",e.setAttribute("data-clay-mp",R0),e.innerHTML=`
      <span class="cmp-dot" title="Connection status"></span>
      <span class="cmp-count">1 online</span>
      <span class="cmp-room">#${this.room}</span>
      <button type="button" class="cmp-invite">Invite</button>
      <button type="button" class="cmp-private">Private</button>
      <button type="button" class="cmp-join cmp-primary">Join friend</button>
      <button type="button" class="cmp-board-btn">Splits</button>
    `;let i=o=>o.stopPropagation();for(let o of["pointerdown","pointerup","mousedown","mouseup","click","touchstart","keydown","keyup"])e.addEventListener(o,i);this.dotEl=e.querySelector(".cmp-dot"),this.countEl=e.querySelector(".cmp-count"),this.roomEl=e.querySelector(".cmp-room"),e.querySelector(".cmp-invite").addEventListener("click",()=>this.copyInvite()),e.querySelector(".cmp-private").addEventListener("click",()=>this.switchPrivate()),e.querySelector(".cmp-join").addEventListener("click",()=>this.joinFriend()),e.querySelector(".cmp-board-btn").addEventListener("click",()=>this.toggleBoard());let n=document.createElement("div");n.id="clay-mp-standings",n.hidden=!0,n.innerHTML=`
      <div class="cmp-s-head">
        <span>⛰ Mountain Split Standings</span>
        <span style="font-size:11px;color:#8bf5d0">FAYFA PASS</span>
      </div>
      <div class="cmp-s-list"></div>
      <div class="cmp-s-foot">
        <span>Live Hairpin Telemetry</span>
        <span>Click Warp to join road</span>
      </div>
    `;for(let o of["pointerdown","pointerup","mousedown","mouseup","click","touchstart","keydown","keyup"])n.addEventListener(o,i);this.boardEl=n,this.listEl=n.querySelector(".cmp-s-list");let r=document.createElement("div");r.id="clay-mp-toast",this.toastEl=r,document.body.appendChild(e),document.body.appendChild(n),document.body.appendChild(r),window.addEventListener("beforeunload",()=>this.sendRaw({t:"bye",uid:this.identity.uid})),this.connect(),this.refreshBar()}attach(t){this.game=t;for(let e of this.peers.values())!e.vis&&t.scene&&(e.vis=I0(e.uid,e.handle,e.state),t.scene.add(e.vis.root));this.renderBoard()}toast(t){this.toastEl&&(this.toastEl.textContent=t,this.toastEl.classList.add("show"),this.toastTimer&&clearTimeout(this.toastTimer),this.toastTimer=setTimeout(()=>this.toastEl?.classList.remove("show"),2500))}inviteUrl(){return`https://clay.now/?exp=${j4}&room=${encodeURIComponent(this.room)}`}copyInvite(){let t=this.inviteUrl();navigator.clipboard?.writeText?navigator.clipboard.writeText(t).then(()=>this.toast(`Invite copied: #${this.room}`),()=>this.toast(`Room #${this.room} ready`)):this.toast(`Invite: ${t}`)}switchPrivate(){this.sendRaw({t:"bye",uid:this.identity.uid}),this.clearPeers(),this.room=eT();try{let t=new URL(location.href);t.searchParams.set("room",this.room),history.replaceState(null,"",t.toString())}catch{}this.connect(),this.refreshBar(),this.copyInvite()}toggleBoard(){this.boardOpen=!this.boardOpen,this.boardEl&&(this.boardEl.hidden=!this.boardOpen),this.boardOpen&&this.renderBoard()}joinFriend(t){if(!this.game)return;let e=t?this.peers.get(t):[...this.peers.values()][0];if(!e){this.toast("No rivals in this room yet — share Invite!");return}(!this.game.race||this.game.state==="menu"||this.game.state==="garage")&&(this.game.start(),this.game.count=.05,this.game.state="run");let i=this.game.race,n=i?.you;if(n){let r=Math.max(-20,Math.min(Ti-20,(e.state.d||0)-10));n.d=r,n.x=Math.max(-3.2,Math.min(3.2,(e.state.lx||0)>0?-1.8:1.8)),n.vx=0,n.angle=0,n.v=Math.max(12,Math.min(48,(e.state.speed||18)*.8)),n.gear=ar(n.v),n.p=_i(n.d,n.x,i.dir),this.game.pose?.(),this.toast(`Warped behind ${e.handle} (${e.state.pct}%)`)}}connect(){if(this.reconnectTimer&&(clearTimeout(this.reconnectTimer),this.reconnectTimer=null),this.pingTimer&&(clearInterval(this.pingTimer),this.pingTimer=null),this.ws){try{this.ws.onclose=null,this.ws.close()}catch{}this.ws=null}if(this.bc){try{this.bc.close()}catch{}this.bc=null}if(this.wsOpen=!1,this.refreshBar(),typeof BroadcastChannel<"u")try{this.bc=new BroadcastChannel(`clay-game:${R0}:${this.room}`),this.bc.onmessage=e=>this.handleMessage(e.data)}catch{}let t=this.wsOverride?this.wsOverride:`wss://clay.now/ws/game/${R0}/${encodeURIComponent(this.room)}?mode=owner&uid=${encodeURIComponent(this.identity.uid)}&handle=${encodeURIComponent(this.identity.handle)}`;try{let e=new WebSocket(t);this.ws=e,e.onopen=()=>{this.ws===e&&(this.wsOpen=!0,this.reconnectDelay=1200,this.refreshBar(),this.pingTimer=setInterval(()=>{if(this.ws?.readyState===WebSocket.OPEN)try{this.ws.send(JSON.stringify({t:"ping"}))}catch{}},J4))},e.onmessage=i=>{try{this.handleMessage(JSON.parse(String(i.data)))}catch{}},e.onerror=()=>{},e.onclose=()=>{if(this.ws!==e)return;this.wsOpen=!1,this.refreshBar(),this.pingTimer&&(clearInterval(this.pingTimer),this.pingTimer=null);let i=this.reconnectDelay;this.reconnectDelay=Math.min(15e3,Math.round(this.reconnectDelay*1.6)),this.reconnectTimer=setTimeout(()=>this.connect(),i)}}catch{this.wsOpen=!1,this.refreshBar()}}sendRaw(t){if(this.bc)try{this.bc.postMessage({...t,uid:this.identity.uid,handle:this.identity.handle})}catch{}if(this.ws?.readyState===WebSocket.OPEN)try{this.ws.send(JSON.stringify(t))}catch{}}handleMessage(t){if(!(!t||typeof t!="object")){if(t.t==="peers"&&Array.isArray(t.peers)){for(let e of t.peers)e&&e.uid&&e.uid!==this.identity.uid&&e.state&&this.upsertPeer(String(e.uid),String(e.handle||e.uid.slice(0,8)),e.state);this.refreshBar();return}if(t.t==="state"&&t.uid&&t.uid!==this.identity.uid&&t.state){this.upsertPeer(String(t.uid),String(t.handle||t.uid.slice(0,8)),t.state),this.refreshBar();return}(t.t==="leave"||t.t==="bye")&&t.uid&&(this.removePeer(String(t.uid)),this.refreshBar())}}upsertPeer(t,e,i){let n={d:Number(i.d)||0,lx:Number(i.lx)||0,x:Number(i.x)||0,y:Number(i.y)||0,z:Number(i.z)||0,yaw:Number(i.yaw)||0,grade:Number(i.grade)||0,bank:Number(i.bank)||0,angle:Number(i.angle)||0,speed:Number(i.speed)||0,slip:Number(i.slip)||0,boost:!!i.boost,brake:!!i.brake,dir:i.dir===-1?-1:1,pct:Math.max(0,Math.min(100,Math.round(Number(i.pct)||0))),clock:Number(i.clock)||0,racing:!!i.racing},r=this.peers.get(t);if(r)r.handle=e,r.state=n,r.lastSeen=performance.now();else{let o={uid:t,handle:e,state:n,lastSeen:performance.now(),vis:null};this.game?.scene&&(o.vis=I0(t,e,n),this.game.scene.add(o.vis.root)),this.peers.set(t,o)}}removePeer(t){let e=this.peers.get(t);e&&(e.vis&&this.game?.scene&&this.game.scene.remove(e.vis.root),this.peers.delete(t))}clearPeers(){for(let t of[...this.peers.keys()])this.removePeer(t)}refreshBar(){this.dotEl&&this.dotEl.classList.toggle("live",this.wsOpen),this.countEl&&(this.countEl.textContent=`${this.peers.size+1} online`),this.roomEl&&(this.roomEl.textContent=`#${this.room}`)}escapeHtml(t){return String(t).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]||e)}getLocalTelemetry(){let t=this.game;if(t?.race?.you){let i=t.race.you,n=i.p;return{d:Math.round(i.d*100)/100,lx:Math.round(i.x*100)/100,x:Math.round(n.x*100)/100,y:Math.round(n.y*100)/100,z:Math.round(n.z*100)/100,yaw:Math.round(n.yaw*1e3)/1e3,grade:Math.round(n.grade*1e3)/1e3,bank:Math.round(n.bank*1e3)/1e3,angle:Math.round((i.angle||0)*1e3)/1e3,speed:Math.round(i.v*100)/100,slip:Math.round((i.slip||0)*100)/100,boost:!!i.boost,brake:!!i.brake,dir:t.race.dir||1,pct:Math.max(0,Math.min(100,Math.round(i.d/Ti*100))),clock:Math.round((t.race.clock||0)*100)/100,racing:!0}}let e=Gt(6027);return{d:0,lx:0,x:Math.round(e.x*100)/100,y:Math.round(e.y*100)/100,z:Math.round(e.z*100)/100,yaw:Math.round(e.yaw*1e3)/1e3,grade:Math.round(e.grade*1e3)/1e3,bank:Math.round(e.bank*1e3)/1e3,angle:0,speed:0,slip:0,boost:!1,brake:!1,dir:1,pct:0,clock:0,racing:!1}}renderBoard(){if(!this.boardOpen||!this.listEl)return;let t=this.getLocalTelemetry(),e=[{uid:this.identity.uid,handle:`${this.identity.handle} (You)`,isMe:!0,state:t},...[...this.peers.values()].map(i=>({uid:i.uid,handle:i.handle,isMe:!1,state:i.state}))];e.sort((i,n)=>n.state.pct-i.state.pct||n.state.speed-i.state.speed),this.listEl.innerHTML=e.map((i,n)=>{let r=Ns(i.state.speed||0),o=i.state.racing?vn(i.state.clock||0,!0):"Paddock",a=i.isMe?"":`<button type="button" class="cmp-s-warp" data-warp="${this.escapeHtml(i.uid)}">Warp</button>`;return`
          <div class="cmp-s-row ${i.isMe?"is-me":""}">
            <span class="cmp-s-rank">P${n+1}</span>
            <div class="cmp-s-meta">
              <span class="cmp-s-name">${this.escapeHtml(i.handle)}</span>
              <span class="cmp-s-sub">${i.state.pct}% · ${r} KM/H · ${o}</span>
            </div>
            ${a}
          </div>
        `}).join("");for(let i of this.listEl.querySelectorAll("[data-warp]"))i.addEventListener("click",n=>{n.stopPropagation(),this.joinFriend(i.dataset.warp)})}update(t){if(!this.game?.scene)return;this.clock+=t;let e=performance.now();e-this.lastSendAt>=K4&&(this.lastSendAt=e,this.sendRaw({t:"state",state:this.getLocalTelemetry()}));let i=1-Math.exp(-Math.min(.2,Math.max(.001,t))*12),n=!1;for(let[r,o]of this.peers){if(e-o.lastSeen>$4){this.removePeer(r),n=!0;continue}o.vis||(o.vis=I0(r,o.handle,o.state),this.game.scene.add(o.vis.root));let a=o.vis;a.curPos.x+=(o.state.x-a.curPos.x)*i,a.curPos.y+=(o.state.y-a.curPos.y)*i,a.curPos.z+=(o.state.z-a.curPos.z)*i;let c=-(o.state.yaw+(o.state.angle||0))-a.curYaw;for(;c>Math.PI;)c-=Math.PI*2;for(;c<-Math.PI;)c+=Math.PI*2;a.curYaw+=c*i,a.curGrade+=((o.state.grade||0)-a.curGrade)*i,a.curBank+=((o.state.bank||0)-a.curBank)*i,a.root.position.copy(a.curPos),a.body.rotation.order="YXZ",a.body.rotation.set(a.curGrade,a.curYaw,-a.curBank),a.wheelRot-=(o.state.speed||0)*t*2.85;for(let u of a.wheels)u.rotation.x=a.wheelRot;if(a.tailMat.color.setHex(o.state.brake?16734810:11145504),a.boostGroup.visible=!!o.state.boost,o.state.boost){let u=.85+Math.sin(this.clock*38)*.22;a.boostGroup.scale.set(1,1,u)}let h=Math.abs(o.state.slip||0)>.25&&(o.state.speed||0)>6;for(let u of a.smokePuffs)if(h){u.phase=(u.phase+t*1.9)%1;let p=u.phase;u.mesh.position.set(u.side+Math.sin(p*9)*.22,.22+p*.95,1.45+p*2.3),u.mesh.scale.setScalar(.55+p*1.6),u.mesh.material.opacity=(1-p)*.42}else u.mesh.material.opacity=0;let f=Ns(o.state.speed||0),d=`${o.handle}|${f}|${o.state.pct}|${o.state.boost?1:0}`;d!==a.lastTagKey&&(a.lastTagKey=d,V2(a.tagCanvas,a.tagTex,o.handle,f,o.state.pct,!!o.state.boost))}n&&this.refreshBar(),this.boardOpen&&e-this.lastBoardRender>500&&(this.lastBoardRender=e,this.renderBoard())}},Xu=new P0;Xu.mountUI();var iT=()=>new Promise(s=>requestAnimationFrame(()=>setTimeout(s,1))),wl=s=>H(Z(s),0,-ft(s)),Ko=6027,D0=1/120,L0=class{constructor(){this.s=B2(),this.state="loading",this.panel="",this.audio=new Tu(window.fayfaAudioEntry??M2()),this.syncAudio(),this.keys=new Set,this.touches=new Map,this.input=Su(),this.gamepad=!1,this.padKeys=[],this.time=0,this.shake=0,this.zoom=0,this.throttleFov=0,this.clock=0,this.buffer=0,this.display=new Hu,this.touch=this.display.phone,this.scale=1,this.perfAge=0,this.frames=0,this.lite=!1,this.ui=new qu(this),this.busy=!1}async init(){let t=this.s;await Promise.all([S2(),vx(this.touch),document.fonts.load("italic 800 52px Barlow"),document.fonts.load("700 50px Barlow"),document.fonts.load("700 52px Cairo","فيفاء"),document.fonts.load("600 45px Outfit")]),await this.load(8);let e=this.renderer=new Ih({canvas:Ht("world"),powerPreference:"high-performance",alpha:!1,antialias:!1}),i=this.scene=new Zn;(this.cam=new pi(60,this.display.w/this.display.h,.165,6450)).layers.enable(1),this.atm=new Qh(i,e),this.touch&&this.atm.sun.shadow.mapSize.set(1536,1536),this.pipe=new tu(e),this.size(),await this.load(17);let r=new Bu;i.add(r),Xx(r,void 0,this.touch),await this.load(35),this.track=cv(r),this.circuit=hv(r,this.ui),Kx(r),await this.load(52),bv(r),this.forest=Yx(r),r.seal(i,this.atm.sun),await this.load(72),this.compact=this.touch?new ou(i,!0,r):null,this.fx=new Fu(i),this.shower=new Nh(i,St),this.cars=Array.from({length:6},(o,a)=>new pl(i,[t.paint,1,4,2,3,5][a],a===0,!1,a)),this.car=this.cars[0],this.car.stripes.visible=!!t.stripe,this.ghostCar=new pl(i,2,!1,!0),this.configure(),this.cabin=new Lu(i,this.car,e),this.ref=new wu(e,i),this.bounce=new Vh(e,St,this.lite||this.touch),this.clips=new Gu(this),this.inputs(),await this.load(84),this.menu(),this.changeLight(),this.prepareMotion(),Xu.attach(this),this.draw(0),await this.load(100),this.audio.start(),Ht("load").style.opacity=0,Ht("load").style.pointerEvents="none",setTimeout(()=>Ht("load").hidden=!0,540),this.last=performance.now(),this.frame(this.last)}prepareMotion(){let t=new Zn,e=this.renderer,i=e.getRenderTarget();for(let n of[this.car.wheels[0].swept,this.fx.sparks[0],this.car.jets]){let r=n.isInstancedMesh?new _s(n.geometry,n.material,1):new xe(n.geometry,n.material);t.add(r)}try{e.setRenderTarget(this.pipe.targets[0]),e.compile(t,this.cam,this.scene)}finally{e.setRenderTarget(i)}}async load(t){document.querySelector(".loader em").style.width=t+"%",t===52&&(Ht("loading").textContent=this.s.ar?"إنشاء طريق السباق":"SHAPING THE SWITCHBACKS"),t===84&&(Ht("loading").textContent=this.s.ar?"تجهيز السيارة":"PREPARING YOUR CAR"),await iT()}syncAudio(){let t=this.audio;t.volume=(this.s.volume+1)*.2,t.entry.muted=t.muted=!this.s.audio}size(){let t=this.display.w,e=this.display.h,i=t/e,n=this.s.quality;this.cam.aspect=i,this.cam.clearViewOffset();let r=this.touch||i<1.1;this.portable=this.touch&&n<=1;let o=[this.portable?96e4:r?135e4:378e4,this.portable?624e3:108e4,r?186e4:425e4,r?315e4:835e4][n],a=pt(devicePixelRatio,Math.sqrt(o/(t*e)))*(n===0?this.scale:1);this.lite=this.portable||n===1||n===0&&this.scale<.78,this.pipe.size(se(t*a),se(e*a),this.lite?0:n===3?4:2)}changeLight(t=this.s.weather){let e=this.state,i=e==="menu"?ke(Ko,0,1.38):this.car.g.position.clone().add(H(0,1.41,0)),n=[...this.cars,this.ghostCar],r=n.map(o=>o.g.visible);n.forEach(o=>o.g.visible=!1),this.atm.set(t),this.atm.follow({position:i},this.time,i),this.compact?.reset(),this.forest.reset(),this.bounce.capture(this.scene),this.bounce.bake(this.atm),this.track.update(i,this.lite),this.forest.update(i,this.lite,this.portable),this.compact?.update(i,this.portable),yd(St,this.car.g),this.ref.update(i),n.forEach((o,a)=>o.g.visible=r[a])}configure(){let{model:t,kit:e,rims:i}=this.s;this.car.kit=e,this.car.choose(t,(t+i)%3),this.car.livery(e),this.ghostCar.choose(t),this.cabin?.select(this.car),this.cars[1].choose((t+1)%3),this.cars[2].choose((t+2)%3),(this.state==="garage"||this.state==="menu")&&this.car.pose(Gt(Ko))}menu(){this.garage=null,this.clips?.stop(),this.clearTouch(),this.pads.auto(!1),this.state="menu",this.panel="",this.race=null,this.ghost=null,this.film=null,this.cam.clearViewOffset(),this.car.g.visible=!0,this.car.pose(Gt(Ko)),this.cars.slice(1).forEach(t=>t.g.visible=!1),this.ghostCar.g.visible=!1,this.fx.reset(),this.shake=0,this.zoom=0,this.ui.select=-1,this.ui.home(),this.ui.state(),this.circuit(this.s.mode%2===1?-1:1)}start(){let t=this.s;this.garage=null,this.clearTouch(),this.panel="",this.count=3,this.state="count",Ht("hud").classList.remove("quiet"),this.keys.delete("Enter"),this.keys.delete("Space"),this.clock=0,this.buffer=0,this.mountSide=1,this.shake=0,this.zoom=0,this.throttleFov=0,this.smoothedYaw=null,this.cam.clearViewOffset(),this.fx.reset();let e=t.mode%2===1?-1:1,i=this.race=new Zr(e,t.mode>=2,t.level,!!as[t.weather].rain);this.circuit(e),this.film=new vl(i),this.recordKey="best-"+[t.mode,t.weather,t.level].join("-"),this.record=A0(this.recordKey),this.ghost=i.trial&&this.record?.data?new ml(this.record.data):null,this.pb=!1,this.saved=!1;let n=[1,4,2,3,5,0,6,7].filter(r=>r!==t.paint);for(let r=0;r<this.cars.length;r++){let o=this.cars[r];o.g.visible=r<i.cars.length,r&&o.paint.color.set(sr[n[r-1]][1])}this.ui.ready(i),this.ui.state(),this.pose(),this.position(0),this.audio.event("begin"),this.last=performance.now(),this.gamepad&&this.s.audio&&setTimeout(()=>{this.s.audio&&this.audio.ctx?.state==="suspended"&&this.state==="count"&&!document.hidden&&this.ui.notice(this.ui.l("tapSound"),4400)},470)}finish(){this.clips.stop();let t=this.race,e=t.you.done;this.pb=!this.record||this.record.time>e,this.pb&&(this.record={time:e,splits:t.splits,data:t.trial?t.trace.data:void 0},this.saved=E0(this.recordKey,this.record)),this.pose(),this.state="result",this.panel="result",this.ui.state(),this.audio.event("win")}pose(){let t=this.race;for(let i of t.cars){let n=this.cars[i.id];n.g.visible=q(i.d-t.you.d)<335,n.g.visible&&n.pose(i.p,i.angle,i.lean,i.nod,i.steer,i.spin,i.brake||this.state==="count",i.boost,this.time,i.patches,i.v)}let e=this.ghost?.at(t.clock);if(this.ghostCar.g.visible=!1,e&&q(t.you.d-e.d)<242){let i=Math.hypot(e.d-t.you.d,e.x-t.you.x);if(i>2.4){let n=_i(e.d,e.x,t.dir);this.ghostCar.g.visible=!0,this.ghostCar.ghostMat.opacity=rt(2.4,6.2,i)*.24,this.ghostCar.pose(n,e.angle)}}}pause(){this.panel||!["run","count"].includes(this.state)||(this.panel="pause",this.keys.clear(),this.clearTouch(),this.ui.state())}openCinema(t){let e=this.s.mode%2===1?-1:1,i=t?T2(e,!!as[this.s.weather].rain):this.film;if(!i||i.last<.1)return;let n=this.movie=new Eu(i,t);this.movieActive=performance.now(),n.restore={state:this.state,panel:this.panel,race:this.race,ghost:this.ghost,shake:this.shake,zoom:this.zoom,throttleFov:this.throttleFov},this.state="cinema",this.panel="",this.ghost=null,this.shake=0,this.zoom=0,this.throttleFov=0,this.race=n.scene,this.mountSide=1,this.smoothedYaw=null,this.fx.reset(),!t&&n.restore.panel==="pause"&&n.seek(st(0,n.duration-16));let r=[1,4,2,3,5,6,7,0].filter(o=>o!==this.s.paint);t&&this.cars.slice(1).forEach((o,a)=>o.paint.color.set(sr[r[a]][1])),this.pose(),this.ui.movie(),this.ui.state(),this.last=performance.now()}closeCinema(){this.clips.stop();let t=this.movie;this.movie=null,this.fx.reset(),Object.assign(this,t.restore),this.state==="menu"?this.menu():(this.pose(),this.ui.state()),this.movieActive=0,this.last=performance.now()}back(){if(this.state==="garage"){this.menu();return}if(this.state==="cinema"){this.closeCinema();return}if(this.state==="photo")this.photo.restore(),this.state=this.photo.prev,this.panel=this.photo.panel,this.photo.film&&(this.movie=this.photo.film,this.movieActive=performance.now(),this.last=performance.now()),this.photo=null,this.car.g.visible=!0;else if(this.panel==="result"){this.menu();return}else if(this.panel==="credits")this.panel="guide";else if(this.panel==="pause")this.panel="";else if(this.panel)this.panel=this.state==="menu"?"":"pause";else if(this.state!=="menu"){this.pause();return}this.ui.select=-1,this.ui.state()}photoMode(){this.photo=new Cu(this),this.movie&&(this.photo.film=this.movie,this.photo.mode=3,this.photo.refresh(),this.movie=null),this.state="photo",this.panel="",this.car.g.visible=!0,this.ui.state()}savePhoto(){let t=this.photo?.highRes,e=Ht("world");try{if(t){let n=this.display.w>=this.display.h,r=pt((n?3840:2160)/this.display.w,(n?2160:3840)/this.display.h);this.pipe.size(se(this.display.w*r),se(this.display.h*r),2)}this.draw(0);let i=this.ui.l("gameTitle")+" – "+Date.now()+".png";e.toBlob(n=>{if(!n)return;let r=document.createElement("a");r.download=i,r.href=URL.createObjectURL(n),r.click(),setTimeout(()=>URL.revokeObjectURL(r.href),12500)},"image/png")}finally{t&&(this.size(),this.draw(0),this.last=performance.now())}}action(t,e=1,i=""){if(this.state==="loading")return;if(this.clips?.open){this.clips.action(t);return}let n=this.s;if(this.audio.start(),t==="record"){this.clips.toggle();return}if(t==="library"){this.clips.review();return}t!=="audio"&&this.audio.tick(),t==="next"||t==="prev"?this.change("mode",t==="prev"?-1:1):t==="garage"&&this.state==="menu"?(this.garage=new Ou(this),this.state="garage",this.ui.select=-1,this.ui.state()):t==="rotate"&&this.garage?this.garage.rotate():t==="angle"&&this.garage?this.garage.cue(e):t==="bars"?this.change("stripe",1):t==="carBack"||t==="carNext"?this.change("model",t==="carBack"?-1:1):t==="conditions"?this.change("weather",1):t==="paint"?this.change("paint",e-n.paint):t==="lang"?this.change("ar",1):t==="audio"?this.change("audio",1):t==="option"?this.change(i,e):t==="full"?this.display.toggle():t==="play"||t==="restart"?(this.touch&&t==="play"&&this.display.fullscreen(),this.start()):t==="autoGas"?this.pads.auto(!this.pads.autoGas):t==="wipe"&&this.state==="run"&&this.s.view===5?this.fx.glass.startSweep():t==="recover"&&this.panel==="pause"&&this.state==="run"?(this.race.reset(),this.back()):t==="guide"||t==="setup"||t==="credits"?(this.panel=t,this.ui.state()):t==="back"||t==="resume"?this.back():t==="pause"?this.pause():t==="menu"?this.menu():t==="photo"?this.photoMode():t==="lens"?this.change("view",1):t==="save"?this.savePhoto():t==="picture"&&this.photo?this.photo.action(i,e):t==="preview"||t==="replay"?this.openCinema(t==="preview"):t==="toggle"&&this.movie?(this.movie.time>=this.movie.duration&&this.movie.seek(0),this.movie.playing=!this.movie.playing):t==="filmCam"&&this.movie&&(this.movie.style=(this.movie.style+1)%9)}change(t,e){let i=C0[t],n=this.s;if(n[t]=(n[t]+e+i)%i,t==="ar"&&(n.languageChosen=!0,this.ui.lang(),this.circuit(n.mode%2===1?-1:1),this.race)){let r=this.ui.select;this.ui.ready(this.race),this.ui.select=r}(t==="model"||t==="rims")&&this.configure(),t==="kit"&&this.car.livery(n.kit),t==="paint"&&(this.car.paint.color.set(sr[n.paint][1]),this.cabin.select(this.car)),t==="stripe"&&(this.car.stripes.visible=!!n.stripe),t==="weather"&&this.changeLight(),t==="quality"&&(this.scale=1,this.size()),t==="mode"&&this.circuit(n.mode%2===1?-1:1),t==="view"&&!this.panel&&this.ui.notice(this.ui.choice("view")),this.syncAudio(),t==="audio"&&n.audio&&this.audio.start(),t!=="ar"&&this.ui.home(),E0("settings",n),this.panel==="setup"&&this.ui.dialog(!0)}dispatchMenu(t){let e=this.ui,i=document.activeElement,n=i?.dataset?.a;if(t==="Escape"){this.back();return}if(t==="ArrowUp"||t==="ArrowDown"){e.focus(t==="ArrowUp"?-1:1);return}if(t==="ArrowLeft"||t==="ArrowRight"){let r=t==="ArrowRight"?1:-1;if(this.panel==="setup"){if(!i?.dataset?.id){e.focus(0);return}this.action("option",r,i.dataset.id)}else!this.panel&&this.state==="menu"&&this.action(r===1?"next":"prev");return}(t==="Enter"||t==="Space")&&(n&&!i.closest("[hidden]")&&i.offsetWidth&&document.activeElement===i?i.click():!this.panel&&this.state==="menu"?this.action("play"):this.panel==="pause"||this.panel==="guide"||this.panel==="credits"||this.panel==="setup"?this.action("back"):this.panel==="result"&&this.action("restart"))}command(t){if(this.state!=="loading"){if(this.clips?.open){if(t==="Escape")this.clips.close();else if(t==="ArrowLeft"||t==="ArrowRight")this.clips.action(t==="ArrowLeft"?"older":"newer");else if(t==="Enter"||t==="Space"){let e=document.activeElement;e?.matches("#clips button")?e.click():this.clips.video.paused?this.clips.video.play().catch(()=>{}):this.clips.video.pause()}return}if(t==="KeyO"&&(!this.panel||this.clips?.active)&&this.state!=="photo"){this.action("record");return}if(t==="KeyM"){this.action("audio");return}if(t==="KeyF"){this.action("full");return}if(t==="KeyX"&&!this.panel&&this.state==="run"&&this.s.view===5&&!this.input.look){this.fx.glass.startSweep();return}if(this.state==="garage"){t==="Escape"||t==="Backspace"||t==="KeyV"?this.back():t==="ArrowLeft"||t==="ArrowRight"?this.change("model",t==="ArrowLeft"?-1:1):t==="KeyC"?this.action("angle"):t==="KeyT"?this.action("conditions"):t==="KeyP"?this.action("save"):t==="KeyL"?this.change("kit",1):t==="KeyR"?this.change("rims",1):t==="KeyX"?this.action("bars"):t==="KeyZ"?this.action("rotate"):t==="Enter"&&!document.activeElement?.closest("#garage")?this.action("play"):this.dispatchMenu(t);return}if(this.state==="cinema"){this.movieActive=performance.now();let e=this.movie;(t==="Escape"||t==="Backspace")&&this.back(),t==="KeyC"&&this.action("filmCam"),t==="KeyV"&&this.photoMode(),(t==="Digit5"||t==="Digit6")&&(e.style=Number(t.slice(-1))),t==="KeyH"&&(e.hide=!e.hide),(t==="Enter"||t==="Space"||t==="KeyP")&&this.action("toggle"),(t==="ArrowLeft"||t==="ArrowRight")&&e.seek(e.time+(t==="ArrowLeft"?-5:5));return}if(this.state==="photo"){(t==="Escape"||t==="KeyP")&&this.back(),t==="KeyH"&&(Ht("photoHud").hidden=!Ht("photoHud").hidden),t==="Enter"&&this.savePhoto(),t==="KeyT"&&this.photo.action("sky"),t==="KeyK"&&this.photo.action("resolution"),t==="KeyI"&&this.photo.action("indirect"),t==="KeyC"&&this.photo.action("mode"),t==="KeyB"&&this.photo.action("lens"),(t==="BracketLeft"||t==="BracketRight")&&this.photo.action("exp",t==="BracketRight"?1:-1);return}if(t==="KeyP"||t==="Escape"){this.back();return}if(this.panel||this.state==="menu"){t==="KeyV"&&!this.panel?this.action("garage"):t==="KeyH"&&!this.panel?this.action("guide"):t==="KeyG"&&!this.panel?this.action("setup"):t==="KeyT"&&!this.panel?this.action("conditions"):this.dispatchMenu(t);return}t==="KeyC"&&this.change("view",1),/^Digit[1-6]$/.test(t)&&this.change("view",Number(t.slice(-1))-1-this.s.view),t==="KeyH"&&this.state==="run"&&Ht("hud").classList.toggle("quiet"),t==="KeyV"&&this.state==="run"&&(this.pause(),this.photoMode()),t==="KeyR"&&this.state==="run"&&this.race.reset()}}clearTouch(){this.pads?.clear()}inputs(){this.pads=new Wu(this);let t=()=>{this.display.update()&&(this.clearTouch(),this.photo?.pointers.clear(),this.garage?.pointers.clear(),this.size())};addEventListener("resize",t),window.visualViewport?.addEventListener("resize",t),screen.orientation?.addEventListener?.("change",()=>requestAnimationFrame(t)),t(),document.addEventListener("visibilitychange",()=>{this.clips.sync(),document.hidden?(this.keys.clear(),this.pause(),this.audio.entry.ctx?.suspend().catch(()=>{})):(this.audio.start(),this.last=performance.now())}),addEventListener("blur",()=>{this.keys.clear(),this.clearTouch(),this.pause()}),addEventListener("keydown",i=>{if(i.ctrlKey||i.altKey||i.metaKey)return;let n=i.code;n==="Enter"&&i.target.closest?.("#card.credits a")||(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space","Enter","Escape"].includes(n)&&i.preventDefault(),!i.repeat&&(this.keys.add(n),this.audio.start(),this.command(n)))}),addEventListener("keyup",i=>this.keys.delete(i.code)),document.addEventListener("click",i=>{let n=i.target.closest("button[data-a]");if(!n)return;let r=n.dataset.a,o=(r==="picture"||r==="paint")&&n.dataset.n?Number(n.dataset.n):i.target.closest(".backOpt")?-1:1;!i.detail&&n.dataset.id&&(o=1),n.matches(".opt")&&(this.ui.select=this.ui.list().indexOf(n)),n.dataset.tone!==void 0&&(o=Number(n.dataset.tone)),i.detail&&n.blur(),this.action(r,o,n.dataset.id)}),document.addEventListener("pointerdown",i=>{if(this.clips.open)return;this.movie&&(this.movieActive=performance.now(),this.movie.hide=!1);let n=i.target.closest("button[data-key]");n?this.pads.down(i,n):this.garage&&!i.target.closest("button,#carBar,.garageTop")?(this.garage.down(this.display.event(i)),this.display.stage.setPointerCapture?.(i.pointerId)):this.state==="photo"&&!i.target.closest("button")&&this.photo.pointerDown(this.display.event(i))});let e=i=>{this.pads.release(i.pointerId),this.photo?.pointers.delete(i.pointerId),this.garage?.pointers.delete(i.pointerId)};addEventListener("pointerup",e),addEventListener("pointercancel",e),Ht("scrub").addEventListener("input",()=>{this.movie&&(this.movie.seek(this.movie.duration*Ht("scrub").value/1e3),this.fx.reset())}),addEventListener("pointermove",i=>{this.movieActive=performance.now(),!this.clips.open&&(this.garage&&this.garage.move(this.display.event(i)),this.pads.move(i),this.photo&&this.photo.pointerMove(this.display.event(i)))}),addEventListener("wheel",i=>{this.clips.open||(this.garage&&this.garage.magnify(es(i.deltaY*.001)),this.state==="photo"&&(this.photo.move(),this.photo.dist=lt(this.photo.dist+i.deltaY*.009,2.93,24)))},{passive:!0}),Ht("world").addEventListener("webglcontextlost",i=>{i.preventDefault(),this.pause(),this.ui.notice(this.ui.l("restoring"))}),Ht("world").addEventListener("webglcontextrestored",()=>this.changeLight())}controls(){let t=this.keys,e=h=>t.has(h)||[...this.touches.values()].includes(h),i=+(e("ArrowRight")||e("KeyD"))-+(e("ArrowLeft")||e("KeyA")),n=+(e("ArrowUp")||e("KeyW")),r=+(e("ArrowDown")||e("KeyS")),o=e("ShiftLeft")||e("ShiftRight"),a=e("Space"),l=e("KeyQ"),c;try{c=Array.from(navigator.getGamepads?.()||[]).find(h=>h?.connected)}catch{}if(this.gamepad=!!c,c){let h=c.axes[0]||0,f=p=>!!c.buttons[p]?.pressed,d=this.panel||this.state==="menu"||this.state==="garage",u=this.state==="cinema"||this.state==="photo"?[[0,"Enter"],[1,"Escape"],[3,"KeyC"],[9,"KeyP"]]:d?[[0,"Enter"],[1,"Escape"],[3,"KeyV"],[9,"Enter"],[12,"ArrowUp"],[13,"ArrowDown"],[14,"ArrowLeft"],[15,"ArrowRight"]]:[[1,"KeyR"],[3,"KeyC"],[5,"KeyX"],[9,"KeyP"]];for(let[p,x]of u)f(p)&&!this.padKeys[p]&&this.command(x);this.padKeys=c.buttons.map(p=>p.pressed),q(h)>.12&&(i=Math.sign(h)*((q(h)-.12)/.88)**1.26),n=st(n,c.buttons[7]?.value||0),r=st(r,c.buttons[6]?.value||0),o||=f(2),a||=f(0),l||=f(4)}this.touch&&(r?n=0:(this.pads.autoGas||[...this.touches.values()].some(h=>h==="ShiftLeft"||h==="Space"))&&(n=1)),this.input={gas:n,brake:r,turn:i,drift:a,boost:o,look:l}}position(t){let e=this.cam,i=this.state,n=this.display.w/this.display.h,r=n<=1.1;if(e.clearViewOffset(),this.cabin.g.visible=!1,St.uSeat.value=0,i==="garage")this.followAt=this.garage.place(e,t);else if(i==="menu"||i==="result"){let o=i==="menu",a=o?Gt(Ko):this.race.you.p,l=this.time*.27,c=a.yaw+(o?.674+.064*Z(l):-.675+.082*Z(l)),h=o?8.02+.145*ft(l*.819):7.88,f=1.71+.115*ft(l*.65);r?h=6.4:o&&this.touch&&(h=8.48);let d=H(a.x,a.y,a.z);e.position.copy(d).addScaledVector(wl(c),-h),e.position.y+=f-h*a.grade*ft(c-a.yaw),e.fov=r?2*Math.atan(3.25/(h*n))/Es:2*Math.atan(1.777/n*Math.tan(19.65*Es))/Es,e.lookAt(d.clone().add(H(0,.728,0)));let u=(this.s.ar?1:-1)*(r?0:o?.144:.173);e.setViewOffset(this.display.w,this.display.h,this.display.w*u,-this.display.h*(r?-.001:this.touch&&o?-.032:.028),this.display.w,this.display.h),this.followAt=d}else if(i==="cinema"&&this.movie.view()<0)this.car.g.visible=!0,this.followAt=this.movie.camera(e);else if(i==="photo"){let o=this.race.you;this.photo.place(e,o.p,o,t,r)}else{let o=this.race,a=o.you,l=a.p,c=i==="cinema"?this.movie.view():this.s.view,h=a.v,f=i==="count"?rt(.33,2.87,this.count):0,d=this.input.look&&this.state==="run",u=c>=2&&!d&&f===0;this.car.g.visible=!u||c===2||c===4;let p=c===1,x=c===2,g=d?6.32:u?x?-1.013:-2.32:p?9.19:7.19,m=u?x?1.28:.83:p?3.66:2.76,v=lt(h/57),b=u?x?71:76:p?56:54;b+=v*7.1+this.zoom*6.3,r&&(b=pt(94,b+19.2),u||(g+=1.6,m+=.51));let _=l.yaw+(d?Rt:0),T=_i(a.d+(d?-1:1)*(9+h*.068),a.x,o.dir),y=lt(js(T.yaw-l.yaw)*.32,-.16,.16),M=_+a.angle*(u?.26:.13)+y;(this.smoothedYaw===null||q(js(this.smoothedYaw-M))>1.2)&&(this.smoothedYaw=M),this.smoothedYaw+=js(M-this.smoothedYaw)*(1-es(-16*t));let A=this.smoothedYaw,S=_+(d?0:a.angle*.22-y*.28),w=l.grade*(d?-1:1),E=nt(w,T.grade*(d?-1:1),.4),C=u?x?-.078:-.025:p?-.146:-.144,R=(Z(this.time*159)+Z(this.time*193)*.5)*(.004*v+.022*this.zoom+.13*this.shake),P=ft(this.time*127)*this.shake*.22,D=H(l.x,l.y,l.z);e.position.copy(D).addScaledVector(wl(u&&x?_+a.angle:S),-g),e.position.y+=m-g*w+R,e.position.x+=l.rx*P,e.position.z+=l.rz*P;let k=e.position.clone().addScaledVector(wl(A),12);if(k.y+=(C+E)*12+a.nod*.27,f>0){let O=l.yaw-.76*f,z=D.clone().addScaledVector(wl(O),-6.54);z.y+=1.52-l.grade*5,e.position.lerp(z,f),k.lerp(H(l.x,l.y+.84,l.z),f),b=nt(b,r?78:46,f)}if(e.fov=b,e.lookAt(k),e.rotateZ(l.bank*(u?.84:.34)*(d?-1:1)-a.lean*.26+this.shake*.016*Z(this.time*67)),u&&c===5&&this.cabin.pose(e,o,this.car,this.time,R,r,this.zoom,y),u&&c===4&&(this.mountSide=R2(e,o,this.car.g.quaternion,this.mountSide,R,r,this.zoom)),!this.panel&&(i==="run"||i==="cinema"&&this.movie.playing)){let z=(a.brake?0:lt(a.throttle))*rt(0,5,h)*(2.6+2.8*rt(6,47,h)),W=z>this.throttleFov?6.5:a.brake?6:3.8;this.throttleFov=li(this.throttleFov,z,W,t)}if(!d&&i!=="count"){let O=r?.54:c===5?.68:u?.8:1;e.fov+=this.throttleFov*O*(1-.44*this.zoom)}this.followAt=D.clone().addScaledVector(wl(_),21)}e.updateProjectionMatrix(),e.updateMatrixWorld(!0)}events(){let t=this.race,e=i=>this.ui.l(i);for(let i of t.events){if(i.name==="split"){let n=this.record?.splits?.[i.arg-1],r=n?t.splits[i.arg-1]-n:0,o=n?(r<0?"−":"+")+q(r).toFixed(2)+" "+e("sec").toUpperCase():vn(t.clock,!0);this.ui.message(e("split")+" 0"+i.arg+"  /  "+o,"+23%  "+e("boost"),r>.01?"#ffb260":"var(--mint)")}else i.name==="wall"||i.name==="hit"?(this.shake=i.name==="wall"?.68:.365,this.fx.hit(t.you,i.arg)):i.name==="drift"?this.ui.message(e("drift")+"  "+i.arg+" "+e("m"),e("boost")+" +","var(--mint)"):i.name==="reset"&&this.ui.notice(e("recover"));this.audio.event(i.name,i.arg)}t.events.length=0}simulate(t){if(this.state==="count"){let e=Math.ceil(this.count);this.count-=t,this.count<=0?(this.state="run",this.audio.event("go")):Math.ceil(this.count)!==e&&e<4&&this.audio.event("count")}if(this.state==="run"){this.buffer+=t;let e=this.race,i=e.you,n=i.boost;for(;this.buffer>=D0&&!i.done;)e.tick(D0,this.input),this.film.write(e),this.buffer-=D0;if(i.boost&&!n&&this.audio.event("boost"),this.events(),this.shake=li(this.shake,0,7,t),this.zoom=li(this.zoom,i.boost?1:0,i.boost?6:3.6,t),this.fx.drive(this.race,t,this.lite),this.pose(),i.done){this.finish();return}}(this.state==="count"||this.state==="run")&&this.ui.hud(t)}draw(t){this.position(t),yd(St,this.car.g,this.cars),Cx(this.race?this.race.cars.map((h,f)=>({s:fn(h.d,h.dir),x:h.x*h.dir,angle:h.angle*h.dir,dir:h.dir,boost:h.boost,brake:h.brake,model:this.cars[f].model})):[{s:Ko,x:0,angle:0,dir:1}]);let e=this.cam,i=this.followAt;this.atm.follow(e,this.time,i),this.track.update(e.position,this.lite),this.forest.update(e.position,this.lite,this.portable),this.compact?.update(e.position,this.portable),this.compact?.secondary(!0);let n=.672*this.pipe.h*q(e.projectionMatrix.elements[5]);for(let h of this.cars)h.detail(e.position,n*(this.lite?.46:.698),this.lite,!0);let r=this.state==="run",o=this.race?.you;this.shower.move(o,r||this.state==="cinema"&&this.movie.view()>=0,this.lite),this.cabin.wipers.pose(this.fx.glass.sweep),this.cabin.renderBehind(this.car,this.atm.sky,this.time,this.lite),this.ref.capture(this.car,this.atm.sky,this.lite?1:this.s.quality),this.pipe.mirror.render(this.scene,e,o?fn(o.d,o.dir):Ko,o?o.x*o.dir:0,this.track.surf,this.atm.sky),this.compact?.secondary(!1);for(let h of this.cars)h.detail(e.position,n,this.lite);let a=this.state==="cinema"&&this.movie.playing,l=this.s.motion&&t>0&&!this.panel&&(r||a),c=a?this.movie.style*100+this.movie.clip.cam+1e3:r?this.s.view+(this.input.look?50:0):0;this.pipe.draw(this.scene,e,this.cars,l?this.race.clock:-1,c*2+(this.mountSide===1?1:0),r?this.zoom:0,this.atm.sun),this.clips?.frame()}frame(t){let e=(t-this.last)*.001;if(this.clips.open){this.last=t,requestAnimationFrame(o=>this.frame(o));return}let i=lt(e,0,.098);this.last=t,this.controls(),this.clips.sync();let n=this.state==="run"||this.state==="count";if(this.state!=="photo"&&(!this.panel||this.state==="result")&&(!this.movie||this.movie.playing)&&(this.time+=i),n&&!this.panel&&this.simulate(i),Xu.update(i),this.movie){let o=this.movie.clip;this.movie.tick(i),o!==this.movie.clip&&(this.smoothedYaw=null,this.mountSide=this.movie.preview&&this.race.dir===1&&this.race.you.d<1300?-1:1),this.movie.playing&&this.fx.drive(this.race,i,this.lite),this.pose(),this.ui.movie()}this.fx.glass.triggered&&(this.cabin.g.visible&&!this.panel&&this.state!=="photo"&&this.audio.event("wipe"),this.fx.glass.triggered=!1),this.audio.update(this.race,this.movie?{gas:this.race.you.throttle}:this.input,n||!!this.movie,!!this.panel||this.state==="photo"||!!(this.movie&&!this.movie.playing),i,this.movie?st(0,this.movie.view()):this.s.view,this.movie?this.cam.position.distanceTo(this.car.g.position):7,this.mountSide,St.uShower.value),(!(this.panel||this.state==="menu"||this.state==="result")||!this.lastDraw||t-this.lastDraw>=31)&&(this.draw(i),this.lastDraw=t),this.s.quality===0&&n&&!this.panel&&e>0&&e<.25&&(this.perfAge+=e,this.frames++,this.perfAge>2.2&&(this.frames/this.perfAge<48&&this.scale>.65&&(this.scale=st(.65,this.scale-.13),this.size()),this.frames=0,this.perfAge=0)),requestAnimationFrame(o=>this.frame(o))}},G2=new L0;G2.init().catch(s=>{console.error(s.stack||s),Ht("loading").textContent=G2.ui.l("noGraphics")});})();
