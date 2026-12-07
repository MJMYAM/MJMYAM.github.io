var lx=Object.defineProperty;var Ap=(i,t)=>{for(var e in t)lx(i,e,{get:t[e],enumerable:!0})};var tr={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},er={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},gm=0,sf=1,_m=2;var Ps=1,of=2,Ds=3,Tn=0,Ve=1,_n=2,Er=0,Ls=1,af=2,cf=3,lf=4,xm=5;var Rr=100,ym=101,vm=102,Sm=103,Mm=104,bm=200,Tm=201,wm=202,Am=203,hf=204,uf=205,Em=206,Rm=207,Im=208,Cm=209,Pm=210,Dm=211,Lm=212,Nm=213,Um=214,Rc=0,Ic=1,Cc=2,fs=3,Pc=4,Dc=5,Lc=6,Nc=7,bl=0,Bm=1,Fm=2,pi=0,ff=1,df=2,pf=3,Tl=4,mf=5,wl=6,Al=7;var gf=300,Ir=301,Ns=302,El=303,Rl=304,To=1e3,hi=1001,Uc=1002,Ce=1003,Om=1004;var ea=1005;var mn=1006,Il=1007;var Li=1008;var rn=1009,Us=1010,na=1011,nr=1012,Ni=1013,Ze=1014,ke=1015,jn=1016,Cl=1017,Pl=1018,Cr=1020,_f=35902,xf=35899,yf=1021,vf=1022,Ye=1023,Ii=1026,Ui=1027,Bs=1028,Pr=1029,mi=1030,ir=1031;var rr=1033,ia=33776,ra=33777,sa=33778,oa=33779,Dl=35840,Ll=35841,Nl=35842,Ul=35843,Bl=36196,Fl=37492,Ol=37496,zl=37488,Vl=37489,aa=37490,kl=37491,Gl=37808,Hl=37809,Wl=37810,Xl=37811,ql=37812,Yl=37813,Zl=37814,Jl=37815,$l=37816,Kl=37817,jl=37818,Ql=37819,th=37820,eh=37821,nh=36492,ih=36494,rh=36495,sh=36283,oh=36284,ca=36285,ah=36286;var wo=2300,Bc=2301,Ac=2302,Wu=2303,Xu=2400,qu=2401,Yu=2402;var zm=3200;var la=0,Vm=1,Bi="",Mn="srgb",Ao="srgb-linear",Eo="linear",Te="srgb";var Ec=7680;var km=519,Gm=512,Hm=513,Wm=514,Sf=515,Xm=516,qm=517,Mf=518,bf=519,Ym=35044;var Tf="300 es",Vn=2e3,ds=2001;function hx(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ux(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ro(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Zm(){let i=Ro("canvas");return i.style.display="block",i}var Ep={},ps=null;function wf(...i){let t="THREE."+i.shift();ps?ps("log",t,...i):console.log(t,...i)}function Jm(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function qt(...i){i=Jm(i);let t="THREE."+i.shift();if(ps)ps("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function $t(...i){i=Jm(i);let t="THREE."+i.shift();if(ps)ps("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function vr(...i){let t=i.join(" ");t in Ep||(Ep[t]=!0,qt(...i))}function $m(i,t,e){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}var Km={[Rc]:Rc,[Cc]:Lc,[Pc]:Pc,[fs]:Dc,[Ic]:Ic,[Lc]:Cc,[Nc]:Nc,[Dc]:fs},$n=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let r=n[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}},cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Rp=1234567,hs=Math.PI/180,ms=180/Math.PI;function Dr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(cn[i&255]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]+"-"+cn[t&255]+cn[t>>8&255]+"-"+cn[t>>16&15|64]+cn[t>>24&255]+"-"+cn[e&63|128]+cn[e>>8&255]+"-"+cn[e>>16&255]+cn[e>>24&255]+cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]).toLowerCase()}function Kt(i,t,e){return Math.max(t,Math.min(e,i))}function Af(i,t){return(i%t+t)%t}function fx(i,t,e,n,r){return n+(i-t)*(r-n)/(e-t)}function dx(i,t,e){return i!==t?(e-i)/(t-i):0}function So(i,t,e){return(1-e)*i+e*t}function px(i,t,e,n){return So(i,t,1-Math.exp(-e*n))}function mx(i,t=1){return t-Math.abs(Af(i,t*2)-t)}function gx(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function _x(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function xx(i,t){return i+Math.floor(Math.random()*(t-i+1))}function yx(i,t){return i+Math.random()*(t-i)}function vx(i){return i*(.5-Math.random())}function Sx(i){i!==void 0&&(Rp=i);let t=Rp+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Mx(i){return i*hs}function bx(i){return i*ms}function Tx(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function wx(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Ef(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ax(i,t,e,n,r){let s=Math.cos,o=Math.sin,a=s(e/2),c=o(e/2),l=s((t+n)/2),u=o((t+n)/2),f=s((t-n)/2),p=o((t-n)/2),g=s((n-t)/2),_=o((n-t)/2);switch(r){case"XYX":i.set(a*u,c*f,c*p,a*l);break;case"YZY":i.set(c*p,a*u,c*f,a*l);break;case"ZXZ":i.set(c*f,c*p,a*u,a*l);break;case"XZX":i.set(a*u,c*_,c*g,a*l);break;case"YXY":i.set(c*g,a*u,c*_,a*l);break;case"ZYZ":i.set(c*_,c*g,a*u,a*l);break;default:qt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Rf(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function jm(i,t){if(t.constructor===Float32Array)return i;let e=Rf(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Qm(i,t){if(t.constructor===Float32Array)return i;let e=Rf(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var ha={DEG2RAD:hs,RAD2DEG:ms,generateUUID:Dr,clamp:Kt,euclideanModulo:Af,mapLinear:fx,inverseLerp:dx,lerp:So,damp:px,pingpong:mx,smoothstep:gx,smootherstep:_x,randInt:xx,randFloat:yx,randFloatSpread:vx,seededRandom:Sx,degToRad:Mx,radToDeg:bx,isPowerOfTwo:Tx,ceilPowerOfTwo:wx,floorPowerOfTwo:Ef,setQuaternionFromProperEuler:Ax,normalize:Qm,denormalize:jm},Q=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*r+t.x,this.y=s*r+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},bn=class{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,o,a){let c=n[r+0],l=n[r+1],u=n[r+2],f=n[r+3],p=s[o+0],g=s[o+1],_=s[o+2],M=s[o+3];if(f!==M||c!==p||l!==g||u!==_){let x=c*p+l*g+u*_+f*M;x<0&&(p=-p,g=-g,_=-_,M=-M,x=-x);let y=1-a;if(x<.9995){let S=Math.acos(x),m=Math.sin(S);y=Math.sin(y*S)/m,a=Math.sin(a*S)/m,c=c*y+p*a,l=l*y+g*a,u=u*y+_*a,f=f*y+M*a}else{c=c*y+p*a,l=l*y+g*a,u=u*y+_*a,f=f*y+M*a;let S=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=S,l*=S,u*=S,f*=S}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,r,s,o){let a=n[r],c=n[r+1],l=n[r+2],u=n[r+3],f=s[o],p=s[o+1],g=s[o+2],_=s[o+3];return t[e]=a*_+u*f+c*g-l*p,t[e+1]=c*_+u*p+l*f-a*g,t[e+2]=l*_+u*g+a*p-c*f,t[e+3]=u*_-a*f-c*p-l*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(r/2),f=a(s/2),p=c(n/2),g=c(r/2),_=c(s/2);switch(o){case"XYZ":this._x=p*u*f+l*g*_,this._y=l*g*f-p*u*_,this._z=l*u*_+p*g*f,this._w=l*u*f-p*g*_;break;case"YXZ":this._x=p*u*f+l*g*_,this._y=l*g*f-p*u*_,this._z=l*u*_-p*g*f,this._w=l*u*f+p*g*_;break;case"ZXY":this._x=p*u*f-l*g*_,this._y=l*g*f+p*u*_,this._z=l*u*_+p*g*f,this._w=l*u*f-p*g*_;break;case"ZYX":this._x=p*u*f-l*g*_,this._y=l*g*f+p*u*_,this._z=l*u*_-p*g*f,this._w=l*u*f+p*g*_;break;case"YZX":this._x=p*u*f+l*g*_,this._y=l*g*f+p*u*_,this._z=l*u*_-p*g*f,this._w=l*u*f-p*g*_;break;case"XZY":this._x=p*u*f-l*g*_,this._y=l*g*f-p*u*_,this._z=l*u*_+p*g*f,this._w=l*u*f+p*g*_;break;default:qt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],r=e[4],s=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],f=e[10],p=n+a+f;if(p>0){let g=.5/Math.sqrt(p+1);this._w=.25/g,this._x=(u-c)*g,this._y=(s-l)*g,this._z=(o-r)*g}else if(n>a&&n>f){let g=2*Math.sqrt(1+n-a-f);this._w=(u-c)/g,this._x=.25*g,this._y=(r+o)/g,this._z=(s+l)/g}else if(a>f){let g=2*Math.sqrt(1+a-n-f);this._w=(s-l)/g,this._x=(r+o)/g,this._y=.25*g,this._z=(c+u)/g}else{let g=2*Math.sqrt(1+f-n-a);this._w=(o-r)/g,this._x=(s+l)/g,this._y=(c+u)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Kt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,r=t._y,s=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+o*a+r*l-s*c,this._y=r*u+o*c+s*a-n*l,this._z=s*u+o*l+n*c-r*a,this._w=o*u-n*a-r*c-s*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,r=t._y,s=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,r=-r,s=-s,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),u=Math.sin(l);c=Math.sin(c*l)/u,e=Math.sin(e*l)/u,this._x=this._x*c+n*e,this._y=this._y*c+r*e,this._z=this._z*c+s*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+r*e,this._z=this._z*c+s*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ip.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ip.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,r=this.z,s=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*r-a*n),u=2*(a*e-s*r),f=2*(s*n-o*e);return this.x=e+c*l+o*f-a*u,this.y=n+c*u+a*l-s*f,this.z=r+c*f+s*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,r=t.y,s=t.z,o=e.x,a=e.y,c=e.z;return this.x=r*c-s*a,this.y=s*o-n*c,this.z=n*a-r*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return mu.copy(this).projectOnVector(t),this.sub(mu)}reflect(t){return this.sub(mu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},mu=new D,Ip=new bn,Zt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,r,s,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,c,l)}set(t,e,n,r,s,o,a,c,l){let u=this.elements;return u[0]=t,u[1]=r,u[2]=a,u[3]=e,u[4]=s,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],f=n[7],p=n[2],g=n[5],_=n[8],M=r[0],x=r[3],y=r[6],S=r[1],m=r[4],h=r[7],v=r[2],d=r[5],T=r[8];return s[0]=o*M+a*S+c*v,s[3]=o*x+a*m+c*d,s[6]=o*y+a*h+c*T,s[1]=l*M+u*S+f*v,s[4]=l*x+u*m+f*d,s[7]=l*y+u*h+f*T,s[2]=p*M+g*S+_*v,s[5]=p*x+g*m+_*d,s[8]=p*y+g*h+_*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-n*s*u+n*a*c+r*s*l-r*o*c}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],f=u*o-a*l,p=a*c-u*s,g=l*s-o*c,_=e*f+n*p+r*g;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/_;return t[0]=f*M,t[1]=(r*l-u*n)*M,t[2]=(a*n-r*o)*M,t[3]=p*M,t[4]=(u*e-r*c)*M,t[5]=(r*s-a*e)*M,t[6]=g*M,t[7]=(n*c-l*e)*M,t[8]=(o*e-n*s)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-r*l,r*c,-r*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return vr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(gu.makeScale(t,e)),this}rotate(t){return vr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(gu.makeRotation(-t)),this}translate(t,e){return vr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(gu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},gu=new Zt,Cp=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Pp=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ex(){let i={enabled:!0,workingColorSpace:Ao,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Te&&(r.r=Ri(r.r),r.g=Ri(r.g),r.b=Ri(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Te&&(r.r=us(r.r),r.g=us(r.g),r.b=us(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Bi?Eo:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ao]:{primaries:t,whitePoint:n,transfer:Eo,toXYZ:Cp,fromXYZ:Pp,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Mn},outputColorSpaceConfig:{drawingBufferColorSpace:Mn}},[Mn]:{primaries:t,whitePoint:n,transfer:Te,toXYZ:Cp,fromXYZ:Pp,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Mn}}}),i}var ce=Ex();function Ri(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function us(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Zr,Fc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Zr===void 0&&(Zr=Ro("canvas")),Zr.width=t.width,Zr.height=t.height;let r=Zr.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),n=Zr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ro("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Ri(s[o]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ri(e[n]/255)*255):e[n]=Ri(e[n]);return{data:e,width:t.width,height:t.height}}else return qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Rx=0,gs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Rx++}),this.uuid=Dr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(_u(r[o].image)):s.push(_u(r[o]))}else s=_u(r);n.url=s}return e||(t.images[this.uuid]=n),n}};function _u(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Fc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(qt("Texture: Unable to serialize Texture."),{})}var Ix=0,xu=new D,gn=class i extends $n{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=hi,r=hi,s=mn,o=Li,a=Ye,c=rn,l=i.DEFAULT_ANISOTROPY,u=Bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ix++}),this.uuid=Dr(),this.name="",this.source=new gs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Q(0,0),this.repeat=new Q(1,1),this.center=new Q(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(xu).x}get height(){return this.source.getSize(xu).y}get depth(){return this.source.getSize(xu).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){qt(`Texture.setValues(): property '${e}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==gf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case To:t.x=t.x-Math.floor(t.x);break;case hi:t.x=t.x<0?0:1;break;case Uc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case To:t.y=t.y-Math.floor(t.y);break;case hi:t.y=t.y<0?0:1;break;case Uc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};gn.DEFAULT_IMAGE=null;gn.DEFAULT_MAPPING=gf;gn.DEFAULT_ANISOTROPY=1;var de=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,r=1){this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s,c=t.elements,l=c[0],u=c[4],f=c[8],p=c[1],g=c[5],_=c[9],M=c[2],x=c[6],y=c[10];if(Math.abs(u-p)<.01&&Math.abs(f-M)<.01&&Math.abs(_-x)<.01){if(Math.abs(u+p)<.1&&Math.abs(f+M)<.1&&Math.abs(_+x)<.1&&Math.abs(l+g+y-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let m=(l+1)/2,h=(g+1)/2,v=(y+1)/2,d=(u+p)/4,T=(f+M)/4,b=(_+x)/4;return m>h&&m>v?m<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(m),r=d/n,s=T/n):h>v?h<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(h),n=d/r,s=b/r):v<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(v),n=T/s,r=b/s),this.set(n,r,s,e),this}let S=Math.sqrt((x-_)*(x-_)+(f-M)*(f-M)+(p-u)*(p-u));return Math.abs(S)<.001&&(S=1),this.x=(x-_)/S,this.y=(f-M)/S,this.z=(p-u)/S,this.w=Math.acos((l+g+y-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this.w=Kt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this.w=Kt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Oc=class extends $n{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new de(0,0,t,e),this.scissorTest=!1,this.viewport=new de(0,0,t,e),this.textures=[];let r=n.count;for(let s=0;s<r;s++)this.textures[s]=new gn({width:t,height:e,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:mn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new gs(r)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pn=class extends Oc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Io=class extends gn{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=Ce,this.minFilter=Ce,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var zc=class extends gn{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=Ce,this.minFilter=Ce,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ct=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,r,s,o,a,c,l,u,f,p,g,_,M,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,c,l,u,f,p,g,_,M,x)}set(t,e,n,r,s,o,a,c,l,u,f,p,g,_,M,x){let y=this.elements;return y[0]=t,y[4]=e,y[8]=n,y[12]=r,y[1]=s,y[5]=o,y[9]=a,y[13]=c,y[2]=l,y[6]=u,y[10]=f,y[14]=p,y[3]=g,y[7]=_,y[11]=M,y[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,r=1/Jr.setFromMatrixColumn(t,0).length(),s=1/Jr.setFromMatrixColumn(t,1).length(),o=1/Jr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,r=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(t.order==="XYZ"){let p=o*u,g=o*f,_=a*u,M=a*f;e[0]=c*u,e[4]=-c*f,e[8]=l,e[1]=g+_*l,e[5]=p-M*l,e[9]=-a*c,e[2]=M-p*l,e[6]=_+g*l,e[10]=o*c}else if(t.order==="YXZ"){let p=c*u,g=c*f,_=l*u,M=l*f;e[0]=p+M*a,e[4]=_*a-g,e[8]=o*l,e[1]=o*f,e[5]=o*u,e[9]=-a,e[2]=g*a-_,e[6]=M+p*a,e[10]=o*c}else if(t.order==="ZXY"){let p=c*u,g=c*f,_=l*u,M=l*f;e[0]=p-M*a,e[4]=-o*f,e[8]=_+g*a,e[1]=g+_*a,e[5]=o*u,e[9]=M-p*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let p=o*u,g=o*f,_=a*u,M=a*f;e[0]=c*u,e[4]=_*l-g,e[8]=p*l+M,e[1]=c*f,e[5]=M*l+p,e[9]=g*l-_,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let p=o*c,g=o*l,_=a*c,M=a*l;e[0]=c*u,e[4]=M-p*f,e[8]=_*f+g,e[1]=f,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=g*f+_,e[10]=p-M*f}else if(t.order==="XZY"){let p=o*c,g=o*l,_=a*c,M=a*l;e[0]=c*u,e[4]=-f,e[8]=l*u,e[1]=p*f+M,e[5]=o*u,e[9]=g*f-_,e[2]=_*f-g,e[6]=a*u,e[10]=M*f+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Cx,t,Px)}lookAt(t,e,n){let r=this.elements;return Rn.subVectors(t,e),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),Wi.crossVectors(n,Rn),Wi.lengthSq()===0&&(Math.abs(n.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),Wi.crossVectors(n,Rn)),Wi.normalize(),Ya.crossVectors(Rn,Wi),r[0]=Wi.x,r[4]=Ya.x,r[8]=Rn.x,r[1]=Wi.y,r[5]=Ya.y,r[9]=Rn.y,r[2]=Wi.z,r[6]=Ya.z,r[10]=Rn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],f=n[5],p=n[9],g=n[13],_=n[2],M=n[6],x=n[10],y=n[14],S=n[3],m=n[7],h=n[11],v=n[15],d=r[0],T=r[4],b=r[8],A=r[12],w=r[1],E=r[5],R=r[9],I=r[13],L=r[2],U=r[6],O=r[10],B=r[14],H=r[3],k=r[7],Z=r[11],q=r[15];return s[0]=o*d+a*w+c*L+l*H,s[4]=o*T+a*E+c*U+l*k,s[8]=o*b+a*R+c*O+l*Z,s[12]=o*A+a*I+c*B+l*q,s[1]=u*d+f*w+p*L+g*H,s[5]=u*T+f*E+p*U+g*k,s[9]=u*b+f*R+p*O+g*Z,s[13]=u*A+f*I+p*B+g*q,s[2]=_*d+M*w+x*L+y*H,s[6]=_*T+M*E+x*U+y*k,s[10]=_*b+M*R+x*O+y*Z,s[14]=_*A+M*I+x*B+y*q,s[3]=S*d+m*w+h*L+v*H,s[7]=S*T+m*E+h*U+v*k,s[11]=S*b+m*R+h*O+v*Z,s[15]=S*A+m*I+h*B+v*q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],f=t[6],p=t[10],g=t[14],_=t[3],M=t[7],x=t[11],y=t[15],S=c*g-l*p,m=a*g-l*f,h=a*p-c*f,v=o*g-l*u,d=o*p-c*u,T=o*f-a*u;return e*(M*S-x*m+y*h)-n*(_*S-x*v+y*d)+r*(_*m-M*v+y*T)-s*(_*h-M*d+x*T)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],r=t[8],s=t[1],o=t[5],a=t[9],c=t[2],l=t[6],u=t[10];return e*(o*u-a*l)-n*(s*u-a*c)+r*(s*l-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],f=t[9],p=t[10],g=t[11],_=t[12],M=t[13],x=t[14],y=t[15],S=e*a-n*o,m=e*c-r*o,h=e*l-s*o,v=n*c-r*a,d=n*l-s*a,T=r*l-s*c,b=u*M-f*_,A=u*x-p*_,w=u*y-g*_,E=f*x-p*M,R=f*y-g*M,I=p*y-g*x,L=S*I-m*R+h*E+v*w-d*A+T*b;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/L;return t[0]=(a*I-c*R+l*E)*U,t[1]=(r*R-n*I-s*E)*U,t[2]=(M*T-x*d+y*v)*U,t[3]=(p*d-f*T-g*v)*U,t[4]=(c*w-o*I-l*A)*U,t[5]=(e*I-r*w+s*A)*U,t[6]=(x*h-_*T-y*m)*U,t[7]=(u*T-p*h+g*m)*U,t[8]=(o*R-a*w+l*b)*U,t[9]=(n*w-e*R-s*b)*U,t[10]=(_*d-M*h+y*S)*U,t[11]=(f*h-u*d-g*S)*U,t[12]=(a*A-o*E-c*b)*U,t[13]=(e*E-n*A+r*b)*U,t[14]=(M*m-_*v-x*S)*U,t[15]=(u*v-f*m+p*S)*U,this}scale(t){let e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),r=Math.sin(e),s=1-n,o=t.x,a=t.y,c=t.z,l=s*o,u=s*a;return this.set(l*o+n,l*a-r*c,l*c+r*a,0,l*a+r*c,u*a+n,u*c-r*o,0,l*c-r*a,u*c+r*o,s*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,o){return this.set(1,n,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){let r=this.elements,s=e._x,o=e._y,a=e._z,c=e._w,l=s+s,u=o+o,f=a+a,p=s*l,g=s*u,_=s*f,M=o*u,x=o*f,y=a*f,S=c*l,m=c*u,h=c*f,v=n.x,d=n.y,T=n.z;return r[0]=(1-(M+y))*v,r[1]=(g+h)*v,r[2]=(_-m)*v,r[3]=0,r[4]=(g-h)*d,r[5]=(1-(p+y))*d,r[6]=(x+S)*d,r[7]=0,r[8]=(_+m)*T,r[9]=(x-S)*T,r[10]=(1-(p+M))*T,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){let r=this.elements;t.x=r[12],t.y=r[13],t.z=r[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let o=Jr.set(r[0],r[1],r[2]).length(),a=Jr.set(r[4],r[5],r[6]).length(),c=Jr.set(r[8],r[9],r[10]).length();s<0&&(o=-o),Yn.copy(this);let l=1/o,u=1/a,f=1/c;return Yn.elements[0]*=l,Yn.elements[1]*=l,Yn.elements[2]*=l,Yn.elements[4]*=u,Yn.elements[5]*=u,Yn.elements[6]*=u,Yn.elements[8]*=f,Yn.elements[9]*=f,Yn.elements[10]*=f,e.setFromRotationMatrix(Yn),n.x=o,n.y=a,n.z=c,this}makePerspective(t,e,n,r,s,o,a=Vn,c=!1){let l=this.elements,u=2*s/(e-t),f=2*s/(n-r),p=(e+t)/(e-t),g=(n+r)/(n-r),_,M;if(c)_=s/(o-s),M=o*s/(o-s);else if(a===Vn)_=-(o+s)/(o-s),M=-2*o*s/(o-s);else if(a===ds)_=-o/(o-s),M=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=f,l[9]=g,l[13]=0,l[2]=0,l[6]=0,l[10]=_,l[14]=M,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,r,s,o,a=Vn,c=!1){let l=this.elements,u=2/(e-t),f=2/(n-r),p=-(e+t)/(e-t),g=-(n+r)/(n-r),_,M;if(c)_=1/(o-s),M=o/(o-s);else if(a===Vn)_=-2/(o-s),M=-(o+s)/(o-s);else if(a===ds)_=-1/(o-s),M=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=p,l[1]=0,l[5]=f,l[9]=0,l[13]=g,l[2]=0,l[6]=0,l[10]=_,l[14]=M,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Jr=new D,Yn=new Ct,Cx=new D(0,0,0),Px=new D(1,1,1),Wi=new D,Ya=new D,Rn=new D,Dp=new Ct,Lp=new bn,Kn=class i{constructor(t=0,e=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let r=t.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],u=r[9],f=r[2],p=r[6],g=r[10];switch(e){case"XYZ":this._y=Math.asin(Kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,g),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Kt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,g),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(Kt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,g),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Kt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,g),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Kt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,g));break;case"XZY":this._z=Math.asin(-Kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,g),this._y=0);break;default:qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Dp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Dp,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Lp.setFromEuler(this),this.setFromQuaternion(Lp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Kn.DEFAULT_ORDER="XYZ";var _s=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Dx=0,Np=new D,$r=new bn,bi=new Ct,Za=new D,fo=new D,Lx=new D,Nx=new bn,Up=new D(1,0,0),Bp=new D(0,1,0),Fp=new D(0,0,1),Op={type:"added"},Ux={type:"removed"},Kr={type:"childadded",child:null},yu={type:"childremoved",child:null},Be=class i extends $n{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Dx++}),this.uuid=Dr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new D,e=new Kn,n=new bn,r=new D(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ct},normalMatrix:{value:new Zt}}),this.matrix=new Ct,this.matrixWorld=new Ct,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _s,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return $r.setFromAxisAngle(t,e),this.quaternion.multiply($r),this}rotateOnWorldAxis(t,e){return $r.setFromAxisAngle(t,e),this.quaternion.premultiply($r),this}rotateX(t){return this.rotateOnAxis(Up,t)}rotateY(t){return this.rotateOnAxis(Bp,t)}rotateZ(t){return this.rotateOnAxis(Fp,t)}translateOnAxis(t,e){return Np.copy(t).applyQuaternion(this.quaternion),this.position.add(Np.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Up,t)}translateY(t){return this.translateOnAxis(Bp,t)}translateZ(t){return this.translateOnAxis(Fp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(bi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Za.copy(t):Za.set(t,e,n);let r=this.parent;this.updateWorldMatrix(!0,!1),fo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bi.lookAt(fo,Za,this.up):bi.lookAt(Za,fo,this.up),this.quaternion.setFromRotationMatrix(bi),r&&(bi.extractRotation(r.matrixWorld),$r.setFromRotationMatrix(bi),this.quaternion.premultiply($r.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?($t("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Op),Kr.child=t,this.dispatchEvent(Kr),Kr.child=null):$t("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ux),yu.child=t,this.dispatchEvent(yu),yu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),bi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),bi.multiply(t.parent.matrixWorld)),t.applyMatrix4(bi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Op),Kr.child=t,this.dispatchEvent(Kr),Kr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fo,t,Lx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fo,Nx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,r=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*r,s[13]+=n-s[1]*e-s[5]*n-s[9]*r,s[14]+=r-s[2]*e-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let f=c[l];s(t.shapes,f)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(t.materials,this.material[c]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),f=o(t.shapes),p=o(t.skeletons),g=o(t.animations),_=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),p.length>0&&(n.skeletons=p),g.length>0&&(n.animations=g),_.length>0&&(n.nodes=_)}return n.object=r,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let r=t.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Be.DEFAULT_UP=new D(0,1,0);Be.DEFAULT_MATRIX_AUTO_UPDATE=!0;Be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ui=class extends Be{constructor(){super(),this.isGroup=!0,this.type="Group"}},Bx={type:"move"},xs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ui,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ui,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ui,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let M of t.hand.values()){let x=e.getJointPose(M,n),y=this._getHandJoint(l,M);x!==null&&(y.matrix.fromArray(x.transform.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=x.radius),y.visible=x!==null}let u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],p=u.position.distanceTo(f.position),g=.02,_=.005;l.inputState.pinching&&p>g+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&p<=g-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Bx)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ui;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},tg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xi={h:0,s:0,l:0},Ja={h:0,s:0,l:0};function vu(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Qt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Mn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.colorSpaceToWorking(this,e),this}setRGB(t,e,n,r=ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,ce.colorSpaceToWorking(this,r),this}setHSL(t,e,n,r=ce.workingColorSpace){if(t=Af(t,1),e=Kt(e,0,1),n=Kt(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=vu(o,s,t+1/3),this.g=vu(o,s,t),this.b=vu(o,s,t-1/3)}return ce.colorSpaceToWorking(this,r),this}setStyle(t,e=Mn){function n(s){s!==void 0&&parseFloat(s)<1&&qt("Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:qt("Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Mn){let n=tg[t.toLowerCase()];return n!==void 0?this.setHex(n,e):qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ri(t.r),this.g=Ri(t.g),this.b=Ri(t.b),this}copyLinearToSRGB(t){return this.r=us(t.r),this.g=us(t.g),this.b=us(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Mn){return ce.workingToColorSpace(ln.copy(this),t),Math.round(Kt(ln.r*255,0,255))*65536+Math.round(Kt(ln.g*255,0,255))*256+Math.round(Kt(ln.b*255,0,255))}getHexString(t=Mn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.workingToColorSpace(ln.copy(this),e);let n=ln.r,r=ln.g,s=ln.b,o=Math.max(n,r,s),a=Math.min(n,r,s),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=u<=.5?f/(o+a):f/(2-o-a),o){case n:c=(r-s)/f+(r<s?6:0);break;case r:c=(s-n)/f+2;break;case s:c=(n-r)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=ce.workingColorSpace){return ce.workingToColorSpace(ln.copy(this),e),t.r=ln.r,t.g=ln.g,t.b=ln.b,t}getStyle(t=Mn){ce.workingToColorSpace(ln.copy(this),t);let e=ln.r,n=ln.g,r=ln.b;return t!==Mn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(Xi),this.setHSL(Xi.h+t,Xi.s+e,Xi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Xi),t.getHSL(Ja);let n=So(Xi.h,Ja.h,e),r=So(Xi.s,Ja.s,e),s=So(Xi.l,Ja.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ln=new Qt;Qt.NAMES=tg;var ys=class extends Be{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Kn,this.environmentIntensity=1,this.environmentRotation=new Kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Zn=new D,Ti=new D,Su=new D,wi=new D,jr=new D,Qr=new D,zp=new D,Mu=new D,bu=new D,Tu=new D,wu=new de,Au=new de,Eu=new de,ae=class i{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),Zn.subVectors(t,e),r.cross(Zn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){Zn.subVectors(r,e),Ti.subVectors(n,e),Su.subVectors(t,e);let o=Zn.dot(Zn),a=Zn.dot(Ti),c=Zn.dot(Su),l=Ti.dot(Ti),u=Ti.dot(Su),f=o*l-a*a;if(f===0)return s.set(0,0,0),null;let p=1/f,g=(l*c-a*u)*p,_=(o*u-a*c)*p;return s.set(1-g-_,_,g)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,wi)===null?!1:wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getInterpolation(t,e,n,r,s,o,a,c){return this.getBarycoord(t,e,n,r,wi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,wi.x),c.addScaledVector(o,wi.y),c.addScaledVector(a,wi.z),c)}static getInterpolatedAttribute(t,e,n,r,s,o){return wu.setScalar(0),Au.setScalar(0),Eu.setScalar(0),wu.fromBufferAttribute(t,e),Au.fromBufferAttribute(t,n),Eu.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(wu,s.x),o.addScaledVector(Au,s.y),o.addScaledVector(Eu,s.z),o}static isFrontFacing(t,e,n,r){return Zn.subVectors(n,e),Ti.subVectors(t,e),Zn.cross(Ti).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Zn.subVectors(this.c,this.b),Ti.subVectors(this.a,this.b),Zn.cross(Ti).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return i.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,r=this.b,s=this.c,o,a;jr.subVectors(r,n),Qr.subVectors(s,n),Mu.subVectors(t,n);let c=jr.dot(Mu),l=Qr.dot(Mu);if(c<=0&&l<=0)return e.copy(n);bu.subVectors(t,r);let u=jr.dot(bu),f=Qr.dot(bu);if(u>=0&&f<=u)return e.copy(r);let p=c*f-u*l;if(p<=0&&c>=0&&u<=0&&c-u>0)return o=c/(c-u),e.copy(n).addScaledVector(jr,o);Tu.subVectors(t,s);let g=jr.dot(Tu),_=Qr.dot(Tu);if(_>=0&&g<=_)return e.copy(s);let M=g*l-c*_;if(M<=0&&l>=0&&_<=0)return a=l/(l-_),e.copy(n).addScaledVector(Qr,a);let x=u*_-g*f;if(x<=0&&f-u>=0&&g-_>=0)return zp.subVectors(s,r),a=(f-u)/(f-u+(g-_)),e.copy(r).addScaledVector(zp,a);let y=1/(x+M+p);return o=M*y,a=p*y,e.copy(n).addScaledVector(jr,o).addScaledVector(Qr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ne=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Jn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Jn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Jn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Jn):Jn.fromBufferAttribute(s,o),Jn.applyMatrix4(t.matrixWorld),this.expandByPoint(Jn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),$a.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),$a.copy(n.boundingBox)),$a.applyMatrix4(t.matrixWorld),this.union($a)}let r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Jn),Jn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(po),Ka.subVectors(this.max,po),ts.subVectors(t.a,po),es.subVectors(t.b,po),ns.subVectors(t.c,po),qi.subVectors(es,ts),Yi.subVectors(ns,es),mr.subVectors(ts,ns);let e=[0,-qi.z,qi.y,0,-Yi.z,Yi.y,0,-mr.z,mr.y,qi.z,0,-qi.x,Yi.z,0,-Yi.x,mr.z,0,-mr.x,-qi.y,qi.x,0,-Yi.y,Yi.x,0,-mr.y,mr.x,0];return!Ru(e,ts,es,ns,Ka)||(e=[1,0,0,0,1,0,0,0,1],!Ru(e,ts,es,ns,Ka))?!1:(ja.crossVectors(qi,Yi),e=[ja.x,ja.y,ja.z],Ru(e,ts,es,ns,Ka))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Jn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Jn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ai),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ai=[new D,new D,new D,new D,new D,new D,new D,new D],Jn=new D,$a=new ne,ts=new D,es=new D,ns=new D,qi=new D,Yi=new D,mr=new D,po=new D,Ka=new D,ja=new D,gr=new D;function Ru(i,t,e,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){gr.fromArray(i,s);let a=r.x*Math.abs(gr.x)+r.y*Math.abs(gr.y)+r.z*Math.abs(gr.z),c=t.dot(gr),l=e.dot(gr),u=n.dot(gr);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var Xe=new D,Qa=new Q,Fx=0,xe=class extends $n{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Fx++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ym,this.updateRanges=[],this.gpuType=ke,this.version=0,this._normalizationScale=t!==void 0?Rf(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Qa.fromBufferAttribute(this,e),Qa.applyMatrix3(t),this.setXY(e,Qa.x,Qa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix3(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix4(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyNormalMatrix(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.transformDirection(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):jm(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Qm(t,this.array)}};var Co=class extends xe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Po=class extends xe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ie=class extends xe{constructor(t,e,n){super(new Float32Array(t),e,n)}},Ox=new ne,mo=new D,Iu=new D,qe=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Ox.setFromPoints(t).getCenter(n);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;mo.subVectors(t,this.center);let e=mo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(mo,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Iu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(mo.copy(t.center).add(Iu)),this.expandByPoint(mo.copy(t.center).sub(Iu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},zx=0,zn=new Ct,Cu=new Be,is=new D,In=new ne,go=new ne,tn=new D,pe=class i extends $n{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zx++}),this.uuid=Dr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(hx(t)?Po:Co)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Zt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return zn.makeRotationFromQuaternion(t),this.applyMatrix4(zn),this}rotateX(t){return zn.makeRotationX(t),this.applyMatrix4(zn),this}rotateY(t){return zn.makeRotationY(t),this.applyMatrix4(zn),this}rotateZ(t){return zn.makeRotationZ(t),this.applyMatrix4(zn),this}translate(t,e,n){return zn.makeTranslation(t,e,n),this.applyMatrix4(zn),this}scale(t,e,n){return zn.makeScale(t,e,n),this.applyMatrix4(zn),this}lookAt(t){return Cu.lookAt(t),Cu.updateMatrix(),this.applyMatrix4(Cu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(is).negate(),this.translate(is.x,is.y,is.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let r=0,s=t.length;r<s;r++){let o=t[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ie(n,3))}else{let n=Math.min(t.length,e.count);for(let r=0;r<n;r++){let s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ne);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){let s=e[n];In.setFromBufferAttribute(s),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,In.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,In.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(In.min),this.boundingBox.expandByPoint(In.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$t('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qe);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let n=this.boundingSphere.center;if(In.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];go.setFromBufferAttribute(a),this.morphTargetsRelative?(tn.addVectors(In.min,go.min),In.expandByPoint(tn),tn.addVectors(In.max,go.max),In.expandByPoint(tn)):(In.expandByPoint(go.min),In.expandByPoint(go.max))}In.getCenter(n);let r=0;for(let s=0,o=t.count;s<o;s++)tn.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(tn));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)tn.fromBufferAttribute(a,l),c&&(is.fromBufferAttribute(t,l),tn.add(is)),r=Math.max(r,n.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&$t('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){$t("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,r=e.normal,s=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new xe(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let A=0;A<n.count;A++)a[A]=new D,c[A]=new D;let u=new D,f=new D,p=new D,g=new Q,_=new Q,M=new Q,x=new D,y=new D;function S(A,w,E){l[A]=l[w]=l[E]=1,u.fromBufferAttribute(n,A),f.fromBufferAttribute(n,w),p.fromBufferAttribute(n,E),g.fromBufferAttribute(s,A),_.fromBufferAttribute(s,w),M.fromBufferAttribute(s,E),f.sub(u),p.sub(u),_.sub(g),M.sub(g);let R=1/(_.x*M.y-M.x*_.y);isFinite(R)&&(x.copy(f).multiplyScalar(M.y).addScaledVector(p,-_.y).multiplyScalar(R),y.copy(p).multiplyScalar(_.x).addScaledVector(f,-M.x).multiplyScalar(R),a[A].add(x),a[w].add(x),a[E].add(x),c[A].add(y),c[w].add(y),c[E].add(y))}let m=this.groups;m.length===0&&(m=[{start:0,count:t.count}]);for(let A=0,w=m.length;A<w;++A){let E=m[A],R=E.start,I=E.count;for(let L=R,U=R+I;L<U;L+=3)S(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let h=new D,v=new D,d=new D,T=new D;function b(A){d.fromBufferAttribute(r,A),T.copy(d);let w=a[A];h.copy(w),h.sub(d.multiplyScalar(d.dot(w))).normalize(),v.crossVectors(T,w);let R=v.dot(c[A])<0?-1:1;o.setXYZW(A,h.x,h.y,h.z,R)}for(let A=0,w=n.count;A<w;++A)l[A]&&b(A);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new xe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,g=n.count;p<g;p++)n.setXYZ(p,0,0,0);let r=new D,s=new D,o=new D,a=new D,c=new D,l=new D,u=new D,f=new D;if(t)for(let p=0,g=t.count;p<g;p+=3){let _=t.getX(p+0),M=t.getX(p+1),x=t.getX(p+2);r.fromBufferAttribute(e,_),s.fromBufferAttribute(e,M),o.fromBufferAttribute(e,x),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),a.fromBufferAttribute(n,_),c.fromBufferAttribute(n,M),l.fromBufferAttribute(n,x),a.add(u),c.add(u),l.add(u),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(M,c.x,c.y,c.z),n.setXYZ(x,l.x,l.y,l.z)}else for(let p=0,g=e.count;p<g;p+=3)r.fromBufferAttribute(e,p+0),s.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),n.setXYZ(p+0,u.x,u.y,u.z),n.setXYZ(p+1,u.x,u.y,u.z),n.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)tn.fromBufferAttribute(t,e),tn.normalize(),t.setXYZ(e,tn.x,tn.y,tn.z)}toNonIndexed(){function t(a,c){let l=a.array,u=a.itemSize,f=a.normalized,p=new l.constructor(c.length*u),g=0,_=0;for(let M=0,x=c.length;M<x;M++){a.isInterleavedBufferAttribute?g=c[M]*a.data.stride+a.offset:g=c[M]*u;for(let y=0;y<u;y++)p[_++]=l[g++]}return new xe(p,u,f)}if(this.index===null)return qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=t(c,n);e.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let u=0,f=l.length;u<f;u++){let p=l[u],g=t(p,n);c.push(g)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let f=0,p=l.length;f<p;f++){let g=l[f];u.push(g.toJSON(t.data))}u.length>0&&(r[c]=u,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let r=t.attributes;for(let l in r){let u=r[l];this.setAttribute(l,u.clone(e))}let s=t.morphAttributes;for(let l in s){let u=[],f=s[l];for(let p=0,g=f.length;p<g;p++)u.push(f[p].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,u=o.length;l<u;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Pu=new D,Vx=new D,kx=new Zt,ze=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let r=Pu.subVectors(n,e).cross(Vx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let r=t.delta(Pu),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/s;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(r,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||kx.getNormalMatrix(t),r=this.coplanarPoint(Pu).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Gx=0,kn=class extends $n{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Gx++}),this.uuid=Dr(),this.name="",this.type="Material",this.blending=Ls,this.side=Tn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=hf,this.blendDst=uf,this.blendEquation=Rr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qt(0,0,0),this.blendAlpha=0,this.depthFunc=fs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=km,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ec,this.stencilZFail=Ec,this.stencilZPass=Ec,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){qt(`Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(e){let s=r(t.textures),o=r(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Qt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ze().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Q().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Q().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ei=new D,Du=new D,tc=new D,ec=new D,Fe=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ei)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ei.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ei.copy(this.origin).addScaledVector(this.direction,e),Ei.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){Du.copy(t).add(e).multiplyScalar(.5),tc.copy(e).sub(t).normalize(),ec.copy(this.origin).sub(Du);let s=t.distanceTo(e)*.5,o=-this.direction.dot(tc),a=ec.dot(this.direction),c=-ec.dot(tc),l=ec.lengthSq(),u=Math.abs(1-o*o),f,p,g,_;if(u>0)if(f=o*c-a,p=o*a-c,_=s*u,f>=0)if(p>=-_)if(p<=_){let M=1/u;f*=M,p*=M,g=f*(f+o*p+2*a)+p*(o*f+p+2*c)+l}else p=s,f=Math.max(0,-(o*p+a)),g=-f*f+p*(p+2*c)+l;else p=-s,f=Math.max(0,-(o*p+a)),g=-f*f+p*(p+2*c)+l;else p<=-_?(f=Math.max(0,-(-o*s+a)),p=f>0?-s:Math.min(Math.max(-s,-c),s),g=-f*f+p*(p+2*c)+l):p<=_?(f=0,p=Math.min(Math.max(-s,-c),s),g=p*(p+2*c)+l):(f=Math.max(0,-(o*s+a)),p=f>0?s:Math.min(Math.max(-s,-c),s),g=-f*f+p*(p+2*c)+l);else p=o>0?-s:s,f=Math.max(0,-(o*p+a)),g=-f*f+p*(p+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Du).addScaledVector(tc,p),g}intersectSphere(t,e){if(t.radius<0)return null;Ei.subVectors(t.center,this.origin);let n=Ei.dot(this.direction),r=Ei.dot(Ei)-n*n,s=t.radius*t.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,o,a,c,l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,p=this.origin;return l>=0?(n=(t.min.x-p.x)*l,r=(t.max.x-p.x)*l):(n=(t.max.x-p.x)*l,r=(t.min.x-p.x)*l),u>=0?(s=(t.min.y-p.y)*u,o=(t.max.y-p.y)*u):(s=(t.max.y-p.y)*u,o=(t.min.y-p.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(t.min.z-p.z)*f,c=(t.max.z-p.z)*f):(a=(t.max.z-p.z)*f,c=(t.min.z-p.z)*f),n>c||a>r)||((a>n||n!==n)&&(n=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,Ei)!==null}intersectTriangle(t,e,n,r,s){let o=this.origin,a=this.direction,c=a.x,l=a.y,u=a.z,f=t.x-o.x,p=t.y-o.y,g=t.z-o.z,_=e.x-o.x,M=e.y-o.y,x=e.z-o.z,y=n.x-o.x,S=n.y-o.y,m=n.z-o.z,h=Math.abs(c),v=Math.abs(l),d=Math.abs(u),T,b,A,w,E,R,I,L,U,O,B,H;if(h>=v&&h>=d?(A=c,R=f,U=_,H=y,c>=0?(T=l,b=u,w=p,E=g,I=M,L=x,O=S,B=m):(T=u,b=l,w=g,E=p,I=x,L=M,O=m,B=S)):v>=d?(A=l,R=p,U=M,H=S,l>=0?(T=u,b=c,w=g,E=f,I=x,L=_,O=m,B=y):(T=c,b=u,w=f,E=g,I=_,L=x,O=y,B=m)):(A=u,R=g,U=x,H=m,u>=0?(T=c,b=l,w=f,E=p,I=_,L=M,O=y,B=S):(T=l,b=c,w=p,E=f,I=M,L=_,O=S,B=y)),A===0)return null;let k=T/A,Z=b/A,q=1/A,ot=w-k*R,ut=E-Z*R,G=I-k*U,et=L-Z*U,dt=O-k*H,mt=B-Z*H,at=dt*et-mt*G,ht=ot*mt-ut*dt,Ft=G*ut-et*ot;if(r){if(at<0||ht<0||Ft<0)return null}else if((at<0||ht<0||Ft<0)&&(at>0||ht>0||Ft>0))return null;let yt=at+ht+Ft;if(yt===0)return null;let Ht=q*(at*R+ht*U+Ft*H);return(yt>0?Ht<0:Ht>0)?null:this.at(Ht/yt,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Sr=class extends kn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.combine=bl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Vp=new Ct,_r=new Fe,nc=new qe,kp=new D,ic=new D,rc=new D,sc=new D,Lu=new D,oc=new D,Gp=new D,ac=new D,_e=class extends Be{constructor(t=new pe,e=new Sr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(r,t);let a=this.morphTargetInfluences;if(s&&a){oc.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let u=a[c],f=s[c];u!==0&&(Lu.fromBufferAttribute(f,t),o?oc.addScaledVector(Lu,u):oc.addScaledVector(Lu.sub(e),u))}e.add(oc)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),nc.copy(n.boundingSphere),nc.applyMatrix4(s),_r.copy(t.ray).recast(t.near),!(nc.containsPoint(_r.origin)===!1&&(_r.intersectSphere(nc,kp)===null||_r.origin.distanceToSquared(kp)>(t.far-t.near)**2))&&(Vp.copy(s).invert(),_r.copy(t.ray).applyMatrix4(Vp),!(n.boundingBox!==null&&_r.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,_r)))}_computeIntersections(t,e,n){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,p=s.groups,g=s.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,M=p.length;_<M;_++){let x=p[_],y=o[x.materialIndex],S=Math.max(x.start,g.start),m=Math.min(a.count,Math.min(x.start+x.count,g.start+g.count));for(let h=S,v=m;h<v;h+=3){let d=a.getX(h),T=a.getX(h+1),b=a.getX(h+2);r=cc(this,y,t,n,l,u,f,d,T,b),r&&(r.faceIndex=Math.floor(h/3),r.face.materialIndex=x.materialIndex,e.push(r))}}else{let _=Math.max(0,g.start),M=Math.min(a.count,g.start+g.count);for(let x=_,y=M;x<y;x+=3){let S=a.getX(x),m=a.getX(x+1),h=a.getX(x+2);r=cc(this,o,t,n,l,u,f,S,m,h),r&&(r.faceIndex=Math.floor(x/3),e.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let _=0,M=p.length;_<M;_++){let x=p[_],y=o[x.materialIndex],S=Math.max(x.start,g.start),m=Math.min(c.count,Math.min(x.start+x.count,g.start+g.count));for(let h=S,v=m;h<v;h+=3){let d=h,T=h+1,b=h+2;r=cc(this,y,t,n,l,u,f,d,T,b),r&&(r.faceIndex=Math.floor(h/3),r.face.materialIndex=x.materialIndex,e.push(r))}}else{let _=Math.max(0,g.start),M=Math.min(c.count,g.start+g.count);for(let x=_,y=M;x<y;x+=3){let S=x,m=x+1,h=x+2;r=cc(this,o,t,n,l,u,f,S,m,h),r&&(r.faceIndex=Math.floor(x/3),e.push(r))}}}};function Hx(i,t,e,n,r,s,o,a){let c;if(t.side===Ve?c=n.intersectTriangle(o,s,r,!0,a):c=n.intersectTriangle(r,s,o,t.side===Tn,a),c===null)return null;ac.copy(a),ac.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(ac);return l<e.near||l>e.far?null:{distance:l,point:ac.clone(),object:i}}function cc(i,t,e,n,r,s,o,a,c,l){i.getVertexPosition(a,ic),i.getVertexPosition(c,rc),i.getVertexPosition(l,sc);let u=Hx(i,t,e,n,ic,rc,sc,Gp);if(u){let f=new D;ae.getBarycoord(Gp,ic,rc,sc,f),r&&(u.uv=ae.getInterpolatedAttribute(r,a,c,l,f,new Q)),s&&(u.uv1=ae.getInterpolatedAttribute(s,a,c,l,f,new Q)),o&&(u.normal=ae.getInterpolatedAttribute(o,a,c,l,f,new D),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let p={a,b:c,c:l,normal:new D,materialIndex:0};ae.getNormal(ic,rc,sc,p.normal),u.face=p,u.barycoord=f}return u}var Cn=class extends gn{constructor(t=null,e=1,n=1,r,s,o,a,c,l=Ce,u=Ce,f,p){super(null,o,a,c,l,u,r,s,f,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var vs=class extends xe{constructor(t,e,n,r=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},rs=new Ct,Hp=new Ct,lc=[],Wp=new ne,Wx=new Ct,_o=new _e,xo=new qe,Ss=class extends _e{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new vs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Wx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ne),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,rs),Wp.copy(t.boundingBox).applyMatrix4(rs),this.boundingBox.union(Wp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new qe),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,rs),xo.copy(t.boundingSphere).applyMatrix4(rs),this.boundingSphere.union(xo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(t,e){let n=this.matrixWorld,r=this.count;if(_o.geometry=this.geometry,_o.material=this.material,_o.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xo.copy(this.boundingSphere),xo.applyMatrix4(n),t.ray.intersectsSphere(xo)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,rs),Hp.multiplyMatrices(n,rs),_o.matrixWorld=Hp,_o.raycast(t,lc);for(let o=0,a=lc.length;o<a;o++){let c=lc[o];c.instanceId=s,c.object=this,e.push(c)}lc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new vs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Cn(new Float32Array(r*this.count),r,this.count,Bs,ke));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=r*t;return s[c]=a,s.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},xr=new qe,Xx=new Q(.5,.5),hc=new D,Ci=class{constructor(t=new ze,e=new ze,n=new ze,r=new ze,s=new ze,o=new ze){this.planes=[t,e,n,r,s,o]}set(t,e,n,r,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Vn,n=!1){let r=this.planes,s=t.elements,o=s[0],a=s[1],c=s[2],l=s[3],u=s[4],f=s[5],p=s[6],g=s[7],_=s[8],M=s[9],x=s[10],y=s[11],S=s[12],m=s[13],h=s[14],v=s[15];if(r[0].setComponents(l-o,g-u,y-_,v-S).normalize(),r[1].setComponents(l+o,g+u,y+_,v+S).normalize(),r[2].setComponents(l+a,g+f,y+M,v+m).normalize(),r[3].setComponents(l-a,g-f,y-M,v-m).normalize(),n)r[4].setComponents(c,p,x,h).normalize(),r[5].setComponents(l-c,g-p,y-x,v-h).normalize();else if(r[4].setComponents(l-c,g-p,y-x,v-h).normalize(),e===Vn)r[5].setComponents(l+c,g+p,y+x,v+h).normalize();else if(e===ds)r[5].setComponents(c,p,x,h).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),xr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),xr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(xr)}intersectsSprite(t){xr.center.set(0,0,0);let e=Xx.distanceTo(t.center);return xr.radius=.7071067811865476+e,xr.applyMatrix4(t.matrixWorld),this.intersectsSphere(xr)}intersectsSphere(t){let e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let r=e[n];if(hc.x=r.normal.x>0?t.max.x:t.min.x,hc.y=r.normal.y>0?t.max.y:t.min.y,hc.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(hc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Xp=new Ct,Do=class i{constructor(){this.coordinateSystem=Vn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let r=0;r<e.length;r++){let s=e[r];Xp.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[r]===void 0&&(n[r]=new Ci),n[r].setFromProjectionMatrix(Xp,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let r=0;r<t._count;r++)e[r]===void 0&&(e[r]=new Ci),e[r].copy(n[r]);return this._count=t._count,this}clone(){return new i().copy(this)}};function Nu(i,t){return i-t}function qx(i,t){return i.z-t.z}function Yx(i,t){return t.z-i.z}var Zu=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(t,e,n,r){let s=this.pool,o=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let a=s[this.index];o.push(a),this.index++,a.start=t,a.count=e,a.z=n,a.index=r}reset(){this.list.length=0,this.index=0}},Sn=new Ct,Zx=new Qt(1,1,1),Jx=new Ci,$x=new Do,uc=new ne,yr=new qe,Uu=new D,qp=new D,Yp=new D,Kx=new D,Bu=new Zu,hn=new _e,fc=[];function jx(i,t,e=0){let n=t.itemSize;if(i.isInterleavedBufferAttribute||i.array.constructor!==t.array.constructor){let r=i.count;for(let s=0;s<r;s++)for(let o=0;o<n;o++)t.setComponent(s+e,o,i.getComponent(s,o))}else t.array.set(i.array,e*n);t.needsUpdate=!0}function ci(i,t){if(i.constructor!==t.constructor){let e=Math.min(i.length,t.length);for(let n=0;n<e;n++)t[n]=i[n]}else{let e=Math.min(i.length,t.length);t.set(new i.constructor(i.buffer,0,e))}}var Lo=class extends _e{constructor(t,e,n=e*2,r){super(new pe,r),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=t,this._maxVertexCount=e,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(t),this._multiDrawStarts=new Int32Array(t),this._multiDrawCount=0,this._multiDrawBytesPerElement=1,this._mergedDrawCounts=new Int32Array(t),this._mergedDrawStarts=new Int32Array(t),this._mergedDrawInstanceCounts=new Int32Array(t),this._mergedDrawCount=0,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._previousMatricesTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_initMatricesTexture(){let t=Math.sqrt(this._maxInstanceCount*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4),n=new Cn(e,t,t,Ye,ke);this._matricesTexture=n}_initIndirectTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Uint32Array(t*t),n=new Cn(e,t,t,Pr,Ze);this._indirectTexture=n}_initColorsTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Float32Array(t*t*4).fill(1),n=new Cn(e,t,t,Ye,ke);n.colorSpace=ce.workingColorSpace,this._colorsTexture=n}_initializeGeometry(t){let e=this.geometry,n=this._maxVertexCount,r=this._maxIndexCount;if(this._geometryInitialized===!1){for(let s in t.attributes){let o=t.getAttribute(s),{array:a,itemSize:c,normalized:l}=o,u=new a.constructor(n*c),f=new xe(u,c,l);e.setAttribute(s,f)}if(t.getIndex()!==null){let s=n>65535?new Uint32Array(r):new Uint16Array(r);e.setIndex(new xe(s,1))}this._geometryInitialized=!0}}_validateGeometry(t){let e=this.geometry;if(!!t.getIndex()!=!!e.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let n in e.attributes){if(!t.hasAttribute(n))throw new Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let r=t.getAttribute(n),s=e.getAttribute(n);if(r.itemSize!==s.itemSize||r.normalized!==s.normalized)throw new Error(`THREE.BatchedMesh: Added geometry attribute "${n}" has an inconsistent itemSize or normalized value.`)}}validateInstanceId(t){let e=this._instanceInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${t}. Instance is either out of range or has been deleted.`)}validateGeometryId(t){let e=this._geometryInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${t}. Geometry is either out of range or has been deleted.`)}setCustomSort(t){return this.customSort=t,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ne);let t=this.boundingBox,e=this._instanceInfo;t.makeEmpty();for(let n=0,r=e.length;n<r;n++){if(e[n].active===!1)continue;let s=e[n].geometryIndex;this.getMatrixAt(n,Sn),this.getBoundingBoxAt(s,uc).applyMatrix4(Sn),t.union(uc)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qe);let t=this.boundingSphere,e=this._instanceInfo;t.makeEmpty();for(let n=0,r=e.length;n<r;n++){if(e[n].active===!1)continue;let s=e[n].geometryIndex;this.getMatrixAt(n,Sn),this.getBoundingSphereAt(s,yr).applyMatrix4(Sn),t.union(yr)}}addInstance(t){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let n={visible:!0,active:!0,geometryIndex:t},r=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(Nu),r=this._availableInstanceIds.shift(),this._instanceInfo[r]=n):(r=this._instanceInfo.length,this._instanceInfo.push(n));let s=this._matricesTexture;Sn.identity().toArray(s.image.data,r*16),s.needsUpdate=!0;let o=this._colorsTexture;return o&&(Zx.toArray(o.image.data,r*4),o.needsUpdate=!0),this._visibilityChanged=!0,r}addGeometry(t,e=-1,n=-1){this._initializeGeometry(t),this._validateGeometry(t);let r={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},s=this._geometryInfo;r.vertexStart=this._nextVertexStart,r.reservedVertexCount=e===-1?t.getAttribute("position").count:e;let o=t.getIndex();if(o!==null&&(r.indexStart=this._nextIndexStart,r.reservedIndexCount=n===-1?o.count:n),r.indexStart!==-1&&r.indexStart+r.reservedIndexCount>this._maxIndexCount||r.vertexStart+r.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let c;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(Nu),c=this._availableGeometryIds.shift(),s[c]=r):(c=this._geometryCount,this._geometryCount++,s.push(r)),this.setGeometryAt(c,t),this._nextIndexStart=r.indexStart+r.reservedIndexCount,this._nextVertexStart=r.vertexStart+r.reservedVertexCount,c}setGeometryAt(t,e){if(t>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(e);let n=this.geometry,r=n.getIndex()!==null,s=n.getIndex(),o=e.getIndex(),a=this._geometryInfo[t];if(r&&o.count>a.reservedIndexCount||e.attributes.position.count>a.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let c=a.vertexStart,l=a.reservedVertexCount;a.vertexCount=e.getAttribute("position").count;for(let u in n.attributes){let f=e.getAttribute(u),p=n.getAttribute(u);jx(f,p,c);let g=f.itemSize;for(let _=f.count,M=l;_<M;_++){let x=c+_;for(let y=0;y<g;y++)p.setComponent(x,y,0)}p.needsUpdate=!0,p.addUpdateRange(c*g,l*g)}if(r){let u=a.indexStart,f=a.reservedIndexCount;a.indexCount=e.getIndex().count;for(let p=0;p<o.count;p++)s.setX(u+p,c+o.getX(p));for(let p=o.count,g=f;p<g;p++)s.setX(u+p,c);s.needsUpdate=!0,s.addUpdateRange(u,a.reservedIndexCount)}return a.start=r?a.indexStart:a.vertexStart,a.count=r?a.indexCount:a.vertexCount,a.boundingBox=null,e.boundingBox!==null&&(a.boundingBox=e.boundingBox.clone()),a.boundingSphere=null,e.boundingSphere!==null&&(a.boundingSphere=e.boundingSphere.clone()),this._visibilityChanged=!0,t}deleteGeometry(t){let e=this._geometryInfo;if(t>=e.length||e[t].active===!1)return this;let n=this._instanceInfo;for(let r=0,s=n.length;r<s;r++)n[r].active&&n[r].geometryIndex===t&&this.deleteInstance(r);return e[t].active=!1,this._availableGeometryIds.push(t),this._visibilityChanged=!0,this}deleteInstance(t){return this.validateInstanceId(t),this._instanceInfo[t].active=!1,this._availableInstanceIds.push(t),this._visibilityChanged=!0,this}optimize(){let t=0,e=0,n=this._geometryInfo,r=n.map((o,a)=>a).sort((o,a)=>n[o].vertexStart-n[a].vertexStart),s=this.geometry;for(let o=0,a=n.length;o<a;o++){let c=r[o],l=n[c];if(l.active!==!1){if(s.index!==null){if(l.indexStart!==e){let{indexStart:u,vertexStart:f,reservedIndexCount:p}=l,g=s.index,_=g.array,M=t-f;for(let x=u;x<u+p;x++)_[x]=_[x]+M;g.array.copyWithin(e,u,u+p),g.addUpdateRange(e,p),g.needsUpdate=!0,l.indexStart=e}e+=l.reservedIndexCount}if(l.vertexStart!==t){let{vertexStart:u,reservedVertexCount:f}=l,p=s.attributes;for(let g in p){let _=p[g],{array:M,itemSize:x}=_;M.copyWithin(t*x,u*x,(u+f)*x),_.addUpdateRange(t*x,f*x),_.needsUpdate=!0}l.vertexStart=t}t+=l.reservedVertexCount,l.start=s.index?l.indexStart:l.vertexStart}}return this._nextIndexStart=e,this._nextVertexStart=t,this._visibilityChanged=!0,this}getBoundingBoxAt(t,e){if(t>=this._geometryCount)return null;let n=this.geometry,r=this._geometryInfo[t];if(r.boundingBox===null){let s=new ne,o=n.index,a=n.attributes.position;for(let c=r.start,l=r.start+r.count;c<l;c++){let u=c;o&&(u=o.getX(u)),s.expandByPoint(Uu.fromBufferAttribute(a,u))}r.boundingBox=s}return e.copy(r.boundingBox),e}getBoundingSphereAt(t,e){if(t>=this._geometryCount)return null;let n=this.geometry,r=this._geometryInfo[t];if(r.boundingSphere===null){let s=new qe;this.getBoundingBoxAt(t,uc),uc.getCenter(s.center);let o=n.index,a=n.attributes.position,c=0;for(let l=r.start,u=r.start+r.count;l<u;l++){let f=l;o&&(f=o.getX(f)),Uu.fromBufferAttribute(a,f),c=Math.max(c,s.center.distanceToSquared(Uu))}s.radius=Math.sqrt(c),r.boundingSphere=s}return e.copy(r.boundingSphere),e}setMatrixAt(t,e){this.validateInstanceId(t);let n=this._matricesTexture,r=this._matricesTexture.image.data;return e.toArray(r,t*16),n.needsUpdate=!0,this}getMatrixAt(t,e){return this.validateInstanceId(t),e.fromArray(this._matricesTexture.image.data,t*16)}setColorAt(t,e){return this.validateInstanceId(t),this._colorsTexture===null&&this._initColorsTexture(),e.toArray(this._colorsTexture.image.data,t*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(t,e){return this.validateInstanceId(t),this._colorsTexture===null?e.isVector4?e.set(1,1,1,1):e.setRGB(1,1,1):e.fromArray(this._colorsTexture.image.data,t*4)}setVisibleAt(t,e){return this.validateInstanceId(t),this._instanceInfo[t].visible===e?this:(this._instanceInfo[t].visible=e,this._visibilityChanged=!0,this)}getVisibleAt(t){return this.validateInstanceId(t),this._instanceInfo[t].visible}setGeometryIdAt(t,e){return this.validateInstanceId(t),this.validateGeometryId(e),this._instanceInfo[t].geometryIndex=e,this._visibilityChanged=!0,this}getGeometryIdAt(t){return this.validateInstanceId(t),this._instanceInfo[t].geometryIndex}getGeometryRangeAt(t,e={}){this.validateGeometryId(t);let n=this._geometryInfo[t];return e.vertexStart=n.vertexStart,e.vertexCount=n.vertexCount,e.reservedVertexCount=n.reservedVertexCount,e.indexStart=n.indexStart,e.indexCount=n.indexCount,e.reservedIndexCount=n.reservedIndexCount,e.start=n.start,e.count=n.count,e}setInstanceCount(t){let e=this._availableInstanceIds,n=this._instanceInfo;for(e.sort(Nu);e[e.length-1]===n.length-1;)n.pop(),e.pop();if(t<n.length)throw new Error(`THREE.BatchedMesh: Instance ids outside the range ${t} are being used. Cannot shrink instance count.`);let r=new Int32Array(t),s=new Int32Array(t);ci(this._multiDrawCounts,r),ci(this._multiDrawStarts,s),this._multiDrawCounts=r,this._multiDrawStarts=s;let o=new Int32Array(t),a=new Int32Array(t),c=new Int32Array(t);ci(this._mergedDrawCounts,o),ci(this._mergedDrawStarts,a),ci(this._mergedDrawInstanceCounts,c),this._mergedDrawCounts=o,this._mergedDrawStarts=a,this._mergedDrawInstanceCounts=c,this._maxInstanceCount=t;let l=this._indirectTexture,u=this._matricesTexture,f=this._colorsTexture;l.dispose(),this._initIndirectTexture(),ci(l.image.data,this._indirectTexture.image.data),u.dispose(),this._initMatricesTexture(),ci(u.image.data,this._matricesTexture.image.data),f&&(f.dispose(),this._initColorsTexture(),ci(f.image.data,this._colorsTexture.image.data)),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}setGeometrySize(t,e){let n=[...this._geometryInfo].filter(a=>a.active);if(Math.max(...n.map(a=>a.vertexStart+a.reservedVertexCount))>t)throw new Error(`THREE.BatchedMesh: Geometry vertex values are being used outside the range ${t}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(c=>c.indexStart+c.reservedIndexCount))>e)throw new Error(`THREE.BatchedMesh: Geometry index values are being used outside the range ${e}. Cannot shrink further.`);let s=this.geometry;s.dispose(),this._maxVertexCount=t,this._maxIndexCount=e,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new pe,this._initializeGeometry(s));let o=this.geometry;s.index&&ci(s.index.array,o.index.array);for(let a in s.attributes)ci(s.attributes[a].array,o.attributes[a].array);this._visibilityChanged=!0}raycast(t,e){let n=this._instanceInfo,r=this._geometryInfo,s=this.matrixWorld,o=this.geometry;hn.material=this.material,hn.geometry.index=o.index,hn.geometry.attributes=o.attributes,hn.geometry.boundingBox===null&&(hn.geometry.boundingBox=new ne),hn.geometry.boundingSphere===null&&(hn.geometry.boundingSphere=new qe);for(let a=0,c=n.length;a<c;a++){if(!n[a].visible||!n[a].active)continue;let l=n[a].geometryIndex,u=r[l];hn.geometry.setDrawRange(u.start,u.count),this.getMatrixAt(a,hn.matrixWorld).premultiply(s),this.getBoundingBoxAt(l,hn.geometry.boundingBox),this.getBoundingSphereAt(l,hn.geometry.boundingSphere),hn.raycast(t,fc);for(let f=0,p=fc.length;f<p;f++){let g=fc[f];g.object=this,g.batchId=a,e.push(g)}fc.length=0}hn.material=null,hn.geometry.index=null,hn.geometry.attributes={},hn.geometry.setDrawRange(0,1/0)}copy(t){return super.copy(t),this.geometry=t.geometry.clone(),this.perObjectFrustumCulled=t.perObjectFrustumCulled,this.sortObjects=t.sortObjects,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this._geometryInfo=t._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox!==null?e.boundingBox.clone():null,boundingSphere:e.boundingSphere!==null?e.boundingSphere.clone():null})),this._instanceInfo=t._instanceInfo.map(e=>({...e})),this._availableInstanceIds=t._availableInstanceIds.slice(),this._availableGeometryIds=t._availableGeometryIds.slice(),this._nextIndexStart=t._nextIndexStart,this._nextVertexStart=t._nextVertexStart,this._geometryCount=t._geometryCount,this._maxInstanceCount=t._maxInstanceCount,this._maxVertexCount=t._maxVertexCount,this._maxIndexCount=t._maxIndexCount,this._geometryInitialized=t._geometryInitialized,this._multiDrawCounts=t._multiDrawCounts.slice(),this._multiDrawStarts=t._multiDrawStarts.slice(),this._multiDrawBytesPerElement=t._multiDrawBytesPerElement,this._mergedDrawCounts=t._mergedDrawCounts.slice(),this._mergedDrawStarts=t._mergedDrawStarts.slice(),this._mergedDrawInstanceCounts=t._mergedDrawInstanceCounts.slice(),this._indirectTexture=t._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=t._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),t._colorsTexture!==null?(this._colorsTexture=t._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()):this._colorsTexture=null,this}dispose(){super.dispose(),this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}_updateDrawParameters(t,e,n,r="multiDraw"){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let s=e.getIndex(),o=s===null?1:s.array.BYTES_PER_ELEMENT,a=1;n.wireframe&&(a=2,o=e.attributes.position.count>65535?4:2);let c=this._instanceInfo,l=this._multiDrawStarts,u=this._multiDrawCounts,f=this._mergedDrawStarts,p=this._mergedDrawCounts,g=this._mergedDrawInstanceCounts,_=this._geometryInfo,M=this.perObjectFrustumCulled,x=this._indirectTexture,y=x.image.data,S=t.isArrayCamera?$x:Jx;M&&(t.isArrayCamera?S.setFromArrayCamera(t):(Sn.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse).multiply(this.matrixWorld),S.setFromProjectionMatrix(Sn,t.coordinateSystem,t.reversedDepth)));let m=0,h=0;if(this.sortObjects){Sn.copy(this.matrixWorld).invert(),qp.setFromMatrixPosition(t.matrixWorld).applyMatrix4(Sn),Yp.set(0,0,-1).transformDirection(t.matrixWorld).transformDirection(Sn);for(let T=0,b=c.length;T<b;T++)if(c[T].visible&&c[T].active){let A=c[T].geometryIndex;this.getMatrixAt(T,Sn),this.getBoundingSphereAt(A,yr).applyMatrix4(Sn);let w=!1;if(M&&(w=!S.intersectsSphere(yr)),!w){let E=_[A],R=Kx.subVectors(yr.center,qp).dot(Yp);Bu.push(E.start,E.count,R,T)}}let v=Bu.list,d=this.customSort;d===null?v.sort(n.transparent?Yx:qx):d.call(this,v,t);for(let T=0,b=v.length;T<b;T++){let A=v[T],w=A.start*o*a,E=A.count*a;r==="merged"?h>0&&f[h-1]===w&&p[h-1]===E?g[h-1]++:(f[h]=w,p[h]=E,g[h]=1,h++):(l[m]=w,u[m]=E),y[m]=A.index,m++}Bu.reset()}else for(let v=0,d=c.length;v<d;v++)if(c[v].visible&&c[v].active){let T=c[v].geometryIndex,b=!1;if(M&&(this.getMatrixAt(v,Sn),this.getBoundingSphereAt(T,yr).applyMatrix4(Sn),b=!S.intersectsSphere(yr)),!b){let A=_[T],w=A.start*o*a,E=A.count*a;r==="merged"?h>0&&f[h-1]===w&&p[h-1]===E?g[h-1]++:(f[h]=w,p[h]=E,g[h]=1,h++):(l[m]=w,u[m]=E),y[m]=v,m++}}x.needsUpdate=!0,this._multiDrawCount=m,this._mergedDrawCount=h,this._multiDrawBytesPerElement=o,this._visibilityChanged=!1}onBeforeRender(t,e,n,r,s){t.isWebGPURenderer===!0?(this._visibilityChanged||this.perObjectFrustumCulled||this.sortObjects)&&(this._indirectTexture.needsUpdate=!0):this._updateDrawParameters(n,r,s)}onBeforeShadow(t,e,n,r,s,o){t.isWebGPURenderer!==!0&&this._updateDrawParameters(r,s,o)}},Mr=class extends kn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Qt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Vc=new D,kc=new D,Zp=new Ct,yo=new Fe,dc=new qe,Fu=new D,Jp=new D,Ji=class extends Be{constructor(t=new pe,e=new Mr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let r=1,s=e.count;r<s;r++)Vc.fromBufferAttribute(e,r-1),kc.fromBufferAttribute(e,r),n[r]=n[r-1],n[r]+=Vc.distanceTo(kc);t.setAttribute("lineDistance",new ie(n,1))}else qt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,r=this.matrixWorld,s=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),dc.copy(n.boundingSphere),dc.applyMatrix4(r),dc.radius+=s,t.ray.intersectsSphere(dc)===!1)return;Zp.copy(r).invert(),yo.copy(t.ray).applyMatrix4(Zp);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,p=n.attributes.position;if(u!==null){let g=Math.max(0,o.start),_=Math.min(u.count,o.start+o.count);for(let M=g,x=_-1;M<x;M+=l){let y=u.getX(M),S=u.getX(M+1),m=pc(this,t,yo,c,y,S,M);m&&e.push(m)}if(this.isLineLoop){let M=u.getX(_-1),x=u.getX(g),y=pc(this,t,yo,c,M,x,_-1);y&&e.push(y)}}else{let g=Math.max(0,o.start),_=Math.min(p.count,o.start+o.count);for(let M=g,x=_-1;M<x;M+=l){let y=pc(this,t,yo,c,M,M+1,M);y&&e.push(y)}if(this.isLineLoop){let M=pc(this,t,yo,c,_-1,g,_-1);M&&e.push(M)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function pc(i,t,e,n,r,s,o){let a=i.geometry.attributes.position;if(Vc.fromBufferAttribute(a,r),kc.fromBufferAttribute(a,s),e.distanceSqToSegment(Vc,kc,Fu,Jp)>n)return;Fu.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Fu);if(!(l<t.near||l>t.far))return{distance:l,point:Jp.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var $p=new D,Kp=new D,br=class extends Ji{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let r=0,s=e.count;r<s;r+=2)$p.fromBufferAttribute(e,r),Kp.fromBufferAttribute(e,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+$p.distanceTo(Kp);t.setAttribute("lineDistance",new ie(n,1))}else qt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ms=class extends Ji{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},No=class extends kn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Qt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},jp=new Ct,Ju=new Fe,mc=new qe,gc=new D,Tr=class extends Be{constructor(t=new pe,e=new No){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,r=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),mc.copy(n.boundingSphere),mc.applyMatrix4(r),mc.radius+=s,t.ray.intersectsSphere(mc)===!1)return;jp.copy(r).invert(),Ju.copy(t.ray).applyMatrix4(jp);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,f=n.attributes.position;if(l!==null){let p=Math.max(0,o.start),g=Math.min(l.count,o.start+o.count);for(let _=p,M=g;_<M;_++){let x=l.getX(_);gc.fromBufferAttribute(f,x),Qp(gc,x,c,r,t,e,this)}}else{let p=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let _=p,M=g;_<M;_++)gc.fromBufferAttribute(f,_),Qp(gc,_,c,r,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Qp(i,t,e,n,r,s,o){let a=Ju.distanceSqToPoint(i);if(a<e){let c=new D;Ju.closestPointToPoint(i,c),c.applyMatrix4(n);let l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Uo=class extends gn{constructor(t=[],e=Ir,n,r,s,o,a,c,l,u){super(t,e,n,r,s,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Gc=class extends gn{constructor(t,e,n,r,s,o,a,c,l){super(t,e,n,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Pi=class extends gn{constructor(t,e,n=Ze,r,s,o,a=Ce,c=Ce,l,u=Ii,f=1){if(u!==Ii&&u!==Ui)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:f};super(p,r,s,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new gs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Bo=class extends Pi{constructor(t,e=Ze,n=Ir,r,s,o=Ce,a=Ce,c,l=Ii){let u={width:t,height:t,depth:1},f=[u,u,u,u,u,u];super(t,t,e,n,r,s,o,a,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Fo=class extends gn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Di=class i extends pe{constructor(t=1,e=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],u=[],f=[],p=0,g=0;_("z","y","x",-1,-1,n,e,t,o,s,0),_("z","y","x",1,-1,n,e,-t,o,s,1),_("x","z","y",1,1,t,n,e,r,o,2),_("x","z","y",1,-1,t,n,-e,r,o,3),_("x","y","z",1,-1,t,e,n,r,s,4),_("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new ie(l,3)),this.setAttribute("normal",new ie(u,3)),this.setAttribute("uv",new ie(f,2));function _(M,x,y,S,m,h,v,d,T,b,A){let w=h/T,E=v/b,R=h/2,I=v/2,L=d/2,U=T+1,O=b+1,B=0,H=0,k=new D;for(let Z=0;Z<O;Z++){let q=Z*E-I;for(let ot=0;ot<U;ot++){let ut=ot*w-R;k[M]=ut*S,k[x]=q*m,k[y]=L,l.push(k.x,k.y,k.z),k[M]=0,k[x]=0,k[y]=d>0?1:-1,u.push(k.x,k.y,k.z),f.push(ot/T),f.push(1-Z/b),B+=1}}for(let Z=0;Z<b;Z++)for(let q=0;q<T;q++){let ot=p+q+U*Z,ut=p+q+U*(Z+1),G=p+(q+1)+U*(Z+1),et=p+(q+1)+U*Z;c.push(ot,ut,et),c.push(ut,G,et),H+=6}a.addGroup(g,H,A),g+=H,p+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Hc=class i extends pe{constructor(t=1,e=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:r},e=Math.max(3,e);let s=[],o=[],a=[],c=[],l=new D,u=new Q;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,p=3;f<=e;f++,p+=3){let g=n+f/e*r;l.x=t*Math.cos(g),l.y=t*Math.sin(g),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[p]/t+1)/2,u.y=(o[p+1]/t+1)/2,c.push(u.x,u.y)}for(let f=1;f<=e;f++)s.push(f,f+1,0);this.setIndex(s),this.setAttribute("position",new ie(o,3)),this.setAttribute("normal",new ie(a,3)),this.setAttribute("uv",new ie(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Wc=class i extends pe{constructor(t=1,e=1,n=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let u=[],f=[],p=[],g=[],_=0,M=[],x=n/2,y=0;S(),o===!1&&(t>0&&m(!0),e>0&&m(!1)),this.setIndex(u),this.setAttribute("position",new ie(f,3)),this.setAttribute("normal",new ie(p,3)),this.setAttribute("uv",new ie(g,2));function S(){let h=new D,v=new D,d=0,T=(e-t)/n;for(let b=0;b<=s;b++){let A=[],w=b/s,E=w*(e-t)+t;for(let R=0;R<=r;R++){let I=R/r,L=I*c+a,U=Math.sin(L),O=Math.cos(L);v.x=E*U,v.y=-w*n+x,v.z=E*O,f.push(v.x,v.y,v.z),h.set(U,T,O).normalize(),p.push(h.x,h.y,h.z),g.push(I,1-w),A.push(_++)}M.push(A)}for(let b=0;b<r;b++)for(let A=0;A<s;A++){let w=M[A][b],E=M[A+1][b],R=M[A+1][b+1],I=M[A][b+1];(t>0||A!==0)&&(u.push(w,E,I),d+=3),(e>0||A!==s-1)&&(u.push(E,R,I),d+=3)}l.addGroup(y,d,0),y+=d}function m(h){let v=_,d=new Q,T=new D,b=0,A=h===!0?t:e,w=h===!0?1:-1;for(let R=1;R<=r;R++)f.push(0,x*w,0),p.push(0,w,0),g.push(.5,.5),_++;let E=_;for(let R=0;R<=r;R++){let L=R/r*c+a,U=Math.cos(L),O=Math.sin(L);T.x=A*O,T.y=x*w,T.z=A*U,f.push(T.x,T.y,T.z),p.push(0,w,0),d.x=U*.5+.5,d.y=O*.5*w+.5,g.push(d.x,d.y),_++}for(let R=0;R<r;R++){let I=v+R,L=E+R;h===!0?u.push(L,L+1,I):u.push(L+1,L,I),b+=3}l.addGroup(y,b,h===!0?1:2),y+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var _c=new D,xc=new D,Ou=new D,yc=new ae,Xc=class extends pe{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let r=Math.pow(10,4),s=Math.cos(hs*e),o=t.getIndex(),a=t.getAttribute("position"),c=o?o.count:a.count,l=[0,0,0],u=["a","b","c"],f=new Array(3),p=new Map,g=[];for(let _=0;_<c;_+=3){o?(l[0]=o.getX(_),l[1]=o.getX(_+1),l[2]=o.getX(_+2)):(l[0]=_,l[1]=_+1,l[2]=_+2);let{a:M,b:x,c:y}=yc;if(M.fromBufferAttribute(a,l[0]),x.fromBufferAttribute(a,l[1]),y.fromBufferAttribute(a,l[2]),yc.getNormal(Ou),f[0]=`${Math.round(M.x*r)},${Math.round(M.y*r)},${Math.round(M.z*r)}`,f[1]=`${Math.round(x.x*r)},${Math.round(x.y*r)},${Math.round(x.z*r)}`,f[2]=`${Math.round(y.x*r)},${Math.round(y.y*r)},${Math.round(y.z*r)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let S=0;S<3;S++){let m=(S+1)%3,h=f[S],v=f[m],d=yc[u[S]],T=yc[u[m]],b=`${h}_${v}`,A=`${v}_${h}`,w=p.get(A);w?(Ou.dot(w.normal)<=s&&(g.push(d.x,d.y,d.z),g.push(T.x,T.y,T.z)),p.set(A,null)):p.has(b)||p.set(b,{index0:l[S],index1:l[m],normal:Ou.clone()})}}for(let _ of p.values())if(_){let{index0:M,index1:x}=_;_c.fromBufferAttribute(a,M),xc.fromBufferAttribute(a,x),g.push(_c.x,_c.y,_c.z),g.push(xc.x,xc.y,xc.z)}this.setAttribute("position",new ie(g,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},Dn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){qt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,r=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),s+=n.distanceTo(r),e.push(s),r=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),r=0,s=n.length,o;e?o=e:o=t*n[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=n[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,n[r]===o)return r/(s-1);let u=n[r],p=n[r+1]-u,g=(o-u)/p;return(r+g)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),c=e||(o.isVector2?new Q:new D);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new D,r=[],s=[],o=[],a=new D,c=new Ct;for(let g=0;g<=t;g++){let _=g/t;r[g]=this.getTangentAt(_,new D)}s[0]=new D,o[0]=new D;let l=Number.MAX_VALUE,u=Math.abs(r[0].x),f=Math.abs(r[0].y),p=Math.abs(r[0].z);u<=l&&(l=u,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),p<=l&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let g=1;g<=t;g++){if(s[g]=s[g-1].clone(),o[g]=o[g-1].clone(),a.crossVectors(r[g-1],r[g]),a.length()>Number.EPSILON){a.normalize();let _=Math.acos(Kt(r[g-1].dot(r[g]),-1,1));s[g].applyMatrix4(c.makeRotationAxis(a,_))}o[g].crossVectors(r[g],s[g])}if(e===!0){let g=Math.acos(Kt(s[0].dot(s[t]),-1,1));g/=t,r[0].dot(a.crossVectors(s[0],s[t]))>0&&(g=-g);for(let _=1;_<=t;_++)s[_].applyMatrix4(c.makeRotationAxis(r[_],g*_)),o[_].crossVectors(r[_],s[_])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},bs=class extends Dn{constructor(t=0,e=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Q){let n=e,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+t*s,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),p=c-this.aX,g=l-this.aY;c=p*u-g*f+this.aX,l=p*f+g*u+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},qc=class extends bs{constructor(t,e,n,r,s,o){super(t,e,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function If(){let i=0,t=0,e=0,n=0;function r(s,o,a,c){i=s,t=a,e=-3*s+3*o-2*a-c,n=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,u,f){let p=(o-s)/l-(a-s)/(l+u)+(a-o)/u,g=(a-o)/u-(c-o)/(u+f)+(c-a)/f;p*=u,g*=u,r(o,a,p,g)},calc:function(s){let o=s*s,a=o*s;return i+t*s+e*o+n*a}}}var tm=new D,em=new D,zu=new If,Vu=new If,ku=new If,Oo=class extends Dn{constructor(t=[],e=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=r}getPoint(t,e=new D){let n=e,r=this.points,s=r.length,o=(s-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,u;this.closed||a>0?l=r[(a-1)%s]:(em.subVectors(r[0],r[1]).add(r[0]),l=em);let f=r[a%s],p=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(tm.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=tm),this.curveType==="centripetal"||this.curveType==="chordal"){let g=this.curveType==="chordal"?.5:.25,_=Math.pow(l.distanceToSquared(f),g),M=Math.pow(f.distanceToSquared(p),g),x=Math.pow(p.distanceToSquared(u),g);M<1e-4&&(M=1),_<1e-4&&(_=M),x<1e-4&&(x=M),zu.initNonuniformCatmullRom(l.x,f.x,p.x,u.x,_,M,x),Vu.initNonuniformCatmullRom(l.y,f.y,p.y,u.y,_,M,x),ku.initNonuniformCatmullRom(l.z,f.z,p.z,u.z,_,M,x)}else this.curveType==="catmullrom"&&(zu.initCatmullRom(l.x,f.x,p.x,u.x,this.tension),Vu.initCatmullRom(l.y,f.y,p.y,u.y,this.tension),ku.initCatmullRom(l.z,f.z,p.z,u.z,this.tension));return n.set(zu.calc(c),Vu.calc(c),ku.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(new D().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function nm(i,t,e,n,r){let s=(n-t)*.5,o=(r-e)*.5,a=i*i,c=i*a;return(2*e-2*n+s+o)*c+(-3*e+3*n-2*s-o)*a+s*i+e}function Qx(i,t){let e=1-i;return e*e*t}function ty(i,t){return 2*(1-i)*i*t}function ey(i,t){return i*i*t}function Mo(i,t,e,n){return Qx(i,t)+ty(i,e)+ey(i,n)}function ny(i,t){let e=1-i;return e*e*e*t}function iy(i,t){let e=1-i;return 3*e*e*i*t}function ry(i,t){return 3*(1-i)*i*i*t}function sy(i,t){return i*i*i*t}function bo(i,t,e,n,r){return ny(i,t)+iy(i,e)+ry(i,n)+sy(i,r)}var zo=class extends Dn{constructor(t=new Q,e=new Q,n=new Q,r=new Q){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new Q){let n=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(bo(t,r.x,s.x,o.x,a.x),bo(t,r.y,s.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Yc=class extends Dn{constructor(t=new D,e=new D,n=new D,r=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new D){let n=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(bo(t,r.x,s.x,o.x,a.x),bo(t,r.y,s.y,o.y,a.y),bo(t,r.z,s.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Vo=class extends Dn{constructor(t=new Q,e=new Q){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Q){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Q){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ko=class extends Dn{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Go=class extends Dn{constructor(t=new Q,e=new Q,n=new Q){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Q){let n=e,r=this.v0,s=this.v1,o=this.v2;return n.set(Mo(t,r.x,s.x,o.x),Mo(t,r.y,s.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ts=class extends Dn{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){let n=e,r=this.v0,s=this.v1,o=this.v2;return n.set(Mo(t,r.x,s.x,o.x),Mo(t,r.y,s.y,o.y),Mo(t,r.z,s.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ho=class extends Dn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Q){let n=e,r=this.points,s=(r.length-1)*t,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],u=r[o>r.length-2?r.length-1:o+1],f=r[o>r.length-3?r.length-1:o+2];return n.set(nm(a,c.x,l.x,u.x,f.x),nm(a,c.y,l.y,u.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(new Q().fromArray(r))}return this}},Zc=Object.freeze({__proto__:null,ArcCurve:qc,CatmullRomCurve3:Oo,CubicBezierCurve:zo,CubicBezierCurve3:Yc,EllipseCurve:bs,LineCurve:Vo,LineCurve3:ko,QuadraticBezierCurve:Go,QuadraticBezierCurve3:Ts,SplineCurve:Ho}),Wo=class extends Dn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Zc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let o=r[s]-n,a=this.curves[s],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,r=this.curves.length;n<r;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let r=t.curves[e];this.curves.push(new Zc[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},ws=class extends Wo{constructor(t){super(),this.type="Path",this.currentPoint=new Q,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Vo(this.currentPoint.clone(),new Q(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,r){let s=new Go(this.currentPoint.clone(),new Q(t,e),new Q(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(t,e,n,r,s,o){let a=new zo(this.currentPoint.clone(),new Q(t,e),new Q(n,r),new Q(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ho(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,r,s,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,r,s,o),this}absarc(t,e,n,r,s,o){return this.absellipse(t,e,n,n,r,s,o),this}ellipse(t,e,n,r,s,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+l,e+u,n,r,s,o,a,c),this}absellipse(t,e,n,r,s,o,a,c){let l=new bs(t,e,n,r,s,o,a,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},As=class extends ws{constructor(t){super(t),this.uuid=Dr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,r=this.holes.length;n<r;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let r=t.holes[e];this.holes.push(new ws().fromJSON(r))}return this}};function oy(i,t,e=2){let n=t&&t.length,r=n?t[0]*e:i.length,s=eg(i,0,r,e,!0),o=[];if(!s||s.next===s.prev)return o;let a,c,l;if(n&&(s=uy(i,t,s,e)),i.length>80*e){a=i[0],c=i[1];let u=a,f=c;for(let p=e;p<r;p+=e){let g=i[p],_=i[p+1];g<a&&(a=g),_<c&&(c=_),g>u&&(u=g),_>f&&(f=_)}l=Math.max(u-a,f-c),l=l!==0?32767/l:0}return Xo(s,o,e,a,c,l,0),o}function eg(i,t,e,n,r){let s;if(r===My(i,t,e,n)>0)for(let o=t;o<e;o+=n)s=im(o/n|0,i[o],i[o+1],s);else for(let o=e-n;o>=t;o-=n)s=im(o/n|0,i[o],i[o+1],s);return s&&Es(s,s.next)&&(Yo(s),s=s.next),s}function wr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Es(e,e.next)||Ue(e.prev,e,e.next)===0)){if(Yo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Xo(i,t,e,n,r,s,o){if(!i)return;!o&&s&&gy(i,n,r,s);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(s?cy(i,n,r,s):ay(i)){t.push(c.i,i.i,l.i),Yo(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=ly(wr(i),t),Xo(i,t,e,n,r,s,2)):o===2&&hy(i,t,e,n,r,s):Xo(wr(i),t,e,n,r,s,1);break}}}function ay(i){let t=i.prev,e=i,n=i.next;if(Ue(t,e,n)>=0)return!1;let r=t.x,s=e.x,o=n.x,a=t.y,c=e.y,l=n.y,u=Math.min(r,s,o),f=Math.min(a,c,l),p=Math.max(r,s,o),g=Math.max(a,c,l),_=n.next;for(;_!==t;){if(_.x>=u&&_.x<=p&&_.y>=f&&_.y<=g&&vo(r,a,s,c,o,l,_.x,_.y)&&Ue(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function cy(i,t,e,n){let r=i.prev,s=i,o=i.next;if(Ue(r,s,o)>=0)return!1;let a=r.x,c=s.x,l=o.x,u=r.y,f=s.y,p=o.y,g=Math.min(a,c,l),_=Math.min(u,f,p),M=Math.max(a,c,l),x=Math.max(u,f,p),y=$u(g,_,t,e,n),S=$u(M,x,t,e,n),m=i.prevZ,h=i.nextZ;for(;m&&m.z>=y&&h&&h.z<=S;){if(m.x>=g&&m.x<=M&&m.y>=_&&m.y<=x&&m!==r&&m!==o&&vo(a,u,c,f,l,p,m.x,m.y)&&Ue(m.prev,m,m.next)>=0||(m=m.prevZ,h.x>=g&&h.x<=M&&h.y>=_&&h.y<=x&&h!==r&&h!==o&&vo(a,u,c,f,l,p,h.x,h.y)&&Ue(h.prev,h,h.next)>=0))return!1;h=h.nextZ}for(;m&&m.z>=y;){if(m.x>=g&&m.x<=M&&m.y>=_&&m.y<=x&&m!==r&&m!==o&&vo(a,u,c,f,l,p,m.x,m.y)&&Ue(m.prev,m,m.next)>=0)return!1;m=m.prevZ}for(;h&&h.z<=S;){if(h.x>=g&&h.x<=M&&h.y>=_&&h.y<=x&&h!==r&&h!==o&&vo(a,u,c,f,l,p,h.x,h.y)&&Ue(h.prev,h,h.next)>=0)return!1;h=h.nextZ}return!0}function ly(i,t){let e=i;do{let n=e.prev,r=e.next.next;!Es(n,r)&&ig(n,e,e.next,r)&&qo(n,r)&&qo(r,n)&&(t.push(n.i,e.i,r.i),Yo(e),Yo(e.next),e=i=r),e=e.next}while(e!==i);return wr(e)}function hy(i,t,e,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&yy(o,a)){let c=rg(o,a);o=wr(o,o.next),c=wr(c,c.next),Xo(o,t,e,n,r,s,0),Xo(c,t,e,n,r,s,0);return}a=a.next}o=o.next}while(o!==i)}function uy(i,t,e,n){let r=[];for(let s=0,o=t.length;s<o;s++){let a=t[s]*n,c=s<o-1?t[s+1]*n:i.length,l=eg(i,a,c,n,!1);l===l.next&&(l.steiner=!0),r.push(xy(l))}r.sort(fy);for(let s=0;s<r.length;s++)e=dy(r[s],e);return e}function fy(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(t.next.y-t.y)/(t.next.x-t.x);e=n-r}return e}function dy(i,t){let e=py(i,t);if(!e)return t;let n=rg(e,i);return wr(n,n.next),wr(e,e.next)}function py(i,t){let e=t,n=i.x,r=i.y,s=-1/0,o;if(Es(i,e))return e;do{if(Es(i,e.next))return e.next;if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){let f=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>s&&(s=f,o=e.x<e.next.x?e:e.next,f===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&ng(r<l?n:s,r,c,l,r<l?s:n,r,e.x,e.y)){let f=Math.abs(r-e.y)/(n-e.x);qo(e,i)&&(f<u||f===u&&(e.x>o.x||e.x===o.x&&my(o,e)))&&(o=e,u=f)}e=e.next}while(e!==a);return o}function my(i,t){return Ue(i.prev,i,t.prev)<0&&Ue(t.next,i,i.next)<0}function gy(i,t,e,n){let r=i;do r.z===0&&(r.z=$u(r.x,r.y,t,e,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,_y(r)}function _y(i){let t,e=1;do{let n=i,r;i=null;let s=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(r=n,n=n.nextZ,a--):(r=o,o=o.nextZ,c--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=o}s.nextZ=null,e*=2}while(t>1);return i}function $u(i,t,e,n,r){return i=(i-e)*r|0,t=(t-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function xy(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function ng(i,t,e,n,r,s,o,a){return(r-o)*(t-a)>=(i-o)*(s-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(r-o)*(n-a)}function vo(i,t,e,n,r,s,o,a){return!(i===o&&t===a)&&ng(i,t,e,n,r,s,o,a)}function yy(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!vy(i,t)&&(qo(i,t)&&qo(t,i)&&Sy(i,t)&&(Ue(i.prev,i,t.prev)||Ue(i,t.prev,t))||Es(i,t)&&Ue(i.prev,i,i.next)>0&&Ue(t.prev,t,t.next)>0)}function Ue(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Es(i,t){return i.x===t.x&&i.y===t.y}function ig(i,t,e,n){let r=Sc(Ue(i,t,e)),s=Sc(Ue(i,t,n)),o=Sc(Ue(e,n,i)),a=Sc(Ue(e,n,t));return!!(r!==s&&o!==a||r===0&&vc(i,e,t)||s===0&&vc(i,n,t)||o===0&&vc(e,i,n)||a===0&&vc(e,t,n))}function vc(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Sc(i){return i>0?1:i<0?-1:0}function vy(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&ig(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function qo(i,t){return Ue(i.prev,i,i.next)<0?Ue(i,t,i.next)>=0&&Ue(i,i.prev,t)>=0:Ue(i,t,i.prev)<0||Ue(i,i.next,t)<0}function Sy(i,t){let e=i,n=!1,r=(i.x+t.x)/2,s=(i.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&r<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function rg(i,t){let e=Ku(i.i,i.x,i.y),n=Ku(t.i,t.x,t.y),r=i.next,s=t.prev;return i.next=t,t.prev=i,e.next=r,r.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function im(i,t,e,n){let r=Ku(i,t,e);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Yo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ku(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function My(i,t,e,n){let r=0;for(let s=t,o=e-n;s<e;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}var ju=class{static triangulate(t,e,n=2){return oy(t,e,n)}},fi=class i{static area(t){let e=t.length,n=0;for(let r=e-1,s=0;s<e;r=s++)n+=t[r].x*t[s].y-t[s].x*t[r].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],r=[],s=[];rm(t),sm(n,t);let o=t.length;e.forEach(rm);for(let c=0;c<e.length;c++)r.push(o),o+=e[c].length,sm(n,e[c]);let a=ju.triangulate(n,r);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}};function rm(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function sm(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Jc=class i extends pe{constructor(t=new As([new Q(.5,.5),new Q(-.5,.5),new Q(-.5,-.5),new Q(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,r=[],s=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new ie(r,3)),this.setAttribute("uv",new ie(s,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,g=e.bevelThickness!==void 0?e.bevelThickness:.2,_=e.bevelSize!==void 0?e.bevelSize:g-.1,M=e.bevelOffset!==void 0?e.bevelOffset:0,x=e.bevelSegments!==void 0?e.bevelSegments:3,y=e.extrudePath,S=e.UVGenerator!==void 0?e.UVGenerator:by,m,h=!1,v,d,T,b;if(y){m=y.getSpacedPoints(u),h=!0,p=!1;let J=y.isCatmullRomCurve3?y.closed:!1;v=y.computeFrenetFrames(u,J),d=new D,T=new D,b=new D}p||(x=0,g=0,_=0,M=0);let A=a.extractPoints(l),w=A.shape,E=A.holes;if(!fi.isClockWise(w)){w=w.reverse();for(let J=0,st=E.length;J<st;J++){let rt=E[J];fi.isClockWise(rt)&&(E[J]=rt.reverse())}}function I(J){let rt=10000000000000001e-36,lt=J[0];for(let _t=1;_t<=J.length;_t++){let Pt=_t%J.length,xt=J[Pt],Ot=xt.x-lt.x,zt=xt.y-lt.y,kt=Ot*Ot+zt*zt,z=Math.max(Math.abs(xt.x),Math.abs(xt.y),Math.abs(lt.x),Math.abs(lt.y)),te=rt*z*z;if(kt<=te){J.splice(Pt,1),_t--;continue}lt=xt}}I(w),E.forEach(I);let L=E.length,U=w;for(let J=0;J<L;J++){let st=E[J];w=w.concat(st)}function O(J,st,rt){return st||$t("ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector(st,rt)}let B=w.length;function H(J,st,rt){let lt,_t,Pt,xt=J.x-st.x,Ot=J.y-st.y,zt=rt.x-J.x,kt=rt.y-J.y,z=xt*xt+Ot*Ot,te=xt*kt-Ot*zt;if(Math.abs(te)>Number.EPSILON){let Nt=Math.sqrt(z),Yt=Math.sqrt(zt*zt+kt*kt),ct=st.x-Ot/Nt,jt=st.y+xt/Nt,Wt=rt.x-kt/Yt,Jt=rt.y+zt/Yt,N=((Wt-ct)*kt-(Jt-jt)*zt)/(xt*kt-Ot*zt);lt=ct+xt*N-J.x,_t=jt+Ot*N-J.y;let C=lt*lt+_t*_t;if(C<=2)return new Q(lt,_t);Pt=Math.sqrt(C/2)}else{let Nt=!1;xt>Number.EPSILON?zt>Number.EPSILON&&(Nt=!0):xt<-Number.EPSILON?zt<-Number.EPSILON&&(Nt=!0):Math.sign(Ot)===Math.sign(kt)&&(Nt=!0),Nt?(lt=-Ot,_t=xt,Pt=Math.sqrt(z)):(lt=xt,_t=Ot,Pt=Math.sqrt(z/2))}return new Q(lt/Pt,_t/Pt)}let k=[];for(let J=0,st=U.length,rt=st-1,lt=J+1;J<st;J++,rt++,lt++)rt===st&&(rt=0),lt===st&&(lt=0),k[J]=H(U[J],U[rt],U[lt]);let Z=[],q,ot=k.concat();for(let J=0,st=L;J<st;J++){let rt=E[J];q=[];for(let lt=0,_t=rt.length,Pt=_t-1,xt=lt+1;lt<_t;lt++,Pt++,xt++)Pt===_t&&(Pt=0),xt===_t&&(xt=0),q[lt]=H(rt[lt],rt[Pt],rt[xt]);Z.push(q),ot=ot.concat(q)}let ut;if(x===0)ut=fi.triangulateShape(U,E);else{let J=[],st=[];for(let rt=0;rt<x;rt++){let lt=rt/x,_t=g*Math.cos(lt*Math.PI/2),Pt=_*Math.sin(lt*Math.PI/2)+M;for(let xt=0,Ot=U.length;xt<Ot;xt++){let zt=O(U[xt],k[xt],Pt);ht(zt.x,zt.y,-_t),lt===0&&J.push(zt)}for(let xt=0,Ot=L;xt<Ot;xt++){let zt=E[xt];q=Z[xt];let kt=[];for(let z=0,te=zt.length;z<te;z++){let Nt=O(zt[z],q[z],Pt);ht(Nt.x,Nt.y,-_t),lt===0&&kt.push(Nt)}lt===0&&st.push(kt)}}ut=fi.triangulateShape(J,st)}let G=ut.length,et=_+M;for(let J=0;J<B;J++){let st=p?O(w[J],ot[J],et):w[J];h?(T.copy(v.normals[0]).multiplyScalar(st.x),d.copy(v.binormals[0]).multiplyScalar(st.y),b.copy(m[0]).add(T).add(d),ht(b.x,b.y,b.z)):ht(st.x,st.y,0)}for(let J=1;J<=u;J++)for(let st=0;st<B;st++){let rt=p?O(w[st],ot[st],et):w[st];h?(T.copy(v.normals[J]).multiplyScalar(rt.x),d.copy(v.binormals[J]).multiplyScalar(rt.y),b.copy(m[J]).add(T).add(d),ht(b.x,b.y,b.z)):ht(rt.x,rt.y,f/u*J)}for(let J=x-1;J>=0;J--){let st=J/x,rt=g*Math.cos(st*Math.PI/2),lt=_*Math.sin(st*Math.PI/2)+M;for(let _t=0,Pt=U.length;_t<Pt;_t++){let xt=O(U[_t],k[_t],lt);ht(xt.x,xt.y,f+rt)}for(let _t=0,Pt=E.length;_t<Pt;_t++){let xt=E[_t];q=Z[_t];for(let Ot=0,zt=xt.length;Ot<zt;Ot++){let kt=O(xt[Ot],q[Ot],lt);h?ht(kt.x,kt.y+m[u-1].y,m[u-1].x+rt):ht(kt.x,kt.y,f+rt)}}}dt(),mt();function dt(){let J=r.length/3;if(p){let st=0,rt=B*st;for(let lt=0;lt<G;lt++){let _t=ut[lt];Ft(_t[2]+rt,_t[1]+rt,_t[0]+rt)}st=u+x*2,rt=B*st;for(let lt=0;lt<G;lt++){let _t=ut[lt];Ft(_t[0]+rt,_t[1]+rt,_t[2]+rt)}}else{for(let st=0;st<G;st++){let rt=ut[st];Ft(rt[2],rt[1],rt[0])}for(let st=0;st<G;st++){let rt=ut[st];Ft(rt[0]+B*u,rt[1]+B*u,rt[2]+B*u)}}n.addGroup(J,r.length/3-J,0)}function mt(){let J=r.length/3,st=0;at(U,st),st+=U.length;for(let rt=0,lt=E.length;rt<lt;rt++){let _t=E[rt];at(_t,st),st+=_t.length}n.addGroup(J,r.length/3-J,1)}function at(J,st){let rt=J.length;for(;--rt>=0;){let lt=rt,_t=rt-1;_t<0&&(_t=J.length-1);for(let Pt=0,xt=u+x*2;Pt<xt;Pt++){let Ot=B*Pt,zt=B*(Pt+1),kt=st+lt+Ot,z=st+_t+Ot,te=st+_t+zt,Nt=st+lt+zt;yt(kt,z,te,Nt)}}}function ht(J,st,rt){c.push(J),c.push(st),c.push(rt)}function Ft(J,st,rt){Ht(J),Ht(st),Ht(rt);let lt=r.length/3,_t=S.generateTopUV(n,r,lt-3,lt-2,lt-1);Dt(_t[0]),Dt(_t[1]),Dt(_t[2])}function yt(J,st,rt,lt){Ht(J),Ht(st),Ht(lt),Ht(st),Ht(rt),Ht(lt);let _t=r.length/3,Pt=S.generateSideWallUV(n,r,_t-6,_t-3,_t-2,_t-1);Dt(Pt[0]),Dt(Pt[1]),Dt(Pt[3]),Dt(Pt[1]),Dt(Pt[2]),Dt(Pt[3])}function Ht(J){r.push(c[J*3+0]),r.push(c[J*3+1]),r.push(c[J*3+2])}function Dt(J){s.push(J.x),s.push(J.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Ty(e,n,t)}static fromJSON(t,e){let n=[];for(let s=0,o=t.shapes.length;s<o;s++){let a=e[t.shapes[s]];n.push(a)}let r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new Zc[r.type]().fromJSON(r)),new i(n,t.options)}},by={generateTopUV:function(i,t,e,n,r){let s=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[r*3],u=t[r*3+1];return[new Q(s,o),new Q(a,c),new Q(l,u)]},generateSideWallUV:function(i,t,e,n,r,s){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],u=t[n*3+1],f=t[n*3+2],p=t[r*3],g=t[r*3+1],_=t[r*3+2],M=t[s*3],x=t[s*3+1],y=t[s*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new Q(o,1-c),new Q(l,1-f),new Q(p,1-_),new Q(M,1-y)]:[new Q(a,1-c),new Q(u,1-f),new Q(g,1-_),new Q(x,1-y)]}};function Ty(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let s=i[n];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var $c=class i extends pe{constructor(t=[new Q(0,-.5),new Q(.5,0),new Q(0,.5)],e=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:r},e=Math.floor(e),r=Kt(r,0,Math.PI*2);let s=[],o=[],a=[],c=[],l=[],u=1/e,f=new D,p=new Q,g=new D,_=new D,M=new D,x=0,y=0;for(let S=0;S<=t.length-1;S++)switch(S){case 0:x=t[S+1].x-t[S].x,y=t[S+1].y-t[S].y,g.x=y*1,g.y=-x,g.z=y*0,M.copy(g),g.normalize(),c.push(g.x,g.y,g.z);break;case t.length-1:M.normalize(),c.push(M.x,M.y,M.z);break;default:x=t[S+1].x-t[S].x,y=t[S+1].y-t[S].y,g.x=y*1,g.y=-x,g.z=y*0,_.copy(g),g.x+=M.x,g.y+=M.y,g.z+=M.z,g.normalize(),c.push(g.x,g.y,g.z),M.copy(_)}for(let S=0;S<=e;S++){let m=n+S*u*r,h=Math.sin(m),v=Math.cos(m);for(let d=0;d<=t.length-1;d++){f.x=t[d].x*h,f.y=t[d].y,f.z=t[d].x*v,o.push(f.x,f.y,f.z),p.x=S/e,p.y=d/(t.length-1),a.push(p.x,p.y);let T=c[3*d+0]*h,b=c[3*d+1],A=c[3*d+0]*v;l.push(T,b,A)}}for(let S=0;S<e;S++)for(let m=0;m<t.length-1;m++){let h=m+S*t.length,v=h,d=h+t.length,T=h+t.length+1,b=h+1;s.push(v,d,b),s.push(T,b,d)}this.setIndex(s),this.setAttribute("position",new ie(o,3)),this.setAttribute("uv",new ie(a,2)),this.setAttribute("normal",new ie(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Rs=class i extends pe{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};let s=t/2,o=e/2,a=Math.floor(n),c=Math.floor(r),l=a+1,u=c+1,f=t/a,p=e/c,g=[],_=[],M=[],x=[];for(let y=0;y<u;y++){let S=y*p-o;for(let m=0;m<l;m++){let h=m*f-s;_.push(h,-S,0),M.push(0,0,1),x.push(m/a),x.push(1-y/c)}}for(let y=0;y<c;y++)for(let S=0;S<a;S++){let m=S+l*y,h=S+l*(y+1),v=S+1+l*(y+1),d=S+1+l*y;g.push(m,h,d),g.push(h,v,d)}this.setIndex(g),this.setAttribute("position",new ie(_,3)),this.setAttribute("normal",new ie(M,3)),this.setAttribute("uv",new ie(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Kc=class i extends pe{constructor(t=.5,e=1,n=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:o},n=Math.max(3,n),r=Math.max(1,r);let a=[],c=[],l=[],u=[],f=t,p=(e-t)/r,g=new D,_=new Q;for(let M=0;M<=r;M++){for(let x=0;x<=n;x++){let y=s+x/n*o;g.x=f*Math.cos(y),g.y=f*Math.sin(y),c.push(g.x,g.y,g.z),l.push(0,0,1),_.x=(g.x/e+1)/2,_.y=(g.y/e+1)/2,u.push(_.x,_.y)}f+=p}for(let M=0;M<r;M++){let x=M*(n+1);for(let y=0;y<n;y++){let S=y+x,m=S,h=S+n+1,v=S+n+2,d=S+1;a.push(m,h,d),a.push(h,v,d)}}this.setIndex(a),this.setAttribute("position",new ie(c,3)),this.setAttribute("normal",new ie(l,3)),this.setAttribute("uv",new ie(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},jc=class i extends pe{constructor(t=new As([new Q(0,.5),new Q(-.5,-.5),new Q(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],r=[],s=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let u=0;u<t.length;u++)l(t[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new ie(r,3)),this.setAttribute("normal",new ie(s,3)),this.setAttribute("uv",new ie(o,2));function l(u){let f=r.length/3,p=u.extractPoints(e),g=p.shape,_=p.holes;fi.isClockWise(g)===!1&&(g=g.reverse());for(let x=0,y=_.length;x<y;x++){let S=_[x];fi.isClockWise(S)===!0&&(_[x]=S.reverse())}let M=fi.triangulateShape(g,_);for(let x=0,y=_.length;x<y;x++){let S=_[x];g=g.concat(S)}for(let x=0,y=g.length;x<y;x++){let S=g[x];r.push(S.x,S.y,0),s.push(0,0,1),o.push(S.x,S.y)}for(let x=0,y=M.length;x<y;x++){let S=M[x],m=S[0]+f,h=S[1]+f,v=S[2]+f;n.push(m,h,v),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return wy(e,t)}static fromJSON(t,e){let n=[];for(let r=0,s=t.shapes.length;r<s;r++){let o=e[t.shapes[r]];n.push(o)}return new i(n,t.curveSegments)}};function wy(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let r=i[e];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t}var Qc=class i extends pe{constructor(t=1,e=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],f=new D,p=new D,g=[],_=[],M=[],x=[];for(let y=0;y<=n;y++){let S=[],m=y/n,h=o+m*a,v=t*Math.cos(h),d=Math.sqrt(t*t-v*v),T=0;y===0&&o===0?T=.5/e:y===n&&c===Math.PI&&(T=-.5/e);for(let b=0;b<=e;b++){let A=b/e,w=r+A*s;f.x=-d*Math.cos(w),f.y=v,f.z=d*Math.sin(w),_.push(f.x,f.y,f.z),p.copy(f).normalize(),M.push(p.x,p.y,p.z),x.push(A+T,1-m),S.push(l++)}u.push(S)}for(let y=0;y<n;y++)for(let S=0;S<e;S++){let m=u[y][S+1],h=u[y][S],v=u[y+1][S],d=u[y+1][S+1];(y!==0||o>0)&&g.push(m,h,d),(y!==n-1||c<Math.PI)&&g.push(h,v,d)}this.setIndex(g),this.setAttribute("position",new ie(_,3)),this.setAttribute("normal",new ie(M,3)),this.setAttribute("uv",new ie(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var tl=class i extends pe{constructor(t=1,e=.4,n=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},n=Math.floor(n),r=Math.floor(r);let c=[],l=[],u=[],f=[],p=new D,g=new D,_=new D;for(let M=0;M<=n;M++){let x=o+M/n*a;for(let y=0;y<=r;y++){let S=y/r*s;g.x=(t+e*Math.cos(x))*Math.cos(S),g.y=(t+e*Math.cos(x))*Math.sin(S),g.z=e*Math.sin(x),l.push(g.x,g.y,g.z),p.x=t*Math.cos(S),p.y=t*Math.sin(S),_.subVectors(g,p).normalize(),u.push(_.x,_.y,_.z),f.push(y/r),f.push(M/n)}}for(let M=1;M<=n;M++)for(let x=1;x<=r;x++){let y=(r+1)*M+x-1,S=(r+1)*(M-1)+x-1,m=(r+1)*(M-1)+x,h=(r+1)*M+x;c.push(y,S,h),c.push(S,m,h)}this.setIndex(c),this.setAttribute("position",new ie(l,3)),this.setAttribute("normal",new ie(u,3)),this.setAttribute("uv",new ie(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var el=class i extends pe{constructor(t=new Ts(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),e=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:r,closed:s};let o=t.computeFrenetFrames(e,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new D,c=new D,l=new Q,u=new D,f=[],p=[],g=[],_=[];M(),this.setIndex(_),this.setAttribute("position",new ie(f,3)),this.setAttribute("normal",new ie(p,3)),this.setAttribute("uv",new ie(g,2));function M(){for(let m=0;m<e;m++)x(m);x(s===!1?e:0),S(),y()}function x(m){u=t.getPointAt(m/e,u);let h=o.normals[m],v=o.binormals[m];for(let d=0;d<=r;d++){let T=d/r*Math.PI*2,b=Math.sin(T),A=-Math.cos(T);c.x=A*h.x+b*v.x,c.y=A*h.y+b*v.y,c.z=A*h.z+b*v.z,c.normalize(),p.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,f.push(a.x,a.y,a.z)}}function y(){for(let m=1;m<=e;m++)for(let h=1;h<=r;h++){let v=(r+1)*(m-1)+(h-1),d=(r+1)*m+(h-1),T=(r+1)*m+h,b=(r+1)*(m-1)+h;_.push(v,d,b),_.push(d,T,b)}}function S(){for(let m=0;m<=e;m++)for(let h=0;h<=r;h++)l.x=m/e,l.y=h/r,g.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Zc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var nl=class extends kn{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Qt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function Lr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let r=i[e][n];if(om(r))r.isRenderTargetTexture?(qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone();else if(Array.isArray(r))if(om(r[0])){let s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();t[e][n]=s}else t[e][n]=r.slice();else t[e][n]=r}}return t}function un(i){let t={};for(let e=0;e<i.length;e++){let n=Lr(i[e]);for(let r in n)t[r]=n[r]}return t}function om(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Ay(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Cf(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}var sg={clone:Lr,merge:un},Ey=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ry=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,di=class extends kn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ey,this.fragmentShader=Ry,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Lr(t.uniforms),this.uniformsGroups=Ay(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let r=t.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=e[r.value]||null;break;case"c":this.uniforms[n].value=new Qt().setHex(r.value);break;case"v2":this.uniforms[n].value=new Q().fromArray(r.value);break;case"v3":this.uniforms[n].value=new D().fromArray(r.value);break;case"v4":this.uniforms[n].value=new de().fromArray(r.value);break;case"m3":this.uniforms[n].value=new Zt().fromArray(r.value);break;case"m4":this.uniforms[n].value=new Ct().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},il=class extends di{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},$i=class extends kn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Qt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=la,this.normalScale=new Q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},rl=class extends $i{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Q(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Kt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Qt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Qt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Qt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return vr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){vr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Zo=class extends kn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=la,this.normalScale=new Q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.combine=bl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},sl=class extends kn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=zm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ol=class extends kn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ss(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Mc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ki=class{constructor(t,e,n,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,r=e[n],s=e[n-1];n:{t:{let o;e:{i:if(!(t<r)){for(let a=n+2;;){if(r===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=e[++n],t<r)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(n=2,s=a);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=s,s=e[--n-1],t>=s)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(r=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=t*r;for(let o=0;o!==r;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},al=class extends Ki{constructor(t,e,n,r){super(t,e,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xu,endingEnd:Xu}}intervalChanged_(t,e,n){let r=this.parameterPositions,s=t-2,o=t+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case qu:s=t,a=2*e-n;break;case Yu:s=r.length-2,a=e+r[s]-r[s+1];break;default:s=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case qu:o=t,c=2*n-e;break;case Yu:o=1,c=n+r[1]-r[0];break;default:o=t-1,c=e}let l=(n-e)*.5,u=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=this._offsetPrev,f=this._offsetNext,p=this._weightPrev,g=this._weightNext,_=(n-e)/(r-e),M=_*_,x=M*_,y=-p*x+2*p*M-p*_,S=(1+p)*x+(-1.5-2*p)*M+(-.5+p)*_+1,m=(-1-g)*x+(1.5+g)*M+.5*_,h=g*x-g*M;for(let v=0;v!==a;++v)s[v]=y*o[u+v]+S*o[l+v]+m*o[c+v]+h*o[f+v];return s}},cl=class extends Ki{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=(n-e)/(r-e),f=1-u;for(let p=0;p!==a;++p)s[p]=o[l+p]*f+o[c+p]*u;return s}},ll=class extends Ki{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t){return this.copySampleValue_(t-1)}},hl=class extends Ki{interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=this.inTangents,f=this.outTangents;if(!u||!f){let _=(n-e)/(r-e),M=1-_;for(let x=0;x!==a;++x)s[x]=o[l+x]*M+o[c+x]*_;return s}let p=a*2,g=t-1;for(let _=0;_!==a;++_){let M=o[l+_],x=o[c+_],y=g*p+_*2,S=f[y],m=f[y+1],h=t*p+_*2,v=u[h],d=u[h+1],T=Cy(n,e,S,v,r);s[_]=og(T,M,m,d,x)}return s}};function og(i,t,e,n,r){let s=1-i;return s*s*s*t+3*s*s*i*e+3*s*i*i*n+i*i*i*r}function Iy(i,t,e,n,r){let s=1-i;return 3*s*s*(e-t)+6*s*i*(n-e)+3*i*i*(r-n)}function Cy(i,t,e,n,r){let s=(i-t)/(r-t);for(let o=0;o<8;o++){let a=og(s,t,e,n,r)-i;if(Math.abs(a)<1e-10)break;let c=Iy(s,t,e,n,r);if(Math.abs(c)<1e-10)break;s=Math.max(0,Math.min(1,s-a/c))}return s}var Ln=class{constructor(t,e,n,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ss(e,this.TimeBufferType),this.values=ss(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ss(t.times,Array),values:ss(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(n.interpolation=r),Mc(t.settings)&&(n.settings={inTangents:ss(t.settings.inTangents,Array),outTangents:ss(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ll(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new cl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new al(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new hl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case wo:e=this.InterpolantFactoryMethodDiscrete;break;case Bc:e=this.InterpolantFactoryMethodLinear;break;case Ac:e=this.InterpolantFactoryMethodSmooth;break;case Wu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return qt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return wo;case this.InterpolantFactoryMethodLinear:return Bc;case this.InterpolantFactoryMethodSmooth:return Ac;case this.InterpolantFactoryMethodBezier:return Wu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]+=t;Mc(this.settings)&&(am(this.settings.inTangents,t),am(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]*=t;Mc(this.settings)&&(cm(this.settings.inTangents,t),cm(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&($t("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,r=this.values,s=n.length;s===0&&($t("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){$t("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){$t("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(r!==void 0&&ux(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){$t("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Ac,s=t.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=t[a],u=t[a+1];if(l!==u&&(a!==1||l!==t[0]))if(r)c=!0;else{let f=a*n,p=f-n,g=f+n;for(let _=0;_!==n;++_){let M=e[f+_];if(M!==e[p+_]||M!==e[g+_]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let f=a*n,p=o*n;for(let g=0;g!==n;++g)e[p+g]=e[f+g]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,r=new n(this.name,t,e);return r.createInterpolant=this.createInterpolant,Mc(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function am(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function cm(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Ln.prototype.ValueTypeName="";Ln.prototype.TimeBufferType=Float32Array;Ln.prototype.ValueBufferType=Float32Array;Ln.prototype.DefaultInterpolation=Bc;var ji=class extends Ln{constructor(t,e,n){super(t,e,n)}};ji.prototype.ValueTypeName="bool";ji.prototype.ValueBufferType=Array;ji.prototype.DefaultInterpolation=wo;ji.prototype.InterpolantFactoryMethodLinear=void 0;ji.prototype.InterpolantFactoryMethodSmooth=void 0;var ul=class extends Ln{constructor(t,e,n,r){super(t,e,n,r)}};ul.prototype.ValueTypeName="color";var fl=class extends Ln{constructor(t,e,n,r){super(t,e,n,r)}};fl.prototype.ValueTypeName="number";var dl=class extends Ki{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(r-e),l=t*a;for(let u=l+a;l!==u;l+=4)bn.slerpFlat(s,0,o,l-a,o,l,c);return s}},Jo=class extends Ln{constructor(t,e,n,r){super(t,e,n,r)}InterpolantFactoryMethodLinear(t){return new dl(this.times,this.values,this.getValueSize(),t)}};Jo.prototype.ValueTypeName="quaternion";Jo.prototype.InterpolantFactoryMethodSmooth=void 0;var Qi=class extends Ln{constructor(t,e,n){super(t,e,n)}};Qi.prototype.ValueTypeName="string";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=wo;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var pl=class extends Ln{constructor(t,e,n,r){super(t,e,n,r)}};pl.prototype.ValueTypeName="vector";var ml=class{constructor(t,e,n){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){let f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,p=l.length;f<p;f+=2){let g=l[f],_=l[f+1];if(g.global&&(g.lastIndex=0),g.test(u))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ag=new ml,gl=class{constructor(t){this.manager=t!==void 0?t:ag,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(r,s){n.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};gl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ar=class extends Be{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Qt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},_l=class extends Ar{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Be.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Qt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Gu=new Ct,lm=new D,hm=new D,$o=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Q(512,512),this.mapType=rn,this.map=null,this.mapPass=null,this.matrix=new Ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ci,this._frameExtents=new Q(1,1),this._viewportCount=1,this._viewports=[new de(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;lm.setFromMatrixPosition(t.matrixWorld),e.position.copy(lm),hm.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(hm),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,r){Gu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Gu,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,c=r?r.x/s.x:0,l=r?r.y/s.y:0;t.coordinateSystem===ds||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply(Gu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},bc=new D,Tc=new bn,li=new D,Ko=class extends Be{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ct,this.projectionMatrix=new Ct,this.projectionMatrixInverse=new Ct,this.coordinateSystem=Vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(bc,Tc,li),li.x===1&&li.y===1&&li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bc,Tc,li.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(bc,Tc,li),li.x===1&&li.y===1&&li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bc,Tc,li.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Zi=new D,um=new Q,fm=new Q,pn=class extends Ko{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ms*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(hs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ms*2*Math.atan(Math.tan(hs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Zi.x,Zi.y).multiplyScalar(-t/Zi.z),Zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Zi.x,Zi.y).multiplyScalar(-t/Zi.z)}getViewSize(t,e){return this.getViewBounds(t,um,fm),e.subVectors(fm,um)}setViewOffset(t,e,n,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(hs*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,e-=o.offsetY*n/l,r*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Qu=class extends $o{constructor(){super(new pn(90,1,.5,500)),this.isPointLightShadow=!0}},jo=class extends Ar{constructor(t,e,n=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Qu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Qo=class extends Ko{constructor(t=-1,e=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-t,o=n+t,a=r+e,c=r-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},tf=class extends $o{constructor(){super(new Qo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},xl=class extends Ar{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Be.DEFAULT_UP),this.updateMatrix(),this.target=new Be,this.shadow=new tf}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},yl=class extends Ar{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var os=-90,as=1,Is=class extends Be{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new pn(os,as,t,e);r.layers=this.layers,this.add(r);let s=new pn(os,as,t,e);s.layers=this.layers,this.add(s);let o=new pn(os,as,t,e);o.layers=this.layers,this.add(o);let a=new pn(os,as,t,e);a.layers=this.layers,this.add(a);let c=new pn(os,as,t,e);c.layers=this.layers,this.add(c);let l=new pn(os,as,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,r,s,o,a,c]=e;for(let l of e)this.remove(l);if(t===Vn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ds)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,u]=this.children,f=t.getRenderTarget(),p=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;t.isWebGLRenderer===!0?x=t.state.buffers.depth.getReversed():x=t.reversedDepthBuffer,t.setRenderTarget(n,0,r),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(n,1,r),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,r),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,r),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,r),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=M,t.setRenderTarget(n,5,r),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(f,p,g),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},vl=class extends pn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Pf="\\[\\]\\.:\\/",Py=new RegExp("["+Pf+"]","g"),Df="[^"+Pf+"]",Dy="[^"+Pf.replace("\\.","")+"]",Ly=/((?:WC+[\/:])*)/.source.replace("WC",Df),Ny=/(WCOD+)?/.source.replace("WCOD",Dy),Uy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Df),By=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Df),Fy=new RegExp("^"+Ly+Ny+Uy+By+"$"),Oy=["material","materials","bones","map"],ef=class{constructor(t,e,n){let r=n||Pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Pe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Py,"")}static parseTrackName(t){let e=Fy.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);Oy.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},r=n(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)t[e++]=n[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){$t("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){$t("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){$t("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){$t("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){$t("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[r];if(o===void 0){let l=e.nodeName;$t("PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pe.Composite=ef;Pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pe.prototype.GetterByBindingType=[Pe.prototype._getValue_direct,Pe.prototype._getValue_array,Pe.prototype._getValue_arrayElement,Pe.prototype._getValue_toArray];Pe.prototype.SetterByBindingTypeAndVersioning=[[Pe.prototype._setValue_direct,Pe.prototype._setValue_direct_setNeedsUpdate,Pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_array,Pe.prototype._setValue_array_setNeedsUpdate,Pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_arrayElement,Pe.prototype._setValue_arrayElement_setNeedsUpdate,Pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_fromArray,Pe.prototype._setValue_fromArray_setNeedsUpdate,Pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var vA=new Float32Array(1);var dm=new Ct,Sl=class{constructor(t,e,n=0,r=1/0){this.ray=new Fe(t,e),this.near=n,this.far=r,this.camera=null,this.layers=new _s,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):$t("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return dm.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(dm),this}intersectObject(t,e=!0,n=[]){return nf(t,this,n,e),n.sort(pm),n}intersectObjects(t,e=!0,n=[]){for(let r=0,s=t.length;r<s;r++)nf(t[r],this,n,e);return n.sort(pm),n}};function pm(i,t){return i.distance-t.distance}function nf(i,t,e,n){let r=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let o=0,a=s.length;o<a;o++)nf(s[o],t,e,!0)}}var Ml=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,qt("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}},Cs=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Kt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Kt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var rf=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,r){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,r){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=r,this}};var mm=new D,wc=new D,cs=new D,ls=new D,Hu=new D,zy=new D,Vy=new D,we=class{constructor(t=new D,e=new D){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){mm.subVectors(t,this.start),wc.subVectors(this.end,this.start);let n=wc.dot(wc);if(n===0)return 0;let s=wc.dot(mm)/n;return e&&(s=Kt(s,0,1)),s}closestPointToPoint(t,e,n){let r=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(r).add(this.start)}distanceSqToLine3(t,e=zy,n=Vy){let r=10000000000000001e-32,s,o,a=this.start,c=t.start,l=this.end,u=t.end;cs.subVectors(l,a),ls.subVectors(u,c),Hu.subVectors(a,c);let f=cs.dot(cs),p=ls.dot(ls),g=ls.dot(Hu);if(f<=r&&p<=r)return e.copy(a),n.copy(c),e.distanceToSquared(n);if(f<=r)s=0,o=g/p,o=Kt(o,0,1);else{let _=cs.dot(Hu);if(p<=r)o=0,s=Kt(-_/f,0,1);else{let M=cs.dot(ls),x=f*p-M*M;x!==0?s=Kt((M*g-_*p)/x,0,1):s=0,o=(M*s+g)/p,o<0?(o=0,s=Kt(-_/f,0,1)):o>1&&(o=1,s=Kt((M-_)/f,0,1))}}return e.copy(a).addScaledVector(cs,s),n.copy(c).addScaledVector(ls,o),e.distanceToSquared(n)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};var ta=class extends $n{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Lf(i,t,e,n){let r=ky(n);switch(e){case yf:return i*t;case Bs:return i*t/r.components*r.byteLength;case Pr:return i*t/r.components*r.byteLength;case mi:return i*t*2/r.components*r.byteLength;case ir:return i*t*2/r.components*r.byteLength;case vf:return i*t*3/r.components*r.byteLength;case Ye:return i*t*4/r.components*r.byteLength;case rr:return i*t*4/r.components*r.byteLength;case ia:case ra:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case sa:case oa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ll:case Ul:return Math.max(i,16)*Math.max(t,8)/4;case Dl:case Nl:return Math.max(i,8)*Math.max(t,8)/2;case Bl:case Fl:case zl:case Vl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ol:case aa:case kl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Gl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Hl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Wl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Xl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ql:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Yl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Zl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Jl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case $l:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Kl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case jl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ql:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case th:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case eh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case nh:case ih:case rh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case sh:case oh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ca:case ah:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ky(i){switch(i){case rn:case Us:return{byteLength:1,components:1};case nr:case na:case jn:return{byteLength:2,components:1};case Cl:case Pl:return{byteLength:2,components:4};case Ze:case Ni:case ke:return{byteLength:4,components:1};case _f:case xf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Ig(){let i=null,t=!1,e=null,n=null;function r(s,o){n=i.requestAnimationFrame(r),e(s,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function Yy(i){let t=new WeakMap;function e(a,c){let l=a.array,u=a.usage,f=l.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,l,u),a.onUploadCallback();let g;if(l instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)g=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?g=i.HALF_FLOAT:g=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)g=i.SHORT;else if(l instanceof Uint32Array)g=i.UNSIGNED_INT;else if(l instanceof Int32Array)g=i.INT;else if(l instanceof Int8Array)g=i.BYTE;else if(l instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:g,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){let u=c.array,f=c.updateRanges;if(i.bindBuffer(l,a),f.length===0)i.bufferSubData(l,0,u);else{f.sort((g,_)=>g.start-_.start);let p=0;for(let g=1;g<f.length;g++){let _=f[p],M=f[g];M.start<=_.start+_.count+1?_.count=Math.max(_.count,M.start+M.count-_.start):(++p,f[p]=M)}f.length=p+1;for(let g=0,_=f.length;g<_;g++){let M=f[g];i.bufferSubData(l,M.start*u.BYTES_PER_ELEMENT,u,M.start,M.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var Zy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jy=`#ifdef USE_ALPHAHASH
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
#endif`,$y=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ky=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Qy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tv=`#ifdef USE_AOMAP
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
#endif`,ev=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,nv=`#ifdef USE_BATCHING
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
#endif`,iv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,rv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ov=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,av=`#ifdef USE_IRIDESCENCE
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
#endif`,cv=`#ifdef USE_BUMPMAP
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
#endif`,lv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,hv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,uv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,pv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,mv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,gv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,_v=`#define PI 3.141592653589793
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
} // validated`,xv=`vec3 transformedNormal = objectNormal;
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
#endif`,yv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Sv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Mv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,bv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Tv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wv=`#ifdef USE_ENVMAP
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
#endif`,Av=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ev=`#ifdef USE_ENVMAP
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
#endif`,Rv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Iv=`#ifdef USE_ENVMAP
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
#endif`,Cv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Pv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Dv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Lv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Nv=`#ifdef USE_GRADIENTMAP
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
}`,Uv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Bv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Fv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ov=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,zv=`#ifdef USE_ENVMAP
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
#endif`,Vv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,kv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Gv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Hv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Wv=`PhysicalMaterial material;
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
#endif`,Xv=`uniform sampler2D dfgLUT;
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
}`,qv=`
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
#endif`,Yv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Zv=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Jv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,$v=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Kv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,tS=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,eS=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,nS=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,iS=`#if defined( USE_POINTS_UV )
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
#endif`,rS=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,sS=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,oS=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,aS=`#if defined( USE_MORPHCOLORS )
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
#endif`,cS=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lS=`#ifdef USE_MORPHTARGETS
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
#endif`,hS=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,uS=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,fS=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,dS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,gS=`#ifdef USE_NORMALMAP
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
#endif`,_S=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,xS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,yS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,SS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,MS=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,bS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,TS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,wS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,AS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ES=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,RS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,IS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,CS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,PS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,DS=`float getShadowMask() {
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
}`,LS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,NS=`#ifdef USE_SKINNING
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
#endif`,US=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,BS=`#ifdef USE_SKINNING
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
#endif`,FS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,OS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,zS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,VS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,kS=`#ifdef USE_TRANSMISSION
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
#endif`,GS=`#ifdef USE_TRANSMISSION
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
#endif`,HS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,WS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,XS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,YS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ZS=`uniform sampler2D t2D;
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
}`,JS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$S=`uniform float backgroundBlurriness;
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
}`,KS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,QS=`#include <common>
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
}`,tM=`#if DEPTH_PACKING == 3200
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
}`,eM=`#define DISTANCE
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
}`,nM=`#define DISTANCE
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
}`,iM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,rM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sM=`uniform float scale;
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
}`,oM=`uniform vec3 diffuse;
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
}`,aM=`#include <common>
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
}`,cM=`uniform vec3 diffuse;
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
}`,lM=`#define LAMBERT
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
}`,hM=`#define LAMBERT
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
}`,uM=`#define MATCAP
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
}`,fM=`#define MATCAP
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
}`,dM=`#define NORMAL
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
}`,pM=`#define NORMAL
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
}`,mM=`#define PHONG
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
}`,gM=`#define PHONG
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
}`,_M=`#define STANDARD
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
}`,xM=`#define STANDARD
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
}`,yM=`#define TOON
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
}`,vM=`#define TOON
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
}`,SM=`uniform float size;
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
}`,MM=`uniform vec3 diffuse;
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
}`,bM=`#include <common>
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
}`,TM=`uniform vec3 color;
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
}`,wM=`uniform float rotation;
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
}`,AM=`uniform vec3 diffuse;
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
}`,oe={alphahash_fragment:Zy,alphahash_pars_fragment:Jy,alphamap_fragment:$y,alphamap_pars_fragment:Ky,alphatest_fragment:jy,alphatest_pars_fragment:Qy,aomap_fragment:tv,aomap_pars_fragment:ev,batching_pars_vertex:nv,batching_vertex:iv,begin_vertex:rv,beginnormal_vertex:sv,bsdfs:ov,iridescence_fragment:av,bumpmap_pars_fragment:cv,clipping_planes_fragment:lv,clipping_planes_pars_fragment:hv,clipping_planes_pars_vertex:uv,clipping_planes_vertex:fv,color_fragment:dv,color_pars_fragment:pv,color_pars_vertex:mv,color_vertex:gv,common:_v,defaultnormal_vertex:xv,displacementmap_pars_vertex:yv,displacementmap_vertex:vv,emissivemap_fragment:Sv,emissivemap_pars_fragment:Mv,colorspace_fragment:bv,colorspace_pars_fragment:Tv,envmap_fragment:wv,envmap_common_pars_fragment:Av,envmap_pars_fragment:Ev,envmap_pars_vertex:Rv,envmap_physical_pars_fragment:zv,envmap_vertex:Iv,fog_vertex:Cv,fog_pars_vertex:Pv,fog_fragment:Dv,fog_pars_fragment:Lv,gradientmap_pars_fragment:Nv,lightmap_pars_fragment:Uv,lights_lambert_fragment:Bv,lights_lambert_pars_fragment:Fv,lights_pars_begin:Ov,lights_toon_fragment:Vv,lights_toon_pars_fragment:kv,lights_phong_fragment:Gv,lights_phong_pars_fragment:Hv,lights_physical_fragment:Wv,lights_physical_pars_fragment:Xv,lights_fragment_begin:qv,lights_fragment_maps:Yv,lights_fragment_end:Zv,lightprobes_pars_fragment:Jv,logdepthbuf_fragment:$v,logdepthbuf_pars_fragment:Kv,logdepthbuf_pars_vertex:jv,logdepthbuf_vertex:Qv,map_fragment:tS,map_pars_fragment:eS,map_particle_fragment:nS,map_particle_pars_fragment:iS,metalnessmap_fragment:rS,metalnessmap_pars_fragment:sS,morphinstance_vertex:oS,morphcolor_vertex:aS,morphnormal_vertex:cS,morphtarget_pars_vertex:lS,morphtarget_vertex:hS,normal_fragment_begin:uS,normal_fragment_maps:fS,normal_pars_fragment:dS,normal_pars_vertex:pS,normal_vertex:mS,normalmap_pars_fragment:gS,clearcoat_normal_fragment_begin:_S,clearcoat_normal_fragment_maps:xS,clearcoat_pars_fragment:yS,iridescence_pars_fragment:vS,opaque_fragment:SS,packing:MS,premultiplied_alpha_fragment:bS,project_vertex:TS,dithering_fragment:wS,dithering_pars_fragment:AS,roughnessmap_fragment:ES,roughnessmap_pars_fragment:RS,shadowmap_pars_fragment:IS,shadowmap_pars_vertex:CS,shadowmap_vertex:PS,shadowmask_pars_fragment:DS,skinbase_vertex:LS,skinning_pars_vertex:NS,skinning_vertex:US,skinnormal_vertex:BS,specularmap_fragment:FS,specularmap_pars_fragment:OS,tonemapping_fragment:zS,tonemapping_pars_fragment:VS,transmission_fragment:kS,transmission_pars_fragment:GS,uv_pars_fragment:HS,uv_pars_vertex:WS,uv_vertex:XS,worldpos_vertex:qS,background_vert:YS,background_frag:ZS,backgroundCube_vert:JS,backgroundCube_frag:$S,cube_vert:KS,cube_frag:jS,depth_vert:QS,depth_frag:tM,distance_vert:eM,distance_frag:nM,equirect_vert:iM,equirect_frag:rM,linedashed_vert:sM,linedashed_frag:oM,meshbasic_vert:aM,meshbasic_frag:cM,meshlambert_vert:lM,meshlambert_frag:hM,meshmatcap_vert:uM,meshmatcap_frag:fM,meshnormal_vert:dM,meshnormal_frag:pM,meshphong_vert:mM,meshphong_frag:gM,meshphysical_vert:_M,meshphysical_frag:xM,meshtoon_vert:yM,meshtoon_frag:vM,points_vert:SM,points_frag:MM,shadow_vert:bM,shadow_frag:TM,sprite_vert:wM,sprite_frag:AM},Rt={common:{diffuse:{value:new Qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new Q(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new Qt(16777215)},opacity:{value:1},center:{value:new Q(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},_i={basic:{uniforms:un([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:oe.meshbasic_vert,fragmentShader:oe.meshbasic_frag},lambert:{uniforms:un([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Qt(0)},envMapIntensity:{value:1}}]),vertexShader:oe.meshlambert_vert,fragmentShader:oe.meshlambert_frag},phong:{uniforms:un([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Qt(0)},specular:{value:new Qt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:oe.meshphong_vert,fragmentShader:oe.meshphong_frag},standard:{uniforms:un([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new Qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag},toon:{uniforms:un([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new Qt(0)}}]),vertexShader:oe.meshtoon_vert,fragmentShader:oe.meshtoon_frag},matcap:{uniforms:un([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:oe.meshmatcap_vert,fragmentShader:oe.meshmatcap_frag},points:{uniforms:un([Rt.points,Rt.fog]),vertexShader:oe.points_vert,fragmentShader:oe.points_frag},dashed:{uniforms:un([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:oe.linedashed_vert,fragmentShader:oe.linedashed_frag},depth:{uniforms:un([Rt.common,Rt.displacementmap]),vertexShader:oe.depth_vert,fragmentShader:oe.depth_frag},normal:{uniforms:un([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:oe.meshnormal_vert,fragmentShader:oe.meshnormal_frag},sprite:{uniforms:un([Rt.sprite,Rt.fog]),vertexShader:oe.sprite_vert,fragmentShader:oe.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:oe.background_vert,fragmentShader:oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:oe.backgroundCube_vert,fragmentShader:oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:oe.cube_vert,fragmentShader:oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:oe.equirect_vert,fragmentShader:oe.equirect_frag},distance:{uniforms:un([Rt.common,Rt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:oe.distance_vert,fragmentShader:oe.distance_frag},shadow:{uniforms:un([Rt.lights,Rt.fog,{color:{value:new Qt(0)},opacity:{value:1}}]),vertexShader:oe.shadow_vert,fragmentShader:oe.shadow_frag}};_i.physical={uniforms:un([_i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new Q(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Zt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new Qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new Q},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new Qt(0)},specularColor:{value:new Qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new Q},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag};var ch={r:0,b:0,g:0},EM=new Ct,Cg=new Zt;Cg.set(-1,0,0,0,1,0,0,0,1);function RM(i,t,e,n,r,s){let o=new Qt(0),a=r===!0?0:1,c,l,u=null,f=0,p=null;function g(S){let m=S.isScene===!0?S.background:null;if(m&&m.isTexture){let h=S.backgroundBlurriness>0;m=t.get(m,h)}return m}function _(S){let m=!1,h=g(S);h===null?x(o,a):h&&h.isColor&&(x(h,1),m=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?e.buffers.color.setClear(0,0,0,1,s):v==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(i.autoClear||m)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(S,m){let h=g(m);h&&h.isCubeTexture?(l===void 0&&(l=new _e(new Di(1,1,1),new di({name:"BackgroundCubeMaterial",uniforms:Lr(_i.backgroundCube.uniforms),vertexShader:_i.backgroundCube.vertexShader,fragmentShader:_i.backgroundCube.fragmentShader,side:Ve,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(v,d,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=h,l.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(EM.makeRotationFromEuler(m.backgroundRotation)).transpose(),h.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Cg),l.material.toneMapped=ce.getTransfer(h.colorSpace)!==Te,(u!==h||f!==h.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,u=h,f=h.version,p=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null)):h&&h.isTexture&&(c===void 0&&(c=new _e(new Rs(2,2),new di({name:"BackgroundMaterial",uniforms:Lr(_i.background.uniforms),vertexShader:_i.background.vertexShader,fragmentShader:_i.background.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=h,c.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,c.material.toneMapped=ce.getTransfer(h.colorSpace)!==Te,h.matrixAutoUpdate===!0&&h.updateMatrix(),c.material.uniforms.uvTransform.value.copy(h.matrix),(u!==h||f!==h.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=h,f=h.version,p=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function x(S,m){S.getRGB(ch,Cf(i)),e.buffers.color.setClear(ch.r,ch.g,ch.b,m,s)}function y(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(S,m=1){o.set(S),a=m,x(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(S){a=S,x(o,a)},render:_,addToRenderList:M,dispose:y}}function IM(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=p(null),s=r,o=!1;function a(E,R,I,L,U){let O=!1,B=f(E,L,I,R);s!==B&&(s=B,l(s.object)),O=g(E,L,I,U),O&&_(E,L,I,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,h(E,R,I,L),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function c(){return i.createVertexArray()}function l(E){return i.bindVertexArray(E)}function u(E){return i.deleteVertexArray(E)}function f(E,R,I,L){let U=L.wireframe===!0,O=n[R.id];O===void 0&&(O={},n[R.id]=O);let B=E.isInstancedMesh===!0?E.id:0,H=O[B];H===void 0&&(H={},O[B]=H);let k=H[I.id];k===void 0&&(k={},H[I.id]=k);let Z=k[U];return Z===void 0&&(Z=p(c()),k[U]=Z),Z}function p(E){let R=[],I=[],L=[];for(let U=0;U<e;U++)R[U]=0,I[U]=0,L[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:I,attributeDivisors:L,object:E,attributes:{},index:null}}function g(E,R,I,L){let U=s.attributes,O=R.attributes,B=0,H=I.getAttributes();for(let k in H)if(H[k].location>=0){let q=U[k],ot=O[k];if(ot===void 0&&(k==="instanceMatrix"&&E.instanceMatrix&&(ot=E.instanceMatrix),k==="instanceColor"&&E.instanceColor&&(ot=E.instanceColor)),q===void 0||q.attribute!==ot||ot&&q.data!==ot.data)return!0;B++}return s.attributesNum!==B||s.index!==L}function _(E,R,I,L){let U={},O=R.attributes,B=0,H=I.getAttributes();for(let k in H)if(H[k].location>=0){let q=O[k];q===void 0&&(k==="instanceMatrix"&&E.instanceMatrix&&(q=E.instanceMatrix),k==="instanceColor"&&E.instanceColor&&(q=E.instanceColor));let ot={};ot.attribute=q,q&&q.data&&(ot.data=q.data),U[k]=ot,B++}s.attributes=U,s.attributesNum=B,s.index=L}function M(){let E=s.newAttributes;for(let R=0,I=E.length;R<I;R++)E[R]=0}function x(E){y(E,0)}function y(E,R){let I=s.newAttributes,L=s.enabledAttributes,U=s.attributeDivisors;I[E]=1,L[E]===0&&(i.enableVertexAttribArray(E),L[E]=1),U[E]!==R&&(i.vertexAttribDivisor(E,R),U[E]=R)}function S(){let E=s.newAttributes,R=s.enabledAttributes;for(let I=0,L=R.length;I<L;I++)R[I]!==E[I]&&(i.disableVertexAttribArray(I),R[I]=0)}function m(E,R,I,L,U,O,B){B===!0?i.vertexAttribIPointer(E,R,I,U,O):i.vertexAttribPointer(E,R,I,L,U,O)}function h(E,R,I,L){M();let U=L.attributes,O=I.getAttributes(),B=R.defaultAttributeValues;for(let H in O){let k=O[H];if(k.location>=0){let Z=U[H];if(Z===void 0&&(H==="instanceMatrix"&&E.instanceMatrix&&(Z=E.instanceMatrix),H==="instanceColor"&&E.instanceColor&&(Z=E.instanceColor)),Z!==void 0){let q=Z.normalized,ot=Z.itemSize,ut=t.get(Z);if(ut===void 0)continue;let G=ut.buffer,et=ut.type,dt=ut.bytesPerElement,mt=et===i.INT||et===i.UNSIGNED_INT||Z.gpuType===Ni;if(Z.isInterleavedBufferAttribute){let at=Z.data,ht=at.isInterleavedBuffer===!0?at.stride:at.itemSize,Ft=Z.offset;if(at.isInstancedInterleavedBuffer||at.isInstancedBufferAttribute){for(let yt=0;yt<k.locationSize;yt++)y(k.location+yt,at.meshPerAttribute);E.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let yt=0;yt<k.locationSize;yt++)x(k.location+yt);i.bindBuffer(i.ARRAY_BUFFER,G);for(let yt=0;yt<k.locationSize;yt++)m(k.location+yt,ot/k.locationSize,et,q,ht*dt,(Ft+ot/k.locationSize*yt)*dt,mt)}else{if(Z.isInstancedBufferAttribute){for(let at=0;at<k.locationSize;at++)y(k.location+at,Z.meshPerAttribute);E.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let at=0;at<k.locationSize;at++)x(k.location+at);i.bindBuffer(i.ARRAY_BUFFER,G);for(let at=0;at<k.locationSize;at++)m(k.location+at,ot/k.locationSize,et,q,ot*dt,ot/k.locationSize*at*dt,mt)}}else if(B!==void 0){let q=B[H];if(q!==void 0)switch(q.length){case 2:i.vertexAttrib2fv(k.location,q);break;case 3:i.vertexAttrib3fv(k.location,q);break;case 4:i.vertexAttrib4fv(k.location,q);break;default:i.vertexAttrib1fv(k.location,q)}}}}S()}function v(){A();for(let E in n){let R=n[E];for(let I in R){let L=R[I];for(let U in L){let O=L[U];for(let B in O)u(O[B].object),delete O[B];delete L[U]}}delete n[E]}}function d(E){if(n[E.id]===void 0)return;let R=n[E.id];for(let I in R){let L=R[I];for(let U in L){let O=L[U];for(let B in O)u(O[B].object),delete O[B];delete L[U]}}delete n[E.id]}function T(E){for(let R in n){let I=n[R];for(let L in I){let U=I[L];if(U[E.id]===void 0)continue;let O=U[E.id];for(let B in O)u(O[B].object),delete O[B];delete U[E.id]}}}function b(E){for(let R in n){let I=n[R],L=E.isInstancedMesh===!0?E.id:0,U=I[L];if(U!==void 0){for(let O in U){let B=U[O];for(let H in B)u(B[H].object),delete B[H];delete U[O]}delete I[L],Object.keys(I).length===0&&delete n[R]}}}function A(){w(),o=!0,s!==r&&(s=r,l(s.object))}function w(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:A,resetDefaultState:w,dispose:v,releaseStatesOfGeometry:d,releaseStatesOfObject:b,releaseStatesOfProgram:T,initAttributes:M,enableAttribute:x,disableUnusedAttributes:S}}function CM(i,t,e){let n;function r(c){n=c}function s(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function o(c,l,u){u!==0&&(i.drawArraysInstanced(n,c,l,u),e.update(l,n,u))}function a(c,l,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let p=0;for(let g=0;g<u;g++)p+=l[g];e.update(p,n,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function PM(i,t,e,n){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(T){return!(T!==Ye&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let b=T===jn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==rn&&T!==ke&&!b&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",u=c(l);u!==l&&(qt("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&qt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),y=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),m=i.getParameter(i.MAX_VARYING_VECTORS),h=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),v=i.getParameter(i.MAX_SAMPLES),d=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:p,reversedDepthBuffer:f,maxTextures:g,maxVertexTextures:_,maxTextureSize:M,maxCubemapSize:x,maxAttributes:y,maxVertexUniforms:S,maxVaryings:m,maxFragmentUniforms:h,maxSamples:v,samples:d}}function DM(i){let t=this,e=null,n=0,r=!1,s=!1,o=new ze,a=new Zt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){let g=f.length!==0||p||n!==0||r;return r=p,n=f.length,g},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,p){e=u(f,p,0)},this.setState=function(f,p,g){let _=f.clippingPlanes,M=f.clipIntersection,x=f.clipShadows,y=i.get(f);if(!r||_===null||_.length===0||s&&!x)s?u(null):l();else{let S=s?0:n,m=S*4,h=y.clippingState||null;c.value=h,h=u(_,p,m,g);for(let v=0;v!==m;++v)h[v]=e[v];y.clippingState=h,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,p,g,_){let M=f!==null?f.length:0,x=null;if(M!==0){if(x=c.value,_!==!0||x===null){let y=g+M*4,S=p.matrixWorldInverse;a.getNormalMatrix(S),(x===null||x.length<y)&&(x=new Float32Array(y));for(let m=0,h=g;m!==M;++m,h+=4)o.copy(f[m]).applyMatrix4(S,a),o.normal.toArray(x,h),x[h+3]=o.constant}c.value=x,c.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,x}}var da=class extends Pn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new Uo(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Di(5,5,5),s=new di({name:"CubemapFromEquirect",uniforms:Lr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ve,blending:Er});s.uniforms.tEquirect.value=e;let o=new _e(r,s),a=e.minFilter;return e.minFilter===Li&&(e.minFilter=mn),new Is(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,r=!0){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,r);t.setRenderTarget(s)}},cg=256,LM=3,NM=20,Pg=256,Dg=16,UM=3,BM=new D,FM=new Qt,pa=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Is(1,10,null),this._boxMesh=new _e(new Di(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,r=100,s={}){let{size:o=256,position:a=BM}=s,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let f=c.autoClear,p=c.autoClearColor,g=c.autoClearDepth,_=c.autoClearStencil,M=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,M===null&&(t.background=c.getClearColor(FM));let x=new Is(n,r,u);return x.position.copy(a),x.update(c,t),c.autoClear=f,c.autoClearColor=p,c.autoClearDepth=g,c.autoClearStencil=_,t.background=M,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ug(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(cg,Ef(t))}_fromTexture(t,e){t.mapping===Ir||t.mapping===Ns?this._setSize(t.image.length===0?cg:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=lg(t,!1,!1),n=Math.log2(t)-LM;for(let r=0;r<=n;r++)e.texture.mipmaps.push({width:t>>r,height:t>>r});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=lg(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let r=this._boxMesh,s=this._cubeCamera;r.material=n,s.renderTarget=t,s.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),s.update(this._renderer,r),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Ir||t.mapping===Ns?(this._cubemapMaterial===null&&(this._cubemapMaterial=ug()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=hg()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=OM(),this._integrationMaterial=zM());let e=this._cubeSize,n=t.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/Dg);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-UM)s.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let c=a>0?Math.log2(e)+.5*Math.log2(6/(Pg*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=c,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=VM());let n=this._blurMaterial,r=n.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(t,0,n),r.envMap.value=t.texture,this._renderCube(s,0,n)}};function lg(i,t,e){return new da(i,{minFilter:Li,generateMipmaps:t,type:jn,colorSpace:Ao,depthBuffer:e})}function ma(i,t,e){return new di({name:i,uniforms:t,vertexShader:oe.cube_vert,fragmentShader:e,side:Ve,blending:Er,depthTest:!1,depthWrite:!1})}function OM(){return ma("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Pg}u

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
	`)}function zM(){return ma("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Dg}},`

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
	`)}function VM(){return ma("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${NM}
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
	`)}function hg(){return ma("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ug(){return ma("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function kM(i){let t=new WeakMap,e=new WeakMap,n=null;function r(p,g=!1){return p==null?null:g?o(p):s(p)}function s(p){if(p&&p.isTexture){let g=p.mapping;if(g===El||g===Rl)if(t.has(p)){let _=t.get(p).texture;return a(_,p.mapping)}else{let _=p.image;if(_&&_.height>0){let M=new da(_.height);return M.fromEquirectangularTexture(i,p),t.set(p,M),p.addEventListener("dispose",l),a(M.texture,p.mapping)}else return null}}return p}function o(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let g=p.mapping,_=g===El||g===Rl,M=g===Ir||g===Ns;if(_||M){let x=e.get(p),y=x!==void 0?x.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==y)return n===null&&(n=new pa(i)),x=_?n.fromEquirectangular(p,x):n.fromCubemap(p,x),x.texture.pmremVersion=p.pmremVersion,e.set(p,x),x.texture;if(x!==void 0)return x.texture;{let S=p.image;return _&&S&&S.height>0||M&&S&&c(S)?(n===null&&(n=new pa(i)),x=_?n.fromEquirectangular(p):n.fromCubemap(p),x.texture.pmremVersion=p.pmremVersion,e.set(p,x),p.addEventListener("dispose",u),x.texture):null}}}return p}function a(p,g){return g===El?p.mapping=Ir:g===Rl&&(p.mapping=Ns),p}function c(p){let g=0,_=6;for(let M=0;M<_;M++)p[M]!==void 0&&g++;return g===_}function l(p){let g=p.target;g.removeEventListener("dispose",l);let _=t.get(g);_!==void 0&&(t.delete(g),_.dispose())}function u(p){let g=p.target;g.removeEventListener("dispose",u);let _=e.get(g);_!==void 0&&(e.delete(g),_.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:f}}function GM(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let r=i.getExtension(n);return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let r=e(n);return r===null&&vr("WebGLRenderer: "+n+" extension not supported."),r}}}function HM(i,t,e,n){let r={},s=new WeakMap,o=new FinalizationRegistry(_=>delete r[_]);function a(_){c(_.target)}function c(_){_.index!==null&&t.remove(_.index);for(let x in _.attributes)t.remove(_.attributes[x]);_.removeEventListener("dispose",a),delete r[_.id],o.unregister(_);let M=s.get(_);M&&(t.remove(M),s.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function l(_,M){return r[M.id]!==void 0||(M.addEventListener("dispose",a),r[M.id]=new WeakRef(M),o.register(M,M.id,M),e.memory.geometries++),M}function u(_){let M=_.attributes;for(let x in M)t.update(M[x],i.ARRAY_BUFFER)}function f(_){let M=_.index,x=_.attributes.position,y=0;if(x===void 0)return;let S=M!==null?M.array.length:x.array.length/3-1,m=x.count>=65535?Po:Co,h=new m(Math.ceil(S/3)*6,1),v=h.array;if(M!==null){let T=M.array;y=M.version;for(let b=0,A=0;b<S;b+=3){let w=T[b+0],E=T[b+1],R=T[b+2];v[A++]=w,v[A++]=E,v[A++]=E,v[A++]=R,v[A++]=R,v[A++]=w}}else{y=x.version;for(let T=0,b=0;T<S;T+=3){let A=T+0,w=T+1,E=T+2;v[b++]=A,v[b++]=w,v[b++]=w,v[b++]=E,v[b++]=E,v[b++]=A}}h.version=y;let d=s.get(_);d&&t.remove(d),s.set(_,h)}function p(_){let M=s.get(_);if(M){let x=_.index;x!==null&&M.version<x.version&&f(_)}else f(_);return s.get(_)}function g(){for(let _ in r){let M=r[_].deref();M!==void 0&&c(M)}}return{get:l,update:u,getWireframeAttribute:p,dispose:g}}function WM(i,t,e){let n;function r(f){n=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function c(f,p){i.drawElements(n,p,s,f*o),e.update(p,n,1)}function l(f,p,g){g!==0&&(i.drawElementsInstanced(n,p,s,f*o,g),e.update(p,n,g))}function u(f,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,s,f,0,g);let M=0;for(let x=0;x<g;x++)M+=p[x];e.update(M,n,1)}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function XM(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(s/3);break;case i.LINES:e.lines+=a*(s/2);break;case i.LINE_STRIP:e.lines+=a*(s-1);break;case i.LINE_LOOP:e.lines+=a*s;break;case i.POINTS:e.points+=a*s;break;default:$t("WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function qM(i,t,e){let n=new WeakMap,r=new de;function s(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,p=n.get(a);if(p===void 0||p.count!==f){let A=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",A)};p!==void 0&&p.texture.dispose();let g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,M=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],y=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],m=0;g===!0&&(m=1),_===!0&&(m=2),M===!0&&(m=3);let h=a.attributes.position.count*m,v=1;h>t.maxTextureSize&&(v=Math.ceil(h/t.maxTextureSize),h=t.maxTextureSize);let d=new Float32Array(h*v*4*f),T=new Io(d,h,v,f);T.type=ke,T.needsUpdate=!0;let b=m*4;for(let w=0;w<f;w++){let E=x[w],R=y[w],I=S[w],L=h*v*4*w;for(let U=0;U<E.count;U++){let O=U*b;g===!0&&(r.fromBufferAttribute(E,U),d[L+O+0]=r.x,d[L+O+1]=r.y,d[L+O+2]=r.z,d[L+O+3]=0),_===!0&&(r.fromBufferAttribute(R,U),d[L+O+4]=r.x,d[L+O+5]=r.y,d[L+O+6]=r.z,d[L+O+7]=0),M===!0&&(r.fromBufferAttribute(I,U),d[L+O+8]=r.x,d[L+O+9]=r.y,d[L+O+10]=r.z,d[L+O+11]=I.itemSize===4?r.w:1)}}p={count:f,texture:T,size:new Q(h,v)},n.set(a,p),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let g=0;for(let M=0;M<l.length;M++)g+=l[M];let _=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:s}}function YM(i,t,e,n,r){let s=new WeakMap;function o(l){let u=r.render.frame,f=l.geometry,p=t.get(l,f);if(s.get(p)!==u&&(t.update(p),s.set(p,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),s.get(l)!==u&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,u))),l.isSkinnedMesh){let g=l.skeleton;s.get(g)!==u&&(g.update(),s.set(g,u))}return p}function a(){s=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:a}}var ZM={[ff]:"LINEAR_TONE_MAPPING",[df]:"REINHARD_TONE_MAPPING",[pf]:"CINEON_TONE_MAPPING",[Tl]:"ACES_FILMIC_TONE_MAPPING",[wl]:"AGX_TONE_MAPPING",[Al]:"NEUTRAL_TONE_MAPPING",[mf]:"CUSTOM_TONE_MAPPING"};function JM(i,t,e,n,r,s){let o=new Pn(t,e,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,u=new pe;u.setAttribute("position",new ie([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ie([0,2,0,0,2,0],2));let f=new il({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new _e(u,f),g=new Qo(-1,1,1,-1,0,1),_=null,M=null,x=!1,y,S=null,m=[],h=!1;this.setSize=function(v,d){o.setSize(v,d),a!==null&&a.setSize(v,d),c!==null&&c.setSize(v,d);for(let T=0;T<m.length;T++){let b=m[T];b.setSize&&b.setSize(v,d)}},this.setEffects=function(v){m=v,h=m.length>0&&m[0].isRenderPass===!0;let d=o.width,T=o.height;m.length>0&&a===null&&(a=new Pn(d,T,{type:jn,depthBuffer:!1,stencilBuffer:!1}),c=new Pn(d,T,{type:jn,depthBuffer:!1,stencilBuffer:!1}));let b=r===!0&&m.some(A=>A.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&l===null&&(l=new Pi(d,T),s===!0&&(l.format=Ui,l.type=Cr)),o.dispose(),o.depthTexture=b?l:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let A=0;A<m.length;A++){let w=m[A];w.setSize&&w.setSize(d,T),b&&w.needsDepthTexture===!0&&w.setDepthTexture&&w.setDepthTexture(l)}},this.begin=function(v,d){if(x||v.toneMapping===pi&&m.length===0)return!1;if(S=d,d!==null){let T=d.width,b=d.height;(o.width!==T||o.height!==b)&&this.setSize(T,b)}return h===!1&&v.setRenderTarget(o),y=v.toneMapping,v.toneMapping=pi,!0},this.hasRenderPass=function(){return h},this.end=function(v,d){v.toneMapping=y,x=!0;let T=o,b=a;for(let A=0;A<m.length;A++){let w=m[A];w.enabled!==!1&&(w.render(v,b,T,d),w.needsSwap!==!1&&(T=b,b=b===a?c:a))}if(_!==v.outputColorSpace||M!==v.toneMapping){_=v.outputColorSpace,M=v.toneMapping,f.defines={},ce.getTransfer(_)===Te&&(f.defines.SRGB_TRANSFER="");let A=ZM[M];A&&(f.defines[A]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=T.texture,v.setRenderTarget(S),v.render(p,g),S=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}var Lg=new gn,Ng=new Pi(1,1),Ug=new Bo(1),Bg=new Io,Fg=new zc,Og=new Uo,fg=[],dg=[],pg=new Float32Array(16),mg=new Float32Array(9),gg=new Float32Array(4);function Os(i,t,e){let n=i[0];if(n<=0||n>0)return i;let r=t*e,s=fg[r];if(s===void 0&&(s=new Float32Array(r),fg[r]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(s,a)}return s}function Je(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function $e(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function hh(i,t){let e=dg[t];e===void 0&&(e=new Int32Array(t),dg[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function $M(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function KM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2fv(this.addr,t),$e(e,t)}}function jM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Je(e,t))return;i.uniform3fv(this.addr,t),$e(e,t)}}function QM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4fv(this.addr,t),$e(e,t)}}function tb(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),$e(e,t)}else{if(Je(e,n))return;gg.set(n),i.uniformMatrix2fv(this.addr,!1,gg),$e(e,n)}}function eb(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),$e(e,t)}else{if(Je(e,n))return;mg.set(n),i.uniformMatrix3fv(this.addr,!1,mg),$e(e,n)}}function nb(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),$e(e,t)}else{if(Je(e,n))return;pg.set(n),i.uniformMatrix4fv(this.addr,!1,pg),$e(e,n)}}function ib(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function rb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2iv(this.addr,t),$e(e,t)}}function sb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;i.uniform3iv(this.addr,t),$e(e,t)}}function ob(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4iv(this.addr,t),$e(e,t)}}function ab(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function cb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2uiv(this.addr,t),$e(e,t)}}function lb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;i.uniform3uiv(this.addr,t),$e(e,t)}}function hb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4uiv(this.addr,t),$e(e,t)}}function uh(i){return i.version===0&&(i.compareFunction=bf,i.needsUpdate=!0),i}function ub(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?s=uh(Ng):s=Lg,e.setTexture2D(t||s,r)}function fb(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||Fg,r)}function db(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=uh(Ug):s=Og,e.setTextureCube(t||s,r)}function pb(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||Bg,r)}function mb(i){switch(i){case 5126:return $M;case 35664:return KM;case 35665:return jM;case 35666:return QM;case 35674:return tb;case 35675:return eb;case 35676:return nb;case 5124:case 35670:return ib;case 35667:case 35671:return rb;case 35668:case 35672:return sb;case 35669:case 35673:return ob;case 5125:return ab;case 36294:return cb;case 36295:return lb;case 36296:return hb;case 35678:case 36198:case 36298:case 36306:case 35682:return ub;case 35679:case 36299:case 36307:return fb;case 35680:case 36300:case 36308:case 36293:return db;case 36289:case 36303:case 36311:case 36292:return pb}}function gb(i,t){i.uniform1fv(this.addr,t)}function _b(i,t){let e=Os(t,this.size,2);i.uniform2fv(this.addr,e)}function xb(i,t){let e=Os(t,this.size,3);i.uniform3fv(this.addr,e)}function yb(i,t){let e=Os(t,this.size,4);i.uniform4fv(this.addr,e)}function vb(i,t){let e=Os(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Sb(i,t){let e=Os(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Mb(i,t){let e=Os(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function bb(i,t){i.uniform1iv(this.addr,t)}function Tb(i,t){i.uniform2iv(this.addr,t)}function wb(i,t){i.uniform3iv(this.addr,t)}function Ab(i,t){i.uniform4iv(this.addr,t)}function Eb(i,t){i.uniform1uiv(this.addr,t)}function Rb(i,t){i.uniform2uiv(this.addr,t)}function Ib(i,t){i.uniform3uiv(this.addr,t)}function Cb(i,t){i.uniform4uiv(this.addr,t)}function Pb(i,t,e){let n=this.cache,r=t.length,s=hh(e,r);Je(n,s)||(i.uniform1iv(this.addr,s),$e(n,s));let o;this.type===i.SAMPLER_2D_SHADOW?o=uh(Ng):o=Lg;for(let a=0;a!==r;++a)e.setTexture2D(t[a]||o,s[a])}function Db(i,t,e){let n=this.cache,r=t.length,s=hh(e,r);Je(n,s)||(i.uniform1iv(this.addr,s),$e(n,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||Fg,s[o])}function Lb(i,t,e){let n=this.cache,r=t.length,s=hh(e,r);Je(n,s)||(i.uniform1iv(this.addr,s),$e(n,s));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=uh(Ug):o=Og;for(let a=0;a!==r;++a)e.setTextureCube(t[a]||o,s[a])}function Nb(i,t,e){let n=this.cache,r=t.length,s=hh(e,r);Je(n,s)||(i.uniform1iv(this.addr,s),$e(n,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||Bg,s[o])}function Ub(i){switch(i){case 5126:return gb;case 35664:return _b;case 35665:return xb;case 35666:return yb;case 35674:return vb;case 35675:return Sb;case 35676:return Mb;case 5124:case 35670:return bb;case 35667:case 35671:return Tb;case 35668:case 35672:return wb;case 35669:case 35673:return Ab;case 5125:return Eb;case 36294:return Rb;case 36295:return Ib;case 36296:return Cb;case 35678:case 36198:case 36298:case 36306:case 35682:return Pb;case 35679:case 36299:case 36307:return Db;case 35680:case 36300:case 36308:case 36293:return Lb;case 36289:case 36303:case 36311:case 36292:return Nb}}var Bf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=mb(e.type)}},Ff=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ub(e.type)}},Of=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(t,e[a.id],n)}}},Nf=/(\w+)(\])?(\[|\.)?/g;function _g(i,t){i.seq.push(t),i.map[t.id]=t}function Bb(i,t,e){let n=i.name,r=n.length;for(Nf.lastIndex=0;;){let s=Nf.exec(n),o=Nf.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){_g(e,l===void 0?new Bf(a,i,t):new Ff(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new Of(a),_g(e,f)),e=f}}}var Fs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);Bb(a,c,this)}let r=[],s=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(t,e,n,r){let s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){let r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,o=e.length;s!==o;++s){let a=e[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,r)}}static seqWithValue(t,e){let n=[];for(let r=0,s=t.length;r!==s;++r){let o=t[r];o.id in e&&n.push(o)}return n}};function xg(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Fb=37297,Ob=0;function zb(i,t){let e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var yg=new Zt;function Vb(i){ce._getMatrix(yg,ce.workingColorSpace,i);let t=`mat3( ${yg.elements.map(e=>e.toFixed(4))} )`;switch(ce.getTransfer(i)){case Eo:return[t,"LinearTransferOETF"];case Te:return[t,"sRGBTransferOETF"];default:return qt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function vg(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=(i.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+zb(i.getShaderSource(t),a)}else return s}function kb(i,t){let e=Vb(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Gb={[ff]:"Linear",[df]:"Reinhard",[pf]:"Cineon",[Tl]:"ACESFilmic",[wl]:"AgX",[Al]:"Neutral",[mf]:"Custom"};function Hb(i,t){let e=Gb[t];return e===void 0?(qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var lh=new D;function Wb(){ce.getLuminanceCoefficients(lh);let i=lh.x.toFixed(4),t=lh.y.toFixed(4),e=lh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Xb(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fa).join(`
`)}function qb(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Yb(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(t,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function fa(i){return i!==""}function Sg(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Mg(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Zb=/^[ \t]*#include +<([\w\d./]+)>/gm;function zf(i){return i.replace(Zb,Jb)}function Jb(i,t){let e=oe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return zf(e)}var $b=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bg(i){return i.replace($b,Kb)}function Kb(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Tg(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var jb={[Ps]:"SHADOWMAP_TYPE_PCF",[Ds]:"SHADOWMAP_TYPE_VSM"};function Qb(i){return jb[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var tT={[Ns]:"ENVMAP_MODE_REFRACTION"};function eT(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":tT[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var nT={[bl]:"ENVMAP_BLENDING_MULTIPLY",[Bm]:"ENVMAP_BLENDING_MIX",[Fm]:"ENVMAP_BLENDING_ADD"};function iT(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":nT[i.combine]||"ENVMAP_BLENDING_NONE"}function rT(i,t,e,n){let r=i.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Qb(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=eT(e),f=iT(e),p=Xb(e),g=qb(s),_=r.createProgram(),M,x,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(M=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(fa).join(`
`),M.length>0&&(M+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(fa).join(`
`),x.length>0&&(x+=`
`)):(M=[Tg(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fa).join(`
`),x=[Tg(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==pi?"#define TONE_MAPPING":"",e.toneMapping!==pi?oe.tonemapping_pars_fragment:"",e.toneMapping!==pi?Hb("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",oe.colorspace_pars_fragment,kb("linearToOutputTexel",e.outputColorSpace),Wb(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(fa).join(`
`)),o=zf(o),o=Sg(o,e),o=Mg(o,e),a=zf(a),a=Sg(a,e),a=Mg(a,e),o=bg(o),a=bg(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,M=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,x=["#define varying in",e.glslVersion===Tf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Tf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let S=y+M+o,m=y+x+a,h=xg(r,r.VERTEX_SHADER,S),v=xg(r,r.FRAGMENT_SHADER,m);r.attachShader(_,h),r.attachShader(_,v),e.index0AttributeName!==void 0?r.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function d(w){if(i.debug.checkShaderErrors){let E=r.getProgramInfoLog(_)||"",R=r.getShaderInfoLog(h)||"",I=r.getShaderInfoLog(v)||"",L=E.trim(),U=R.trim(),O=I.trim(),B=!0,H=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,_,h,v);else{let k=vg(r,h,"vertex"),Z=vg(r,v,"fragment");$t("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+L+`
`+k+`
`+Z)}else L!==""?qt("WebGLProgram: Program Info Log:",L):(U===""||O==="")&&(H=!1);H&&(w.diagnostics={runnable:B,programLog:L,vertexShader:{log:U,prefix:M},fragmentShader:{log:O,prefix:x}})}r.deleteShader(h),r.deleteShader(v),T=new Fs(r,_),b=Yb(r,_)}let T;this.getUniforms=function(){return T===void 0&&d(this),T};let b;this.getAttributes=function(){return b===void 0&&d(this),b};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=r.getProgramParameter(_,Fb)),A},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ob++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=h,this.fragmentShader=v,this}var sT=0,Vf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let r=this._getShaderCacheForMaterial(t);return r.has(e)===!1&&(r.add(e),e.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new kf(t),e.set(t,n)),n}},kf=class{constructor(t){this.id=sT++,this.code=t,this.usedTimes=0}};function oT(i){return i===mi||i===aa||i===ca}function aT(i,t,e,n,r,s){let o=new _s,a=new Vf,c=new Set,l=[],u=new Map,f=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(T){return c.add(T),T===0?"uv":`uv${T}`}function _(T,b,A,w,E,R){let I=w.fog,L=E.geometry,U=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?w.environment:null,O=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap,B=t.get(T.envMap||U,O),H=p[T.type],k=n.precision;T.precision!==null&&(k=n.getMaxPrecision(T.precision),k!==T.precision&&qt("WebGLProgram.getParameters:",T.precision,"not supported, using",k,"instead."));let Z=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,q=Z!==void 0?Z.length:0,ot=0;L.morphAttributes.position!==void 0&&(ot=1),L.morphAttributes.normal!==void 0&&(ot=2),L.morphAttributes.color!==void 0&&(ot=3);let ut,G,et,dt;if(H){let Et=_i[H];ut=Et.vertexShader,G=Et.fragmentShader}else{ut=T.vertexShader,G=T.fragmentShader;let Et=a.getVertexShaderStage(T),Ee=a.getFragmentShaderStage(T);a.update(T,Et,Ee),et=Et.id,dt=Ee.id}let mt=i.getRenderTarget(),at=i.state.buffers.depth.getReversed(),ht=E.isInstancedMesh===!0,Ft=E.isBatchedMesh===!0,yt=!!T.map,Ht=!!T.matcap,Dt=!!B,J=Dt&&B.isPMREMTexture===!0,st=!!T.aoMap,rt=!!T.lightMap,lt=!!T.bumpMap&&T.wireframe===!1,_t=!!T.normalMap,Pt=!!T.displacementMap,xt=!!T.emissiveMap,Ot=!!T.metalnessMap,zt=!!T.roughnessMap,kt=T.anisotropy>0,z=T.clearcoat>0,te=T.diffuseRoughness>0,Nt=T.dispersion>0,Yt=T.retroreflectivity>0,ct=T.iridescence>0,jt=T.sheen>0,Wt=T.transmission>0,Jt=kt&&!!T.anisotropyMap,N=z&&!!T.clearcoatMap,C=z&&!!T.clearcoatNormalMap,X=z&&!!T.clearcoatRoughnessMap,ft=te&&!!T.diffuseRoughnessMap,it=ct&&!!T.iridescenceMap,vt=ct&&!!T.iridescenceThicknessMap,wt=jt&&!!T.sheenColorMap,j=jt&&!!T.sheenRoughnessMap,tt=!!T.specularMap,Mt=!!T.specularColorMap,F=!!T.specularIntensityMap,nt=Wt&&!!T.transmissionMap,K=Wt&&!!T.thicknessMap,bt=!!T.gradientMap,gt=!!T.alphaMap,St=T.alphaTest>0,Gt=!!T.alphaHash,se=!!T.extensions,pt=pi;T.toneMapped&&(mt===null||mt.isXRRenderTarget===!0)&&(pt=i.toneMapping);let Xt=J?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,re={shaderID:H,shaderType:T.type,shaderName:T.name,vertexShader:ut,fragmentShader:G,defines:T.defines,customVertexShaderID:et,customFragmentShaderID:dt,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:k,batching:Ft,batchingColor:Ft&&E._colorsTexture!==null,instancing:ht,instancingColor:ht&&E.instanceColor!==null,instancingMorph:ht&&E.morphTexture!==null,outputColorSpace:mt===null?i.outputColorSpace:mt.isXRRenderTarget===!0?mt.texture.colorSpace:ce.workingColorSpace,alphaToCoverage:!!T.alphaToCoverage,map:yt,matcap:Ht,envMap:Dt,envMapMode:Dt&&B.mapping,envMapPMREM:J,envMapMaxLod:J?Xt.length-1:null,envMapSize:J?Xt[0].width:null,aoMap:st,lightMap:rt,bumpMap:lt,normalMap:_t,displacementMap:Pt,emissiveMap:xt,normalMapObjectSpace:_t&&T.normalMapType===Vm,normalMapTangentSpace:_t&&T.normalMapType===la,packedNormalMap:_t&&T.normalMapType===la&&oT(T.normalMap.format),metalnessMap:Ot,roughnessMap:zt,anisotropy:kt,anisotropyMap:Jt,clearcoat:z,clearcoatMap:N,clearcoatNormalMap:C,clearcoatRoughnessMap:X,diffuseRoughness:te,diffuseRoughnessMap:ft,dispersion:Nt,retroreflection:Yt,iridescence:ct,iridescenceMap:it,iridescenceThicknessMap:vt,sheen:jt,sheenColorMap:wt,sheenRoughnessMap:j,specularMap:tt,specularColorMap:Mt,specularIntensityMap:F,transmission:Wt,transmissionMap:nt,thicknessMap:K,gradientMap:bt,opaque:T.transparent===!1&&T.blending===Ls&&T.alphaToCoverage===!1,alphaMap:gt,alphaTest:St,alphaHash:Gt,combine:T.combine,mapUv:yt&&g(T.map.channel),aoMapUv:st&&g(T.aoMap.channel),lightMapUv:rt&&g(T.lightMap.channel),bumpMapUv:lt&&g(T.bumpMap.channel),normalMapUv:_t&&g(T.normalMap.channel),displacementMapUv:Pt&&g(T.displacementMap.channel),emissiveMapUv:xt&&g(T.emissiveMap.channel),metalnessMapUv:Ot&&g(T.metalnessMap.channel),roughnessMapUv:zt&&g(T.roughnessMap.channel),anisotropyMapUv:Jt&&g(T.anisotropyMap.channel),clearcoatMapUv:N&&g(T.clearcoatMap.channel),clearcoatNormalMapUv:C&&g(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&g(T.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ft&&g(T.diffuseRoughnessMap.channel),iridescenceMapUv:it&&g(T.iridescenceMap.channel),iridescenceThicknessMapUv:vt&&g(T.iridescenceThicknessMap.channel),sheenColorMapUv:wt&&g(T.sheenColorMap.channel),sheenRoughnessMapUv:j&&g(T.sheenRoughnessMap.channel),specularMapUv:tt&&g(T.specularMap.channel),specularColorMapUv:Mt&&g(T.specularColorMap.channel),specularIntensityMapUv:F&&g(T.specularIntensityMap.channel),transmissionMapUv:nt&&g(T.transmissionMap.channel),thicknessMapUv:K&&g(T.thicknessMap.channel),alphaMapUv:gt&&g(T.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(_t||kt),vertexNormals:!!L.attributes.normal,vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:E.isPoints===!0&&!!L.attributes.uv&&(yt||gt),fog:!!I,useFog:T.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:T.wireframe===!1&&(T.flatShading===!0||L.attributes.normal===void 0&&_t===!1&&(T.isMeshLambertMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isMeshPhysicalMaterial)),sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:at,skinning:E.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:ot,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:R.filter(Et=>Et.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:T.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:pt,decodeVideoTexture:yt&&T.map.isVideoTexture===!0&&ce.getTransfer(T.map.colorSpace)===Te,decodeVideoTextureEmissive:xt&&T.emissiveMap.isVideoTexture===!0&&ce.getTransfer(T.emissiveMap.colorSpace)===Te,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===_n,flipSided:T.side===Ve,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:se&&T.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(se&&T.extensions.multiDraw===!0||Ft)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return re.vertexUv1s=c.has(1),re.vertexUv2s=c.has(2),re.vertexUv3s=c.has(3),c.clear(),re}function M(T){let b=[];if(T.shaderID?b.push(T.shaderID):(b.push(T.customVertexShaderID),b.push(T.customFragmentShaderID)),T.defines!==void 0)for(let A in T.defines)b.push(A),b.push(T.defines[A]);return T.isRawShaderMaterial===!1&&(x(b,T),y(b,T),b.push(i.outputColorSpace)),b.push(T.customProgramCacheKey),b.join()}function x(T,b){T.push(b.precision),T.push(b.outputColorSpace),T.push(b.envMapMode),T.push(b.envMapPMREM),T.push(b.envMapMaxLod),T.push(b.envMapSize),T.push(b.mapUv),T.push(b.alphaMapUv),T.push(b.lightMapUv),T.push(b.aoMapUv),T.push(b.bumpMapUv),T.push(b.normalMapUv),T.push(b.displacementMapUv),T.push(b.emissiveMapUv),T.push(b.metalnessMapUv),T.push(b.roughnessMapUv),T.push(b.anisotropyMapUv),T.push(b.clearcoatMapUv),T.push(b.clearcoatNormalMapUv),T.push(b.clearcoatRoughnessMapUv),T.push(b.diffuseRoughnessMapUv),T.push(b.iridescenceMapUv),T.push(b.iridescenceThicknessMapUv),T.push(b.sheenColorMapUv),T.push(b.sheenRoughnessMapUv),T.push(b.specularMapUv),T.push(b.specularColorMapUv),T.push(b.specularIntensityMapUv),T.push(b.transmissionMapUv),T.push(b.thicknessMapUv),T.push(b.combine),T.push(b.fogExp2),T.push(b.sizeAttenuation),T.push(b.morphTargetsCount),T.push(b.numSunLights),T.push(b.numDirLights),T.push(b.numPointLights),T.push(b.numSpotLights),T.push(b.numSpotLightMaps),T.push(b.numHemiLights),T.push(b.numRectAreaLights),T.push(b.numSunLightShadows),T.push(b.numDirLightShadows),T.push(b.numPointLightShadows),T.push(b.numSpotLightShadows),T.push(b.numSpotLightShadowsWithMaps),T.push(b.numLightProbes),T.push(b.numLightProbeGrids),T.push(b.shadowMapType),T.push(b.toneMapping),T.push(b.numClippingPlanes),T.push(b.numClipIntersection),T.push(b.depthPacking)}function y(T,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),T.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),T.push(o.mask)}function S(T){let b=p[T.type],A;if(b){let w=_i[b];A=sg.clone(w.uniforms)}else A=T.uniforms;return A}function m(T,b){let A=u.get(b);return A!==void 0?++A.usedTimes:(A=new rT(i,b,T,r),l.push(A),u.set(b,A)),A}function h(T){if(--T.usedTimes===0){let b=l.indexOf(T);l[b]=l[l.length-1],l.pop(),u.delete(T.cacheKey),T.destroy()}}function v(T){a.remove(T)}function d(){a.dispose()}return{getParameters:_,getProgramCacheKey:M,getUniforms:S,acquireProgram:m,releaseProgram:h,releaseShaderCache:v,programs:l,dispose:d}}function cT(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,c){i.get(o)[a]=c}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:s}}function lT(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function wg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Ag(){let i=[],t=0,e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function o(p){let g=0;return p.isInstancedMesh&&(g+=2),p.isSkinnedMesh&&(g+=1),g}function a(p,g,_,M,x,y){let S=i[t];return S===void 0?(S={id:p.id,object:p,geometry:g,material:_,materialVariant:o(p),groupOrder:M,renderOrder:p.renderOrder,z:x,group:y},i[t]=S):(S.id=p.id,S.object=p,S.geometry=g,S.material=_,S.materialVariant=o(p),S.groupOrder=M,S.renderOrder=p.renderOrder,S.z=x,S.group=y),t++,S}function c(p,g,_,M,x,y,S){S.reversedDepth===!0&&(x=-x);let m=a(p,g,_,M,x,y);_.transmission>0?n.push(m):_.transparent===!0?r.push(m):e.push(m)}function l(p,g,_,M,x,y){let S=a(p,g,_,M,x,y);_.transmission>0?n.unshift(S):_.transparent===!0?r.unshift(S):e.unshift(S)}function u(p,g){e.length>1&&e.sort(p||lT),n.length>1&&n.sort(g||wg),r.length>1&&r.sort(g||wg)}function f(){for(let p=t,g=i.length;p<g;p++){let _=i[p];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:c,unshift:l,finish:f,sort:u}}function hT(){let i=new WeakMap;function t(n,r){let s=i.get(n),o;return s===void 0?(o=new Ag,i.set(n,[o])):r>=s.length?(o=new Ag,s.push(o)):o=s[r],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function uT(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new D,color:new Qt};break;case"SpotLight":e={position:new D,direction:new D,color:new Qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Qt,groundColor:new Qt};break;case"RectAreaLight":e={color:new Qt,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function fT(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Q};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Q};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Q,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var dT=0;function pT(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function mT(i){let t=new uT,e=fT(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new D);let r=new D,s=new Ct,o=new Ct;function a(l){let u=0,f=0,p=0;for(let R=0;R<9;R++)n.probe[R].set(0,0,0);let g=0,_=0,M=0,x=0,y=0,S=0,m=0,h=0,v=0,d=0,T=0,b=0,A=0,w=0;l.sort(pT);for(let R=0,I=l.length;R<I;R++){let L=l[R],U=L.color,O=L.intensity,B=L.distance,H=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===mi?H=L.shadow.map.texture:H=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=U.r*O,f+=U.g*O,p+=U.b*O;else if(L.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(L.sh.coefficients[k],O);w++}else if(L.isSunLight){let k=t.get(L);if(k.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let Z=L.shadow,q=e.get(L);q.shadowIntensity=Z.intensity,q.shadowBias=Z.bias,q.shadowNormalBias=Z.normalBias,q.shadowRadius=Z.radius,q.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),n.sunShadow[_]=q,n.sunShadowMap[_]=H;let ot=Z.getViewportCount();for(let ut=0;ut<ot;ut++)n.sunShadowMatrix[M+ut]=Z.getMatrix(ut),n.sunShadowCascade[M+ut]=Z._cascadeData[ut];M+=ot,_++}n.sun[g]=k,g++}else if(L.isDirectionalLight){let k=t.get(L);if(k.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let Z=L.shadow,q=e.get(L);q.shadowIntensity=Z.intensity,q.shadowBias=Z.bias,q.shadowNormalBias=Z.normalBias,q.shadowRadius=Z.radius,q.shadowMapSize=Z.mapSize,n.directionalShadow[x]=q,n.directionalShadowMap[x]=H,n.directionalShadowMatrix[x]=L.shadow.matrix,v++}n.directional[x]=k,x++}else if(L.isSpotLight){let k=t.get(L);k.position.setFromMatrixPosition(L.matrixWorld),k.color.copy(U).multiplyScalar(O),k.distance=B,k.coneCos=Math.cos(L.angle),k.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),k.decay=L.decay,n.spot[S]=k;let Z=L.shadow;if(L.map&&(n.spotLightMap[b]=L.map,b++,Z.updateMatrices(L),L.castShadow&&A++),n.spotLightMatrix[S]=Z.matrix,L.castShadow){let q=e.get(L);q.shadowIntensity=Z.intensity,q.shadowBias=Z.bias,q.shadowNormalBias=Z.normalBias,q.shadowRadius=Z.radius,q.shadowMapSize=Z.mapSize,n.spotShadow[S]=q,n.spotShadowMap[S]=H,T++}S++}else if(L.isRectAreaLight){let k=t.get(L);k.color.copy(U).multiplyScalar(O),k.halfWidth.set(L.width*.5,0,0),k.halfHeight.set(0,L.height*.5,0),n.rectArea[m]=k,m++}else if(L.isPointLight){let k=t.get(L);if(k.color.copy(L.color).multiplyScalar(L.intensity),k.distance=L.distance,k.decay=L.decay,L.castShadow){let Z=L.shadow,q=e.get(L);q.shadowIntensity=Z.intensity,q.shadowBias=Z.bias,q.shadowNormalBias=Z.normalBias,q.shadowRadius=Z.radius,q.shadowMapSize=Z.mapSize,q.shadowCameraNear=Z.camera.near,q.shadowCameraFar=Z.camera.far,n.pointShadow[y]=q,n.pointShadowMap[y]=H,n.pointShadowMatrix[y]=L.shadow.matrix,d++}n.point[y]=k,y++}else if(L.isHemisphereLight){let k=t.get(L);k.skyColor.copy(L.color).multiplyScalar(O),k.groundColor.copy(L.groundColor).multiplyScalar(O),n.hemi[h]=k,h++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Rt.LTC_FLOAT_1,n.rectAreaLTC2=Rt.LTC_FLOAT_2):(n.rectAreaLTC1=Rt.LTC_HALF_1,n.rectAreaLTC2=Rt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=p;let E=n.hash;(E.sunLength!==g||E.directionalLength!==x||E.pointLength!==y||E.spotLength!==S||E.rectAreaLength!==m||E.hemiLength!==h||E.numSunShadows!==_||E.numDirectionalShadows!==v||E.numPointShadows!==d||E.numSpotShadows!==T||E.numSpotMaps!==b||E.numLightProbes!==w)&&(n.sun.length=g,n.directional.length=x,n.spot.length=S,n.rectArea.length=m,n.point.length=y,n.hemi.length=h,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.directionalShadowMatrix.length=v,n.pointShadow.length=d,n.pointShadowMap.length=d,n.pointShadowMatrix.length=d,n.spotShadow.length=T,n.spotShadowMap.length=T,n.spotLightMatrix.length=T+b-A,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=w,E.sunLength=g,E.directionalLength=x,E.pointLength=y,E.spotLength=S,E.rectAreaLength=m,E.hemiLength=h,E.numSunShadows=_,E.numDirectionalShadows=v,E.numPointShadows=d,E.numSpotShadows=T,E.numSpotMaps=b,E.numLightProbes=w,n.version=dT++)}function c(l,u){let f=0,p=0,g=0,_=0,M=0,x=0,y=u.matrixWorldInverse;for(let S=0,m=l.length;S<m;S++){let h=l[S];if(h.isSunLight){let v=n.sun[f];v.direction.setFromMatrixPosition(h.matrixWorld),v.direction.transformDirection(y),f++}else if(h.isDirectionalLight){let v=n.directional[p];v.direction.setFromMatrixPosition(h.matrixWorld),r.setFromMatrixPosition(h.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(y),p++}else if(h.isSpotLight){let v=n.spot[_];v.position.setFromMatrixPosition(h.matrixWorld),v.position.applyMatrix4(y),v.direction.setFromMatrixPosition(h.matrixWorld),r.setFromMatrixPosition(h.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(y),_++}else if(h.isRectAreaLight){let v=n.rectArea[M];v.position.setFromMatrixPosition(h.matrixWorld),v.position.applyMatrix4(y),o.identity(),s.copy(h.matrixWorld),s.premultiply(y),o.extractRotation(s),v.halfWidth.set(h.width*.5,0,0),v.halfHeight.set(0,h.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),M++}else if(h.isPointLight){let v=n.point[g];v.position.setFromMatrixPosition(h.matrixWorld),v.position.applyMatrix4(y),g++}else if(h.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(h.matrixWorld),v.direction.transformDirection(y),x++}}}return{setup:a,setupView:c,state:n}}function Eg(i){let t=new mT(i),e=[],n=[],r=[];function s(f){u.camera=f,e.length=0,n.length=0,r.length=0}function o(f){f.isLightProbeGrid?r.push(f):e.push(f)}function a(f){n.push(f)}function c(){t.setup(e),r.sort((f,p)=>f.priority-p.priority||f.id-p.id)}function l(f){t.setupView(e,f)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function gT(i){let t=new WeakMap;function e(r,s=0){let o=t.get(r),a;return o===void 0?(a=new Eg(i),t.set(r,[a])):s>=o.length?(a=new Eg(i),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var _T=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xT=`uniform sampler2D shadow_pass;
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
}`,yT=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],vT=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],Rg=new Ct,ua=new D,Uf=new D;function ST(i,t,e){let n=new Ci,r=new Q,s=new Q,o=new de,a=new sl,c=new ol,l={},u=e.maxTextureSize,f={[Tn]:Ve,[Ve]:Tn,[_n]:_n},p=new di({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Q},radius:{value:4}},vertexShader:_T,fragmentShader:xT}),g=p.clone();g.defines.HORIZONTAL_PASS=1;let _=new pe;_.setAttribute("position",new xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new _e(_,p),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ps;let y=this.type;this.render=function(d,T,b){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||d.length===0)return;this.type===of&&(qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ps);let A=i.getRenderTarget(),w=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),R=i.state;R.setBlending(Er),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let I=y!==this.type;I&&T.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(U=>U.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,U=d.length;L<U;L++){let O=d[L],B=O.shadow;if(B===void 0){qt("WebGLShadowMap:",O,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;r.copy(B.mapSize);let H=B.getFrameExtents();r.multiply(H),s.copy(B.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/H.x),r.x=s.x*H.x,B.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/H.y),r.y=s.y*H.y,B.mapSize.y=s.y));let k=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=k,B.map===null||I===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Ds){if(O.isPointLight){qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Pn(r.x,r.y,{format:mi,type:jn,minFilter:mn,magFilter:mn,generateMipmaps:!1}),B.map.texture.name=O.name+".shadowMap",B.map.depthTexture=new Pi(r.x,r.y,ke),B.map.depthTexture.name=O.name+".shadowMapDepth",B.map.depthTexture.format=Ii,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Ce,B.map.depthTexture.magFilter=Ce}else O.isPointLight?(B.map=new da(r.x),B.map.depthTexture=new Bo(r.x,Ze)):(B.map=new Pn(r.x,r.y),B.map.depthTexture=new Pi(r.x,r.y,Ze)),B.map.depthTexture.name=O.name+".shadowMap",B.map.depthTexture.format=Ii,this.type===Ps?(B.map.depthTexture.compareFunction=k?Mf:Sf,B.map.depthTexture.minFilter=mn,B.map.depthTexture.magFilter=mn):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Ce,B.map.depthTexture.magFilter=Ce);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==r.x||B.map.height!==r.y)&&B.map.setSize(r.x,r.y);let Z=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();O.isPointLight!==!0&&B.updateMatrices(O,b);let q=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:b.layers;for(let ot=0;ot<Z;ot++){let ut=B.getCamera(ot);if(O.isPointLight){let G=B.camera,et=B.matrix,dt=O.distance||G.far;dt!==G.far&&(G.far=dt,G.updateProjectionMatrix()),ua.setFromMatrixPosition(O.matrixWorld),G.position.copy(ua),Uf.copy(G.position),Uf.add(yT[ot]),G.up.copy(vT[ot]),G.lookAt(Uf),G.updateMatrixWorld(),et.makeTranslation(-ua.x,-ua.y,-ua.z),Rg.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Rg,G.coordinateSystem,G.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,ot),i.clear();else{ot===0&&(i.setRenderTarget(B.map),i.clear());let G=B.getViewport(ot);o.set(s.x*G.x,s.y*G.y,s.x*G.z,s.y*G.w),R.viewport(o)}n=B.getFrustum(ot),h(T,b,ut,O,q,this.type)}B.isPointLightShadow!==!0&&this.type===Ds&&S(B,b),B.needsUpdate=!1}y=this.type,x.needsUpdate=!1,i.setRenderTarget(A,w,E)};function S(d,T){let b=t.update(M);p.defines.VSM_SAMPLES!==d.blurSamples&&(p.defines.VSM_SAMPLES=d.blurSamples,g.defines.VSM_SAMPLES=d.blurSamples,p.needsUpdate=!0,g.needsUpdate=!0),d.mapPass===null?d.mapPass=new Pn(r.x,r.y,{format:mi,type:jn}):(d.mapPass.width!==d.map.width||d.mapPass.height!==d.map.height)&&d.mapPass.setSize(d.map.width,d.map.height),p.uniforms.shadow_pass.value=d.map.depthTexture,p.uniforms.resolution.value.set(d.map.width,d.map.height),p.uniforms.radius.value=d.radius,i.setRenderTarget(d.mapPass),i.clear(),i.renderBufferDirect(T,null,b,p,M,null),g.uniforms.shadow_pass.value=d.mapPass.texture,g.uniforms.resolution.value.set(d.map.width,d.map.height),g.uniforms.radius.value=d.radius,i.setRenderTarget(d.map),i.clear(),i.renderBufferDirect(T,null,b,g,M,null)}function m(d,T,b,A){let w=null,E=b.isPointLight===!0?d.customDistanceMaterial:d.customDepthMaterial;if(E!==void 0)w=E;else if(w=b.isPointLight===!0?c:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let R=w.uuid,I=T.uuid,L=l[R];L===void 0&&(L={},l[R]=L);let U=L[I];U===void 0&&(U=w.clone(),L[I]=U,T.addEventListener("dispose",v)),w=U}if(w.visible=T.visible,w.wireframe=T.wireframe,A===Ds?w.side=T.shadowSide!==null?T.shadowSide:T.side:w.side=T.shadowSide!==null?T.shadowSide:f[T.side],w.alphaMap=T.alphaMap,w.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,w.map=T.map,w.clipShadows=T.clipShadows,w.clippingPlanes=T.clippingPlanes,w.clipIntersection=T.clipIntersection,w.displacementMap=T.displacementMap,w.displacementScale=T.displacementScale,w.displacementBias=T.displacementBias,w.wireframeLinewidth=T.wireframeLinewidth,w.linewidth=T.linewidth,b.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let R=i.properties.get(w);R.light=b}return w}function h(d,T,b,A,w,E){if(d.visible===!1)return;if(d.layers.test(w)&&(d.isMesh||d.isLine||d.isPoints)&&(d.castShadow||d.receiveShadow&&E===Ds)&&(!d.frustumCulled||d.intersectsFrustum(n))){d.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,d.matrixWorld);let L=t.update(d),U=d.material;if(Array.isArray(U)){let O=L.groups;for(let B=0,H=O.length;B<H;B++){let k=O[B],Z=U[k.materialIndex];if(Z&&Z.visible){let q=m(d,Z,A,E);d.onBeforeShadow(i,d,T,b,L,q,k),i.renderBufferDirect(b,null,L,q,d,k),d.onAfterShadow(i,d,T,b,L,q,k)}}}else if(U.visible){let O=m(d,U,A,E);d.onBeforeShadow(i,d,T,b,L,O,null),i.renderBufferDirect(b,null,L,O,d,null),d.onAfterShadow(i,d,T,b,L,O,null)}}let I=d.children;for(let L=0,U=I.length;L<U;L++)h(I[L],T,b,A,w,E)}function v(d){d.target.removeEventListener("dispose",v);for(let b in l){let A=l[b],w=d.target.uuid;w in A&&(A[w].dispose(),delete A[w])}}}function MT(i,t){function e(){let F=!1,nt=new de,K=null,bt=new de(0,0,0,0);return{setMask:function(gt){K!==gt&&!F&&(i.colorMask(gt,gt,gt,gt),K=gt)},setLocked:function(gt){F=gt},setClear:function(gt,St,Gt,se,pt){pt===!0&&(gt*=se,St*=se,Gt*=se),nt.set(gt,St,Gt,se),bt.equals(nt)===!1&&(i.clearColor(gt,St,Gt,se),bt.copy(nt))},reset:function(){F=!1,K=null,bt.set(-1,0,0,0)}}}function n(){let F=!1,nt=!1,K=null,bt=null,gt=null;return{setReversed:function(St){if(nt!==St){let Gt=t.get("EXT_clip_control");St?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT),nt=St;let se=gt;gt=null,this.setClear(se)}},getReversed:function(){return nt},setTest:function(St){St?at(i.DEPTH_TEST):ht(i.DEPTH_TEST)},setMask:function(St){K!==St&&!F&&(i.depthMask(St),K=St)},setFunc:function(St){if(nt&&(St=Km[St]),bt!==St){switch(St){case Rc:i.depthFunc(i.NEVER);break;case Ic:i.depthFunc(i.ALWAYS);break;case Cc:i.depthFunc(i.LESS);break;case fs:i.depthFunc(i.LEQUAL);break;case Pc:i.depthFunc(i.EQUAL);break;case Dc:i.depthFunc(i.GEQUAL);break;case Lc:i.depthFunc(i.GREATER);break;case Nc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}bt=St}},setLocked:function(St){F=St},setClear:function(St){gt!==St&&(gt=St,nt&&(St=1-St),i.clearDepth(St))},reset:function(){F=!1,K=null,bt=null,gt=null,nt=!1}}}function r(){let F=!1,nt=null,K=null,bt=null,gt=null,St=null,Gt=null,se=null,pt=null;return{setTest:function(Xt){F||(Xt?at(i.STENCIL_TEST):ht(i.STENCIL_TEST))},setMask:function(Xt){nt!==Xt&&!F&&(i.stencilMask(Xt),nt=Xt)},setFunc:function(Xt,re,Et){(K!==Xt||bt!==re||gt!==Et)&&(i.stencilFunc(Xt,re,Et),K=Xt,bt=re,gt=Et)},setOp:function(Xt,re,Et){(St!==Xt||Gt!==re||se!==Et)&&(i.stencilOp(Xt,re,Et),St=Xt,Gt=re,se=Et)},setLocked:function(Xt){F=Xt},setClear:function(Xt){pt!==Xt&&(i.clearStencil(Xt),pt=Xt)},reset:function(){F=!1,nt=null,K=null,bt=null,gt=null,St=null,Gt=null,se=null,pt=null}}}let s=new e,o=new n,a=new r,c={},l=new WeakMap,u={},f={},p={},g=new WeakMap,_=[],M=null,x=!1,y=null,S=null,m=null,h=null,v=null,d=null,T=null,b=new Qt(0,0,0),A=0,w=!1,E=null,R=null,I=null,L=null,U=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,H=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(k)[1]),B=H>=1):k.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),B=H>=2);let Z=null,q={},ot=i.getParameter(i.SCISSOR_BOX),ut=i.getParameter(i.VIEWPORT),G=new de().fromArray(ot),et=new de().fromArray(ut);function dt(F,nt,K,bt){let gt=new Uint8Array(4),St=i.createTexture();i.bindTexture(F,St),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Gt=0;Gt<K;Gt++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(nt,0,i.RGBA,1,1,bt,0,i.RGBA,i.UNSIGNED_BYTE,gt):i.texImage2D(nt+Gt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,gt);return St}let mt={};mt[i.TEXTURE_2D]=dt(i.TEXTURE_2D,i.TEXTURE_2D,1),mt[i.TEXTURE_CUBE_MAP]=dt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),mt[i.TEXTURE_2D_ARRAY]=dt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),mt[i.TEXTURE_3D]=dt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),at(i.DEPTH_TEST),o.setFunc(fs),lt(!1),_t(sf),at(i.CULL_FACE),st(Er);function at(F){u[F]!==!0&&(i.enable(F),u[F]=!0)}function ht(F){u[F]!==!1&&(i.disable(F),u[F]=!1)}function Ft(F,nt){return p[F]!==nt?(i.bindFramebuffer(F,nt),p[F]=nt,F===i.DRAW_FRAMEBUFFER&&(p[i.FRAMEBUFFER]=nt),F===i.FRAMEBUFFER&&(p[i.DRAW_FRAMEBUFFER]=nt),!0):!1}function yt(F,nt){let K=_,bt=!1;if(F){K=g.get(nt),K===void 0&&(K=[],g.set(nt,K));let gt=F.textures;if(K.length!==gt.length||K[0]!==i.COLOR_ATTACHMENT0){for(let St=0,Gt=gt.length;St<Gt;St++)K[St]=i.COLOR_ATTACHMENT0+St;K.length=gt.length,bt=!0}}else K[0]!==i.BACK&&(K[0]=i.BACK,bt=!0);bt&&i.drawBuffers(K)}function Ht(F){return M!==F?(i.useProgram(F),M=F,!0):!1}let Dt={[Rr]:i.FUNC_ADD,[ym]:i.FUNC_SUBTRACT,[vm]:i.FUNC_REVERSE_SUBTRACT};Dt[Sm]=i.MIN,Dt[Mm]=i.MAX;let J={[bm]:i.ZERO,[Tm]:i.ONE,[wm]:i.SRC_COLOR,[hf]:i.SRC_ALPHA,[Pm]:i.SRC_ALPHA_SATURATE,[Im]:i.DST_COLOR,[Em]:i.DST_ALPHA,[Am]:i.ONE_MINUS_SRC_COLOR,[uf]:i.ONE_MINUS_SRC_ALPHA,[Cm]:i.ONE_MINUS_DST_COLOR,[Rm]:i.ONE_MINUS_DST_ALPHA,[Dm]:i.CONSTANT_COLOR,[Lm]:i.ONE_MINUS_CONSTANT_COLOR,[Nm]:i.CONSTANT_ALPHA,[Um]:i.ONE_MINUS_CONSTANT_ALPHA};function st(F,nt,K,bt,gt,St,Gt,se,pt,Xt){if(F===Er){x===!0&&(ht(i.BLEND),x=!1);return}if(x===!1&&(at(i.BLEND),x=!0),F!==xm){if(F!==y||Xt!==w){if((S!==Rr||v!==Rr)&&(i.blendEquation(i.FUNC_ADD),S=Rr,v=Rr),Xt)switch(F){case Ls:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case af:i.blendFunc(i.ONE,i.ONE);break;case cf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case lf:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:$t("WebGLState: Invalid blending: ",F);break}else switch(F){case Ls:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case af:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case cf:$t("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case lf:$t("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$t("WebGLState: Invalid blending: ",F);break}m=null,h=null,d=null,T=null,b.set(0,0,0),A=0,y=F,w=Xt}return}gt=gt||nt,St=St||K,Gt=Gt||bt,(nt!==S||gt!==v)&&(i.blendEquationSeparate(Dt[nt],Dt[gt]),S=nt,v=gt),(K!==m||bt!==h||St!==d||Gt!==T)&&(i.blendFuncSeparate(J[K],J[bt],J[St],J[Gt]),m=K,h=bt,d=St,T=Gt),(se.equals(b)===!1||pt!==A)&&(i.blendColor(se.r,se.g,se.b,pt),b.copy(se),A=pt),y=F,w=!1}function rt(F,nt){F.side===_n?ht(i.CULL_FACE):at(i.CULL_FACE);let K=F.side===Ve;nt&&(K=!K),lt(K),F.blending===Ls&&F.transparent===!1?st(Er):st(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),s.setMask(F.colorWrite);let bt=F.stencilWrite;a.setTest(bt),bt&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),xt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?at(i.SAMPLE_ALPHA_TO_COVERAGE):ht(i.SAMPLE_ALPHA_TO_COVERAGE)}function lt(F){E!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),E=F)}function _t(F){F!==gm?(at(i.CULL_FACE),F!==R&&(F===sf?i.cullFace(i.BACK):F===_m?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ht(i.CULL_FACE),R=F}function Pt(F){F!==I&&(B&&i.lineWidth(F),I=F)}function xt(F,nt,K){F?(at(i.POLYGON_OFFSET_FILL),(L!==nt||U!==K)&&(L=nt,U=K,o.getReversed()&&(nt=-nt,K=-K),i.polygonOffset(nt,K))):ht(i.POLYGON_OFFSET_FILL)}function Ot(F){F?at(i.SCISSOR_TEST):ht(i.SCISSOR_TEST)}function zt(F){F===void 0&&(F=i.TEXTURE0+O-1),Z!==F&&(i.activeTexture(F),Z=F)}function kt(F,nt,K){K===void 0&&(Z===null?K=i.TEXTURE0+O-1:K=Z);let bt=q[K];bt===void 0&&(bt={type:void 0,texture:void 0},q[K]=bt),(bt.type!==F||bt.texture!==nt)&&(Z!==K&&(i.activeTexture(K),Z=K),i.bindTexture(F,nt||mt[F]),bt.type=F,bt.texture=nt)}function z(){let F=q[Z];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function te(){try{i.compressedTexImage2D(...arguments)}catch(F){$t("WebGLState:",F)}}function Nt(){try{i.compressedTexImage3D(...arguments)}catch(F){$t("WebGLState:",F)}}function Yt(){try{i.texSubImage2D(...arguments)}catch(F){$t("WebGLState:",F)}}function ct(){try{i.texSubImage3D(...arguments)}catch(F){$t("WebGLState:",F)}}function jt(){try{i.compressedTexSubImage2D(...arguments)}catch(F){$t("WebGLState:",F)}}function Wt(){try{i.compressedTexSubImage3D(...arguments)}catch(F){$t("WebGLState:",F)}}function Jt(){try{i.texStorage2D(...arguments)}catch(F){$t("WebGLState:",F)}}function N(){try{i.texStorage3D(...arguments)}catch(F){$t("WebGLState:",F)}}function C(){try{i.texImage2D(...arguments)}catch(F){$t("WebGLState:",F)}}function X(){try{i.texImage3D(...arguments)}catch(F){$t("WebGLState:",F)}}function ft(F){return f[F]!==void 0?f[F]:i.getParameter(F)}function it(F,nt){f[F]!==nt&&(i.pixelStorei(F,nt),f[F]=nt)}function vt(F){G.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),G.copy(F))}function wt(F){et.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),et.copy(F))}function j(F,nt){let K=l.get(nt);K===void 0&&(K=new WeakMap,l.set(nt,K));let bt=K.get(F);bt===void 0&&(bt=i.getUniformBlockIndex(nt,F.name),i.uniformBlockBinding(nt,bt,bt),K.set(F,bt))}function tt(F,nt,K){let gt=l.get(nt).get(F);c[gt]!==K&&(i.bindBufferBase(i.UNIFORM_BUFFER,gt,K),c[gt]=K)}function Mt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},Z=null,q={},p={},c={},g=new WeakMap,_=[],M=null,x=!1,y=null,S=null,m=null,h=null,v=null,d=null,T=null,b=new Qt(0,0,0),A=0,w=!1,E=null,R=null,I=null,L=null,U=null,G.set(0,0,i.canvas.width,i.canvas.height),et.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:at,disable:ht,bindFramebuffer:Ft,drawBuffers:yt,useProgram:Ht,setBlending:st,setMaterial:rt,setFlipSided:lt,setCullFace:_t,setLineWidth:Pt,setPolygonOffset:xt,setScissorTest:Ot,activeTexture:zt,bindTexture:kt,unbindTexture:z,compressedTexImage2D:te,compressedTexImage3D:Nt,texImage2D:C,texImage3D:X,pixelStorei:it,getParameter:ft,updateUBOMapping:j,uniformBlockBinding:tt,texStorage2D:Jt,texStorage3D:N,texSubImage2D:Yt,texSubImage3D:ct,compressedTexSubImage2D:jt,compressedTexSubImage3D:Wt,scissor:vt,viewport:wt,reset:Mt}}function bT(i,t,e,n,r,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Q,u=new WeakMap,f=new Set,p,g=new WeakMap,_=new Set,M=new FinalizationRegistry(N=>_.delete(N)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(N,C){return x?new OffscreenCanvas(N,C):Ro("canvas")}function S(N,C,X){let ft=1,it=Jt(N);if((it.width>X||it.height>X)&&(ft=X/Math.max(it.width,it.height)),ft<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let vt=Math.floor(ft*it.width),wt=Math.floor(ft*it.height);p===void 0&&(p=y(vt,wt));let j=C?y(vt,wt):p;return j.width=vt,j.height=wt,j.getContext("2d").drawImage(N,0,0,vt,wt),qt("WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+vt+"x"+wt+")."),j}else return"data"in N&&qt("WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),N;return N}function m(N){return N.generateMipmaps}function h(N){i.generateMipmap(N)}function v(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function d(N,C,X,ft,it,vt=!1){if(N!==null){if(i[N]!==void 0)return i[N];qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let wt;ft&&(wt=t.get("EXT_texture_norm16"),wt||qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=C;if(C===i.RED&&(X===i.FLOAT&&(j=i.R32F),X===i.HALF_FLOAT&&(j=i.R16F),X===i.UNSIGNED_BYTE&&(j=i.R8),X===i.UNSIGNED_SHORT&&wt&&(j=wt.R16_EXT),X===i.SHORT&&wt&&(j=wt.R16_SNORM_EXT)),C===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(j=i.R8UI),X===i.UNSIGNED_SHORT&&(j=i.R16UI),X===i.UNSIGNED_INT&&(j=i.R32UI),X===i.BYTE&&(j=i.R8I),X===i.SHORT&&(j=i.R16I),X===i.INT&&(j=i.R32I)),C===i.RG&&(X===i.FLOAT&&(j=i.RG32F),X===i.HALF_FLOAT&&(j=i.RG16F),X===i.UNSIGNED_BYTE&&(j=i.RG8),X===i.UNSIGNED_SHORT&&wt&&(j=wt.RG16_EXT),X===i.SHORT&&wt&&(j=wt.RG16_SNORM_EXT)),C===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(j=i.RG8UI),X===i.UNSIGNED_SHORT&&(j=i.RG16UI),X===i.UNSIGNED_INT&&(j=i.RG32UI),X===i.BYTE&&(j=i.RG8I),X===i.SHORT&&(j=i.RG16I),X===i.INT&&(j=i.RG32I)),C===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(j=i.RGB8UI),X===i.UNSIGNED_SHORT&&(j=i.RGB16UI),X===i.UNSIGNED_INT&&(j=i.RGB32UI),X===i.BYTE&&(j=i.RGB8I),X===i.SHORT&&(j=i.RGB16I),X===i.INT&&(j=i.RGB32I)),C===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),X===i.UNSIGNED_INT&&(j=i.RGBA32UI),X===i.BYTE&&(j=i.RGBA8I),X===i.SHORT&&(j=i.RGBA16I),X===i.INT&&(j=i.RGBA32I)),C===i.RGB&&(X===i.UNSIGNED_SHORT&&wt&&(j=wt.RGB16_EXT),X===i.SHORT&&wt&&(j=wt.RGB16_SNORM_EXT),X===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),C===i.RGBA){let tt=vt?Eo:ce.getTransfer(it);X===i.FLOAT&&(j=i.RGBA32F),X===i.HALF_FLOAT&&(j=i.RGBA16F),X===i.UNSIGNED_BYTE&&(j=tt===Te?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT&&wt&&(j=wt.RGBA16_EXT),X===i.SHORT&&wt&&(j=wt.RGBA16_SNORM_EXT),X===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function T(N,C){let X;return N?C===null||C===Ze||C===Cr?X=i.DEPTH24_STENCIL8:C===ke?X=i.DEPTH32F_STENCIL8:C===nr&&(X=i.DEPTH24_STENCIL8,qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Ze||C===Cr?X=i.DEPTH_COMPONENT24:C===ke?X=i.DEPTH_COMPONENT32F:C===nr&&(X=i.DEPTH_COMPONENT16),X}function b(N,C){return m(N)===!0||N.isFramebufferTexture&&N.minFilter!==Ce&&N.minFilter!==mn?Math.log2(Math.max(C.width,C.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?C.mipmaps.length:1}function A(N){let C=new WeakRef(N);n.get(N).__ref=C,_.add(C),M.register(N,C,C)}function w(N){let C=n.get(N).__ref;C!==void 0&&(_.delete(C),M.unregister(C))}function E(N){I(N.target)}function R(N){L(N.target)}function I(N){N.removeEventListener("dispose",E),w(N),O(N),N.isVideoTexture&&u.delete(N),N.isHTMLTexture&&f.delete(N)}function L(N){N.removeEventListener("dispose",R),w(N),H(N)}function U(){for(let N of _){let C=N.deref();C!==void 0&&(C.isRenderTarget===!0?L(C):I(C))}_.clear(),f.clear()}function O(N){let C=n.get(N);if(C.__webglInit===void 0)return;let X=N.source,ft=g.get(X);if(ft){let it=ft[C.__cacheKey];it.usedTimes--,it.usedTimes===0&&B(N),Object.keys(ft).length===0&&g.delete(X)}n.remove(N)}function B(N){let C=n.get(N);i.deleteTexture(C.__webglTexture);let X=N.source,ft=g.get(X);delete ft[C.__cacheKey],o.memory.textures--}function H(N){let C=n.get(N);C.__depthDisposeCallback&&C.__depthDisposeCallback();let X=N.depthTexture;if(X&&X.renderTarget===N&&I(X),N.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(C.__webglFramebuffer[it]))for(let vt=0;vt<C.__webglFramebuffer[it].length;vt++)i.deleteFramebuffer(C.__webglFramebuffer[it][vt]);else i.deleteFramebuffer(C.__webglFramebuffer[it]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[it])}else{if(Array.isArray(C.__webglFramebuffer))for(let it=0;it<C.__webglFramebuffer.length;it++)i.deleteFramebuffer(C.__webglFramebuffer[it]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let it=0;it<C.__webglColorRenderbuffer.length;it++)C.__webglColorRenderbuffer[it]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[it]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let ft=N.textures;for(let it=0,vt=ft.length;it<vt;it++){let wt=n.get(ft[it]);wt.__webglTexture&&(i.deleteTexture(wt.__webglTexture),o.memory.textures--),n.remove(ft[it])}n.remove(N)}let k=0;function Z(){k=0}function q(){return k}function ot(N){k=N}function ut(){let N=k;return N>=r.maxTextures&&qt("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+r.maxTextures),k+=1,N}function G(N){let C=[];return C.push(N.wrapS),C.push(N.wrapT),C.push(N.wrapR||0),C.push(N.magFilter),C.push(N.minFilter),C.push(N.anisotropy),C.push(N.internalFormat),C.push(N.format),C.push(N.type),C.push(N.generateMipmaps),C.push(N.mipmapsAutoUpdate),C.push(N.premultiplyAlpha),C.push(N.flipY),C.push(N.unpackAlignment),C.push(N.colorSpace),C.join()}function et(N,C){let X=n.get(N);if(N.isVideoTexture&&jt(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&X.__version!==N.version){let ft=N.image;if(ft===null)qt("WebGLRenderer: Texture marked for update but no image data found.");else if(ft.complete===!1)qt("WebGLRenderer: Texture marked for update but image is incomplete");else{rt(X,N,C);return}}else N.isExternalTexture&&(X.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+C)}function dt(N,C){let X=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&X.__version!==N.version){rt(X,N,C);return}else N.isExternalTexture&&(X.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+C)}function mt(N,C){let X=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&X.__version!==N.version){rt(X,N,C);return}e.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+C)}function at(N,C){let X=n.get(N);if(N.version>0&&X.__version!==N.version){lt(X,N,C);return}e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+C)}let ht={[To]:i.REPEAT,[hi]:i.CLAMP_TO_EDGE,[Uc]:i.MIRRORED_REPEAT},Ft={[Ce]:i.NEAREST,[Om]:i.NEAREST_MIPMAP_NEAREST,[ea]:i.NEAREST_MIPMAP_LINEAR,[mn]:i.LINEAR,[Il]:i.LINEAR_MIPMAP_NEAREST,[Li]:i.LINEAR_MIPMAP_LINEAR},yt={[Gm]:i.NEVER,[bf]:i.ALWAYS,[Hm]:i.LESS,[Sf]:i.LEQUAL,[Wm]:i.EQUAL,[Mf]:i.GEQUAL,[Xm]:i.GREATER,[qm]:i.NOTEQUAL};function Ht(N,C){if(C.type===ke&&t.has("OES_texture_float_linear")===!1&&(C.magFilter===mn||C.magFilter===Il||C.magFilter===ea||C.magFilter===Li||C.minFilter===mn||C.minFilter===Il||C.minFilter===ea||C.minFilter===Li)&&qt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(N,i.TEXTURE_WRAP_S,ht[C.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,ht[C.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,ht[C.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,Ft[C.magFilter]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,Ft[C.minFilter]),C.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,yt[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Ce||C.minFilter!==ea&&C.minFilter!==Li||C.type===ke&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let X=t.get("EXT_texture_filter_anisotropic");i.texParameterf(N,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,r.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function Dt(N,C){let X=!1;N.__webglInit===void 0&&(N.__webglInit=!0,C.addEventListener("dispose",E),A(C));let ft=C.source,it=g.get(ft);it===void 0&&(it={},g.set(ft,it));let vt=G(C);if(vt!==N.__cacheKey){it[vt]===void 0&&(it[vt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,X=!0),it[vt].usedTimes++;let wt=it[N.__cacheKey];wt!==void 0&&(it[N.__cacheKey].usedTimes--,wt.usedTimes===0&&B(C)),N.__cacheKey=vt,N.__webglTexture=it[vt].texture}return X}function J(N,C,X){return Math.floor(Math.floor(N/X)/C)}function st(N,C,X,ft){let vt=N.updateRanges;if(vt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,C.width,C.height,X,ft,C.data);else{vt.sort((F,nt)=>F.start-nt.start);let wt=0;for(let F=1;F<vt.length;F++){let nt=vt[wt],K=vt[F],bt=nt.start+nt.count,gt=J(K.start,C.width,4),St=J(nt.start,C.width,4);K.start<=bt+1&&gt===St&&J(K.start+K.count-1,C.width,4)===gt?nt.count=Math.max(nt.count,K.start+K.count-nt.start):(++wt,vt[wt]=K)}vt.length=wt+1;let j=e.getParameter(i.UNPACK_ROW_LENGTH),tt=e.getParameter(i.UNPACK_SKIP_PIXELS),Mt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,C.width);for(let F=0,nt=vt.length;F<nt;F++){let K=vt[F],bt=Math.floor(K.start/4),gt=Math.ceil(K.count/4),St=bt%C.width,Gt=Math.floor(bt/C.width),se=gt,pt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,St),e.pixelStorei(i.UNPACK_SKIP_ROWS,Gt),e.texSubImage2D(i.TEXTURE_2D,0,St,Gt,se,pt,X,ft,C.data)}N.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,j),e.pixelStorei(i.UNPACK_SKIP_PIXELS,tt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Mt)}}function rt(N,C,X){let ft=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(ft=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(ft=i.TEXTURE_3D);let it=Dt(N,C),vt=C.source;e.bindTexture(ft,N.__webglTexture,i.TEXTURE0+X);let wt=n.get(vt);if(vt.version!==wt.__version||it===!0){if(e.activeTexture(i.TEXTURE0+X),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){let pt=ce.getPrimaries(ce.workingColorSpace),Xt=C.colorSpace===Bi?null:ce.getPrimaries(C.colorSpace),re=C.colorSpace===Bi||pt===Xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,re)}e.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment);let tt=S(C.image,!1,r.maxTextureSize);tt=Wt(C,tt);let Mt=s.convert(C.format,C.colorSpace),F=s.convert(C.type),nt=d(C.internalFormat,Mt,F,C.normalized,C.colorSpace,C.isVideoTexture);Ht(ft,C);let K,bt=C.mipmaps,gt=C.isVideoTexture!==!0,St=wt.__version===void 0||it===!0,Gt=vt.dataReady,se=b(C,tt);if(C.isDepthTexture)nt=T(C.format===Ui,C.type),St&&(gt?e.texStorage2D(i.TEXTURE_2D,1,nt,tt.width,tt.height):e.texImage2D(i.TEXTURE_2D,0,nt,tt.width,tt.height,0,Mt,F,null));else if(C.isDataTexture)if(bt.length>0){gt&&St&&e.texStorage2D(i.TEXTURE_2D,se,nt,bt[0].width,bt[0].height);for(let pt=0,Xt=bt.length;pt<Xt;pt++)K=bt[pt],gt?Gt&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,K.width,K.height,Mt,F,K.data):e.texImage2D(i.TEXTURE_2D,pt,nt,K.width,K.height,0,Mt,F,K.data);C.generateMipmaps=!1}else gt?(St&&e.texStorage2D(i.TEXTURE_2D,se,nt,tt.width,tt.height),Gt&&st(C,tt,Mt,F)):e.texImage2D(i.TEXTURE_2D,0,nt,tt.width,tt.height,0,Mt,F,tt.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){gt&&St&&e.texStorage3D(i.TEXTURE_2D_ARRAY,se,nt,bt[0].width,bt[0].height,tt.depth);for(let pt=0,Xt=bt.length;pt<Xt;pt++)if(K=bt[pt],C.format!==Ye)if(Mt!==null)if(gt){if(Gt)if(C.layerUpdates.size>0){let re=Lf(K.width,K.height,C.format,C.type);for(let Et of C.layerUpdates){let Ee=K.data.subarray(Et*re/K.data.BYTES_PER_ELEMENT,(Et+1)*re/K.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,Et,K.width,K.height,1,Mt,Ee)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,K.width,K.height,tt.depth,Mt,K.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pt,nt,K.width,K.height,tt.depth,0,K.data,0,0);else qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else gt?Gt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,K.width,K.height,tt.depth,Mt,F,K.data):e.texImage3D(i.TEXTURE_2D_ARRAY,pt,nt,K.width,K.height,tt.depth,0,Mt,F,K.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{gt&&St&&e.texStorage2D(i.TEXTURE_2D,se,nt,bt[0].width,bt[0].height);for(let pt=0,Xt=bt.length;pt<Xt;pt++)K=bt[pt],C.format!==Ye?Mt!==null?gt?Gt&&e.compressedTexSubImage2D(i.TEXTURE_2D,pt,0,0,K.width,K.height,Mt,K.data):e.compressedTexImage2D(i.TEXTURE_2D,pt,nt,K.width,K.height,0,K.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):gt?Gt&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,K.width,K.height,Mt,F,K.data):e.texImage2D(i.TEXTURE_2D,pt,nt,K.width,K.height,0,Mt,F,K.data)}else if(C.isDataArrayTexture)if(gt){if(St&&e.texStorage3D(i.TEXTURE_2D_ARRAY,se,nt,tt.width,tt.height,tt.depth),Gt)if(C.layerUpdates.size>0){let pt=Lf(tt.width,tt.height,C.format,C.type);for(let Xt of C.layerUpdates){let re=tt.data.subarray(Xt*pt/tt.data.BYTES_PER_ELEMENT,(Xt+1)*pt/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Xt,tt.width,tt.height,1,Mt,F,re)}C.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,Mt,F,tt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,nt,tt.width,tt.height,tt.depth,0,Mt,F,tt.data);else if(C.isData3DTexture)gt?(St&&e.texStorage3D(i.TEXTURE_3D,se,nt,tt.width,tt.height,tt.depth),Gt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,Mt,F,tt.data)):e.texImage3D(i.TEXTURE_3D,0,nt,tt.width,tt.height,tt.depth,0,Mt,F,tt.data);else if(C.isFramebufferTexture){if(St)if(gt)e.texStorage2D(i.TEXTURE_2D,se,nt,tt.width,tt.height);else{let pt=tt.width,Xt=tt.height;for(let re=0;re<se;re++)e.texImage2D(i.TEXTURE_2D,re,nt,pt,Xt,0,Mt,F,null),pt>>=1,Xt>>=1}}else if(C.isHTMLTexture){if("texElementImage2D"in i){let pt=i.canvas;if(pt.hasAttribute("layoutsubtree")||pt.setAttribute("layoutsubtree","true"),tt.parentNode!==pt){pt.appendChild(tt),f.add(C),pt.onpaint=Xt=>{let re=Xt.changedElements;for(let Et of f)re.includes(Et.image)&&(Et.needsUpdate=!0)},pt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,tt);else{let re=i.RGBA,Et=i.RGBA,Ee=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,re,Et,Ee,tt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(bt.length>0){if(gt&&St){let pt=Jt(bt[0]);e.texStorage2D(i.TEXTURE_2D,se,nt,pt.width,pt.height)}for(let pt=0,Xt=bt.length;pt<Xt;pt++)K=bt[pt],gt?Gt&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,Mt,F,K):e.texImage2D(i.TEXTURE_2D,pt,nt,Mt,F,K);C.generateMipmaps=!1}else if(gt){if(St){let pt=Jt(tt);e.texStorage2D(i.TEXTURE_2D,se,nt,pt.width,pt.height)}Gt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Mt,F,tt)}else e.texImage2D(i.TEXTURE_2D,0,nt,Mt,F,tt);m(C)&&C.mipmapsAutoUpdate===!0&&h(ft),wt.__version=vt.version,C.onUpdate&&C.onUpdate(C)}N.__version=C.version}function lt(N,C,X){if(C.image.length!==6)return;let ft=Dt(N,C),it=C.source;e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+X);let vt=n.get(it);if(it.version!==vt.__version||ft===!0){e.activeTexture(i.TEXTURE0+X);let wt=ce.getPrimaries(ce.workingColorSpace),j=C.colorSpace===Bi?null:ce.getPrimaries(C.colorSpace),tt=C.colorSpace===Bi||wt===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let Mt=C.isCompressedTexture||C.image[0].isCompressedTexture,F=C.image[0]&&C.image[0].isDataTexture,nt=[];for(let Et=0;Et<6;Et++)!Mt&&!F?nt[Et]=S(C.image[Et],!0,r.maxCubemapSize):nt[Et]=F?C.image[Et].image:C.image[Et],nt[Et]=Wt(C,nt[Et]);let K=nt[0],bt=s.convert(C.format,C.colorSpace),gt=s.convert(C.type),St=d(C.internalFormat,bt,gt,C.normalized,C.colorSpace),Gt=C.isVideoTexture!==!0,se=vt.__version===void 0||ft===!0,pt=it.dataReady,Xt=b(C,K);Ht(i.TEXTURE_CUBE_MAP,C);let re;if(C.isDepthTexture){if(St=T(C.format===Ui,C.type),se)if(Gt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,St,K.width,K.height);else for(let Et=0;Et<6;Et++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,St,K.width,K.height,0,bt,gt,null)}else if(Mt){Gt&&se&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Xt,St,K.width,K.height);for(let Et=0;Et<6;Et++){re=nt[Et].mipmaps;for(let Ee=0;Ee<re.length;Ee++){let je=re[Ee];C.format!==Ye?bt!==null?Gt?pt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Ee,0,0,je.width,je.height,bt,je.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Ee,St,je.width,je.height,0,je.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Gt?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Ee,0,0,je.width,je.height,bt,gt,je.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Ee,St,je.width,je.height,0,bt,gt,je.data)}}}else{if(re=C.mipmaps,Gt&&se){re.length>0&&Xt++;let Et=Jt(nt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Xt,St,Et.width,Et.height)}for(let Et=0;Et<6;Et++)if(F){Gt?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,nt[Et].width,nt[Et].height,bt,gt,nt[Et].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,St,nt[Et].width,nt[Et].height,0,bt,gt,nt[Et].data);for(let Ee=0;Ee<re.length;Ee++){let Gi=re[Ee].image[Et].image;Gt?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Ee+1,0,0,Gi.width,Gi.height,bt,gt,Gi.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Ee+1,St,Gi.width,Gi.height,0,bt,gt,Gi.data)}}else{Gt?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,bt,gt,nt[Et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,St,bt,gt,nt[Et]);for(let Ee=0;Ee<re.length;Ee++){let je=re[Ee];Gt?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Ee+1,0,0,bt,gt,je.image[Et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Ee+1,St,bt,gt,je.image[Et])}}}m(C)&&C.mipmapsAutoUpdate===!0&&h(i.TEXTURE_CUBE_MAP),vt.__version=it.version,C.onUpdate&&C.onUpdate(C)}N.__version=C.version}function _t(N,C,X,ft,it,vt){let wt=s.convert(X.format,X.colorSpace),j=s.convert(X.type),tt=d(X.internalFormat,wt,j,X.normalized,X.colorSpace),Mt=n.get(C),F=n.get(X);if(F.__renderTarget=C,!Mt.__hasExternalTextures){let nt=Math.max(1,C.width>>vt),K=Math.max(1,C.height>>vt);it===i.TEXTURE_3D||it===i.TEXTURE_2D_ARRAY?e.texImage3D(it,vt,tt,nt,K,C.depth,0,wt,j,null):e.texImage2D(it,vt,tt,nt,K,0,wt,j,null)}e.bindFramebuffer(i.FRAMEBUFFER,N),ct(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ft,it,F.__webglTexture,0,Yt(C)):(it===i.TEXTURE_2D||it>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ft,it,F.__webglTexture,vt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Pt(N,C,X){if(i.bindRenderbuffer(i.RENDERBUFFER,N),C.depthBuffer){let ft=C.depthTexture,it=ft&&ft.isDepthTexture?ft.type:null,vt=T(C.stencilBuffer,it),wt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ct(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Yt(C),vt,C.width,C.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,Yt(C),vt,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,vt,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,wt,i.RENDERBUFFER,N)}else{let ft=C.textures;for(let it=0;it<ft.length;it++){let vt=ft[it],wt=s.convert(vt.format,vt.colorSpace),j=s.convert(vt.type),tt=d(vt.internalFormat,wt,j,vt.normalized,vt.colorSpace);ct(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Yt(C),tt,C.width,C.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,Yt(C),tt,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,tt,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function xt(N,C,X){let ft=C.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,N),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let it=n.get(C.depthTexture);it.__renderTarget=C;let vt=ft?C.depthTexture.image[0]:C.depthTexture.image;(!it.__webglTexture||vt.width!==C.width||vt.height!==C.height)&&(vt.width=C.width,vt.height=C.height,C.depthTexture.needsUpdate=!0),ft?at(C.depthTexture,0):et(C.depthTexture,0);let wt=it.__webglTexture,j=Yt(C),tt=ft?i.TEXTURE_CUBE_MAP_POSITIVE_X+X:i.TEXTURE_2D,Mt=C.depthTexture.format===Ui?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(C.depthTexture.format===Ii)ct(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Mt,tt,wt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,Mt,tt,wt,0);else if(C.depthTexture.format===Ui)ct(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Mt,tt,wt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,Mt,tt,wt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ot(N){let C=n.get(N),X=N.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==N.depthTexture){let ft=N.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),ft){let it=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,ft.removeEventListener("dispose",it)};ft.addEventListener("dispose",it),C.__depthDisposeCallback=it}C.__boundDepthTexture=ft}if(N.depthTexture&&!C.__autoAllocateDepthBuffer)if(X)for(let ft=0;ft<6;ft++)xt(C.__webglFramebuffer[ft],N,ft);else N.texture.mipmaps.length>0?xt(C.__webglFramebuffer[0],N,0):xt(C.__webglFramebuffer,N,0);else if(X){C.__webglDepthbuffer=[];for(let ft=0;ft<6;ft++)if(e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[ft]),C.__webglDepthbuffer[ft]===void 0)C.__webglDepthbuffer[ft]=i.createRenderbuffer(),Pt(C.__webglDepthbuffer[ft],N,!1);else{let it=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=C.__webglDepthbuffer[ft];i.bindRenderbuffer(i.RENDERBUFFER,vt),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,vt)}}else if(N.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),Pt(C.__webglDepthbuffer,N,!1);else{let it=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,vt),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,vt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function zt(N,C,X){let ft=n.get(N);C!==void 0&&_t(ft.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&Ot(N)}function kt(N){let C=N.texture,X=n.get(N),ft=n.get(C);N.addEventListener("dispose",R),A(N);let it=N.textures,vt=N.isWebGLCubeRenderTarget===!0,wt=it.length>1;if(wt||(ft.__webglTexture===void 0&&(ft.__webglTexture=i.createTexture()),ft.__version=C.version,o.memory.textures++),vt){X.__webglFramebuffer=[];for(let j=0;j<6;j++)if(C.mipmaps.length>0){X.__webglFramebuffer[j]=[];for(let tt=0;tt<C.mipmaps.length;tt++)X.__webglFramebuffer[j][tt]=i.createFramebuffer()}else X.__webglFramebuffer[j]=i.createFramebuffer()}else{if(C.mipmaps.length>0){X.__webglFramebuffer=[];for(let j=0;j<C.mipmaps.length;j++)X.__webglFramebuffer[j]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(wt)for(let j=0,tt=it.length;j<tt;j++){let Mt=n.get(it[j]);Mt.__webglTexture===void 0&&(Mt.__webglTexture=i.createTexture(),o.memory.textures++)}if(N.samples>0&&ct(N)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let j=0;j<it.length;j++){let tt=it[j];X.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[j]);let Mt=s.convert(tt.format,tt.colorSpace),F=s.convert(tt.type),nt=d(tt.internalFormat,Mt,F,tt.normalized,tt.colorSpace,N.isXRRenderTarget===!0),K=Yt(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,nt,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,X.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),Pt(X.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(vt){e.bindTexture(i.TEXTURE_CUBE_MAP,ft.__webglTexture),Ht(i.TEXTURE_CUBE_MAP,C);for(let j=0;j<6;j++)if(C.mipmaps.length>0)for(let tt=0;tt<C.mipmaps.length;tt++)_t(X.__webglFramebuffer[j][tt],N,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,tt);else _t(X.__webglFramebuffer[j],N,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);m(C)?h(i.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}else if(wt){for(let j=0,tt=it.length;j<tt;j++){let Mt=it[j],F=n.get(Mt),nt=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(nt=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(nt,F.__webglTexture),Ht(nt,Mt),_t(X.__webglFramebuffer,N,Mt,i.COLOR_ATTACHMENT0+j,nt,0),m(Mt)&&h(nt)}e.unbindTexture()}else{let j=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(j=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(j,ft.__webglTexture),Ht(j,C),C.mipmaps.length>0)for(let tt=0;tt<C.mipmaps.length;tt++)_t(X.__webglFramebuffer[tt],N,C,i.COLOR_ATTACHMENT0,j,tt);else _t(X.__webglFramebuffer,N,C,i.COLOR_ATTACHMENT0,j,0);m(C)?h(j):C.mipmaps.length>0&&i.texParameteri(j,i.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}N.depthBuffer&&Ot(N)}function z(N){let C=N.textures;for(let X=0,ft=C.length;X<ft;X++){let it=C[X];if(m(it)&&it.mipmapsAutoUpdate===!0){let vt=v(N),wt=n.get(it).__webglTexture;e.bindTexture(vt,wt),h(vt),e.unbindTexture()}}}let te=[];function Nt(N){if(N.samples>0){if(ct(N)===!1){let C=N.textures,X=N.width,ft=N.height,it=i.COLOR_BUFFER_BIT,vt=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=n.get(N),j=C.length>1;if(j)for(let Mt=0;Mt<C.length;Mt++)e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let Mt=0;Mt<C.length;Mt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(it|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(it|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,wt.__webglColorRenderbuffer[Mt]);let F=n.get(C[Mt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,F,0)}i.blitFramebuffer(0,0,X,ft,0,0,X,ft,it,i.NEAREST),c===!0&&(te.length=0,te.push(i.COLOR_ATTACHMENT0+Mt),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&te.push(vt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,te))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let Mt=0;Mt<C.length;Mt++){e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,wt.__webglColorRenderbuffer[Mt]);let F=n.get(C[Mt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,F,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&c){let C=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function Yt(N){return Math.min(r.maxSamples,N.samples)}function ct(N){let C=n.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function jt(N){let C=o.render.frame;u.get(N)!==C&&(u.set(N,C),N.update())}function Wt(N,C){let X=N.colorSpace,ft=N.format,it=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||X!==Ao&&X!==Bi&&(ce.getTransfer(X)===Te?(ft!==Ye||it!==rn)&&qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$t("WebGLTextures: Unsupported texture color space:",X)),C}function Jt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(l.width=N.naturalWidth||N.width,l.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(l.width=N.displayWidth,l.height=N.displayHeight):(l.width=N.width,l.height=N.height),l}this.allocateTextureUnit=ut,this.resetTextureUnits=Z,this.getTextureUnits=q,this.setTextureUnits=ot,this.setTexture2D=et,this.setTexture2DArray=dt,this.setTexture3D=mt,this.setTextureCube=at,this.rebindTextures=zt,this.setupRenderTarget=kt,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=Nt,this.setupDepthRenderbuffer=Ot,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=ct,this.dispose=U}function TT(i,t){function e(n,r=Bi){let s,o=ce.getTransfer(r);if(n===rn)return i.UNSIGNED_BYTE;if(n===Cl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Pl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===_f)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===xf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Us)return i.BYTE;if(n===na)return i.SHORT;if(n===nr)return i.UNSIGNED_SHORT;if(n===Ni)return i.INT;if(n===Ze)return i.UNSIGNED_INT;if(n===ke)return i.FLOAT;if(n===jn)return i.HALF_FLOAT;if(n===yf)return i.ALPHA;if(n===vf)return i.RGB;if(n===Ye)return i.RGBA;if(n===Ii)return i.DEPTH_COMPONENT;if(n===Ui)return i.DEPTH_STENCIL;if(n===Bs)return i.RED;if(n===Pr)return i.RED_INTEGER;if(n===mi)return i.RG;if(n===ir)return i.RG_INTEGER;if(n===rr)return i.RGBA_INTEGER;if(n===ia||n===ra||n===sa||n===oa)if(o===Te)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===ia)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ra)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===sa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===oa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===ia)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ra)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===sa)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===oa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Dl||n===Ll||n===Nl||n===Ul)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Dl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ll)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Nl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ul)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Bl||n===Fl||n===Ol||n===zl||n===Vl||n===aa||n===kl)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Bl||n===Fl)return o===Te?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Ol)return o===Te?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===zl)return s.COMPRESSED_R11_EAC;if(n===Vl)return s.COMPRESSED_SIGNED_R11_EAC;if(n===aa)return s.COMPRESSED_RG11_EAC;if(n===kl)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Gl||n===Hl||n===Wl||n===Xl||n===ql||n===Yl||n===Zl||n===Jl||n===$l||n===Kl||n===jl||n===Ql||n===th||n===eh)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Gl)return o===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Hl)return o===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Wl)return o===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Xl)return o===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ql)return o===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Yl)return o===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Zl)return o===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Jl)return o===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===$l)return o===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Kl)return o===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===jl)return o===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ql)return o===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===th)return o===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===eh)return o===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===nh||n===ih||n===rh)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===nh)return o===Te?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ih)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===rh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===sh||n===oh||n===ca||n===ah)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===sh)return s.COMPRESSED_RED_RGTC1_EXT;if(n===oh)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ca)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ah)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Cr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var wT=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,AT=`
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

}`,Gf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Fo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new di({vertexShader:wT,fragmentShader:AT,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new _e(new Rs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Hf=class extends $n{constructor(t,e){super();let n=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,u=null,f=null,p=null,g=null,_=null,M=typeof XRWebGLBinding<"u",x=new Gf,y={},S=e.getContextAttributes(),m=null,h=null,v=[],d=[],T=new Q,b=null,A=null,w=new pn;w.viewport=new de;let E=new pn;E.viewport=new de;let R=[w,E],I=new vl,L=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let et=v[G];return et===void 0&&(et=new xs,v[G]=et),et.getTargetRaySpace()},this.getControllerGrip=function(G){let et=v[G];return et===void 0&&(et=new xs,v[G]=et),et.getGripSpace()},this.getHand=function(G){let et=v[G];return et===void 0&&(et=new xs,v[G]=et),et.getHandSpace()};function O(G){let et=d.indexOf(G.inputSource);if(et===-1)return;let dt=v[et];dt!==void 0&&(dt.update(G.inputSource,G.frame,l||o),dt.dispatchEvent({type:G.type,data:G.inputSource}))}function B(){r.removeEventListener("select",O),r.removeEventListener("selectstart",O),r.removeEventListener("selectend",O),r.removeEventListener("squeeze",O),r.removeEventListener("squeezestart",O),r.removeEventListener("squeezeend",O),r.removeEventListener("end",B),r.removeEventListener("inputsourceschange",H);for(let G=0;G<v.length;G++){let et=d[G];et!==null&&(d[G]=null,v[G].disconnect(et))}L=null,U=null,x.reset();for(let G in y)delete y[G];if(t.setRenderTarget(m),g=null,p=null,f=null,r=null,h=null,ut.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(T.width,T.height,!1),A!==null){let G=A.camera;G.fov=A.fov,G.zoom=A.zoom,G.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){s=G,n.isPresenting===!0&&qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){a=G,n.isPresenting===!0&&qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(G){l=G},this.getBaseLayer=function(){return p!==null?p:g},this.getBinding=function(){return f===null&&M&&(f=new XRWebGLBinding(r,e)),f},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(G){if(r=G,r!==null){if(m=t.getRenderTarget(),r.addEventListener("select",O),r.addEventListener("selectstart",O),r.addEventListener("selectend",O),r.addEventListener("squeeze",O),r.addEventListener("squeezestart",O),r.addEventListener("squeezeend",O),r.addEventListener("end",B),r.addEventListener("inputsourceschange",H),S.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(T),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let dt=null,mt=null,at=null;S.depth&&(at=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,dt=S.stencil?Ui:Ii,mt=S.stencil?Cr:Ze);let ht={colorFormat:e.RGBA8,depthFormat:at,scaleFactor:s};f=this.getBinding(),p=f.createProjectionLayer(ht),r.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),h=new Pn(p.textureWidth,p.textureHeight,{format:Ye,type:rn,depthTexture:new Pi(p.textureWidth,p.textureHeight,mt,void 0,void 0,void 0,void 0,void 0,void 0,dt),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let dt={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:s};g=new XRWebGLLayer(r,e,dt),r.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),h=new Pn(g.framebufferWidth,g.framebufferHeight,{format:Ye,type:rn,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}h.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),ut.setContext(r),ut.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function H(G){for(let et=0;et<G.removed.length;et++){let dt=G.removed[et],mt=d.indexOf(dt);mt>=0&&(d[mt]=null,v[mt].disconnect(dt))}for(let et=0;et<G.added.length;et++){let dt=G.added[et],mt=d.indexOf(dt);if(mt===-1){for(let ht=0;ht<v.length;ht++)if(ht>=d.length){d.push(dt),mt=ht;break}else if(d[ht]===null){d[ht]=dt,mt=ht;break}if(mt===-1)break}let at=v[mt];at&&at.connect(dt)}}function k(G,et){et===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(et.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(r===null)return;let et=G.near,dt=G.far;x.texture!==null&&(x.depthNear>0&&(et=x.depthNear),x.depthFar>0&&(dt=x.depthFar)),I.near=E.near=w.near=et,I.far=E.far=w.far=dt,(L!==I.near||U!==I.far)&&(r.updateRenderState({depthNear:I.near,depthFar:I.far}),L=I.near,U=I.far),I.layers.mask=G.layers.mask|6,w.layers.mask=I.layers.mask&-5,E.layers.mask=I.layers.mask&-3;let mt=G.parent,at=I.cameras;k(I,mt);for(let ht=0;ht<at.length;ht++)k(at[ht],mt);I.projectionMatrix.copy(w.projectionMatrix),I.projectionMatrixInverse.copy(w.projectionMatrixInverse),A===null&&G.isPerspectiveCamera&&(A={camera:G,fov:G.fov,zoom:G.zoom}),Z(G,I,mt)};function Z(G,et,dt){dt===null?G.matrix.copy(et.matrixWorld):(G.matrix.copy(dt.matrixWorld),G.matrix.invert(),G.matrix.multiply(et.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(et.projectionMatrix),G.projectionMatrixInverse.copy(et.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=ms*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(p===null&&g===null))return c},this.setFoveation=function(G){c=G,p!==null&&(p.fixedFoveation=G),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=G)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(I)},this.getCameraTexture=function(G){return y[G]};let q=null;function ot(G,et){if(u=et.getViewerPose(l||o),_=et,u!==null){let dt=u.views;g!==null&&(t.setRenderTargetFramebuffer(h,g.framebuffer),t.setRenderTarget(h));let mt=!1;dt.length!==I.cameras.length&&(I.cameras.length=0,mt=!0);for(let yt=0;yt<dt.length;yt++){let Ht=dt[yt],Dt=null;if(g!==null)Dt=g.getViewport(Ht);else{let st=f.getViewSubImage(p,Ht);Dt=st.viewport,yt===0&&(t.setRenderTargetTextures(h,st.colorTexture,st.depthStencilTexture),t.setRenderTarget(h))}let J=R[yt];J===void 0&&(J=new pn,J.layers.enable(yt),J.viewport=new de,R[yt]=J),J.matrix.fromArray(Ht.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(Ht.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(Dt.x,Dt.y,Dt.width,Dt.height),yt===0&&(I.matrix.copy(J.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),mt===!0&&I.cameras.push(J)}let at=r.enabledFeatures;if(at&&at.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&M){f=n.getBinding();let yt=f.getDepthInformation(dt[0]);yt&&yt.isValid&&yt.texture&&x.init(yt,r.renderState)}if(at&&at.includes("camera-access")&&M){t.state.unbindTexture(),f=n.getBinding();for(let yt=0;yt<dt.length;yt++){let Ht=dt[yt].camera;if(Ht){let Dt=y[Ht];Dt||(Dt=new Fo,y[Ht]=Dt);let J=f.getCameraImage(Ht);Dt.sourceTexture=J}}}}for(let dt=0;dt<v.length;dt++){let mt=d[dt],at=v[dt];mt!==null&&at!==void 0&&at.update(mt,et,l||o)}q&&q(G,et),et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:et}),_=null}let ut=new Ig;ut.setAnimationLoop(ot),this.setAnimationLoop=function(G){q=G},this.dispose=function(){}}},ET=new Ct,zg=new Zt;zg.set(-1,0,0,0,1,0,0,0,1);function RT(i,t){function e(x,y){x.matrixAutoUpdate===!0&&x.updateMatrix(),y.value.copy(x.matrix)}function n(x,y){y.color.getRGB(x.fogColor.value,Cf(i)),y.isFog?(x.fogNear.value=y.near,x.fogFar.value=y.far):y.isFogExp2&&(x.fogDensity.value=y.density)}function r(x,y,S,m,h){y.isNodeMaterial?y.uniformsNeedUpdate=!1:y.isMeshBasicMaterial?s(x,y):y.isMeshLambertMaterial?(s(x,y),y.envMap&&(x.envMapIntensity.value=y.envMapIntensity)):y.isMeshToonMaterial?(s(x,y),f(x,y)):y.isMeshPhongMaterial?(s(x,y),u(x,y),y.envMap&&(x.envMapIntensity.value=y.envMapIntensity)):y.isMeshStandardMaterial?(s(x,y),p(x,y),y.isMeshPhysicalMaterial&&g(x,y,h)):y.isMeshMatcapMaterial?(s(x,y),_(x,y)):y.isMeshDepthMaterial?s(x,y):y.isMeshDistanceMaterial?(s(x,y),M(x,y)):y.isMeshNormalMaterial?s(x,y):y.isLineBasicMaterial?(o(x,y),y.isLineDashedMaterial&&a(x,y)):y.isPointsMaterial?c(x,y,S,m):y.isSpriteMaterial?l(x,y):y.isShadowMaterial?(x.color.value.copy(y.color),x.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function s(x,y){x.opacity.value=y.opacity,y.color&&x.diffuse.value.copy(y.color),y.emissive&&x.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(x.map.value=y.map,e(y.map,x.mapTransform)),y.alphaMap&&(x.alphaMap.value=y.alphaMap,e(y.alphaMap,x.alphaMapTransform)),y.bumpMap&&(x.bumpMap.value=y.bumpMap,e(y.bumpMap,x.bumpMapTransform),x.bumpScale.value=y.bumpScale,y.side===Ve&&(x.bumpScale.value*=-1)),y.normalMap&&(x.normalMap.value=y.normalMap,e(y.normalMap,x.normalMapTransform),x.normalScale.value.copy(y.normalScale),y.side===Ve&&x.normalScale.value.negate()),y.displacementMap&&(x.displacementMap.value=y.displacementMap,e(y.displacementMap,x.displacementMapTransform),x.displacementScale.value=y.displacementScale,x.displacementBias.value=y.displacementBias),y.emissiveMap&&(x.emissiveMap.value=y.emissiveMap,e(y.emissiveMap,x.emissiveMapTransform)),y.specularMap&&(x.specularMap.value=y.specularMap,e(y.specularMap,x.specularMapTransform)),y.alphaTest>0&&(x.alphaTest.value=y.alphaTest);let S=t.get(y),m=S.envMap,h=S.envMapRotation;m&&(x.envMap.value=m,x.envMapRotation.value.setFromMatrix4(ET.makeRotationFromEuler(h)).transpose(),m.isCubeTexture&&m.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(zg),x.reflectivity.value=y.reflectivity,x.ior.value=y.ior,x.refractionRatio.value=y.refractionRatio),y.lightMap&&(x.lightMap.value=y.lightMap,x.lightMapIntensity.value=y.lightMapIntensity,e(y.lightMap,x.lightMapTransform)),y.aoMap&&(x.aoMap.value=y.aoMap,x.aoMapIntensity.value=y.aoMapIntensity,e(y.aoMap,x.aoMapTransform))}function o(x,y){x.diffuse.value.copy(y.color),x.opacity.value=y.opacity,y.map&&(x.map.value=y.map,e(y.map,x.mapTransform))}function a(x,y){x.dashSize.value=y.dashSize,x.totalSize.value=y.dashSize+y.gapSize,x.scale.value=y.scale}function c(x,y,S,m){x.diffuse.value.copy(y.color),x.opacity.value=y.opacity,x.size.value=y.size*S,x.scale.value=m*.5,y.map&&(x.map.value=y.map,e(y.map,x.uvTransform)),y.alphaMap&&(x.alphaMap.value=y.alphaMap,e(y.alphaMap,x.alphaMapTransform)),y.alphaTest>0&&(x.alphaTest.value=y.alphaTest)}function l(x,y){x.diffuse.value.copy(y.color),x.opacity.value=y.opacity,x.rotation.value=y.rotation,y.map&&(x.map.value=y.map,e(y.map,x.mapTransform)),y.alphaMap&&(x.alphaMap.value=y.alphaMap,e(y.alphaMap,x.alphaMapTransform)),y.alphaTest>0&&(x.alphaTest.value=y.alphaTest)}function u(x,y){x.specular.value.copy(y.specular),x.shininess.value=Math.max(y.shininess,1e-4)}function f(x,y){y.gradientMap&&(x.gradientMap.value=y.gradientMap)}function p(x,y){x.metalness.value=y.metalness,y.metalnessMap&&(x.metalnessMap.value=y.metalnessMap,e(y.metalnessMap,x.metalnessMapTransform)),x.roughness.value=y.roughness,y.roughnessMap&&(x.roughnessMap.value=y.roughnessMap,e(y.roughnessMap,x.roughnessMapTransform)),y.envMap&&(x.envMapIntensity.value=y.envMapIntensity)}function g(x,y,S){x.ior.value=y.ior,y.diffuseRoughness>0&&(x.diffuseRoughness.value=y.diffuseRoughness,y.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=y.diffuseRoughnessMap,e(y.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),y.sheen>0&&(x.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),x.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(x.sheenColorMap.value=y.sheenColorMap,e(y.sheenColorMap,x.sheenColorMapTransform)),y.sheenRoughnessMap&&(x.sheenRoughnessMap.value=y.sheenRoughnessMap,e(y.sheenRoughnessMap,x.sheenRoughnessMapTransform))),y.clearcoat>0&&(x.clearcoat.value=y.clearcoat,x.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(x.clearcoatMap.value=y.clearcoatMap,e(y.clearcoatMap,x.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,e(y.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(x.clearcoatNormalMap.value=y.clearcoatNormalMap,e(y.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===Ve&&x.clearcoatNormalScale.value.negate())),y.dispersion>0&&(x.dispersion.value=y.dispersion),y.retroreflectivity>0&&(x.retroreflectivity.value=y.retroreflectivity),y.iridescence>0&&(x.iridescence.value=y.iridescence,x.iridescenceIOR.value=y.iridescenceIOR,x.iridescenceThicknessMinimum.value=y.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=y.iridescenceThicknessMaximum,y.iridescenceMap&&(x.iridescenceMap.value=y.iridescenceMap,e(y.iridescenceMap,x.iridescenceMapTransform)),y.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=y.iridescenceThicknessMap,e(y.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),y.transmission>0&&(x.transmission.value=y.transmission,x.transmissionSamplerMap.value=S.texture,x.transmissionSamplerSize.value.set(S.width,S.height),y.transmissionMap&&(x.transmissionMap.value=y.transmissionMap,e(y.transmissionMap,x.transmissionMapTransform)),x.thickness.value=y.thickness,y.thicknessMap&&(x.thicknessMap.value=y.thicknessMap,e(y.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=y.attenuationDistance,x.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(x.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(x.anisotropyMap.value=y.anisotropyMap,e(y.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=y.specularIntensity,x.specularColor.value.copy(y.specularColor),y.specularColorMap&&(x.specularColorMap.value=y.specularColorMap,e(y.specularColorMap,x.specularColorMapTransform)),y.specularIntensityMap&&(x.specularIntensityMap.value=y.specularIntensityMap,e(y.specularIntensityMap,x.specularIntensityMapTransform))}function _(x,y){y.matcap&&(x.matcap.value=y.matcap)}function M(x,y){let S=t.get(y).light;x.referencePosition.value.setFromMatrixPosition(S.matrixWorld),x.nearDistance.value=S.shadow.camera.near,x.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function IT(i,t,e,n){let r={},s={};function o(S,m){let h=m.program;n.uniformBlockBinding(S,h,r[S.id])}function a(S,m){let h=r[S.id];h===void 0&&(_(S),h=c(S),r[S.id]=h,S.addEventListener("dispose",x));let v=m.program;n.updateUBOMapping(S,v);let d=t.render.frame;s[S.id]!==d&&(l(S),s[S.id]=d)}function c(S){let m=i.createBuffer(),h=S.__size,v=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,m),i.bufferData(i.UNIFORM_BUFFER,h,v),i.bindBuffer(i.UNIFORM_BUFFER,null),m}function l(S){let m=r[S.id],h=S.uniforms,v=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,m);for(let d=0,T=h.length;d<T;d++){let b=h[d];if(Array.isArray(b))for(let A=0,w=b.length;A<w;A++)u(b[A],d,A,v);else u(b,d,0,v)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(S,m,h,v){if(p(S,m,h,v)===!0){let d=S.__offset,T=S.value;if(Array.isArray(T)){let b=0;for(let A=0;A<T.length;A++){let w=T[A],E=M(w,!0);f(w,S.__data,b),b+=E.storage/Float32Array.BYTES_PER_ELEMENT}}else f(T,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,d,S.__data)}}function f(S,m,h){typeof S=="number"||typeof S=="boolean"?m[h]=S:S.isMatrix3?(m[h]=S.elements[0],m[h+1]=S.elements[1],m[h+2]=S.elements[2],m[h+3]=0,m[h+4]=S.elements[3],m[h+5]=S.elements[4],m[h+6]=S.elements[5],m[h+7]=0,m[h+8]=S.elements[6],m[h+9]=S.elements[7],m[h+10]=S.elements[8],m[h+11]=0):ArrayBuffer.isView(S)?m.set(S.subarray(0,m.length-h),h):S.toArray(m,h)}function p(S,m,h,v){let d=S.value,T=m+"_"+h;if(Array.isArray(d)){v[T]===void 0&&(v[T]=[]);let b=v[T],A=!1;for(let w=0;w<d.length;w++)g(d[w],b,w)===!0&&(A=!0);return A}return g(d,v,T)}function g(S,m,h){if(m[h]===void 0)return typeof S=="number"||typeof S=="boolean"?m[h]=S:ArrayBuffer.isView(S)?m[h]=S.slice():m[h]=S.clone(),!0;{let v=m[h];if(typeof S=="number"||typeof S=="boolean"){if(v!==S)return m[h]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(v.equals(S)===!1)return v.copy(S),!0}}return!1}function _(S){let m=S.uniforms,h=0,v=16;for(let T=0,b=m.length;T<b;T++){let A=Array.isArray(m[T])?m[T]:[m[T]];for(let w=0,E=A.length;w<E;w++){let R=A[w],I=Array.isArray(R.value)?R.value:[R.value],L=Array.isArray(m[T])||Array.isArray(R.value),U=h;for(let B=0,H=I.length;B<H;B++){let k=I[B],Z=M(k,L),q=h%v,ot=q%Z.boundary,ut=q+ot;h+=ot,ut!==0&&v-ut<Z.storage&&(h+=v-ut),B===0&&(U=h),h+=Z.storage}let O=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new O((h-U)/Float32Array.BYTES_PER_ELEMENT),R.__offset=U}}let d=h%v;return d>0&&(h+=v-d),S.__size=h,S.__cache={},this}function M(S,m){let h={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(h.boundary=4,h.storage=4):S.isVector2?(h.boundary=8,h.storage=8):S.isVector3||S.isColor?(h.boundary=16,h.storage=12):S.isVector4?(h.boundary=16,h.storage=16):S.isMatrix3?(h.boundary=16,h.storage=48):S.isMatrix4?(h.boundary=16,h.storage=64):S.isTexture?qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(h.boundary=16,h.storage=S.byteLength):qt("WebGLRenderer: Unsupported uniform value type.",S),m===!0&&(h.boundary=16,h.storage=Math.ceil(h.storage/16)*16),h}function x(S){let m=S.target;m.removeEventListener("dispose",x),i.deleteBuffer(r[m.id]),delete r[m.id],delete s[m.id]}function y(){for(let S in r)i.deleteBuffer(r[S]);r={},s={}}return{bind:o,update:a,dispose:y}}var CT=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),gi=null;function PT(){return gi===null&&(gi=new Cn(CT,16,16,mi,jn),gi.name="DFG_LUT",gi.minFilter=mn,gi.magFilter=mn,gi.wrapS=hi,gi.wrapT=hi,gi.generateMipmaps=!1,gi.needsUpdate=!0),gi}var Wf=class{constructor(t={}){let{canvas:e=Zm(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1,outputBufferType:g=rn}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=o;let M=g,x=new Set([rr,ir,Pr]),y=new Set([rn,Ze,nr,Cr,Cl,Pl]),S=new Uint32Array(4),m=new Int32Array(4),h={textures:[],min:[],max:[],resolution:[]},v=null,d=null,T=[],b=[],A=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=pi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,E=!1,R=null,I=null,L=null,U=null;this._outputColorSpace=Mn;let O=0,B=0,H=null,k=-1,Z=null,q=new de,ot=new de,ut=null,G=new Qt(0),et=0,dt=e.width,mt=e.height,at=1,ht=null,Ft=null,yt=new de(0,0,dt,mt),Ht=new de(0,0,dt,mt),Dt=!1,J=new Ci,st=new Do,rt=!1,lt=!1,_t=new Ct,Pt=new D,xt=new de,Ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},zt=!1;function kt(){return H===null?at:1}let z=n;function te(P,V){return e.getContext(P,V)}let Nt,Yt,ct,jt,Wt,Jt,N,C,X,ft,it,vt,wt,j,tt,Mt,F,nt,K,bt,gt,St,Gt;try{let P={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Xt,!1),e.addEventListener("webglcontextrestored",re,!1),e.addEventListener("webglcontextcreationerror",Et,!1),z===null){let V="webgl2";if(z=te(V,P),z===null)throw te(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}se()}catch(P){throw e.removeEventListener("webglcontextlost",Xt,!1),e.removeEventListener("webglcontextrestored",re,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),$t("WebGLRenderer: "+P.message),P}function se(){Nt=new GM(z),Nt.init(),gt=new TT(z,Nt),Yt=new PM(z,Nt,t,gt),ct=new MT(z,Nt),Yt.reversedDepthBuffer&&p&&ct.buffers.depth.setReversed(!0),I=z.createFramebuffer(),L=z.createFramebuffer(),U=z.createFramebuffer(),jt=new XM(z),Wt=new cT,Jt=new bT(z,Nt,ct,Wt,Yt,gt,jt),N=new kM(w),C=new Yy(z),St=new IM(z,C),X=new HM(z,C,jt,St),ft=new YM(z,X,C,St,jt),nt=new qM(z,Yt,Jt),tt=new DM(Wt),it=new aT(w,N,Nt,Yt,St,tt),vt=new RT(w,Wt),wt=new hT,j=new gT(Nt),F=new RM(w,N,ct,ft,_,c),Mt=new ST(w,ft,Yt),Gt=new IT(z,jt,Yt,ct),K=new CM(z,Nt,jt),bt=new WM(z,Nt,jt),jt.programs=it.programs,w.capabilities=Yt,w.extensions=Nt,w.properties=Wt,w.renderLists=wt,w.shadowMap=Mt,w.state=ct,w.info=jt}M!==rn&&(A=new JM(M,e.width,e.height,a,r,s));let pt=new Hf(w,z);this.xr=pt,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let P=Nt.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=Nt.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return at},this.setPixelRatio=function(P){P!==void 0&&(at=P,this.setSize(dt,mt,!1))},this.getSize=function(P){return P.set(dt,mt)},this.setSize=function(P,V,$=!0){if(pt.isPresenting){qt("WebGLRenderer: Can't change size while VR device is presenting.");return}dt=P,mt=V,e.width=Math.floor(P*at),e.height=Math.floor(V*at),$===!0&&(e.style.width=P+"px",e.style.height=V+"px"),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,P,V)},this.getDrawingBufferSize=function(P){return P.set(dt*at,mt*at).floor()},this.setDrawingBufferSize=function(P,V,$){dt=P,mt=V,at=$,e.width=Math.floor(P*$),e.height=Math.floor(V*$),this.setViewport(0,0,P,V)},this.setEffects=function(P){if(M===rn){$t("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let V=0;V<P.length;V++)if(P[V].isOutputPass===!0){qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(q)},this.getViewport=function(P){return P.copy(yt)},this.setViewport=function(P,V,$,W){P.isVector4?yt.set(P.x,P.y,P.z,P.w):yt.set(P,V,$,W),ct.viewport(q.copy(yt).multiplyScalar(kt()).round())},this.getScissor=function(P){return P.copy(Ht)},this.setScissor=function(P,V,$,W){P.isVector4?Ht.set(P.x,P.y,P.z,P.w):Ht.set(P,V,$,W),ct.scissor(ot.copy(Ht).multiplyScalar(kt()).round())},this.getScissorTest=function(){return Dt},this.setScissorTest=function(P){ct.setScissorTest(Dt=P)},this.setOpaqueSort=function(P){ht=P},this.setTransparentSort=function(P){Ft=P},this.getClearColor=function(P){return P.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(P=!0,V=!0,$=!0){let W=0;if(P){let Y=!1;if(H!==null){let At=H.texture.format;Y=x.has(At)}if(Y){let At=H.texture.type,Lt=y.has(At),Tt=F.getClearColor(),It=F.getClearAlpha(),Vt=Tt.r,ee=Tt.g,he=Tt.b;Lt?(S[0]=Vt,S[1]=ee,S[2]=he,S[3]=It,z.clearBufferuiv(z.COLOR,0,S)):(m[0]=Vt,m[1]=ee,m[2]=he,m[3]=It,z.clearBufferiv(z.COLOR,0,m))}else W|=z.COLOR_BUFFER_BIT}V&&(W|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(W|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&z.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),R=P},this.dispose=function(){e.removeEventListener("webglcontextlost",Xt,!1),e.removeEventListener("webglcontextrestored",re,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),F.dispose(),wt.dispose(),j.dispose(),Jt.dispose(),Wt.dispose(),N.dispose(),ft.dispose(),X.dispose(),St.dispose(),Gt.dispose(),it.dispose(),pt.dispose(),pt.removeEventListener("sessionstart",gp),pt.removeEventListener("sessionend",_p),fr.stop()};function Xt(P){P.preventDefault(),wf("WebGLRenderer: Context Lost."),E=!0}function re(){wf("WebGLRenderer: Context Restored."),E=!1;let P=jt.autoReset,V=Mt.enabled,$=Mt.autoUpdate,W=Mt.needsUpdate,Y=Mt.type;se(),jt.autoReset=P,Mt.enabled=V,Mt.autoUpdate=$,Mt.needsUpdate=W,Mt.type=Y}function Et(P){$t("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function Ee(P){let V=P.target;V.removeEventListener("dispose",Ee),je(V)}function je(P){Gi(P),Wt.remove(P)}function Gi(P){let V=Wt.get(P).programs;V!==void 0&&(V.forEach(function($){it.releaseProgram($)}),P.isShaderMaterial&&it.releaseShaderCache(P))}this.renderBufferDirect=function(P,V,$,W,Y,At){V===null&&(V=Ot);let Lt=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,Tt=ox(P,V,$,W,Y);ct.setMaterial(W,Lt);let It=$.index,Vt=1;if(W.wireframe===!0){if(It=X.getWireframeAttribute($),It===void 0)return;Vt=2}let ee=$.drawRange,he=$.attributes.position,Ut=ee.start*Vt,ue=(ee.start+ee.count)*Vt;At!==null&&(Ut=Math.max(Ut,At.start*Vt),ue=Math.min(ue,(At.start+At.count)*Vt)),It!==null?(Ut=Math.max(Ut,0),ue=Math.min(ue,It.count)):he!=null&&(Ut=Math.max(Ut,0),ue=Math.min(ue,he.count));let We=ue-Ut;if(We<0||We===1/0)return;St.setup(Y,W,Tt,$,It);let Ie,Re=K;if(It!==null&&(Ie=C.get(It),Re=bt,Re.setIndex(Ie)),Y.isMesh)W.wireframe===!0?(ct.setLineWidth(W.wireframeLinewidth*kt()),Re.setMode(z.LINES)):Re.setMode(z.TRIANGLES);else if(Y.isLine){let on=W.linewidth;on===void 0&&(on=1),ct.setLineWidth(on*kt()),Y.isLineSegments?Re.setMode(z.LINES):Y.isLineLoop?Re.setMode(z.LINE_LOOP):Re.setMode(z.LINE_STRIP)}else Y.isPoints?Re.setMode(z.POINTS):Y.isSprite&&Re.setMode(z.TRIANGLES);if(Y.isBatchedMesh)if(Nt.get("WEBGL_multi_draw"))Re.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let on=Y._multiDrawStarts,Bt=Y._multiDrawCounts,dn=Y._multiDrawCount,ve=It?C.get(It).bytesPerElement:1,dr=Wt.get(W).currentProgram.getUniforms();for(let an=0;an<dn;an++)dr.setValue(z,"_gl_DrawID",an),Re.render(on[an]/ve,Bt[an])}else if(Y.isInstancedMesh)Re.renderInstances(Ut,We,Y.count);else if($.isInstancedBufferGeometry){let on=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Bt=Math.min($.instanceCount,on);Re.renderInstances(Ut,We,Bt)}else Re.render(Ut,We)};function mp(P,V,$,W){R!==null&&P.isNodeMaterial&&R.setObject(W,P),rt===!0&&tt.setState(P,$,!1),P.transparent===!0&&P.side===_n&&P.forceSinglePass===!1?(P.side=Ve,P.needsUpdate=!0,uo(P,V,W),P.side=Tn,P.needsUpdate=!0,uo(P,V,W),P.side=_n):uo(P,V,W)}this.compile=function(P,V,$=null){$===null&&($=P),R!==null&&R.renderStart(P,V,$),d=j.get($),d.init(V),b.push(d),$.traverseVisible(function(Y){Y.isLight&&Y.layers.test(V.layers)&&(d.pushLight(Y),Y.castShadow&&d.pushShadow(Y))}),P!==$&&P.traverseVisible(function(Y){Y.isLight&&Y.layers.test(V.layers)&&(d.pushLight(Y),Y.castShadow&&d.pushShadow(Y))}),d.setupLights(),R!==null&&R.updateLights(d.state.lightsArray),lt=this.localClippingEnabled,rt=tt.init(this.clippingPlanes,lt),rt===!0&&tt.setGlobalState(this.clippingPlanes,V),R!==null&&Mt.render(d.state.shadowsArray,$,V);let W=new Set;return P.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let At=Y.material;if(At)if(Array.isArray(At))for(let Lt=0;Lt<At.length;Lt++){let Tt=At[Lt];mp(Tt,$,V,Y),W.add(Tt)}else mp(At,$,V,Y),W.add(At)}),d=b.pop(),R!==null&&R.renderEnd(),W},this.compileAsync=function(P,V,$=null){let W=this.compile(P,V,$);return new Promise(Y=>{function At(){if(W.forEach(function(Lt){let It=Wt.get(Lt).currentProgram;(It===void 0||It.isReady())&&W.delete(Lt)}),W.size===0){Y(P);return}setTimeout(At,10)}Nt.get("KHR_parallel_shader_compile")!==null?At():setTimeout(At,10)})};let du=null;function rx(P){du&&du(P)}function gp(){fr.stop()}function _p(){fr.start()}let fr=new Ig;fr.setAnimationLoop(rx),typeof self<"u"&&fr.setContext(self),this.setAnimationLoop=function(P){du=P,pt.setAnimationLoop(P),P===null?fr.stop():fr.start()},pt.addEventListener("sessionstart",gp),pt.addEventListener("sessionend",_p),this.render=function(P,V){if(V!==void 0&&V.isCamera!==!0){$t("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;R!==null&&R.renderStart(P,V);let $=pt.enabled===!0&&pt.isPresenting===!0,W=A!==null&&(H===null||$)&&A.begin(w,H);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(pt.cameraAutoUpdate===!0&&pt.updateCamera(V),V=pt.getCamera()),P.isScene===!0&&P.onBeforeRender(w,P,V,H),d=j.get(P,b.length),d.init(V),d.state.textureUnits=Jt.getTextureUnits(),b.push(d),_t.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?st.setFromArrayCamera(V):J.setFromProjectionMatrix(_t,Vn,V.reversedDepth),lt=this.localClippingEnabled,rt=tt.init(this.clippingPlanes,lt),v=wt.get(P,T.length),v.init(),T.push(v),this.info.render.frame++,pt.enabled===!0&&pt.isPresenting===!0){let Lt=w.xr.getDepthSensingMesh();Lt!==null&&pu(Lt,V,-1/0,w.sortObjects)}pu(P,V,0,w.sortObjects),v.finish(),R!==null&&R.updateLights(d.state.lightsArray),w.sortObjects===!0&&v.sort(ht,Ft),zt=pt.enabled===!1||pt.isPresenting===!1||pt.hasDepthSensing()===!1,zt&&F.addToRenderList(v,P),this.info.autoReset===!0&&this.info.reset(),rt===!0&&tt.beginShadows();let Y=d.state.shadowsArray;if(Mt.render(Y,P,V),rt===!0&&tt.endShadows(),(W&&A.hasRenderPass())===!1){let Lt=v.opaque,Tt=v.transmissive;if(d.setupLights(),V.isArrayCamera){let It=V.cameras;if(Tt.length>0)for(let Vt=0,ee=It.length;Vt<ee;Vt++){let he=It[Vt];yp(Lt,Tt,P,he)}zt&&F.render(P);for(let Vt=0,ee=It.length;Vt<ee;Vt++){let he=It[Vt];xp(v,P,he,he.viewport)}}else Tt.length>0&&yp(Lt,Tt,P,V),zt&&F.render(P),xp(v,P,V)}H!==null&&B===0&&(Jt.updateMultisampleRenderTarget(H),Jt.updateRenderTargetMipmap(H)),W&&A.end(w),P.isScene===!0&&P.onAfterRender(w,P,V),St.resetDefaultState(),k=-1,Z=null,b.pop(),b.length>0?(d=b[b.length-1],Jt.setTextureUnits(d.state.textureUnits),rt===!0&&tt.setGlobalState(w.clippingPlanes,d.state.camera)):d=null,T.pop(),T.length>0?v=T[T.length-1]:v=null,R!==null&&R.renderEnd()};function pu(P,V,$,W){if(P.visible===!1)return;if(P.layers.test(V.layers)){if(P.isGroup)$=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(V);else if(P.isLight)d.pushLight(P),P.castShadow&&d.pushShadow(P);else if(P.isSprite){let Lt=V.isArrayCamera?st:J;if(!P.frustumCulled||P.intersectsFrustum(Lt)){W&&xt.setFromMatrixPosition(P.matrixWorld).applyMatrix4(_t);let Tt=ft.update(P),It=P.material;It.visible&&v.push(P,Tt,It,$,xt.z,null,V)}}else if(P.isMesh||P.isLine||P.isPoints){let Lt=V.isArrayCamera?st:J;if(!P.frustumCulled||P.intersectsFrustum(Lt)){let Tt=ft.update(P),It=P.material;if(W&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),xt.copy(P.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),xt.copy(Tt.boundingSphere.center)),xt.applyMatrix4(P.matrixWorld).applyMatrix4(_t)),Array.isArray(It)){let Vt=Tt.groups;for(let ee=0,he=Vt.length;ee<he;ee++){let Ut=Vt[ee],ue=It[Ut.materialIndex];ue&&ue.visible&&v.push(P,Tt,ue,$,xt.z,Ut,V)}}else It.visible&&v.push(P,Tt,It,$,xt.z,null,V)}}}let At=P.children;for(let Lt=0,Tt=At.length;Lt<Tt;Lt++)pu(At[Lt],V,$,W)}function xp(P,V,$,W){let{opaque:Y,transmissive:At,transparent:Lt}=P;d.setupLightsView($),rt===!0&&tt.setGlobalState(w.clippingPlanes,$),W&&ct.viewport(q.copy(W)),Y.length>0&&Xa(Y,V,$),At.length>0&&Xa(At,V,$),Lt.length>0&&Xa(Lt,V,$),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function yp(P,V,$,W){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(d.state.transmissionRenderTarget[W.id]===void 0){let Ut=Nt.has("EXT_color_buffer_half_float")||Nt.has("EXT_color_buffer_float");d.state.transmissionRenderTarget[W.id]=new Pn(1,1,{generateMipmaps:!0,type:Ut?jn:rn,minFilter:Li,samples:Math.max(4,Yt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ce.workingColorSpace})}let At=d.state.transmissionRenderTarget[W.id],Lt=W.viewport||q;At.setSize(Lt.z*w.transmissionResolutionScale,Lt.w*w.transmissionResolutionScale);let Tt=w.getRenderTarget(),It=w.getActiveCubeFace(),Vt=w.getActiveMipmapLevel();w.setRenderTarget(At),w.getClearColor(G),et=w.getClearAlpha(),et<1&&w.setClearColor(16777215,.5),w.clear(),zt&&F.render($);let ee=w.toneMapping;w.toneMapping=pi;let he=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),d.setupLightsView(W),rt===!0&&tt.setGlobalState(w.clippingPlanes,W),Xa(P,$,W),Jt.updateMultisampleRenderTarget(At),Jt.updateRenderTargetMipmap(At),Nt.has("WEBGL_multisampled_render_to_texture")===!1){let Ut=!1;for(let ue=0,We=V.length;ue<We;ue++){let Ie=V[ue],{object:Re,geometry:on,material:Bt,group:dn}=Ie;if(Bt.side===_n&&Re.layers.test(W.layers)){let ve=Bt.side;Bt.side=Ve,Bt.needsUpdate=!0,vp(Re,$,W,on,Bt,dn),Bt.side=ve,Bt.needsUpdate=!0,Ut=!0}}Ut===!0&&(Jt.updateMultisampleRenderTarget(At),Jt.updateRenderTargetMipmap(At))}w.setRenderTarget(Tt,It,Vt),w.setClearColor(G,et),he!==void 0&&(W.viewport=he),w.toneMapping=ee}function Xa(P,V,$){let W=V.isScene===!0?V.overrideMaterial:null;for(let Y=0,At=P.length;Y<At;Y++){let Lt=P[Y],{object:Tt,geometry:It,group:Vt}=Lt,ee=Lt.material;ee.allowOverride===!0&&W!==null&&(ee=W),Tt.layers.test($.layers)&&vp(Tt,V,$,It,ee,Vt)}}function vp(P,V,$,W,Y,At){R!==null&&Y.isNodeMaterial&&R.setObject(P,Y),P.onBeforeRender(w,V,$,W,Y,At),P.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),Y.onBeforeRender(w,V,$,W,P,At),Y.transparent===!0&&Y.side===_n&&Y.forceSinglePass===!1?(Y.side=Ve,Y.needsUpdate=!0,w.renderBufferDirect($,V,W,Y,P,At),Y.side=Tn,Y.needsUpdate=!0,w.renderBufferDirect($,V,W,Y,P,At),Y.side=_n):w.renderBufferDirect($,V,W,Y,P,At),P.onAfterRender(w,V,$,W,Y,At)}function Sp(P){let V=0;for(let $ of P)$.texture!==null&&V++;return V}function uo(P,V,$){V.isScene!==!0&&(V=Ot);let W=Wt.get(P),Y=d.state.lights,At=d.state.shadowsArray,Lt=Y.state.version,Tt=it.getParameters(P,Y.state,At,V,$,d.state.lightProbeGridArray),It=it.getProgramCacheKey(Tt),Vt=W.programs;W.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?V.environment:null,W.fog=V.fog;let ee=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;W.envMap=N.get(P.envMap||W.environment,ee),W.envMapRotation=W.environment!==null&&P.envMap===null?V.environmentRotation:P.envMapRotation,Vt===void 0&&(P.addEventListener("dispose",Ee),Vt=new Map,W.programs=Vt,W.programVariants=new Map);let he=Vt.get(It);if(he!==void 0){if(W.currentProgram===he&&W.lightsStateVersion===Lt)return bp(P,Tt),he}else Tt.uniforms=it.getUniforms(P),R!==null&&P.isNodeMaterial&&R.build(P,$,Tt),P.onBeforeCompile(Tt,w),he=it.acquireProgram(Tt,It),Vt.set(It,he),W.uniforms=Tt.uniforms;let Ut=W.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Ut.clippingPlanes=tt.uniform),bp(P,Tt),W.needsLights=cx(P),W.lightsStateVersion=Lt,W.needsLights&&(Ut.ambientLightColor.value=Y.state.ambient,Ut.lightProbe.value=Y.state.probe,Ut.sunLights.value=Y.state.sun,Ut.sunLightShadows.value=Y.state.sunShadow,Ut.directionalLights.value=Y.state.directional,Ut.directionalLightShadows.value=Y.state.directionalShadow,Ut.spotLights.value=Y.state.spot,Ut.spotLightShadows.value=Y.state.spotShadow,Ut.rectAreaLights.value=Y.state.rectArea,Ut.ltc_1.value=Y.state.rectAreaLTC1,Ut.ltc_2.value=Y.state.rectAreaLTC2,Ut.pointLights.value=Y.state.point,Ut.pointLightShadows.value=Y.state.pointShadow,Ut.hemisphereLights.value=Y.state.hemi,Ut.sunShadowMatrix.value=Y.state.sunShadowMatrix,Ut.sunShadowCascade.value=Y.state.sunShadowCascade,Ut.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Ut.spotLightMatrix.value=Y.state.spotLightMatrix,Ut.spotLightMap.value=Y.state.spotLightMap,Ut.pointShadowMatrix.value=Y.state.pointShadowMatrix),W.numLightProbeGrids=Sp(d.state.lightProbeGridArray),W.currentProgram=he,W.uniformsList=null,he}function sx(P,V,$,W,Y){let At=Wt.get(P),Lt=At.currentProgram.id+","+W+","+Y,Tt=At.programVariants.get(Lt);return Tt===void 0?(Tt=uo(P,V,$),At.programVariants.set(Lt,Tt)):(At.currentProgram=Tt,At.uniformsList=null,At.outputColorSpace=W,At.toneMapping=Y),Tt}function Mp(P){if(P.uniformsList===null){let V=P.currentProgram.getUniforms();P.uniformsList=Fs.seqWithValue(V.seq,P.uniforms)}return P.uniformsList}function bp(P,V){let $=Wt.get(P);$.outputColorSpace=V.outputColorSpace,$.batching=V.batching,$.batchingColor=V.batchingColor,$.instancing=V.instancing,$.instancingColor=V.instancingColor,$.instancingMorph=V.instancingMorph,$.skinning=V.skinning,$.morphTargets=V.morphTargets,$.morphNormals=V.morphNormals,$.morphColors=V.morphColors,$.morphTargetsCount=V.morphTargetsCount,$.numClippingPlanes=V.numClippingPlanes,$.numIntersection=V.numClipIntersection,$.vertexAlphas=V.vertexAlphas,$.vertexTangents=V.vertexTangents,$.toneMapping=V.toneMapping}function ox(P,V,$,W,Y){V.isScene!==!0&&(V=Ot),Jt.resetTextureUnits();let At=V.fog,Lt=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?V.environment:null,Tt=H===null?w.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:ce.workingColorSpace,It=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Vt=N.get(W.envMap||Lt,It),ee=W.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,he=!!$.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ut=!!$.morphAttributes.position,ue=!!$.morphAttributes.normal,We=!!$.morphAttributes.color,Ie=pi;W.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Ie=w.toneMapping);let Re=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,on=Re!==void 0?Re.length:0,Bt=Wt.get(W),dn=d.state.lights;if(rt===!0&&(lt===!0||P!==Z)){let Ne=P===Z&&W.id===k;tt.setState(W,P,Ne)}let ve=!1,dr=!1;W.version===Bt.__version?Bt.needsLights&&Bt.lightsStateVersion!==dn.state.version||Y.isBatchedMesh&&Bt.batching===!1||!Y.isBatchedMesh&&Bt.batching===!0||Y.isBatchedMesh&&Bt.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Bt.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Bt.instancing===!1||!Y.isInstancedMesh&&Bt.instancing===!0||Y.isSkinnedMesh&&Bt.skinning===!1||!Y.isSkinnedMesh&&Bt.skinning===!0||Y.isInstancedMesh&&Bt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Bt.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Bt.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Bt.instancingMorph===!1&&Y.morphTexture!==null||Bt.envMap!==Vt||W.fog===!0&&Bt.fog!==At||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==tt.numPlanes||Bt.numIntersection!==tt.numIntersection)||Bt.vertexAlphas!==ee||Bt.vertexTangents!==he||Bt.morphTargets!==Ut||Bt.morphNormals!==ue||Bt.morphColors!==We||Bt.morphTargetsCount!==on||Bt.numLightProbeGrids!==Sp(d.state.lightProbeGridArray)?ve=!0:(Bt.outputColorSpace!==Tt||Bt.toneMapping!==Ie)&&(dr=!0):(ve=!0,Bt.__version=W.version);let an=Bt.currentProgram;(ve===!0||dr===!0)&&(an=dr===!0?sx(W,V,Y,Tt,Ie):uo(W,V,Y),R&&W.isNodeMaterial&&R.onUpdateProgram(W,an,Bt));let qa=!1,Hi=!1,pr=!1,ge=an.getUniforms(),nn=Bt.uniforms;if(ct.useProgram(an.program)&&(qa=!0,Hi=!0,pr=!0),W.id!==k&&(k=W.id,Hi=!0),qa||Z!==P){ct.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),ge.setValue(z,"projectionMatrix",P.projectionMatrix),ge.setValue(z,"viewMatrix",P.matrixWorldInverse);let Qe=ge.map.cameraPosition;Qe!==void 0&&Qe.setValue(z,Pt.setFromMatrixPosition(P.matrixWorld)),Yt.logarithmicDepthBuffer&&ge.setValue(z,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&ge.setValue(z,"isOrthographic",P.isOrthographicCamera===!0),Z!==P&&(Z=P,Hi=!0,pr=!0)}if(Bt.needsLights&&(dn.state.sunShadowMap.length>0&&ge.setValue(z,"sunShadowMap",dn.state.sunShadowMap,Jt),dn.state.directionalShadowMap.length>0&&ge.setValue(z,"directionalShadowMap",dn.state.directionalShadowMap,Jt),dn.state.spotShadowMap.length>0&&ge.setValue(z,"spotShadowMap",dn.state.spotShadowMap,Jt),dn.state.pointShadowMap.length>0&&ge.setValue(z,"pointShadowMap",dn.state.pointShadowMap,Jt)),Y.isSkinnedMesh){ge.setOptional(z,Y,"bindMatrix"),ge.setOptional(z,Y,"bindMatrixInverse");let Ne=Y.skeleton;Ne&&(Ne.boneTexture===null&&Ne.computeBoneTexture(),ge.setValue(z,"boneTexture",Ne.boneTexture,Jt))}Y.isBatchedMesh&&(ge.setOptional(z,Y,"batchingTexture"),ge.setValue(z,"batchingTexture",Y._matricesTexture,Jt),ge.setOptional(z,Y,"batchingIdTexture"),ge.setValue(z,"batchingIdTexture",Y._indirectTexture,Jt),ge.setOptional(z,Y,"batchingColorTexture"),Y._colorsTexture!==null&&ge.setValue(z,"batchingColorTexture",Y._colorsTexture,Jt));let qn=$.morphAttributes;if((qn.position!==void 0||qn.normal!==void 0||qn.color!==void 0)&&nt.update(Y,$,an),(Hi||Bt.receiveShadow!==Y.receiveShadow)&&(Bt.receiveShadow=Y.receiveShadow,ge.setValue(z,"receiveShadow",Y.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&V.environment!==null&&(nn.envMapIntensity.value=V.environmentIntensity),nn.dfgLUT!==void 0&&(nn.dfgLUT.value=PT()),Hi){if(ge.setValue(z,"toneMappingExposure",w.toneMappingExposure),Bt.needsLights&&ax(nn,pr),At&&W.fog===!0&&vt.refreshFogUniforms(nn,At),vt.refreshMaterialUniforms(nn,W,at,mt,d.state.transmissionRenderTarget[P.id]),Bt.needsLights&&Bt.numLightProbeGrids>0){let Ne=h,Qe=0;for(let Mi of d.state.lightProbeGridArray)Mi.texture!==null&&(Ne.textures[Qe]=Mi.texture,Ne.min[Qe]=Mi.boundingBox.min,Ne.max[Qe]=Mi.boundingBox.max,Ne.resolution[Qe]=Mi.resolution,Qe++);for(let Mi in Ne)Ne[Mi].length=Qe;nn.probesSH.value=Ne.textures,nn.probesMin.value=Ne.min,nn.probesMax.value=Ne.max,nn.probesResolution.value=Ne.resolution}Fs.upload(z,Mp(Bt),nn,Jt)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Fs.upload(z,Mp(Bt),nn,Jt),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&ge.setValue(z,"center",Y.center),ge.setValue(z,"modelViewMatrix",Y.modelViewMatrix),ge.setValue(z,"normalMatrix",Y.normalMatrix),ge.setValue(z,"modelMatrix",Y.matrixWorld),W.uniformsGroups!==void 0){let Ne=W.uniformsGroups;for(let Qe=0,Mi=Ne.length;Qe<Mi;Qe++){let wp=Ne[Qe];Gt.update(wp,an),Gt.bind(wp,an)}}return an}function ax(P,V){P.ambientLightColor.needsUpdate=V,P.lightProbe.needsUpdate=V,P.sunLights.needsUpdate=V,P.sunLightShadows.needsUpdate=V,P.directionalLights.needsUpdate=V,P.directionalLightShadows.needsUpdate=V,P.pointLights.needsUpdate=V,P.pointLightShadows.needsUpdate=V,P.spotLights.needsUpdate=V,P.spotLightShadows.needsUpdate=V,P.rectAreaLights.needsUpdate=V,P.hemisphereLights.needsUpdate=V}function cx(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(P,V,$){let W=Wt.get(P);W.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Wt.get(P.texture).__webglTexture=V,Wt.get(P.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:$,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,V){let $=Wt.get(P);$.__webglFramebuffer=V,$.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(P,V=0,$=0){H=P,O=V,B=$;let W=null,Y=!1,At=!1;if(P){let Tt=Wt.get(P);if(Tt.__useDefaultFramebuffer!==void 0){ct.bindFramebuffer(z.FRAMEBUFFER,Tt.__webglFramebuffer),q.copy(P.viewport),ot.copy(P.scissor),ut=P.scissorTest,ct.viewport(q),ct.scissor(ot),ct.setScissorTest(ut),k=-1;return}else if(Tt.__webglFramebuffer===void 0)Jt.setupRenderTarget(P);else if(Tt.__hasExternalTextures)Jt.rebindTextures(P,Wt.get(P.texture).__webglTexture,Wt.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let ee=P.depthTexture;if(Tt.__boundDepthTexture!==ee){if(ee!==null&&Wt.has(ee)&&(P.width!==ee.image.width||P.height!==ee.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Jt.setupDepthRenderbuffer(P)}}let It=P.texture;(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)&&(At=!0);let Vt=Wt.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Vt[V])?W=Vt[V][$]:W=Vt[V],Y=!0):P.samples>0&&Jt.useMultisampledRTT(P)===!1?W=Wt.get(P).__webglMultisampledFramebuffer:Array.isArray(Vt)?W=Vt[$]:W=Vt,q.copy(P.viewport),ot.copy(P.scissor),ut=P.scissorTest}else q.copy(yt).multiplyScalar(at).floor(),ot.copy(Ht).multiplyScalar(at).floor(),ut=Dt;if($!==0&&(W=I),ct.bindFramebuffer(z.FRAMEBUFFER,W)&&ct.drawBuffers(P,W),ct.viewport(q),ct.scissor(ot),ct.setScissorTest(ut),Y){let Tt=Wt.get(P.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+V,Tt.__webglTexture,$)}else if(At){let Tt=V;for(let It=0;It<P.textures.length;It++){let Vt=Wt.get(P.textures[It]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+It,Vt.__webglTexture,$,Tt)}}else if(P!==null&&$!==0){let Tt=Wt.get(P.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Tt.__webglTexture,$)}k=-1};function Tp(P){let V=Wt.get(P);return(V.__readFormat!==P.format||V.__readType!==P.type)&&(V.__readFormat=P.format,V.__readType=P.type,V.__formatReadable=Yt.textureFormatReadable(P.format),V.__typeReadable=Yt.textureTypeReadable(P.type)),V}this.readRenderTargetPixels=function(P,V,$,W,Y,At,Lt,Tt=0){if(!(P&&P.isWebGLRenderTarget)){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=Wt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Lt!==void 0&&(It=It[Lt],Array.isArray(It)&&(It=It[0])),It){ct.bindFramebuffer(z.FRAMEBUFFER,It);try{let Vt=P.textures[Tt],ee=Vt.format,he=Vt.type;P.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Tt);let Ut=Tp(Vt);if(Ut.__formatReadable===!1){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ut.__typeReadable===!1){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=P.width-W&&$>=0&&$<=P.height-Y&&z.readPixels(V,$,W,Y,gt.convert(ee),gt.convert(he),At)}finally{let Vt=H!==null?Wt.get(H).__webglFramebuffer:null;ct.bindFramebuffer(z.FRAMEBUFFER,Vt)}}},this.readRenderTargetPixelsAsync=async function(P,V,$,W,Y,At,Lt,Tt=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=Wt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Lt!==void 0&&(It=It[Lt],Array.isArray(It)&&(It=It[0])),It)if(V>=0&&V<=P.width-W&&$>=0&&$<=P.height-Y){ct.bindFramebuffer(z.FRAMEBUFFER,It);let Vt=P.textures[Tt],ee=Vt.format,he=Vt.type;P.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Tt);let Ut=Tp(Vt);if(Ut.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ut.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ue=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,ue),z.bufferData(z.PIXEL_PACK_BUFFER,At.byteLength,z.STREAM_READ),z.readPixels(V,$,W,Y,gt.convert(ee),gt.convert(he),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);let We=H!==null?Wt.get(H).__webglFramebuffer:null;ct.bindFramebuffer(z.FRAMEBUFFER,We);let Ie=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await $m(z,Ie,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,ue),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,At),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(ue),z.deleteSync(Ie),At}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,V=null,$=0){let W=Math.pow(2,-$),Y=Math.floor(P.image.width*W),At=Math.floor(P.image.height*W),Lt=V!==null?V.x:0,Tt=V!==null?V.y:0;Jt.setTexture2D(P,0),z.copyTexSubImage2D(z.TEXTURE_2D,$,0,0,Lt,Tt,Y,At),ct.unbindTexture()},this.copyTextureToTexture=function(P,V,$=null,W=null,Y=0,At=0){let Lt,Tt,It,Vt,ee,he,Ut,ue,We,Ie=P.isCompressedTexture?P.mipmaps[At]:P.image;if($!==null)Lt=$.max.x-$.min.x,Tt=$.max.y-$.min.y,It=$.isBox3?$.max.z-$.min.z:1,Vt=$.min.x,ee=$.min.y,he=$.isBox3?$.min.z:0;else{let ge=Math.pow(2,-Y);Lt=Math.floor(Ie.width*ge),Tt=Math.floor(Ie.height*ge),P.isDataArrayTexture?It=Ie.depth:P.isData3DTexture?It=Math.floor(Ie.depth*ge):It=1,Vt=0,ee=0,he=0}W!==null?(Ut=W.x,ue=W.y,We=W.z):(Ut=0,ue=0,We=0);let Re=gt.convert(V.format),on=gt.convert(V.type),Bt;V.isData3DTexture?(Jt.setTexture3D(V,0),Bt=z.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(Jt.setTexture2DArray(V,0),Bt=z.TEXTURE_2D_ARRAY):(Jt.setTexture2D(V,0),Bt=z.TEXTURE_2D),ct.activeTexture(z.TEXTURE0),ct.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,V.flipY),ct.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),ct.pixelStorei(z.UNPACK_ALIGNMENT,V.unpackAlignment);let dn=ct.getParameter(z.UNPACK_ROW_LENGTH),ve=ct.getParameter(z.UNPACK_IMAGE_HEIGHT),dr=ct.getParameter(z.UNPACK_SKIP_PIXELS),an=ct.getParameter(z.UNPACK_SKIP_ROWS),qa=ct.getParameter(z.UNPACK_SKIP_IMAGES);ct.pixelStorei(z.UNPACK_ROW_LENGTH,Ie.width),ct.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ie.height),ct.pixelStorei(z.UNPACK_SKIP_PIXELS,Vt),ct.pixelStorei(z.UNPACK_SKIP_ROWS,ee),ct.pixelStorei(z.UNPACK_SKIP_IMAGES,he);let Hi=P.isDataArrayTexture||P.isData3DTexture,pr=V.isDataArrayTexture||V.isData3DTexture;if(P.isDepthTexture){let ge=Wt.get(P),nn=Wt.get(V),qn=Wt.get(ge.__renderTarget),Ne=Wt.get(nn.__renderTarget);ct.bindFramebuffer(z.READ_FRAMEBUFFER,qn.__webglFramebuffer),ct.bindFramebuffer(z.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let Qe=0;Qe<It;Qe++)Hi&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Wt.get(P).__webglTexture,Y,he+Qe),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Wt.get(V).__webglTexture,At,We+Qe)),z.blitFramebuffer(Vt,ee,Vt+Lt,ee+Tt,Ut,ue,Ut+Lt,ue+Tt,z.DEPTH_BUFFER_BIT,z.NEAREST);ct.bindFramebuffer(z.READ_FRAMEBUFFER,null),ct.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(Y!==0||P.isRenderTargetTexture||Wt.has(P)){let ge=Wt.get(P),nn=Wt.get(V);ct.bindFramebuffer(z.READ_FRAMEBUFFER,L),ct.bindFramebuffer(z.DRAW_FRAMEBUFFER,U);for(let qn=0;qn<It;qn++)Hi?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ge.__webglTexture,Y,he+qn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ge.__webglTexture,Y),pr?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,nn.__webglTexture,At,We+qn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,nn.__webglTexture,At),Y!==0?z.blitFramebuffer(Vt,ee,Vt+Lt,ee+Tt,Ut,ue,Ut+Lt,ue+Tt,z.COLOR_BUFFER_BIT,z.NEAREST):pr?z.copyTexSubImage3D(Bt,At,Ut,ue,We+qn,Vt,ee,Lt,Tt):z.copyTexSubImage2D(Bt,At,Ut,ue,Vt,ee,Lt,Tt);ct.bindFramebuffer(z.READ_FRAMEBUFFER,null),ct.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else pr?P.isDataTexture||P.isData3DTexture?z.texSubImage3D(Bt,At,Ut,ue,We,Lt,Tt,It,Re,on,Ie.data):V.isCompressedArrayTexture?z.compressedTexSubImage3D(Bt,At,Ut,ue,We,Lt,Tt,It,Re,Ie.data):z.texSubImage3D(Bt,At,Ut,ue,We,Lt,Tt,It,Re,on,Ie):P.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,At,Ut,ue,Lt,Tt,Re,on,Ie.data):P.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,At,Ut,ue,Ie.width,Ie.height,Re,Ie.data):z.texSubImage2D(z.TEXTURE_2D,At,Ut,ue,Lt,Tt,Re,on,Ie);ct.pixelStorei(z.UNPACK_ROW_LENGTH,dn),ct.pixelStorei(z.UNPACK_IMAGE_HEIGHT,ve),ct.pixelStorei(z.UNPACK_SKIP_PIXELS,dr),ct.pixelStorei(z.UNPACK_SKIP_ROWS,an),ct.pixelStorei(z.UNPACK_SKIP_IMAGES,qa),At===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&z.generateMipmap(Bt),ct.unbindTexture()},this.initRenderTarget=function(P){Wt.get(P).__webglFramebuffer===void 0&&Jt.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?Jt.setTextureCube(P,0):P.isData3DTexture?Jt.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?Jt.setTexture2DArray(P,0):Jt.setTexture2D(P,0),ct.unbindTexture()},this.resetState=function(){O=0,B=0,H=null,ct.reset(),St.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=ce._getUnpackColorSpace()}};var Vg={type:"change"},Yf={type:"start"},Gg={type:"end"},fh=new Fe,kg=new ze,DT=Math.cos(70*ha.DEG2RAD),Ke=new D,wn=2*Math.PI,Se={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Xf=1e-6,qf=class extends ta{constructor(t,e=null){super(t,e),this.state=Se.NONE,this.target=new D,this.cursor=new D,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:tr.ROTATE,MIDDLE:tr.DOLLY,RIGHT:tr.PAN},this.touches={ONE:er.ROTATE,TWO:er.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new D,this._lastQuaternion=new bn,this._lastTargetPosition=new D,this._quat=new bn().setFromUnitVectors(t.up,new D(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Cs,this._sphericalDelta=new Cs,this._scale=1,this._panOffset=new D,this._rotateStart=new Q,this._rotateEnd=new Q,this._rotateDelta=new Q,this._panStart=new Q,this._panEnd=new Q,this._panDelta=new Q,this._dollyStart=new Q,this._dollyEnd=new Q,this._dollyDelta=new Q,this._dollyDirection=new D,this._mouse=new Q,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=NT.bind(this),this._onPointerDown=LT.bind(this),this._onPointerUp=UT.bind(this),this._onContextMenu=GT.bind(this),this._onMouseWheel=OT.bind(this),this._onKeyDown=zT.bind(this),this._onTouchStart=VT.bind(this),this._onTouchMove=kT.bind(this),this._onMouseDown=BT.bind(this),this._onMouseMove=FT.bind(this),this._interceptControlDown=HT.bind(this),this._interceptControlUp=WT.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Se.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Vg),this.update(),this.state=Se.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;Ke.copy(e).sub(this.target),Ke.applyQuaternion(this._quat),this._spherical.setFromVector3(Ke),this.autoRotate&&this.state===Se.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=wn:n>Math.PI&&(n-=wn),r<-Math.PI?r+=wn:r>Math.PI&&(r-=wn),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=o!=this._spherical.radius}if(Ke.setFromSpherical(this._spherical),Ke.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ke),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Ke.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),s=!!c}else if(this.object.isOrthographicCamera){let a=new D(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=c!==this.object.zoom;let l=new D(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=Ke.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(fh.origin.copy(this.object.position),fh.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(fh.direction))<DT?this.object.lookAt(this.target):(kg.setFromNormalAndCoplanarPoint(this.object.up,this.target),fh.intersectPlane(kg,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Xf||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Xf||this._lastTargetPosition.distanceToSquared(this.target)>Xf?(this.dispatchEvent(Vg),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?wn/60*this.autoRotateSpeed*t:wn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ke.setFromMatrixColumn(e,0),Ke.multiplyScalar(-t),this._panOffset.add(Ke)}_panUp(t,e){this.screenSpacePanning===!0?Ke.setFromMatrixColumn(e,1):(Ke.setFromMatrixColumn(e,0),Ke.crossVectors(this.object.up,Ke)),Ke.multiplyScalar(t),this._panOffset.add(Ke)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;Ke.copy(r).sub(this.target);let s=Ke.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*s/n.clientHeight,this.object.matrix),this._panUp(2*e*s/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=t-n.left,s=e-n.top,o=n.width,a=n.height;this._mouse.x=r/o*2-1,this._mouse.y=-(s/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(wn*this._rotateDelta.x/e.clientHeight),this._rotateUp(wn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._panStart.set(n,r)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,r=t.pageY-e.y,s=Math.sqrt(n*n+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),r=.5*(t.pageX+n.x),s=.5*(t.pageY+n.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(wn*this._rotateDelta.x/e.clientHeight),this._rotateUp(wn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,r=t.pageY-e.y,s=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Q,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function LT(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function NT(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function UT(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Gg),this.state=Se.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function BT(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case tr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Se.DOLLY;break;case tr.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Se.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Se.ROTATE}break;case tr.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Se.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Se.PAN}break;default:this.state=Se.NONE}this.state!==Se.NONE&&this.dispatchEvent(Yf)}function FT(i){switch(this.state){case Se.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Se.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Se.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function OT(i){this.enabled===!1||this.enableZoom===!1||this.state!==Se.NONE||(i.preventDefault(),this.dispatchEvent(Yf),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Gg))}function zT(i){this.enabled!==!1&&this._handleKeyDown(i)}function VT(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case er.ROTATE:if(this.enableRotate===!1){this.state=Se.NONE;break}this._handleTouchStartRotate(i),this.state=Se.TOUCH_ROTATE;break;case er.PAN:if(this.enablePan===!1){this.state=Se.NONE;break}this._handleTouchStartPan(i),this.state=Se.TOUCH_PAN;break;default:this.state=Se.NONE}break;case 2:switch(this.touches.TWO){case er.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Se.TOUCH_DOLLY_PAN;break;case er.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Se.TOUCH_DOLLY_ROTATE;break;default:this.state=Se.NONE}break;default:this.state=Se.NONE}this.state!==Se.NONE&&this.dispatchEvent(Yf)}function kT(i){switch(this._trackPointer(i),this.state){case Se.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Se.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Se.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Se.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Se.NONE}}function GT(i){this.enabled!==!1&&i.preventDefault()}function HT(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function WT(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Zf=class extends ys{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new Di;t.deleteAttribute("uv");let e=new $i({side:Ve}),n=new $i,r=new jo(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new _e(t,e);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let o=new Ss(t,n,6),a=new Be;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let c=new _e(t,zs(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new _e(t,zs(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let u=new _e(t,zs(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let f=new _e(t,zs(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);let p=new _e(t,zs(20));p.position.set(3.235,11.486,-12.541),p.scale.set(2.5,2,.1),this.add(p);let g=new _e(t,zs(100));g.position.set(0,20,0),g.scale.set(1,.1,1),this.add(g)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function zs(i){return new Zo({color:0,emissive:16777215,emissiveIntensity:i})}function XT(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,c=new pe;c.morphTargetsRelative=a;let l=0;for(let u=0;u<i.length;++u){let f=i[u],p=0,g=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let _ in f.attributes){if(!n.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+_+'" attribute exists among all geometries, or in none of them.'),null;s[_]===void 0&&(s[_]=[]),s[_].push(f.attributes[_]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let _ in f.morphAttributes){if(!r.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[_].length!==i[0].morphAttributes[_].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+_+'" morph attribute.'),null;o[_]===void 0&&(o[_]=[]),o[_].push(f.morphAttributes[_]),g++}if(g!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(t){let _;if(e)_=f.index.count;else if(f.attributes.position!==void 0)_=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,_,u),l+=_}}if(e){let u=0,f=[];for(let p=0;p<i.length;++p){let g=i[p].index;for(let _=0;_<g.count;++_)f.push(g.getX(_)+u);u+=i[p].attributes.position.count}c.setIndex(f)}for(let u in s){let f=Hg(s[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,f)}for(let u in o){let f=o[u][0].length;if(f!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let p=0;p<f;++p){let g=[];for(let M=0;M<o[u].length;++M)g.push(o[u][M][p]);let _=Hg(g);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(_)}}}return c}function Hg(i){let t,e,n,r=-1,s=0;for(let l=0;l<i.length;++l){let u=i[l];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*e}let o=new t(s),a=new xe(o,e,n),c=0;for(let l=0;l<i.length;++l){let u=i[l];if(u.isInterleavedBufferAttribute){let f=c/e;for(let p=0,g=u.count;p<g;p++)for(let _=0;_<e;_++){let M=u.getComponent(p,_);a.setComponent(p+f,_,M)}}else o.set(u.array,c);c+=u.count*e}return r!==void 0&&(a.gpuType=r),a}function qT(i,t=1e-4){t=Math.max(t,Number.EPSILON);let e={},n=i.getIndex(),r=i.getAttribute("position"),s=n?n.count:r.count,o=0,a=Object.keys(i.attributes),c=[],l=new Map,u=[],f=["getX","getY","getZ","getW"],p=t*.5,g=Math.log10(1/t),_=Math.pow(10,g),M=p*_;for(let y=0;y<s;y++){let S=n?n.getX(y):y,m="";for(let h=0,v=a.length;h<v;h++){let d=a[h],T=i.getAttribute(d),b=T.itemSize;for(let A=0;A<b;A++)m+=`${Math.trunc(T[f[A]](S)*_+M)},`}m in e?u.push(e[m]):(c.push(S),e[m]=o,u.push(o),o++)}let x=i.clone();for(let y in i.attributes)x.setAttribute(y,Wg(i.attributes[y],c,l));for(let y in i.morphAttributes)x.morphAttributes[y]=i.morphAttributes[y].map(S=>Wg(S,c,l));return x.setIndex(u),x}function Wg(i,t,e=new Map){let n=i.isInterleavedBufferAttribute,r=n?i.data:i,s=n?r.stride:i.itemSize,o=n?e.get(r):void 0;if(o===void 0){let c=new r.array.constructor(t.length*s);for(let l=0;l<t.length;l++)for(let u=0;u<s;u++)c[l*s+u]=r.array[t[l]*s+u];o=n?new r.constructor(c,s,r.meshPerAttribute):new i.constructor(c,i.itemSize,i.normalized,i.meshPerAttribute),o.setUsage(r.usage),n&&e.set(r,o)}let a=n?new i.constructor(o,i.itemSize,i.offset,i.normalized):o;return a.name=i.name,n||(a.gpuType=i.gpuType),a}var Xd={};Ap(Xd,{AVERAGE:()=>$f,BVH:()=>Nr,BVHHelper:()=>Ld,BVHShaderGLSL:()=>Zh,CENTER:()=>Jf,CONTAINED:()=>dh,ExtendedTriangle:()=>De,FloatVertexAttributeTexture:()=>Ua,GeometryBVH:()=>ni,INTERSECTED:()=>Qn,IntVertexAttributeTexture:()=>Ud,LineBVH:()=>bd,LineLoopBVH:()=>zh,LineSegmentsBVH:()=>Oh,MeshBVH:()=>ii,MeshBVHUniformStruct:()=>Bd,NOT_INTERSECTED:()=>xn,ObjectBVH:()=>Pa,OrientedBox:()=>Oe,PointsBVH:()=>wd,REVISION:()=>bh,SAH:()=>Kf,SKIP_GENERATION:()=>xi,STOP_TRAVERSAL:()=>Xg,SkinnedMeshBVH:()=>Cd,StaticGeometryGenerator:()=>Vd,UIntVertexAttributeTexture:()=>Na,VertexAttributeTexture:()=>no,acceleratedRaycast:()=>Aw,computeBatchedBoundsTree:()=>Cw,computeBoundsTree:()=>Rw,disposeBatchedBoundsTree:()=>Pw,disposeBoundsTree:()=>Iw,estimateMemoryInBytes:()=>i_,generateIndirectBuffer:()=>n0,getBVHExtremes:()=>n_,getJSONStructure:()=>s_,getTriangleHitPointInfo:()=>p0,shaderDistanceFunction:()=>kw,shaderIntersectFunction:()=>Gw,shaderStructs:()=>Vw,validateBounds:()=>r_});var Jf=0,$f=1,Kf=2,xn=0,Qn=1,dh=2,Xg=3;var Vs=Math.pow(2,-24),xi=Symbol("SKIP_GENERATION"),ph={strategy:0,maxDepth:40,targetLeafSize:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0,range:null,[xi]:!1};function me(i,t,e){return e.min.x=t[i],e.min.y=t[i+1],e.min.z=t[i+2],e.max.x=t[i+3],e.max.y=t[i+4],e.max.z=t[i+5],e}function ga(i){let t=-1,e=-1/0;for(let n=0;n<3;n++){let r=i[n+3]-i[n];r>e&&(e=r,t=n)}return t}function jf(i,t,e){for(let n=0;n<3;n++){let r=t[i+2*n],s=t[i+2*n+1],o=r-s,a=r+s;o<e[n]&&(e[n]=o),a>e[n+3]&&(e[n+3]=a)}}function mh(i){let t=i[3]-i[0],e=i[4]-i[1],n=i[5]-i[2];return 2*(t*e+e*n+n*t)}function fe(i,t){return t[i+15]===65535}function ye(i,t){return t[i+6]}function Ae(i,t){return t[i+14]}function Me(i){return i+8}function be(i,t){let e=t[i+6];return i+e*8}function sr(i,t){return t[i+7]}function gh(i,t,e,n,r){let s=1/0,o=1/0,a=1/0,c=-1/0,l=-1/0,u=-1/0,f=1/0,p=1/0,g=1/0,_=-1/0,M=-1/0,x=-1/0,y=i.offset||0;for(let S=(t-y)*6,m=(t+e-y)*6;S<m;S+=6){let h=i[S+0],v=i[S+1],d=h-v,T=h+v;d<s&&(s=d),T>c&&(c=T),h<f&&(f=h),h>_&&(_=h);let b=i[S+2],A=i[S+3],w=b-A,E=b+A;w<o&&(o=w),E>l&&(l=E),b<p&&(p=b),b>M&&(M=b);let R=i[S+4],I=i[S+5],L=R-I,U=R+I;L<a&&(a=L),U>u&&(u=U),R<g&&(g=R),R>x&&(x=R)}n[0]=s,n[1]=o,n[2]=a,n[3]=c,n[4]=l,n[5]=u,r[0]=f,r[1]=p,r[2]=g,r[3]=_,r[4]=M,r[5]=x}var vi=8,ed=8,td=new Int32Array(vi),yi=new Float32Array(vi*6),ks=new Float32Array(vi*6),ti=new Float32Array(6),_h=new Float32Array(6),or=new Int32Array(ed),Yg=new Float32Array(ed*6);function ZT(i,t,e,n){for(let r=0;r<3;r++){let s=t[i+2*r],o=t[i+2*r+1],a=s-o,c=s+o;a<e[n+r]&&(e[n+r]=a),c>e[n+r+3]&&(e[n+r+3]=c)}}function Zg(i,t){let e=i[t+3]-i[t],n=i[t+4]-i[t+1],r=i[t+5]-i[t+2];return 2*(e*n+n*r+r*e)}function Jg(i,t,e,n,r,s){let o=-1,a=0;if(s===0)o=ga(t),o!==-1&&(a=(t[o]+t[o+3])/2);else if(s===1)o=ga(i),o!==-1&&(a=JT(e,n,r,o));else if(s===2){let c=mh(i),l=1.25*r,u=e.offset||0,f=(n-u)*6,p=(n+r-u)*6;for(let g=0;g<3;g++){let _=t[g],y=(t[g+3]-_)/vi;if(r<ed){for(let S=0;S<r;S++){let m=f+S*6,h=e[m+2*g],v=S;for(;v>0&&e[or[v-1]+2*g]>h;)or[v]=or[v-1],v--;or[v]=m}for(let S=0;S<3;S++)ti[S]=1/0,ti[S+3]=-1/0,_h[S]=1/0,_h[S+3]=-1/0;for(let S=r-1;S>=0;S--)jf(or[S],e,_h),Yg.set(_h,S*6);for(let S=0;S<r-1;S++){jf(or[S],e,ti);let m=e[or[S+1]+2*g];if(e[or[S]+2*g]===m)continue;let h=S+1,v=r-h,d=mh(ti)/c,T=Zg(Yg,h*6)/c,b=1+1.25*(d*h+T*v);b<l&&(o=g,l=b,a=m)}}else{for(let h=0;h<vi;h++){td[h]=0;for(let v=0;v<3;v++)yi[h*6+v]=1/0,yi[h*6+v+3]=-1/0}for(let h=f;h<p;h+=6){let T=~~((e[h+2*g]-_)/y);T>=vi&&(T=vi-1),td[T]++,ZT(h,e,yi,T*6)}let S=(vi-1)*6;for(let h=0;h<6;h++)ks[S+h]=yi[S+h];for(let h=vi-2;h>=0;h--){let v=h*6,d=v+6;for(let T=0;T<3;T++)ks[v+T]=Math.min(yi[v+T],ks[d+T]),ks[v+T+3]=Math.max(yi[v+T+3],ks[d+T+3])}let m=0;for(let h=0;h<vi-1;h++){let v=h*6,d=td[h];if(d!==0)for(let E=0;E<3;E++)m===0?(ti[E]=yi[v+E],ti[E+3]=yi[v+E+3]):(ti[E]=Math.min(ti[E],yi[v+E]),ti[E+3]=Math.max(ti[E+3],yi[v+E+3]));m+=d;let T=0,b=0;m!==0&&(T=mh(ti)/c);let A=r-m;A!==0&&(b=Zg(ks,v+6)/c);let w=1+1.25*(T*m+b*A);w<l&&(o=g,l=w,a=_+y+h*y)}}}}else typeof s=="function"?{axis:o,pos:a}=s(i,t,e,n,r,e.offset):console.warn(`BVH: Invalid build strategy value ${s} used.`);return{axis:o,pos:a}}function JT(i,t,e,n){let r=0,s=i.offset;for(let o=t,a=t+e;o<a;o++)r+=i[(o-s)*6+n*2];return r/e}function $g(i,t,e,n,r,s){let o=n,a=n+r-1,c=s.pos,l=s.axis*2,u=e.offset||0;for(;;){for(;o<=a&&e[(o-u)*6+l]<c;)o++;for(;o<=a&&e[(a-u)*6+l]>=c;)a--;if(o<a){for(let f=0;f<t;f++){let p=i[o*t+f];i[o*t+f]=i[a*t+f],i[a*t+f]=p}for(let f=0;f<6;f++){let p=o-u,g=a-u,_=e[p*6+f];e[p*6+f]=e[g*6+f],e[g*6+f]=_}o++,a--}else return o}}var $T=Math.pow(2,32),Gs=new Float32Array(6),xh=new Float32Array(6);function KT(i,t,e,n,r,s){let{maxDepth:o,verbose:a,targetLeafSize:c,_strictLeafSize:l=1/0,strategy:u,onProgress:f,useSharedArrayBuffer:p=!1}=r,g=i.primitiveBuffer,_=i.primitiveBufferStride,M=p?SharedArrayBuffer:ArrayBuffer,x=new M(32*Math.max(1,2*Math.ceil(n)-1)),y=new Float32Array(x),S=new Uint32Array(x),m=new Uint16Array(x),h=0,v=!1;return gh(t,e,n,Gs,xh),b(e,n,0),x.slice(0,h*32);function d(A){f&&f((A-s.offset)/s.count)}function T(A,w,E){let R=A*2;S[A+6]=w,m[R+14]=E,m[R+15]=65535,d(w+E)}function b(A,w,E){let R=h++,I=R*8;y.set(Gs,I),!v&&E>=o&&(v=!0,a&&console.warn(`BVH: Max depth of ${o} reached when generating BVH. Consider increasing maxDepth.`));let L=w>l;if(w<=c&&!L||E>=o){T(I,A,w);return}let U=Jg(Gs,xh,t,A,w,u),O=U.axis===-1?-1:$g(g,_,t,A,w,U);if(U.axis===-1||O===A||O===A+w){if(!L){T(I,A,w);return}U.axis=Math.max(0,ga(Gs)),O=A+Math.max(1,Math.floor(w/2))}S[I+7]=U.axis;let B=O-A;gh(t,A,B,Gs,xh),b(A,B,E+1);let H=h-R;if(H>$T)throw new Error("MeshBVH: Cannot store relative child node offset greater than 32 bits.");S[I+6]=H;let k=w-B;gh(t,O,k,Gs,xh),b(O,k,E+1)}}function Kg(i,t){let e=i.getRootRanges(t.range),n=e[0],r=e[e.length-1],s={offset:n.offset,count:r.offset+r.count-n.offset},o=new Float32Array(6*s.count);o.offset=s.offset,i.computePrimitiveBounds(s.offset,s.count,o),i._roots=e.map(a=>KT(i,o,a.offset,a.count,t,s))}var Gn=class{constructor(t){this._getNewPrimitive=t,this._primitives=[]}getPrimitive(){let t=this._primitives;return t.length===0?this._getNewPrimitive():t.pop()}releasePrimitive(t){this._primitives.push(t)}};var nd=class{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;let t=[],e=null;this.setBuffer=n=>{e&&t.push(e),e=n,this.float32Array=new Float32Array(n),this.uint16Array=new Uint16Array(n),this.uint32Array=new Uint32Array(n)},this.clearBuffer=()=>{e=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,t.length!==0&&this.setBuffer(t.pop())}}},le=new nd;var ar,Ws,Hs=[],yh=new Gn(()=>new ne);function jg(i,t,e,n,r,s){ar=yh.getPrimitive(),Ws=yh.getPrimitive(),Hs.push(ar,Ws),le.setBuffer(i._roots[t]);let o=id(0,i.geometry,e,n,r,s);le.clearBuffer(),yh.releasePrimitive(ar),yh.releasePrimitive(Ws),Hs.pop(),Hs.pop();let a=Hs.length;return a>0&&(Ws=Hs[a-1],ar=Hs[a-2]),o}function id(i,t,e,n,r=null,s=0,o=0){let{float32Array:a,uint16Array:c,uint32Array:l}=le,u=i*2;if(fe(u,c)){let p=ye(i,l),g=Ae(u,c);return me(i,a,ar),n(p,g,!1,o,s+i/8,ar)}else{let w=function(R){let{uint16Array:I,uint32Array:L}=le,U=R*2;for(;!fe(U,I);)R=Me(R),U=R*2;return ye(R,L)},E=function(R){let{uint16Array:I,uint32Array:L}=le,U=R*2;for(;!fe(U,I);)R=be(R,L),U=R*2;return ye(R,L)+Ae(U,I)},p=Me(i),g=be(i,l),_=p,M=g,x,y,S,m;if(r&&(S=ar,m=Ws,me(_,a,S),me(M,a,m),x=r(S),y=r(m),y<x)){_=g,M=p;let R=x;x=y,y=R,S=m}S||(S=ar,me(_,a,S));let h=fe(_*2,c),v=e(S,h,x,o+1,s+_/8),d;if(v===2){let R=w(_),L=E(_)-R;d=n(R,L,!0,o+1,s+_/8,S)}else d=v&&id(_,t,e,n,r,s,o+1);if(d)return!0;m=Ws,me(M,a,m);let T=fe(M*2,c),b=e(m,T,y,o+1,s+M/8),A;if(b===2){let R=w(M),L=E(M)-R;A=n(R,L,!0,o+1,s+M/8,m)}else A=b&&id(M,t,e,n,r,s,o+1);return!!A}}var _a=new le.constructor,Sh=new le.constructor,cr=new Gn(()=>new ne),Xs=new ne,qs=new ne,rd=new ne,sd=new ne,od=!1;function Qg(i,t,e,n){if(od)throw new Error("MeshBVH: Recursive calls to bvhcast not supported.");od=!0;let r=i._roots,s=t._roots,o,a=0,c=0,l=new Ct().copy(e).invert();for(let u=0,f=r.length;u<f;u++){_a.setBuffer(r[u]),c=0;let p=cr.getPrimitive();me(0,_a.float32Array,p),p.applyMatrix4(l);for(let g=0,_=s.length;g<_&&(Sh.setBuffer(s[g]),o=ei(0,0,e,l,n,a,c,0,0,p),Sh.clearBuffer(),c+=s[g].byteLength/32,!o);g++);if(cr.releasePrimitive(p),_a.clearBuffer(),a+=r[u].byteLength/32,o)break}return od=!1,o}function ei(i,t,e,n,r,s=0,o=0,a=0,c=0,l=null,u=!1){let f,p;u?(f=Sh,p=_a):(f=_a,p=Sh);let g=f.float32Array,_=f.uint32Array,M=f.uint16Array,x=p.float32Array,y=p.uint32Array,S=p.uint16Array,m=i*2,h=t*2,v=fe(m,M),d=fe(h,S),T=!1;if(d&&v)u?T=r(ye(t,y),Ae(t*2,S),ye(i,_),Ae(i*2,M),c,o+t/8,a,s+i/8):T=r(ye(i,_),Ae(i*2,M),ye(t,y),Ae(t*2,S),a,s+i/8,c,o+t/8);else if(d){let b=cr.getPrimitive();me(t,x,b),b.applyMatrix4(e);let A=Me(i),w=be(i,_);me(A,g,Xs),me(w,g,qs);let E=b.intersectsBox(Xs),R=b.intersectsBox(qs);T=E&&ei(t,A,n,e,r,o,s,c,a+1,b,!u)||R&&ei(t,w,n,e,r,o,s,c,a+1,b,!u),cr.releasePrimitive(b)}else{let b=Me(t),A=be(t,y);me(b,x,rd),me(A,x,sd);let w=l.intersectsBox(rd),E=l.intersectsBox(sd);if(w&&E)T=ei(i,b,e,n,r,s,o,a,c+1,l,u)||ei(i,A,e,n,r,s,o,a,c+1,l,u);else if(w)if(v)T=ei(i,b,e,n,r,s,o,a,c+1,l,u);else{let R=cr.getPrimitive();R.copy(rd).applyMatrix4(e);let I=Me(i),L=be(i,_);me(I,g,Xs),me(L,g,qs);let U=R.intersectsBox(Xs),O=R.intersectsBox(qs);T=U&&ei(b,I,n,e,r,o,s,c,a+1,R,!u)||O&&ei(b,L,n,e,r,o,s,c,a+1,R,!u),cr.releasePrimitive(R)}else if(E)if(v)T=ei(i,A,e,n,r,s,o,a,c+1,l,u);else{let R=cr.getPrimitive();R.copy(sd).applyMatrix4(e);let I=Me(i),L=be(i,_);me(I,g,Xs),me(L,g,qs);let U=R.intersectsBox(Xs),O=R.intersectsBox(qs);T=U&&ei(A,I,n,e,r,o,s,c,a+1,R,!u)||O&&ei(A,L,n,e,r,o,s,c,a+1,R,!u),cr.releasePrimitive(R)}}return T}var Mh=new class{constructor(){let i=null,t=null,e=null,n=!1;this.root=null,this.buffer=null,this.uint32Array=null,this.uint16Array=null,this.setBVH=(s,o)=>{if(n)throw new Error("BVHTraversalHelper: cannot call setBVH during an active traversal.");this.root=o,this.buffer=i=s._roots[o],this.uint16Array=e=new Uint16Array(i),this.uint32Array=t=new Uint32Array(i)},this.reset=()=>{this.root=null,this.buffer=i=null,this.uint16Array=e=null,this.uint32Array=t=null},this.getRangeStart=s=>{let o=s*2;for(;!fe(o,e);)s=Me(s),o=s*2;return ye(s,t)},this.getRangeEnd=s=>{let o=s*2;for(;!fe(o,e);)s=be(s,t),o=s*2;return ye(s,t)+Ae(o,e)};let r=(s,o,a)=>{let c=o*2,l=fe(c,e);if(!s(a,l,o)&&!l){let f=Me(o),p=be(o,t);r(s,f,a+1),r(s,p,a+1)}};this.traverseBuffer=s=>{if(n)throw new Error("BVHTraversalHelper: cannot start a traversal during an active traversal.");n=!0;try{r(s,0,0)}finally{n=!1}},this.traverse=s=>{this.traverseBuffer((o,a,c)=>{if(a){let l=c*2,u=t[c+6],f=e[l+14];return s(o,a,new Float32Array(i,c*4,6),u,f)}else{let l=sr(c,t);return s(o,a,new Float32Array(i,c*4,6),l)}})}}};var bh="0.10.0";var t0=new ne,Ys=new Float32Array(6);typeof window<"u"&&(window.__THREE_MESH_BVH__?console.warn("three-mesh-bvh: Multiple instances of three-mesh-bvh being imported."):window.__THREE_MESH_BVH__=bh);var Nr=class{constructor(){this._roots=null,this.primitiveBuffer=null,this.primitiveBufferStride=null}init(t){t={...ph,...t},Kg(this,t)}getRootRanges(){throw new Error("BVH: getRootRanges() not implemented")}writePrimitiveBounds(){throw new Error("BVH: writePrimitiveBounds() not implemented")}writePrimitiveRangeBounds(t,e,n,r){let s=1/0,o=1/0,a=1/0,c=-1/0,l=-1/0,u=-1/0;for(let f=t,p=t+e;f<p;f++){this.writePrimitiveBounds(f,Ys,0);let[g,_,M,x,y,S]=Ys;g<s&&(s=g),x>c&&(c=x),_<o&&(o=_),y>l&&(l=y),M<a&&(a=M),S>u&&(u=S)}return n[r+0]=s,n[r+1]=o,n[r+2]=a,n[r+3]=c,n[r+4]=l,n[r+5]=u,n}computePrimitiveBounds(t,e,n){let r=n.offset||0;for(let s=t,o=t+e;s<o;s++){this.writePrimitiveBounds(s,Ys,0);let[a,c,l,u,f,p]=Ys,g=(a+u)/2,_=(c+f)/2,M=(l+p)/2,x=(u-a)/2,y=(f-c)/2,S=(p-l)/2,m=(s-r)*6;n[m+0]=g,n[m+1]=x+(Math.abs(g)+x)*Vs,n[m+2]=_,n[m+3]=y+(Math.abs(_)+y)*Vs,n[m+4]=M,n[m+5]=S+(Math.abs(M)+S)*Vs}return n}shiftPrimitiveOffsets(t){let e=this._indirectBuffer;if(e){if(e.BYTES_PER_ELEMENT===2&&e.some(n=>n+t>=2**16)){let n=e.buffer.constructor;e=new Uint32Array(new n(4*e.length)),e.set(this._indirectBuffer),this._indirectBuffer=e}for(let n=0,r=e.length;n<r;n++)e[n]+=t}else{let n=this._roots;for(let r=0;r<n.length;r++){let s=n[r],o=new Uint32Array(s),a=new Uint16Array(s),c=s.byteLength/32;for(let l=0;l<c;l++){let u=8*l,f=2*u;fe(f,a)&&(o[u+6]+=t)}}}}traverse(t,e=0){Mh.setBVH(this,e),Mh.traverse(t),Mh.reset()}refit(){let t=this._roots;for(let e=0,n=t.length;e<n;e++){let r=t[e],s=new Uint32Array(r),o=new Uint16Array(r),a=new Float32Array(r),c=r.byteLength/32;for(let l=c-1;l>=0;l--){let u=l*8,f=u*2;if(fe(f,o)){let g=ye(u,s),_=Ae(f,o);this.writePrimitiveRangeBounds(g,_,Ys,0),a.set(Ys,u)}else{let g=Me(u),_=be(u,s);for(let M=0;M<3;M++){let x=a[g+M],y=a[g+M+3],S=a[_+M],m=a[_+M+3];a[u+M]=x<S?x:S,a[u+M+3]=y>m?y:m}}}}}getBoundingBox(t){return t.makeEmpty(),this._roots.forEach(n=>{me(0,new Float32Array(n),t0),t.union(t0)}),t}shapecast(t){let{boundsTraverseOrder:e,intersectsBounds:n,intersectsRange:r,intersectsPrimitive:s,scratchPrimitive:o,iterate:a}=t;if(r&&s){let f=r;r=(p,g,_,M,x)=>f(p,g,_,M,x)?!0:a(p,g,this,s,_,M,o)}else r||(s?r=(f,p,g,_)=>a(f,p,this,s,g,_,o):r=(f,p,g)=>g);let c=!1,l=0,u=this._roots;for(let f=0,p=u.length;f<p;f++){let g=u[f];if(c=jg(this,f,n,r,e,l),c)break;l+=g.byteLength/32}return c}bvhcast(t,e,n){let{intersectsRanges:r}=n;return Qg(this,t,e,r)}};function Th(){return typeof SharedArrayBuffer<"u"}function xa(i){return i.index?i.index.count:i.attributes.position.count}function lr(i){return xa(i)/3}function ad(i,t=ArrayBuffer){return i>65535?new Uint32Array(new t(4*i)):new Uint16Array(new t(2*i))}function e0(i,t){if(!i.index){let e=i.attributes.position.count,n=t.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,r=ad(e,n);i.setIndex(new xe(r,1));for(let s=0;s<e;s++)r[s]=s}}function jT(i,t,e){let n=xa(i)/e,r=t||i.drawRange,s=r.start/e,o=(r.start+r.count)/e,a=Math.max(0,s),c=Math.min(n,o)-a;return{offset:Math.floor(a),count:Math.floor(c)}}function QT(i,t){return i.groups.map(e=>({offset:e.start/t,count:e.count/t}))}function cd(i,t,e){let n=jT(i,t,e),r=QT(i,e);if(!r.length)return[n];let s=[],o=n.offset,a=n.offset+n.count,c=xa(i)/e,l=[];for(let p of r){let{offset:g,count:_}=p,M=g,x=isFinite(_)?_:c-g,y=g+x;M<a&&y>o&&(l.push({pos:Math.max(o,M),isStart:!0}),l.push({pos:Math.min(a,y),isStart:!1}))}l.sort((p,g)=>p.pos!==g.pos?p.pos-g.pos:p.type==="end"?-1:1);let u=0,f=null;for(let p of l){let g=p.pos;u!==0&&g!==f&&s.push({offset:f,count:g-f}),u+=p.isStart?1:-1,f=g}return s}function n0(i,t){let e=i[i.length-1],n=e.offset+e.count>2**16,r=i.reduce((l,u)=>l+u.count,0),s=n?4:2,o=t?new SharedArrayBuffer(r*s):new ArrayBuffer(r*s),a=n?new Uint32Array(o):new Uint16Array(o),c=0;for(let l=0;l<i.length;l++){let{offset:u,count:f}=i[l];for(let p=0;p<f;p++)a[c+p]=u+p;c+=f}return a}var ni=class extends Nr{get indirect(){return!!this._indirectBuffer}get primitiveStride(){return null}get primitiveBufferStride(){return this.indirect?1:this.primitiveStride}set primitiveBufferStride(t){}get primitiveBuffer(){return this.indirect?this._indirectBuffer:this.geometry.index.array}set primitiveBuffer(t){}constructor(t,e={}){if(t.isBufferGeometry){if(t.index&&t.index.isInterleavedBufferAttribute)throw new Error("BVH: InterleavedBufferAttribute is not supported for the index attribute.")}else throw new Error("BVH: Only BufferGeometries are supported.");if(e.useSharedArrayBuffer&&!Th())throw new Error("BVH: SharedArrayBuffer is not available.");super(),this.geometry=t,this.resolvePrimitiveIndex=e.indirect?n=>this._indirectBuffer[n]:n=>n,this.primitiveBuffer=null,this.primitiveBufferStride=null,this._indirectBuffer=null,e={...ph,...e},e[xi]||this.init(e)}init(t){let{geometry:e,primitiveStride:n}=this;if(t.indirect){let r=cd(e,t.range,n),s=n0(r,t.useSharedArrayBuffer);this._indirectBuffer=s}else e0(e,t);super.init(t),!e.boundingBox&&t.setBoundingBox&&(e.boundingBox=this.getBoundingBox(new ne))}getRootRanges(t){return this.indirect?[{offset:0,count:this._indirectBuffer.length}]:cd(this.geometry,t,this.primitiveStride)}raycastObject3D(){throw new Error("BVH: raycastObject3D() not implemented")}};var Un=class{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(t,e){let n=1/0,r=-1/0;for(let s=0,o=t.length;s<o;s++){let c=t[s][e];n=c<n?c:n,r=c>r?c:r}this.min=n,this.max=r}setFromPoints(t,e){let n=1/0,r=-1/0;for(let s=0,o=e.length;s<o;s++){let a=e[s],c=t.dot(a);n=c<n?c:n,r=c>r?c:r}this.min=n,this.max=r}isSeparated(t){return this.min>t.max||t.min>this.max}};Un.prototype.setFromBox=(function(){let i=new D;return function(e,n){let r=n.min,s=n.max,o=1/0,a=-1/0;for(let c=0;c<=1;c++)for(let l=0;l<=1;l++)for(let u=0;u<=1;u++){i.x=r.x*c+s.x*(1-c),i.y=r.y*l+s.y*(1-l),i.z=r.z*u+s.z*(1-u);let f=e.dot(i);o=Math.min(f,o),a=Math.max(f,a)}this.min=o,this.max=a}})();var tw=(function(){let i=new D,t=new D,e=new D;return function(r,s,o){let a=r.start,c=i,l=s.start,u=t;e.subVectors(a,l),i.subVectors(r.end,r.start),t.subVectors(s.end,s.start);let f=e.dot(u),p=u.dot(c),g=u.dot(u),_=e.dot(c),x=c.dot(c)*g-p*p,y,S;x!==0?y=(f*p-_*g)/x:y=0,S=(f+y*p)/g,o.x=y,o.y=S}})(),ya=(function(){let i=new Q,t=new D,e=new D;return function(r,s,o,a){tw(r,s,i);let c=i.x,l=i.y;if(c>=0&&c<=1&&l>=0&&l<=1){r.at(c,o),s.at(l,a);return}else if(c>=0&&c<=1){l<0?s.at(0,a):s.at(1,a),r.closestPointToPoint(a,!0,o);return}else if(l>=0&&l<=1){c<0?r.at(0,o):r.at(1,o),s.closestPointToPoint(o,!0,a);return}else{let u;c<0?u=r.start:u=r.end;let f;l<0?f=s.start:f=s.end;let p=t,g=e;if(r.closestPointToPoint(f,!0,t),s.closestPointToPoint(u,!0,e),p.distanceToSquared(f)<=g.distanceToSquared(u)){o.copy(p),a.copy(f);return}else{o.copy(u),a.copy(g);return}}}})(),i0=(function(){let i=new D,t=new D,e=new ze,n=new we;return function(s,o){let{radius:a,center:c}=s,{a:l,b:u,c:f}=o;if(n.start=l,n.end=u,n.closestPointToPoint(c,!0,i).distanceTo(c)<=a||(n.start=l,n.end=f,n.closestPointToPoint(c,!0,i).distanceTo(c)<=a)||(n.start=u,n.end=f,n.closestPointToPoint(c,!0,i).distanceTo(c)<=a))return!0;let M=o.getPlane(e);if(Math.abs(M.distanceToPoint(c))<=a){let y=M.projectPoint(c,t);if(o.containsPoint(y))return!0}return!1}})();var ew=["x","y","z"],Fi=1e-15,r0=Fi*Fi;function Hn(i){return Math.abs(i)<Fi}var De=class extends ae{constructor(...t){super(...t),this.isExtendedTriangle=!0,this.satAxes=new Array(4).fill().map(()=>new D),this.satBounds=new Array(4).fill().map(()=>new Un),this.points=[this.a,this.b,this.c],this.plane=new ze,this.isDegenerateIntoSegment=!1,this.isDegenerateIntoPoint=!1,this.degenerateSegment=new we,this.needsUpdate=!0}intersectsSphere(t){return i0(t,this)}update(){let t=this.a,e=this.b,n=this.c,r=this.points,s=this.satAxes,o=this.satBounds,a=s[0],c=o[0];this.getNormal(a),c.setFromPoints(a,r);let l=s[1],u=o[1];l.subVectors(t,e),u.setFromPoints(l,r);let f=s[2],p=o[2];f.subVectors(e,n),p.setFromPoints(f,r);let g=s[3],_=o[3];g.subVectors(n,t),_.setFromPoints(g,r);let M=l.length(),x=f.length(),y=g.length();this.isDegenerateIntoPoint=!1,this.isDegenerateIntoSegment=!1,M<Fi?x<Fi||y<Fi?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(t),this.degenerateSegment.end.copy(n)):x<Fi?y<Fi?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(e),this.degenerateSegment.end.copy(t)):y<Fi&&(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(n),this.degenerateSegment.end.copy(e)),this.plane.setFromNormalAndCoplanarPoint(a,t),this.needsUpdate=!1}};De.prototype.closestPointToSegment=(function(){let i=new D,t=new D,e=new we;return function(r,s=null,o=null){this.needsUpdate&&this.update();let{start:a,end:c}=r,l=this.points,u,f=1/0,p=this.plane.distanceToPoint(a),g=this.plane.distanceToPoint(c);if(p*g<0&&this.plane.intersectLine(r,i)!==null&&this.containsPoint(i))return s&&s.copy(i),o&&o.copy(i),0;for(let _=0;_<3;_++){let M=(_+1)%3;e.start.copy(l[_]),e.end.copy(l[M]),ya(e,r,i,t),u=i.distanceToSquared(t),u<f&&(f=u,s&&s.copy(i),o&&o.copy(t))}return this.closestPointToPoint(a,i),u=a.distanceToSquared(i),u<f&&(f=u,s&&s.copy(i),o&&o.copy(a)),this.closestPointToPoint(c,i),u=c.distanceToSquared(i),u<f&&(f=u,s&&s.copy(i),o&&o.copy(c)),Math.sqrt(f)}})();De.prototype.intersectsTriangle=(function(){let i=new De,t=new Un,e=new Un,n=new D,r=new D,s=new D,o=new D,a=new we,c=new we,l=new D,u=new Q,f=new Q;function p(m,h,v,d){let T=n;!m.isDegenerateIntoPoint&&!m.isDegenerateIntoSegment?T.copy(m.plane.normal):T.copy(h.plane.normal);let b=m.satBounds,A=m.satAxes;for(let R=1;R<4;R++){let I=b[R],L=A[R];if(t.setFromPoints(L,h.points),I.isSeparated(t)||(o.copy(T).cross(L),t.setFromPoints(o,m.points),e.setFromPoints(o,h.points),t.isSeparated(e)))return!1}let w=h.satBounds,E=h.satAxes;for(let R=1;R<4;R++){let I=w[R],L=E[R];if(t.setFromPoints(L,m.points),I.isSeparated(t)||(o.crossVectors(T,L),t.setFromPoints(o,m.points),e.setFromPoints(o,h.points),t.isSeparated(e)))return!1}return v&&(d||console.warn("ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0."),v.start.set(0,0,0),v.end.set(0,0,0)),!0}function g(m,h,v,d,T,b,A,w,E,R,I){let L=A/(A-w);R.x=d+(T-d)*L,I.start.subVectors(h,m).multiplyScalar(L).add(m),L=A/(A-E),R.y=d+(b-d)*L,I.end.subVectors(v,m).multiplyScalar(L).add(m)}function _(m,h,v,d,T,b,A,w,E,R,I){if(T>0)g(m.c,m.a,m.b,d,h,v,E,A,w,R,I);else if(b>0)g(m.b,m.a,m.c,v,h,d,w,A,E,R,I);else if(w*E>0||A!=0)g(m.a,m.b,m.c,h,v,d,A,w,E,R,I);else if(w!=0)g(m.b,m.a,m.c,v,h,d,w,A,E,R,I);else if(E!=0)g(m.c,m.a,m.b,d,h,v,E,A,w,R,I);else return!0;return!1}function M(m,h,v,d){let T=h.degenerateSegment,b=m.plane.distanceToPoint(T.start),A=m.plane.distanceToPoint(T.end);return Hn(b)?Hn(A)?p(m,h,v,d):(v&&(v.start.copy(T.start),v.end.copy(T.start)),m.containsPoint(T.start)):Hn(A)?(v&&(v.start.copy(T.end),v.end.copy(T.end)),m.containsPoint(T.end)):m.plane.intersectLine(T,n)!=null?(v&&(v.start.copy(n),v.end.copy(n)),m.containsPoint(n)):!1}function x(m,h,v){let d=h.a;return Hn(m.plane.distanceToPoint(d))&&m.containsPoint(d)?(v&&(v.start.copy(d),v.end.copy(d)),!0):!1}function y(m,h,v){let d=m.degenerateSegment,T=h.a;return d.closestPointToPoint(T,!0,n),T.distanceToSquared(n)<r0?(v&&(v.start.copy(T),v.end.copy(T)),!0):!1}function S(m,h,v,d){if(m.isDegenerateIntoSegment)if(h.isDegenerateIntoSegment){let T=m.degenerateSegment,b=h.degenerateSegment,A=r,w=s;T.delta(A),b.delta(w);let E=n.subVectors(b.start,T.start),R=A.x*w.y-A.y*w.x;if(Hn(R))return!1;let I=(E.x*w.y-E.y*w.x)/R,L=-(A.x*E.y-A.y*E.x)/R;if(I<0||I>1||L<0||L>1)return!1;let U=T.start.z+A.z*I,O=b.start.z+w.z*L;return Hn(U-O)?(v&&(v.start.copy(T.start).addScaledVector(A,I),v.end.copy(T.start).addScaledVector(A,I)),!0):!1}else return h.isDegenerateIntoPoint?y(m,h,v):M(h,m,v,d);else{if(m.isDegenerateIntoPoint)return h.isDegenerateIntoPoint?h.a.distanceToSquared(m.a)<r0?(v&&(v.start.copy(m.a),v.end.copy(m.a)),!0):!1:h.isDegenerateIntoSegment?y(h,m,v):x(h,m,v);if(h.isDegenerateIntoPoint)return x(m,h,v);if(h.isDegenerateIntoSegment)return M(m,h,v,d)}}return function(h,v=null,d=!1){this.needsUpdate&&this.update(),h.isExtendedTriangle?h.needsUpdate&&h.update():(i.copy(h),i.update(),h=i);let T=S(this,h,v,d);if(T!==void 0)return T;let b=this.plane,A=h.plane,w=A.distanceToPoint(this.a),E=A.distanceToPoint(this.b),R=A.distanceToPoint(this.c);Hn(w)&&(w=0),Hn(E)&&(E=0),Hn(R)&&(R=0);let I=w*E,L=w*R;if(I>0&&L>0)return!1;let U=b.distanceToPoint(h.a),O=b.distanceToPoint(h.b),B=b.distanceToPoint(h.c);Hn(U)&&(U=0),Hn(O)&&(O=0),Hn(B)&&(B=0);let H=U*O,k=U*B;if(H>0&&k>0)return!1;r.copy(b.normal),s.copy(A.normal);let Z=r.cross(s),q=0,ot=Math.abs(Z.x),ut=Math.abs(Z.y);ut>ot&&(ot=ut,q=1),Math.abs(Z.z)>ot&&(q=2);let et=ew[q],dt=this.a[et],mt=this.b[et],at=this.c[et],ht=h.a[et],Ft=h.b[et],yt=h.c[et];if(_(this,dt,mt,at,I,L,w,E,R,u,a))return p(this,h,v,d);if(_(h,ht,Ft,yt,H,k,U,O,B,f,c))return p(this,h,v,d);if(u.y<u.x){let Ht=u.y;u.y=u.x,u.x=Ht,l.copy(a.start),a.start.copy(a.end),a.end.copy(l)}if(f.y<f.x){let Ht=f.y;f.y=f.x,f.x=Ht,l.copy(c.start),c.start.copy(c.end),c.end.copy(l)}return u.y<f.x||f.y<u.x?!1:(v&&(f.x>u.x?v.start.copy(c.start):v.start.copy(a.start),f.y<u.y?v.end.copy(c.end):v.end.copy(a.end)),!0)}})();De.prototype.distanceToPoint=(function(){let i=new D;return function(e){return this.closestPointToPoint(e,i),e.distanceTo(i)}})();De.prototype.distanceToTriangle=(function(){let i=new D,t=new D,e=["a","b","c"],n=new we,r=new we;return function(o,a=null,c=null){let l=a||c?n:null;if(this.intersectsTriangle(o,l,!0))return(a||c)&&(a&&l.getCenter(a),c&&l.getCenter(c)),0;let u=1/0;for(let f=0;f<3;f++){let p,g=e[f],_=o[g];this.closestPointToPoint(_,i),p=_.distanceToSquared(i),p<u&&(u=p,a&&a.copy(i),c&&c.copy(_));let M=this[g];o.closestPointToPoint(M,i),p=M.distanceToSquared(i),p<u&&(u=p,a&&a.copy(M),c&&c.copy(i))}for(let f=0;f<3;f++){let p=e[f],g=e[(f+1)%3];n.set(this[p],this[g]);for(let _=0;_<3;_++){let M=e[_],x=e[(_+1)%3];r.set(o[M],o[x]),ya(n,r,i,t);let y=i.distanceToSquared(t);y<u&&(u=y,a&&a.copy(i),c&&c.copy(t))}}return Math.sqrt(u)}})();var Oe=class{constructor(t,e,n){this.isOrientedBox=!0,this.min=new D,this.max=new D,this.matrix=new Ct,this.invMatrix=new Ct,this.points=new Array(8).fill().map(()=>new D),this.satAxes=new Array(3).fill().map(()=>new D),this.satBounds=new Array(3).fill().map(()=>new Un),this.alignedSatBounds=new Array(3).fill().map(()=>new Un),this.needsUpdate=!1,t&&this.min.copy(t),e&&this.max.copy(e),n&&this.matrix.copy(n)}set(t,e,n){this.min.copy(t),this.max.copy(e),this.matrix.copy(n),this.needsUpdate=!0}copy(t){this.min.copy(t.min),this.max.copy(t.max),this.matrix.copy(t.matrix),this.needsUpdate=!0}};Oe.prototype.update=(function(){return function(){let t=this.matrix,e=this.min,n=this.max,r=this.points;for(let l=0;l<=1;l++)for(let u=0;u<=1;u++)for(let f=0;f<=1;f++){let p=1*l|2*u|4*f,g=r[p];g.x=l?n.x:e.x,g.y=u?n.y:e.y,g.z=f?n.z:e.z,g.applyMatrix4(t)}let s=this.satBounds,o=this.satAxes,a=r[0];for(let l=0;l<3;l++){let u=o[l],f=s[l],p=1<<l,g=r[p];u.subVectors(a,g),f.setFromPoints(u,r)}let c=this.alignedSatBounds;c[0].setFromPointsField(r,"x"),c[1].setFromPointsField(r,"y"),c[2].setFromPointsField(r,"z"),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1}})();Oe.prototype.intersectsBox=(function(){let i=new Un;return function(e){this.needsUpdate&&this.update();let n=e.min,r=e.max,s=this.satBounds,o=this.satAxes,a=this.alignedSatBounds;if(i.min=n.x,i.max=r.x,a[0].isSeparated(i)||(i.min=n.y,i.max=r.y,a[1].isSeparated(i))||(i.min=n.z,i.max=r.z,a[2].isSeparated(i)))return!1;for(let c=0;c<3;c++){let l=o[c],u=s[c];if(i.setFromBox(l,e),u.isSeparated(i))return!1}return!0}})();Oe.prototype.intersectsTriangle=(function(){let i=new De,t=new Array(3),e=new Un,n=new Un,r=new D;return function(o){this.needsUpdate&&this.update(),o.isExtendedTriangle?o.needsUpdate&&o.update():(i.copy(o),i.update(),o=i);let a=this.satBounds,c=this.satAxes;t[0]=o.a,t[1]=o.b,t[2]=o.c;for(let p=0;p<3;p++){let g=a[p],_=c[p];if(e.setFromPoints(_,t),g.isSeparated(e))return!1}let l=o.satBounds,u=o.satAxes,f=this.points;for(let p=0;p<3;p++){let g=l[p],_=u[p];if(e.setFromPoints(_,f),g.isSeparated(e))return!1}for(let p=0;p<3;p++){let g=c[p];for(let _=0;_<4;_++){let M=u[_];if(r.crossVectors(g,M),e.setFromPoints(r,t),n.setFromPoints(r,f),e.isSeparated(n))return!1}}return!0}})();Oe.prototype.closestPointToPoint=(function(){return function(t,e){return this.needsUpdate&&this.update(),e.copy(t).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),e}})();Oe.prototype.distanceToPoint=(function(){let i=new D;return function(e){return this.closestPointToPoint(e,i),e.distanceTo(i)}})();Oe.prototype.distanceToBox=(function(){let i=["x","y","z"],t=new Array(12).fill().map(()=>new we),e=new Array(12).fill().map(()=>new we),n=new D,r=new D;return function(o,a=0,c=null,l=null){if(this.needsUpdate&&this.update(),this.intersectsBox(o))return(c||l)&&(o.getCenter(r),this.closestPointToPoint(r,n),o.clampPoint(n,r),c&&c.copy(n),l&&l.copy(r)),0;let u=a*a,f=o.min,p=o.max,g=this.points,_=1/0;for(let x=0;x<8;x++){let y=g[x];r.copy(y).clamp(f,p);let S=y.distanceToSquared(r);if(S<_&&(_=S,c&&c.copy(y),l&&l.copy(r),S<u))return Math.sqrt(S)}let M=0;for(let x=0;x<3;x++)for(let y=0;y<=1;y++)for(let S=0;S<=1;S++){let m=(x+1)%3,h=(x+2)%3,v=y<<m|S<<h,d=1<<x|y<<m|S<<h,T=g[v],b=g[d];t[M].set(T,b);let w=i[x],E=i[m],R=i[h],I=e[M],L=I.start,U=I.end;L[w]=f[w],L[E]=y?f[E]:p[E],L[R]=S?f[R]:p[R],U[w]=p[w],U[E]=y?f[E]:p[E],U[R]=S?f[R]:p[R],M++}for(let x=0;x<=1;x++)for(let y=0;y<=1;y++)for(let S=0;S<=1;S++){r.x=x?p.x:f.x,r.y=y?p.y:f.y,r.z=S?p.z:f.z,this.closestPointToPoint(r,n);let m=r.distanceToSquared(n);if(m<_&&(_=m,c&&c.copy(n),l&&l.copy(r),m<u))return Math.sqrt(m)}for(let x=0;x<12;x++){let y=t[x];for(let S=0;S<12;S++){let m=e[S];ya(y,m,n,r);let h=n.distanceToSquared(r);if(h<_&&(_=h,c&&c.copy(n),l&&l.copy(r),h<u))return Math.sqrt(h)}}return Math.sqrt(_)}})();var ld=class extends Gn{constructor(){super(()=>new De)}},vn=new ld;var va=new D,hd=new D;function s0(i,t,e={},n=0,r=1/0){let s=n*n,o=r*r,a=1/0,c=null;if(i.shapecast({boundsTraverseOrder:u=>(va.copy(t).clamp(u.min,u.max),va.distanceToSquared(t)),intersectsBounds:(u,f,p)=>p<a&&p<o,intersectsTriangle:(u,f)=>{u.closestPointToPoint(t,va);let p=t.distanceToSquared(va);return p<a&&(hd.copy(va),a=p,c=f),p<s}}),a===1/0)return null;let l=Math.sqrt(a);return e.point?e.point.copy(hd):e.point=hd.clone(),e.distance=l,e.faceIndex=c,e}var wh=parseInt("187")>=169,nw=parseInt("187")<=161,Ur=new D,Br=new D,Fr=new D,Ah=new Q,Eh=new Q,Rh=new Q,o0=new D,a0=new D,c0=new D,Sa=new D;function iw(i,t,e,n,r,s,o,a){let c;if(s===Ve?c=i.intersectTriangle(n,e,t,!0,r):c=i.intersectTriangle(t,e,n,s!==_n,r),c===null)return null;let l=i.origin.distanceTo(r);return l<o||l>a?null:{distance:l,point:r.clone()}}function l0(i,t,e,n,r,s,o,a,c,l,u){Ur.fromBufferAttribute(t,s),Br.fromBufferAttribute(t,o),Fr.fromBufferAttribute(t,a);let f=iw(i,Ur,Br,Fr,Sa,c,l,u);if(f){if(n){Ah.fromBufferAttribute(n,s),Eh.fromBufferAttribute(n,o),Rh.fromBufferAttribute(n,a),f.uv=new Q;let g=ae.getInterpolation(Sa,Ur,Br,Fr,Ah,Eh,Rh,f.uv);wh||(f.uv=g)}if(r){Ah.fromBufferAttribute(r,s),Eh.fromBufferAttribute(r,o),Rh.fromBufferAttribute(r,a),f.uv1=new Q;let g=ae.getInterpolation(Sa,Ur,Br,Fr,Ah,Eh,Rh,f.uv1);wh||(f.uv1=g),nw&&(f.uv2=f.uv1)}if(e){o0.fromBufferAttribute(e,s),a0.fromBufferAttribute(e,o),c0.fromBufferAttribute(e,a),f.normal=new D;let g=ae.getInterpolation(Sa,Ur,Br,Fr,o0,a0,c0,f.normal);f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1),wh||(f.normal=g)}let p={a:s,b:o,c:a,normal:new D,materialIndex:0};if(ae.getNormal(Ur,Br,Fr,p.normal),f.face=p,f.faceIndex=s,wh){let g=new D;ae.getBarycoord(Sa,Ur,Br,Fr,g),f.barycoord=g}}return f}function h0(i){return i&&i.isMaterial?i.side:i}function Zs(i,t,e,n,r,s,o){let a=n*3,c=a+0,l=a+1,u=a+2,{index:f,groups:p}=i;i.index&&(c=f.getX(c),l=f.getX(l),u=f.getX(u));let{position:g,normal:_,uv:M,uv1:x}=i.attributes;if(Array.isArray(t)){let y=n*3;for(let S=0,m=p.length;S<m;S++){let{start:h,count:v,materialIndex:d}=p[S];if(y>=h&&y<h+v){let T=h0(t[d]),b=l0(e,g,_,M,x,c,l,u,T,s,o);if(b)if(b.faceIndex=n,b.face.materialIndex=d,r)r.push(b);else return b}}}else{let y=h0(t),S=l0(e,g,_,M,x,c,l,u,y,s,o);if(S)if(S.faceIndex=n,S.face.materialIndex=0,r)r.push(S);else return S}return null}function Le(i,t,e,n){let r=i.a,s=i.b,o=i.c,a=t,c=t+1,l=t+2;e&&(a=e.getX(a),c=e.getX(c),l=e.getX(l)),r.x=n.getX(a),r.y=n.getY(a),r.z=n.getZ(a),s.x=n.getX(c),s.y=n.getY(c),s.z=n.getZ(c),o.x=n.getX(l),o.y=n.getY(l),o.z=n.getZ(l)}var Ma=new D,ba=new D,Ta=new D,u0=new Q,f0=new Q,d0=new Q;function p0(i,t,e,n){let r=t.getIndex().array,s=t.getAttribute("position"),o=t.getAttribute("uv"),a=r[e*3],c=r[e*3+1],l=r[e*3+2];Ma.fromBufferAttribute(s,a),ba.fromBufferAttribute(s,c),Ta.fromBufferAttribute(s,l);let u=0,f=t.groups,p=e*3;for(let M=0,x=f.length;M<x;M++){let y=f[M],{start:S,count:m}=y;if(p>=S&&p<S+m){u=y.materialIndex;break}}let g=n&&n.barycoord?n.barycoord:new D;ae.getBarycoord(i,Ma,ba,Ta,g);let _=null;return o&&(u0.fromBufferAttribute(o,a),f0.fromBufferAttribute(o,c),d0.fromBufferAttribute(o,l),n&&n.uv?_=n.uv:_=new Q,ae.getInterpolation(i,Ma,ba,Ta,u0,f0,d0,_)),n?(n.face||(n.face={}),n.face.a=a,n.face.b=c,n.face.c=l,n.face.materialIndex=u,n.face.normal||(n.face.normal=new D),ae.getNormal(Ma,ba,Ta,n.face.normal),_&&(n.uv=_),n.barycoord=g,n):{face:{a,b:c,c:l,materialIndex:u,normal:ae.getNormal(Ma,ba,Ta,new D)},uv:_,barycoord:g}}function m0(i,t,e,n,r,s,o,a){let{geometry:c,_indirectBuffer:l}=i;for(let u=n,f=n+r;u<f;u++)Zs(c,t,e,u,s,o,a)}function g0(i,t,e,n,r,s,o){let{geometry:a,_indirectBuffer:c}=i,l=1/0,u=null;for(let f=n,p=n+r;f<p;f++){let g;g=Zs(a,t,e,f,null,s,o),g&&g.distance<l&&(u=g,l=g.distance)}return u}function _0(i,t,e,n,r,s,o){let{geometry:a}=e,{index:c}=a,l=a.attributes.position;for(let u=i,f=t+i;u<f;u++){let p;if(p=u,Le(o,p*3,c,l),o.needsUpdate=!0,n(o,p,r,s))return!0}return!1}function x0(i,t=null){t&&Array.isArray(t)&&(t=new Set(t));let e=i.geometry,n=e.index?e.index.array:null,r=e.attributes.position,s,o,a,c,l=0,u=i._roots;for(let p=0,g=u.length;p<g;p++)s=u[p],o=new Uint32Array(s),a=new Uint16Array(s),c=new Float32Array(s),f(0,l),l+=s.byteLength;function f(p,g,_=!1){let M=p*2;if(fe(M,a)){let x=ye(p,o),y=Ae(M,a),S=1/0,m=1/0,h=1/0,v=-1/0,d=-1/0,T=-1/0;for(let b=3*x,A=3*(x+y);b<A;b++){let w=n[b],E=r.getX(w),R=r.getY(w),I=r.getZ(w);E<S&&(S=E),E>v&&(v=E),R<m&&(m=R),R>d&&(d=R),I<h&&(h=I),I>T&&(T=I)}return c[p+0]!==S||c[p+1]!==m||c[p+2]!==h||c[p+3]!==v||c[p+4]!==d||c[p+5]!==T?(c[p+0]=S,c[p+1]=m,c[p+2]=h,c[p+3]=v,c[p+4]=d,c[p+5]=T,!0):!1}else{let x=Me(p),y=be(p,o),S=_,m=!1,h=!1;if(t){if(!S){let w=x/8+g/32,E=y/8+g/32;m=t.has(w),h=t.has(E),S=!m&&!h}}else m=!0,h=!0;let v=S||m,d=S||h,T=!1;v&&(T=f(x,g,S));let b=!1;d&&(b=f(y,g,S));let A=T||b;if(A)for(let w=0;w<3;w++){let E=x+w,R=y+w,I=c[E],L=c[E+3],U=c[R],O=c[R+3];c[p+w]=I<U?I:U,c[p+w+3]=L>O?L:O}return A}}}function fn(i,t,e,n,r){let s,o,a,c,l,u,f=1/e.direction.x,p=1/e.direction.y,g=1/e.direction.z,_=e.origin.x,M=e.origin.y,x=e.origin.z,y=t[i],S=t[i+3],m=t[i+1],h=t[i+3+1],v=t[i+2],d=t[i+3+2];return f>=0?(s=(y-_)*f,o=(S-_)*f):(s=(S-_)*f,o=(y-_)*f),p>=0?(a=(m-M)*p,c=(h-M)*p):(a=(h-M)*p,c=(m-M)*p),s>c||a>o||((a>s||isNaN(s))&&(s=a),(c<o||isNaN(o))&&(o=c),g>=0?(l=(v-x)*g,u=(d-x)*g):(l=(d-x)*g,u=(v-x)*g),s>u||l>o)?!1:((l>s||s!==s)&&(s=l),(u<o||o!==o)&&(o=u),s<=r&&o>=n)}function y0(i,t,e,n,r,s,o,a){let{geometry:c,_indirectBuffer:l}=i;for(let u=n,f=n+r;u<f;u++){let p=l?l[u]:u;Zs(c,t,e,p,s,o,a)}}function v0(i,t,e,n,r,s,o){let{geometry:a,_indirectBuffer:c}=i,l=1/0,u=null;for(let f=n,p=n+r;f<p;f++){let g;g=Zs(a,t,e,c?c[f]:f,null,s,o),g&&g.distance<l&&(u=g,l=g.distance)}return u}function S0(i,t,e,n,r,s,o){let{geometry:a}=e,{index:c}=a,l=a.attributes.position;for(let u=i,f=t+i;u<f;u++){let p;if(p=e.resolveTriangleIndex(u),Le(o,p*3,c,l),o.needsUpdate=!0,n(o,p,r,s))return!0}return!1}function M0(i,t,e,n,r,s,o){le.setBuffer(i._roots[t]),fn(0,le.float32Array,n,s,o)&&ud(0,i,e,n,r,s,o),le.clearBuffer()}function ud(i,t,e,n,r,s,o){let{float32Array:a,uint16Array:c,uint32Array:l}=le,u=i*2;if(fe(u,c)){let p=ye(i,l),g=Ae(u,c);m0(t,e,n,p,g,r,s,o)}else{let p=Me(i);fn(p,a,n,s,o)&&ud(p,t,e,n,r,s,o);let g=be(i,l);fn(g,a,n,s,o)&&ud(g,t,e,n,r,s,o)}}var rw=["x","y","z"];function b0(i,t,e,n,r,s){le.setBuffer(i._roots[t]);let o=null;return fn(0,le.float32Array,n,r,s)&&(o=fd(0,i,e,n,r,s)),le.clearBuffer(),o}function fd(i,t,e,n,r,s){let{float32Array:o,uint16Array:a,uint32Array:c}=le,l=i*2;if(fe(l,a)){let f=ye(i,c),p=Ae(l,a);return g0(t,e,n,f,p,r,s)}else{let f=sr(i,c),p=rw[f],_=n.direction[p]>=0,M,x;_?(M=Me(i),x=be(i,c)):(M=be(i,c),x=Me(i));let S=fn(M,o,n,r,s)?fd(M,t,e,n,r,s):null;if(S){let v=S.point[p];if(_?v<=o[x+f]:v>=o[x+f+3])return S}let h=fn(x,o,n,r,s)?fd(x,t,e,n,r,s):null;return S&&h?S.distance<=h.distance?S:h:S||h||null}}var Ih=new ne,Js=new De,$s=new De,wa=new Ct,T0=new Oe,Ch=new Oe;function w0(i,t,e,n){le.setBuffer(i._roots[t]);let r=dd(0,i,e,n);return le.clearBuffer(),r}function dd(i,t,e,n,r=null){let{float32Array:s,uint16Array:o,uint32Array:a}=le,c=i*2;if(r===null&&(e.boundingBox||e.computeBoundingBox(),T0.set(e.boundingBox.min,e.boundingBox.max,n),r=T0),fe(c,o)){let u=t.geometry,f=u.index,p=u.attributes.position,g=e.index,_=e.attributes.position,M=ye(i,a),x=Ae(c,o);if(wa.copy(n).invert(),e.boundsTree)return me(i,s,Ch),Ch.matrix.copy(wa),Ch.needsUpdate=!0,e.boundsTree.shapecast({intersectsBounds:S=>Ch.intersectsBox(S),intersectsTriangle:S=>{S.a.applyMatrix4(n),S.b.applyMatrix4(n),S.c.applyMatrix4(n),S.needsUpdate=!0;for(let m=M*3,h=(x+M)*3;m<h;m+=3)if(Le($s,m,f,p),$s.needsUpdate=!0,S.intersectsTriangle($s))return!0;return!1}});{let y=lr(e);for(let S=M*3,m=(x+M)*3;S<m;S+=3){Le(Js,S,f,p),Js.a.applyMatrix4(wa),Js.b.applyMatrix4(wa),Js.c.applyMatrix4(wa),Js.needsUpdate=!0;for(let h=0,v=y*3;h<v;h+=3)if(Le($s,h,g,_),$s.needsUpdate=!0,Js.intersectsTriangle($s))return!0}}}else{let u=Me(i),f=be(i,a);return me(u,s,Ih),!!(r.intersectsBox(Ih)&&dd(u,t,e,n,r)||(me(f,s,Ih),r.intersectsBox(Ih)&&dd(f,t,e,n,r)))}}var Ph=new Ct,pd=new Oe,Aa=new Oe,sw=new D,ow=new D,aw=new D,cw=new D;function A0(i,t,e,n={},r={},s=0,o=1/0){t.boundingBox||t.computeBoundingBox(),pd.set(t.boundingBox.min,t.boundingBox.max,e),pd.needsUpdate=!0;let a=i.geometry,c=a.attributes.position,l=a.index,u=t.attributes.position,f=t.index,p=vn.getPrimitive(),g=vn.getPrimitive(),_=sw,M=ow,x=null,y=null;r&&(x=aw,y=cw);let S=1/0,m=null,h=null;return Ph.copy(e).invert(),Aa.matrix.copy(Ph),i.shapecast({boundsTraverseOrder:v=>pd.distanceToBox(v),intersectsBounds:(v,d,T)=>T<S&&T<o?(d&&(Aa.min.copy(v.min),Aa.max.copy(v.max),Aa.needsUpdate=!0),!0):!1,intersectsRange:(v,d)=>{if(t.boundsTree)return t.boundsTree.shapecast({boundsTraverseOrder:b=>Aa.distanceToBox(b),intersectsBounds:(b,A,w)=>w<S&&w<o,intersectsRange:(b,A)=>{for(let w=b,E=b+A;w<E;w++){Le(g,3*w,f,u),g.a.applyMatrix4(e),g.b.applyMatrix4(e),g.c.applyMatrix4(e),g.needsUpdate=!0;for(let R=v,I=v+d;R<I;R++){Le(p,3*R,l,c),p.needsUpdate=!0;let L=p.distanceToTriangle(g,_,x);if(L<S&&(M.copy(_),y&&y.copy(x),S=L,m=R,h=w),L<s)return!0}}}});{let T=lr(t);for(let b=0,A=T;b<A;b++){Le(g,3*b,f,u),g.a.applyMatrix4(e),g.b.applyMatrix4(e),g.c.applyMatrix4(e),g.needsUpdate=!0;for(let w=v,E=v+d;w<E;w++){Le(p,3*w,l,c),p.needsUpdate=!0;let R=p.distanceToTriangle(g,_,x);if(R<S&&(M.copy(_),y&&y.copy(x),S=R,m=w,h=b),R<s)return!0}}}}}),vn.releasePrimitive(p),vn.releasePrimitive(g),S===1/0?null:(n.point?n.point.copy(M):n.point=M.clone(),n.distance=S,n.faceIndex=m,r&&(r.point?r.point.copy(y):r.point=y.clone(),r.point.applyMatrix4(Ph),M.applyMatrix4(Ph),r.distance=M.sub(r.point).length(),r.faceIndex=h),n)}function E0(i,t=null){t&&Array.isArray(t)&&(t=new Set(t));let e=i.geometry,n=e.index?e.index.array:null,r=e.attributes.position,s,o,a,c,l=0,u=i._roots;for(let p=0,g=u.length;p<g;p++)s=u[p],o=new Uint32Array(s),a=new Uint16Array(s),c=new Float32Array(s),f(0,l),l+=s.byteLength;function f(p,g,_=!1){let M=p*2;if(fe(M,a)){let x=ye(p,o),y=Ae(M,a),S=1/0,m=1/0,h=1/0,v=-1/0,d=-1/0,T=-1/0;for(let b=x,A=x+y;b<A;b++){let w=3*i.resolveTriangleIndex(b);for(let E=0;E<3;E++){let R=w+E;R=n?n[R]:R;let I=r.getX(R),L=r.getY(R),U=r.getZ(R);I<S&&(S=I),I>v&&(v=I),L<m&&(m=L),L>d&&(d=L),U<h&&(h=U),U>T&&(T=U)}}return c[p+0]!==S||c[p+1]!==m||c[p+2]!==h||c[p+3]!==v||c[p+4]!==d||c[p+5]!==T?(c[p+0]=S,c[p+1]=m,c[p+2]=h,c[p+3]=v,c[p+4]=d,c[p+5]=T,!0):!1}else{let x=Me(p),y=be(p,o),S=_,m=!1,h=!1;if(t){if(!S){let w=x/8+g/32,E=y/8+g/32;m=t.has(w),h=t.has(E),S=!m&&!h}}else m=!0,h=!0;let v=S||m,d=S||h,T=!1;v&&(T=f(x,g,S));let b=!1;d&&(b=f(y,g,S));let A=T||b;if(A)for(let w=0;w<3;w++){let E=x+w,R=y+w,I=c[E],L=c[E+3],U=c[R],O=c[R+3];c[p+w]=I<U?I:U,c[p+w+3]=L>O?L:O}return A}}}function R0(i,t,e,n,r,s,o){le.setBuffer(i._roots[t]),fn(0,le.float32Array,n,s,o)&&md(0,i,e,n,r,s,o),le.clearBuffer()}function md(i,t,e,n,r,s,o){let{float32Array:a,uint16Array:c,uint32Array:l}=le,u=i*2;if(fe(u,c)){let p=ye(i,l),g=Ae(u,c);y0(t,e,n,p,g,r,s,o)}else{let p=Me(i);fn(p,a,n,s,o)&&md(p,t,e,n,r,s,o);let g=be(i,l);fn(g,a,n,s,o)&&md(g,t,e,n,r,s,o)}}var lw=["x","y","z"];function I0(i,t,e,n,r,s){le.setBuffer(i._roots[t]);let o=null;return fn(0,le.float32Array,n,r,s)&&(o=gd(0,i,e,n,r,s)),le.clearBuffer(),o}function gd(i,t,e,n,r,s){let{float32Array:o,uint16Array:a,uint32Array:c}=le,l=i*2;if(fe(l,a)){let f=ye(i,c),p=Ae(l,a);return v0(t,e,n,f,p,r,s)}else{let f=sr(i,c),p=lw[f],_=n.direction[p]>=0,M,x;_?(M=Me(i),x=be(i,c)):(M=be(i,c),x=Me(i));let S=fn(M,o,n,r,s)?gd(M,t,e,n,r,s):null;if(S){let v=S.point[p];if(_?v<=o[x+f]:v>=o[x+f+3])return S}let h=fn(x,o,n,r,s)?gd(x,t,e,n,r,s):null;return S&&h?S.distance<=h.distance?S:h:S||h||null}}var Dh=new ne,Ks=new De,js=new De,Ea=new Ct,C0=new Oe,Lh=new Oe;function P0(i,t,e,n){le.setBuffer(i._roots[t]);let r=_d(0,i,e,n);return le.clearBuffer(),r}function _d(i,t,e,n,r=null){let{float32Array:s,uint16Array:o,uint32Array:a}=le,c=i*2;if(r===null&&(e.boundingBox||e.computeBoundingBox(),C0.set(e.boundingBox.min,e.boundingBox.max,n),r=C0),fe(c,o)){let u=t.geometry,f=u.index,p=u.attributes.position,g=e.index,_=e.attributes.position,M=ye(i,a),x=Ae(c,o);if(Ea.copy(n).invert(),e.boundsTree)return me(i,s,Lh),Lh.matrix.copy(Ea),Lh.needsUpdate=!0,e.boundsTree.shapecast({intersectsBounds:S=>Lh.intersectsBox(S),intersectsTriangle:S=>{S.a.applyMatrix4(n),S.b.applyMatrix4(n),S.c.applyMatrix4(n),S.needsUpdate=!0;for(let m=M,h=x+M;m<h;m++)if(Le(js,3*t.resolveTriangleIndex(m),f,p),js.needsUpdate=!0,S.intersectsTriangle(js))return!0;return!1}});{let y=lr(e);for(let S=M,m=x+M;S<m;S++){let h=t.resolveTriangleIndex(S);Le(Ks,3*h,f,p),Ks.a.applyMatrix4(Ea),Ks.b.applyMatrix4(Ea),Ks.c.applyMatrix4(Ea),Ks.needsUpdate=!0;for(let v=0,d=y*3;v<d;v+=3)if(Le(js,v,g,_),js.needsUpdate=!0,Ks.intersectsTriangle(js))return!0}}}else{let u=Me(i),f=be(i,a);return me(u,s,Dh),!!(r.intersectsBox(Dh)&&_d(u,t,e,n,r)||(me(f,s,Dh),r.intersectsBox(Dh)&&_d(f,t,e,n,r)))}}var Nh=new Ct,xd=new Oe,Ra=new Oe,hw=new D,uw=new D,fw=new D,dw=new D;function D0(i,t,e,n={},r={},s=0,o=1/0){t.boundingBox||t.computeBoundingBox(),xd.set(t.boundingBox.min,t.boundingBox.max,e),xd.needsUpdate=!0;let a=i.geometry,c=a.attributes.position,l=a.index,u=t.attributes.position,f=t.index,p=vn.getPrimitive(),g=vn.getPrimitive(),_=hw,M=uw,x=null,y=null;r&&(x=fw,y=dw);let S=1/0,m=null,h=null;return Nh.copy(e).invert(),Ra.matrix.copy(Nh),i.shapecast({boundsTraverseOrder:v=>xd.distanceToBox(v),intersectsBounds:(v,d,T)=>T<S&&T<o?(d&&(Ra.min.copy(v.min),Ra.max.copy(v.max),Ra.needsUpdate=!0),!0):!1,intersectsRange:(v,d)=>{if(t.boundsTree){let T=t.boundsTree;return T.shapecast({boundsTraverseOrder:b=>Ra.distanceToBox(b),intersectsBounds:(b,A,w)=>w<S&&w<o,intersectsRange:(b,A)=>{for(let w=b,E=b+A;w<E;w++){let R=T.resolveTriangleIndex(w);Le(g,3*R,f,u),g.a.applyMatrix4(e),g.b.applyMatrix4(e),g.c.applyMatrix4(e),g.needsUpdate=!0;for(let I=v,L=v+d;I<L;I++){let U=i.resolveTriangleIndex(I);Le(p,3*U,l,c),p.needsUpdate=!0;let O=p.distanceToTriangle(g,_,x);if(O<S&&(M.copy(_),y&&y.copy(x),S=O,m=I,h=w),O<s)return!0}}}})}else{let T=lr(t);for(let b=0,A=T;b<A;b++){Le(g,3*b,f,u),g.a.applyMatrix4(e),g.b.applyMatrix4(e),g.c.applyMatrix4(e),g.needsUpdate=!0;for(let w=v,E=v+d;w<E;w++){let R=i.resolveTriangleIndex(w);Le(p,3*R,l,c),p.needsUpdate=!0;let I=p.distanceToTriangle(g,_,x);if(I<S&&(M.copy(_),y&&y.copy(x),S=I,m=w,h=b),I<s)return!0}}}}}),vn.releasePrimitive(p),vn.releasePrimitive(g),S===1/0?null:(n.point?n.point.copy(M):n.point=M.clone(),n.distance=S,n.faceIndex=m,r&&(r.point?r.point.copy(y):r.point=y.clone(),r.point.applyMatrix4(Nh),M.applyMatrix4(Nh),r.distance=M.sub(r.point).length(),r.faceIndex=h),n)}function yd(i,t,e){return i===null?null:(i.point.applyMatrix4(t.matrixWorld),i.distance=i.point.distanceTo(e.ray.origin),i.object=t,i)}var Uh=new Oe,Bh=new Fe,L0=new D,N0=new Ct,U0=new D,vd=["getX","getY","getZ"],ii=class i extends ni{static serialize(t,e={}){e={cloneBuffers:!0,...e};let n=t.geometry,r=t._roots,s=t._indirectBuffer,o=n.getIndex(),a={version:1,roots:null,index:null,indirectBuffer:null};return e.cloneBuffers?(a.roots=r.map(c=>c.slice()),a.index=o?o.array.slice():null,a.indirectBuffer=s?s.slice():null):(a.roots=r,a.index=o?o.array:null,a.indirectBuffer=s),a}static deserialize(t,e,n={}){n={setIndex:!0,indirect:!!t.indirectBuffer,...n};let{index:r,roots:s,indirectBuffer:o}=t;t.version||(console.warn("MeshBVH.deserialize: Serialization format has been changed and will be fixed up. It is recommended to regenerate any stored serialized data."),c(s));let a=new i(e,{...n,[xi]:!0});if(a._roots=s,a._indirectBuffer=o||null,n.setIndex){let l=e.getIndex();if(l===null){let u=new xe(t.index,1,!1);e.setIndex(u)}else l.array!==r&&(l.array.set(r),l.needsUpdate=!0)}return a;function c(l){for(let u=0;u<l.length;u++){let f=l[u],p=new Uint32Array(f),g=new Uint16Array(f);for(let _=0,M=f.byteLength/32;_<M;_++){let x=8*_,y=2*x;fe(y,g)||(p[x+6]=p[x+6]/8-_)}}}}get primitiveStride(){return 3}get resolveTriangleIndex(){return this.resolvePrimitiveIndex}shiftTriangleOffsets(t){return super.shiftPrimitiveOffsets(t)}writePrimitiveBounds(t,e,n){let r=this.geometry,s=this._indirectBuffer,o=r.attributes.position,a=r.index?r.index.array:null,l=(s?s[t]:t)*3,u=l+0,f=l+1,p=l+2;a&&(u=a[u],f=a[f],p=a[p]);for(let g=0;g<3;g++){let _=o[vd[g]](u),M=o[vd[g]](f),x=o[vd[g]](p),y=_;M<y&&(y=M),x<y&&(y=x);let S=_;M>S&&(S=M),x>S&&(S=x),e[n+g]=y,e[n+g+3]=S}return e}computePrimitiveBounds(t,e,n){let r=this.geometry,s=this._indirectBuffer,o=r.attributes.position,a=r.index?r.index.array:null,c=o.normalized;if(t<0||e+t-n.offset>n.length/6)throw new Error("MeshBVH: compute triangle bounds range is invalid.");let l=o.array,u=o.offset||0,f=3;o.isInterleavedBufferAttribute&&(f=o.data.stride);let p=["getX","getY","getZ"],g=n.offset;for(let _=t,M=t+e;_<M;_++){let y=(s?s[_]:_)*3,S=(_-g)*6,m=y+0,h=y+1,v=y+2;a&&(m=a[m],h=a[h],v=a[v]),c||(m=m*f+u,h=h*f+u,v=v*f+u);for(let d=0;d<3;d++){let T,b,A;c?(T=o[p[d]](m),b=o[p[d]](h),A=o[p[d]](v)):(T=l[m+d],b=l[h+d],A=l[v+d]);let w=T;b<w&&(w=b),A<w&&(w=A);let E=T;b>E&&(E=b),A>E&&(E=A);let R=(E-w)/2,I=d*2;n[S+I+0]=w+R,n[S+I+1]=R+(Math.abs(w)+R)*Vs}}return n}raycastObject3D(t,e,n=[]){let{material:r}=t;if(r===void 0)return;N0.copy(t.matrixWorld).invert(),Bh.copy(e.ray).applyMatrix4(N0),U0.setFromMatrixScale(t.matrixWorld),L0.copy(Bh.direction).multiply(U0);let s=L0.length(),o=e.near/s,a=e.far/s;if(e.firstHitOnly===!0){let c=this.raycastFirst(Bh,r,o,a);c=yd(c,t,e),c&&n.push(c)}else{let c=this.raycast(Bh,r,o,a);for(let l=0,u=c.length;l<u;l++){let f=yd(c[l],t,e);f&&n.push(f)}}return n}refit(t=null){return(this.indirect?E0:x0)(this,t)}raycast(t,e=Tn,n=0,r=1/0){let s=this._roots,o=[],a=this.indirect?R0:M0;for(let c=0,l=s.length;c<l;c++)a(this,c,e,t,o,n,r);return o}raycastFirst(t,e=Tn,n=0,r=1/0){let s=this._roots,o=null,a=this.indirect?I0:b0;for(let c=0,l=s.length;c<l;c++){let u=a(this,c,e,t,n,r);u!=null&&(o==null||u.distance<o.distance)&&(o=u)}return o}intersectsGeometry(t,e){let n=!1,r=this._roots,s=this.indirect?P0:w0;for(let o=0,a=r.length;o<a&&(n=s(this,o,t,e),!n);o++);return n}shapecast(t){let e=vn.getPrimitive(),n=super.shapecast({...t,intersectsPrimitive:t.intersectsTriangle,scratchPrimitive:e,iterate:this.indirect?S0:_0});return vn.releasePrimitive(e),n}bvhcast(t,e,n){let{intersectsRanges:r,intersectsTriangles:s}=n,o=vn.getPrimitive(),a=this.geometry.index,c=this.geometry.attributes.position,l=vn.getPrimitive(),u=t.geometry.index,f=t.geometry.attributes.position;if(s){if(!(t instanceof i))throw new Error('MeshBVH: "intersectsTriangles" callback can only be used with another MeshBVH.');let p=(g,_,M,x,y,S,m,h)=>{for(let v=M,d=M+x;v<d;v++){let T=t.resolveTriangleIndex(v);Le(l,T*3,u,f),l.a.applyMatrix4(e),l.b.applyMatrix4(e),l.c.applyMatrix4(e),l.needsUpdate=!0;for(let b=g,A=g+_;b<A;b++){let w=this.resolveTriangleIndex(b);if(Le(o,w*3,a,c),o.needsUpdate=!0,s(o,l,w,T,y,S,m,h))return!0}}return!1};if(r){let g=r;r=function(_,M,x,y,S,m,h,v){return g(_,M,x,y,S,m,h,v)?!0:p(_,M,x,y,S,m,h,v)}}else r=p}return super.bvhcast(t,e,{intersectsRanges:r})}intersectsBox(t,e){return Uh.set(t.min,t.max,e),Uh.needsUpdate=!0,this.shapecast({intersectsBounds:n=>Uh.intersectsBox(n),intersectsTriangle:n=>Uh.intersectsTriangle(n)})}intersectsSphere(t){return this.shapecast({intersectsBounds:e=>t.intersectsBox(e),intersectsTriangle:e=>e.intersectsSphere(t)})}closestPointToGeometry(t,e,n={},r={},s=0,o=1/0){return(this.indirect?D0:A0)(this,t,e,n,r,s,o)}closestPointToPoint(t,e={},n=0,r=1/0){return s0(this,t,e,n,r)}};var pw=parseInt("187")>=188,B0=new Ct,Qs=new Fe,F0=new Gn(()=>new we),Sd=new D,O0=new D,Fh=new ne,Md=new D,z0=["getX","getY","getZ"],Oh=class extends ni{get primitiveStride(){return 2}writePrimitiveBounds(t,e,n){let r=this._indirectBuffer,{geometry:s,primitiveStride:o}=this,a=s.attributes.position,c=s.index,l=c?c.count:a.count,f=(r?r[t]:t)*o,p=(f+1)%l;c&&(f=c.getX(f),p=c.getX(p));for(let g=0;g<3;g++){let _=a[z0[g]](f),M=a[z0[g]](p),x=_<M?_:M,y=_>M?_:M;e[n+g]=x,e[n+g+3]=y}return e}shapecast(t){let e=F0.getPrimitive(),n=super.shapecast({...t,intersectsPrimitive:t.intersectsLine,scratchPrimitive:e,iterate:mw});return F0.releasePrimitive(e),n}raycastObject3D(t,e,n=[]){let{matrixWorld:r}=t,{firstHitOnly:s}=e;B0.copy(r).invert(),Qs.copy(e.ray).applyMatrix4(B0);let o=e.params.Line.threshold,a=pw?r.getMaxScaleOnAxis():(t.scale.x+t.scale.y+t.scale.z)/3,c=o/a,l=c*c,u=null,f=1/0;return this.shapecast({boundsTraverseOrder:p=>p.distanceToPoint(Qs.origin),intersectsBounds:p=>{if(Fh.copy(p).expandByScalar(c),s){if(!Qs.intersectBox(Fh,Md))return 0;let g;return Fh.containsPoint(Qs.origin)?g=0:(Md.applyMatrix4(r),g=e.ray.origin.distanceTo(Md)),g<f?1:0}else return Qs.intersectsBox(Fh)?1:0},intersectsLine:(p,g)=>{if(Qs.distanceSqToSegment(p.start,p.end,Sd,O0)>l)return;Sd.applyMatrix4(t.matrixWorld);let M=e.ray.origin.distanceTo(Sd);M<e.near||M>e.far||s&&M>=f||(f=M,g=this.resolvePrimitiveIndex(g),u={distance:M,point:O0.clone().applyMatrix4(r),index:g*this.primitiveStride,face:null,faceIndex:null,barycoord:null,object:t},s||n.push(u))}}),s&&u&&n.push(u),n}},zh=class extends Oh{get primitiveStride(){return 1}constructor(t,e={}){e={...e,indirect:!0},super(t,e)}},bd=class extends zh{getRootRanges(...t){let e=super.getRootRanges(...t);return e.forEach(n=>n.count--),e}};function mw(i,t,e,n,r,s,o){let{geometry:a,primitiveStride:c}=e,{index:l}=a,u=a.attributes.position,f=l?l.count:u.count;for(let p=i,g=t+i;p<g;p++){let M=e.resolvePrimitiveIndex(p)*c,x=(M+1)%f;if(l&&(M=l.getX(M),x=l.getX(x)),o.start.fromBufferAttribute(u,M),o.end.fromBufferAttribute(u,x),n(o,p,r,s))return!0}return!1}var gw=parseInt("187")>=188,V0=new Ct,Or=new Fe,k0=new Gn(()=>new D),Vh=new ne,Td=new D,wd=class extends ni{get primitiveStride(){return 1}writePrimitiveBounds(t,e,n){let r=this._indirectBuffer,{geometry:s}=this,o=s.attributes.position,a=s.index,c=r?r[t]:t;a&&(c=a.getX(c));let l=o.getX(c),u=o.getY(c),f=o.getZ(c);return e[n+0]=l,e[n+1]=u,e[n+2]=f,e[n+3]=l,e[n+4]=u,e[n+5]=f,e}shapecast(t){let e=k0.getPrimitive(),n=super.shapecast({...t,intersectsPrimitive:t.intersectsPoint,scratchPrimitive:e,iterate:_w});return k0.releasePrimitive(e),n}raycastObject3D(t,e,n=[]){let{geometry:r}=this,{matrixWorld:s}=t,{firstHitOnly:o}=e;V0.copy(s).invert(),Or.copy(e.ray).applyMatrix4(V0);let a=e.params.Points.threshold,c=gw?s.getMaxScaleOnAxis():(t.scale.x+t.scale.y+t.scale.z)/3,l=a/c,u=l*l,f=null,p=1/0;return this.shapecast({boundsTraverseOrder:g=>g.distanceToPoint(Or.origin),intersectsBounds:g=>{if(Vh.copy(g).expandByScalar(l),o){if(!Or.intersectBox(Vh,Td))return 0;let _;return Vh.containsPoint(Or.origin)?_=0:(Td.applyMatrix4(s),_=e.ray.origin.distanceTo(Td)),_<p?1:0}else return Or.intersectsBox(Vh)?1:0},intersectsPoint:(g,_)=>{let M=Or.distanceSqToPoint(g);if(M<u){let x=new D;Or.closestPointToPoint(g,x),x.applyMatrix4(s);let y=e.ray.origin.distanceTo(x);if(y<e.near||y>e.far||o&&y>=p)return;p=y,_=this.resolvePrimitiveIndex(_),f={distance:y,distanceToRay:Math.sqrt(M),point:x,index:r.index?r.index.getX(_):_,face:null,faceIndex:null,barycoord:null,object:t},o||n.push(f)}}}),o&&f&&n.push(f),n}};function _w(i,t,e,n,r,s,o){let{geometry:a}=e,{index:c}=a,l=a.attributes.position;for(let u=i,f=t+i;u<f;u++){let p=e.resolvePrimitiveIndex(u),g=c?c.array[p]:p;if(o.fromBufferAttribute(l,g),n(o,u,r,s))return!0}return!1}function G0(i,t){if(i.isInstancedMesh)for(let e=0,n=i.count;e<n;e++)t(e);else if(i.isBatchedMesh){let{instanceCount:e,maxInstanceCount:n}=i,r=0;for(let s=0;s<n&&r<e;s++)xw(i,s)&&(t(s),r++)}else t(0)}function xw(i,t){try{return i.getVisibleAt(t),!0}catch{return!1}}var Wn=new pe,en=new Ct,Ia=new Ct,H0=new ne,to=new qe,Oi=new D,Ca=new Fe,Xn=new _e,W0={},Pa=class extends Nr{constructor(t,e={}){e={precise:!1,includeInstances:!0,matrixWorld:Array.isArray(t)?new Ct:t.matrixWorld,targetLeafSize:1,...e},super();let n=new Set;q0(t,n);let r=Array.from(n),s=Math.ceil(Math.log2(r.length)),o=(1<<s)-1;this.objects=r,this.idBits=s,this.idMask=o,this.primitiveBuffer=null,this.primitiveBufferStride=1,this.precise=e.precise,this.includeInstances=e.includeInstances,this.matrixWorld=e.matrixWorld,this.init(e)}getObjectFromId(t){let{idMask:e,objects:n}=this,r=Ed(t,e);return n[r]}getInstanceFromId(t){let{idMask:e,idBits:n}=this;return Rd(t,n,e)}init(t){let{objects:e,idBits:n,matrixWorld:r}=this;Ia.copy(r).invert(),this.primitiveBuffer=new Uint32Array(this._countPrimitives(e)),this._fillPrimitiveBuffer(e,n,this.primitiveBuffer),super.init(t)}refit(...t){Ia.copy(this.matrixWorld).invert(),super.refit(...t)}writePrimitiveBounds(t,e,n){let{primitiveBuffer:r}=this;this._getPrimitiveBoundingBox(r[t],Ia,H0);let{min:s,max:o}=H0;e[n+0]=s.x,e[n+1]=s.y,e[n+2]=s.z,e[n+3]=o.x,e[n+4]=o.y,e[n+5]=o.z}getRootRanges(){return[{offset:0,count:this.primitiveBuffer.length}]}shapecast(t){return super.shapecast({...t,intersectsPrimitive:t.intersectsObject,scratchPrimitive:null,iterate:yw})}raycast(t,e=[]){let{matrixWorld:n,includeInstances:r}=this,{firstHitOnly:s}=t,o=[];Ia.copy(n).invert(),Ca.copy(t.ray).applyMatrix4(Ia);let a=1/0,c=null;return this.shapecast({boundsTraverseOrder:l=>l.distanceToPoint(Ca.origin),intersectsBounds:l=>{if(s){if(!Ca.intersectBox(l,Oi))return 0;let u;return l.containsPoint(Ca.origin)?u=0:(Oi.applyMatrix4(n),u=t.ray.origin.distanceTo(Oi)),u<a?1:0}else return Ca.intersectsBox(l)?1:0},intersectsObject(l,u){if(l.visible){if(o.length=0,l.isInstancedMesh&&r)Xn.geometry=l.geometry,Xn.material=l.material,l.getMatrixAt(u,Xn.matrixWorld),Xn.matrixWorld.premultiply(l.matrixWorld),Xn.raycast(t,o),o.forEach(f=>{f.object=l,f.instanceId=u}),Xn.material=null;else if(l.isBatchedMesh&&r){if(!l.getVisibleAt(u))return;let f=l.getGeometryIdAt(u),p=l.getGeometryRangeAt(f,W0);Wn.index=l.geometry.index,Wn.attributes=l.geometry.attributes,Wn.setDrawRange(p.start,p.count),Xn.geometry=Wn,Xn.material=l.material,l.getMatrixAt(u,Xn.matrixWorld),Xn.matrixWorld.premultiply(l.matrixWorld),Xn.raycast(t,o),o.forEach(g=>{g.object=l,g.batchId=u}),Xn.material=null,Wn.index=null,Wn.attributes=null,Wn.setDrawRange(0,1/0)}else l.raycast(t,o);s?o.forEach(f=>{f.distance<a&&(a=f.distance,c=f)}):e.push(...o)}}}),s&&c&&e.push(c),e}_getPrimitiveBoundingBox(t,e,n){let{objects:r,idMask:s,idBits:o,precise:a,includeInstances:c}=this,l=Ed(t,s),u=Rd(t,o,s),f=r[l];if(!c&&(f.isInstancedMesh||f.isBatchedMesh))f.boundingBox||f.computeBoundingBox(),f.boundingSphere||f.computeBoundingSphere(),en.copy(f.matrixWorld).premultiply(e),to.copy(f.boundingSphere).applyMatrix4(en),n.copy(f.boundingBox).applyMatrix4(en),Ad(n,to);else if(a)if(f.isInstancedMesh)f.getMatrixAt(u,en),en.premultiply(f.matrixWorld).premultiply(e),X0(f.geometry,en,n);else if(f.isBatchedMesh){let p=f.getGeometryIdAt(u),g=f.getGeometryRangeAt(p,W0);Wn.index=f.geometry.index,Wn.attributes=f.geometry.attributes,Wn.setDrawRange(g.start,g.count),f.getMatrixAt(u,en),en.premultiply(f.matrixWorld).premultiply(e),X0(Wn,en,n),Wn.attributes=null}else en.copy(f.matrixWorld).premultiply(e),n.setFromObject(f,!0).applyMatrix4(e);else if(f.isInstancedMesh)f.geometry.boundingBox||f.geometry.computeBoundingBox(),f.geometry.boundingSphere||f.geometry.computeBoundingSphere(),f.getMatrixAt(u,en),en.premultiply(f.matrixWorld).premultiply(e),to.copy(f.geometry.boundingSphere).applyMatrix4(en),n.copy(f.geometry.boundingBox).applyMatrix4(en),Ad(n,to);else if(f.isBatchedMesh){let p=f.getGeometryIdAt(u);f.getMatrixAt(u,en),en.premultiply(f.matrixWorld).premultiply(e),f.getBoundingSphereAt(p,to).applyMatrix4(en),f.getBoundingBoxAt(p,n).applyMatrix4(en),Ad(n,to)}else n.setFromObject(f,!1).applyMatrix4(e)}_countPrimitives(t){let{includeInstances:e}=this,n=0;return t.forEach(r=>{if(r.isInstancedMesh&&e)n+=r.count;else if(r.isBatchedMesh&&e){if(!("instanceCount"in r))throw new Error("ObjectBVH: Three.js revision >= r169 is required to use BatchedMesh.");n+=r.instanceCount}else n++}),n}_fillPrimitiveBuffer(t,e,n){let{includeInstances:r}=this,s=0;t.forEach((o,a)=>{r?G0(o,c=>{n[s]=c<<e|a,s++}):(n[s]=a,s++)})}};function Ed(i,t){return i&t}function Rd(i,t,e){return(i&~e)>>>t}function q0(i,t=new Set){Array.isArray(i)?i.forEach(e=>q0(e,t)):i.traverse(e=>{(e.isMesh||e.isLine||e.isPoints)&&t.add(e)})}function X0(i,t,e){e.makeEmpty();let n=i.drawRange,r=i.index,s=i.attributes.position,o=n.start,a=r?r.count:s.count,c=Math.min(a-o,n.count);for(let l=o,u=o+c;l<u;l++){let f=l;r&&(f=r.getX(f)),Oi.fromBufferAttribute(s,f).applyMatrix4(t),e.expandByPoint(Oi)}return e}function yw(i,t,e,n,r,s){let{primitiveBuffer:o,objects:a,idMask:c,idBits:l}=e;for(let u=i,f=t+i;u<f;u++){let p=o[u],g=Ed(p,c),_=Rd(p,l,c),M=a[g];if(n(M,_,r,s))return!0}return!1}function Ad(i,t){Oi.copy(t.center).addScalar(-t.radius),i.min.max(Oi),Oi.copy(t.center).addScalar(t.radius),i.max.min(Oi)}var Y0=new D,Z0=new D,J0=new D,zi=new Fe,$0=new Ct,zr=new D,Id=new D,vw=["x","y","z"],kh=parseInt("187")>=169,Sw=parseInt("187")<=161,Gh=new Q,Hh=new Q,Wh=new Q,K0=new D,j0=new D,Q0=new D,Cd=class extends ni{get primitiveStride(){return 3}constructor(t,e={}){if(!t.isMesh)throw new Error("SkinnedMeshBVH: First argument must be a Mesh.");super(t.geometry,{...e,[xi]:!0}),this.mesh=t,e[xi]||this.init(e)}writePrimitiveBounds(t,e,n){let{mesh:r,geometry:s}=this,o=this._indirectBuffer,a=s.index?s.index.array:null,l=(o?o[t]:t)*3,u=l+0,f=l+1,p=l+2;a&&(u=a[u],f=a[f],p=a[p]),r.getVertexPosition(u,Y0),r.getVertexPosition(f,Z0),r.getVertexPosition(p,J0);for(let g=0;g<3;g++){let _=vw[g],M=Y0[_],x=Z0[_],y=J0[_],S=M;x<S&&(S=x),y<S&&(S=y);let m=M;x>m&&(m=x),y>m&&(m=y),e[n+g]=S,e[n+g+3]=m}return e}shapecast(t){let e=new De;return super.shapecast({...t,intersectsPrimitive:t.intersectsTriangle,scratchPrimitive:e,iterate:Mw})}raycastObject3D(t,e,n=[]){let{material:r}=t;if(r===void 0)return;let{matrixWorld:s}=t,{firstHitOnly:o}=e;$0.copy(s).invert(),zi.copy(e.ray).applyMatrix4($0);let a=null,c=1/0;return this.shapecast({boundsTraverseOrder:l=>l.distanceToPoint(zi.origin),intersectsBounds:l=>{if(o){if(!zi.intersectBox(l,Id))return 0;let u;return l.containsPoint(zi.origin)?u=0:(Id.applyMatrix4(s),u=e.ray.origin.distanceTo(Id)),u<c?1:0}else return zi.intersectsBox(l)?1:0},intersectsTriangle:(l,u)=>{let f=null;if(r.side===Tn?f=zi.intersectTriangle(l.a,l.b,l.c,!0,zr):r.side===Ve?f=zi.intersectTriangle(l.c,l.b,l.a,!0,zr):f=zi.intersectTriangle(l.a,l.b,l.c,!1,zr),!f)return;f=f.clone().applyMatrix4(s);let p=e.ray.origin.distanceTo(f);if(p>=e.near&&p<=e.far){if(o&&p>=c)return;let{geometry:g}=this,{index:_}=g,M=this.resolvePrimitiveIndex(u),x=M*3,y=x+0,S=x+1,m=x+2;_&&(y=_.array[y],S=_.array[S],m=_.array[m]);let h={distance:p,point:f.clone(),object:t,uv:null,uv1:null,normal:null,face:{a:y,b:S,c:m,normal:ae.getNormal(l.a,l.b,l.c,new D),materialIndex:0},faceIndex:M};if(kh){let b=new D;ae.getBarycoord(zr,l.a,l.b,l.c,b),h.barycoord=b}let v=g.attributes.uv,d=g.attributes.uv1,T=g.attributes.normal;if(v){Gh.fromBufferAttribute(v,y),Hh.fromBufferAttribute(v,S),Wh.fromBufferAttribute(v,m),h.uv=new Q;let b=ae.getInterpolation(zr,l.a,l.b,l.c,Gh,Hh,Wh,h.uv);kh||(h.uv=b)}if(d){Gh.fromBufferAttribute(d,y),Hh.fromBufferAttribute(d,S),Wh.fromBufferAttribute(d,m),h.uv1=new Q;let b=ae.getInterpolation(zr,l.a,l.b,l.c,Gh,Hh,Wh,h.uv1);kh||(h.uv1=b),Sw&&(h.uv2=h.uv1)}if(T){K0.fromBufferAttribute(T,y),j0.fromBufferAttribute(T,S),Q0.fromBufferAttribute(T,m),h.normal=new D;let b=ae.getInterpolation(zr,l.a,l.b,l.c,K0,j0,Q0,h.normal);h.normal.dot(zi.direction)>0&&h.normal.multiplyScalar(-1),kh||(h.normal=b)}c=h.distance,a=h,o||n.push(h)}}}),o&&a&&n.push(a),n}};function Mw(i,t,e,n,r,s,o){let{mesh:a,geometry:c}=e,l=c.index?c.index.array:null;for(let u=i,f=t+i;u<f;u++){let p=e.resolvePrimitiveIndex(u),g=3*p+0,_=3*p+1,M=3*p+2;if(l&&(g=l[g],_=l[_],M=l[M]),a.getVertexPosition(g,o.a),a.getVertexPosition(_,o.b),a.getVertexPosition(M,o.c),o.needsUpdate=!0,n(o,u,r,s))return!0}return!1}var Da=new ne,t_=new Ct,Pd=new D,Dd=class extends Be{get isMesh(){return!this.displayEdges}get isLineSegments(){return this.displayEdges}get isLine(){return this.displayEdges}getVertexPosition(...t){return _e.prototype.getVertexPosition.call(this,...t)}constructor(t,e,n=10,r=0){super(),this.material=e,this.geometry=new pe,this.name="BVHRootHelper",this.depth=n,this.displayParents=!1,this.bvh=t,this.displayEdges=!0,this._group=r}raycast(){}intersectsFrustum(t){return t.intersectsObject(this)}update(){let t=this.bvh;this.geometry.dispose(),this.visible=!1,t&&(this.geometry=this.getGeometry(t),this.visible=!0)}getGeometry(t){let e=this._group,n=null;if(e!==-1)n=this.getBVHBoundPositions(t,e);else{let o=t._roots.map((l,u)=>this.getBVHBoundPositions(t,u)),a=o.reduce((l,u)=>l+u.length,0);n=new Float32Array(a);let c=0;o.forEach(l=>{n.set(l,c),c+=l.length})}let r=this.getBVHBoundIndices(n),s=new pe;return s.setIndex(new xe(r,1,!1)),s.setAttribute("position",new xe(n,3,!1)),s}getBVHBoundIndices(t){let e=t.length/24,n,r;this.displayEdges?r=new Uint8Array([0,4,1,5,2,6,3,7,0,2,1,3,4,6,5,7,0,1,2,3,4,5,6,7]):r=new Uint8Array([0,1,2,2,1,3,4,6,5,6,7,5,1,4,5,0,4,1,2,3,6,3,7,6,0,2,4,2,6,4,1,5,3,3,5,7]),t.length>65535?n=new Uint32Array(r.length*e):n=new Uint16Array(r.length*e);let s=r.length;for(let o=0;o<e;o++){let a=o*8,c=o*s;for(let l=0;l<s;l++)n[c+l]=a+r[l]}return n}getBVHBoundPositions(t,e=0,n=null){let r=this.depth-1,s=this.displayParents,o=0;t.traverse((l,u,f)=>{if(me(0,f,Da),Da.isEmpty())return!0;if(l>=r||u)return o++,!0;s&&o++},e);let a=0,c=new Float32Array(24*o);return t.traverse((l,u,f)=>{if(me(0,f,Da),Da.isEmpty())return!0;let p=l>=r||u;if(p||s){let{min:g,max:_}=Da;for(let M=-1;M<=1;M+=2){let x=M<0?g.x:_.x;for(let y=-1;y<=1;y+=2){let S=y<0?g.y:_.y;for(let m=-1;m<=1;m+=2){let h=m<0?g.z:_.z;Pd.set(x,S,h),n&&Pd.applyMatrix4(n),Pd.toArray(c,a),a+=3}}}return p}},e),c}},Ld=class i extends ui{get color(){return this.edgeMaterial.color}get opacity(){return this.edgeMaterial.opacity}set opacity(t){this.edgeMaterial.opacity=t,this.meshMaterial.opacity=t}get objectIndex(){return console.warn('BVHHelper: "objectIndex" has been renamed "instanceId".'),this.instanceId}set objectIndex(t){console.warn('BVHHelper: "objectIndex" has been renamed "instanceId".'),this.instanceId=t}constructor(t=null,e=null,n=10){t instanceof ii&&(n=e||10,e=t,t=null),typeof e=="number"&&(n=e,e=null),super(),this.name="BVHHelper",this.depth=n,this.mesh=t,this.bvh=e,this.displayParents=!1,this.displayEdges=!0,this.instanceId=0,this.displayChildBVHs=!1,this._roots=[],this._childHelpers=[];let r=new Mr({color:65416,transparent:!0,opacity:.3,depthWrite:!1}),s=new Sr({color:65416,transparent:!0,opacity:.3,depthWrite:!1});s.color=r.color,this.edgeMaterial=r,this.meshMaterial=s,this.update()}update(){let t=this.mesh,e=this.instanceId,n=this.bvh||t.boundsTree||t.geometry&&t.geometry.boundsTree||null;if(t&&t.isBatchedMesh&&t.boundsTrees&&!n&&e>=0){let c=(t._drawInfo||t._instanceInfo)[e];c&&(n=t.boundsTrees[c.geometryIndex]||n)}let r=n?n._roots.length:0;for(;this._roots.length>r;){let c=this._roots.pop();c.geometry.dispose(),this.remove(c)}for(let c=0;c<r;c++){let{depth:l,edgeMaterial:u,meshMaterial:f,displayParents:p,displayEdges:g}=this;if(c>=this._roots.length){let M=new Dd(n,u,l,c);this.add(M),this._roots.push(M)}let _=this._roots[c];_.bvh=n,_.depth=l,_.displayParents=p,_.displayEdges=g,_.material=g?u:f,_.update()}let s=this._childHelpers,o=this.displayChildBVHs&&n instanceof Pa?n.primitiveBuffer:[],a=o.length;for(;s.length>a;){let c=s.pop();c._disposeGeometry(),this.remove(c)}for(let c=0;c<a;c++){let l=n.getObjectFromId(o[c]);if(c>=s.length){let f=new i(l,this.depth);f.edgeMaterial.dispose(),f.meshMaterial.dispose(),f.edgeMaterial=this.edgeMaterial,f.meshMaterial=this.meshMaterial,this.add(f),s.push(f)}let u=s[c];u.mesh=l,u.instanceId=n.getInstanceFromId(o[c]),u.depth=this.depth,u.displayParents=this.displayParents,u.displayEdges=this.displayEdges,u.update()}}updateMatrixWorld(...t){let e=this.mesh,n=this.parent,r=this.instanceId;e!==null&&(e.updateWorldMatrix(!0,!1),n?this.matrix.copy(n.matrixWorld).invert().multiply(e.matrixWorld):this.matrix.copy(e.matrixWorld),(e.isInstancedMesh||e.isBatchedMesh)&&r>=0&&(e.getMatrixAt(r,t_),this.matrix.multiply(t_)),this.matrix.decompose(this.position,this.quaternion,this.scale)),super.updateMatrixWorld(...t)}copy(t){this.depth=t.depth,this.mesh=t.mesh,this.bvh=t.bvh,this.opacity=t.opacity,this.color.copy(t.color)}clone(){return new i().copy(this)}dispose(){this.edgeMaterial.dispose(),this.meshMaterial.dispose(),this._disposeGeometry()}_disposeGeometry(){this._roots.forEach(t=>t.geometry.dispose()),this._childHelpers.forEach(t=>t._disposeGeometry())}};var Nd=new ne,La=new ne;function e_(i){switch(typeof i){case"number":return 8;case"string":return i.length*2;case"boolean":return 4;default:return 0}}function bw(i){return/(Uint|Int|Float)(8|16|32)Array/.test(i.constructor.name)}function Tw(i,t){let e={nodeCount:0,leafNodeCount:0,depth:{min:1/0,max:-1/0},primitives:{min:1/0,max:-1/0},splits:[0,0,0],surfaceAreaScore:0};return i.traverse((n,r,s,o,a)=>{let c=s[3]-s[0],l=s[4]-s[1],u=s[5]-s[2],f=2*(c*l+l*u+u*c);e.nodeCount++,r?(e.leafNodeCount++,e.depth.min=Math.min(n,e.depth.min),e.depth.max=Math.max(n,e.depth.max),e.primitives.min=Math.min(a,e.primitives.min),e.primitives.max=Math.max(a,e.primitives.max),e.surfaceAreaScore+=f*1.25*a):(e.splits[o]++,e.surfaceAreaScore+=f*1)},t),e.primitives.min===1/0&&(e.primitives.min=0,e.primitives.max=0),e.depth.min===1/0&&(e.depth.min=0,e.depth.max=0),e}function n_(i){return i._roots.map((t,e)=>Tw(i,e))}function i_(i){let t=new Set,e=[i],n=0;for(;e.length;){let r=e.pop();if(!t.has(r)){t.add(r);for(let s in r){if(!Object.hasOwn(r,s))continue;n+=e_(s);let o=r[s];o&&(typeof o=="object"||typeof o=="function")?bw(o)||Th()&&o instanceof SharedArrayBuffer||o instanceof ArrayBuffer?n+=o.byteLength:e.push(o):n+=e_(o)}}}return n}function r_(i){let t=[],e=new Float32Array(6),n=!0;return i.traverse((r,s,o,a,c)=>{let l={depth:r,isLeaf:s,boundingData:o,offset:a,count:c};t[r]=l,me(0,o,Nd);let u=t[r-1];if(s){i.writePrimitiveRangeBounds(a,c,e,0),La.min.set(e[0],e[1],e[2]),La.max.set(e[3],e[4],e[5]);let f=Nd.containsBox(La);console.assert(f,"Leaf bounds does not fully contain primitives."),n=n&&f}if(u){me(0,u.boundingData,La);let f=La.containsBox(Nd);console.assert(f,"Parent bounds does not fully contain child."),n=n&&f}}),n}function s_(i){let t=[];return i.traverse((e,n,r,s,o)=>{let a={bounds:me(0,r,new ne)};n?(a.count=o,a.offset=s):(a.left=null,a.right=null),t[e]=a;let c=t[e-1];c&&(c.left===null?c.left=a:c.right=a)}),t[0]}var ww=parseInt("187")>=166,eo={Mesh:_e.prototype.raycast,Line:Ji.prototype.raycast,LineSegments:br.prototype.raycast,LineLoop:Ms.prototype.raycast,Points:Tr.prototype.raycast,BatchedMesh:Lo.prototype.raycast},sn=new _e,Xh=[];function Aw(i,t){if(this.isBatchedMesh)Ew.call(this,i,t);else{let{geometry:e}=this;if(e.boundsTree)e.boundsTree.raycastObject3D(this,i,t);else{let n;if(this instanceof _e)n=eo.Mesh;else if(this instanceof br)n=eo.LineSegments;else if(this instanceof Ms)n=eo.LineLoop;else if(this instanceof Ji)n=eo.Line;else if(this instanceof Tr)n=eo.Points;else throw new Error("BVH: Fallback raycast function not found.");n.call(this,i,t)}}}function Ew(i,t){if(this.boundsTrees){let e=this.boundsTrees,n=this._drawInfo||this._instanceInfo,r=this._drawRanges||this._geometryInfo,s=this.matrixWorld;sn.material=this.material,sn.geometry=this.geometry;let o=sn.geometry.boundsTree,a=sn.geometry.drawRange;sn.geometry.boundingSphere===null&&(sn.geometry.boundingSphere=new qe);for(let c=0,l=n.length;c<l;c++){if(!this.getVisibleAt(c))continue;let u=n[c].geometryIndex;if(sn.geometry.boundsTree=e[u],this.getMatrixAt(c,sn.matrixWorld).premultiply(s),!sn.geometry.boundsTree){this.getBoundingBoxAt(u,sn.geometry.boundingBox),this.getBoundingSphereAt(u,sn.geometry.boundingSphere);let f=r[u];sn.geometry.setDrawRange(f.start,f.count)}sn.raycast(i,Xh);for(let f=0,p=Xh.length;f<p;f++){let g=Xh[f];g.object=this,g.batchId=c,t.push(g)}Xh.length=0}sn.geometry.boundsTree=o,sn.geometry.drawRange=a,sn.material=null,sn.geometry=null}else eo.BatchedMesh.call(this,i,t)}function Rw(i={}){let{type:t=ii}=i;return this.boundsTree=new t(this,i),this.boundsTree}function Iw(){this.boundsTree=null}function Cw(i=-1,t={}){if(!ww)throw new Error("BatchedMesh: Three r166+ is required to compute bounds trees.");t={...t,range:null};let e=this._drawRanges||this._geometryInfo,n=this._geometryCount;this.boundsTrees||(this.boundsTrees=new Array(n).fill(null));let r=this.boundsTrees;for(;r.length<n;)r.push(null);if(i<0){for(let s=0;s<n;s++)t.range=e[s],r[s]=new ii(this.geometry,t);return r}else return i<e.length&&(t.range=e[i],r[i]=new ii(this.geometry,t)),r[i]||null}function Pw(i=-1){i<0?this.boundsTrees.fill(null):i<this.boundsTrees.length&&(this.boundsTrees[i]=null)}function Dw(i){switch(i){case 1:return"R";case 2:return"RG";case 3:return"RGBA";case 4:return"RGBA"}throw new Error}function Lw(i){switch(i){case 1:return Bs;case 2:return mi;case 3:return Ye;case 4:return Ye}}function o_(i){switch(i){case 1:return Pr;case 2:return ir;case 3:return rr;case 4:return rr}}var no=class extends Cn{constructor(){super(),this.minFilter=Ce,this.magFilter=Ce,this.generateMipmaps=!1,this.overrideItemSize=null,this._forcedType=null}updateFrom(t){let e=this.overrideItemSize,n=t.itemSize,r=t.count;if(e!==null){if(n*r%e!==0)throw new Error("VertexAttributeTexture: overrideItemSize must divide evenly into buffer length.");t.itemSize=e,t.count=r*n/e}let s=t.itemSize,o=t.count,a=t.normalized,c=t.array.constructor,l=c.BYTES_PER_ELEMENT,u=this._forcedType,f=s;if(u===null)switch(c){case Float32Array:u=ke;break;case Uint8Array:case Uint16Array:case Uint32Array:u=Ze;break;case Int8Array:case Int16Array:case Int32Array:u=Ni;break}let p,g,_,M,x=Dw(s);switch(u){case ke:_=1,g=Lw(s),a&&l===1?(M=c,x+="8",c===Uint8Array?p=rn:(p=Us,x+="_SNORM")):(M=Float32Array,x+="32F",p=ke);break;case Ni:x+=l*8+"I",_=a?Math.pow(2,c.BYTES_PER_ELEMENT*8-1):1,g=o_(s),l===1?(M=Int8Array,p=Us):l===2?(M=Int16Array,p=na):(M=Int32Array,p=Ni);break;case Ze:x+=l*8+"UI",_=a?Math.pow(2,c.BYTES_PER_ELEMENT*8-1):1,g=o_(s),l===1?(M=Uint8Array,p=rn):l===2?(M=Uint16Array,p=nr):(M=Uint32Array,p=Ze);break}f===3&&(g===Ye||g===rr)&&(f=4);let y=Math.ceil(Math.sqrt(o))||1,S=f*y*y,m=new M(S),h=t.normalized;t.normalized=!1;for(let v=0;v<o;v++){let d=f*v;m[d]=t.getX(v)/_,s>=2&&(m[d+1]=t.getY(v)/_),s>=3&&(m[d+2]=t.getZ(v)/_,f===4&&(m[d+3]=1)),s>=4&&(m[d+3]=t.getW(v)/_)}t.normalized=h,this.internalFormat=x,this.format=g,this.type=p,this.image.width=y,this.image.height=y,this.image.data=m,this.needsUpdate=!0,this.dispose(),t.itemSize=n,t.count=r}},Na=class extends no{constructor(){super(),this._forcedType=Ze}},Ud=class extends no{constructor(){super(),this._forcedType=Ni}},Ua=class extends no{constructor(){super(),this._forcedType=ke}};var Bd=class{constructor(){this.index=new Na,this.position=new Ua,this.bvhBounds=new Cn,this.bvhContents=new Cn,this._cachedIndexAttr=null,this.index.overrideItemSize=3}updateFrom(t){let{geometry:e}=t;if(Uw(t,this.bvhBounds,this.bvhContents),this.position.updateFrom(e.attributes.position),t.indirect){let n=t._indirectBuffer;if(this._cachedIndexAttr===null||this._cachedIndexAttr.count!==n.length)if(e.index)this._cachedIndexAttr=e.index.clone();else{let r=ad(xa(e));this._cachedIndexAttr=new xe(r,1,!1)}Nw(e,n,this._cachedIndexAttr),this.index.updateFrom(this._cachedIndexAttr)}else this.index.updateFrom(e.index)}dispose(){let{index:t,position:e,bvhBounds:n,bvhContents:r}=this;t&&t.dispose(),e&&e.dispose(),n&&n.dispose(),r&&r.dispose()}};function Nw(i,t,e){let n=e.array,r=i.index?i.index.array:null;for(let s=0,o=t.length;s<o;s++){let a=3*s,c=3*t[s];for(let l=0;l<3;l++)n[a+l]=r?r[c+l]:c+l}}function Uw(i,t,e){let n=i._roots;if(n.length!==1)throw new Error("MeshBVHUniformStruct: Multi-root BVHs not supported.");let r=n[0],s=new Uint16Array(r),o=new Uint32Array(r),a=new Float32Array(r),c=r.byteLength/32,l=2*Math.ceil(Math.sqrt(c/2)),u=new Float32Array(4*l*l),f=Math.ceil(Math.sqrt(c)),p=new Uint32Array(2*f*f);for(let g=0;g<c;g++){let _=g*32/4,M=_*2,x=_;for(let y=0;y<3;y++)u[8*g+0+y]=a[x+0+y],u[8*g+4+y]=a[x+3+y];if(fe(M,s)){let y=Ae(M,s),S=ye(_,o),m=-65536|y;p[g*2+0]=m,p[g*2+1]=S}else{let y=o[_+6],S=sr(_,o);p[g*2+0]=S,p[g*2+1]=y}}t.image.data=u,t.image.width=l,t.image.height=l,t.format=Ye,t.type=ke,t.internalFormat="RGBA32F",t.minFilter=Ce,t.magFilter=Ce,t.generateMipmaps=!1,t.needsUpdate=!0,t.dispose(),e.image.data=p,e.image.width=f,e.image.height=f,e.format=ir,e.type=Ze,e.internalFormat="RG32UI",e.minFilter=Ce,e.magFilter=Ce,e.generateMipmaps=!1,e.needsUpdate=!0,e.dispose()}var Vr=new D,kr=new D,Gr=new D,a_=new de,qh=new D,Fd=new D,c_=new de,l_=new de,Yh=new Ct,h_=new Ct;function Ba(i,t){if(!i&&!t)return;let e=i.count===t.count,n=i.normalized===t.normalized,r=i.array.constructor===t.array.constructor,s=i.itemSize===t.itemSize;if(!e||!n||!r||!s)throw new Error}function Fa(i,t=null){let e=i.array.constructor,n=i.normalized,r=i.itemSize,s=t===null?i.count:t;return new xe(new e(r*s),r,n)}function f_(i,t,e=0){if(i.isInterleavedBufferAttribute){let n=i.itemSize;for(let r=0,s=i.count;r<s;r++){let o=r+e;t.setX(o,i.getX(r)),n>=2&&t.setY(o,i.getY(r)),n>=3&&t.setZ(o,i.getZ(r)),n>=4&&t.setW(o,i.getW(r))}}else{let n=t.array,r=n.constructor,s=n.BYTES_PER_ELEMENT*i.itemSize*e;new r(n.buffer,s,i.array.length).set(i.array)}}function Bw(i,t,e){let n=i.elements,r=t.elements;for(let s=0,o=r.length;s<o;s++)n[s]+=r[s]*e}function u_(i,t,e){let n=i.skeleton,r=i.geometry,s=n.bones,o=n.boneInverses;c_.fromBufferAttribute(r.attributes.skinIndex,t),l_.fromBufferAttribute(r.attributes.skinWeight,t),Yh.elements.fill(0);for(let a=0;a<4;a++){let c=l_.getComponent(a);if(c!==0){let l=c_.getComponent(a);h_.multiplyMatrices(s[l].matrixWorld,o[l]),Bw(Yh,h_,c)}}return Yh.multiply(i.bindMatrix).premultiply(i.bindMatrixInverse),e.transformDirection(Yh),e}function Od(i,t,e,n,r){qh.set(0,0,0);for(let s=0,o=i.length;s<o;s++){let a=t[s],c=i[s];a!==0&&(Fd.fromBufferAttribute(c,n),e?qh.addScaledVector(Fd,a):qh.addScaledVector(Fd.sub(r),a))}r.add(qh)}function Fw(i,t={useGroups:!1,updateIndex:!1,skipAttributes:[]},e=new pe){let n=i[0].index!==null,{useGroups:r=!1,updateIndex:s=!1,skipAttributes:o=[]}=t,a=new Set(Object.keys(i[0].attributes)),c={},l=0;e.clearGroups();for(let u=0;u<i.length;++u){let f=i[u],p=0;if(n!==(f.index!==null))throw new Error("StaticGeometryGenerator: All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.");for(let g in f.attributes){if(!a.has(g))throw new Error('StaticGeometryGenerator: All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.');c[g]===void 0&&(c[g]=[]),c[g].push(f.attributes[g]),p++}if(p!==a.size)throw new Error("StaticGeometryGenerator: Make sure all geometries have the same number of attributes.");if(r){let g;if(n)g=f.index.count;else if(f.attributes.position!==void 0)g=f.attributes.position.count;else throw new Error("StaticGeometryGenerator: The geometry must have either an index or a position attribute");e.addGroup(l,g,u),l+=g}}if(n){let u=!1;if(!e.index){let f=0;for(let p=0;p<i.length;++p)f+=i[p].index.count;e.setIndex(new xe(new Uint32Array(f),1,!1)),u=!0}if(s||u){let f=e.index,p=0,g=0;for(let _=0;_<i.length;++_){let M=i[_],x=M.index;if(o[_]!==!0)for(let y=0;y<x.count;++y)f.setX(p,x.getX(y)+g),p++;g+=M.attributes.position.count}}}for(let u in c){let f=c[u];if(!(u in e.attributes)){let _=0;for(let M in f)_+=f[M].count;e.setAttribute(u,Fa(c[u][0],_))}let p=e.attributes[u],g=0;for(let _=0,M=f.length;_<M;_++){let x=f[_];o[_]!==!0&&f_(x,p,g),g+=x.count}}return e}function Ow(i,t){if(i===null||t===null)return i===t;if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function zw(i){let{index:t,attributes:e}=i;if(t)for(let n=0,r=t.count;n<r;n+=3){let s=t.getX(n),o=t.getX(n+2);t.setX(n,o),t.setX(n+2,s)}else for(let n in e){let r=e[n],s=r.itemSize;for(let o=0,a=r.count;o<a;o+=3)for(let c=0;c<s;c++){let l=r.getComponent(o,c),u=r.getComponent(o+2,c);r.setComponent(o,c,u),r.setComponent(o+2,c,l)}}return i}var zd=class{constructor(t){this.matrixWorld=new Ct,this.geometryHash=null,this.boneMatrices=null,this.primitiveCount=-1,this.mesh=t,this.update()}update(){let t=this.mesh,e=t.geometry,n=t.skeleton,r=(e.index?e.index.count:e.attributes.position.count)/3;if(this.matrixWorld.copy(t.matrixWorld),this.geometryHash=e.attributes.position.version,this.primitiveCount=r,n){n.boneTexture||n.computeBoneTexture(),n.update();let s=n.boneMatrices;!this.boneMatrices||this.boneMatrices.length!==s.length?this.boneMatrices=s.slice():this.boneMatrices.set(s)}else this.boneMatrices=null}didChange(){let t=this.mesh,e=t.geometry,n=(e.index?e.index.count:e.attributes.position.count)/3;return!(this.matrixWorld.equals(t.matrixWorld)&&this.geometryHash===e.attributes.position.version&&Ow(t.skeleton&&t.skeleton.boneMatrices||null,this.boneMatrices)&&this.primitiveCount===n)}},Vd=class{constructor(t){Array.isArray(t)||(t=[t]);let e=[];t.forEach(n=>{n.traverseVisible(r=>{r.isMesh&&e.push(r)})}),this.meshes=e,this.useGroups=!0,this.applyWorldTransforms=!0,this.attributes=["position","normal","color","tangent","uv","uv2"],this._intermediateGeometry=new Array(e.length).fill().map(()=>new pe),this._diffMap=new WeakMap}getMaterials(){let t=[];return this.meshes.forEach(e=>{Array.isArray(e.material)?t.push(...e.material):t.push(e.material)}),t}generate(t=new pe){let e=[],{meshes:n,useGroups:r,_intermediateGeometry:s,_diffMap:o}=this;for(let a=0,c=n.length;a<c;a++){let l=n[a],u=s[a],f=o.get(l);!f||f.didChange(l)?(this._convertToStaticGeometry(l,u),e.push(!1),f?f.update():o.set(l,new zd(l))):e.push(!0)}if(s.length===0){t.setIndex(null);let a=t.attributes;for(let c in a)t.deleteAttribute(c);for(let c in this.attributes)t.setAttribute(this.attributes[c],new xe(new Float32Array(0),4,!1))}else Fw(s,{useGroups:r,skipAttributes:e},t);for(let a in t.attributes)t.attributes[a].needsUpdate=!0;return t}_convertToStaticGeometry(t,e=new pe){let n=t.geometry,r=this.applyWorldTransforms,s=this.attributes.includes("normal"),o=this.attributes.includes("tangent"),a=n.attributes,c=e.attributes;!e.index&&n.index&&(e.index=n.index.clone()),c.position||e.setAttribute("position",Fa(a.position)),s&&!c.normal&&a.normal&&e.setAttribute("normal",Fa(a.normal)),o&&!c.tangent&&a.tangent&&e.setAttribute("tangent",Fa(a.tangent)),Ba(n.index,e.index),Ba(a.position,c.position),s&&Ba(a.normal,c.normal),o&&Ba(a.tangent,c.tangent);let l=a.position,u=s?a.normal:null,f=o?a.tangent:null,p=n.morphAttributes.position,g=n.morphAttributes.normal,_=n.morphAttributes.tangent,M=n.morphTargetsRelative,x=t.morphTargetInfluences,y=new Zt;y.getNormalMatrix(t.matrixWorld),n.index&&e.index.array.set(n.index.array);for(let S=0,m=a.position.count;S<m;S++)Vr.fromBufferAttribute(l,S),u&&kr.fromBufferAttribute(u,S),f&&(a_.fromBufferAttribute(f,S),Gr.fromBufferAttribute(f,S)),x&&(p&&Od(p,x,M,S,Vr),g&&Od(g,x,M,S,kr),_&&Od(_,x,M,S,Gr)),t.isSkinnedMesh&&(t.applyBoneTransform(S,Vr),u&&u_(t,S,kr),f&&u_(t,S,Gr)),r&&Vr.applyMatrix4(t.matrixWorld),c.position.setXYZ(S,Vr.x,Vr.y,Vr.z),u&&(r&&kr.applyNormalMatrix(y),c.normal.setXYZ(S,kr.x,kr.y,kr.z)),f&&(r&&Gr.transformDirection(t.matrixWorld),c.tangent.setXYZW(S,Gr.x,Gr.y,Gr.z,a_.w));for(let S in this.attributes){let m=this.attributes[S];m==="position"||m==="tangent"||m==="normal"||!(m in a)||(c[m]||e.setAttribute(m,Fa(a[m])),Ba(a[m],c[m]),f_(a[m],c[m]))}return t.matrixWorld.determinant()<0&&zw(e),e}};var Zh={};Ap(Zh,{bvh_distance_functions:()=>Gd,bvh_ray_functions:()=>Hd,bvh_struct_definitions:()=>Wd,common_functions:()=>kd});var kd=`

// A stack of uint32 indices can can store the indices for
// a perfectly balanced tree with a depth up to 31. Lower stack
// depth gets higher performance.
//
// However not all trees are balanced. Best value to set this to
// is the trees max depth.
#ifndef BVH_STACK_DEPTH
#define BVH_STACK_DEPTH 60
#endif

#ifndef INFINITY
#define INFINITY 1e20
#endif

// Utilities
uvec4 uTexelFetch1D( usampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

ivec4 iTexelFetch1D( isampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

vec4 texelFetch1D( sampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

vec4 textureSampleBarycoord( sampler2D tex, vec3 barycoord, uvec3 faceIndices ) {

	return
		barycoord.x * texelFetch1D( tex, faceIndices.x ) +
		barycoord.y * texelFetch1D( tex, faceIndices.y ) +
		barycoord.z * texelFetch1D( tex, faceIndices.z );

}

void ndcToCameraRay(
	vec2 coord, mat4 cameraWorld, mat4 invProjectionMatrix,
	out vec3 rayOrigin, out vec3 rayDirection
) {

	// get camera look direction and near plane for camera clipping
	vec4 lookDirection = cameraWorld * vec4( 0.0, 0.0, - 1.0, 0.0 );
	vec4 nearVector = invProjectionMatrix * vec4( 0.0, 0.0, - 1.0, 1.0 );
	float near = abs( nearVector.z / nearVector.w );

	// get the camera direction and position from camera matrices
	vec4 origin = cameraWorld * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec4 direction = invProjectionMatrix * vec4( coord, 0.5, 1.0 );
	direction /= direction.w;
	direction = cameraWorld * direction - origin;

	// slide the origin along the ray until it sits at the near clip plane position
	origin.xyz += direction.xyz * near / dot( direction, lookDirection );

	rayOrigin = origin.xyz;
	rayDirection = direction.xyz;

}
`;var Gd=`

float dot2( vec3 v ) {

	return dot( v, v );

}

// implementation from https://www.shadertoy.com/view/ttfGWl, though method 2 has been removed
// and is now available at this fork: https://www.shadertoy.com/view/WlB3zW
vec3 closestPointToTriangle( vec3 p, vec3 v0, vec3 v1, vec3 v2, out vec3 barycoord ) {

    vec3 v10 = v1 - v0;
    vec3 v21 = v2 - v1;
    vec3 v02 = v0 - v2;

	vec3 p0 = p - v0;
	vec3 p1 = p - v1;
	vec3 p2 = p - v2;

    vec3 nor = cross( v10, v02 );

    // method 2, in barycentric space
    vec3  q = cross( nor, p0 );
    float d = 1.0 / dot2( nor );
    float u = d * dot( q, v02 );
    float v = d * dot( q, v10 );
    float w = 1.0 - u - v;

	if( u < 0.0 ) {

		w = clamp( dot( p2, v02 ) / dot2( v02 ), 0.0, 1.0 );
		u = 0.0;
		v = 1.0 - w;

	} else if( v < 0.0 ) {

		u = clamp( dot( p0, v10 ) / dot2( v10 ), 0.0, 1.0 );
		v = 0.0;
		w = 1.0 - u;

	} else if( w < 0.0 ) {

		v = clamp( dot( p1, v21 ) / dot2( v21 ), 0.0, 1.0 );
		w = 0.0;
		u = 1.0 - v;

	}

	// output the barycoord in v0, v1, v2 weight order
	barycoord = vec3( w, u, v );
    return u * v1 + v * v2 + w * v0;

}

float distanceToTriangles(
	// geometry info and triangle range
	sampler2D positionAttr, usampler2D indexAttr, uint offset, uint count,

	// point and cut off range
	vec3 point, float closestDistanceSquared,

	// outputs
	inout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord, inout float side, inout vec3 outPoint
) {

	bool found = false;
	vec3 localBarycoord;
	for ( uint i = offset, l = offset + count; i < l; i ++ ) {

		uvec3 indices = uTexelFetch1D( indexAttr, i ).xyz;
		vec3 a = texelFetch1D( positionAttr, indices.x ).rgb;
		vec3 b = texelFetch1D( positionAttr, indices.y ).rgb;
		vec3 c = texelFetch1D( positionAttr, indices.z ).rgb;

		// get the closest point and barycoord
		vec3 closestPoint = closestPointToTriangle( point, a, b, c, localBarycoord );
		vec3 delta = point - closestPoint;
		float sqDist = dot2( delta );
		if ( sqDist < closestDistanceSquared ) {

			// set the output results
			closestDistanceSquared = sqDist;
			faceIndices = uvec4( indices.xyz, i );
			faceNormal = normalize( cross( a - b, b - c ) );
			barycoord = localBarycoord;
			outPoint = closestPoint;
			side = sign( dot( faceNormal, delta ) );

		}

	}

	return closestDistanceSquared;

}

float distanceSqToBounds( vec3 point, vec3 boundsMin, vec3 boundsMax ) {

	vec3 clampedPoint = clamp( point, boundsMin, boundsMax );
	vec3 delta = point - clampedPoint;
	return dot( delta, delta );

}

float distanceSqToBVHNodeBoundsPoint( vec3 point, sampler2D bvhBounds, uint currNodeIndex ) {

	uint cni2 = currNodeIndex * 2u;
	vec3 boundsMin = texelFetch1D( bvhBounds, cni2 ).xyz;
	vec3 boundsMax = texelFetch1D( bvhBounds, cni2 + 1u ).xyz;
	return distanceSqToBounds( point, boundsMin, boundsMax );

}

// use a macro to hide the fact that we need to expand the struct into separate fields
#define	bvhClosestPointToPoint(		bvh,		point, maxDistance, faceIndices, faceNormal, barycoord, side, outPoint	)	_bvhClosestPointToPoint(		bvh.position, bvh.index, bvh.bvhBounds, bvh.bvhContents,		point, maxDistance, faceIndices, faceNormal, barycoord, side, outPoint	)

float _bvhClosestPointToPoint(
	// bvh info
	sampler2D bvh_position, usampler2D bvh_index, sampler2D bvh_bvhBounds, usampler2D bvh_bvhContents,

	// point to check
	vec3 point, float maxDistance,

	// output variables
	inout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord,
	inout float side, inout vec3 outPoint
 ) {

	// stack needs to be twice as long as the deepest tree we expect because
	// we push both the left and right child onto the stack every traversal
	int pointer = 0;
	uint stack[ BVH_STACK_DEPTH ];
	stack[ 0 ] = 0u;

	float closestDistanceSquared = maxDistance * maxDistance;
	bool found = false;
	while ( pointer > - 1 && pointer < BVH_STACK_DEPTH ) {

		uint currNodeIndex = stack[ pointer ];
		pointer --;

		// check if we intersect the current bounds
		float boundsHitDistance = distanceSqToBVHNodeBoundsPoint( point, bvh_bvhBounds, currNodeIndex );
		if ( boundsHitDistance > closestDistanceSquared ) {

			continue;

		}

		uvec2 boundsInfo = uTexelFetch1D( bvh_bvhContents, currNodeIndex ).xy;
		bool isLeaf = bool( boundsInfo.x & 0xffff0000u );
		if ( isLeaf ) {

			uint count = boundsInfo.x & 0x0000ffffu;
			uint offset = boundsInfo.y;
			closestDistanceSquared = distanceToTriangles(
				bvh_position, bvh_index, offset, count, point, closestDistanceSquared,

				// outputs
				faceIndices, faceNormal, barycoord, side, outPoint
			);

		} else {

			uint leftIndex = currNodeIndex + 1u;
			uint splitAxis = boundsInfo.x & 0x0000ffffu;
			uint rightIndex = currNodeIndex + boundsInfo.y;
			bool leftToRight = distanceSqToBVHNodeBoundsPoint( point, bvh_bvhBounds, leftIndex ) < distanceSqToBVHNodeBoundsPoint( point, bvh_bvhBounds, rightIndex );//rayDirection[ splitAxis ] >= 0.0;
			uint c1 = leftToRight ? leftIndex : rightIndex;
			uint c2 = leftToRight ? rightIndex : leftIndex;

			// set c2 in the stack so we traverse it later. We need to keep track of a pointer in
			// the stack while we traverse. The second pointer added is the one that will be
			// traversed first
			pointer ++;
			stack[ pointer ] = c2;
			pointer ++;
			stack[ pointer ] = c1;

		}

	}

	return sqrt( closestDistanceSquared );

}
`;var Hd=`

#ifndef TRI_INTERSECT_EPSILON
#define TRI_INTERSECT_EPSILON 1e-5
#endif

// Raycasting
bool intersectsBounds( vec3 rayOrigin, vec3 rayDirection, vec3 boundsMin, vec3 boundsMax, out float dist ) {

	// https://www.reddit.com/r/opengl/comments/8ntzz5/fast_glsl_ray_box_intersection/
	// https://tavianator.com/2011/ray_box.html
	vec3 invDir = 1.0 / rayDirection;

	// find intersection distances for each plane
	vec3 tMinPlane = invDir * ( boundsMin - rayOrigin );
	vec3 tMaxPlane = invDir * ( boundsMax - rayOrigin );

	// get the min and max distances from each intersection
	vec3 tMinHit = min( tMaxPlane, tMinPlane );
	vec3 tMaxHit = max( tMaxPlane, tMinPlane );

	// get the furthest hit distance
	vec2 t = max( tMinHit.xx, tMinHit.yz );
	float t0 = max( t.x, t.y );

	// get the minimum hit distance
	t = min( tMaxHit.xx, tMaxHit.yz );
	float t1 = min( t.x, t.y );

	// set distance to 0.0 if the ray starts inside the box
	dist = max( t0, 0.0 );

	return t1 >= dist;

}

bool intersectsTriangle(
	vec3 rayOrigin, vec3 rayDirection, vec3 a, vec3 b, vec3 c,
	out vec3 barycoord, out vec3 norm, out float dist, out float side
) {

	// https://stackoverflow.com/questions/42740765/intersection-between-line-and-triangle-in-3d
	vec3 edge1 = b - a;
	vec3 edge2 = c - a;
	norm = cross( edge1, edge2 );

	float det = - dot( rayDirection, norm );
	float invdet = 1.0 / det;

	vec3 AO = rayOrigin - a;
	vec3 DAO = cross( AO, rayDirection );

	vec4 uvt;
	uvt.x = dot( edge2, DAO ) * invdet;
	uvt.y = - dot( edge1, DAO ) * invdet;
	uvt.z = dot( AO, norm ) * invdet;
	uvt.w = 1.0 - uvt.x - uvt.y;

	// set the hit information
	barycoord = uvt.wxy; // arranged in A, B, C order
	dist = uvt.z;
	side = sign( det );
	norm = side * normalize( norm );

	// add an epsilon to avoid misses between triangles
	uvt += vec4( TRI_INTERSECT_EPSILON );

	return all( greaterThanEqual( uvt, vec4( 0.0 ) ) );

}

bool intersectTriangles(
	// geometry info and triangle range
	sampler2D positionAttr, usampler2D indexAttr, uint offset, uint count,

	// ray
	vec3 rayOrigin, vec3 rayDirection,

	// outputs
	inout float minDistance, inout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord,
	inout float side, inout float dist
) {

	bool found = false;
	vec3 localBarycoord, localNormal;
	float localDist, localSide;
	for ( uint i = offset, l = offset + count; i < l; i ++ ) {

		uvec3 indices = uTexelFetch1D( indexAttr, i ).xyz;
		vec3 a = texelFetch1D( positionAttr, indices.x ).rgb;
		vec3 b = texelFetch1D( positionAttr, indices.y ).rgb;
		vec3 c = texelFetch1D( positionAttr, indices.z ).rgb;

		if (
			intersectsTriangle( rayOrigin, rayDirection, a, b, c, localBarycoord, localNormal, localDist, localSide )
			&& localDist < minDistance
		) {

			found = true;
			minDistance = localDist;

			faceIndices = uvec4( indices.xyz, i );
			faceNormal = localNormal;

			side = localSide;
			barycoord = localBarycoord;
			dist = localDist;

		}

	}

	return found;

}

bool intersectsBVHNodeBounds( vec3 rayOrigin, vec3 rayDirection, sampler2D bvhBounds, uint currNodeIndex, out float dist ) {

	uint cni2 = currNodeIndex * 2u;
	vec3 boundsMin = texelFetch1D( bvhBounds, cni2 ).xyz;
	vec3 boundsMax = texelFetch1D( bvhBounds, cni2 + 1u ).xyz;
	return intersectsBounds( rayOrigin, rayDirection, boundsMin, boundsMax, dist );

}

// use a macro to hide the fact that we need to expand the struct into separate fields
#define	bvhIntersectFirstHit(		bvh,		rayOrigin, rayDirection, faceIndices, faceNormal, barycoord, side, dist	)	_bvhIntersectFirstHit(		bvh.position, bvh.index, bvh.bvhBounds, bvh.bvhContents,		rayOrigin, rayDirection, faceIndices, faceNormal, barycoord, side, dist	)

bool _bvhIntersectFirstHit(
	// bvh info
	sampler2D bvh_position, usampler2D bvh_index, sampler2D bvh_bvhBounds, usampler2D bvh_bvhContents,

	// ray
	vec3 rayOrigin, vec3 rayDirection,

	// output variables split into separate variables due to output precision
	inout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord,
	inout float side, inout float dist
) {

	// stack needs to be twice as long as the deepest tree we expect because
	// we push both the left and right child onto the stack every traversal
	int pointer = 0;
	uint stack[ BVH_STACK_DEPTH ];
	stack[ 0 ] = 0u;

	float triangleDistance = INFINITY;
	bool found = false;
	while ( pointer > - 1 && pointer < BVH_STACK_DEPTH ) {

		uint currNodeIndex = stack[ pointer ];
		pointer --;

		// check if we intersect the current bounds
		float boundsHitDistance;
		if (
			! intersectsBVHNodeBounds( rayOrigin, rayDirection, bvh_bvhBounds, currNodeIndex, boundsHitDistance )
			|| boundsHitDistance > triangleDistance
		) {

			continue;

		}

		uvec2 boundsInfo = uTexelFetch1D( bvh_bvhContents, currNodeIndex ).xy;
		bool isLeaf = bool( boundsInfo.x & 0xffff0000u );

		if ( isLeaf ) {

			uint count = boundsInfo.x & 0x0000ffffu;
			uint offset = boundsInfo.y;

			found = intersectTriangles(
				bvh_position, bvh_index, offset, count,
				rayOrigin, rayDirection, triangleDistance,
				faceIndices, faceNormal, barycoord, side, dist
			) || found;

		} else {

			uint leftIndex = currNodeIndex + 1u;
			uint splitAxis = boundsInfo.x & 0x0000ffffu;
			uint rightIndex = currNodeIndex + boundsInfo.y;

			bool leftToRight = rayDirection[ splitAxis ] >= 0.0;
			uint c1 = leftToRight ? leftIndex : rightIndex;
			uint c2 = leftToRight ? rightIndex : leftIndex;

			// set c2 in the stack so we traverse it later. We need to keep track of a pointer in
			// the stack while we traverse. The second pointer added is the one that will be
			// traversed first
			pointer ++;
			stack[ pointer ] = c2;

			pointer ++;
			stack[ pointer ] = c1;

		}

	}

	return found;

}
`;var Wd=`
struct BVH {

	usampler2D index;
	sampler2D position;

	sampler2D bvhBounds;
	usampler2D bvhContents;

};
`;var Vw=Wd,kw=Gd,Gw=`
	${kd}
	${Hd}
`;var d_=Math.pow(10,-Math.log10(1e-6)),Hw=5e-7*d_;function ri(i){return~~(i*d_+Hw)}function p_(i){return`${ri(i.x)},${ri(i.y)}`}function qd(i){return`${ri(i.x)},${ri(i.y)},${ri(i.z)}`}function m_(i){return`${ri(i.x)},${ri(i.y)},${ri(i.z)},${ri(i.w)}`}function g_(i,t,e){e.direction.subVectors(t,i).normalize();let n=i.dot(e.direction);return e.origin.copy(i).addScaledVector(e.direction,-n),e}function Jh(){return typeof SharedArrayBuffer<"u"}function __(i){if(i.buffer instanceof SharedArrayBuffer)return i;let t=i.constructor,e=i.buffer,n=new SharedArrayBuffer(e.byteLength),r=new Uint8Array(e);return new Uint8Array(n).set(r,0),new t(n)}function Ww(i){return i.index?i.index.count:i.attributes.position.count}function io(i){return Ww(i)/3}var Xw=1e-8,qw=new D;function y_(i){return~~(i/3)}function v_(i){return i%3}function x_(i,t){return i.start-t.start}function Yd(i,t){return qw.subVectors(t,i.origin).dot(i.direction)}function S_(i,t,e,n=Xw){i.sort(x_),t.sort(x_);for(let a=0;a<i.length;a++){let c=i[a];for(let l=0;l<t.length;l++){let u=t[l];if(!(u.start>c.end)){if(c.end<u.start||u.end<c.start)continue;if(c.start<=u.start&&c.end>=u.end)s(u.end,c.end)||i.splice(a+1,0,{start:u.end,end:c.end,index:c.index}),c.end=u.start,u.start=0,u.end=0;else if(c.start>=u.start&&c.end<=u.end)s(c.end,u.end)||t.splice(l+1,0,{start:c.end,end:u.end,index:u.index}),u.end=c.start,c.start=0,c.end=0;else if(c.start<=u.start&&c.end<=u.end){let f=c.end;c.end=u.start,u.start=f}else if(c.start>=u.start&&c.end>=u.end){let f=u.end;u.end=c.start,c.start=f}else throw new Error}if(e.has(c.index)||e.set(c.index,[]),e.has(u.index)||e.set(u.index,[]),e.get(c.index).push(u.index),e.get(u.index).push(c.index),o(u)&&(t.splice(l,1),l--),o(c)){i.splice(a,1),a--;break}}}r(i),r(t);function r(a){for(let c=0;c<a.length;c++)o(a[c])&&(a.splice(c,1),c--)}function s(a,c){return Math.abs(c-a)<n}function o(a){return Math.abs(a.end-a.start)<n}}var $h=class{constructor(){this._rays=[]}addRay(t){this._rays.push(t)}findClosestRay(t){let e=this._rays,n=t.clone();n.direction.multiplyScalar(-1);let r=1/0,s=null;for(let c=0,l=e.length;c<l;c++){let u=e[c];if(o(u,t)&&o(u,n))continue;let f=a(u,t),p=a(u,n),g=Math.min(f,p);g<r&&(r=g,s=u)}return s;function o(c,l){let u=c.origin.distanceTo(l.origin)>1e-5;return c.direction.angleTo(l.direction)>1e-4||u}function a(c,l){let u=c.origin.distanceTo(l.origin),f=c.direction.angleTo(l.direction);return u/1e-5+f/1e-4}}};var Zd=new D,Jd=new D,Kh=new Fe;function M_(i,t,e){let n=i.attributes,r=i.index,s=n.position,o=new Map,a=new Map,c=Array.from(t),l=new $h;for(let u=0,f=c.length;u<f;u++){let p=c[u],g=y_(p),_=v_(p),M=3*g+_,x=3*g+(_+1)%3;r&&(M=r.getX(M),x=r.getX(x)),Zd.fromBufferAttribute(s,M),Jd.fromBufferAttribute(s,x),g_(Zd,Jd,Kh);let y,S=l.findClosestRay(Kh);S===null&&(S=Kh.clone(),l.addRay(S)),a.has(S)||a.set(S,{forward:[],reverse:[],ray:S}),y=a.get(S);let m=Yd(S,Zd),h=Yd(S,Jd);m>h&&([m,h]=[h,m]),Kh.direction.dot(S.direction)<0?y.reverse.push({start:m,end:h,index:p}):y.forward.push({start:m,end:h,index:p})}return a.forEach(({forward:u,reverse:f},p)=>{S_(u,f,o,e),u.length===0&&f.length===0&&a.delete(p)}),{disjointConnectivityMap:o,fragmentMap:a}}var Yw=new Q,$d=new D,Zw=new de,Kd=["","",""],jh=class{constructor(){this.data=null,this.disjointConnections=null,this.unmatchedDisjointEdges=null,this.unmatchedEdges=-1,this.matchedEdges=-1,this.useDrawRange=!0,this.useAllAttributes=!1,this.matchDisjointEdges=!1,this.degenerateEpsilon=1e-8}getSiblingTriangleIndex(t,e){let n=this.data[t*3+e];return n===-1?-1:~~(n/3)}getSiblingEdgeIndex(t,e){let n=this.data[t*3+e];return n===-1?-1:n%3}getDisjointSiblingTriangleIndices(t,e){let n=t*3+e,r=this.disjointConnections.get(n);return r?r.map(s=>~~(s/3)):[]}getDisjointSiblingEdgeIndices(t,e){let n=t*3+e,r=this.disjointConnections.get(n);return r?r.map(s=>s%3):[]}isFullyConnected(){return this.unmatchedEdges===0}updateFrom(t){let{useAllAttributes:e,useDrawRange:n,matchDisjointEdges:r,degenerateEpsilon:s}=this,o=e?m:S,a=new Map,{attributes:c}=t,l=e?Object.keys(c):null,u=t.index,f=c.position,p=io(t),g=p,_=0;n&&(_=t.drawRange.start,t.drawRange.count!==1/0&&(p=~~(t.drawRange.count/3)));let M=this.data;(!M||M.length<3*g)&&(M=new Int32Array(3*g)),M.fill(-1);let x=0,y=new Set;for(let h=_,v=p*3+_;h<v;h+=3){let d=h;for(let T=0;T<3;T++){let b=d+T;u&&(b=u.getX(b)),Kd[T]=o(b)}for(let T=0;T<3;T++){let b=(T+1)%3,A=Kd[T],w=Kd[b],E=`${w}_${A}`;if(a.has(E)){let R=d+T,I=a.get(E);M[R]=I,M[I]=R,a.delete(E),x+=2,y.delete(I)}else{let R=`${A}_${w}`,I=d+T;a.set(R,I),y.add(I)}}}if(r){let{fragmentMap:h,disjointConnectivityMap:v}=M_(t,y,s);y.clear(),h.forEach(({forward:d,reverse:T})=>{d.forEach(({index:b})=>y.add(b)),T.forEach(({index:b})=>y.add(b))}),this.unmatchedDisjointEdges=h,this.disjointConnections=v,x=p*3-y.size}this.matchedEdges=x,this.unmatchedEdges=y.size,this.data=M;function S(h){return $d.fromBufferAttribute(f,h),qd($d)}function m(h){let v="";for(let d=0,T=l.length;d<T;d++){let b=c[l[d]],A;switch(b.itemSize){case 1:A=ri(b.getX(h));break;case 2:A=p_(Yw.fromBufferAttribute(b,h));break;case 3:A=qd($d.fromBufferAttribute(b,h));break;case 4:A=m_(Zw.fromBufferAttribute(b,h));break}v!==""&&(v+="|"),v+=A}return v}}};var ro=class extends _e{constructor(...t){super(...t),this.isBrush=!0,this._previousMatrix=new Ct,this._previousMatrix.elements.fill(0),this._halfEdges=null,this._boundsTree=null,this._groupIndices=null,this._hash=null}markUpdated(){this._previousMatrix.copy(this.matrix)}isDirty(){let{matrix:t,_previousMatrix:e}=this,n=t.elements,r=e.elements;for(let s=0;s<16;s++)if(n[s]!==r[s])return!0;return!1}prepareGeometry(){let t=this.geometry,e=t.attributes,n=Jh(),r=t.index,s=t.attributes.position,o=r?`${r.uuid}_${r.count}_${r.version}`:"-1_-1_-1",a=`${s.uuid}_${s.count}_${s.version}`,c=`${t.uuid}_${o}_${a}`;if(this._hash===c)return;if(this._hash=c,n)for(let p in e){let g=e[p];if(g.isInterleavedBufferAttribute)throw new Error("Brush: InterleavedBufferAttributes are not supported.");g.array=__(g.array)}t.boundsTree=new ii(t,{targetLeafSize:3,indirect:!0,useSharedArrayBuffer:n}),t.halfEdges||(t.halfEdges=new jh),t.halfEdges.updateFrom(t);let l=io(t);(!t.groupIndices||t.groupIndices.length!==l)&&(t.groupIndices=new Uint16Array(l));let u=t.groupIndices,f=t.groups;for(let p=0,g=f.length;p<g;p++){let{start:_,count:M}=f[p];for(let x=_/3,y=(_+M)/3;x<y;x++)u[x]=p}}disposeCacheData(){let{geometry:t}=this;t.halfEdges=null,t.boundsTree=null,t.groupIndices=null}};var Jw=Object.getOwnPropertyNames,Bn=(i,t)=>function(){return t||(0,i[Jw(i)[0]])((t={exports:{}}).exports,t),t.exports},Qh=Bn({"node_modules/binary-search-bounds/search-bounds.js"(i,t){"use strict";function e(c,l,u,f,p){for(var g=p+1;f<=p;){var _=f+p>>>1,M=c[_],x=u!==void 0?u(M,l):M-l;x>=0?(g=_,p=_-1):f=_+1}return g}function n(c,l,u,f,p){for(var g=p+1;f<=p;){var _=f+p>>>1,M=c[_],x=u!==void 0?u(M,l):M-l;x>0?(g=_,p=_-1):f=_+1}return g}function r(c,l,u,f,p){for(var g=f-1;f<=p;){var _=f+p>>>1,M=c[_],x=u!==void 0?u(M,l):M-l;x<0?(g=_,f=_+1):p=_-1}return g}function s(c,l,u,f,p){for(var g=f-1;f<=p;){var _=f+p>>>1,M=c[_],x=u!==void 0?u(M,l):M-l;x<=0?(g=_,f=_+1):p=_-1}return g}function o(c,l,u,f,p){for(;f<=p;){var g=f+p>>>1,_=c[g],M=u!==void 0?u(_,l):_-l;if(M===0)return g;M<=0?f=g+1:p=g-1}return-1}function a(c,l,u,f,p,g){return typeof u=="function"?g(c,l,u,f===void 0?0:f|0,p===void 0?c.length-1:p|0):g(c,l,void 0,u===void 0?0:u|0,f===void 0?c.length-1:f|0)}t.exports={ge:function(c,l,u,f,p){return a(c,l,u,f,p,e)},gt:function(c,l,u,f,p){return a(c,l,u,f,p,n)},lt:function(c,l,u,f,p){return a(c,l,u,f,p,r)},le:function(c,l,u,f,p){return a(c,l,u,f,p,s)},eq:function(c,l,u,f,p){return a(c,l,u,f,p,o)}}}}),jd=Bn({"node_modules/two-product/two-product.js"(i,t){"use strict";t.exports=n;var e=+(Math.pow(2,27)+1);function n(r,s,o){var a=r*s,c=e*r,l=c-r,u=c-l,f=r-u,p=e*s,g=p-s,_=p-g,M=s-_,x=a-u*_,y=x-f*_,S=y-u*M,m=f*M-S;return o?(o[0]=m,o[1]=a,o):[m,a]}}}),b_=Bn({"node_modules/robust-sum/robust-sum.js"(i,t){"use strict";t.exports=n;function e(r,s){var o=r+s,a=o-r,c=o-a,l=s-a,u=r-c,f=u+l;return f?[f,o]:[o]}function n(r,s){var o=r.length|0,a=s.length|0;if(o===1&&a===1)return e(r[0],s[0]);var c=o+a,l=new Array(c),u=0,f=0,p=0,g=Math.abs,_=r[f],M=g(_),x=s[p],y=g(x),S,m;M<y?(m=_,f+=1,f<o&&(_=r[f],M=g(_))):(m=x,p+=1,p<a&&(x=s[p],y=g(x))),f<o&&M<y||p>=a?(S=_,f+=1,f<o&&(_=r[f],M=g(_))):(S=x,p+=1,p<a&&(x=s[p],y=g(x)));for(var h=S+m,v=h-S,d=m-v,T=d,b=h,A,w,E,R,I;f<o&&p<a;)M<y?(S=_,f+=1,f<o&&(_=r[f],M=g(_))):(S=x,p+=1,p<a&&(x=s[p],y=g(x))),m=T,h=S+m,v=h-S,d=m-v,d&&(l[u++]=d),A=b+h,w=A-b,E=A-w,R=h-w,I=b-E,T=I+R,b=A;for(;f<o;)S=_,m=T,h=S+m,v=h-S,d=m-v,d&&(l[u++]=d),A=b+h,w=A-b,E=A-w,R=h-w,I=b-E,T=I+R,b=A,f+=1,f<o&&(_=r[f]);for(;p<a;)S=x,m=T,h=S+m,v=h-S,d=m-v,d&&(l[u++]=d),A=b+h,w=A-b,E=A-w,R=h-w,I=b-E,T=I+R,b=A,p+=1,p<a&&(x=s[p]);return T&&(l[u++]=T),b&&(l[u++]=b),u||(l[u++]=0),l.length=u,l}}}),$w=Bn({"node_modules/two-sum/two-sum.js"(i,t){"use strict";t.exports=e;function e(n,r,s){var o=n+r,a=o-n,c=o-a,l=r-a,u=n-c;return s?(s[0]=u+l,s[1]=o,s):[u+l,o]}}}),T_=Bn({"node_modules/robust-scale/robust-scale.js"(i,t){"use strict";var e=jd(),n=$w();t.exports=r;function r(s,o){var a=s.length;if(a===1){var c=e(s[0],o);return c[0]?c:[c[1]]}var l=new Array(2*a),u=[.1,.1],f=[.1,.1],p=0;e(s[0],o,u),u[0]&&(l[p++]=u[0]);for(var g=1;g<a;++g){e(s[g],o,f);var _=u[1];n(_,f[0],u),u[0]&&(l[p++]=u[0]);var M=f[1],x=u[1],y=M+x,S=y-M,m=x-S;u[1]=y,m&&(l[p++]=m)}return u[1]&&(l[p++]=u[1]),p===0&&(l[p++]=0),l.length=p,l}}}),w_=Bn({"node_modules/robust-subtract/robust-diff.js"(i,t){"use strict";t.exports=n;function e(r,s){var o=r+s,a=o-r,c=o-a,l=s-a,u=r-c,f=u+l;return f?[f,o]:[o]}function n(r,s){var o=r.length|0,a=s.length|0;if(o===1&&a===1)return e(r[0],-s[0]);var c=o+a,l=new Array(c),u=0,f=0,p=0,g=Math.abs,_=r[f],M=g(_),x=-s[p],y=g(x),S,m;M<y?(m=_,f+=1,f<o&&(_=r[f],M=g(_))):(m=x,p+=1,p<a&&(x=-s[p],y=g(x))),f<o&&M<y||p>=a?(S=_,f+=1,f<o&&(_=r[f],M=g(_))):(S=x,p+=1,p<a&&(x=-s[p],y=g(x)));for(var h=S+m,v=h-S,d=m-v,T=d,b=h,A,w,E,R,I;f<o&&p<a;)M<y?(S=_,f+=1,f<o&&(_=r[f],M=g(_))):(S=x,p+=1,p<a&&(x=-s[p],y=g(x))),m=T,h=S+m,v=h-S,d=m-v,d&&(l[u++]=d),A=b+h,w=A-b,E=A-w,R=h-w,I=b-E,T=I+R,b=A;for(;f<o;)S=_,m=T,h=S+m,v=h-S,d=m-v,d&&(l[u++]=d),A=b+h,w=A-b,E=A-w,R=h-w,I=b-E,T=I+R,b=A,f+=1,f<o&&(_=r[f]);for(;p<a;)S=x,m=T,h=S+m,v=h-S,d=m-v,d&&(l[u++]=d),A=b+h,w=A-b,E=A-w,R=h-w,I=b-E,T=I+R,b=A,p+=1,p<a&&(x=-s[p]);return T&&(l[u++]=T),b&&(l[u++]=b),u||(l[u++]=0),l.length=u,l}}}),Kw=Bn({"node_modules/robust-orientation/orientation.js"(i,t){"use strict";var e=jd(),n=b_(),r=T_(),s=w_(),o=5,a=11102230246251565e-32,c=(3+16*a)*a,l=(7+56*a)*a;function u(h,v,d,T){return function(A,w,E){var R=h(h(v(w[1],E[0]),v(-E[1],w[0])),h(v(A[1],w[0]),v(-w[1],A[0]))),I=h(v(A[1],E[0]),v(-E[1],A[0])),L=T(R,I);return L[L.length-1]}}function f(h,v,d,T){return function(A,w,E,R){var I=h(h(d(h(v(E[1],R[0]),v(-R[1],E[0])),w[2]),h(d(h(v(w[1],R[0]),v(-R[1],w[0])),-E[2]),d(h(v(w[1],E[0]),v(-E[1],w[0])),R[2]))),h(d(h(v(w[1],R[0]),v(-R[1],w[0])),A[2]),h(d(h(v(A[1],R[0]),v(-R[1],A[0])),-w[2]),d(h(v(A[1],w[0]),v(-w[1],A[0])),R[2])))),L=h(h(d(h(v(E[1],R[0]),v(-R[1],E[0])),A[2]),h(d(h(v(A[1],R[0]),v(-R[1],A[0])),-E[2]),d(h(v(A[1],E[0]),v(-E[1],A[0])),R[2]))),h(d(h(v(w[1],E[0]),v(-E[1],w[0])),A[2]),h(d(h(v(A[1],E[0]),v(-E[1],A[0])),-w[2]),d(h(v(A[1],w[0]),v(-w[1],A[0])),E[2])))),U=T(I,L);return U[U.length-1]}}function p(h,v,d,T){return function(A,w,E,R,I){var L=h(h(h(d(h(d(h(v(R[1],I[0]),v(-I[1],R[0])),E[2]),h(d(h(v(E[1],I[0]),v(-I[1],E[0])),-R[2]),d(h(v(E[1],R[0]),v(-R[1],E[0])),I[2]))),w[3]),h(d(h(d(h(v(R[1],I[0]),v(-I[1],R[0])),w[2]),h(d(h(v(w[1],I[0]),v(-I[1],w[0])),-R[2]),d(h(v(w[1],R[0]),v(-R[1],w[0])),I[2]))),-E[3]),d(h(d(h(v(E[1],I[0]),v(-I[1],E[0])),w[2]),h(d(h(v(w[1],I[0]),v(-I[1],w[0])),-E[2]),d(h(v(w[1],E[0]),v(-E[1],w[0])),I[2]))),R[3]))),h(d(h(d(h(v(E[1],R[0]),v(-R[1],E[0])),w[2]),h(d(h(v(w[1],R[0]),v(-R[1],w[0])),-E[2]),d(h(v(w[1],E[0]),v(-E[1],w[0])),R[2]))),-I[3]),h(d(h(d(h(v(R[1],I[0]),v(-I[1],R[0])),w[2]),h(d(h(v(w[1],I[0]),v(-I[1],w[0])),-R[2]),d(h(v(w[1],R[0]),v(-R[1],w[0])),I[2]))),A[3]),d(h(d(h(v(R[1],I[0]),v(-I[1],R[0])),A[2]),h(d(h(v(A[1],I[0]),v(-I[1],A[0])),-R[2]),d(h(v(A[1],R[0]),v(-R[1],A[0])),I[2]))),-w[3])))),h(h(d(h(d(h(v(w[1],I[0]),v(-I[1],w[0])),A[2]),h(d(h(v(A[1],I[0]),v(-I[1],A[0])),-w[2]),d(h(v(A[1],w[0]),v(-w[1],A[0])),I[2]))),R[3]),h(d(h(d(h(v(w[1],R[0]),v(-R[1],w[0])),A[2]),h(d(h(v(A[1],R[0]),v(-R[1],A[0])),-w[2]),d(h(v(A[1],w[0]),v(-w[1],A[0])),R[2]))),-I[3]),d(h(d(h(v(E[1],R[0]),v(-R[1],E[0])),w[2]),h(d(h(v(w[1],R[0]),v(-R[1],w[0])),-E[2]),d(h(v(w[1],E[0]),v(-E[1],w[0])),R[2]))),A[3]))),h(d(h(d(h(v(E[1],R[0]),v(-R[1],E[0])),A[2]),h(d(h(v(A[1],R[0]),v(-R[1],A[0])),-E[2]),d(h(v(A[1],E[0]),v(-E[1],A[0])),R[2]))),-w[3]),h(d(h(d(h(v(w[1],R[0]),v(-R[1],w[0])),A[2]),h(d(h(v(A[1],R[0]),v(-R[1],A[0])),-w[2]),d(h(v(A[1],w[0]),v(-w[1],A[0])),R[2]))),E[3]),d(h(d(h(v(w[1],E[0]),v(-E[1],w[0])),A[2]),h(d(h(v(A[1],E[0]),v(-E[1],A[0])),-w[2]),d(h(v(A[1],w[0]),v(-w[1],A[0])),E[2]))),-R[3]))))),U=h(h(h(d(h(d(h(v(R[1],I[0]),v(-I[1],R[0])),E[2]),h(d(h(v(E[1],I[0]),v(-I[1],E[0])),-R[2]),d(h(v(E[1],R[0]),v(-R[1],E[0])),I[2]))),A[3]),d(h(d(h(v(R[1],I[0]),v(-I[1],R[0])),A[2]),h(d(h(v(A[1],I[0]),v(-I[1],A[0])),-R[2]),d(h(v(A[1],R[0]),v(-R[1],A[0])),I[2]))),-E[3])),h(d(h(d(h(v(E[1],I[0]),v(-I[1],E[0])),A[2]),h(d(h(v(A[1],I[0]),v(-I[1],A[0])),-E[2]),d(h(v(A[1],E[0]),v(-E[1],A[0])),I[2]))),R[3]),d(h(d(h(v(E[1],R[0]),v(-R[1],E[0])),A[2]),h(d(h(v(A[1],R[0]),v(-R[1],A[0])),-E[2]),d(h(v(A[1],E[0]),v(-E[1],A[0])),R[2]))),-I[3]))),h(h(d(h(d(h(v(E[1],I[0]),v(-I[1],E[0])),w[2]),h(d(h(v(w[1],I[0]),v(-I[1],w[0])),-E[2]),d(h(v(w[1],E[0]),v(-E[1],w[0])),I[2]))),A[3]),d(h(d(h(v(E[1],I[0]),v(-I[1],E[0])),A[2]),h(d(h(v(A[1],I[0]),v(-I[1],A[0])),-E[2]),d(h(v(A[1],E[0]),v(-E[1],A[0])),I[2]))),-w[3])),h(d(h(d(h(v(w[1],I[0]),v(-I[1],w[0])),A[2]),h(d(h(v(A[1],I[0]),v(-I[1],A[0])),-w[2]),d(h(v(A[1],w[0]),v(-w[1],A[0])),I[2]))),E[3]),d(h(d(h(v(w[1],E[0]),v(-E[1],w[0])),A[2]),h(d(h(v(A[1],E[0]),v(-E[1],A[0])),-w[2]),d(h(v(A[1],w[0]),v(-w[1],A[0])),E[2]))),-I[3])))),O=T(L,U);return O[O.length-1]}}function g(h){var v=h===3?u:h===4?f:p;return v(n,e,r,s)}var _=g(3),M=g(4),x=[function(){return 0},function(){return 0},function(v,d){return d[0]-v[0]},function(v,d,T){var b=(v[1]-T[1])*(d[0]-T[0]),A=(v[0]-T[0])*(d[1]-T[1]),w=b-A,E;if(b>0){if(A<=0)return w;E=b+A}else if(b<0){if(A>=0)return w;E=-(b+A)}else return w;var R=c*E;return w>=R||w<=-R?w:_(v,d,T)},function(v,d,T,b){var A=v[0]-b[0],w=d[0]-b[0],E=T[0]-b[0],R=v[1]-b[1],I=d[1]-b[1],L=T[1]-b[1],U=v[2]-b[2],O=d[2]-b[2],B=T[2]-b[2],H=w*L,k=E*I,Z=E*R,q=A*L,ot=A*I,ut=w*R,G=U*(H-k)+O*(Z-q)+B*(ot-ut),et=(Math.abs(H)+Math.abs(k))*Math.abs(U)+(Math.abs(Z)+Math.abs(q))*Math.abs(O)+(Math.abs(ot)+Math.abs(ut))*Math.abs(B),dt=l*et;return G>dt||-G>dt?G:M(v,d,T,b)}];function y(h){var v=x[h.length];return v||(v=x[h.length]=g(h.length)),v.apply(void 0,h)}function S(h,v,d,T,b,A,w){return function(R,I,L,U,O){switch(arguments.length){case 0:case 1:return 0;case 2:return T(R,I);case 3:return b(R,I,L);case 4:return A(R,I,L,U);case 5:return w(R,I,L,U,O)}for(var B=new Array(arguments.length),H=0;H<arguments.length;++H)B[H]=arguments[H];return h(B)}}function m(){for(;x.length<=o;)x.push(g(x.length));t.exports=S.apply(void 0,[y].concat(x));for(var h=0;h<=o;++h)t.exports[h]=x[h]}m()}}),jw=Bn({"node_modules/cdt2d/lib/monotone.js"(i,t){"use strict";var e=Qh(),n=Kw()[3],r=0,s=1,o=2;t.exports=M;function a(x,y,S,m,h){this.a=x,this.b=y,this.idx=S,this.lowerIds=m,this.upperIds=h}function c(x,y,S,m){this.a=x,this.b=y,this.type=S,this.idx=m}function l(x,y){var S=x.a[0]-y.a[0]||x.a[1]-y.a[1]||x.type-y.type;return S||x.type!==r&&(S=n(x.a,x.b,y.b),S)?S:x.idx-y.idx}function u(x,y){return n(x.a,x.b,y)}function f(x,y,S,m,h){for(var v=e.lt(y,m,u),d=e.gt(y,m,u),T=v;T<d;++T){for(var b=y[T],A=b.lowerIds,E=A.length;E>1&&n(S[A[E-2]],S[A[E-1]],m)>0;)x.push([A[E-1],A[E-2],h]),E-=1;A.length=E,A.push(h);for(var w=b.upperIds,E=w.length;E>1&&n(S[w[E-2]],S[w[E-1]],m)<0;)x.push([w[E-2],w[E-1],h]),E-=1;w.length=E,w.push(h)}}function p(x,y){var S;return x.a[0]<y.a[0]?S=n(x.a,x.b,y.a):S=n(y.b,y.a,x.a),S||(y.b[0]<x.b[0]?S=n(x.a,x.b,y.b):S=n(y.b,y.a,x.b),S||x.idx-y.idx)}function g(x,y,S){var m=e.le(x,S,p),h=x[m],v=h.upperIds,d=v[v.length-1];h.upperIds=[d],x.splice(m+1,0,new a(S.a,S.b,S.idx,[d],v))}function _(x,y,S){var m=S.a;S.a=S.b,S.b=m;var h=e.eq(x,S,p),v=x[h],d=x[h-1];d.upperIds=v.upperIds,x.splice(h,1)}function M(x,y){for(var S=x.length,m=y.length,h=[],v=0;v<S;++v)h.push(new c(x[v],null,r,v));for(var v=0;v<m;++v){var d=y[v],T=x[d[0]],b=x[d[1]];T[0]<b[0]?h.push(new c(T,b,o,v),new c(b,T,s,v)):T[0]>b[0]&&h.push(new c(b,T,o,v),new c(T,b,s,v))}h.sort(l);for(var A=h[0].a[0]-(1+Math.abs(h[0].a[0]))*Math.pow(2,-52),w=[new a([A,1],[A,0],-1,[],[],[],[])],E=[],v=0,R=h.length;v<R;++v){var I=h[v],L=I.type;L===r?f(E,w,x,I.a,I.idx):L===o?g(w,x,I):_(w,x,I)}return E}}}),Qw=Bn({"node_modules/cdt2d/lib/triangulation.js"(i,t){"use strict";var e=Qh();t.exports=o;function n(a,c){this.stars=a,this.edges=c}var r=n.prototype;function s(a,c,l){for(var u=1,f=a.length;u<f;u+=2)if(a[u-1]===c&&a[u]===l){a[u-1]=a[f-2],a[u]=a[f-1],a.length=f-2;return}}r.isConstraint=(function(){var a=[0,0];function c(l,u){return l[0]-u[0]||l[1]-u[1]}return function(l,u){return a[0]=Math.min(l,u),a[1]=Math.max(l,u),e.eq(this.edges,a,c)>=0}})(),r.removeTriangle=function(a,c,l){var u=this.stars;s(u[a],c,l),s(u[c],l,a),s(u[l],a,c)},r.addTriangle=function(a,c,l){var u=this.stars;u[a].push(c,l),u[c].push(l,a),u[l].push(a,c)},r.opposite=function(a,c){for(var l=this.stars[c],u=1,f=l.length;u<f;u+=2)if(l[u]===a)return l[u-1];return-1},r.flip=function(a,c){var l=this.opposite(a,c),u=this.opposite(c,a);this.removeTriangle(a,c,l),this.removeTriangle(c,a,u),this.addTriangle(a,u,l),this.addTriangle(c,l,u)},r.edges=function(){for(var a=this.stars,c=[],l=0,u=a.length;l<u;++l)for(var f=a[l],p=0,g=f.length;p<g;p+=2)c.push([f[p],f[p+1]]);return c},r.cells=function(){for(var a=this.stars,c=[],l=0,u=a.length;l<u;++l)for(var f=a[l],p=0,g=f.length;p<g;p+=2){var _=f[p],M=f[p+1];l<Math.min(_,M)&&c.push([l,_,M])}return c};function o(a,c){for(var l=new Array(a),u=0;u<a;++u)l[u]=[];return new n(l,c)}}}),tA=Bn({"node_modules/robust-in-sphere/in-sphere.js"(i,t){"use strict";var e=jd(),n=b_(),r=w_(),s=T_(),o=6;function a(m){var h=m===3?f:m===4?p:m===5?g:_;return h(n,r,e,s)}function c(){return 0}function l(){return 0}function u(){return 0}function f(m,h,v,d){function T(b,A,w){var E=v(b[0],b[0]),R=d(E,A[0]),I=d(E,w[0]),L=v(A[0],A[0]),U=d(L,b[0]),O=d(L,w[0]),B=v(w[0],w[0]),H=d(B,b[0]),k=d(B,A[0]),Z=m(h(k,O),h(U,R)),q=h(H,I),ot=h(Z,q);return ot[ot.length-1]}return T}function p(m,h,v,d){function T(b,A,w,E){var R=m(v(b[0],b[0]),v(b[1],b[1])),I=d(R,A[0]),L=d(R,w[0]),U=d(R,E[0]),O=m(v(A[0],A[0]),v(A[1],A[1])),B=d(O,b[0]),H=d(O,w[0]),k=d(O,E[0]),Z=m(v(w[0],w[0]),v(w[1],w[1])),q=d(Z,b[0]),ot=d(Z,A[0]),ut=d(Z,E[0]),G=m(v(E[0],E[0]),v(E[1],E[1])),et=d(G,b[0]),dt=d(G,A[0]),mt=d(G,w[0]),at=m(m(d(h(mt,ut),A[1]),m(d(h(dt,k),-w[1]),d(h(ot,H),E[1]))),m(d(h(dt,k),b[1]),m(d(h(et,U),-A[1]),d(h(B,I),E[1])))),ht=m(m(d(h(mt,ut),b[1]),m(d(h(et,U),-w[1]),d(h(q,L),E[1]))),m(d(h(ot,H),b[1]),m(d(h(q,L),-A[1]),d(h(B,I),w[1])))),Ft=h(at,ht);return Ft[Ft.length-1]}return T}function g(m,h,v,d){function T(b,A,w,E,R){var I=m(v(b[0],b[0]),m(v(b[1],b[1]),v(b[2],b[2]))),L=d(I,A[0]),U=d(I,w[0]),O=d(I,E[0]),B=d(I,R[0]),H=m(v(A[0],A[0]),m(v(A[1],A[1]),v(A[2],A[2]))),k=d(H,b[0]),Z=d(H,w[0]),q=d(H,E[0]),ot=d(H,R[0]),ut=m(v(w[0],w[0]),m(v(w[1],w[1]),v(w[2],w[2]))),G=d(ut,b[0]),et=d(ut,A[0]),dt=d(ut,E[0]),mt=d(ut,R[0]),at=m(v(E[0],E[0]),m(v(E[1],E[1]),v(E[2],E[2]))),ht=d(at,b[0]),Ft=d(at,A[0]),yt=d(at,w[0]),Ht=d(at,R[0]),Dt=m(v(R[0],R[0]),m(v(R[1],R[1]),v(R[2],R[2]))),J=d(Dt,b[0]),st=d(Dt,A[0]),rt=d(Dt,w[0]),lt=d(Dt,E[0]),_t=m(m(m(d(m(d(h(lt,Ht),w[1]),m(d(h(rt,mt),-E[1]),d(h(yt,dt),R[1]))),A[2]),m(d(m(d(h(lt,Ht),A[1]),m(d(h(st,ot),-E[1]),d(h(Ft,q),R[1]))),-w[2]),d(m(d(h(rt,mt),A[1]),m(d(h(st,ot),-w[1]),d(h(et,Z),R[1]))),E[2]))),m(d(m(d(h(yt,dt),A[1]),m(d(h(Ft,q),-w[1]),d(h(et,Z),E[1]))),-R[2]),m(d(m(d(h(lt,Ht),A[1]),m(d(h(st,ot),-E[1]),d(h(Ft,q),R[1]))),b[2]),d(m(d(h(lt,Ht),b[1]),m(d(h(J,B),-E[1]),d(h(ht,O),R[1]))),-A[2])))),m(m(d(m(d(h(st,ot),b[1]),m(d(h(J,B),-A[1]),d(h(k,L),R[1]))),E[2]),m(d(m(d(h(Ft,q),b[1]),m(d(h(ht,O),-A[1]),d(h(k,L),E[1]))),-R[2]),d(m(d(h(yt,dt),A[1]),m(d(h(Ft,q),-w[1]),d(h(et,Z),E[1]))),b[2]))),m(d(m(d(h(yt,dt),b[1]),m(d(h(ht,O),-w[1]),d(h(G,U),E[1]))),-A[2]),m(d(m(d(h(Ft,q),b[1]),m(d(h(ht,O),-A[1]),d(h(k,L),E[1]))),w[2]),d(m(d(h(et,Z),b[1]),m(d(h(G,U),-A[1]),d(h(k,L),w[1]))),-E[2]))))),Pt=m(m(m(d(m(d(h(lt,Ht),w[1]),m(d(h(rt,mt),-E[1]),d(h(yt,dt),R[1]))),b[2]),d(m(d(h(lt,Ht),b[1]),m(d(h(J,B),-E[1]),d(h(ht,O),R[1]))),-w[2])),m(d(m(d(h(rt,mt),b[1]),m(d(h(J,B),-w[1]),d(h(G,U),R[1]))),E[2]),d(m(d(h(yt,dt),b[1]),m(d(h(ht,O),-w[1]),d(h(G,U),E[1]))),-R[2]))),m(m(d(m(d(h(rt,mt),A[1]),m(d(h(st,ot),-w[1]),d(h(et,Z),R[1]))),b[2]),d(m(d(h(rt,mt),b[1]),m(d(h(J,B),-w[1]),d(h(G,U),R[1]))),-A[2])),m(d(m(d(h(st,ot),b[1]),m(d(h(J,B),-A[1]),d(h(k,L),R[1]))),w[2]),d(m(d(h(et,Z),b[1]),m(d(h(G,U),-A[1]),d(h(k,L),w[1]))),-R[2])))),xt=h(_t,Pt);return xt[xt.length-1]}return T}function _(m,h,v,d){function T(b,A,w,E,R,I){var L=m(m(v(b[0],b[0]),v(b[1],b[1])),m(v(b[2],b[2]),v(b[3],b[3]))),U=d(L,A[0]),O=d(L,w[0]),B=d(L,E[0]),H=d(L,R[0]),k=d(L,I[0]),Z=m(m(v(A[0],A[0]),v(A[1],A[1])),m(v(A[2],A[2]),v(A[3],A[3]))),q=d(Z,b[0]),ot=d(Z,w[0]),ut=d(Z,E[0]),G=d(Z,R[0]),et=d(Z,I[0]),dt=m(m(v(w[0],w[0]),v(w[1],w[1])),m(v(w[2],w[2]),v(w[3],w[3]))),mt=d(dt,b[0]),at=d(dt,A[0]),ht=d(dt,E[0]),Ft=d(dt,R[0]),yt=d(dt,I[0]),Ht=m(m(v(E[0],E[0]),v(E[1],E[1])),m(v(E[2],E[2]),v(E[3],E[3]))),Dt=d(Ht,b[0]),J=d(Ht,A[0]),st=d(Ht,w[0]),rt=d(Ht,R[0]),lt=d(Ht,I[0]),_t=m(m(v(R[0],R[0]),v(R[1],R[1])),m(v(R[2],R[2]),v(R[3],R[3]))),Pt=d(_t,b[0]),xt=d(_t,A[0]),Ot=d(_t,w[0]),zt=d(_t,E[0]),kt=d(_t,I[0]),z=m(m(v(I[0],I[0]),v(I[1],I[1])),m(v(I[2],I[2]),v(I[3],I[3]))),te=d(z,b[0]),Nt=d(z,A[0]),Yt=d(z,w[0]),ct=d(z,E[0]),jt=d(z,R[0]),Wt=m(m(m(d(m(m(d(m(d(h(jt,kt),E[1]),m(d(h(ct,lt),-R[1]),d(h(zt,rt),I[1]))),w[2]),d(m(d(h(jt,kt),w[1]),m(d(h(Yt,yt),-R[1]),d(h(Ot,Ft),I[1]))),-E[2])),m(d(m(d(h(ct,lt),w[1]),m(d(h(Yt,yt),-E[1]),d(h(st,ht),I[1]))),R[2]),d(m(d(h(zt,rt),w[1]),m(d(h(Ot,Ft),-E[1]),d(h(st,ht),R[1]))),-I[2]))),A[3]),m(d(m(m(d(m(d(h(jt,kt),E[1]),m(d(h(ct,lt),-R[1]),d(h(zt,rt),I[1]))),A[2]),d(m(d(h(jt,kt),A[1]),m(d(h(Nt,et),-R[1]),d(h(xt,G),I[1]))),-E[2])),m(d(m(d(h(ct,lt),A[1]),m(d(h(Nt,et),-E[1]),d(h(J,ut),I[1]))),R[2]),d(m(d(h(zt,rt),A[1]),m(d(h(xt,G),-E[1]),d(h(J,ut),R[1]))),-I[2]))),-w[3]),d(m(m(d(m(d(h(jt,kt),w[1]),m(d(h(Yt,yt),-R[1]),d(h(Ot,Ft),I[1]))),A[2]),d(m(d(h(jt,kt),A[1]),m(d(h(Nt,et),-R[1]),d(h(xt,G),I[1]))),-w[2])),m(d(m(d(h(Yt,yt),A[1]),m(d(h(Nt,et),-w[1]),d(h(at,ot),I[1]))),R[2]),d(m(d(h(Ot,Ft),A[1]),m(d(h(xt,G),-w[1]),d(h(at,ot),R[1]))),-I[2]))),E[3]))),m(m(d(m(m(d(m(d(h(ct,lt),w[1]),m(d(h(Yt,yt),-E[1]),d(h(st,ht),I[1]))),A[2]),d(m(d(h(ct,lt),A[1]),m(d(h(Nt,et),-E[1]),d(h(J,ut),I[1]))),-w[2])),m(d(m(d(h(Yt,yt),A[1]),m(d(h(Nt,et),-w[1]),d(h(at,ot),I[1]))),E[2]),d(m(d(h(st,ht),A[1]),m(d(h(J,ut),-w[1]),d(h(at,ot),E[1]))),-I[2]))),-R[3]),d(m(m(d(m(d(h(zt,rt),w[1]),m(d(h(Ot,Ft),-E[1]),d(h(st,ht),R[1]))),A[2]),d(m(d(h(zt,rt),A[1]),m(d(h(xt,G),-E[1]),d(h(J,ut),R[1]))),-w[2])),m(d(m(d(h(Ot,Ft),A[1]),m(d(h(xt,G),-w[1]),d(h(at,ot),R[1]))),E[2]),d(m(d(h(st,ht),A[1]),m(d(h(J,ut),-w[1]),d(h(at,ot),E[1]))),-R[2]))),I[3])),m(d(m(m(d(m(d(h(jt,kt),E[1]),m(d(h(ct,lt),-R[1]),d(h(zt,rt),I[1]))),A[2]),d(m(d(h(jt,kt),A[1]),m(d(h(Nt,et),-R[1]),d(h(xt,G),I[1]))),-E[2])),m(d(m(d(h(ct,lt),A[1]),m(d(h(Nt,et),-E[1]),d(h(J,ut),I[1]))),R[2]),d(m(d(h(zt,rt),A[1]),m(d(h(xt,G),-E[1]),d(h(J,ut),R[1]))),-I[2]))),b[3]),d(m(m(d(m(d(h(jt,kt),E[1]),m(d(h(ct,lt),-R[1]),d(h(zt,rt),I[1]))),b[2]),d(m(d(h(jt,kt),b[1]),m(d(h(te,k),-R[1]),d(h(Pt,H),I[1]))),-E[2])),m(d(m(d(h(ct,lt),b[1]),m(d(h(te,k),-E[1]),d(h(Dt,B),I[1]))),R[2]),d(m(d(h(zt,rt),b[1]),m(d(h(Pt,H),-E[1]),d(h(Dt,B),R[1]))),-I[2]))),-A[3])))),m(m(m(d(m(m(d(m(d(h(jt,kt),A[1]),m(d(h(Nt,et),-R[1]),d(h(xt,G),I[1]))),b[2]),d(m(d(h(jt,kt),b[1]),m(d(h(te,k),-R[1]),d(h(Pt,H),I[1]))),-A[2])),m(d(m(d(h(Nt,et),b[1]),m(d(h(te,k),-A[1]),d(h(q,U),I[1]))),R[2]),d(m(d(h(xt,G),b[1]),m(d(h(Pt,H),-A[1]),d(h(q,U),R[1]))),-I[2]))),E[3]),d(m(m(d(m(d(h(ct,lt),A[1]),m(d(h(Nt,et),-E[1]),d(h(J,ut),I[1]))),b[2]),d(m(d(h(ct,lt),b[1]),m(d(h(te,k),-E[1]),d(h(Dt,B),I[1]))),-A[2])),m(d(m(d(h(Nt,et),b[1]),m(d(h(te,k),-A[1]),d(h(q,U),I[1]))),E[2]),d(m(d(h(J,ut),b[1]),m(d(h(Dt,B),-A[1]),d(h(q,U),E[1]))),-I[2]))),-R[3])),m(d(m(m(d(m(d(h(zt,rt),A[1]),m(d(h(xt,G),-E[1]),d(h(J,ut),R[1]))),b[2]),d(m(d(h(zt,rt),b[1]),m(d(h(Pt,H),-E[1]),d(h(Dt,B),R[1]))),-A[2])),m(d(m(d(h(xt,G),b[1]),m(d(h(Pt,H),-A[1]),d(h(q,U),R[1]))),E[2]),d(m(d(h(J,ut),b[1]),m(d(h(Dt,B),-A[1]),d(h(q,U),E[1]))),-R[2]))),I[3]),d(m(m(d(m(d(h(ct,lt),w[1]),m(d(h(Yt,yt),-E[1]),d(h(st,ht),I[1]))),A[2]),d(m(d(h(ct,lt),A[1]),m(d(h(Nt,et),-E[1]),d(h(J,ut),I[1]))),-w[2])),m(d(m(d(h(Yt,yt),A[1]),m(d(h(Nt,et),-w[1]),d(h(at,ot),I[1]))),E[2]),d(m(d(h(st,ht),A[1]),m(d(h(J,ut),-w[1]),d(h(at,ot),E[1]))),-I[2]))),b[3]))),m(m(d(m(m(d(m(d(h(ct,lt),w[1]),m(d(h(Yt,yt),-E[1]),d(h(st,ht),I[1]))),b[2]),d(m(d(h(ct,lt),b[1]),m(d(h(te,k),-E[1]),d(h(Dt,B),I[1]))),-w[2])),m(d(m(d(h(Yt,yt),b[1]),m(d(h(te,k),-w[1]),d(h(mt,O),I[1]))),E[2]),d(m(d(h(st,ht),b[1]),m(d(h(Dt,B),-w[1]),d(h(mt,O),E[1]))),-I[2]))),-A[3]),d(m(m(d(m(d(h(ct,lt),A[1]),m(d(h(Nt,et),-E[1]),d(h(J,ut),I[1]))),b[2]),d(m(d(h(ct,lt),b[1]),m(d(h(te,k),-E[1]),d(h(Dt,B),I[1]))),-A[2])),m(d(m(d(h(Nt,et),b[1]),m(d(h(te,k),-A[1]),d(h(q,U),I[1]))),E[2]),d(m(d(h(J,ut),b[1]),m(d(h(Dt,B),-A[1]),d(h(q,U),E[1]))),-I[2]))),w[3])),m(d(m(m(d(m(d(h(Yt,yt),A[1]),m(d(h(Nt,et),-w[1]),d(h(at,ot),I[1]))),b[2]),d(m(d(h(Yt,yt),b[1]),m(d(h(te,k),-w[1]),d(h(mt,O),I[1]))),-A[2])),m(d(m(d(h(Nt,et),b[1]),m(d(h(te,k),-A[1]),d(h(q,U),I[1]))),w[2]),d(m(d(h(at,ot),b[1]),m(d(h(mt,O),-A[1]),d(h(q,U),w[1]))),-I[2]))),-E[3]),d(m(m(d(m(d(h(st,ht),A[1]),m(d(h(J,ut),-w[1]),d(h(at,ot),E[1]))),b[2]),d(m(d(h(st,ht),b[1]),m(d(h(Dt,B),-w[1]),d(h(mt,O),E[1]))),-A[2])),m(d(m(d(h(J,ut),b[1]),m(d(h(Dt,B),-A[1]),d(h(q,U),E[1]))),w[2]),d(m(d(h(at,ot),b[1]),m(d(h(mt,O),-A[1]),d(h(q,U),w[1]))),-E[2]))),I[3]))))),Jt=m(m(m(d(m(m(d(m(d(h(jt,kt),E[1]),m(d(h(ct,lt),-R[1]),d(h(zt,rt),I[1]))),w[2]),d(m(d(h(jt,kt),w[1]),m(d(h(Yt,yt),-R[1]),d(h(Ot,Ft),I[1]))),-E[2])),m(d(m(d(h(ct,lt),w[1]),m(d(h(Yt,yt),-E[1]),d(h(st,ht),I[1]))),R[2]),d(m(d(h(zt,rt),w[1]),m(d(h(Ot,Ft),-E[1]),d(h(st,ht),R[1]))),-I[2]))),b[3]),m(d(m(m(d(m(d(h(jt,kt),E[1]),m(d(h(ct,lt),-R[1]),d(h(zt,rt),I[1]))),b[2]),d(m(d(h(jt,kt),b[1]),m(d(h(te,k),-R[1]),d(h(Pt,H),I[1]))),-E[2])),m(d(m(d(h(ct,lt),b[1]),m(d(h(te,k),-E[1]),d(h(Dt,B),I[1]))),R[2]),d(m(d(h(zt,rt),b[1]),m(d(h(Pt,H),-E[1]),d(h(Dt,B),R[1]))),-I[2]))),-w[3]),d(m(m(d(m(d(h(jt,kt),w[1]),m(d(h(Yt,yt),-R[1]),d(h(Ot,Ft),I[1]))),b[2]),d(m(d(h(jt,kt),b[1]),m(d(h(te,k),-R[1]),d(h(Pt,H),I[1]))),-w[2])),m(d(m(d(h(Yt,yt),b[1]),m(d(h(te,k),-w[1]),d(h(mt,O),I[1]))),R[2]),d(m(d(h(Ot,Ft),b[1]),m(d(h(Pt,H),-w[1]),d(h(mt,O),R[1]))),-I[2]))),E[3]))),m(m(d(m(m(d(m(d(h(ct,lt),w[1]),m(d(h(Yt,yt),-E[1]),d(h(st,ht),I[1]))),b[2]),d(m(d(h(ct,lt),b[1]),m(d(h(te,k),-E[1]),d(h(Dt,B),I[1]))),-w[2])),m(d(m(d(h(Yt,yt),b[1]),m(d(h(te,k),-w[1]),d(h(mt,O),I[1]))),E[2]),d(m(d(h(st,ht),b[1]),m(d(h(Dt,B),-w[1]),d(h(mt,O),E[1]))),-I[2]))),-R[3]),d(m(m(d(m(d(h(zt,rt),w[1]),m(d(h(Ot,Ft),-E[1]),d(h(st,ht),R[1]))),b[2]),d(m(d(h(zt,rt),b[1]),m(d(h(Pt,H),-E[1]),d(h(Dt,B),R[1]))),-w[2])),m(d(m(d(h(Ot,Ft),b[1]),m(d(h(Pt,H),-w[1]),d(h(mt,O),R[1]))),E[2]),d(m(d(h(st,ht),b[1]),m(d(h(Dt,B),-w[1]),d(h(mt,O),E[1]))),-R[2]))),I[3])),m(d(m(m(d(m(d(h(jt,kt),w[1]),m(d(h(Yt,yt),-R[1]),d(h(Ot,Ft),I[1]))),A[2]),d(m(d(h(jt,kt),A[1]),m(d(h(Nt,et),-R[1]),d(h(xt,G),I[1]))),-w[2])),m(d(m(d(h(Yt,yt),A[1]),m(d(h(Nt,et),-w[1]),d(h(at,ot),I[1]))),R[2]),d(m(d(h(Ot,Ft),A[1]),m(d(h(xt,G),-w[1]),d(h(at,ot),R[1]))),-I[2]))),b[3]),d(m(m(d(m(d(h(jt,kt),w[1]),m(d(h(Yt,yt),-R[1]),d(h(Ot,Ft),I[1]))),b[2]),d(m(d(h(jt,kt),b[1]),m(d(h(te,k),-R[1]),d(h(Pt,H),I[1]))),-w[2])),m(d(m(d(h(Yt,yt),b[1]),m(d(h(te,k),-w[1]),d(h(mt,O),I[1]))),R[2]),d(m(d(h(Ot,Ft),b[1]),m(d(h(Pt,H),-w[1]),d(h(mt,O),R[1]))),-I[2]))),-A[3])))),m(m(m(d(m(m(d(m(d(h(jt,kt),A[1]),m(d(h(Nt,et),-R[1]),d(h(xt,G),I[1]))),b[2]),d(m(d(h(jt,kt),b[1]),m(d(h(te,k),-R[1]),d(h(Pt,H),I[1]))),-A[2])),m(d(m(d(h(Nt,et),b[1]),m(d(h(te,k),-A[1]),d(h(q,U),I[1]))),R[2]),d(m(d(h(xt,G),b[1]),m(d(h(Pt,H),-A[1]),d(h(q,U),R[1]))),-I[2]))),w[3]),d(m(m(d(m(d(h(Yt,yt),A[1]),m(d(h(Nt,et),-w[1]),d(h(at,ot),I[1]))),b[2]),d(m(d(h(Yt,yt),b[1]),m(d(h(te,k),-w[1]),d(h(mt,O),I[1]))),-A[2])),m(d(m(d(h(Nt,et),b[1]),m(d(h(te,k),-A[1]),d(h(q,U),I[1]))),w[2]),d(m(d(h(at,ot),b[1]),m(d(h(mt,O),-A[1]),d(h(q,U),w[1]))),-I[2]))),-R[3])),m(d(m(m(d(m(d(h(Ot,Ft),A[1]),m(d(h(xt,G),-w[1]),d(h(at,ot),R[1]))),b[2]),d(m(d(h(Ot,Ft),b[1]),m(d(h(Pt,H),-w[1]),d(h(mt,O),R[1]))),-A[2])),m(d(m(d(h(xt,G),b[1]),m(d(h(Pt,H),-A[1]),d(h(q,U),R[1]))),w[2]),d(m(d(h(at,ot),b[1]),m(d(h(mt,O),-A[1]),d(h(q,U),w[1]))),-R[2]))),I[3]),d(m(m(d(m(d(h(zt,rt),w[1]),m(d(h(Ot,Ft),-E[1]),d(h(st,ht),R[1]))),A[2]),d(m(d(h(zt,rt),A[1]),m(d(h(xt,G),-E[1]),d(h(J,ut),R[1]))),-w[2])),m(d(m(d(h(Ot,Ft),A[1]),m(d(h(xt,G),-w[1]),d(h(at,ot),R[1]))),E[2]),d(m(d(h(st,ht),A[1]),m(d(h(J,ut),-w[1]),d(h(at,ot),E[1]))),-R[2]))),b[3]))),m(m(d(m(m(d(m(d(h(zt,rt),w[1]),m(d(h(Ot,Ft),-E[1]),d(h(st,ht),R[1]))),b[2]),d(m(d(h(zt,rt),b[1]),m(d(h(Pt,H),-E[1]),d(h(Dt,B),R[1]))),-w[2])),m(d(m(d(h(Ot,Ft),b[1]),m(d(h(Pt,H),-w[1]),d(h(mt,O),R[1]))),E[2]),d(m(d(h(st,ht),b[1]),m(d(h(Dt,B),-w[1]),d(h(mt,O),E[1]))),-R[2]))),-A[3]),d(m(m(d(m(d(h(zt,rt),A[1]),m(d(h(xt,G),-E[1]),d(h(J,ut),R[1]))),b[2]),d(m(d(h(zt,rt),b[1]),m(d(h(Pt,H),-E[1]),d(h(Dt,B),R[1]))),-A[2])),m(d(m(d(h(xt,G),b[1]),m(d(h(Pt,H),-A[1]),d(h(q,U),R[1]))),E[2]),d(m(d(h(J,ut),b[1]),m(d(h(Dt,B),-A[1]),d(h(q,U),E[1]))),-R[2]))),w[3])),m(d(m(m(d(m(d(h(Ot,Ft),A[1]),m(d(h(xt,G),-w[1]),d(h(at,ot),R[1]))),b[2]),d(m(d(h(Ot,Ft),b[1]),m(d(h(Pt,H),-w[1]),d(h(mt,O),R[1]))),-A[2])),m(d(m(d(h(xt,G),b[1]),m(d(h(Pt,H),-A[1]),d(h(q,U),R[1]))),w[2]),d(m(d(h(at,ot),b[1]),m(d(h(mt,O),-A[1]),d(h(q,U),w[1]))),-R[2]))),-E[3]),d(m(m(d(m(d(h(st,ht),A[1]),m(d(h(J,ut),-w[1]),d(h(at,ot),E[1]))),b[2]),d(m(d(h(st,ht),b[1]),m(d(h(Dt,B),-w[1]),d(h(mt,O),E[1]))),-A[2])),m(d(m(d(h(J,ut),b[1]),m(d(h(Dt,B),-A[1]),d(h(q,U),E[1]))),w[2]),d(m(d(h(at,ot),b[1]),m(d(h(mt,O),-A[1]),d(h(q,U),w[1]))),-E[2]))),R[3]))))),N=h(Wt,Jt);return N[N.length-1]}return T}var M=[c,l,u];function x(m){var h=M[m.length];return h||(h=M[m.length]=a(m.length)),h.apply(void 0,m)}function y(m,h,v,d,T,b,A,w){function E(R,I,L,U,O,B){switch(arguments.length){case 0:case 1:return 0;case 2:return d(R,I);case 3:return T(R,I,L);case 4:return b(R,I,L,U);case 5:return A(R,I,L,U,O);case 6:return w(R,I,L,U,O,B)}for(var H=new Array(arguments.length),k=0;k<arguments.length;++k)H[k]=arguments[k];return m(H)}return E}function S(){for(;M.length<=o;)M.push(a(M.length));t.exports=y.apply(void 0,[x].concat(M));for(var m=0;m<=o;++m)t.exports[m]=M[m]}S()}}),eA=Bn({"node_modules/cdt2d/lib/delaunay.js"(i,t){"use strict";var e=tA()[4],n=Qh();t.exports=s;function r(o,a,c,l,u,f){var p=a.opposite(l,u);if(!(p<0)){if(u<l){var g=l;l=u,u=g,g=f,f=p,p=g}a.isConstraint(l,u)||e(o[l],o[u],o[f],o[p])<0&&c.push(l,u)}}function s(o,a){for(var c=[],l=o.length,u=a.stars,f=0;f<l;++f)for(var p=u[f],g=1;g<p.length;g+=2){var _=p[g];if(!(_<f)&&!a.isConstraint(f,_)){for(var M=p[g-1],x=-1,y=1;y<p.length;y+=2)if(p[y-1]===_){x=p[y];break}x<0||e(o[f],o[_],o[M],o[x])<0&&c.push(f,_)}}for(;c.length>0;){for(var _=c.pop(),f=c.pop(),M=-1,x=-1,p=u[f],S=1;S<p.length;S+=2){var m=p[S-1],h=p[S];m===_?x=h:h===_&&(M=m)}M<0||x<0||e(o[f],o[_],o[M],o[x])>=0||(a.flip(f,_),r(o,a,c,M,f,x),r(o,a,c,f,x,M),r(o,a,c,x,_,M),r(o,a,c,_,M,x))}}}}),nA=Bn({"node_modules/cdt2d/lib/filter.js"(i,t){"use strict";var e=Qh();t.exports=c;function n(l,u,f,p,g,_,M){this.cells=l,this.neighbor=u,this.flags=p,this.constraint=f,this.active=g,this.next=_,this.boundary=M}var r=n.prototype;function s(l,u){return l[0]-u[0]||l[1]-u[1]||l[2]-u[2]}r.locate=(function(){var l=[0,0,0];return function(u,f,p){var g=u,_=f,M=p;return f<p?f<u&&(g=f,_=p,M=u):p<u&&(g=p,_=u,M=f),g<0?-1:(l[0]=g,l[1]=_,l[2]=M,e.eq(this.cells,l,s))}})();function o(l,u){for(var f=l.cells(),p=f.length,g=0;g<p;++g){var _=f[g],M=_[0],x=_[1],y=_[2];x<y?x<M&&(_[0]=x,_[1]=y,_[2]=M):y<M&&(_[0]=y,_[1]=M,_[2]=x)}f.sort(s);for(var S=new Array(p),g=0;g<S.length;++g)S[g]=0;var m=[],h=[],v=new Array(3*p),d=new Array(3*p),T=null;u&&(T=[]);for(var b=new n(f,v,d,S,m,h,T),g=0;g<p;++g)for(var _=f[g],A=0;A<3;++A){var M=_[A],x=_[(A+1)%3],w=v[3*g+A]=b.locate(x,M,l.opposite(x,M)),E=d[3*g+A]=l.isConstraint(M,x);w<0&&(E?h.push(g):(m.push(g),S[g]=1),u&&T.push([x,M,-1]))}return b}function a(l,u,f){for(var p=0,g=0;g<l.length;++g)u[g]===f&&(l[p++]=l[g]);return l.length=p,l}function c(l,u,f){var p=o(l,f);if(u===0)return f?p.cells.concat(p.boundary):p.cells;for(var g=1,_=p.active,M=p.next,x=p.flags,y=p.cells,S=p.constraint,m=p.neighbor;_.length>0||M.length>0;){for(;_.length>0;){var h=_.pop();if(x[h]!==-g){x[h]=g;for(var v=y[h],d=0;d<3;++d){var T=m[3*h+d];T>=0&&x[T]===0&&(S[3*h+d]?M.push(T):(_.push(T),x[T]=g))}}}var b=M;M=_,_=b,M.length=0,g=-g}var A=a(y,x,u);return f?A.concat(p.boundary):A}}}),iA=Bn({"node_modules/cdt2d/cdt2d.js"(i,t){var e=jw(),n=Qw(),r=eA(),s=nA();t.exports=u;function o(f){return[Math.min(f[0],f[1]),Math.max(f[0],f[1])]}function a(f,p){return f[0]-p[0]||f[1]-p[1]}function c(f){return f.map(o).sort(a)}function l(f,p,g){return p in f?f[p]:g}function u(f,p,g){Array.isArray(p)?(g=g||{},p=p||[]):(g=p||{},p=[]);var _=!!l(g,"delaunay",!0),M=!!l(g,"interior",!0),x=!!l(g,"exterior",!0),y=!!l(g,"infinity",!1);if(!M&&!x||f.length===0)return[];var S=e(f,p);if(_||M!==x||y){for(var m=n(f.length,c(p)),h=0;h<S.length;++h){var v=S[h];m.addTriangle(v[0],v[1],v[2])}return _&&r(f,m),x?M?y?s(m,0,y):m.cells():s(m,1,y):s(m,-1)}else return S}}}),A_=iA();var Fn=class{constructor(t){this.createFn=t,this._pool=[],this._index=0}getInstance(){return this._index>=this._pool.length&&this._pool.push(this.createFn()),this._pool[this._index++]}clear(){this._index=0}reset(){this._pool.length=0,this._index=0}};var E_=1e-16,rA=1e-16,Hr=new D,R_=new D,I_=new Fn(()=>({param:0,index:0})),sA=new Fn(()=>new D);function oA(i,t,e,n){I_.clear(),t.length=0,e.length=0;for(let l=0,u=i.length;l<u;l++){let f=i[l];c(f.start),c(f.end)}for(let l=0,u=i.length;l<u;l++){let f=i[l];for(let p=l+1;p<u;p++){let g=i[p];f.distanceSqToLine3(g,Hr,R_)<E_*n&&c(R_)}}let r=[];for(let l=0,u=i.length;l<u;l++){r.length=0;let f=i[l];for(let p=0,g=t.length;p<g;p++){let _=t[p],M=f.closestPointToPointParameter(_,!0);if(f.at(M,Hr),_.distanceToSquared(Hr)<E_*n){let x=I_.getInstance();x.param=M,x.index=p,r.push(x)}}r.sort(a);for(let p=0,g=r.length-1;p<g;p++){let _=r[p].index,M=r[p+1].index;_!==M&&e.push([_,M])}}let s=new Set,o=0;for(let l=0,u=e.length;l<u;l++){let f=e[l],p=Math.min(f[0],f[1]),g=Math.max(f[0],f[1]),_=p+","+g;s.has(_)||(s.add(_),e[o++]=f)}e.length=o;function a(l,u){return l.param-u.param}function c(l){for(let u=0;u<t.length;u++){let f=t[u];if(l===f||l.distanceToSquared(f)<rA*n)return u}return t.push(sA.getInstance().copy(l)),t.length-1}}var Oa=class{constructor(){this.trianglePool=new Fn(()=>new De),this.linePool=new Fn(()=>new we),this.triangles=[],this.triangleIndices=[],this.constrainedEdges=[],this.triangleConnectivity=[],this.normal=new D,this.projOrigin=new D,this.projU=new D,this.projV=new D,this.baseTri=new De,this.baseIndices=new Array(3)}initialize(t,e=null,n=null,r=null){this.reset();let{normal:s,baseTri:o,projU:a,projV:c,projOrigin:l,constrainedEdges:u,linePool:f,baseIndices:p}=this;t.getNormal(s),o.copy(t),o.update(),p[0]=e,p[1]=n,p[2]=r,u.length=0;let g=f.getInstance();g.start.copy(o.a),g.end.copy(o.b);let _=f.getInstance();_.start.copy(o.b),_.end.copy(o.c);let M=f.getInstance();M.start.copy(o.c),M.end.copy(o.a),u.push(g,_,M),l.copy(o.a),a.subVectors(o.b,o.a).normalize(),c.crossVectors(s,a).normalize()}addConstraintEdge(t){let{constrainedEdges:e,linePool:n}=this,r=n.getInstance().copy(t);e.push(r)}_to2D(t,e){let{projOrigin:n,projU:r,projV:s}=this;return Hr.subVectors(t,n),e.set(Hr.dot(r),Hr.dot(s),0)}_from2D(t,e,n){let{projOrigin:r,projU:s,projV:o}=this;return n.copy(r).addScaledVector(s,t).addScaledVector(o,e),n}triangulate(){let{triangles:t,trianglePool:e,triangleConnectivity:n,triangleIndices:r,linePool:s,baseTri:o,constrainedEdges:a,baseIndices:c}=this;t.length=0,e.clear();let l=[];for(let y=0,S=a.length;y<S;y++){let m=a[y],h=s.getInstance();this._to2D(m.start,h.start),this._to2D(m.end,h.end),l.push(h)}let u=0;for(let y=0;y<3;y++){let S=this._to2D(o.points[y],Hr);u=Math.max(u,Math.abs(S.x),Math.abs(S.y))}let f=[],p=[];oA(l,f,p,u);let g=[];for(let y=0,S=f.length;y<S;y++){let m=f[y];g.push([m.x,m.y])}let _=A_(g,p,{exterior:!1}),M=new Map;for(let y=0,S=p.length;y<S;y++){let m=p[y];M.set(`${m[0]}_${m[1]}`,-1),M.set(`${m[1]}_${m[0]}`,-1)}let x=`${c[0]}_${c[1]}_${c[2]}_`;for(let y=0,S=_.length;y<S;y++){let m=_[y],[h,v,d]=m,T=e.getInstance();this._from2D(g[h][0],g[h][1],T.a),this._from2D(g[v][0],g[v][1],T.b),this._from2D(g[d][0],g[d][1],T.c),t.push(T);let b=[];n.push(b);let A=[];r.push(A);for(let w=0;w<3;w++){let E=m[w];A.push(E<3?c[E]:x+E);let R=m[(w+1)%3],I=`${E}_${R}`;if(M.has(I)){let L=M.get(I);L!==-1&&(b.push(L),n[L].push(y))}else{let L=`${R}_${E}`;M.set(L,y)}}}}reset(){this.trianglePool.clear(),this.linePool.clear(),this.triangles.length=0,this.triangleIndices.length=0,this.triangleConnectivity.length=0,this.constrainedEdges.length=0}};var aA=1e-14,Qd=new D,C_=new D,P_=new D;function si(i,t=aA){Qd.subVectors(i.b,i.a),C_.subVectors(i.c,i.a),P_.subVectors(i.b,i.c);let e=Qd.angleTo(C_),n=Qd.angleTo(P_),r=Math.PI-e-n;return Math.abs(e)<t||Math.abs(n)<t||Math.abs(r)<t||i.a.distanceToSquared(i.b)<t||i.a.distanceToSquared(i.c)<t||i.b.distanceToSquared(i.c)<t}var tp=1e-10,za=1e-10,Vi=new we,He=new we,ki=new D,D_=new D,L_=new D,tu=new ze,ep=new De,Va=class{constructor(){this.trianglePool=new Fn(()=>new ae),this.triangles=[],this.normal=new D}initialize(t){this.reset();let{triangles:e,trianglePool:n,normal:r}=this;if(Array.isArray(t))for(let s=0,o=t.length;s<o;s++){let a=t[s];if(s===0)a.getNormal(r);else if(Math.abs(1-a.getNormal(ki).dot(r))>tp)throw new Error("Triangle Splitter: Cannot initialize with triangles that have different normals.");let c=n.getInstance();c.copy(a),e.push(c)}else{t.getNormal(r);let s=n.getInstance();s.copy(t),e.push(s)}}splitByTriangle(t,e){let{triangles:n}=this;if(e){for(let s=0,o=n.length;s<o;s++){let a=n[s];a.coplanarCount=0}let r=[t.a,t.b,t.c];for(let s=0;s<3;s++){let o=(s+1)%3,a=r[s],c=r[o];t.getNormal(D_).normalize(),ki.subVectors(c,a).normalize(),L_.crossVectors(D_,ki),tu.setFromNormalAndCoplanarPoint(L_,a),this.splitByPlane(tu,t)}}else t.getPlane(tu),this.splitByPlane(tu,t)}splitByPlane(t,e){let{triangles:n,trianglePool:r}=this;ep.copy(e),ep.needsUpdate=!0;for(let s=0,o=n.length;s<o;s++){let a=n[s];if(!ep.intersectsTriangle(a,Vi,!0))continue;let{a:c,b:l,c:u}=a,f=0,p=-1,g=!1,_=[],M=[],x=[c,l,u];for(let y=0;y<3;y++){let S=(y+1)%3;Vi.start.copy(x[y]),Vi.end.copy(x[S]);let m=t.distanceToPoint(Vi.start),h=t.distanceToPoint(Vi.end);if(Math.abs(m)<za&&Math.abs(h)<za){g=!0;break}if(m>0?_.push(y):M.push(y),Math.abs(m)<za)continue;let v=!!t.intersectLine(Vi,ki);!v&&Math.abs(h)<za&&(ki.copy(Vi.end),v=!0),v&&!(ki.distanceTo(Vi.start)<tp)&&(ki.distanceTo(Vi.end)<tp&&(p=y),f===0?He.start.copy(ki):He.end.copy(ki),f++)}if(!g&&f===2&&He.distance()>za)if(p!==-1){p=(p+1)%3;let y=0;y===p&&(y=(y+1)%3);let S=y+1;S===p&&(S=(S+1)%3);let m=r.getInstance();m.a.copy(x[S]),m.b.copy(He.end),m.c.copy(He.start),si(m)||n.push(m),a.a.copy(x[y]),a.b.copy(He.start),a.c.copy(He.end),si(a)&&(n.splice(s,1),s--,o--)}else{let y=_.length>=2?M[0]:_[0];if(y===0){let d=He.start;He.start=He.end,He.end=d}let S=(y+1)%3,m=(y+2)%3,h=r.getInstance(),v=r.getInstance();x[S].distanceToSquared(He.start)<x[m].distanceToSquared(He.end)?(h.a.copy(x[S]),h.b.copy(He.start),h.c.copy(He.end),v.a.copy(x[S]),v.b.copy(x[m]),v.c.copy(He.start)):(h.a.copy(x[m]),h.b.copy(He.start),h.c.copy(He.end),v.a.copy(x[S]),v.b.copy(x[m]),v.c.copy(He.end)),a.a.copy(x[y]),a.b.copy(He.end),a.c.copy(He.start),si(h)||n.push(h),si(v)||n.push(v),si(a)&&(n.splice(s,1),s--,o--)}else f===3&&console.warn("TriangleClipper: Coplanar clip not handled")}}reset(){this.triangles.length=0,this.trianglePool.clear()}};var ka=class{constructor(){this.coplanarSet=new Map,this.intersectionSet=new Map,this.edgeSet=new Map,this.ids=[]}add(t,e,n=!1){let{intersectionSet:r,coplanarSet:s,ids:o}=this;r.has(t)||(r.set(t,[]),o.push(t)),r.get(t).push(e),n&&(s.has(t)||s.set(t,new Set),s.get(t).add(e))}addIntersectionEdge(t,e){let{edgeSet:n}=this;n.has(t)||n.set(t,new Set),n.get(t).add(e)}getIntersectionEdges(t){return this.edgeSet.get(t)||null}};var N_=0,U_=1;var B_=3;var np=1e-10,cA=1e-15,lA=1e-10,hA=1e-10,F_=new we,so=new we,O_=new D,z_=new D,V_=new D,ip=new ze,oo=new D,eu=new D;function G_(i,t){i.getNormal(oo),t.getNormal(eu);let e=oo.dot(eu);if(Math.abs(1-Math.abs(e))>=lA)return!1;let n=oo.dot(i.a),r=oo.dot(t.a);return Math.abs(n-r)<hA}function k_(i,t,e,n){let r=0,s=1;i.delta(O_);let o=[t.a,t.b,t.c];for(let a=0;a<3;a++){let c=o[a],l=o[(a+1)%3];z_.subVectors(l,c),V_.crossVectors(e,z_),ip.setFromNormalAndCoplanarPoint(V_,c);let u=ip.distanceToPoint(i.start),f=ip.normal.dot(O_);if(Math.abs(f)<cA){if(u<-np)return null;continue}let p=-u/f;if(f>0?r=Math.max(r,p):s=Math.min(s,p),r>s+np)return null}return s-r<np?null:(i.at(r,n.start),i.at(s,n.end),n)}function rp(i,t,e){let n=0;i.getNormal(oo),t.getNormal(eu);let r=[t.a,t.b,t.c];for(let o=0;o<3;o++){so.start.copy(r[o]),so.end.copy(r[(o+1)%3]);let a=k_(so,i,oo,F_);a!==null&&(n>=e.length&&e.push(new we),e[n].copy(a),n++)}let s=[i.a,i.b,i.c];for(let o=0;o<3;o++){so.start.copy(s[o]),so.end.copy(s[(o+1)%3]);let a=k_(so,t,eu,F_);a!==null&&(n>=e.length&&e.push(new we),e[n].copy(a),n++)}return n}var H_=!("REVISION"in Xd),ao=new Fe,W_=new Ct,nu=new we,sp=[],iu=new Fn(()=>new we),co=-1,lo=1,Ga=-2,Ha=2,ho=0,Wr=1,su=2,ru=null;function op(i){ru=i}function ap(i,t,e=null){i.getMidpoint(ao.origin),i.getNormal(ao.direction),e&&(ao.origin.applyMatrix4(e),ao.direction.transformDirection(e));let n=t.raycastFirst(ao,_n);return!!(n&&ao.direction.dot(n.face.normal)>0)?co:lo}function X_(i,t){let e=new ka,n=new ka;return iu.clear(),W_.copy(i.matrixWorld).invert().multiply(t.matrixWorld),i.geometry.boundsTree.bvhcast(t.geometry.boundsTree,W_,{intersectsTriangles(r,s,o,a){if(!si(r)&&!si(s)){let l=(G_(r,s)?rp(r,s,sp):0)>2;if(l||r.intersectsTriangle(s,nu,!0)){let f=H_?i.geometry.boundsTree.resolveTriangleIndex(o):o,p=H_?t.geometry.boundsTree.resolveTriangleIndex(a):a;if(e.add(f,p,l),n.add(p,f,l),l){let g=rp(r,s,sp);for(let _=0;_<g;_++){let M=iu.getInstance().copy(sp[_]);e.addIntersectionEdge(f,M),n.addIntersectionEdge(p,M)}}else{let g=iu.getInstance().copy(nu),_=iu.getInstance().copy(nu);e.addIntersectionEdge(f,g),n.addIntersectionEdge(p,_)}ru&&(ru.addEdge(nu),ru.addIntersectingTriangles(o,r,a,s))}}return!1}}),{aIntersections:e,bIntersections:n}}function cp(i,t,e=!1){switch(i){case 0:if(t===lo||t===Ha&&!e)return Wr;break;case 1:if(e){if(t===co)return ho}else if(t===lo||t===Ga)return Wr;break;case 2:if(e){if(t===lo||t===Ga)return Wr}else if(t===co)return ho;break;case 4:if(t===co)return ho;if(t===lo)return Wr;break;case 3:if(t===co||t===Ha&&!e)return Wr;break;case 5:if(!e&&(t===lo||t===Ga))return Wr;break;case 6:if(!e&&(t===co||t===Ha))return Wr;break;default:throw new Error(`Unrecognized CSG operation enum "${i}".`)}return su}var lp=class{constructor(t){this.triangle=new ae().copy(t),this.intersects={}}addTriangle(t,e){this.intersects[t]=new ae().copy(e)}getIntersectArray(){let t=[],{intersects:e}=this;for(let n in e)t.push(e[n]);return t}},ou=class{constructor(){this.data={}}addTriangleIntersection(t,e,n,r){let{data:s}=this;s[t]||(s[t]=new lp(e)),s[t].addTriangle(n,r)}getTrianglesAsArray(t=null){let{data:e}=this,n=[];if(t!==null)t in e&&n.push(e[t].triangle);else for(let r in e)n.push(e[r].triangle);return n}getTriangleIndices(){return Object.keys(this.data).map(t=>parseInt(t))}getIntersectionIndices(t){let{data:e}=this;return e[t]?Object.keys(e[t].intersects).map(n=>parseInt(n)):[]}getIntersectionsAsArray(t=null,e=null){let{data:n}=this,r=new Set,s=[],o=a=>{if(n[a])if(e!==null)n[a].intersects[e]&&s.push(n[a].intersects[e]);else{let c=n[a].intersects;for(let l in c)r.has(l)||(r.add(l),s.push(c[l]))}};if(t!==null)o(t);else for(let a in n)o(a);return s}reset(){this.data={}}},au=class{constructor(){this.enabled=!1,this.triangleIntersectsA=new ou,this.triangleIntersectsB=new ou,this.intersectionEdges=[]}addIntersectingTriangles(t,e,n,r){let{triangleIntersectsA:s,triangleIntersectsB:o}=this;s.addTriangleIntersection(t,e,n,r),o.addTriangleIntersection(n,r,t,e)}addEdge(t){this.intersectionEdges.push(t.clone())}reset(){this.triangleIntersectsA.reset(),this.triangleIntersectsB.reset(),this.intersectionEdges=[]}init(){this.enabled&&(this.reset(),op(this))}complete(){this.enabled&&op(null)}};var On=new Ct,Xr=new Ct,An=new Ct,ur=new Zt,oi=new ae,qr=new ae,ai=new ae,hr=new ae,Yr=[],Si=[],cu=new Set,q_=new D,Y_=new D,Z_=new Fn(()=>new ae),J_=new D,lu=[];function j_(i,t,e,n,r,s={}){let{useGroups:o=!0}=s,{aIntersections:a,bIntersections:c}=X_(i,t),l=[],u=null,f;return f=o?0:-1,K_(i,t,a,e,!1,r,f),$_(i,t,a,e,!1,n,r,f),e.findIndex(g=>g!==6&&g!==5)!==-1&&(r.forEach(g=>g.clearIndexMap()),f=o?i.geometry.groups.length||1:-1,K_(t,i,c,e,!0,r,f),$_(t,i,c,e,!0,n,r,f)),r.forEach(g=>g.clearIndexMap()),Yr.length=0,{groups:l,materials:u}}function $_(i,t,e,n,r,s,o,a=0){On.copy(t.matrixWorld).invert().multiply(i.matrixWorld),Xr.copy(On).invert(),r?An.copy(On):An.identity();let c=An.determinant()<0;ur.getNormalMatrix(An).multiplyScalar(c?-1:1);let l=i.geometry.groupIndices,u=i.geometry.index,f=i.geometry.attributes.position,p=t.geometry.boundsTree,g=t.geometry.index,_=t.geometry.attributes.position,M=e.ids;for(let x=0,y=M.length;x<y;x++){let S=M[x],m=a===-1?0:l[S]+a,h=3*S,v=h+0,d=h+1,T=h+2;u&&(v=u.getX(v),d=u.getX(d),T=u.getX(T)),oi.a.fromBufferAttribute(f,v),oi.b.fromBufferAttribute(f,d),oi.c.fromBufferAttribute(f,T),r&&(oi.a.applyMatrix4(On),oi.b.applyMatrix4(On),oi.c.applyMatrix4(On)),s.reset(),s.initialize(oi,v,d,T),lu.length=0,Z_.clear(),oi.getNormal(Y_);let b=e.coplanarSet.get(S);if(b)for(let R of b){let I=3*R,L=I+0,U=I+1,O=I+2;g&&(L=g.getX(L),U=g.getX(U),O=g.getX(O));let B=Z_.getInstance();B.a.fromBufferAttribute(_,L),B.b.fromBufferAttribute(_,U),B.c.fromBufferAttribute(_,O),r||(B.a.applyMatrix4(Xr),B.b.applyMatrix4(Xr),B.c.applyMatrix4(Xr)),lu.push(B)}if(s.addConstraintEdge){let R=e.getIntersectionEdges(S);if(R)for(let I of R)s.addConstraintEdge(I);s.triangulate()}else{let I=e.intersectionSet.get(S);for(let L=0,U=I.length;L<U;L++){let O=I[L],B=b&&b.has(O),H=3*O,k=H+0,Z=H+1,q=H+2;g&&(k=g.getX(k),Z=g.getX(Z),q=g.getX(q)),qr.a.fromBufferAttribute(_,k),qr.b.fromBufferAttribute(_,Z),qr.c.fromBufferAttribute(_,q),r||(qr.a.applyMatrix4(Xr),qr.b.applyMatrix4(Xr),qr.c.applyMatrix4(Xr)),s.splitByTriangle(qr,B)}}let{triangles:A,triangleIndices:w=[],triangleConnectivity:E=[]}=s;for(let R=0,I=o.length;R<I;R++)o[R].initInterpolatedAttributeData(i.geometry,An,ur,v,d,T);cu.clear();for(let R=0,I=A.length;R<I;R++){if(cu.has(R))continue;let L=A[R],U=r?null:On,O=null;L.getMidpoint(q_);for(let B=0,H=lu.length;B<H;B++){let k=lu[B];if(k.containsPoint(q_)){k.getNormal(J_),O=Y_.dot(J_)>0?Ha:Ga;break}}O===null&&(O=ap(L,p,U)),Yr.length=0,Si.length=0;for(let B=0,H=n.length;B<H;B++){let k=cp(n[B],O,r);k!==su&&(Yr.push(k),Si.push(o[B]))}if(Si.length!==0){let B=[R];for(;B.length>0;){let H=B.pop();if(cu.has(H))continue;cu.add(H);let k=w[H],Z=null,q=null,ot=null;k&&(Z=k[0],q=k[1],ot=k[2]);let ut=A[H];oi.getBarycoord(ut.a,hr.a),oi.getBarycoord(ut.b,hr.b),oi.getBarycoord(ut.c,hr.c);for(let G=0,et=Si.length;G<et;G++){let dt=Si[G],at=Yr[G]===ho,ht=c!==at;dt.appendInterpolatedAttributeData(m,hr.a,Z,ht),ht?(dt.appendInterpolatedAttributeData(m,hr.c,ot,ht),dt.appendInterpolatedAttributeData(m,hr.b,q,ht)):(dt.appendInterpolatedAttributeData(m,hr.b,q,ht),dt.appendInterpolatedAttributeData(m,hr.c,ot,ht))}}}}}return M.length}function K_(i,t,e,n,r,s,o=0){On.copy(t.matrixWorld).invert().multiply(i.matrixWorld),r?An.copy(On):An.identity();let a=An.determinant()<0;ur.getNormalMatrix(An).multiplyScalar(a?-1:1);let c=t.geometry.boundsTree,l=i.geometry.groupIndices,u=i.geometry.index,p=i.geometry.attributes.position,g=[],_=i.geometry.halfEdges,M=new Set(e.ids),x=io(i.geometry);for(let y=0;y<x&&M.size!==x;y++){if(M.has(y))continue;M.add(y),g.push(y);let S=3*y,m=S+0,h=S+1,v=S+2;u&&(m=u.getX(m),h=u.getX(h),v=u.getX(v)),ai.a.fromBufferAttribute(p,m),ai.b.fromBufferAttribute(p,h),ai.c.fromBufferAttribute(p,v),r&&(ai.a.applyMatrix4(On),ai.b.applyMatrix4(On),ai.c.applyMatrix4(On));let d=ap(ai,c,r?null:On);Yr.length=0,Si.length=0;for(let T=0,b=n.length;T<b;T++){let A=cp(n[T],d,r);A!==su&&(Yr.push(A),Si.push(s[T]))}for(;g.length>0;){let T=g.pop();for(let b=0;b<3;b++){let A=_.getSiblingTriangleIndex(T,b);A!==-1&&!M.has(A)&&(g.push(A),M.add(A))}if(Si.length!==0){let b=3*T,A=b+0,w=b+1,E=b+2;u&&(A=u.getX(A),w=u.getX(w),E=u.getX(E));let R=o===-1?0:l[T]+o;if(ai.a.fromBufferAttribute(p,A),ai.b.fromBufferAttribute(p,w),ai.c.fromBufferAttribute(p,E),!si(ai))for(let I=0,L=Si.length;I<L;I++){let U=Si[I],H=Yr[I]===ho!==a;U.appendIndexFromGeometry(i.geometry,An,ur,R,A,H),H?(U.appendIndexFromGeometry(i.geometry,An,ur,R,E,H),U.appendIndexFromGeometry(i.geometry,An,ur,R,w,H)):(U.appendIndexFromGeometry(i.geometry,An,ur,R,w,H),U.appendIndexFromGeometry(i.geometry,An,ur,R,E,H))}}}}}function dA(i){return i=~~i,i+4-i%4}var hu=class{constructor(t,e=500){this.expansionFactor=1.5,this.type=t,this.length=0,this.array=null,this.setSize(e)}setType(t){if(t===this.type)return;if(this.length!==0)throw new Error("TypeBackedArray: Cannot change the type while there is used data in the buffer.");let e=this.array.buffer;this.array=new t(e),this.type=t}setSize(t){if(this.array&&t===this.array.length)return;let e=this.type,n=Jh()?SharedArrayBuffer:ArrayBuffer,r=new e(new n(dA(t*e.BYTES_PER_ELEMENT)));this.array&&r.set(this.array,0),this.array=r}expand(){let{array:t,expansionFactor:e}=this;this.setSize(t.length*e)}push(...t){let{array:e,length:n}=this;n+t.length>e.length&&(this.expand(),e=this.array);for(let r=0,s=t.length;r<s;r++)e[n+r]=t[r];this.length+=t.length}clear(){this.length=0}};var En=new D,hp=new D,up=new D,fp=new D,uu=new de,pA=new de,mA=new de,gA=new de;function _A(i,t,e,n,r,s=!1,o=!1){return r.set(0,0,0,0).addScaledVector(i,n.x).addScaledVector(t,n.y).addScaledVector(e,n.z),s&&r.normalize(),o&&r.multiplyScalar(-1),r}function Q_(i,t,e){switch(t){case 1:e.push(i.x);break;case 2:e.push(i.x,i.y);break;case 3:e.push(i.x,i.y,i.z);break;case 4:e.push(i.x,i.y,i.z,i.w);break}}var Wa=class extends hu{get count(){return this.length/this.itemSize}constructor(...t){super(...t),this.itemSize=1,this.normalized=!1}},fu=class{constructor(){this.attributeData={},this.groupIndices=[],this.forwardIndexMap=new Map,this.invertedIndexMap=new Map,this.interpolatedFields={}}initFromGeometry(t,e){this.clear();let{attributeData:n}=this,r=t.attributes;for(let s=0,o=e.length;s<o;s++){let a=e[s],c=r[a],l=c.array.constructor;n[a]||(n[a]=new Wa(l)),n[a].setType(l),n[a].itemSize=c.itemSize,n[a].normalized=c.normalized}for(let s in n)e.includes(s)||delete n[s]}initInterpolatedAttributeData(t,e,n,r,s,o){let{attributeData:a,interpolatedFields:c}=this,{attributes:l}=t;for(let u in a){let f=l[u];if(!f)throw new Error(`CSG Operations: Attribute ${u} not available on geometry.`);let p,g,_;if(u==="position"?(p=hp.fromBufferAttribute(f,r).applyMatrix4(e),g=up.fromBufferAttribute(f,s).applyMatrix4(e),_=fp.fromBufferAttribute(f,o).applyMatrix4(e)):u==="normal"?(p=hp.fromBufferAttribute(f,r).applyNormalMatrix(n),g=up.fromBufferAttribute(f,s).applyNormalMatrix(n),_=fp.fromBufferAttribute(f,o).applyNormalMatrix(n)):u==="tangent"?(p=hp.fromBufferAttribute(f,r).transformDirection(e),g=up.fromBufferAttribute(f,s).transformDirection(e),_=fp.fromBufferAttribute(f,o).transformDirection(e)):(p=pA.fromBufferAttribute(f,r),g=mA.fromBufferAttribute(f,s),_=gA.fromBufferAttribute(f,o)),!c[u])c[u]=[p.clone(),g.clone(),_.clone()];else{let M=c[u];M[0].copy(p),M[1].copy(g),M[2].copy(_)}}}appendInterpolatedAttributeData(t,e,n=null,r=!1){let{groupIndices:s,attributeData:o,interpolatedFields:a,forwardIndexMap:c,invertedIndexMap:l}=this;for(;s.length<=t;)s.push(new Wa(Uint32Array));let u=r?l:c,f=s[t];if(n!==null&&u.has(n))f.push(u.get(n));else{u.set(n,o.position.count),f.push(o.position.count);for(let p in a){let g=o[p],_=p==="normal"||p==="tangent",M=r&&_,x=g.itemSize,[y,S,m]=a[p];_A(y,S,m,e,uu,_,M),Q_(uu,x,g)}}}appendIndexFromGeometry(t,e,n,r,s,o=!1){let{groupIndices:a,attributeData:c,forwardIndexMap:l,invertedIndexMap:u}=this;for(;a.length<=r;)a.push(new Wa(Uint32Array));let f=o?u:l,p=a[r];if(s!==null&&f.has(s))p.push(f.get(s));else{f.set(s,c.position.count),p.push(c.position.count);let{attributes:g}=t;for(let _ in c){let M=c[_],x=g[_];if(!x)throw new Error(`CSG Operations: Attribute ${_} not available on geometry.`);let y=x.itemSize;_==="position"?(En.fromBufferAttribute(x,s).applyMatrix4(e),M.push(En.x,En.y,En.z)):_==="normal"?(En.fromBufferAttribute(x,s).applyNormalMatrix(n),o&&En.multiplyScalar(-1),M.push(En.x,En.y,En.z)):_==="tangent"?(En.fromBufferAttribute(x,s).transformDirection(e),o&&En.multiplyScalar(-1),M.push(En.x,En.y,En.z)):(uu.fromBufferAttribute(x,s),Q_(uu,y,M))}}}buildGeometry(t,e){let n=!1,{groupIndices:r,attributeData:s}=this,{attributes:o,index:a}=t;for(let u in s){let f=s[u],{type:p,itemSize:g,normalized:_,length:M,count:x}=f,y=f.array.buffer,S=o[u];(!S||S.count<x||S.array.type!==p)&&(S=new xe(new p(M),g,_),t.setAttribute(u,S),n=!0),S.array.set(new p(y,0,M),0),S.needsUpdate=!0}let c=r.reduce((u,f)=>f.count+u,0);(!t.index||a.count<c||a.array.type!==Uint32Array)&&(t.setIndex(new xe(new Uint32Array(c),1)),n=!0),t.clearGroups();let l=0;for(let u=0,f=Math.min(e.length,r.length);u<f;u++){let{index:p,materialIndex:g}=e[u],{count:_}=r[p],M=r[p].array.buffer;_!==0&&(t.index.array.set(new Uint32Array(M,0,_),l),t.addGroup(l,_,g),l+=_)}t.setDrawRange(0,l),t.boundsTree=null,t.boundingBox=null,t.boundingSphere=null,n&&t.dispose()}clearIndexMap(){this.forwardIndexMap.clear(),this.invertedIndexMap.clear()}clear(){let{groupIndices:t,attributeData:e}=this;this.interpolatedFields={};for(let n in e)e[n].clear();t.forEach(n=>{n.clear()}),this.clearIndexMap()}};function tx(i,t){for(let e in i.attributes)t.includes(e)||(i.deleteAttribute(e),i.dispose());return i}function ex(i,t){let e=[];for(let n=0,r=i.length;n<r;n++){let s=i[n],o=t[s.materialIndex];e.push({...s,materialIndex:t.indexOf(o)})}return e}function nx(i,t){let e=[],n=new Map;for(let r=0,s=i.length;r<s;r++){let o=i[r];n.has(o.materialIndex)||(n.set(o.materialIndex,e.length),e.push(t[o.materialIndex])),o.materialIndex=n.get(o.materialIndex)}return e}function ix(i){for(let t=0;t<i.length-1;t++){let e=i[t],n=i[t+1];if(e.materialIndex===n.materialIndex){let r=e.start,s=n.start+n.count;n.start=r,n.count=s-r,i.splice(t,1),t--}}}function dp(i,t){let e=t;return Array.isArray(t)||(e=[],i.forEach(n=>{e[n.materialIndex]=t})),e}var pp=class{get useCDTClipping(){return this.triangleSplitter instanceof Oa}set useCDTClipping(t){t!==this.useCDTClipping&&(this.triangleSplitter=t?new Oa:new Va)}constructor(){this.triangleSplitter=new Va,this.geometryBuilders=[],this.attributes=["position","uv","normal"],this.useGroups=!0,this.consolidateGroups=!0,this.removeUnusedMaterials=!0,this.debug=new au}getGroupRanges(t){return!this.useGroups||t.groups.length===0?[{start:0,count:1/0,materialIndex:0}]:t.groups.map(n=>({...n}))}evaluate(t,e,n,r=new ro){let s=!0;if(Array.isArray(n)||(n=[n]),Array.isArray(r)||(r=[r],s=!1),r.length!==n.length)throw new Error("Evaluator: operations and target array passed as different sizes.");t.prepareGeometry(),e.prepareGeometry();let{triangleSplitter:o,geometryBuilders:a,attributes:c,useGroups:l,consolidateGroups:u,removeUnusedMaterials:f,debug:p}=this;for(;a.length<r.length;)a.push(new fu);r.forEach((m,h)=>{a[h].initFromGeometry(t.geometry,c),tx(m.geometry,c)}),p.init(),j_(t,e,n,o,a,{useGroups:l}),p.complete();let g=this.getGroupRanges(t.geometry),_=dp(g,t.material),M=this.getGroupRanges(e.geometry),x=dp(M,e.material);M.forEach(m=>m.materialIndex+=_.length);let y=[..._,...x],S=[...g,...M].map((m,h)=>({...m,index:h}));return l?l&&u&&(S=ex(S,y),S.sort((m,h)=>m.materialIndex-h.materialIndex)):S=[{start:0,count:1/0,index:0,materialIndex:0}],r.forEach((m,h)=>{let v=m.geometry;a[h].buildGeometry(v,S),t.matrixWorld.decompose(m.position,m.quaternion,m.scale),m.updateMatrix(),m.matrixWorld.copy(t.matrixWorld),l?(m.material=y,u&&ix(v.groups),f&&(m.material=nx(v.groups,y))):m.material=y[0]}),s?r:r[0]}evaluateHierarchy(t,e=new ro){t.updateMatrixWorld(!0);let n=(s,o)=>{let a=s.children;for(let c=0,l=a.length;c<l;c++){let u=a[c];u.isOperationGroup?n(u,o):o(u)}},r=s=>{let o=s.children,a=!1;for(let l=0,u=o.length;l<u;l++){let f=o[l];a=r(f)||a}let c=s.isDirty();if(c&&s.markUpdated(),a&&!s.isOperationGroup){let l;return n(s,u=>{l?l=this.evaluate(l,u,u.operation):l=this.evaluate(s,u,u.operation)}),s._cachedGeometry=l.geometry,s._cachedMaterials=l.material,!0}else return a||c};return r(t),e.geometry=t._cachedGeometry,e.material=t._cachedMaterials,e}reset(){this.triangleSplitter.reset()}};export{Tl as ACESFilmicToneMapping,N_ as ADDITION,wl as AgXToneMapping,yl as AmbientLight,Ve as BackSide,ne as Box3,Di as BoxGeometry,ro as Brush,xe as BufferAttribute,pe as BufferGeometry,Gc as CanvasTexture,Oo as CatmullRomCurve3,Hc as CircleGeometry,Ml as Clock,Qt as Color,Wo as CurvePath,Wc as CylinderGeometry,xl as DirectionalLight,_n as DoubleSide,Xc as EdgesGeometry,Kn as Euler,pp as Evaluator,Jc as ExtrudeGeometry,ie as Float32BufferAttribute,Tn as FrontSide,ui as Group,_l as HemisphereLight,B_ as INTERSECTION,Ss as InstancedMesh,$c as LatheGeometry,Mr as LineBasicMaterial,ko as LineCurve3,br as LineSegments,ha as MathUtils,Ct as Matrix4,_e as Mesh,Sr as MeshBasicMaterial,rl as MeshPhysicalMaterial,$i as MeshStandardMaterial,Al as NeutralToneMapping,Be as Object3D,qf as OrbitControls,Ps as PCFShadowMap,of as PCFSoftShadowMap,pa as PMREMGenerator,ws as Path,pn as PerspectiveCamera,ze as Plane,Rs as PlaneGeometry,Tr as Points,No as PointsMaterial,Ts as QuadraticBezierCurve3,bn as Quaternion,Sl as Raycaster,To as RepeatWrapping,Kc as RingGeometry,Zf as RoomEnvironment,Mn as SRGBColorSpace,U_ as SUBTRACTION,ys as Scene,nl as ShadowMaterial,As as Shape,jc as ShapeGeometry,qe as Sphere,Qc as SphereGeometry,tl as TorusGeometry,el as TubeGeometry,Q as Vector2,D as Vector3,Wf as WebGLRenderer,XT as mergeGeometries,qT as mergeVertices};
