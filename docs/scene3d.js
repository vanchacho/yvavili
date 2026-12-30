var cp=0,nu=1,hp=2;var Or=1,fp=2,Bo=3,xr=0,ti=1,mn=2,Br=0,yr=1,zr=2,iu=3,su=4,up=5;var Hr=100,dp=101,pp=102,mp=103,gp=104,_p=200,xp=201,yp=202,vp=203,ru=204,ou=205,Mp=206,Sp=207,bp=208,Ep=209,wp=210,Tp=211,Ap=212,Rp=213,Cp=214,mc=0,gc=1,_c=2,bo=3,xc=4,yc=5,vc=6,Mc=7,$c=0,Pp=1,Ip=2,Is=0,au=1,lu=2,cu=3,hu=4,fu=5,uu=6,Ja=7;var du=300,$s=301,vr=302,$a=303,Ka=304,qs=1e3,Ss=1001,Sc=1002,yn=1003,Kc=1004;var pu=1005;var mi=1006,Lp=1007;var Gr=1008;var Si=1009,mu=1010,gu=1011,zo=1012,jc=1013,os=1014,Ni=1015,as=1016,Qc=1017,eh=1018,Vr=1020,_u=35902,xu=35899,yu=1021,vu=1022,ls=1023,Es=1026,Ls=1027,th=1028,nh=1029,Mr=1030,ih=1031;var sh=1033,ja=33776,Qa=33777,el=33778,tl=33779,rh=35840,oh=35841,ah=35842,lh=35843,ch=36196,hh=37492,fh=37496,uh=37488,dh=37489,nl=37490,ph=37491,mh=37808,gh=37809,_h=37810,xh=37811,yh=37812,vh=37813,Mh=37814,Sh=37815,bh=37816,Eh=37817,wh=37818,Th=37819,Ah=37820,Rh=37821,Ch=36492,Ph=36494,Ih=36495,Lh=36283,Dh=36284,il=36285,Nh=36286;var ya=2300,bc=2301,dc=2302,kf=2303,Wf=2400,Xf=2401,qf=2402;var Dp=3200;var sl=0,Np=1,Ks="",Kn="srgb",va="srgb-linear",Ma="linear",$t="srgb";var pc=7680;var Up=519,Fp=512,Op=513,Bp=514,Mu=515,zp=516,Hp=517,Su=518,bu=519,Eu=35044;var wu="300 es",Gi=2e3,Eo=2001;function w0(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var T0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(T0.Float16Array=Float16Array);function A0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Sa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Gp(){let n=Sa("canvas");return n.style.display="block",n}var Sd={},wo=null;function ba(...n){let e="THREE."+n.shift();wo?wo("log",e,...n):console.log(e,...n)}function Vp(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function xt(...n){n=Vp(n);let e="THREE."+n.shift();if(wo)wo("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function ft(...n){n=Vp(n);let e="THREE."+n.shift();if(wo)wo("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Vi(...n){let e=n.join(" ");e in Sd||(Sd[e]=!0,xt(...n))}function kp(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Wp={[mc]:mc,[_c]:vc,[xc]:xc,[bo]:yc,[gc]:gc,[vc]:_c,[Mc]:Mc,[yc]:bo},ws=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},ri=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var mf=Math.PI/180,Ec=180/Math.PI;function Sr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ri[n&255]+ri[n>>8&255]+ri[n>>16&255]+ri[n>>24&255]+"-"+ri[e&255]+ri[e>>8&255]+"-"+ri[e>>16&15|64]+ri[e>>24&255]+"-"+ri[t&63|128]+ri[t>>8&255]+"-"+ri[t>>16&255]+ri[t>>24&255]+ri[i&255]+ri[i>>8&255]+ri[i>>16&255]+ri[i>>24&255]).toLowerCase()}function Lt(n,e,t){return Math.max(e,Math.min(t,n))}function R0(n,e){return(n%e+e)%e}function gf(n,e,t){return(1-t)*n+t*e}function Uh(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Fh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Xp(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Fh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function qp(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Fh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Iu=class Iu{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Lt(this.x,e.x,t.x),this.y=Lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Lt(this.x,e,t),this.y=Lt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Lt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Iu.prototype.isVector2=!0;var me=Iu,Ts=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],u=r[o+0],d=r[o+1],_=r[o+2],y=r[o+3];if(f!==y||l!==u||c!==d||h!==_){let p=l*u+c*d+h*_+f*y;p<0&&(u=-u,d=-d,_=-_,y=-y,p=-p);let m=1-a;if(p<.9995){let x=Math.acos(p),A=Math.sin(x);m=Math.sin(m*x)/A,a=Math.sin(a*x)/A,l=l*m+u*a,c=c*m+d*a,h=h*m+_*a,f=f*m+y*a}else{l=l*m+u*a,c=c*m+d*a,h=h*m+_*a,f=f*m+y*a;let x=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=x,c*=x,h*=x,f*=x}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=r[o],u=r[o+1],d=r[o+2],_=r[o+3];return e[t]=a*_+h*f+l*d-c*u,e[t+1]=l*_+h*u+c*f-a*d,e[t+2]=c*_+h*d+a*u-l*f,e[t+3]=h*_-a*f-l*u-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),f=a(r/2),u=l(i/2),d=l(s/2),_=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*d*_,this._y=c*d*f-u*h*_,this._z=c*h*_+u*d*f,this._w=c*h*f-u*d*_;break;case"YXZ":this._x=u*h*f+c*d*_,this._y=c*d*f-u*h*_,this._z=c*h*_-u*d*f,this._w=c*h*f+u*d*_;break;case"ZXY":this._x=u*h*f-c*d*_,this._y=c*d*f+u*h*_,this._z=c*h*_+u*d*f,this._w=c*h*f-u*d*_;break;case"ZYX":this._x=u*h*f-c*d*_,this._y=c*d*f+u*h*_,this._z=c*h*_-u*d*f,this._w=c*h*f+u*d*_;break;case"YZX":this._x=u*h*f+c*d*_,this._y=c*d*f+u*h*_,this._z=c*h*_-u*d*f,this._w=c*h*f-u*d*_;break;case"XZY":this._x=u*h*f-c*d*_,this._y=c*d*f-u*h*_,this._z=c*h*_+u*d*f,this._w=c*h*f+u*d*_;break;default:xt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],f=t[10],u=i+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>f){let d=2*Math.sqrt(1+i-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-i-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Lt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Lu=class Lu{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(bd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(bd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),h=2*(a*t-r*s),f=2*(r*i-o*t);return this.x=t+l*c+o*f-a*h,this.y=i+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Lt(this.x,e.x,t.x),this.y=Lt(this.y,e.y,t.y),this.z=Lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Lt(this.x,e,t),this.y=Lt(this.y,e,t),this.z=Lt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return _f.copy(this).projectOnVector(e),this.sub(_f)}reflect(e){return this.sub(_f.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Lt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Lu.prototype.isVector3=!0;var V=Lu,_f=new V,bd=new Ts,Du=class Du{constructor(e,t,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],f=i[7],u=i[2],d=i[5],_=i[8],y=s[0],p=s[3],m=s[6],x=s[1],A=s[4],S=s[7],w=s[2],v=s[5],g=s[8];return r[0]=o*y+a*x+l*w,r[3]=o*p+a*A+l*v,r[6]=o*m+a*S+l*g,r[1]=c*y+h*x+f*w,r[4]=c*p+h*A+f*v,r[7]=c*m+h*S+f*g,r[2]=u*y+d*x+_*w,r[5]=u*p+d*A+_*v,r[8]=u*m+d*S+_*g,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=h*o-a*c,u=a*l-h*r,d=c*r-o*l,_=t*f+i*u+s*d;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/_;return e[0]=f*y,e[1]=(s*c-h*i)*y,e[2]=(a*i-s*o)*y,e[3]=u*y,e[4]=(h*t-s*l)*y,e[5]=(s*r-a*t)*y,e[6]=d*y,e[7]=(i*l-c*t)*y,e[8]=(o*t-i*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Vi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(xf.makeScale(e,t)),this}rotate(e){return Vi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(xf.makeRotation(-e)),this}translate(e,t){return Vi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(xf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Du.prototype.isMatrix3=!0;var bt=Du,xf=new bt,Ed=new bt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wd=new bt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function C0(){let n={enabled:!0,workingColorSpace:va,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===$t&&(s.r=Xs(s.r),s.g=Xs(s.g),s.b=Xs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===$t&&(s.r=So(s.r),s.g=So(s.g),s.b=So(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ks?Ma:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[va]:{primaries:e,whitePoint:i,transfer:Ma,toXYZ:Ed,fromXYZ:wd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Kn},outputColorSpaceConfig:{drawingBufferColorSpace:Kn}},[Kn]:{primaries:e,whitePoint:i,transfer:$t,toXYZ:Ed,fromXYZ:wd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Kn}}}),n}var Ht=C0();function Xs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function So(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var io,wc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{io===void 0&&(io=Sa("canvas")),io.width=e.width,io.height=e.height;let s=io.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=io}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Sa("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Xs(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Xs(t[i]/255)*255):t[i]=Xs(t[i]);return{data:t,width:e.width,height:e.height}}else return xt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},P0=0,To=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:P0++}),this.uuid=Sr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(yf(s[o].image)):r.push(yf(s[o]))}else r=yf(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function yf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?wc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(xt("Texture: Unable to serialize Texture."),{})}var I0=0,vf=new V,gi=class n extends ws{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Ss,s=Ss,r=mi,o=Gr,a=ls,l=Si,c=n.DEFAULT_ANISOTROPY,h=Ks){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:I0++}),this.uuid=Sr(),this.name="",this.source=new To(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new me(0,0),this.repeat=new me(1,1),this.center=new me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new bt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(vf).x}get height(){return this.source.getSize(vf).y}get depth(){return this.source.getSize(vf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){xt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){xt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==du)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case qs:e.x=e.x-Math.floor(e.x);break;case Ss:e.x=e.x<0?0:1;break;case Sc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case qs:e.y=e.y-Math.floor(e.y);break;case Ss:e.y=e.y<0?0:1;break;case Sc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};gi.DEFAULT_IMAGE=null;gi.DEFAULT_MAPPING=du;gi.DEFAULT_ANISOTROPY=1;var Nu=class Nu{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Lt(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],_=l[9],y=l[2],p=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-y)<.01&&Math.abs(_-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+y)<.1&&Math.abs(_+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(c+1)/2,S=(d+1)/2,w=(m+1)/2,v=(h+u)/4,g=(f+y)/4,M=(_+p)/4;return A>S&&A>w?A<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(A),s=v/i,r=g/i):S>w?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=v/s,r=M/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=g/r,s=M/r),this.set(i,s,r,t),this}let x=Math.sqrt((p-_)*(p-_)+(f-y)*(f-y)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(p-_)/x,this.y=(f-y)/x,this.z=(u-h)/x,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Lt(this.x,e.x,t.x),this.y=Lt(this.y,e.y,t.y),this.z=Lt(this.z,e.z,t.z),this.w=Lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Lt(this.x,e,t),this.y=Lt(this.y,e,t),this.z=Lt(this.z,e,t),this.w=Lt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Nu.prototype.isVector4=!0;var ln=Nu,Tc=class extends ws{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new ln(0,0,e,t),this.scissorTest=!1,this.viewport=new ln(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new gi({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:mi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new To(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pi=class extends Tc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ea=class extends gi{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=yn,this.minFilter=yn,this.wrapR=Ss,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ac=class extends gi{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=yn,this.minFilter=yn,this.wrapR=Ss,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Jc=class Jc{constructor(e,t,i,s,r,o,a,l,c,h,f,u,d,_,y,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,h,f,u,d,_,y,p)}set(e,t,i,s,r,o,a,l,c,h,f,u,d,_,y,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=f,m[14]=u,m[3]=d,m[7]=_,m[11]=y,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Jc().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/so.setFromMatrixColumn(e,0).length(),r=1/so.setFromMatrixColumn(e,1).length(),o=1/so.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=o*h,d=o*f,_=a*h,y=a*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=d+_*c,t[5]=u-y*c,t[9]=-a*l,t[2]=y-u*c,t[6]=_+d*c,t[10]=o*l}else if(e.order==="YXZ"){let u=l*h,d=l*f,_=c*h,y=c*f;t[0]=u+y*a,t[4]=_*a-d,t[8]=o*c,t[1]=o*f,t[5]=o*h,t[9]=-a,t[2]=d*a-_,t[6]=y+u*a,t[10]=o*l}else if(e.order==="ZXY"){let u=l*h,d=l*f,_=c*h,y=c*f;t[0]=u-y*a,t[4]=-o*f,t[8]=_+d*a,t[1]=d+_*a,t[5]=o*h,t[9]=y-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let u=o*h,d=o*f,_=a*h,y=a*f;t[0]=l*h,t[4]=_*c-d,t[8]=u*c+y,t[1]=l*f,t[5]=y*c+u,t[9]=d*c-_,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let u=o*l,d=o*c,_=a*l,y=a*c;t[0]=l*h,t[4]=y-u*f,t[8]=_*f+d,t[1]=f,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*f+_,t[10]=u-y*f}else if(e.order==="XZY"){let u=o*l,d=o*c,_=a*l,y=a*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=u*f+y,t[5]=o*h,t[9]=d*f-_,t[2]=_*f-d,t[6]=a*h,t[10]=y*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(L0,e,D0)}lookAt(e,t,i){let s=this.elements;return Ri.subVectors(e,t),Ri.lengthSq()===0&&(Ri.z=1),Ri.normalize(),rr.crossVectors(i,Ri),rr.lengthSq()===0&&(Math.abs(i.z)===1?Ri.x+=1e-4:Ri.z+=1e-4,Ri.normalize(),rr.crossVectors(i,Ri)),rr.normalize(),Nl.crossVectors(Ri,rr),s[0]=rr.x,s[4]=Nl.x,s[8]=Ri.x,s[1]=rr.y,s[5]=Nl.y,s[9]=Ri.y,s[2]=rr.z,s[6]=Nl.z,s[10]=Ri.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],f=i[5],u=i[9],d=i[13],_=i[2],y=i[6],p=i[10],m=i[14],x=i[3],A=i[7],S=i[11],w=i[15],v=s[0],g=s[4],M=s[8],O=s[12],P=s[1],X=s[5],q=s[9],k=s[13],T=s[2],R=s[6],U=s[10],I=s[14],L=s[3],D=s[7],N=s[11],G=s[15];return r[0]=o*v+a*P+l*T+c*L,r[4]=o*g+a*X+l*R+c*D,r[8]=o*M+a*q+l*U+c*N,r[12]=o*O+a*k+l*I+c*G,r[1]=h*v+f*P+u*T+d*L,r[5]=h*g+f*X+u*R+d*D,r[9]=h*M+f*q+u*U+d*N,r[13]=h*O+f*k+u*I+d*G,r[2]=_*v+y*P+p*T+m*L,r[6]=_*g+y*X+p*R+m*D,r[10]=_*M+y*q+p*U+m*N,r[14]=_*O+y*k+p*I+m*G,r[3]=x*v+A*P+S*T+w*L,r[7]=x*g+A*X+S*R+w*D,r[11]=x*M+A*q+S*U+w*N,r[15]=x*O+A*k+S*I+w*G,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],f=e[6],u=e[10],d=e[14],_=e[3],y=e[7],p=e[11],m=e[15],x=l*d-c*u,A=a*d-c*f,S=a*u-l*f,w=o*d-c*h,v=o*u-l*h,g=o*f-a*h;return t*(y*x-p*A+m*S)-i*(_*x-p*w+m*v)+s*(_*A-y*w+m*g)-r*(_*S-y*v+p*g)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=e[9],u=e[10],d=e[11],_=e[12],y=e[13],p=e[14],m=e[15],x=t*a-i*o,A=t*l-s*o,S=t*c-r*o,w=i*l-s*a,v=i*c-r*a,g=s*c-r*l,M=h*y-f*_,O=h*p-u*_,P=h*m-d*_,X=f*p-u*y,q=f*m-d*y,k=u*m-d*p,T=x*k-A*q+S*X+w*P-v*O+g*M;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/T;return e[0]=(a*k-l*q+c*X)*R,e[1]=(s*q-i*k-r*X)*R,e[2]=(y*g-p*v+m*w)*R,e[3]=(u*v-f*g-d*w)*R,e[4]=(l*P-o*k-c*O)*R,e[5]=(t*k-s*P+r*O)*R,e[6]=(p*S-_*g-m*A)*R,e[7]=(h*g-u*S+d*A)*R,e[8]=(o*q-a*P+c*M)*R,e[9]=(i*P-t*q-r*M)*R,e[10]=(_*v-y*S+m*x)*R,e[11]=(f*S-h*v-d*x)*R,e[12]=(a*O-o*X-l*M)*R,e[13]=(t*X-i*O+s*M)*R,e[14]=(y*A-_*w-p*x)*R,e[15]=(h*w-f*A+u*x)*R,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,f=a+a,u=r*c,d=r*h,_=r*f,y=o*h,p=o*f,m=a*f,x=l*c,A=l*h,S=l*f,w=i.x,v=i.y,g=i.z;return s[0]=(1-(y+m))*w,s[1]=(d+S)*w,s[2]=(_-A)*w,s[3]=0,s[4]=(d-S)*v,s[5]=(1-(u+m))*v,s[6]=(p+x)*v,s[7]=0,s[8]=(_+A)*g,s[9]=(p-x)*g,s[10]=(1-(u+y))*g,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=so.set(s[0],s[1],s[2]).length(),a=so.set(s[4],s[5],s[6]).length(),l=so.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ji.copy(this);let c=1/o,h=1/a,f=1/l;return ji.elements[0]*=c,ji.elements[1]*=c,ji.elements[2]*=c,ji.elements[4]*=h,ji.elements[5]*=h,ji.elements[6]*=h,ji.elements[8]*=f,ji.elements[9]*=f,ji.elements[10]*=f,t.setFromRotationMatrix(ji),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,s,r,o,a=Gi,l=!1){let c=this.elements,h=2*r/(t-e),f=2*r/(i-s),u=(t+e)/(t-e),d=(i+s)/(i-s),_,y;if(l)_=r/(o-r),y=o*r/(o-r);else if(a===Gi)_=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===Eo)_=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Gi,l=!1){let c=this.elements,h=2/(t-e),f=2/(i-s),u=-(t+e)/(t-e),d=-(i+s)/(i-s),_,y;if(l)_=1/(o-r),y=o/(o-r);else if(a===Gi)_=-2/(o-r),y=-(o+r)/(o-r);else if(a===Eo)_=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=_,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Jc.prototype.isMatrix4=!0;var Bt=Jc,so=new V,ji=new Bt,L0=new V(0,0,0),D0=new V(1,1,1),rr=new V,Nl=new V,Ri=new V,Td=new Bt,Ad=new Ts,As=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Lt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Lt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Lt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Lt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:xt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Td.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Td,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ad.setFromEuler(this),this.setFromQuaternion(Ad,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};As.DEFAULT_ORDER="XYZ";var Ao=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},N0=0,Rd=new V,ro=new Ts,Hs=new Bt,Ul=new V,aa=new V,U0=new V,F0=new Ts,Cd=new V(1,0,0),Pd=new V(0,1,0),Id=new V(0,0,1),Ld={type:"added"},O0={type:"removed"},oo={type:"childadded",child:null},Mf={type:"childremoved",child:null},Sf=!0,bf=!0,Kt=class n extends ws{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:N0++}),this.uuid=Sr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new V,t=new As,i=new Ts,s=new V(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Bt},normalMatrix:{value:new bt}}),this.matrix=new Bt,this.matrixWorld=new Bt,this.matrixAutoUpdate=Sf,this.matrixWorldAutoUpdate=bf,this.matrixWorldNeedsUpdate=!1,this.layers=new Ao,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ro.setFromAxisAngle(e,t),this.quaternion.multiply(ro),this}rotateOnWorldAxis(e,t){return ro.setFromAxisAngle(e,t),this.quaternion.premultiply(ro),this}rotateX(e){return this.rotateOnAxis(Cd,e)}rotateY(e){return this.rotateOnAxis(Pd,e)}rotateZ(e){return this.rotateOnAxis(Id,e)}translateOnAxis(e,t){return Rd.copy(e).applyQuaternion(this.quaternion),this.position.add(Rd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Cd,e)}translateY(e){return this.translateOnAxis(Pd,e)}translateZ(e){return this.translateOnAxis(Id,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Hs.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ul.copy(e):Ul.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),aa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hs.lookAt(aa,Ul,this.up):Hs.lookAt(Ul,aa,this.up),this.quaternion.setFromRotationMatrix(Hs),s&&(Hs.extractRotation(s.matrixWorld),ro.setFromRotationMatrix(Hs),this.quaternion.premultiply(ro.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ft("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ld),oo.child=e,this.dispatchEvent(oo),oo.child=null):ft("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(O0),Mf.child=e,this.dispatchEvent(Mf),Mf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Hs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Hs.multiply(e.parent.matrixWorld)),e.applyMatrix4(Hs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ld),oo.child=e,this.dispatchEvent(oo),oo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(aa,e,U0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(aa,F0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),f=o(e.shapes),u=o(e.skeletons),d=o(e.animations),_=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),_.length>0&&(i.nodes=_)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Vi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Sf}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Vi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Sf=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Vi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),bf}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Vi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),bf=e}};Kt.DEFAULT_UP=new V(0,1,0);var Se=class extends Kt{constructor(){super(),this.isGroup=!0,this.type="Group"}},B0={type:"move"},Ro=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Se,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Se,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Se,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let y of e.hand.values()){let p=t.getJointPose(y,i),m=this._getHandJoint(c,y);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,_=.005;c.inputState.pinching&&u>d+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=d-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(B0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Se;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Yp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qi={h:0,s:0,l:0},Cr={h:0,s:0,l:0};function Ef(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var _t=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Kn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ht.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Ht.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ht.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Ht.workingColorSpace){if(e=R0(e,1),t=Lt(t,0,1),i=Lt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Ef(o,r,e+1/3),this.g=Ef(o,r,e),this.b=Ef(o,r,e-1/3)}return Ht.colorSpaceToWorking(this,s),this}setStyle(e,t=Kn){function i(r){r!==void 0&&parseFloat(r)<1&&xt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:xt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);xt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Kn){let i=Yp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):xt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Xs(e.r),this.g=Xs(e.g),this.b=Xs(e.b),this}copyLinearToSRGB(e){return this.r=So(e.r),this.g=So(e.g),this.b=So(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Kn){return Ht.workingToColorSpace(oi.copy(this),e),Math.round(Lt(oi.r*255,0,255))*65536+Math.round(Lt(oi.g*255,0,255))*256+Math.round(Lt(oi.b*255,0,255))}getHexString(e=Kn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ht.workingColorSpace){Ht.workingToColorSpace(oi.copy(this),t);let i=oi.r,s=oi.g,r=oi.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ht.workingColorSpace){return Ht.workingToColorSpace(oi.copy(this),t),e.r=oi.r,e.g=oi.g,e.b=oi.b,e}getStyle(e=Kn){Ht.workingToColorSpace(oi.copy(this),e);let t=oi.r,i=oi.g,s=oi.b;return e!==Kn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Qi),this.setHSL(Qi.h+e,Qi.s+t,Qi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Qi),e.getHSL(Cr),Qi.s===0&&(Qi.h=Cr.h),Cr.s===0&&(Cr.h=Qi.h);let i=gf(Qi.h,Cr.h,t),s=gf(Qi.s,Cr.s,t),r=gf(Qi.l,Cr.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},oi=new _t;_t.NAMES=Yp;var Rs=class extends Kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new As,this.environmentIntensity=1,this.environmentRotation=new As,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},es=new V,Gs=new V,wf=new V,Vs=new V,ao=new V,lo=new V,Dd=new V,Tf=new V,Af=new V,Rf=new V,Cf=new ln,Pf=new ln,If=new ln,Co=class n{constructor(e=new V,t=new V,i=new V){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),es.subVectors(e,t),s.cross(es);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){es.subVectors(s,t),Gs.subVectors(i,t),wf.subVectors(e,t);let o=es.dot(es),a=es.dot(Gs),l=es.dot(wf),c=Gs.dot(Gs),h=Gs.dot(wf),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-a*h)*u,_=(o*h-a*l)*u;return r.set(1-d-_,_,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Vs)===null?!1:Vs.x>=0&&Vs.y>=0&&Vs.x+Vs.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,Vs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Vs.x),l.addScaledVector(o,Vs.y),l.addScaledVector(a,Vs.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return Cf.setScalar(0),Pf.setScalar(0),If.setScalar(0),Cf.fromBufferAttribute(e,t),Pf.fromBufferAttribute(e,i),If.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Cf,r.x),o.addScaledVector(Pf,r.y),o.addScaledVector(If,r.z),o}static isFrontFacing(e,t,i,s){return es.subVectors(i,t),Gs.subVectors(e,t),es.cross(Gs).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return es.subVectors(this.c,this.b),Gs.subVectors(this.a,this.b),es.cross(Gs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;ao.subVectors(s,i),lo.subVectors(r,i),Tf.subVectors(e,i);let l=ao.dot(Tf),c=lo.dot(Tf);if(l<=0&&c<=0)return t.copy(i);Af.subVectors(e,s);let h=ao.dot(Af),f=lo.dot(Af);if(h>=0&&f<=h)return t.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(i).addScaledVector(ao,o);Rf.subVectors(e,r);let d=ao.dot(Rf),_=lo.dot(Rf);if(_>=0&&d<=_)return t.copy(r);let y=d*c-l*_;if(y<=0&&c>=0&&_<=0)return a=c/(c-_),t.copy(i).addScaledVector(lo,a);let p=h*_-d*f;if(p<=0&&f-h>=0&&d-_>=0)return Dd.subVectors(r,s),a=(f-h)/(f-h+(d-_)),t.copy(s).addScaledVector(Dd,a);let m=1/(p+y+u);return o=y*m,a=u*m,t.copy(i).addScaledVector(ao,o).addScaledVector(lo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Cs=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ts.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ts.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ts.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ts):ts.fromBufferAttribute(r,o),ts.applyMatrix4(e.matrixWorld),this.expandByPoint(ts);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Fl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Fl.copy(i.boundingBox)),Fl.applyMatrix4(e.matrixWorld),this.union(Fl)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ts),ts.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(la),Ol.subVectors(this.max,la),co.subVectors(e.a,la),ho.subVectors(e.b,la),fo.subVectors(e.c,la),!Lf(z0,co,ho,fo,Ol)))return!1;or.subVectors(ho,co),ar.subVectors(fo,ho),Pr.subVectors(co,fo);let t=[0,-or.z,or.y,0,-ar.z,ar.y,0,-Pr.z,Pr.y,or.z,0,-or.x,ar.z,0,-ar.x,Pr.z,0,-Pr.x,-or.y,or.x,0,-ar.y,ar.x,0,-Pr.y,Pr.x,0];return Lf(t,co,ho,fo,Ol)?(Bl.crossVectors(or,ar),t=[Bl.x,Bl.y,Bl.z],Lf(t,co,ho,fo,Ol)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ts).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ts).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ks[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ks[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ks[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ks[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ks[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ks[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ks[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ks[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ks),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ks=[new V,new V,new V,new V,new V,new V,new V,new V],ts=new V,Fl=new Cs,co=new V,ho=new V,fo=new V,or=new V,ar=new V,Pr=new V,la=new V,Ol=new V,Bl=new V,Ir=new V,z0=[1,0,0,0,1,0,0,0,1];function Lf(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Ir.fromArray(n,r);let a=s.x*Math.abs(Ir.x)+s.y*Math.abs(Ir.y)+s.z*Math.abs(Ir.z),l=e.dot(Ir),c=t.dot(Ir),h=i.dot(Ir);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var In=new V,zl=new me,H0=0,Wn=class extends ws{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:H0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Eu,this.updateRanges=[],this.gpuType=Ni,this.version=0,this._normalizationScale=e!==void 0?Fh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)zl.fromBufferAttribute(this,t),zl.applyMatrix3(e),this.setXY(t,zl.x,zl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)In.fromBufferAttribute(this,t),In.applyMatrix3(e),this.setXYZ(t,In.x,In.y,In.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)In.fromBufferAttribute(this,t),In.applyMatrix4(e),this.setXYZ(t,In.x,In.y,In.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)In.fromBufferAttribute(this,t),In.applyNormalMatrix(e),this.setXYZ(t,In.x,In.y,In.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)In.fromBufferAttribute(this,t),In.transformDirection(e),this.setXYZ(t,In.x,In.y,In.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Xp(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):qp(e,this.array)}};var wa=class extends Wn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Ta=class extends Wn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Mt=class extends Wn{constructor(e,t,i){super(new Float32Array(e),t,i)}},G0=new Cs,ca=new V,Df=new V,is=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):G0.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ca.subVectors(e,this.center);let t=ca.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(ca,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Df.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ca.copy(e.center).add(Df)),this.expandByPoint(ca.copy(e.center).sub(Df))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},V0=0,Hi=new Bt,Nf=new Kt,uo=new V,Ci=new Cs,ha=new Cs,vs=new V,Hl=new V,Gl=new V,sn=class n extends ws{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:V0++}),this.uuid=Sr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(w0(e)?Ta:wa)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new bt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Hi.makeRotationFromQuaternion(e),this.applyMatrix4(Hi),this}rotateX(e){return Hi.makeRotationX(e),this.applyMatrix4(Hi),this}rotateY(e){return Hi.makeRotationY(e),this.applyMatrix4(Hi),this}rotateZ(e){return Hi.makeRotationZ(e),this.applyMatrix4(Hi),this}translate(e,t,i){return Hi.makeTranslation(e,t,i),this.applyMatrix4(Hi),this}scale(e,t,i){return Hi.makeScale(e,t,i),this.applyMatrix4(Hi),this}lookAt(e){return Nf.lookAt(e),Nf.updateMatrix(),this.applyMatrix4(Nf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(uo).negate(),this.translate(uo.x,uo.y,uo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Mt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&xt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Cs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ft("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Ci.setFromBufferAttribute(r),this.morphTargetsRelative?(Hl.addVectors(this.boundingBox.min,Ci.min),Gl.addVectors(this.boundingBox.max,Ci.max),this.boundingBox.expandByPoint(Hl),this.boundingBox.expandByPoint(Gl)):(this.boundingBox.expandByPoint(Ci.min),this.boundingBox.expandByPoint(Ci.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ft('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new is);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ft("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let i=this.boundingSphere.center;if(Ci.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];ha.setFromBufferAttribute(a),this.morphTargetsRelative?(Hl.addVectors(Ci.min,ha.min),Gl.addVectors(Ci.max,ha.max),Ci.expandByPoint(Hl),Ci.expandByPoint(Gl)):(Ci.expandByPoint(ha.min),Ci.expandByPoint(ha.max))}Ci.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)vs.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(vs));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)vs.fromBufferAttribute(a,c),l&&(uo.fromBufferAttribute(e,c),vs.add(uo)),s=Math.max(s,i.distanceToSquared(vs))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ft('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ft("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Wn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let O=0;O<i.count;O++)a[O]=new V,l[O]=new V;let h=new V,f=new V,u=new V,d=new me,_=new me,y=new me,p=new V,m=new V;function x(O,P,X){c[O]=c[P]=c[X]=1,h.fromBufferAttribute(i,O),f.fromBufferAttribute(i,P),u.fromBufferAttribute(i,X),d.fromBufferAttribute(r,O),_.fromBufferAttribute(r,P),y.fromBufferAttribute(r,X),f.sub(h),u.sub(h),_.sub(d),y.sub(d);let q=1/(_.x*y.y-y.x*_.y);isFinite(q)&&(p.copy(f).multiplyScalar(y.y).addScaledVector(u,-_.y).multiplyScalar(q),m.copy(u).multiplyScalar(_.x).addScaledVector(f,-y.x).multiplyScalar(q),a[O].add(p),a[P].add(p),a[X].add(p),l[O].add(m),l[P].add(m),l[X].add(m))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let O=0,P=A.length;O<P;++O){let X=A[O],q=X.start,k=X.count;for(let T=q,R=Math.min(e.count,q+k);T<R;T+=3)x(e.getX(T+0),e.getX(T+1),e.getX(T+2))}let S=new V,w=new V,v=new V,g=new V;function M(O){v.fromBufferAttribute(s,O),g.copy(v);let P=a[O];S.copy(P),S.sub(v.multiplyScalar(v.dot(P))).normalize(),S.lengthSq()===0&&(Math.abs(g.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(g,S).normalize()),w.crossVectors(g,P);let q=w.dot(l[O])<0?-1:1;o.setXYZW(O,S.x,S.y,S.z,q)}for(let O=0,P=i.count;O<P;++O)c[O]&&M(O);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Wn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let s=new V,r=new V,o=new V,a=new V,l=new V,c=new V,h=new V,f=new V;if(e)for(let u=0,d=e.count;u<d;u+=3){let _=e.getX(u+0),y=e.getX(u+1),p=e.getX(u+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,p),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(i,_),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,p),a.add(h),l.add(h),c.add(h),i.setXYZ(_,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,d=t.count;u<d;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)vs.fromBufferAttribute(e,t),vs.normalize(),e.setXYZ(t,vs.x,vs.y,vs.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),d=0,_=0;for(let y=0,p=l.length;y<p;y++){a.isInterleavedBufferAttribute?d=l[y]*a.data.stride+a.offset:d=l[y]*h;for(let m=0;m<h;m++)u[_++]=c[d++]}return new Wn(u,h,f)}if(this.index===null)return xt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=e(u,i);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Eu,this.updateRanges=[],this.version=0,this.uuid=Sr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Nd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Nd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Nd(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Sr()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var pi=new V,Aa=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?Fh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)pi.fromBufferAttribute(this,t),pi.applyMatrix4(e),this.setXYZ(t,pi.x,pi.y,pi.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)pi.fromBufferAttribute(this,t),pi.applyNormalMatrix(e),this.setXYZ(t,pi.x,pi.y,pi.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)pi.fromBufferAttribute(this,t),pi.transformDirection(e),this.setXYZ(t,pi.x,pi.y,pi.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){ba("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Wn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ba("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Xp(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):qp(e,this.data.array)}},Uf=new V,k0=new V,W0=new bt,ns=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Uf.subVectors(i,t).cross(k0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Uf),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||W0.getNormalMatrix(e),s=this.coplanarPoint(Uf).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},X0=0,ss=class extends ws{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:X0++}),this.uuid=Sr(),this.name="",this.type="Material",this.blending=yr,this.side=xr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ru,this.blendDst=ou,this.blendEquation=Hr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _t(0,0,0),this.blendAlpha=0,this.depthFunc=bo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Up,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=pc,this.stencilZFail=pc,this.stencilZPass=pc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){xt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){xt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new _t().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new ns().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new me().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new me().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Po=class extends ss{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new _t(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},po,fa=new V,mo=new V,go=new V,_o=new me,ua=new me,Zp=new Bt,Vl=new V,da=new V,kl=new V,Ud=new me,Ff=new me,Fd=new me,Ra=class extends Kt{constructor(e=new Po){if(super(),this.isSprite=!0,this.type="Sprite",po===void 0){po=new sn;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Rc(t,5);po.setIndex([0,1,2,0,2,3]),po.setAttribute("position",new Aa(i,3,0,!1)),po.setAttribute("uv",new Aa(i,2,3,!1))}this.geometry=po,this.material=e,this.center=new me(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&ft('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),mo.setFromMatrixScale(this.matrixWorld),Zp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),go.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&mo.multiplyScalar(-go.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;Wl(Vl.set(-.5,-.5,0),go,o,mo,s,r),Wl(da.set(.5,-.5,0),go,o,mo,s,r),Wl(kl.set(.5,.5,0),go,o,mo,s,r),Ud.set(0,0),Ff.set(1,0),Fd.set(1,1);let a=e.ray.intersectTriangle(Vl,da,kl,!1,fa);if(a===null&&(Wl(da.set(-.5,.5,0),go,o,mo,s,r),Ff.set(0,1),a=e.ray.intersectTriangle(Vl,kl,da,!1,fa),a===null))return;let l=e.ray.origin.distanceTo(fa);l<e.near||l>e.far||t.push({distance:l,point:fa.clone(),uv:Co.getInterpolation(fa,Vl,da,kl,Ud,Ff,Fd,new me),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function Wl(n,e,t,i,s,r){_o.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(ua.x=r*_o.x-s*_o.y,ua.y=s*_o.x+r*_o.y):ua.copy(_o),n.copy(e),n.x+=ua.x,n.y+=ua.y,n.applyMatrix4(Zp)}var Ws=new V,Of=new V,Xl=new V,ql=new V,Io=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ws)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ws.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ws.copy(this.origin).addScaledVector(this.direction,t),Ws.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Of.copy(e).add(t).multiplyScalar(.5),Xl.copy(t).sub(e).normalize(),ql.copy(this.origin).sub(Of);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Xl),a=ql.dot(this.direction),l=-ql.dot(Xl),c=ql.lengthSq(),h=Math.abs(1-o*o),f,u,d,_;if(h>0)if(f=o*l-a,u=o*a-l,_=r*h,f>=0)if(u>=-_)if(u<=_){let y=1/h;f*=y,u*=y,d=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u<=-_?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=_?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Of).addScaledVector(Xl,u),d}intersectSphere(e,t){if(e.radius<0)return null;Ws.subVectors(e.center,this.origin);let i=Ws.dot(this.direction),s=Ws.dot(Ws)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(a=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ws)!==null}intersectTriangle(e,t,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=e.x-o.x,u=e.y-o.y,d=e.z-o.z,_=t.x-o.x,y=t.y-o.y,p=t.z-o.z,m=i.x-o.x,x=i.y-o.y,A=i.z-o.z,S=Math.abs(l),w=Math.abs(c),v=Math.abs(h),g,M,O,P,X,q,k,T,R,U,I,L;if(S>=w&&S>=v?(O=l,q=f,R=_,L=m,l>=0?(g=c,M=h,P=u,X=d,k=y,T=p,U=x,I=A):(g=h,M=c,P=d,X=u,k=p,T=y,U=A,I=x)):w>=v?(O=c,q=u,R=y,L=x,c>=0?(g=h,M=l,P=d,X=f,k=p,T=_,U=A,I=m):(g=l,M=h,P=f,X=d,k=_,T=p,U=m,I=A)):(O=h,q=d,R=p,L=A,h>=0?(g=l,M=c,P=f,X=u,k=_,T=y,U=m,I=x):(g=c,M=l,P=u,X=f,k=y,T=_,U=x,I=m)),O===0)return null;let D=g/O,N=M/O,G=1/O,K=P-D*q,ie=X-N*q,B=k-D*R,j=T-N*R,oe=U-D*L,fe=I-N*L,ae=oe*j-fe*B,Pe=K*fe-ie*oe,Ge=B*ie-j*K;if(s){if(ae<0||Pe<0||Ge<0)return null}else if((ae<0||Pe<0||Ge<0)&&(ae>0||Pe>0||Ge>0))return null;let Te=ae+Pe+Ge;if(Te===0)return null;let qe=G*(ae*q+Pe*R+Ge*L);return(Te>0?qe<0:qe>0)?null:this.at(qe/Te,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pn=class extends ss{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new _t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new As,this.combine=$c,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Od=new Bt,Lr=new Io,Yl=new is,Bd=new V,Zl=new V,Jl=new V,$l=new V,zd=new V,Hd=new V,Gd=new V,Kl=new me,jl=new me,Ql=new me,Bf=new ln,ec=new ln,Vd=new V,tc=new V,rn=class extends Kt{constructor(e=new sn,t=new pn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){ec.setScalar(0);for(let c=0,h=o.length;c<h;c++){let f=l[c];f!==0&&(Bf.fromBufferAttribute(o[c],t),a?ec.addScaledVector(Bf,f):ec.addScaledVector(Bf.sub(i),f))}i.add(ec)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Yl.copy(i.boundingSphere),Yl.applyMatrix4(r),Lr.copy(e.ray).recast(e.near),!(Yl.containsPoint(Lr.origin)===!1&&(Lr.intersectSphere(Yl,Bd)===null||Lr.origin.distanceToSquared(Bd)>(e.far-e.near)**2))&&(Od.copy(r).invert(),Lr.copy(e.ray).applyMatrix4(Od),!(i.boundingBox!==null&&Lr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Lr)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,y=u.length;_<y;_++){let p=u[_],m=o[p.materialIndex],x=Math.max(p.start,d.start),A=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let S=x,w=A;S<w;S+=3){let v=a.getX(S),g=a.getX(S+1),M=a.getX(S+2);s=nc(this,m,e,i,c,h,f,v,g,M),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let _=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let p=_,m=y;p<m;p+=3){let x=a.getX(p),A=a.getX(p+1),S=a.getX(p+2);s=nc(this,o,e,i,c,h,f,x,A,S),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,y=u.length;_<y;_++){let p=u[_],m=o[p.materialIndex],x=Math.max(p.start,d.start),A=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let S=x,w=A;S<w;S+=3){let v=S,g=S+1,M=S+2;s=nc(this,m,e,i,c,h,f,v,g,M),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let _=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let p=_,m=y;p<m;p+=3){let x=p,A=p+1,S=p+2;s=nc(this,o,e,i,c,h,f,x,A,S),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function q0(n,e,t,i,s,r,o,a){let l;if(e.side===ti?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===xr,a),l===null)return null;tc.copy(a),tc.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(tc);return c<t.near||c>t.far?null:{distance:c,point:tc.clone(),object:n}}function nc(n,e,t,i,s,r,o,a,l,c){n.getVertexAttribute("position",a,Zl),n.getVertexAttribute("position",l,Jl),n.getVertexAttribute("position",c,$l);let h=q0(n,e,t,i,Zl,Jl,$l,Vd);if(h){let f=new V;Co.getBarycoord(Vd,Zl,Jl,$l,f),s&&(n.getVertexAttribute("uv",a,Kl),n.getVertexAttribute("uv",l,jl),n.getVertexAttribute("uv",c,Ql),h.uv=new me().addScaledVector(Kl,f.x).addScaledVector(jl,f.y).addScaledVector(Ql,f.z)),r&&(n.getVertexAttribute("uv1",a,Kl),n.getVertexAttribute("uv1",l,jl),n.getVertexAttribute("uv1",c,Ql),h.uv1=new me().addScaledVector(Kl,f.x).addScaledVector(jl,f.y).addScaledVector(Ql,f.z)),o&&(n.getVertexAttribute("normal",a,zd),n.getVertexAttribute("normal",l,Hd),n.getVertexAttribute("normal",c,Gd),h.normal=new V().addScaledVector(zd,f.x).addScaledVector(Hd,f.y).addScaledVector(Gd,f.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new V,materialIndex:0};Co.getNormal(Zl,Jl,$l,u.normal),h.face=u,h.barycoord=f}return h}var Ca=class extends gi{constructor(e=null,t=1,i=1,s,r,o,a,l,c=yn,h=yn,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Pa=class extends Wn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},xo=new Bt,kd=new Bt,ic=[],Wd=new Cs,Y0=new Bt,pa=new rn,ma=new is,jn=class extends rn{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Pa(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Y0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Cs),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,xo),Wd.copy(e.boundingBox).applyMatrix4(xo),this.boundingBox.union(Wd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new is),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,xo),ma.copy(e.boundingSphere).applyMatrix4(xo),this.boundingSphere.union(ma)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(pa.geometry=this.geometry,pa.material=this.material,pa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ma.copy(this.boundingSphere),ma.applyMatrix4(i),e.ray.intersectsSphere(ma)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,xo),kd.multiplyMatrices(i,xo),pa.matrixWorld=kd,pa.raycast(e,ic);for(let o=0,a=ic.length;o<a;o++){let l=ic[o];l.instanceId=r,l.object=this,t.push(l)}ic.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Pa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ca(new Float32Array(s*this.count),s,this.count,th,Ni));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Dr=new is,Z0=new me(.5,.5),sc=new V,cr=class{constructor(e=new ns,t=new ns,i=new ns,s=new ns,r=new ns,o=new ns){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Gi,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],_=r[8],y=r[9],p=r[10],m=r[11],x=r[12],A=r[13],S=r[14],w=r[15];if(s[0].setComponents(c-o,d-h,m-_,w-x).normalize(),s[1].setComponents(c+o,d+h,m+_,w+x).normalize(),s[2].setComponents(c+a,d+f,m+y,w+A).normalize(),s[3].setComponents(c-a,d-f,m-y,w-A).normalize(),i)s[4].setComponents(l,u,p,S).normalize(),s[5].setComponents(c-l,d-u,m-p,w-S).normalize();else if(s[4].setComponents(c-l,d-u,m-p,w-S).normalize(),t===Gi)s[5].setComponents(c+l,d+u,m+p,w+S).normalize();else if(t===Eo)s[5].setComponents(l,u,p,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Dr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Dr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Dr)}intersectsSprite(e){Dr.center.set(0,0,0);let t=Z0.distanceTo(e.center);return Dr.radius=.7071067811865476+t,Dr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Dr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(sc.x=s.normal.x>0?e.max.x:e.min.x,sc.y=s.normal.y>0?e.max.y:e.min.y,sc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(sc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Xd=new Bt,Cc=class n{constructor(){this.coordinateSystem=Gi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Xd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new cr),i[s].setFromProjectionMatrix(Xd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new cr),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var hr=class extends ss{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new _t(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},qd=new Bt,Yf=new Io,rc=new is,oc=new V,Nr=class extends Kt{constructor(e=new sn,t=new hr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),rc.copy(i.boundingSphere),rc.applyMatrix4(s),rc.radius+=r,e.ray.intersectsSphere(rc)===!1)return;qd.copy(s).invert(),Yf.copy(e.ray).applyMatrix4(qd);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=i.index,f=i.attributes.position;if(c!==null){let u=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let _=u,y=d;_<y;_++){let p=c.getX(_);oc.fromBufferAttribute(f,p),Yd(oc,p,l,s,e,t,this)}}else{let u=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let _=u,y=d;_<y;_++)oc.fromBufferAttribute(f,_),Yd(oc,_,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Yd(n,e,t,i,s,r,o){let a=Yf.distanceSqToPoint(n);if(a<t){let l=new V;Yf.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Ia=class extends gi{constructor(e=[],t=$s,i,s,r,o,a,l,c,h){super(e,t,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ur=class extends gi{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ys=class extends gi{constructor(e,t,i=os,s,r,o,a=yn,l=yn,c,h=Es,f=1){if(h!==Es&&h!==Ls)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new To(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},La=class extends Ys{constructor(e,t=os,i=$s,s,r,o=yn,a=yn,l,c=Es){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,i,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Da=class extends gi{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},wn=class n extends sn{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,d=0;_("z","y","x",-1,-1,i,t,e,o,r,0),_("z","y","x",1,-1,i,t,-e,o,r,1),_("x","z","y",1,1,e,i,t,s,o,2),_("x","z","y",1,-1,e,i,-t,s,o,3),_("x","y","z",1,-1,e,t,i,s,r,4),_("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Mt(c,3)),this.setAttribute("normal",new Mt(h,3)),this.setAttribute("uv",new Mt(f,2));function _(y,p,m,x,A,S,w,v,g,M,O){let P=S/g,X=w/M,q=S/2,k=w/2,T=v/2,R=g+1,U=M+1,I=0,L=0,D=new V;for(let N=0;N<U;N++){let G=N*X-k;for(let K=0;K<R;K++){let ie=K*P-q;D[y]=ie*x,D[p]=G*A,D[m]=T,c.push(D.x,D.y,D.z),D[y]=0,D[p]=0,D[m]=v>0?1:-1,h.push(D.x,D.y,D.z),f.push(K/g),f.push(1-N/M),I+=1}}for(let N=0;N<M;N++)for(let G=0;G<g;G++){let K=u+G+R*N,ie=u+G+R*(N+1),B=u+(G+1)+R*(N+1),j=u+(G+1)+R*N;l.push(K,ie,j),l.push(ie,B,j),L+=6}a.addGroup(d,L,O),d+=L,u+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Ps=class n extends sn{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=t/2,f=Math.PI/2*e,u=t,d=2*f+u,_=i*2+r,y=s+1,p=new V,m=new V;for(let x=0;x<=_;x++){let A=0,S=0,w=0,v=0;if(x<=i){let O=x/i,P=O*Math.PI/2;S=-h-e*Math.cos(P),w=e*Math.sin(P),v=-e*Math.cos(P),A=O*f}else if(x<=i+r){let O=(x-i)/r;S=-h+O*t,w=e,v=0,A=f+O*u}else{let O=(x-i-r)/i,P=O*Math.PI/2;S=h+e*Math.sin(P),w=e*Math.cos(P),v=e*Math.sin(P),A=f+u+O*f}let g=Math.max(0,Math.min(1,A/d)),M=0;x===0?M=-.5/s:x===_&&(M=.5/s);for(let O=0;O<=s;O++){let P=O/s,X=P*Math.PI*2,q=Math.sin(X),k=Math.cos(X);m.x=-w*k,m.y=S,m.z=w*q,a.push(m.x,m.y,m.z),p.set(-w*k,v,w*q),p.normalize(),l.push(p.x,p.y,p.z),c.push(P+M,g)}if(x>0){let O=(x-1)*y;for(let P=0;P<s;P++){let X=O+P,q=O+P+1,k=x*y+P,T=x*y+P+1;o.push(X,q,k),o.push(q,T,k)}}}this.setIndex(o),this.setAttribute("position",new Mt(a,3)),this.setAttribute("normal",new Mt(l,3)),this.setAttribute("uv",new Mt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Lo=class n extends sn{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new V,h=new me;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=t;f++,u+=3){let d=i+f/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/e+1)/2,h.y=(o[u+1]/e+1)/2,l.push(h.x,h.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Mt(o,3)),this.setAttribute("normal",new Mt(a,3)),this.setAttribute("uv",new Mt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Qn=class n extends sn{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],_=0,y=[],p=i/2,m=0;x(),o===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new Mt(f,3)),this.setAttribute("normal",new Mt(u,3)),this.setAttribute("uv",new Mt(d,2));function x(){let S=new V,w=new V,v=0,g=(t-e)/i;for(let M=0;M<=r;M++){let O=[],P=M/r,X=P*(t-e)+e;for(let q=0;q<=s;q++){let k=q/s,T=k*l+a,R=Math.sin(T),U=Math.cos(T);w.x=X*R,w.y=-P*i+p,w.z=X*U,f.push(w.x,w.y,w.z),S.set(R,g,U).normalize(),u.push(S.x,S.y,S.z),d.push(k,1-P),O.push(_++)}y.push(O)}for(let M=0;M<s;M++)for(let O=0;O<r;O++){let P=y[O][M],X=y[O+1][M],q=y[O+1][M+1],k=y[O][M+1];(e>0||O!==0)&&(h.push(P,X,k),v+=3),(t>0||O!==r-1)&&(h.push(X,q,k),v+=3)}c.addGroup(m,v,0),m+=v}function A(S){let w=_,v=new me,g=new V,M=0,O=S===!0?e:t,P=S===!0?1:-1;for(let q=1;q<=s;q++)f.push(0,p*P,0),u.push(0,P,0),d.push(.5,.5),_++;let X=_;for(let q=0;q<=s;q++){let T=q/s*l+a,R=Math.cos(T),U=Math.sin(T);g.x=O*U,g.y=p*P,g.z=O*R,f.push(g.x,g.y,g.z),u.push(0,P,0),v.x=R*.5+.5,v.y=U*.5*P+.5,d.push(v.x,v.y),_++}for(let q=0;q<s;q++){let k=w+q,T=X+q;S===!0?h.push(T,T+1,k):h.push(T+1,T,k),M+=3}c.addGroup(m,M,S===!0?1:2),m+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Tn=class n extends Qn{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Pc=class n extends sn{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new Mt(r,3)),this.setAttribute("normal",new Mt(r.slice(),3)),this.setAttribute("uv",new Mt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let A=new V,S=new V,w=new V;for(let v=0;v<t.length;v+=3)d(t[v+0],A),d(t[v+1],S),d(t[v+2],w),l(A,S,w,x)}function l(x,A,S,w){let v=w+1,g=[];for(let M=0;M<=v;M++){g[M]=[];let O=x.clone().lerp(S,M/v),P=A.clone().lerp(S,M/v),X=v-M;for(let q=0;q<=X;q++)q===0&&M===v?g[M][q]=O:g[M][q]=O.clone().lerp(P,q/X)}for(let M=0;M<v;M++)for(let O=0;O<2*(v-M)-1;O++){let P=Math.floor(O/2);O%2===0?(u(g[M][P+1]),u(g[M+1][P]),u(g[M][P])):(u(g[M][P+1]),u(g[M+1][P+1]),u(g[M+1][P]))}}function c(x){let A=new V;for(let S=0;S<r.length;S+=3)A.x=r[S+0],A.y=r[S+1],A.z=r[S+2],A.normalize().multiplyScalar(x),r[S+0]=A.x,r[S+1]=A.y,r[S+2]=A.z}function h(){let x=new V;for(let A=0;A<r.length;A+=3){x.x=r[A+0],x.y=r[A+1],x.z=r[A+2];let S=p(x)/2/Math.PI+.5,w=m(x)/Math.PI+.5;o.push(S,1-w)}_(),f()}function f(){for(let x=0;x<o.length;x+=6){let A=o[x+0],S=o[x+2],w=o[x+4],v=Math.max(A,S,w),g=Math.min(A,S,w);v>.9&&g<.1&&(A<.2&&(o[x+0]+=1),S<.2&&(o[x+2]+=1),w<.2&&(o[x+4]+=1))}}function u(x){r.push(x.x,x.y,x.z)}function d(x,A){let S=x*3;A.x=e[S+0],A.y=e[S+1],A.z=e[S+2]}function _(){let x=new V,A=new V,S=new V,w=new V,v=new me,g=new me,M=new me;for(let O=0,P=0;O<r.length;O+=9,P+=6){x.set(r[O+0],r[O+1],r[O+2]),A.set(r[O+3],r[O+4],r[O+5]),S.set(r[O+6],r[O+7],r[O+8]),v.set(o[P+0],o[P+1]),g.set(o[P+2],o[P+3]),M.set(o[P+4],o[P+5]),w.copy(x).add(A).add(S).divideScalar(3);let X=p(w);y(v,P+0,x,X),y(g,P+2,A,X),y(M,P+4,S,X)}}function y(x,A,S,w){w<0&&x.x===1&&(o[A]=x.x-1),S.x===0&&S.z===0&&(o[A]=w/2/Math.PI+.5)}function p(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var Ii=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){xt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],u=i[s+1]-h,d=(o-h)/u;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new me:new V);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new V,s=[],r=[],o=[],a=new V,l=new Bt;for(let d=0;d<=e;d++){let _=d/e;s[d]=this.getTangentAt(_,new V)}r[0]=new V,o[0]=new V;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),u<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let _=Math.acos(Lt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,_))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Lt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let _=1;_<=e;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],d*_)),o[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Do=class extends Ii{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new me){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ic=class extends Do{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Tu(){let n=0,e=0,t=0,i=0;function s(r,o,a,l){n=r,e=a,t=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+f)+(l-a)/f;u*=h,d*=h,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var Zd=new V,Jd=new V,zf=new Tu,Hf=new Tu,Gf=new Tu,ei=class extends Ii{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new V){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Jd.subVectors(s[0],s[1]).add(s[0]),c=Jd);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Zd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Zd),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,_=Math.pow(c.distanceToSquared(f),d),y=Math.pow(f.distanceToSquared(u),d),p=Math.pow(u.distanceToSquared(h),d);y<1e-4&&(y=1),_<1e-4&&(_=y),p<1e-4&&(p=y),zf.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,_,y,p),Hf.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,_,y,p),Gf.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,_,y,p)}else this.curveType==="catmullrom"&&(zf.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),Hf.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Gf.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return i.set(zf.calc(l),Hf.calc(l),Gf.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new V().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function $d(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,l=n*a;return(2*t-2*i+r+o)*l+(-3*t+3*i-2*r-o)*a+r*n+t}function J0(n,e){let t=1-n;return t*t*e}function $0(n,e){return 2*(1-n)*n*e}function K0(n,e){return n*n*e}function _a(n,e,t,i){return J0(n,e)+$0(n,t)+K0(n,i)}function j0(n,e){let t=1-n;return t*t*t*e}function Q0(n,e){let t=1-n;return 3*t*t*n*e}function eg(n,e){return 3*(1-n)*n*n*e}function tg(n,e){return n*n*n*e}function xa(n,e,t,i,s){return j0(n,e)+Q0(n,t)+eg(n,i)+tg(n,s)}var Na=class extends Ii{constructor(e=new me,t=new me,i=new me,s=new me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new me){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(xa(e,s.x,r.x,o.x,a.x),xa(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Lc=class extends Ii{constructor(e=new V,t=new V,i=new V,s=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new V){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(xa(e,s.x,r.x,o.x,a.x),xa(e,s.y,r.y,o.y,a.y),xa(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ua=class extends Ii{constructor(e=new me,t=new me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new me){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},No=class extends Ii{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new V){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fa=class extends Ii{constructor(e=new me,t=new me,i=new me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new me){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(_a(e,s.x,r.x,o.x),_a(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Oa=class extends Ii{constructor(e=new V,t=new V,i=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new V){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(_a(e,s.x,r.x,o.x),_a(e,s.y,r.y,o.y),_a(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fr=class extends Ii{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new me){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return i.set($d(a,l.x,c.x,h.x,f.x),$d(a,l.y,c.y,h.y,f.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new me().fromArray(s))}return this}},Dc=Object.freeze({__proto__:null,ArcCurve:Ic,CatmullRomCurve3:ei,CubicBezierCurve:Na,CubicBezierCurve3:Lc,EllipseCurve:Do,LineCurve:Ua,LineCurve3:No,QuadraticBezierCurve:Fa,QuadraticBezierCurve3:Oa,SplineCurve:fr}),Nc=class extends Ii{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Dc[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Dc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},rs=class extends Nc{constructor(e){super(),this.type="Path",this.currentPoint=new me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Ua(this.currentPoint.clone(),new me(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Fa(this.currentPoint.clone(),new me(e,t),new me(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new Na(this.currentPoint.clone(),new me(e,t),new me(i,s),new me(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new fr(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,r,o,a,l),this}absellipse(e,t,i,s,r,o,a,l){let c=new Do(e,t,i,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Mi=class extends rs{constructor(e){super(e),this.uuid=Sr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new rs().fromJSON(s))}return this}};function ng(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=Jp(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=ag(n,e,r,t)),n.length>80*t){a=n[0],l=n[1];let h=a,f=l;for(let u=t;u<s;u+=t){let d=n[u],_=n[u+1];d<a&&(a=d),_<l&&(l=_),d>h&&(h=d),_>f&&(f=_)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return Ba(r,o,t,a,l,c,0),o}function Jp(n,e,t,i,s){let r;if(s===xg(n,e,t,i)>0)for(let o=e;o<t;o+=i)r=Kd(o/i|0,n[o],n[o+1],r);else for(let o=t-i;o>=e;o-=i)r=Kd(o/i|0,n[o],n[o+1],r);return r&&Uo(r,r.next)&&(Ha(r),r=r.next),r}function Fr(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Uo(t,t.next)||xn(t.prev,t,t.next)===0)){if(Ha(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Ba(n,e,t,i,s,r,o){if(!n)return;!o&&r&&ug(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?sg(n,i,s,r):ig(n)){e.push(l.i,n.i,c.i),Ha(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=rg(Fr(n),e),Ba(n,e,t,i,s,r,2)):o===2&&og(n,e,t,i,s,r):Ba(Fr(n),e,t,i,s,r,1);break}}}function ig(n){let e=n.prev,t=n,i=n.next;if(xn(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,l=t.y,c=i.y,h=Math.min(s,r,o),f=Math.min(a,l,c),u=Math.max(s,r,o),d=Math.max(a,l,c),_=i.next;for(;_!==e;){if(_.x>=h&&_.x<=u&&_.y>=f&&_.y<=d&&ga(s,a,r,l,o,c,_.x,_.y)&&xn(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function sg(n,e,t,i){let s=n.prev,r=n,o=n.next;if(xn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,u=o.y,d=Math.min(a,l,c),_=Math.min(h,f,u),y=Math.max(a,l,c),p=Math.max(h,f,u),m=Zf(d,_,e,t,i),x=Zf(y,p,e,t,i),A=n.prevZ,S=n.nextZ;for(;A&&A.z>=m&&S&&S.z<=x;){if(A.x>=d&&A.x<=y&&A.y>=_&&A.y<=p&&A!==s&&A!==o&&ga(a,h,l,f,c,u,A.x,A.y)&&xn(A.prev,A,A.next)>=0||(A=A.prevZ,S.x>=d&&S.x<=y&&S.y>=_&&S.y<=p&&S!==s&&S!==o&&ga(a,h,l,f,c,u,S.x,S.y)&&xn(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;A&&A.z>=m;){if(A.x>=d&&A.x<=y&&A.y>=_&&A.y<=p&&A!==s&&A!==o&&ga(a,h,l,f,c,u,A.x,A.y)&&xn(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;S&&S.z<=x;){if(S.x>=d&&S.x<=y&&S.y>=_&&S.y<=p&&S!==s&&S!==o&&ga(a,h,l,f,c,u,S.x,S.y)&&xn(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function rg(n,e){let t=n;do{let i=t.prev,s=t.next.next;!Uo(i,s)&&Kp(i,t,t.next,s)&&za(i,s)&&za(s,i)&&(e.push(i.i,t.i,s.i),Ha(t),Ha(t.next),t=n=s),t=t.next}while(t!==n);return Fr(t)}function og(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&mg(o,a)){let l=jp(o,a);o=Fr(o,o.next),l=Fr(l,l.next),Ba(o,e,t,i,s,r,0),Ba(l,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function ag(n,e,t,i){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*i,l=r<o-1?e[r+1]*i:n.length,c=Jp(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(pg(c))}s.sort(lg);for(let r=0;r<s.length;r++)t=cg(s[r],t);return t}function lg(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function cg(n,e){let t=hg(n,e);if(!t)return e;let i=jp(t,n);return Fr(i,i.next),Fr(t,t.next)}function hg(n,e){let t=e,i=n.x,s=n.y,r=-1/0,o;if(Uo(n,t))return t;do{if(Uo(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=i&&f>r&&(r=f,o=t.x<t.next.x?t:t.next,f===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&$p(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){let f=Math.abs(s-t.y)/(i-t.x);za(t,n)&&(f<h||f===h&&(t.x>o.x||t.x===o.x&&fg(o,t)))&&(o=t,h=f)}t=t.next}while(t!==a);return o}function fg(n,e){return xn(n.prev,n,e.prev)<0&&xn(e.next,n,n.next)<0}function ug(n,e,t,i){let s=n;do s.z===0&&(s.z=Zf(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,dg(s)}function dg(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let o=i,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,t*=2}while(e>1);return n}function Zf(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function pg(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function $p(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function ga(n,e,t,i,s,r,o,a){return!(n===o&&e===a)&&$p(n,e,t,i,s,r,o,a)}function mg(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!gg(n,e)&&(za(n,e)&&za(e,n)&&_g(n,e)&&(xn(n.prev,n,e.prev)||xn(n,e.prev,e))||Uo(n,e)&&xn(n.prev,n,n.next)>0&&xn(e.prev,e,e.next)>0)}function xn(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Uo(n,e){return n.x===e.x&&n.y===e.y}function Kp(n,e,t,i){let s=lc(xn(n,e,t)),r=lc(xn(n,e,i)),o=lc(xn(t,i,n)),a=lc(xn(t,i,e));return!!(s!==r&&o!==a||s===0&&ac(n,t,e)||r===0&&ac(n,i,e)||o===0&&ac(t,n,i)||a===0&&ac(t,e,i))}function ac(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function lc(n){return n>0?1:n<0?-1:0}function gg(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Kp(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function za(n,e){return xn(n.prev,n,n.next)<0?xn(n,e,n.next)>=0&&xn(n,n.prev,e)>=0:xn(n,e,n.prev)<0||xn(n,n.next,e)<0}function _g(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function jp(n,e){let t=Jf(n.i,n.x,n.y),i=Jf(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Kd(n,e,t,i){let s=Jf(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Ha(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Jf(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function xg(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var $f=class{static triangulate(e,t,i=2){return ng(e,t,i)}},bs=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];jd(e),Qd(i,e);let o=e.length;t.forEach(jd);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Qd(i,t[l]);let a=$f.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function jd(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Qd(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var ur=class n extends sn{constructor(e=new Mi([new me(.5,.5),new me(-.5,.5),new me(-.5,-.5),new me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Mt(s,3)),this.setAttribute("uv",new Mt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,_=t.bevelSize!==void 0?t.bevelSize:d-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:yg,A,S=!1,w,v,g,M;if(m){A=m.getSpacedPoints(h),S=!0,u=!1;let ee=m.isCatmullRomCurve3?m.closed:!1;w=m.computeFrenetFrames(h,ee),v=new V,g=new V,M=new V}u||(p=0,d=0,_=0,y=0);let O=a.extractPoints(c),P=O.shape,X=O.holes;!bs.isClockWise(P)&&(P=P.reverse());for(let ee=0,ue=X.length;ee<ue;ee++){let ge=X[ee];bs.isClockWise(ge)&&(X[ee]=ge.reverse())}function k(ee){let ge=10000000000000001e-36,We=ee[0];for(let Ae=1;Ae<=ee.length;Ae++){let dt=Ae%ee.length,$e=ee[dt],Rt=$e.x-We.x,Nt=$e.y-We.y,zt=Rt*Rt+Nt*Nt,Z=Math.max(Math.abs($e.x),Math.abs($e.y),Math.abs(We.x),Math.abs(We.y)),vn=ge*Z*Z;if(zt<=vn){ee.splice(dt,1),Ae--;continue}We=$e}}k(P),X.forEach(k);let T=X.length,R=P;for(let ee=0;ee<T;ee++){let ue=X[ee];P=P.concat(ue)}function U(ee,ue,ge){return ue||ft("ExtrudeGeometry: vec does not exist"),ee.clone().addScaledVector(ue,ge)}let I=P.length;function L(ee,ue,ge){let We,Ae,dt,$e=ee.x-ue.x,Rt=ee.y-ue.y,Nt=ge.x-ee.x,zt=ge.y-ee.y,Z=$e*$e+Rt*Rt,vn=$e*zt-Rt*Nt;if(Math.abs(vn)>Number.EPSILON){let It=Math.sqrt(Z),jt=Math.sqrt(Nt*Nt+zt*zt),Ce=ue.x-Rt/It,Zt=ue.y+$e/It,at=ge.x-zt/jt,pt=ge.y+Nt/jt,F=((at-Ce)*zt-(pt-Zt)*Nt)/($e*zt-Rt*Nt);We=Ce+$e*F-ee.x,Ae=Zt+Rt*F-ee.y;let b=We*We+Ae*Ae;if(b<=2)return new me(We,Ae);dt=Math.sqrt(b/2)}else{let It=!1;$e>Number.EPSILON?Nt>Number.EPSILON&&(It=!0):$e<-Number.EPSILON?Nt<-Number.EPSILON&&(It=!0):Math.sign(Rt)===Math.sign(zt)&&(It=!0),It?(We=-Rt,Ae=$e,dt=Math.sqrt(Z)):(We=$e,Ae=Rt,dt=Math.sqrt(Z/2))}return new me(We/dt,Ae/dt)}let D=[];for(let ee=0,ue=R.length,ge=ue-1,We=ee+1;ee<ue;ee++,ge++,We++)ge===ue&&(ge=0),We===ue&&(We=0),D[ee]=L(R[ee],R[ge],R[We]);let N=[],G,K=D.concat();for(let ee=0,ue=T;ee<ue;ee++){let ge=X[ee];G=[];for(let We=0,Ae=ge.length,dt=Ae-1,$e=We+1;We<Ae;We++,dt++,$e++)dt===Ae&&(dt=0),$e===Ae&&($e=0),G[We]=L(ge[We],ge[dt],ge[$e]);N.push(G),K=K.concat(G)}let ie;if(p===0)ie=bs.triangulateShape(R,X);else{let ee=[],ue=[];for(let ge=0;ge<p;ge++){let We=ge/p,Ae=d*Math.cos(We*Math.PI/2),dt=_*Math.sin(We*Math.PI/2)+y;for(let $e=0,Rt=R.length;$e<Rt;$e++){let Nt=U(R[$e],D[$e],dt);Pe(Nt.x,Nt.y,-Ae),We===0&&ee.push(Nt)}for(let $e=0,Rt=T;$e<Rt;$e++){let Nt=X[$e];G=N[$e];let zt=[];for(let Z=0,vn=Nt.length;Z<vn;Z++){let It=U(Nt[Z],G[Z],dt);Pe(It.x,It.y,-Ae),We===0&&zt.push(It)}We===0&&ue.push(zt)}}ie=bs.triangulateShape(ee,ue)}let B=ie.length,j=_+y;for(let ee=0;ee<I;ee++){let ue=u?U(P[ee],K[ee],j):P[ee];S?(g.copy(w.normals[0]).multiplyScalar(ue.x),v.copy(w.binormals[0]).multiplyScalar(ue.y),M.copy(A[0]).add(g).add(v),Pe(M.x,M.y,M.z)):Pe(ue.x,ue.y,0)}for(let ee=1;ee<=h;ee++)for(let ue=0;ue<I;ue++){let ge=u?U(P[ue],K[ue],j):P[ue];S?(g.copy(w.normals[ee]).multiplyScalar(ge.x),v.copy(w.binormals[ee]).multiplyScalar(ge.y),M.copy(A[ee]).add(g).add(v),Pe(M.x,M.y,M.z)):Pe(ge.x,ge.y,f/h*ee)}for(let ee=p-1;ee>=0;ee--){let ue=ee/p,ge=d*Math.cos(ue*Math.PI/2),We=_*Math.sin(ue*Math.PI/2)+y;for(let Ae=0,dt=R.length;Ae<dt;Ae++){let $e=U(R[Ae],D[Ae],We);Pe($e.x,$e.y,f+ge)}for(let Ae=0,dt=X.length;Ae<dt;Ae++){let $e=X[Ae];G=N[Ae];for(let Rt=0,Nt=$e.length;Rt<Nt;Rt++){let zt=U($e[Rt],G[Rt],We);S?Pe(zt.x,zt.y+A[h-1].y,A[h-1].x+ge):Pe(zt.x,zt.y,f+ge)}}}oe(),fe();function oe(){let ee=s.length/3;if(u){let ue=0,ge=I*ue;for(let We=0;We<B;We++){let Ae=ie[We];Ge(Ae[2]+ge,Ae[1]+ge,Ae[0]+ge)}ue=h+p*2,ge=I*ue;for(let We=0;We<B;We++){let Ae=ie[We];Ge(Ae[0]+ge,Ae[1]+ge,Ae[2]+ge)}}else{for(let ue=0;ue<B;ue++){let ge=ie[ue];Ge(ge[2],ge[1],ge[0])}for(let ue=0;ue<B;ue++){let ge=ie[ue];Ge(ge[0]+I*h,ge[1]+I*h,ge[2]+I*h)}}i.addGroup(ee,s.length/3-ee,0)}function fe(){let ee=s.length/3,ue=0;ae(R,ue),ue+=R.length;for(let ge=0,We=X.length;ge<We;ge++){let Ae=X[ge];ae(Ae,ue),ue+=Ae.length}i.addGroup(ee,s.length/3-ee,1)}function ae(ee,ue){let ge=ee.length;for(;--ge>=0;){let We=ge,Ae=ge-1;Ae<0&&(Ae=ee.length-1);for(let dt=0,$e=h+p*2;dt<$e;dt++){let Rt=I*dt,Nt=I*(dt+1),zt=ue+We+Rt,Z=ue+Ae+Rt,vn=ue+Ae+Nt,It=ue+We+Nt;Te(zt,Z,vn,It)}}}function Pe(ee,ue,ge){l.push(ee),l.push(ue),l.push(ge)}function Ge(ee,ue,ge){qe(ee),qe(ue),qe(ge);let We=s.length/3,Ae=x.generateTopUV(i,s,We-3,We-2,We-1);Ee(Ae[0]),Ee(Ae[1]),Ee(Ae[2])}function Te(ee,ue,ge,We){qe(ee),qe(ue),qe(We),qe(ue),qe(ge),qe(We);let Ae=s.length/3,dt=x.generateSideWallUV(i,s,Ae-6,Ae-3,Ae-2,Ae-1);Ee(dt[0]),Ee(dt[1]),Ee(dt[3]),Ee(dt[1]),Ee(dt[2]),Ee(dt[3])}function qe(ee){s.push(l[ee*3+0]),s.push(l[ee*3+1]),s.push(l[ee*3+2])}function Ee(ee){r.push(ee.x),r.push(ee.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return vg(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];i.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Dc[s.type]().fromJSON(s)),new n(i,e.options)}},yg={generateTopUV:function(n,e,t,i,s){let r=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new me(r,o),new me(a,l),new me(c,h)]},generateSideWallUV:function(n,e,t,i,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[i*3],h=e[i*3+1],f=e[i*3+2],u=e[s*3],d=e[s*3+1],_=e[s*3+2],y=e[r*3],p=e[r*3+1],m=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new me(o,1-l),new me(c,1-f),new me(u,1-_),new me(y,1-m)]:[new me(a,1-l),new me(h,1-f),new me(d,1-_),new me(p,1-m)]}};function vg(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ga=class n extends Pc{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Li=class n extends sn{constructor(e=[new me(0,-.5),new me(.5,0),new me(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Lt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,f=new V,u=new me,d=new V,_=new V,y=new V,p=0,m=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:p=e[x+1].x-e[x].x,m=e[x+1].y-e[x].y,d.x=m*1,d.y=-p,d.z=m*0,y.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:p=e[x+1].x-e[x].x,m=e[x+1].y-e[x].y,d.x=m*1,d.y=-p,d.z=m*0,_.copy(d),d.x+=y.x,d.y+=y.y,d.z+=y.z,d.normalize(),l.push(d.x,d.y,d.z),y.copy(_)}for(let x=0;x<=t;x++){let A=i+x*h*s,S=Math.sin(A),w=Math.cos(A);for(let v=0;v<=e.length-1;v++){f.x=e[v].x*S,f.y=e[v].y,f.z=e[v].x*w,o.push(f.x,f.y,f.z),u.x=x/t,u.y=v/(e.length-1),a.push(u.x,u.y);let g=l[3*v+0]*S,M=l[3*v+1],O=l[3*v+0]*w;c.push(g,M,O)}}for(let x=0;x<t;x++)for(let A=0;A<e.length-1;A++){let S=A+x*e.length,w=S,v=S+e.length,g=S+e.length+1,M=S+1;r.push(w,v,M),r.push(g,M,v)}this.setIndex(r),this.setAttribute("position",new Mt(o,3)),this.setAttribute("uv",new Mt(a,2)),this.setAttribute("normal",new Mt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var Fn=class n extends sn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,f=e/a,u=t/l,d=[],_=[],y=[],p=[];for(let m=0;m<h;m++){let x=m*u-o;for(let A=0;A<c;A++){let S=A*f-r;_.push(S,-x,0),y.push(0,0,1),p.push(A/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let x=0;x<a;x++){let A=x+c*m,S=x+c*(m+1),w=x+1+c*(m+1),v=x+1+c*m;d.push(A,S,v),d.push(S,w,v)}this.setIndex(d),this.setAttribute("position",new Mt(_,3)),this.setAttribute("normal",new Mt(y,3)),this.setAttribute("uv",new Mt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Va=class n extends sn{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],f=e,u=(t-e)/s,d=new V,_=new me;for(let y=0;y<=s;y++){for(let p=0;p<=i;p++){let m=r+p/i*o;d.x=f*Math.cos(m),d.y=f*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),_.x=(d.x/t+1)/2,_.y=(d.y/t+1)/2,h.push(_.x,_.y)}f+=u}for(let y=0;y<s;y++){let p=y*(i+1);for(let m=0;m<i;m++){let x=m+p,A=x,S=x+i+1,w=x+i+2,v=x+1;a.push(A,S,v),a.push(S,w,v)}}this.setIndex(a),this.setAttribute("position",new Mt(l,3)),this.setAttribute("normal",new Mt(c,3)),this.setAttribute("uv",new Mt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},dr=class n extends sn{constructor(e=new Mi([new me(0,.5),new me(-.5,-.5),new me(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new Mt(s,3)),this.setAttribute("normal",new Mt(r,3)),this.setAttribute("uv",new Mt(o,2));function c(h){let f=s.length/3,u=h.extractPoints(t),d=u.shape,_=u.holes;bs.isClockWise(d)===!1&&(d=d.reverse());for(let p=0,m=_.length;p<m;p++){let x=_[p];bs.isClockWise(x)===!0&&(_[p]=x.reverse())}let y=bs.triangulateShape(d,_);for(let p=0,m=_.length;p<m;p++){let x=_[p];d=d.concat(x)}for(let p=0,m=d.length;p<m;p++){let x=d[p];s.push(x.x,x.y,0),r.push(0,0,1),o.push(x.x,x.y)}for(let p=0,m=y.length;p<m;p++){let x=y[p],A=x[0]+f,S=x[1]+f,w=x[2]+f;i.push(A,S,w),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Mg(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];i.push(o)}return new n(i,e.curveSegments)}};function Mg(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}var An=class n extends sn{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new V,u=new V,d=[],_=[],y=[],p=[];for(let m=0;m<=i;m++){let x=[],A=m/i,S=o+A*a,w=e*Math.cos(S),v=Math.sqrt(e*e-w*w),g=0;m===0&&o===0?g=.5/t:m===i&&l===Math.PI&&(g=-.5/t);for(let M=0;M<=t;M++){let O=M/t,P=s+O*r;f.x=-v*Math.cos(P),f.y=w,f.z=v*Math.sin(P),_.push(f.x,f.y,f.z),u.copy(f).normalize(),y.push(u.x,u.y,u.z),p.push(O+g,1-A),x.push(c++)}h.push(x)}for(let m=0;m<i;m++)for(let x=0;x<t;x++){let A=h[m][x+1],S=h[m][x],w=h[m+1][x],v=h[m+1][x+1];(m!==0||o>0)&&d.push(A,S,v),(m!==i-1||l<Math.PI)&&d.push(S,w,v)}this.setIndex(d),this.setAttribute("position",new Mt(_,3)),this.setAttribute("normal",new Mt(y,3)),this.setAttribute("uv",new Mt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ai=class n extends sn{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],f=[],u=new V,d=new V,_=new V;for(let y=0;y<=i;y++){let p=o+y/i*a;for(let m=0;m<=s;m++){let x=m/s*r;d.x=(e+t*Math.cos(p))*Math.cos(x),d.y=(e+t*Math.cos(p))*Math.sin(x),d.z=t*Math.sin(p),c.push(d.x,d.y,d.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),_.subVectors(d,u).normalize(),h.push(_.x,_.y,_.z),f.push(m/s),f.push(y/i)}}for(let y=1;y<=i;y++)for(let p=1;p<=s;p++){let m=(s+1)*y+p-1,x=(s+1)*(y-1)+p-1,A=(s+1)*(y-1)+p,S=(s+1)*y+p;l.push(m,x,S),l.push(x,A,S)}this.setIndex(l),this.setAttribute("position",new Mt(c,3)),this.setAttribute("normal",new Mt(h,3)),this.setAttribute("uv",new Mt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var li=class n extends sn{constructor(e=new Oa(new V(-1,-1,0),new V(-1,1,0),new V(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new V,l=new V,c=new me,h=new V,f=[],u=[],d=[],_=[];y(),this.setIndex(_),this.setAttribute("position",new Mt(f,3)),this.setAttribute("normal",new Mt(u,3)),this.setAttribute("uv",new Mt(d,2));function y(){for(let A=0;A<t;A++)p(A);p(r===!1?t:0),x(),m()}function p(A){h=e.getPointAt(A/t,h);let S=o.normals[A],w=o.binormals[A];for(let v=0;v<=s;v++){let g=v/s*Math.PI*2,M=Math.sin(g),O=-Math.cos(g);l.x=O*S.x+M*w.x,l.y=O*S.y+M*w.y,l.z=O*S.z+M*w.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,f.push(a.x,a.y,a.z)}}function m(){for(let A=1;A<=t;A++)for(let S=1;S<=s;S++){let w=(s+1)*(A-1)+(S-1),v=(s+1)*A+(S-1),g=(s+1)*A+S,M=(s+1)*(A-1)+S;_.push(w,v,M),_.push(v,g,M)}}function x(){for(let A=0;A<=t;A++)for(let S=0;S<=s;S++)c.x=A/t,c.y=S/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Dc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function kr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(ep(s))s.isRenderTargetTexture?(xt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(ep(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function ci(n){let e={};for(let t=0;t<n.length;t++){let i=kr(n[t]);for(let s in i)e[s]=i[s]}return e}function ep(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Sg(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Au(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ht.workingColorSpace}var Qp={clone:kr,merge:ci},bg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Eg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ki=class extends ss{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bg,this.fragmentShader=Eg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=kr(e.uniforms),this.uniformsGroups=Sg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new _t().setHex(s.value);break;case"v2":this.uniforms[i].value=new me().fromArray(s.value);break;case"v3":this.uniforms[i].value=new V().fromArray(s.value);break;case"v4":this.uniforms[i].value=new ln().fromArray(s.value);break;case"m3":this.uniforms[i].value=new bt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Bt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Uc=class extends ki{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},_i=class extends ss{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new _t(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sl,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new As,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Wi=class extends _i{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new me(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new _t(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new _t(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new _t(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return Lt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Vi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Vi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var ka=class extends ss{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new _t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sl,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new As,this.combine=$c,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Fc=class extends ss{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Dp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Oc=class extends ss{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function yo(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function cc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var pr=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Bc=class extends pr{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wf,endingEnd:Wf}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Xf:r=e,a=2*t-i;break;case qf:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Xf:o=e,l=2*i-t;break;case qf:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,_=(i-t)/(s-t),y=_*_,p=y*_,m=-u*p+2*u*y-u*_,x=(1+u)*p+(-1.5-2*u)*y+(-.5+u)*_+1,A=(-1-d)*p+(1.5+d)*y+.5*_,S=d*p-d*y;for(let w=0;w!==a;++w)r[w]=m*o[h+w]+x*o[c+w]+A*o[l+w]+S*o[f+w];return r}},zc=class extends pr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(s-t),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},Hc=class extends pr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Gc=class extends pr{interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let _=(i-t)/(s-t),y=1-_;for(let p=0;p!==a;++p)r[p]=o[c+p]*y+o[l+p]*_;return r}let u=a*2,d=e-1;for(let _=0;_!==a;++_){let y=o[c+_],p=o[l+_],m=d*u+_*2,x=f[m],A=f[m+1],S=e*u+_*2,w=h[S],v=h[S+1],g=Tg(i,t,x,w,s);r[_]=em(g,y,A,v,p)}return r}};function em(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function wg(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function Tg(n,e,t,i,s){let r=(n-e)/(s-e);for(let o=0;o<8;o++){let a=em(r,e,t,i,s)-n;if(Math.abs(a)<1e-10)break;let l=wg(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Di=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=yo(t,this.TimeBufferType),this.values=yo(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:yo(e.times,Array),values:yo(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),cc(e.settings)&&(i.settings={inTangents:yo(e.settings.inTangents,Array),outTangents:yo(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Hc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new zc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Bc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Gc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ya:t=this.InterpolantFactoryMethodDiscrete;break;case bc:t=this.InterpolantFactoryMethodLinear;break;case dc:t=this.InterpolantFactoryMethodSmooth;break;case kf:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return xt("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ya;case this.InterpolantFactoryMethodLinear:return bc;case this.InterpolantFactoryMethodSmooth:return dc;case this.InterpolantFactoryMethodBezier:return kf}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;cc(this.settings)&&(tp(this.settings.inTangents,e),tp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;cc(this.settings)&&(np(this.settings.inTangents,e),np(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ft("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(ft("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){ft("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){ft("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&A0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){ft("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===dc,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let f=a*i,u=f-i,d=f+i;for(let _=0;_!==i;++_){let y=t[f+_];if(y!==t[u+_]||y!==t[d+_]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*i,u=o*i;for(let d=0;d!==i;++d)t[u+d]=t[f+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,cc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function tp(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function np(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Di.prototype.ValueTypeName="";Di.prototype.TimeBufferType=Float32Array;Di.prototype.ValueBufferType=Float32Array;Di.prototype.DefaultInterpolation=bc;var mr=class extends Di{constructor(e,t,i){super(e,t,i)}};mr.prototype.ValueTypeName="bool";mr.prototype.ValueBufferType=Array;mr.prototype.DefaultInterpolation=ya;mr.prototype.InterpolantFactoryMethodLinear=void 0;mr.prototype.InterpolantFactoryMethodSmooth=void 0;var Vc=class extends Di{constructor(e,t,i,s){super(e,t,i,s)}};Vc.prototype.ValueTypeName="color";var kc=class extends Di{constructor(e,t,i,s){super(e,t,i,s)}};kc.prototype.ValueTypeName="number";var Wc=class extends pr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Ts.slerpFlat(r,0,o,c-a,o,c,l);return r}},Wa=class extends Di{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Wc(this.times,this.values,this.getValueSize(),e)}};Wa.prototype.ValueTypeName="quaternion";Wa.prototype.InterpolantFactoryMethodSmooth=void 0;var gr=class extends Di{constructor(e,t,i){super(e,t,i)}};gr.prototype.ValueTypeName="string";gr.prototype.ValueBufferType=Array;gr.prototype.DefaultInterpolation=ya;gr.prototype.InterpolantFactoryMethodLinear=void 0;gr.prototype.InterpolantFactoryMethodSmooth=void 0;var Xc=class extends Di{constructor(e,t,i,s){super(e,t,i,s)}};Xc.prototype.ValueTypeName="vector";var qc=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],_=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},tm=new qc,Yc=class{constructor(e){this.manager=e!==void 0?e:tm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Yc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Fo=class extends Kt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new _t(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},_r=class extends Fo{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new _t(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Vf=new Bt,ip=new V,sp=new V,Xa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new me(512,512),this.mapType=Si,this.map=null,this.mapPass=null,this.matrix=new Bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new cr,this._frameExtents=new me(1,1),this._viewportCount=1,this._viewports=[new ln(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ip.setFromMatrixPosition(e.matrixWorld),t.position.copy(ip),sp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(sp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Vf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Vf,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Eo||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Vf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},hc=new V,fc=new Ts,Ms=new V,qa=class extends Kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Bt,this.projectionMatrix=new Bt,this.projectionMatrixInverse=new Bt,this.coordinateSystem=Gi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(hc,fc,Ms),Ms.x===1&&Ms.y===1&&Ms.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(hc,fc,Ms.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(hc,fc,Ms),Ms.x===1&&Ms.y===1&&Ms.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(hc,fc,Ms.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},lr=new V,rp=new me,op=new me,Un=class extends qa{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ec*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(mf*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ec*2*Math.atan(Math.tan(mf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){lr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(lr.x,lr.y).multiplyScalar(-e/lr.z),lr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(lr.x,lr.y).multiplyScalar(-e/lr.z)}getViewSize(e,t){return this.getViewBounds(e,rp,op),t.subVectors(op,rp)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(mf*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Kf=class extends Xa{constructor(){super(new Un(90,1,.5,500)),this.isPointLightShadow=!0}},Zs=class extends Fo{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Kf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ya=class extends qa{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},jf=class extends Xa{constructor(){super(new Ya(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Js=class extends Fo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.target=new Kt,this.shadow=new jf}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var vo=-90,Mo=1,Oo=class extends Kt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Un(vo,Mo,e,t);s.layers=this.layers,this.add(s);let r=new Un(vo,Mo,e,t);r.layers=this.layers,this.add(r);let o=new Un(vo,Mo,e,t);o.layers=this.layers,this.add(o);let a=new Un(vo,Mo,e,t);a.layers=this.layers,this.add(a);let l=new Un(vo,Mo,e,t);l.layers=this.layers,this.add(l);let c=new Un(vo,Mo,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Gi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Eo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=y,e.setRenderTarget(i,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,u,d),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}},Zc=class extends Un{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Ru="\\[\\]\\.:\\/",Ag=new RegExp("["+Ru+"]","g"),Cu="[^"+Ru+"]",Rg="[^"+Ru.replace("\\.","")+"]",Cg=/((?:WC+[\/:])*)/.source.replace("WC",Cu),Pg=/(WCOD+)?/.source.replace("WCOD",Rg),Ig=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Cu),Lg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Cu),Dg=new RegExp("^"+Cg+Pg+Ig+Lg+"$"),Ng=["material","materials","bones","map"],uc=["__proto__","constructor","prototype"],Qf=class{constructor(e,t,i){let s=i||un.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},un=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ag,"")}static parseTrackName(e){let t=Dg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Ng.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){xt("PropertyBinding: No target node found for track: "+this.path+".");return}if(uc.includes(i)||uc.includes(t.objectIndex)||uc.includes(s)||uc.includes(r)){ft("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ft("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ft("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ft("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){ft("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){ft("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;ft("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){ft("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};un.Composite=Qf;un.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};un.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};un.prototype.GetterByBindingType=[un.prototype._getValue_direct,un.prototype._getValue_array,un.prototype._getValue_arrayElement,un.prototype._getValue_toArray];un.prototype.SetterByBindingTypeAndVersioning=[[un.prototype._setValue_direct,un.prototype._setValue_direct_setNeedsUpdate,un.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[un.prototype._setValue_array,un.prototype._setValue_array_setNeedsUpdate,un.prototype._setValue_array_setMatrixWorldNeedsUpdate],[un.prototype._setValue_arrayElement,un.prototype._setValue_arrayElement_setNeedsUpdate,un.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[un.prototype._setValue_fromArray,un.prototype._setValue_fromArray_setNeedsUpdate,un.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var zv=new Float32Array(1);var ap=new Bt,Za=class{constructor(e,t,i=0,s=1/0){this.ray=new Io(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Ao,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ft("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return ap.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ap),this}intersectObject(e,t=!0,i=[]){return eu(e,this,i,t),i.sort(lp),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)eu(e[s],this,i,t);return i.sort(lp),i}};function lp(n,e){return n.distance-e.distance}function eu(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)eu(r[o],e,t,!0)}}var Uu=class Uu{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};Uu.prototype.isMatrix2=!0;var tu=Uu;function Pu(n,e,t,i){let s=Ug(i);switch(t){case yu:return n*e;case th:return n*e/s.components*s.byteLength;case nh:return n*e/s.components*s.byteLength;case Mr:return n*e*2/s.components*s.byteLength;case ih:return n*e*2/s.components*s.byteLength;case vu:return n*e*3/s.components*s.byteLength;case ls:return n*e*4/s.components*s.byteLength;case sh:return n*e*4/s.components*s.byteLength;case ja:case Qa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case el:case tl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case oh:case lh:return Math.max(n,16)*Math.max(e,8)/4;case rh:case ah:return Math.max(n,8)*Math.max(e,8)/2;case ch:case hh:case uh:case dh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case fh:case nl:case ph:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case mh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case gh:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case _h:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case xh:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case yh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case vh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Mh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Sh:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case bh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Eh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case wh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Th:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Ah:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Rh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Ch:case Ph:case Ih:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Lh:case Dh:return Math.ceil(n/4)*Math.ceil(e/4)*8;case il:case Nh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ug(n){switch(n){case Si:case mu:return{byteLength:1,components:1};case zo:case gu:case as:return{byteLength:2,components:1};case Qc:case eh:return{byteLength:2,components:4};case os:case jc:case Ni:return{byteLength:4,components:1};case _u:case xu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?xt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function bm(){let n=null,e=!1,t=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Og(n){let e=new WeakMap;function t(l,c){let h=l.array,f=l.usage,u=h.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,h,f),l.onUploadCallback();let _;if(h instanceof Float32Array)_=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)_=n.HALF_FLOAT;else if(h instanceof Uint16Array)_=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)_=n.SHORT;else if(h instanceof Uint32Array)_=n.UNSIGNED_INT;else if(h instanceof Int32Array)_=n.INT;else if(h instanceof Int8Array)_=n.BYTE;else if(h instanceof Uint8Array)_=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)_=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:_,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let f=c.array,u=c.updateRanges;if(n.bindBuffer(h,l),u.length===0)n.bufferSubData(h,0,f);else{u.sort(s);let d=0;for(let _=1;_<u.length;_++){let y=u[d],p=u[_];p.start<=y.start+y.count+1?y.count=Math.max(y.count,p.start+p.count-y.start):(++d,u[d]=p)}u.length=d+1;for(let _=0,y=u.length;_<y;_++){let p=u[_];n.bufferSubData(h,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var Bg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zg=`#ifdef USE_ALPHAHASH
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
#endif`,Hg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Gg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,kg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Wg=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Xg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qg=`#ifdef USE_BATCHING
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
#endif`,Yg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Jg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$g=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Kg=`#ifdef USE_IRIDESCENCE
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
#endif`,jg=`#ifdef USE_BUMPMAP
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
#endif`,Qg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,e_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,t_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,n_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,i_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,s_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,r_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,o_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,a_=`#define PI 3.141592653589793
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
} // validated`,l_=`vec3 transformedNormal = objectNormal;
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
#endif`,c_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,h_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,f_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,u_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,d_="gl_FragColor = linearToOutputTexel( gl_FragColor );",p_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,m_=`#ifdef USE_ENVMAP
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
#endif`,g_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,__=`#ifdef USE_ENVMAP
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
#endif`,x_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,y_=`#ifdef USE_ENVMAP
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
#endif`,v_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,M_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,S_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,b_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,E_=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,w_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,T_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,A_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,R_=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,C_=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,P_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,I_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,L_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,D_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,N_=`PhysicalMaterial material;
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
#endif`,U_=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,F_=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,O_=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,B_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,z_=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,H_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,G_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,V_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,k_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,W_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,X_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,q_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Y_=`#if defined( USE_POINTS_UV )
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
#endif`,Z_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,J_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,K_=`#if defined( USE_MORPHCOLORS )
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
#endif`,j_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Q_=`#ifdef USE_MORPHTARGETS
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
#endif`,e1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,t1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,n1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,i1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,s1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,r1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,o1=`#ifdef USE_NORMALMAP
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
#endif`,a1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,l1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,c1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,h1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,f1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,u1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,d1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,p1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,m1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,g1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,x1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,y1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,v1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,M1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,S1=`float getShadowMask() {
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
}`,b1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,E1=`#ifdef USE_SKINNING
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
#endif`,w1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,T1=`#ifdef USE_SKINNING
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
#endif`,A1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,R1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,C1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,P1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,I1=`#ifdef USE_TRANSMISSION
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
#endif`,L1=`#ifdef USE_TRANSMISSION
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
#endif`,D1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,U1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,F1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,O1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,B1=`uniform sampler2D t2D;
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
}`,z1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,H1=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,G1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,V1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,k1=`#include <common>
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
}`,W1=`#if DEPTH_PACKING == 3200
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
}`,X1=`#define DISTANCE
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
}`,q1=`#define DISTANCE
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
}`,Y1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Z1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,J1=`uniform float scale;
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
}`,$1=`uniform vec3 diffuse;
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
}`,K1=`#include <common>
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
}`,j1=`uniform vec3 diffuse;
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
}`,Q1=`#define LAMBERT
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
}`,ex=`#define LAMBERT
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
}`,tx=`#define MATCAP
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
}`,nx=`#define MATCAP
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
}`,ix=`#define NORMAL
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
}`,sx=`#define NORMAL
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
}`,rx=`#define PHONG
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
}`,ox=`#define PHONG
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
}`,ax=`#define STANDARD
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
}`,lx=`#define STANDARD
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
}`,cx=`#define TOON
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
}`,hx=`#define TOON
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
}`,fx=`uniform float size;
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
}`,ux=`uniform vec3 diffuse;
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
}`,dx=`#include <common>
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
}`,px=`uniform vec3 color;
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
}`,mx=`uniform float rotation;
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
}`,gx=`uniform vec3 diffuse;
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
}`,Dt={alphahash_fragment:Bg,alphahash_pars_fragment:zg,alphamap_fragment:Hg,alphamap_pars_fragment:Gg,alphatest_fragment:Vg,alphatest_pars_fragment:kg,aomap_fragment:Wg,aomap_pars_fragment:Xg,batching_pars_vertex:qg,batching_vertex:Yg,begin_vertex:Zg,beginnormal_vertex:Jg,bsdfs:$g,iridescence_fragment:Kg,bumpmap_pars_fragment:jg,clipping_planes_fragment:Qg,clipping_planes_pars_fragment:e_,clipping_planes_pars_vertex:t_,clipping_planes_vertex:n_,color_fragment:i_,color_pars_fragment:s_,color_pars_vertex:r_,color_vertex:o_,common:a_,defaultnormal_vertex:l_,displacementmap_pars_vertex:c_,displacementmap_vertex:h_,emissivemap_fragment:f_,emissivemap_pars_fragment:u_,colorspace_fragment:d_,colorspace_pars_fragment:p_,envmap_fragment:m_,envmap_common_pars_fragment:g_,envmap_pars_fragment:__,envmap_pars_vertex:x_,envmap_physical_pars_fragment:C_,envmap_vertex:y_,fog_vertex:v_,fog_pars_vertex:M_,fog_fragment:S_,fog_pars_fragment:b_,gradientmap_pars_fragment:E_,lightmap_pars_fragment:w_,lights_lambert_fragment:T_,lights_lambert_pars_fragment:A_,lights_pars_begin:R_,lights_toon_fragment:P_,lights_toon_pars_fragment:I_,lights_phong_fragment:L_,lights_phong_pars_fragment:D_,lights_physical_fragment:N_,lights_physical_pars_fragment:U_,lights_fragment_begin:F_,lights_fragment_maps:O_,lights_fragment_end:B_,lightprobes_pars_fragment:z_,logdepthbuf_fragment:H_,logdepthbuf_pars_fragment:G_,logdepthbuf_pars_vertex:V_,logdepthbuf_vertex:k_,map_fragment:W_,map_pars_fragment:X_,map_particle_fragment:q_,map_particle_pars_fragment:Y_,metalnessmap_fragment:Z_,metalnessmap_pars_fragment:J_,morphinstance_vertex:$_,morphcolor_vertex:K_,morphnormal_vertex:j_,morphtarget_pars_vertex:Q_,morphtarget_vertex:e1,normal_fragment_begin:t1,normal_fragment_maps:n1,normal_pars_fragment:i1,normal_pars_vertex:s1,normal_vertex:r1,normalmap_pars_fragment:o1,clearcoat_normal_fragment_begin:a1,clearcoat_normal_fragment_maps:l1,clearcoat_pars_fragment:c1,iridescence_pars_fragment:h1,opaque_fragment:f1,packing:u1,premultiplied_alpha_fragment:d1,project_vertex:p1,dithering_fragment:m1,dithering_pars_fragment:g1,roughnessmap_fragment:_1,roughnessmap_pars_fragment:x1,shadowmap_pars_fragment:y1,shadowmap_pars_vertex:v1,shadowmap_vertex:M1,shadowmask_pars_fragment:S1,skinbase_vertex:b1,skinning_pars_vertex:E1,skinning_vertex:w1,skinnormal_vertex:T1,specularmap_fragment:A1,specularmap_pars_fragment:R1,tonemapping_fragment:C1,tonemapping_pars_fragment:P1,transmission_fragment:I1,transmission_pars_fragment:L1,uv_pars_fragment:D1,uv_pars_vertex:N1,uv_vertex:U1,worldpos_vertex:F1,background_vert:O1,background_frag:B1,backgroundCube_vert:z1,backgroundCube_frag:H1,cube_vert:G1,cube_frag:V1,depth_vert:k1,depth_frag:W1,distance_vert:X1,distance_frag:q1,equirect_vert:Y1,equirect_frag:Z1,linedashed_vert:J1,linedashed_frag:$1,meshbasic_vert:K1,meshbasic_frag:j1,meshlambert_vert:Q1,meshlambert_frag:ex,meshmatcap_vert:tx,meshmatcap_frag:nx,meshnormal_vert:ix,meshnormal_frag:sx,meshphong_vert:rx,meshphong_frag:ox,meshphysical_vert:ax,meshphysical_frag:lx,meshtoon_vert:cx,meshtoon_frag:hx,points_vert:fx,points_frag:ux,shadow_vert:dx,shadow_frag:px,sprite_vert:mx,sprite_frag:gx},al=class extends Pi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Ia(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new wn(5,5,5),r=new ki({name:"CubemapFromEquirect",uniforms:kr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ti,blending:Br});r.uniforms.tEquirect.value=t;let o=new rn(s,r),a=t.minFilter;return t.minFilter===Gr&&(t.minFilter=mi),new Oo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},zh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Oo(1,10,null),this._boxMesh=new rn(new wn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===$s||e.mapping===vr?(this._cubemapMaterial===null&&(this._cubemapMaterial=im(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=nm(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=im(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Hh(n,e,t){return new al(n,{minFilter:Gr,generateMipmaps:e,type:as,colorSpace:va,depthBuffer:t})}function Vo(n,e,t){return new ki({name:n,uniforms:e,vertexShader:Dt.cube_vert,fragmentShader:t,side:ti,blending:Br,depthTest:!1,depthWrite:!1})}function nm(n){return Vo(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function im(n){return Vo(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var _x=256,sm=256,xx=512,Bu=class{constructor(e){this._cubeMapGenerator=new zh(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Uh(6/r),16),_x),a=Math.min(2*o,sm),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=Hh(o,!1,!1),i.texture.minFilter=mi);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=yx());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===$s||e.mapping===vr?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Uh(s),sm),xx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Hh(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function yx(){return Vo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var ke={common:{diffuse:{value:new _t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new bt},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new bt}},envmap:{envMap:{value:null},envMapRotation:{value:new bt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new bt},normalScale:{value:new me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _t(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new _t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0},uvTransform:{value:new bt}},sprite:{diffuse:{value:new _t(16777215)},opacity:{value:1},center:{value:new me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new bt},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0}}},Ns={basic:{uniforms:ci([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.fog]),vertexShader:Dt.meshbasic_vert,fragmentShader:Dt.meshbasic_frag},lambert:{uniforms:ci([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new _t(0)},envMapIntensity:{value:1}}]),vertexShader:Dt.meshlambert_vert,fragmentShader:Dt.meshlambert_frag},phong:{uniforms:ci([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new _t(0)},specular:{value:new _t(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Dt.meshphong_vert,fragmentShader:Dt.meshphong_frag},standard:{uniforms:ci([ke.common,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.roughnessmap,ke.metalnessmap,ke.fog,ke.lights,{emissive:{value:new _t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Dt.meshphysical_vert,fragmentShader:Dt.meshphysical_frag},toon:{uniforms:ci([ke.common,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.gradientmap,ke.fog,ke.lights,{emissive:{value:new _t(0)}}]),vertexShader:Dt.meshtoon_vert,fragmentShader:Dt.meshtoon_frag},matcap:{uniforms:ci([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,{matcap:{value:null}}]),vertexShader:Dt.meshmatcap_vert,fragmentShader:Dt.meshmatcap_frag},points:{uniforms:ci([ke.points,ke.fog]),vertexShader:Dt.points_vert,fragmentShader:Dt.points_frag},dashed:{uniforms:ci([ke.common,ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Dt.linedashed_vert,fragmentShader:Dt.linedashed_frag},depth:{uniforms:ci([ke.common,ke.displacementmap]),vertexShader:Dt.depth_vert,fragmentShader:Dt.depth_frag},normal:{uniforms:ci([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,{opacity:{value:1}}]),vertexShader:Dt.meshnormal_vert,fragmentShader:Dt.meshnormal_frag},sprite:{uniforms:ci([ke.sprite,ke.fog]),vertexShader:Dt.sprite_vert,fragmentShader:Dt.sprite_frag},background:{uniforms:{uvTransform:{value:new bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Dt.background_vert,fragmentShader:Dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new bt}},vertexShader:Dt.backgroundCube_vert,fragmentShader:Dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Dt.cube_vert,fragmentShader:Dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Dt.equirect_vert,fragmentShader:Dt.equirect_frag},distance:{uniforms:ci([ke.common,ke.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Dt.distance_vert,fragmentShader:Dt.distance_frag},shadow:{uniforms:ci([ke.lights,ke.fog,{color:{value:new _t(0)},opacity:{value:1}}]),vertexShader:Dt.shadow_vert,fragmentShader:Dt.shadow_frag}};Ns.physical={uniforms:ci([Ns.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new bt},clearcoatNormalScale:{value:new me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new bt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new bt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new bt},sheen:{value:0},sheenColor:{value:new _t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new bt},transmissionSamplerSize:{value:new me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new bt},attenuationDistance:{value:0},attenuationColor:{value:new _t(0)},specularColor:{value:new _t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new bt},anisotropyVector:{value:new me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new bt}}]),vertexShader:Dt.meshphysical_vert,fragmentShader:Dt.meshphysical_frag};var Oh={r:0,b:0,g:0},vx=new Bt,Em=new bt;Em.set(-1,0,0,0,1,0,0,0,1);function Mx(n,e,t,i,s,r){let o=new _t(0),a=s===!0?0:1,l,c,h=null,f=0,u=null,d=new WeakMap,_=null;function y(w){let v=w.isScene===!0?w.background:null;if(v&&v.isTexture){let g=v.mapping;(g===$s||g===vr||g===$a||g===Ka)&&w.backgroundBlurriness>0&&v.isPMREMTexture===!1?v=p(w):v=e.get(v)}return v}function p(w){let v=w.background,g=d.get(w);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},d.set(w,g));let M=w.backgroundBlurriness;if(g.texture!==v||g.version!==v.pmremVersion||g.blurriness!==M){let O=v.image;if(!(O&&(v.isCubeTexture===!0?O.length===6&&O.includes(void 0)===!1:O.height>0)))return null;_===null&&(_=new Bu(n)),g.renderTarget=_.fromTexture(v,M,g.renderTarget),g.texture!==v&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),v.addEventListener("dispose",g.onTextureDispose),g.texture=v),g.version=v.pmremVersion,g.blurriness=M}return g.renderTarget.texture}function m(w){let v=!1,g=y(w);g===null?A(o,a):g&&g.isColor&&(A(g,1),v=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||v)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(w,v){let g=y(v);g&&g.isCubeTexture?(c===void 0&&(c=new rn(new wn(1,1,1),new ki({name:"BackgroundCubeMaterial",uniforms:kr(Ns.backgroundCube.uniforms),vertexShader:Ns.backgroundCube.vertexShader,fragmentShader:Ns.backgroundCube.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,O,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(vx.makeRotationFromEuler(v.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Em),c.material.toneMapped=Ht.getTransfer(g.colorSpace)!==$t,(h!==g||f!==g.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=g,f=g.version,u=n.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new rn(new Fn(2,2),new ki({name:"BackgroundMaterial",uniforms:kr(Ns.background.uniforms),vertexShader:Ns.background.vertexShader,fragmentShader:Ns.background.fragmentShader,side:xr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=Ht.getTransfer(g.colorSpace)!==$t,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||f!==g.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=g,f=g.version,u=n.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function A(w,v){w.getRGB(Oh,Au(n)),t.buffers.color.setClear(Oh.r,Oh.g,Oh.b,v,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return o},setClearColor:function(w,v=1){o.set(w),a=v,A(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(w){a=w,A(o,a)},render:m,addToRenderList:x,dispose:S}}function Sx(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(X,q,k,T,R){let U=!1,I=f(X,T,k,q);r!==I&&(r=I,c(r.object)),U=d(X,T,k,R),U&&_(X,T,k,R),R!==null&&e.update(R,n.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,S(X,q,k,T),R!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(R).buffer))}function l(){return n.createVertexArray()}function c(X){return n.bindVertexArray(X)}function h(X){return n.deleteVertexArray(X)}function f(X,q,k,T){let R=T.wireframe===!0,U=i[q.id];U===void 0&&(U={},i[q.id]=U);let I=X.isInstancedMesh===!0?X.id:0,L=U[I];L===void 0&&(L={},U[I]=L);let D=L[k.id];D===void 0&&(D={},L[k.id]=D);let N=D[R];return N===void 0&&(N=u(l()),D[R]=N),N}function u(X){let q=[],k=[],T=[];for(let R=0;R<t;R++)q[R]=0,k[R]=0,T[R]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:q,enabledAttributes:k,attributeDivisors:T,object:X,attributes:{},index:null}}function d(X,q,k,T){let R=r.attributes,U=q.attributes,I=0,L=k.getAttributes();for(let D in L)if(L[D].location>=0){let G=R[D],K=U[D];if(K===void 0&&(D==="instanceMatrix"&&X.instanceMatrix&&(K=X.instanceMatrix),D==="instanceColor"&&X.instanceColor&&(K=X.instanceColor)),G===void 0||G.attribute!==K||K&&G.data!==K.data)return!0;I++}return r.attributesNum!==I||r.index!==T}function _(X,q,k,T){let R={},U=q.attributes,I=0,L=k.getAttributes();for(let D in L)if(L[D].location>=0){let G=U[D];G===void 0&&(D==="instanceMatrix"&&X.instanceMatrix&&(G=X.instanceMatrix),D==="instanceColor"&&X.instanceColor&&(G=X.instanceColor));let K={};K.attribute=G,G&&G.data&&(K.data=G.data),R[D]=K,I++}r.attributes=R,r.attributesNum=I,r.index=T}function y(){let X=r.newAttributes;for(let q=0,k=X.length;q<k;q++)X[q]=0}function p(X){m(X,0)}function m(X,q){let k=r.newAttributes,T=r.enabledAttributes,R=r.attributeDivisors;k[X]=1,T[X]===0&&(n.enableVertexAttribArray(X),T[X]=1),R[X]!==q&&(n.vertexAttribDivisor(X,q),R[X]=q)}function x(){let X=r.newAttributes,q=r.enabledAttributes;for(let k=0,T=q.length;k<T;k++)q[k]!==X[k]&&(n.disableVertexAttribArray(k),q[k]=0)}function A(X,q,k,T,R,U,I){I===!0?n.vertexAttribIPointer(X,q,k,R,U):n.vertexAttribPointer(X,q,k,T,R,U)}function S(X,q,k,T){y();let R=T.attributes,U=k.getAttributes(),I=q.defaultAttributeValues;for(let L in U){let D=U[L];if(D.location>=0){let N=R[L];if(N===void 0&&(L==="instanceMatrix"&&X.instanceMatrix&&(N=X.instanceMatrix),L==="instanceColor"&&X.instanceColor&&(N=X.instanceColor)),N!==void 0){let G=N.normalized,K=N.itemSize,ie=e.get(N);if(ie===void 0)continue;let B=ie.buffer,j=ie.type,oe=ie.bytesPerElement,fe=j===n.INT||j===n.UNSIGNED_INT||N.gpuType===jc;if(N.isInterleavedBufferAttribute){let ae=N.data,Pe=ae.isInterleavedBuffer===!0?ae.stride:ae.itemSize,Ge=N.offset;if(ae.isInstancedInterleavedBuffer||ae.isInstancedBufferAttribute){for(let Te=0;Te<D.locationSize;Te++)m(D.location+Te,ae.meshPerAttribute);X.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let Te=0;Te<D.locationSize;Te++)p(D.location+Te);n.bindBuffer(n.ARRAY_BUFFER,B);for(let Te=0;Te<D.locationSize;Te++)A(D.location+Te,K/D.locationSize,j,G,Pe*oe,(Ge+K/D.locationSize*Te)*oe,fe)}else{if(N.isInstancedBufferAttribute){for(let ae=0;ae<D.locationSize;ae++)m(D.location+ae,N.meshPerAttribute);X.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=N.meshPerAttribute*N.count)}else for(let ae=0;ae<D.locationSize;ae++)p(D.location+ae);n.bindBuffer(n.ARRAY_BUFFER,B);for(let ae=0;ae<D.locationSize;ae++)A(D.location+ae,K/D.locationSize,j,G,K*oe,K/D.locationSize*ae*oe,fe)}}else if(I!==void 0){let G=I[L];if(G!==void 0)switch(G.length){case 2:n.vertexAttrib2fv(D.location,G);break;case 3:n.vertexAttrib3fv(D.location,G);break;case 4:n.vertexAttrib4fv(D.location,G);break;default:n.vertexAttrib1fv(D.location,G)}}}}x()}function w(){O();for(let X in i){let q=i[X];for(let k in q){let T=q[k];for(let R in T){let U=T[R];for(let I in U)h(U[I].object),delete U[I];delete T[R]}}delete i[X]}}function v(X){if(i[X.id]===void 0)return;let q=i[X.id];for(let k in q){let T=q[k];for(let R in T){let U=T[R];for(let I in U)h(U[I].object),delete U[I];delete T[R]}}delete i[X.id]}function g(X){for(let q in i){let k=i[q];for(let T in k){let R=k[T];if(R[X.id]===void 0)continue;let U=R[X.id];for(let I in U)h(U[I].object),delete U[I];delete R[X.id]}}}function M(X){for(let q in i){let k=i[q],T=X.isInstancedMesh===!0?X.id:0,R=k[T];if(R!==void 0){for(let U in R){let I=R[U];for(let L in I)h(I[L].object),delete I[L];delete R[U]}delete k[T],Object.keys(k).length===0&&delete i[q]}}}function O(){P(),o=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:O,resetDefaultState:P,dispose:w,releaseStatesOfGeometry:v,releaseStatesOfObject:M,releaseStatesOfProgram:g,initAttributes:y,enableAttribute:p,disableUnusedAttributes:x}}function bx(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];t.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Ex(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(g){return!(g!==ls&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){let M=g===as&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==Si&&g!==Ni&&!M&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(xt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&xt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&xt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),A=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),v=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:_,maxTextureSize:y,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:x,maxVaryings:A,maxFragmentUniforms:S,maxSamples:w,samples:v}}function wx(n){let e=this,t=null,i=0,s=!1,r=!1,o=new ns,a=new bt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||i!==0||s;return s=u,i=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,d){let _=f.clippingPlanes,y=f.clipIntersection,p=f.clipShadows,m=n.get(f);if(!s||_===null||_.length===0||r&&!p)r?h(null):c();else{let x=r?0:i,A=x*4,S=m.clippingState||null;l.value=S,S=h(_,u,A,d);for(let w=0;w!==A;++w)S[w]=t[w];m.clippingState=S,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(f,u,d,_){let y=f!==null?f.length:0,p=null;if(y!==0){if(p=l.value,_!==!0||p===null){let m=d+y*4,x=u.matrixWorldInverse;a.getNormalMatrix(x),(p===null||p.length<m)&&(p=new Float32Array(m));for(let A=0,S=d;A!==y;++A,S+=4)o.copy(f[A]).applyMatrix4(x,a),o.normal.toArray(p,S),p[S+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,p}}var rm=256,Tx=3,Ax=20,wm=256,Tm=16,Rx=3,Cx=new V,Px=new _t,Go=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new zh(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=Cx}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,_=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(Px));let p=new Oo(i,s,h);return p.position.copy(a),p.update(l,e),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=_,e.background=y,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(rm,Uh(e))}_fromTexture(e,t){e.mapping===$s||e.mapping===vr?this._setSize(e.image.length===0?rm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Hh(e,!1,!1),i=Math.log2(e)-Tx;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Hh(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Ix(),this._integrationMaterial=Lx());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Tm);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-Rx)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(wm*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Dx());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function Ix(){return Vo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${wm}u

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
	`)}function Lx(){return Vo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Tm}},`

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
	`)}function Dx(){return Vo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ax}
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
	`)}function Nx(n){let e=new WeakMap,t=new WeakMap,i=null;function s(u,d=!1){return u==null?null:d?o(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===$a||d===Ka)if(e.has(u)){let _=e.get(u).texture;return a(_,u.mapping)}else{let _=u.image;if(_&&_.height>0){let y=new al(_.height);return y.fromEquirectangularTexture(n,u),e.set(u,y),u.addEventListener("dispose",c),a(y.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,_=d===$a||d===Ka,y=d===$s||d===vr;if(_||y){let p=t.get(u),m=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return i===null&&(i=new Go(n)),p=_?i.fromEquirectangular(u,p):i.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),p.texture;if(p!==void 0)return p.texture;{let x=u.image;return _&&x&&x.height>0||y&&x&&l(x)?(i===null&&(i=new Go(n)),p=_?i.fromEquirectangular(u):i.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function a(u,d){return d===$a?u.mapping=$s:d===Ka&&(u.mapping=vr),u}function l(u){let d=0,_=6;for(let y=0;y<_;y++)u[y]!==void 0&&d++;return d===_}function c(u){let d=u.target;d.removeEventListener("dispose",c);let _=e.get(d);_!==void 0&&(e.delete(d),_.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let _=t.get(d);_!==void 0&&(t.delete(d),_.dispose())}function f(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function Ux(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Vi("WebGLRenderer: "+i+" extension not supported."),s}}}function Fx(n,e,t,i){let s={},r=new WeakMap,o=new FinalizationRegistry(_=>delete s[_]);function a(_){l(_.target)}function l(_){_.index!==null&&e.remove(_.index);for(let p in _.attributes)e.remove(_.attributes[p]);_.removeEventListener("dispose",a),delete s[_.id],o.unregister(_);let y=r.get(_);y&&(e.remove(y),r.delete(_)),i.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function c(_,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),t.memory.geometries++),y}function h(_){let y=_.attributes;for(let p in y)e.update(y[p],n.ARRAY_BUFFER)}function f(_){let y=_.index,p=_.attributes.position,m=0;if(p===void 0)return;let x=y!==null?y.count:p.count-1,A=p.count>=65535?Ta:wa,S=new A(Math.ceil(x/3)*6,1),w=S.array;if(y!==null){let g=y.array;m=y.version;for(let M=0,O=0;M<x;M+=3){let P=g[M+0],X=g[M+1],q=g[M+2];w[O++]=P,w[O++]=X,w[O++]=X,w[O++]=q,w[O++]=q,w[O++]=P}}else{m=p.version;for(let g=0,M=0;g<x;g+=3){let O=g+0,P=g+1,X=g+2;w[M++]=O,w[M++]=P,w[M++]=P,w[M++]=X,w[M++]=X,w[M++]=O}}S.version=m;let v=r.get(_);v&&e.remove(v),r.set(_,S)}function u(_){let y=r.get(_);if(y){let p=_.index;p!==null&&y.version<p.version&&f(_)}else f(_);return r.get(_)}function d(){for(let _ in s){let y=s[_].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function Ox(n,e,t){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,u){n.drawElements(i,u,r,f*o),t.update(u,i,1)}function c(f,u,d){d!==0&&(n.drawElementsInstanced(i,u,r,f*o,d),t.update(u,i,d))}function h(f,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,f,0,d);let y=0;for(let p=0;p<d;p++)y+=u[p];t.update(y,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Bx(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:ft("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function zx(n,e,t){let i=new WeakMap,s=new ln;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==f){let O=function(){g.dispose(),i.delete(a),a.removeEventListener("dispose",O)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],A=0;d===!0&&(A=1),_===!0&&(A=2),y===!0&&(A=3);let S=a.attributes.position.count*A,w=1;S>e.maxTextureSize&&(w=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let v=new Float32Array(S*w*4*f),g=new Ea(v,S,w,f);g.type=Ni,g.needsUpdate=!0;let M=A*4;for(let P=0;P<f;P++){let X=p[P],q=m[P],k=x[P],T=S*w*4*P;for(let R=0;R<X.count;R++){let U=R*M;d===!0&&(s.fromBufferAttribute(X,R),v[T+U+0]=s.x,v[T+U+1]=s.y,v[T+U+2]=s.z,v[T+U+3]=0),_===!0&&(s.fromBufferAttribute(q,R),v[T+U+4]=s.x,v[T+U+5]=s.y,v[T+U+6]=s.z,v[T+U+7]=0),y===!0&&(s.fromBufferAttribute(k,R),v[T+U+8]=s.x,v[T+U+9]=s.y,v[T+U+10]=s.z,v[T+U+11]=k.itemSize===4?s.w:1)}}u={count:f,texture:g,size:new me(S,w)},i.set(a,u),a.addEventListener("dispose",O)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let y=0;y<c.length;y++)d+=c[y];let _=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function Hx(n,e,t,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,u=e.get(c,f);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var Gx={[au]:"LINEAR_TONE_MAPPING",[lu]:"REINHARD_TONE_MAPPING",[cu]:"CINEON_TONE_MAPPING",[hu]:"ACES_FILMIC_TONE_MAPPING",[uu]:"AGX_TONE_MAPPING",[Ja]:"NEUTRAL_TONE_MAPPING",[fu]:"CUSTOM_TONE_MAPPING"};function Vx(n,e,t,i,s,r){let o=new Pi(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new sn;h.setAttribute("position",new Mt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Mt([0,2,0,0,2,0],2));let f=new Uc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new rn(h,f),d=new Ya(-1,1,1,-1,0,1),_=null,y=null,p=!1,m,x=null,A=[],S=!1,w=performance.now();this.setSize=function(v,g){o.setSize(v,g),a!==null&&a.setSize(v,g),l!==null&&l.setSize(v,g);for(let M=0;M<A.length;M++){let O=A[M];O.setSize&&O.setSize(v,g)}},this.setEffects=function(v){A=v,S=A.length>0&&A[0].isRenderPass===!0;let g=o.width,M=o.height;A.length>0&&a===null&&(a=new Pi(g,M,{type:as,depthBuffer:!1,stencilBuffer:!1}),l=new Pi(g,M,{type:as,depthBuffer:!1,stencilBuffer:!1}));let O=s===!0&&A.some(P=>P.needsDepthTexture===!0);O!==(o.depthTexture!==null)&&(O===!0&&c===null&&(c=new Ys(g,M),r===!0&&(c.format=Ls,c.type=Vr)),o.dispose(),o.depthTexture=O?c:null,o.resolveDepthBuffer=O,o.storeMultisampledDepthBuffer=O);for(let P=0;P<A.length;P++){let X=A[P];X.setSize&&X.setSize(g,M),O&&X.needsDepthTexture===!0&&X.setDepthTexture&&X.setDepthTexture(c)}},this.begin=function(v,g){if(p||v.toneMapping===Is&&A.length===0)return!1;if(x=g,g!==null){let M=g.width,O=g.height;(o.width!==M||o.height!==O)&&this.setSize(M,O)}return S===!1&&v.setRenderTarget(o),m=v.toneMapping,v.toneMapping=Is,!0},this.hasRenderPass=function(){return S},this.end=function(v){v.toneMapping=m,p=!0;let g=performance.now(),M=(g-w)/1e3;w=g;let O=o,P=a;for(let X=0;X<A.length;X++){let q=A[X];q.enabled!==!1&&(q.render(v,P,O,M),q.needsSwap!==!1&&(O=P,P=P===a?l:a))}if(_!==v.outputColorSpace||y!==v.toneMapping){_=v.outputColorSpace,y=v.toneMapping,f.defines={},Ht.getTransfer(_)===$t&&(f.defines.SRGB_TRANSFER="");let X=Gx[y];X&&(f.defines[X]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=O.texture,v.setRenderTarget(x),v.render(u,d),x=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var Am=new gi,Rm=new Ys(1,1),Cm=new La(1),Pm=new Ea,Im=new Ac,Lm=new Ia,om=[],am=[],lm=new Float32Array(16),cm=new Float32Array(9),hm=new Float32Array(4);function ko(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=om[s];if(r===void 0&&(r=new Float32Array(s),om[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function On(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Bn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Vh(n,e){let t=am[e];t===void 0&&(t=new Int32Array(e),am[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function kx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Wx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(On(t,e))return;n.uniform2fv(this.addr,e),Bn(t,e)}}function Xx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(On(t,e))return;n.uniform3fv(this.addr,e),Bn(t,e)}}function qx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(On(t,e))return;n.uniform4fv(this.addr,e),Bn(t,e)}}function Yx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(On(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Bn(t,e)}else{if(On(t,i))return;hm.set(i),n.uniformMatrix2fv(this.addr,!1,hm),Bn(t,i)}}function Zx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(On(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Bn(t,e)}else{if(On(t,i))return;cm.set(i),n.uniformMatrix3fv(this.addr,!1,cm),Bn(t,i)}}function Jx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(On(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Bn(t,e)}else{if(On(t,i))return;lm.set(i),n.uniformMatrix4fv(this.addr,!1,lm),Bn(t,i)}}function $x(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Kx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(On(t,e))return;n.uniform2iv(this.addr,e),Bn(t,e)}}function jx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(On(t,e))return;n.uniform3iv(this.addr,e),Bn(t,e)}}function Qx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(On(t,e))return;n.uniform4iv(this.addr,e),Bn(t,e)}}function ey(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function ty(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(On(t,e))return;n.uniform2uiv(this.addr,e),Bn(t,e)}}function ny(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(On(t,e))return;n.uniform3uiv(this.addr,e),Bn(t,e)}}function iy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(On(t,e))return;n.uniform4uiv(this.addr,e),Bn(t,e)}}function kh(n){return n.version===0&&(n.compareFunction=bu,n.needsUpdate=!0),n}function sy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=kh(Rm):r=Am,t.setTexture2D(e||r,s)}function ry(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Im,s)}function oy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=kh(Cm):r=Lm,t.setTextureCube(e||r,s)}function ay(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Pm,s)}function ly(n){switch(n){case 5126:return kx;case 35664:return Wx;case 35665:return Xx;case 35666:return qx;case 35674:return Yx;case 35675:return Zx;case 35676:return Jx;case 5124:case 35670:return $x;case 35667:case 35671:return Kx;case 35668:case 35672:return jx;case 35669:case 35673:return Qx;case 5125:return ey;case 36294:return ty;case 36295:return ny;case 36296:return iy;case 35678:case 36198:case 36298:case 36306:case 35682:return sy;case 35679:case 36299:case 36307:return ry;case 35680:case 36300:case 36308:case 36293:return oy;case 36289:case 36303:case 36311:case 36292:return ay}}function cy(n,e){n.uniform1fv(this.addr,e)}function hy(n,e){let t=ko(e,this.size,2);n.uniform2fv(this.addr,t)}function fy(n,e){let t=ko(e,this.size,3);n.uniform3fv(this.addr,t)}function uy(n,e){let t=ko(e,this.size,4);n.uniform4fv(this.addr,t)}function dy(n,e){let t=ko(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function py(n,e){let t=ko(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function my(n,e){let t=ko(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function gy(n,e){n.uniform1iv(this.addr,e)}function _y(n,e){n.uniform2iv(this.addr,e)}function xy(n,e){n.uniform3iv(this.addr,e)}function yy(n,e){n.uniform4iv(this.addr,e)}function vy(n,e){n.uniform1uiv(this.addr,e)}function My(n,e){n.uniform2uiv(this.addr,e)}function Sy(n,e){n.uniform3uiv(this.addr,e)}function by(n,e){n.uniform4uiv(this.addr,e)}function Ey(n,e,t){let i=this.cache,s=e.length,r=Vh(t,s);On(i,r)||(n.uniform1iv(this.addr,r),Bn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=kh(Rm):o=Am;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function wy(n,e,t){let i=this.cache,s=e.length,r=Vh(t,s);On(i,r)||(n.uniform1iv(this.addr,r),Bn(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Im,r[o])}function Ty(n,e,t){let i=this.cache,s=e.length,r=Vh(t,s);On(i,r)||(n.uniform1iv(this.addr,r),Bn(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=kh(Cm):o=Lm;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function Ay(n,e,t){let i=this.cache,s=e.length,r=Vh(t,s);On(i,r)||(n.uniform1iv(this.addr,r),Bn(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Pm,r[o])}function Ry(n){switch(n){case 5126:return cy;case 35664:return hy;case 35665:return fy;case 35666:return uy;case 35674:return dy;case 35675:return py;case 35676:return my;case 5124:case 35670:return gy;case 35667:case 35671:return _y;case 35668:case 35672:return xy;case 35669:case 35673:return yy;case 5125:return vy;case 36294:return My;case 36295:return Sy;case 36296:return by;case 35678:case 36198:case 36298:case 36306:case 35682:return Ey;case 35679:case 36299:case 36307:return wy;case 35680:case 36300:case 36308:case 36293:return Ty;case 36289:case 36303:case 36311:case 36292:return Ay}}var zu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=ly(t.type)}},Hu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ry(t.type)}},Gu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Fu=/(\w+)(\])?(\[|\.)?/g;function fm(n,e){n.seq.push(e),n.map[e.id]=e}function Cy(n,e,t){let i=n.name,s=i.length;for(Fu.lastIndex=0;;){let r=Fu.exec(i),o=Fu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){fm(t,c===void 0?new zu(a,n,e):new Hu(a,n,e));break}else{let f=t.map[a];f===void 0&&(f=new Gu(a),fm(t,f)),t=f}}}var Ho=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);Cy(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function um(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Py=37297,Iy=0;function Ly(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var dm=new bt;function Dy(n){Ht._getMatrix(dm,Ht.workingColorSpace,n);let e=`mat3( ${dm.elements.map(t=>t.toFixed(4))} )`;switch(Ht.getTransfer(n)){case Ma:return[e,"LinearTransferOETF"];case $t:return[e,"sRGBTransferOETF"];default:return xt("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function pm(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Ly(n.getShaderSource(e),a)}else return r}function Ny(n,e){let t=Dy(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Uy={[au]:"Linear",[lu]:"Reinhard",[cu]:"Cineon",[hu]:"ACESFilmic",[uu]:"AgX",[Ja]:"Neutral",[fu]:"Custom"};function Fy(n,e){let t=Uy[e];return t===void 0?(xt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Bh=new V;function Oy(){Ht.getLuminanceCoefficients(Bh);let n=Bh.x.toFixed(4),e=Bh.y.toFixed(4),t=Bh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function By(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ol).join(`
`)}function zy(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Hy(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function ol(n){return n!==""}function mm(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function gm(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Gy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vu(n){return n.replace(Gy,Vy)}function Vy(n,e){let t=Dt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Vu(t)}var ky=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _m(n){return n.replace(ky,Wy)}function Wy(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function xm(n){let e=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Xy={[Or]:"SHADOWMAP_TYPE_PCF",[Bo]:"SHADOWMAP_TYPE_VSM"};function qy(n){return Xy[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Yy={[vr]:"ENVMAP_MODE_REFRACTION"};function Zy(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Yy[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Jy={[$c]:"ENVMAP_BLENDING_MULTIPLY",[Pp]:"ENVMAP_BLENDING_MIX",[Ip]:"ENVMAP_BLENDING_ADD"};function $y(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Jy[n.combine]||"ENVMAP_BLENDING_NONE"}function Ky(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=qy(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Zy(t),f=$y(t),u=By(t),d=zy(r),_=s.createProgram(),y,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(ol).join(`
`),y.length>0&&(y+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(ol).join(`
`),p.length>0&&(p+=`
`)):(y=[xm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ol).join(`
`),p=[xm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Is?"#define TONE_MAPPING":"",t.toneMapping!==Is?Dt.tonemapping_pars_fragment:"",t.toneMapping!==Is?Fy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Dt.colorspace_pars_fragment,Ny("linearToOutputTexel",t.outputColorSpace),Oy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ol).join(`
`)),o=Vu(o),o=mm(o,t),o=gm(o,t),a=Vu(a),a=mm(a,t),a=gm(a,t),o=_m(o),a=_m(a),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,p=["#define varying in",t.glslVersion===wu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===wu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let x=m+y+o,A=m+p+a,S=um(s,s.VERTEX_SHADER,x),w=um(s,s.FRAGMENT_SHADER,A);s.attachShader(_,S),s.attachShader(_,w),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function v(P){if(n.debug.checkShaderErrors){let X=s.getProgramInfoLog(_)||"",q=s.getShaderInfoLog(S)||"",k=s.getShaderInfoLog(w)||"",T=X.trim(),R=q.trim(),U=k.trim(),I=!0,L=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(I=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,S,w);else{let D=pm(s,S,"vertex"),N=pm(s,w,"fragment");ft("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+T+`
`+D+`
`+N)}else T!==""?xt("WebGLProgram: Program Info Log:",T):(R===""||U==="")&&(L=!1);L&&(P.diagnostics={runnable:I,programLog:T,vertexShader:{log:R,prefix:y},fragmentShader:{log:U,prefix:p}})}s.deleteShader(S),s.deleteShader(w),g=new Ho(s,_),M=Hy(s,_)}let g;this.getUniforms=function(){return g===void 0&&v(this),g};let M;this.getAttributes=function(){return M===void 0&&v(this),M};let O=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=s.getProgramParameter(_,Py)),O},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Iy++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=S,this.fragmentShader=w,this}var jy=0,ku=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Wu(e),t.set(e,i)),i}},Wu=class{constructor(e){this.id=jy++,this.code=e,this.usedTimes=0}};function Qy(n){return n===Mr||n===nl||n===il}function ev(n,e,t,i,s,r){let o=new Ao,a=new ku,l=new Set,c=[],h=new Map,f=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(g){return l.add(g),g===0?"uv":`uv${g}`}function _(g,M,O,P,X,q){let k=P.fog,T=X.geometry,R=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?P.environment:null,U=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,I=e.get(g.envMap||R,U),L=u[g.type],D=i.precision;g.precision!==null&&(D=i.getMaxPrecision(g.precision),D!==g.precision&&xt("WebGLProgram.getParameters:",g.precision,"not supported, using",D,"instead."));let N=T.morphAttributes.position||T.morphAttributes.normal||T.morphAttributes.color,G=N!==void 0?N.length:0,K=0;T.morphAttributes.position!==void 0&&(K=1),T.morphAttributes.normal!==void 0&&(K=2),T.morphAttributes.color!==void 0&&(K=3);let ie,B,j,oe;if(L){let ze=Ns[L];ie=ze.vertexShader,B=ze.fragmentShader}else{ie=g.vertexShader,B=g.fragmentShader;let ze=a.getVertexShaderStage(g),wt=a.getFragmentShaderStage(g);a.update(g,ze,wt),j=ze.id,oe=wt.id}let fe=n.getRenderTarget(),ae=n.state.buffers.depth.getReversed(),Pe=X.isInstancedMesh===!0,Ge=X.isBatchedMesh===!0,Te=!!g.map,qe=!!g.matcap,Ee=!!I,ee=Ee&&I.isPMREMTexture===!0,ue=!!g.aoMap,ge=!!g.lightMap,We=!!g.bumpMap&&g.wireframe===!1,Ae=!!g.normalMap,dt=!!g.displacementMap,$e=!!g.emissiveMap,Rt=!!g.metalnessMap,Nt=!!g.roughnessMap,zt=g.anisotropy>0,Z=g.clearcoat>0,vn=g.diffuseRoughness>0,It=g.dispersion>0,jt=g.retroreflectivity>0,Ce=g.iridescence>0,Zt=g.sheen>0,at=g.transmission>0,pt=zt&&!!g.anisotropyMap,F=Z&&!!g.clearcoatMap,b=Z&&!!g.clearcoatNormalMap,ne=Z&&!!g.clearcoatRoughnessMap,ve=vn&&!!g.diffuseRoughnessMap,pe=Ce&&!!g.iridescenceMap,Ie=Ce&&!!g.iridescenceThicknessMap,Fe=Zt&&!!g.sheenColorMap,de=Zt&&!!g.sheenRoughnessMap,he=!!g.specularMap,Le=!!g.specularColorMap,Xe=!!g.specularIntensityMap,W=at&&!!g.transmissionMap,ce=at&&!!g.thicknessMap,ye=!!g.gradientMap,Re=!!g.alphaMap,Oe=g.alphaTest>0,He=!!g.alphaHash,lt=!!g.extensions,_e=Is;g.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(_e=n.toneMapping);let St=ee?I.isCompressedCubeTexture?I.image[0].mipmaps:I.mipmaps:null,Ke={shaderID:L,shaderType:g.type,shaderName:g.name,vertexShader:ie,fragmentShader:B,defines:g.defines,customVertexShaderID:j,customFragmentShaderID:oe,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:D,batching:Ge,batchingColor:Ge&&X._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&X.instanceColor!==null,instancingMorph:Pe&&X.morphTexture!==null,outputColorSpace:fe===null?n.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:Ht.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Te,matcap:qe,envMap:Ee,envMapMode:Ee&&I.mapping,envMapPMREM:ee,envMapMaxLod:ee?St.length-1:null,envMapSize:ee?St[0].width:null,aoMap:ue,lightMap:ge,bumpMap:We,normalMap:Ae,displacementMap:dt,emissiveMap:$e,normalMapObjectSpace:Ae&&g.normalMapType===Np,normalMapTangentSpace:Ae&&g.normalMapType===sl,packedNormalMap:Ae&&g.normalMapType===sl&&Qy(g.normalMap.format),metalnessMap:Rt,roughnessMap:Nt,anisotropy:zt,anisotropyMap:pt,clearcoat:Z,clearcoatMap:F,clearcoatNormalMap:b,clearcoatRoughnessMap:ne,diffuseRoughness:vn,diffuseRoughnessMap:ve,dispersion:It,retroreflection:jt,iridescence:Ce,iridescenceMap:pe,iridescenceThicknessMap:Ie,sheen:Zt,sheenColorMap:Fe,sheenRoughnessMap:de,specularMap:he,specularColorMap:Le,specularIntensityMap:Xe,transmission:at,transmissionMap:W,thicknessMap:ce,gradientMap:ye,opaque:g.transparent===!1&&g.blending===yr&&g.alphaToCoverage===!1,alphaMap:Re,alphaTest:Oe,alphaHash:He,combine:g.combine,mapUv:Te&&d(g.map.channel),aoMapUv:ue&&d(g.aoMap.channel),lightMapUv:ge&&d(g.lightMap.channel),bumpMapUv:We&&d(g.bumpMap.channel),normalMapUv:Ae&&d(g.normalMap.channel),displacementMapUv:dt&&d(g.displacementMap.channel),emissiveMapUv:$e&&d(g.emissiveMap.channel),metalnessMapUv:Rt&&d(g.metalnessMap.channel),roughnessMapUv:Nt&&d(g.roughnessMap.channel),anisotropyMapUv:pt&&d(g.anisotropyMap.channel),clearcoatMapUv:F&&d(g.clearcoatMap.channel),clearcoatNormalMapUv:b&&d(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&d(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ve&&d(g.diffuseRoughnessMap.channel),iridescenceMapUv:pe&&d(g.iridescenceMap.channel),iridescenceThicknessMapUv:Ie&&d(g.iridescenceThicknessMap.channel),sheenColorMapUv:Fe&&d(g.sheenColorMap.channel),sheenRoughnessMapUv:de&&d(g.sheenRoughnessMap.channel),specularMapUv:he&&d(g.specularMap.channel),specularColorMapUv:Le&&d(g.specularColorMap.channel),specularIntensityMapUv:Xe&&d(g.specularIntensityMap.channel),transmissionMapUv:W&&d(g.transmissionMap.channel),thicknessMapUv:ce&&d(g.thicknessMap.channel),alphaMapUv:Re&&d(g.alphaMap.channel),vertexTangents:!!T.attributes.tangent&&(Ae||zt),vertexNormals:!!T.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!T.attributes.color&&T.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!T.attributes.uv&&(Te||Re),fog:!!k,useFog:g.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||T.attributes.normal===void 0&&Ae===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ae,skinning:X.isSkinnedMesh===!0,hasPositionAttribute:T.attributes.position!==void 0,morphTargets:T.morphAttributes.position!==void 0,morphNormals:T.morphAttributes.normal!==void 0,morphColors:T.morphAttributes.color!==void 0,morphTargetsCount:G,morphTextureStride:K,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:q.filter(ze=>ze.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:n.shadowMap.enabled&&O.length>0,shadowMapType:n.shadowMap.type,toneMapping:_e,decodeVideoTexture:Te&&g.map.isVideoTexture===!0&&Ht.getTransfer(g.map.colorSpace)===$t,decodeVideoTextureEmissive:$e&&g.emissiveMap.isVideoTexture===!0&&Ht.getTransfer(g.emissiveMap.colorSpace)===$t,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===mn,flipSided:g.side===ti,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:lt&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(lt&&g.extensions.multiDraw===!0||Ge)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Ke.vertexUv1s=l.has(1),Ke.vertexUv2s=l.has(2),Ke.vertexUv3s=l.has(3),l.clear(),Ke}function y(g){let M=[];if(g.shaderID?M.push(g.shaderID):(M.push(g.customVertexShaderID),M.push(g.customFragmentShaderID)),g.defines!==void 0)for(let O in g.defines)M.push(O),M.push(g.defines[O]);return g.isRawShaderMaterial===!1&&(p(M,g),m(M,g)),M.push(g.customProgramCacheKey),M.join()}function p(g,M){g.push(M.precision),g.push(M.outputColorSpace),g.push(M.envMapMode),g.push(M.envMapPMREM),g.push(M.envMapMaxLod),g.push(M.envMapSize),g.push(M.mapUv),g.push(M.alphaMapUv),g.push(M.lightMapUv),g.push(M.aoMapUv),g.push(M.bumpMapUv),g.push(M.normalMapUv),g.push(M.displacementMapUv),g.push(M.emissiveMapUv),g.push(M.metalnessMapUv),g.push(M.roughnessMapUv),g.push(M.anisotropyMapUv),g.push(M.clearcoatMapUv),g.push(M.clearcoatNormalMapUv),g.push(M.clearcoatRoughnessMapUv),g.push(M.diffuseRoughnessMapUv),g.push(M.iridescenceMapUv),g.push(M.iridescenceThicknessMapUv),g.push(M.sheenColorMapUv),g.push(M.sheenRoughnessMapUv),g.push(M.specularMapUv),g.push(M.specularColorMapUv),g.push(M.specularIntensityMapUv),g.push(M.transmissionMapUv),g.push(M.thicknessMapUv),g.push(M.combine),g.push(M.fogExp2),g.push(M.sizeAttenuation),g.push(M.morphTargetsCount),g.push(M.numSunLights),g.push(M.numDirLights),g.push(M.numPointLights),g.push(M.numSpotLights),g.push(M.numSpotLightMaps),g.push(M.numHemiLights),g.push(M.numRectAreaLights),g.push(M.numSunLightShadows),g.push(M.numDirLightShadows),g.push(M.numPointLightShadows),g.push(M.numSpotLightShadows),g.push(M.numSpotLightShadowsWithMaps),g.push(M.numLightProbeGrids),g.push(M.shadowMapType),g.push(M.toneMapping),g.push(M.numClippingPlanes),g.push(M.numClipIntersection),g.push(M.depthPacking)}function m(g,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function x(g){let M=u[g.type],O;if(M){let P=Ns[M];O=Qp.clone(P.uniforms)}else O=g.uniforms;return O}function A(g,M){let O=h.get(M);return O!==void 0?++O.usedTimes:(O=new Ky(n,M,g,s),c.push(O),h.set(M,O)),O}function S(g){if(--g.usedTimes===0){let M=c.indexOf(g);c[M]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function w(g){a.remove(g)}function v(){a.dispose()}return{getParameters:_,getProgramCacheKey:y,getUniforms:x,acquireProgram:A,releaseProgram:S,releaseShaderCache:w,programs:c,dispose:v}}function tv(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function nv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function ym(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function vm(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function a(u,d,_,y,p,m){let x=n[e];return x===void 0?(x={id:u.id,object:u,geometry:d,material:_,materialVariant:o(u),groupOrder:y,renderOrder:u.renderOrder,z:p,group:m},n[e]=x):(x.id=u.id,x.object=u,x.geometry=d,x.material=_,x.materialVariant=o(u),x.groupOrder=y,x.renderOrder=u.renderOrder,x.z=p,x.group=m),e++,x}function l(u,d,_,y,p,m,x){x.reversedDepth===!0&&(p=-p);let A=a(u,d,_,y,p,m);_.transmission>0?i.push(A):_.transparent===!0?s.push(A):t.push(A)}function c(u,d,_,y,p,m){let x=a(u,d,_,y,p,m);_.transmission>0?i.unshift(x):_.transparent===!0?s.unshift(x):t.unshift(x)}function h(u,d){t.length>1&&t.sort(u||nv),i.length>1&&i.sort(d||ym),s.length>1&&s.sort(d||ym)}function f(){for(let u=e,d=n.length;u<d;u++){let _=n[u];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function iv(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new vm,n.set(i,[o])):s>=r.length?(o=new vm,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function sv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new V,color:new _t};break;case"SpotLight":t={position:new V,direction:new V,color:new _t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new _t,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new _t,groundColor:new _t};break;case"RectAreaLight":t={color:new _t,position:new V,halfWidth:new V,halfHeight:new V};break}return n[e.id]=t,t}}}function rv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var ov=0;function av(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function lv(n){let e=new sv,t=rv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new V,r=new Bt,o=new Bt;function a(c){let h=0,f=0,u=0,d=0,_=0,y=0,p=0,m=0,x=0,A=0,S=0,w=0,v=0,g=0,M=0,O=0;c.sort(av);for(let X=0,q=c.length;X<q;X++){let k=c[X],T=k.color,R=k.intensity,U=k.distance,I=null;if(k.shadow&&k.shadow.map&&(k.shadow.map.texture.format===Mr?I=k.shadow.map.texture:I=k.shadow.map.depthTexture||k.shadow.map.texture),k.isAmbientLight)h+=T.r*R,f+=T.g*R,u+=T.b*R;else if(k.isSunLight){let L=e.get(k);if(L.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let D=k.shadow,N=t.get(k);N.shadowIntensity=D.intensity,N.shadowBias=D.bias,N.shadowNormalBias=D.normalBias,N.shadowRadius=D.radius,N.shadowMapSize.copy(D.mapSize).multiply(D.getFrameExtents()),i.sunShadow[_]=N,i.sunShadowMap[_]=I;let G=D.getViewportCount();for(let K=0;K<G;K++)i.sunShadowMatrix[y+K]=D.getMatrix(K),i.sunShadowCascade[y+K]=D._cascadeData[K];y+=G,_++}i.sun[d]=L,d++}else if(k.isDirectionalLight){let L=e.get(k);if(L.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let D=k.shadow,N=t.get(k);N.shadowIntensity=D.intensity,N.shadowBias=D.bias,N.shadowNormalBias=D.normalBias,N.shadowRadius=D.radius,N.shadowMapSize=D.mapSize,i.directionalShadow[p]=N,i.directionalShadowMap[p]=I,i.directionalShadowMatrix[p]=k.shadow.matrix,w++}i.directional[p]=L,p++}else if(k.isSpotLight){let L=e.get(k);L.position.setFromMatrixPosition(k.matrixWorld),L.color.copy(T).multiplyScalar(R),L.distance=U,L.coneCos=Math.cos(k.angle),L.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),L.decay=k.decay,i.spot[x]=L;let D=k.shadow;if(k.map&&(i.spotLightMap[M]=k.map,M++,D.updateMatrices(k),k.castShadow&&O++),i.spotLightMatrix[x]=D.matrix,k.castShadow){let N=t.get(k);N.shadowIntensity=D.intensity,N.shadowBias=D.bias,N.shadowNormalBias=D.normalBias,N.shadowRadius=D.radius,N.shadowMapSize=D.mapSize,i.spotShadow[x]=N,i.spotShadowMap[x]=I,g++}x++}else if(k.isRectAreaLight){let L=e.get(k);L.color.copy(T).multiplyScalar(R),L.halfWidth.set(k.width*.5,0,0),L.halfHeight.set(0,k.height*.5,0),i.rectArea[A]=L,A++}else if(k.isPointLight){let L=e.get(k);if(L.color.copy(k.color).multiplyScalar(k.intensity),L.distance=k.distance,L.decay=k.decay,k.castShadow){let D=k.shadow,N=t.get(k);N.shadowIntensity=D.intensity,N.shadowBias=D.bias,N.shadowNormalBias=D.normalBias,N.shadowRadius=D.radius,N.shadowMapSize=D.mapSize,N.shadowCameraNear=D.camera.near,N.shadowCameraFar=D.camera.far,i.pointShadow[m]=N,i.pointShadowMap[m]=I,i.pointShadowMatrix[m]=k.shadow.matrix,v++}i.point[m]=L,m++}else if(k.isHemisphereLight){let L=e.get(k);L.skyColor.copy(k.color).multiplyScalar(R),L.groundColor.copy(k.groundColor).multiplyScalar(R),i.hemi[S]=L,S++}}A>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ke.LTC_FLOAT_1,i.rectAreaLTC2=ke.LTC_FLOAT_2):(i.rectAreaLTC1=ke.LTC_HALF_1,i.rectAreaLTC2=ke.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let P=i.hash;(P.sunLength!==d||P.directionalLength!==p||P.pointLength!==m||P.spotLength!==x||P.rectAreaLength!==A||P.hemiLength!==S||P.numSunShadows!==_||P.numDirectionalShadows!==w||P.numPointShadows!==v||P.numSpotShadows!==g||P.numSpotMaps!==M)&&(i.sun.length=d,i.directional.length=p,i.spot.length=x,i.rectArea.length=A,i.point.length=m,i.hemi.length=S,i.sunShadow.length=_,i.sunShadowMap.length=_,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=v,i.pointShadowMap.length=v,i.pointShadowMatrix.length=v,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+M-O,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=O,P.sunLength=d,P.directionalLength=p,P.pointLength=m,P.spotLength=x,P.rectAreaLength=A,P.hemiLength=S,P.numSunShadows=_,P.numDirectionalShadows=w,P.numPointShadows=v,P.numSpotShadows=g,P.numSpotMaps=M,i.version=ov++)}function l(c,h){let f=0,u=0,d=0,_=0,y=0,p=0,m=h.matrixWorldInverse;for(let x=0,A=c.length;x<A;x++){let S=c[x];if(S.isSunLight){let w=i.sun[f];w.direction.setFromMatrixPosition(S.matrixWorld),w.direction.transformDirection(m),f++}else if(S.isDirectionalLight){let w=i.directional[u];w.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),u++}else if(S.isSpotLight){let w=i.spot[_];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),_++}else if(S.isRectAreaLight){let w=i.rectArea[y];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(m),o.identity(),r.copy(S.matrixWorld),r.premultiply(m),o.extractRotation(r),w.halfWidth.set(S.width*.5,0,0),w.halfHeight.set(0,S.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),y++}else if(S.isPointLight){let w=i.point[d];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(m),d++}else if(S.isHemisphereLight){let w=i.hemi[p];w.direction.setFromMatrixPosition(S.matrixWorld),w.direction.transformDirection(m),p++}}}return{setup:a,setupView:l,state:i}}function Mm(n){let e=new lv(n),t=[],i=[],s=[];function r(f){h.camera=f,t.length=0,i.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):t.push(f)}function a(f){i.push(f)}function l(){e.setup(t),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function cv(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Mm(n),e.set(s,[a])):r>=o.length?(a=new Mm(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var hv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fv=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,uv=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],dv=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],Sm=new Bt,rl=new V,Ou=new V;function pv(n,e,t){let i=new cr,s=new me,r=new me,o=new ln,a=new Fc,l=new Oc,c={},h=t.maxTextureSize,f={[xr]:ti,[ti]:xr,[mn]:mn},u=new ki({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new me},radius:{value:4}},vertexShader:hv,fragmentShader:fv}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let _=new sn;_.setAttribute("position",new Wn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new rn(_,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Or;let m=this.type;this.render=function(v,g,M){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||v.length===0)return;this.type===fp&&(xt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Or);let O=n.getRenderTarget(),P=n.getActiveCubeFace(),X=n.getActiveMipmapLevel(),q=n.state;q.setBlending(Br),q.buffers.depth.getReversed()===!0?q.buffers.color.setClear(0,0,0,0):q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);let k=m!==this.type;k&&g.traverse(function(T){T.material&&(Array.isArray(T.material)?T.material.forEach(R=>R.needsUpdate=!0):T.material.needsUpdate=!0)});for(let T=0,R=v.length;T<R;T++){let U=v[T],I=U.shadow;if(I===void 0){xt("WebGLShadowMap:",U,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;s.copy(I.mapSize);let L=I.getFrameExtents();s.multiply(L),r.copy(I.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/L.x),s.x=r.x*L.x,I.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/L.y),s.y=r.y*L.y,I.mapSize.y=r.y));let D=n.state.buffers.depth.getReversed();if(I.camera._reversedDepth=D,I.map===null||k===!0){if(I.map!==null&&(I.map.depthTexture!==null&&(I.map.depthTexture.dispose(),I.map.depthTexture=null),I.map.dispose()),this.type===Bo){if(U.isPointLight){xt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}I.map=new Pi(s.x,s.y,{format:Mr,type:as,minFilter:mi,magFilter:mi,generateMipmaps:!1}),I.map.texture.name=U.name+".shadowMap",I.map.depthTexture=new Ys(s.x,s.y,Ni),I.map.depthTexture.name=U.name+".shadowMapDepth",I.map.depthTexture.format=Es,I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=yn,I.map.depthTexture.magFilter=yn}else U.isPointLight?(I.map=new al(s.x),I.map.depthTexture=new La(s.x,os)):(I.map=new Pi(s.x,s.y),I.map.depthTexture=new Ys(s.x,s.y,os)),I.map.depthTexture.name=U.name+".shadowMap",I.map.depthTexture.format=Es,this.type===Or?(I.map.depthTexture.compareFunction=D?Su:Mu,I.map.depthTexture.minFilter=mi,I.map.depthTexture.magFilter=mi):(I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=yn,I.map.depthTexture.magFilter=yn);I.camera.updateProjectionMatrix()}I.map.isWebGLCubeRenderTarget!==!0&&(I.map.width!==s.x||I.map.height!==s.y)&&I.map.setSize(s.x,s.y);let N=I.map.isWebGLCubeRenderTarget?6:I.getViewportCount();U.isPointLight!==!0&&I.updateMatrices(U,M);let G=(I.camera.layers.mask&4294967294)!==0?I.camera.layers:M.layers;for(let K=0;K<N;K++){let ie=I.getCamera(K);if(U.isPointLight){let B=I.camera,j=I.matrix,oe=U.distance||B.far;oe!==B.far&&(B.far=oe,B.updateProjectionMatrix()),rl.setFromMatrixPosition(U.matrixWorld),B.position.copy(rl),Ou.copy(B.position),Ou.add(uv[K]),B.up.copy(dv[K]),B.lookAt(Ou),B.updateMatrixWorld(),j.makeTranslation(-rl.x,-rl.y,-rl.z),Sm.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),I._frustum.setFromProjectionMatrix(Sm,B.coordinateSystem,B.reversedDepth)}if(I.map.isWebGLCubeRenderTarget)n.setRenderTarget(I.map,K),n.clear();else{K===0&&(n.setRenderTarget(I.map),n.clear());let B=I.getViewport(K);o.set(r.x*B.x,r.y*B.y,r.x*B.z,r.y*B.w),q.viewport(o)}i=I.getFrustum(K),S(g,M,ie,U,G,this.type)}I.isPointLightShadow!==!0&&this.type===Bo&&x(I,M),I.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(O,P,X)};function x(v,g){let M=e.update(y);u.defines.VSM_SAMPLES!==v.blurSamples&&(u.defines.VSM_SAMPLES=v.blurSamples,d.defines.VSM_SAMPLES=v.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),v.mapPass===null?v.mapPass=new Pi(s.x,s.y,{format:Mr,type:as}):(v.mapPass.width!==v.map.width||v.mapPass.height!==v.map.height)&&v.mapPass.setSize(v.map.width,v.map.height),u.uniforms.shadow_pass.value=v.map.depthTexture,u.uniforms.resolution.value.set(v.map.width,v.map.height),u.uniforms.radius.value=v.radius,n.setRenderTarget(v.mapPass),n.clear(),n.renderBufferDirect(g,null,M,u,y,null),d.uniforms.shadow_pass.value=v.mapPass.texture,d.uniforms.resolution.value.set(v.map.width,v.map.height),d.uniforms.radius.value=v.radius,n.setRenderTarget(v.map),n.clear(),n.renderBufferDirect(g,null,M,d,y,null)}function A(v,g,M,O){let P=null,X=M.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(X!==void 0)P=X;else if(P=M.isPointLight===!0?l:a,n.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let q=P.uuid,k=g.uuid,T=c[q];T===void 0&&(T={},c[q]=T);let R=T[k];R===void 0&&(R=P.clone(),T[k]=R,g.addEventListener("dispose",w)),P=R}if(P.visible=g.visible,P.wireframe=g.wireframe,O===Bo?P.side=g.shadowSide!==null?g.shadowSide:g.side:P.side=g.shadowSide!==null?g.shadowSide:f[g.side],P.alphaMap=g.alphaMap,P.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,P.map=g.map,P.clipShadows=g.clipShadows,P.clippingPlanes=g.clippingPlanes,P.clipIntersection=g.clipIntersection,P.displacementMap=g.displacementMap,P.displacementScale=g.displacementScale,P.displacementBias=g.displacementBias,P.wireframeLinewidth=g.wireframeLinewidth,P.linewidth=g.linewidth,M.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let q=n.properties.get(P);q.light=M}return P}function S(v,g,M,O,P,X){if(v.visible===!1)return;if(v.layers.test(P)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&X===Bo)&&(!v.frustumCulled||v.intersectsFrustum(i))){v.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,v.matrixWorld);let T=e.update(v),R=v.material;if(Array.isArray(R)){let U=T.groups;for(let I=0,L=U.length;I<L;I++){let D=U[I],N=R[D.materialIndex];if(N&&N.visible){let G=A(v,N,O,X);v.onBeforeShadow(n,v,g,M,T,G,D),n.renderBufferDirect(M,null,T,G,v,D),v.onAfterShadow(n,v,g,M,T,G,D)}}}else if(R.visible){let U=A(v,R,O,X);v.onBeforeShadow(n,v,g,M,T,U,null),n.renderBufferDirect(M,null,T,U,v,null),v.onAfterShadow(n,v,g,M,T,U,null)}}let k=v.children;for(let T=0,R=k.length;T<R;T++)S(k[T],g,M,O,P,X)}function w(v){v.target.removeEventListener("dispose",w);for(let M in c){let O=c[M],P=v.target.uuid;P in O&&(O[P].dispose(),delete O[P])}}}function mv(n,e){function t(){let W=!1,ce=new ln,ye=null,Re=new ln(0,0,0,0);return{setMask:function(Oe){ye!==Oe&&!W&&(n.colorMask(Oe,Oe,Oe,Oe),ye=Oe)},setLocked:function(Oe){W=Oe},setClear:function(Oe,He,lt,_e,St){St===!0&&(Oe*=_e,He*=_e,lt*=_e),ce.set(Oe,He,lt,_e),Re.equals(ce)===!1&&(n.clearColor(Oe,He,lt,_e),Re.copy(ce))},reset:function(){W=!1,ye=null,Re.set(-1,0,0,0)}}}function i(){let W=!1,ce=!1,ye=null,Re=null,Oe=null;return{setReversed:function(He){if(ce!==He){let lt=e.get("EXT_clip_control");He?lt.clipControlEXT(lt.LOWER_LEFT_EXT,lt.ZERO_TO_ONE_EXT):lt.clipControlEXT(lt.LOWER_LEFT_EXT,lt.NEGATIVE_ONE_TO_ONE_EXT),ce=He;let _e=Oe;Oe=null,this.setClear(_e)}},getReversed:function(){return ce},setTest:function(He){He?ae(n.DEPTH_TEST):Pe(n.DEPTH_TEST)},setMask:function(He){ye!==He&&!W&&(n.depthMask(He),ye=He)},setFunc:function(He){if(ce&&(He=Wp[He]),Re!==He){switch(He){case mc:n.depthFunc(n.NEVER);break;case gc:n.depthFunc(n.ALWAYS);break;case _c:n.depthFunc(n.LESS);break;case bo:n.depthFunc(n.LEQUAL);break;case xc:n.depthFunc(n.EQUAL);break;case yc:n.depthFunc(n.GEQUAL);break;case vc:n.depthFunc(n.GREATER);break;case Mc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Re=He}},setLocked:function(He){W=He},setClear:function(He){Oe!==He&&(Oe=He,ce&&(He=1-He),n.clearDepth(He))},reset:function(){W=!1,ye=null,Re=null,Oe=null,ce=!1}}}function s(){let W=!1,ce=null,ye=null,Re=null,Oe=null,He=null,lt=null,_e=null,St=null;return{setTest:function(Ke){W||(Ke?ae(n.STENCIL_TEST):Pe(n.STENCIL_TEST))},setMask:function(Ke){ce!==Ke&&!W&&(n.stencilMask(Ke),ce=Ke)},setFunc:function(Ke,ze,wt){(ye!==Ke||Re!==ze||Oe!==wt)&&(n.stencilFunc(Ke,ze,wt),ye=Ke,Re=ze,Oe=wt)},setOp:function(Ke,ze,wt){(He!==Ke||lt!==ze||_e!==wt)&&(n.stencilOp(Ke,ze,wt),He=Ke,lt=ze,_e=wt)},setLocked:function(Ke){W=Ke},setClear:function(Ke){St!==Ke&&(n.clearStencil(Ke),St=Ke)},reset:function(){W=!1,ce=null,ye=null,Re=null,Oe=null,He=null,lt=null,_e=null,St=null}}}let r=new t,o=new i,a=new s,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,_=[],y=null,p=!1,m=null,x=null,A=null,S=null,w=null,v=null,g=null,M=new _t(0,0,0),O=0,P=!1,X=null,q=null,k=null,T=null,R=null,U=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),I=!1,L=0,D=n.getParameter(n.VERSION);D.indexOf("WebGL")!==-1?(L=parseFloat(/^WebGL (\d)/.exec(D)[1]),I=L>=1):D.indexOf("OpenGL ES")!==-1&&(L=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),I=L>=2);let N=null,G={},K=n.getParameter(n.SCISSOR_BOX),ie=n.getParameter(n.VIEWPORT),B=new ln().fromArray(K),j=new ln().fromArray(ie);function oe(W,ce,ye,Re){let Oe=new Uint8Array(4),He=n.createTexture();n.bindTexture(W,He),n.texParameteri(W,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(W,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let lt=0;lt<ye;lt++)W===n.TEXTURE_3D||W===n.TEXTURE_2D_ARRAY?n.texImage3D(ce,0,n.RGBA,1,1,Re,0,n.RGBA,n.UNSIGNED_BYTE,Oe):n.texImage2D(ce+lt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Oe);return He}let fe={};fe[n.TEXTURE_2D]=oe(n.TEXTURE_2D,n.TEXTURE_2D,1),fe[n.TEXTURE_CUBE_MAP]=oe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),fe[n.TEXTURE_2D_ARRAY]=oe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),fe[n.TEXTURE_3D]=oe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ae(n.DEPTH_TEST),o.setFunc(bo),Ae(!1),dt(nu),ae(n.CULL_FACE),ge(Br);function ae(W){h[W]!==!0&&(n.enable(W),h[W]=!0)}function Pe(W){h[W]!==!1&&(n.disable(W),h[W]=!1)}function Ge(W,ce){return W===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===ce&&u[n.READ_FRAMEBUFFER]===ce?!1:(n.bindFramebuffer(n.FRAMEBUFFER,ce),u[n.DRAW_FRAMEBUFFER]=ce,u[n.READ_FRAMEBUFFER]=ce,!0):u[W]===ce?!1:(n.bindFramebuffer(W,ce),u[W]=ce,!0)}function Te(W){return W===n.FRAMEBUFFER&&(W=n.DRAW_FRAMEBUFFER),u[W]||null}function qe(W,ce){let ye=_,Re=!1;if(W){ye=d.get(ce),ye===void 0&&(ye=[],d.set(ce,ye));let Oe=W.textures;if(ye.length!==Oe.length||ye[0]!==n.COLOR_ATTACHMENT0){for(let He=0,lt=Oe.length;He<lt;He++)ye[He]=n.COLOR_ATTACHMENT0+He;ye.length=Oe.length,Re=!0}}else ye[0]!==n.BACK&&(ye[0]=n.BACK,Re=!0);Re&&n.drawBuffers(ye)}function Ee(W){return y!==W?(n.useProgram(W),y=W,!0):!1}let ee={[Hr]:n.FUNC_ADD,[dp]:n.FUNC_SUBTRACT,[pp]:n.FUNC_REVERSE_SUBTRACT};ee[mp]=n.MIN,ee[gp]=n.MAX;let ue={[_p]:n.ZERO,[xp]:n.ONE,[yp]:n.SRC_COLOR,[ru]:n.SRC_ALPHA,[wp]:n.SRC_ALPHA_SATURATE,[bp]:n.DST_COLOR,[Mp]:n.DST_ALPHA,[vp]:n.ONE_MINUS_SRC_COLOR,[ou]:n.ONE_MINUS_SRC_ALPHA,[Ep]:n.ONE_MINUS_DST_COLOR,[Sp]:n.ONE_MINUS_DST_ALPHA,[Tp]:n.CONSTANT_COLOR,[Ap]:n.ONE_MINUS_CONSTANT_COLOR,[Rp]:n.CONSTANT_ALPHA,[Cp]:n.ONE_MINUS_CONSTANT_ALPHA};function ge(W,ce,ye,Re,Oe,He,lt,_e,St,Ke){if(W===Br){p===!0&&(Pe(n.BLEND),p=!1);return}if(p===!1&&(ae(n.BLEND),p=!0),W!==up){if(W!==m||Ke!==P){if((x!==Hr||w!==Hr)&&(n.blendEquation(n.FUNC_ADD),x=Hr,w=Hr),Ke)switch(W){case yr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case zr:n.blendFunc(n.ONE,n.ONE);break;case iu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case su:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ft("WebGLState: Invalid blending: ",W);break}else switch(W){case yr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case zr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case iu:ft("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case su:ft("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ft("WebGLState: Invalid blending: ",W);break}A=null,S=null,v=null,g=null,M.set(0,0,0),O=0,m=W,P=Ke}return}Oe=Oe||ce,He=He||ye,lt=lt||Re,(ce!==x||Oe!==w)&&(n.blendEquationSeparate(ee[ce],ee[Oe]),x=ce,w=Oe),(ye!==A||Re!==S||He!==v||lt!==g)&&(n.blendFuncSeparate(ue[ye],ue[Re],ue[He],ue[lt]),A=ye,S=Re,v=He,g=lt),(_e.equals(M)===!1||St!==O)&&(n.blendColor(_e.r,_e.g,_e.b,St),M.copy(_e),O=St),m=W,P=!1}function We(W,ce){W.side===mn?Pe(n.CULL_FACE):ae(n.CULL_FACE);let ye=W.side===ti;ce&&(ye=!ye),Ae(ye),W.blending===yr&&W.transparent===!1?ge(Br):ge(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),o.setFunc(W.depthFunc),o.setTest(W.depthTest),o.setMask(W.depthWrite),r.setMask(W.colorWrite);let Re=W.stencilWrite;a.setTest(Re),Re&&(a.setMask(W.stencilWriteMask),a.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),a.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),Rt(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?ae(n.SAMPLE_ALPHA_TO_COVERAGE):Pe(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ae(W){X!==W&&(W?n.frontFace(n.CW):n.frontFace(n.CCW),X=W)}function dt(W){W!==cp?(ae(n.CULL_FACE),W!==q&&(W===nu?n.cullFace(n.BACK):W===hp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Pe(n.CULL_FACE),q=W}function $e(W){W!==k&&(I&&n.lineWidth(W),k=W)}function Rt(W,ce,ye){W?(ae(n.POLYGON_OFFSET_FILL),(T!==ce||R!==ye)&&(T=ce,R=ye,o.getReversed()&&(ce=-ce,ye=-ye),n.polygonOffset(ce,ye))):Pe(n.POLYGON_OFFSET_FILL)}function Nt(W){W?ae(n.SCISSOR_TEST):Pe(n.SCISSOR_TEST)}function zt(W){W===void 0&&(W=n.TEXTURE0+U-1),N!==W&&(n.activeTexture(W),N=W)}function Z(W,ce,ye){ye===void 0&&(N===null?ye=n.TEXTURE0+U-1:ye=N);let Re=G[ye];Re===void 0&&(Re={type:void 0,texture:void 0},G[ye]=Re),(Re.type!==W||Re.texture!==ce)&&(N!==ye&&(n.activeTexture(ye),N=ye),n.bindTexture(W,ce||fe[W]),Re.type=W,Re.texture=ce)}function vn(){let W=G[N];W!==void 0&&W.type!==void 0&&(n.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function It(){try{n.compressedTexImage2D(...arguments)}catch(W){ft("WebGLState:",W)}}function jt(){try{n.compressedTexImage3D(...arguments)}catch(W){ft("WebGLState:",W)}}function Ce(){try{n.texSubImage2D(...arguments)}catch(W){ft("WebGLState:",W)}}function Zt(){try{n.texSubImage3D(...arguments)}catch(W){ft("WebGLState:",W)}}function at(){try{n.compressedTexSubImage2D(...arguments)}catch(W){ft("WebGLState:",W)}}function pt(){try{n.compressedTexSubImage3D(...arguments)}catch(W){ft("WebGLState:",W)}}function F(){try{n.texStorage2D(...arguments)}catch(W){ft("WebGLState:",W)}}function b(){try{n.texStorage3D(...arguments)}catch(W){ft("WebGLState:",W)}}function ne(){try{n.texImage2D(...arguments)}catch(W){ft("WebGLState:",W)}}function ve(){try{n.texImage3D(...arguments)}catch(W){ft("WebGLState:",W)}}function pe(W){return f[W]!==void 0?f[W]:n.getParameter(W)}function Ie(W,ce){f[W]!==ce&&(n.pixelStorei(W,ce),f[W]=ce)}function Fe(W){B.equals(W)===!1&&(n.scissor(W.x,W.y,W.z,W.w),B.copy(W))}function de(W){j.equals(W)===!1&&(n.viewport(W.x,W.y,W.z,W.w),j.copy(W))}function he(W,ce){let ye=c.get(ce);ye===void 0&&(ye=new WeakMap,c.set(ce,ye));let Re=ye.get(W);Re===void 0&&(Re=n.getUniformBlockIndex(ce,W.name),n.uniformBlockBinding(ce,Re,Re),ye.set(W,Re))}function Le(W,ce,ye){let Oe=c.get(ce).get(W);l[Oe]!==ye&&(n.bindBufferBase(n.UNIFORM_BUFFER,Oe,ye),l[Oe]=ye)}function Xe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},f={},N=null,G={},u={},l={},d=new WeakMap,_=[],y=null,p=!1,m=null,x=null,A=null,S=null,w=null,v=null,g=null,M=new _t(0,0,0),O=0,P=!1,X=null,q=null,k=null,T=null,R=null,B.set(0,0,n.canvas.width,n.canvas.height),j.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ae,disable:Pe,bindFramebuffer:Ge,getBoundFramebuffer:Te,drawBuffers:qe,useProgram:Ee,setBlending:ge,setMaterial:We,setFlipSided:Ae,setCullFace:dt,setLineWidth:$e,setPolygonOffset:Rt,setScissorTest:Nt,activeTexture:zt,bindTexture:Z,unbindTexture:vn,compressedTexImage2D:It,compressedTexImage3D:jt,texImage2D:ne,texImage3D:ve,pixelStorei:Ie,getParameter:pe,updateUBOMapping:he,uniformBlockBinding:Le,texStorage2D:F,texStorage3D:b,texSubImage2D:Ce,texSubImage3D:Zt,compressedTexSubImage2D:at,compressedTexSubImage3D:pt,scissor:Fe,viewport:de,reset:Xe}}function gv(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new me,h=new WeakMap,f=new Set,u,d=new WeakMap,_=new Set,y=new FinalizationRegistry(F=>_.delete(F)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(F,b){return p?new OffscreenCanvas(F,b):Sa("canvas")}function x(F,b,ne){let ve=1,pe=pt(F);if((pe.width>ne||pe.height>ne)&&(ve=ne/Math.max(pe.width,pe.height)),ve<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let Ie=Math.floor(ve*pe.width),Fe=Math.floor(ve*pe.height);u===void 0&&(u=m(Ie,Fe));let de=b?m(Ie,Fe):u;return de.width=Ie,de.height=Fe,de.getContext("2d").drawImage(F,0,0,Ie,Fe),xt("WebGLRenderer: Texture has been resized from ("+pe.width+"x"+pe.height+") to ("+Ie+"x"+Fe+")."),de}else return"data"in F&&xt("WebGLRenderer: Image in DataTexture is too big ("+pe.width+"x"+pe.height+")."),F;return F}function A(F){return F.type===Ni&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:F.generateMipmaps}function S(F){n.generateMipmap(F)}function w(F){return F.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?n.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(F,b,ne,ve,pe,Ie=!1){if(F!==null){if(n[F]!==void 0)return n[F];xt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let Fe;ve&&(Fe=e.get("EXT_texture_norm16"),Fe||xt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let de=b;if(b===n.RED&&(ne===n.FLOAT&&(de=n.R32F),ne===n.HALF_FLOAT&&(de=n.R16F),ne===n.UNSIGNED_BYTE&&(de=n.R8),ne===n.UNSIGNED_SHORT&&Fe&&(de=Fe.R16_EXT),ne===n.SHORT&&Fe&&(de=Fe.R16_SNORM_EXT)),b===n.RED_INTEGER&&(ne===n.UNSIGNED_BYTE&&(de=n.R8UI),ne===n.UNSIGNED_SHORT&&(de=n.R16UI),ne===n.UNSIGNED_INT&&(de=n.R32UI),ne===n.BYTE&&(de=n.R8I),ne===n.SHORT&&(de=n.R16I),ne===n.INT&&(de=n.R32I)),b===n.RG&&(ne===n.FLOAT&&(de=n.RG32F),ne===n.HALF_FLOAT&&(de=n.RG16F),ne===n.UNSIGNED_BYTE&&(de=n.RG8),ne===n.UNSIGNED_SHORT&&Fe&&(de=Fe.RG16_EXT),ne===n.SHORT&&Fe&&(de=Fe.RG16_SNORM_EXT)),b===n.RG_INTEGER&&(ne===n.UNSIGNED_BYTE&&(de=n.RG8UI),ne===n.UNSIGNED_SHORT&&(de=n.RG16UI),ne===n.UNSIGNED_INT&&(de=n.RG32UI),ne===n.BYTE&&(de=n.RG8I),ne===n.SHORT&&(de=n.RG16I),ne===n.INT&&(de=n.RG32I)),b===n.RGB_INTEGER&&(ne===n.UNSIGNED_BYTE&&(de=n.RGB8UI),ne===n.UNSIGNED_SHORT&&(de=n.RGB16UI),ne===n.UNSIGNED_INT&&(de=n.RGB32UI),ne===n.BYTE&&(de=n.RGB8I),ne===n.SHORT&&(de=n.RGB16I),ne===n.INT&&(de=n.RGB32I)),b===n.RGBA_INTEGER&&(ne===n.UNSIGNED_BYTE&&(de=n.RGBA8UI),ne===n.UNSIGNED_SHORT&&(de=n.RGBA16UI),ne===n.UNSIGNED_INT&&(de=n.RGBA32UI),ne===n.BYTE&&(de=n.RGBA8I),ne===n.SHORT&&(de=n.RGBA16I),ne===n.INT&&(de=n.RGBA32I)),b===n.RGB&&(ne===n.UNSIGNED_SHORT&&Fe&&(de=Fe.RGB16_EXT),ne===n.SHORT&&Fe&&(de=Fe.RGB16_SNORM_EXT),ne===n.UNSIGNED_INT_5_9_9_9_REV&&(de=n.RGB9_E5),ne===n.UNSIGNED_INT_10F_11F_11F_REV&&(de=n.R11F_G11F_B10F)),b===n.RGBA){let he=Ie?Ma:Ht.getTransfer(pe);ne===n.FLOAT&&(de=n.RGBA32F),ne===n.HALF_FLOAT&&(de=n.RGBA16F),ne===n.UNSIGNED_BYTE&&(de=he===$t?n.SRGB8_ALPHA8:n.RGBA8),ne===n.UNSIGNED_SHORT&&Fe&&(de=Fe.RGBA16_EXT),ne===n.SHORT&&Fe&&(de=Fe.RGBA16_SNORM_EXT),ne===n.UNSIGNED_SHORT_4_4_4_4&&(de=n.RGBA4),ne===n.UNSIGNED_SHORT_5_5_5_1&&(de=n.RGB5_A1)}return(de===n.R16F||de===n.R32F||de===n.RG16F||de===n.RG32F||de===n.RGBA16F||de===n.RGBA32F)&&e.get("EXT_color_buffer_float"),de}function g(F,b){let ne;return F?b===null||b===os||b===Vr?ne=n.DEPTH24_STENCIL8:b===Ni?ne=n.DEPTH32F_STENCIL8:b===zo&&(ne=n.DEPTH24_STENCIL8,xt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===os||b===Vr?ne=n.DEPTH_COMPONENT24:b===Ni?ne=n.DEPTH_COMPONENT32F:b===zo&&(ne=n.DEPTH_COMPONENT16),ne}function M(F,b){return A(F)===!0||F.isFramebufferTexture&&F.minFilter!==yn&&F.minFilter!==mi?Math.log2(Math.max(b.width,b.height))+1:F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?b.mipmaps.length:1}function O(F){let b=new WeakRef(F);i.get(F).__ref=b,_.add(b),y.register(F,b,b)}function P(F){let b=i.get(F).__ref;b!==void 0&&(_.delete(b),y.unregister(b))}function X(F){k(F.target)}function q(F){T(F.target)}function k(F){F.removeEventListener("dispose",X),P(F),U(F),F.isVideoTexture&&h.delete(F),F.isHTMLTexture&&f.delete(F)}function T(F){F.removeEventListener("dispose",q),P(F),L(F)}function R(){for(let F of _){let b=F.deref();b!==void 0&&(b.isRenderTarget===!0?T(b):k(b))}_.clear(),f.clear()}function U(F){let b=i.get(F);if(b.__webglInit===void 0)return;let ne=F.source,ve=d.get(ne);if(ve){let pe=ve[b.__cacheKey];pe.usedTimes--,pe.usedTimes===0&&I(F),Object.keys(ve).length===0&&d.delete(ne)}i.remove(F)}function I(F){let b=i.get(F);n.deleteTexture(b.__webglTexture);let ne=F.source,ve=d.get(ne);delete ve[b.__cacheKey],o.memory.textures--}function L(F){let b=i.get(F);b.__depthDisposeCallback&&b.__depthDisposeCallback();let ne=F.depthTexture;if(ne&&ne.renderTarget===F&&k(ne),F.isWebGLCubeRenderTarget)for(let pe=0;pe<6;pe++){if(Array.isArray(b.__webglFramebuffer[pe]))for(let Ie=0;Ie<b.__webglFramebuffer[pe].length;Ie++)n.deleteFramebuffer(b.__webglFramebuffer[pe][Ie]);else n.deleteFramebuffer(b.__webglFramebuffer[pe]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[pe])}else{if(Array.isArray(b.__webglFramebuffer))for(let pe=0;pe<b.__webglFramebuffer.length;pe++)n.deleteFramebuffer(b.__webglFramebuffer[pe]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let pe=0;pe<b.__webglColorRenderbuffer.length;pe++)b.__webglColorRenderbuffer[pe]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[pe]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let ve=F.textures;for(let pe=0,Ie=ve.length;pe<Ie;pe++){let Fe=i.get(ve[pe]);Fe.__webglTexture&&(n.deleteTexture(Fe.__webglTexture),o.memory.textures--),i.remove(ve[pe])}i.remove(F)}let D=0;function N(){D=0}function G(){return D}function K(F){D=F}function ie(){let F=D;return F>=s.maxTextures&&xt("WebGLTextures: Trying to use "+(F+1)+" texture units while this GPU supports only "+s.maxTextures),D+=1,F}function B(F){let b=[];return b.push(F.wrapS),b.push(F.wrapT),b.push(F.wrapR||0),b.push(F.magFilter),b.push(F.minFilter),b.push(F.anisotropy),b.push(F.internalFormat),b.push(F.format),b.push(F.type),b.push(F.generateMipmaps),b.push(F.mipmapsAutoUpdate),b.push(F.premultiplyAlpha),b.push(F.flipY),b.push(F.unpackAlignment),b.push(F.colorSpace),b.join()}function j(F,b){let ne=i.get(F);if(F.isVideoTexture&&Zt(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&ne.__version!==F.version){let ve=F.image;if(ve===null)xt("WebGLRenderer: Texture marked for update but no image data found.");else if(ve.complete===!1)xt("WebGLRenderer: Texture marked for update but image is incomplete");else{ge(ne,F,b);return}}else F.isExternalTexture&&(ne.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,ne.__webglTexture,n.TEXTURE0+b)}function oe(F,b){let ne=i.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&ne.__version!==F.version){ge(ne,F,b);return}else F.isExternalTexture&&(ne.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,ne.__webglTexture,n.TEXTURE0+b)}function fe(F,b){let ne=i.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&ne.__version!==F.version){ge(ne,F,b);return}t.bindTexture(n.TEXTURE_3D,ne.__webglTexture,n.TEXTURE0+b)}function ae(F,b){let ne=i.get(F);if(F.version>0&&ne.__version!==F.version){We(ne,F,b);return}t.bindTexture(n.TEXTURE_CUBE_MAP,ne.__webglTexture,n.TEXTURE0+b)}let Pe={[qs]:n.REPEAT,[Ss]:n.CLAMP_TO_EDGE,[Sc]:n.MIRRORED_REPEAT},Ge={[yn]:n.NEAREST,[Kc]:n.NEAREST_MIPMAP_NEAREST,[pu]:n.NEAREST_MIPMAP_LINEAR,[mi]:n.LINEAR,[Lp]:n.LINEAR_MIPMAP_NEAREST,[Gr]:n.LINEAR_MIPMAP_LINEAR},Te={[Fp]:n.NEVER,[bu]:n.ALWAYS,[Op]:n.LESS,[Mu]:n.LEQUAL,[Bp]:n.EQUAL,[Su]:n.GEQUAL,[zp]:n.GREATER,[Hp]:n.NOTEQUAL};function qe(F,b){let ne=b.magFilter,ve=b.minFilter;if(b.type===Ni&&b.format!==Es&&b.format!==Ls&&e.has("OES_texture_float_linear")===!1&&((ne!==yn||ve!==yn&&ve!==Kc)&&Vi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),ne=yn,ve=ve!==yn&&ve!==mi&&b.mipmaps.length>0?Kc:yn),n.texParameteri(F,n.TEXTURE_WRAP_S,Pe[b.wrapS]),n.texParameteri(F,n.TEXTURE_WRAP_T,Pe[b.wrapT]),(F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY)&&n.texParameteri(F,n.TEXTURE_WRAP_R,Pe[b.wrapR]),n.texParameteri(F,n.TEXTURE_MAG_FILTER,Ge[ne]),n.texParameteri(F,n.TEXTURE_MIN_FILTER,Ge[ve]),b.compareFunction&&(n.texParameteri(F,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(F,n.TEXTURE_COMPARE_FUNC,Te[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===yn||b.minFilter!==pu&&b.minFilter!==Gr||b.type===Ni&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let pe=e.get("EXT_texture_filter_anisotropic");n.texParameterf(F,pe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function Ee(F,b){let ne=!1;F.__webglInit===void 0&&(F.__webglInit=!0,b.addEventListener("dispose",X),O(b));let ve=b.source,pe=d.get(ve);pe===void 0&&(pe={},d.set(ve,pe));let Ie=B(b);if(Ie!==F.__cacheKey){pe[Ie]===void 0&&(pe[Ie]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,ne=!0),pe[Ie].usedTimes++;let Fe=pe[F.__cacheKey];Fe!==void 0&&(pe[F.__cacheKey].usedTimes--,Fe.usedTimes===0&&I(b)),F.__cacheKey=Ie,F.__webglTexture=pe[Ie].texture}return ne}function ee(F,b,ne){return Math.floor(Math.floor(F/ne)/b)}function ue(F,b,ne,ve){let Ie=F.updateRanges;if(Ie.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,ne,ve,b.data);else{Ie.sort((Xe,W)=>Xe.start-W.start);let Fe=0;for(let Xe=1;Xe<Ie.length;Xe++){let W=Ie[Fe],ce=Ie[Xe],ye=W.start+W.count,Re=ee(ce.start,b.width,4),Oe=ee(W.start,b.width,4);ce.start<=ye+1&&Re===Oe&&ee(ce.start+ce.count-1,b.width,4)===Re?W.count=Math.max(W.count,ce.start+ce.count-W.start):(++Fe,Ie[Fe]=ce)}Ie.length=Fe+1;let de=t.getParameter(n.UNPACK_ROW_LENGTH),he=t.getParameter(n.UNPACK_SKIP_PIXELS),Le=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let Xe=0,W=Ie.length;Xe<W;Xe++){let ce=Ie[Xe],ye=Math.floor(ce.start/4),Re=Math.ceil(ce.count/4),Oe=ye%b.width,He=Math.floor(ye/b.width),lt=Re,_e=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Oe),t.pixelStorei(n.UNPACK_SKIP_ROWS,He),t.texSubImage2D(n.TEXTURE_2D,0,Oe,He,lt,_e,ne,ve,b.data)}F.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,de),t.pixelStorei(n.UNPACK_SKIP_PIXELS,he),t.pixelStorei(n.UNPACK_SKIP_ROWS,Le)}}function ge(F,b,ne){let ve=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ve=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ve=n.TEXTURE_3D);let pe=Ee(F,b),Ie=b.source;t.bindTexture(ve,F.__webglTexture,n.TEXTURE0+ne);let Fe=i.get(Ie);if(Ie.version!==Fe.__version||pe===!0){if(t.activeTexture(n.TEXTURE0+ne),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let _e=Ht.getPrimaries(Ht.workingColorSpace),St=b.colorSpace===Ks?null:Ht.getPrimaries(b.colorSpace),Ke=b.colorSpace===Ks||_e===St?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ke)}t.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment);let he=x(b.image,!1,s.maxTextureSize);he=at(b,he);let Le=r.convert(b.format,b.colorSpace),Xe=r.convert(b.type),W=v(b.internalFormat,Le,Xe,b.normalized,b.colorSpace,b.isVideoTexture);qe(ve,b);let ce,ye=b.mipmaps,Re=b.isVideoTexture!==!0,Oe=Fe.__version===void 0||pe===!0,He=Ie.dataReady,lt=M(b,he);if(b.isDepthTexture)W=g(b.format===Ls,b.type),Oe&&(Re?t.texStorage2D(n.TEXTURE_2D,1,W,he.width,he.height):t.texImage2D(n.TEXTURE_2D,0,W,he.width,he.height,0,Le,Xe,null));else if(b.isDataTexture)if(ye.length>0){Re&&Oe&&t.texStorage2D(n.TEXTURE_2D,lt,W,ye[0].width,ye[0].height);for(let _e=0,St=ye.length;_e<St;_e++)ce=ye[_e],Re?He&&t.texSubImage2D(n.TEXTURE_2D,_e,0,0,ce.width,ce.height,Le,Xe,ce.data):t.texImage2D(n.TEXTURE_2D,_e,W,ce.width,ce.height,0,Le,Xe,ce.data);b.generateMipmaps=!1}else Re?(Oe&&t.texStorage2D(n.TEXTURE_2D,lt,W,he.width,he.height),He&&ue(b,he,Le,Xe)):t.texImage2D(n.TEXTURE_2D,0,W,he.width,he.height,0,Le,Xe,he.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Re&&Oe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,lt,W,ye[0].width,ye[0].height,he.depth);for(let _e=0,St=ye.length;_e<St;_e++)if(ce=ye[_e],b.format!==ls)if(Le!==null)if(Re){if(He)if(b.layerUpdates.size>0){let Ke=Pu(ce.width,ce.height,b.format,b.type);for(let ze of b.layerUpdates){let wt=ce.data.subarray(ze*Ke/ce.data.BYTES_PER_ELEMENT,(ze+1)*Ke/ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,_e,0,0,ze,ce.width,ce.height,1,Le,wt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,_e,0,0,0,ce.width,ce.height,he.depth,Le,ce.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,_e,W,ce.width,ce.height,he.depth,0,ce.data,0,0);else xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Re?He&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,_e,0,0,0,ce.width,ce.height,he.depth,Le,Xe,ce.data):t.texImage3D(n.TEXTURE_2D_ARRAY,_e,W,ce.width,ce.height,he.depth,0,Le,Xe,ce.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{Re&&Oe&&t.texStorage2D(n.TEXTURE_2D,lt,W,ye[0].width,ye[0].height);for(let _e=0,St=ye.length;_e<St;_e++)ce=ye[_e],b.format!==ls?Le!==null?Re?He&&t.compressedTexSubImage2D(n.TEXTURE_2D,_e,0,0,ce.width,ce.height,Le,ce.data):t.compressedTexImage2D(n.TEXTURE_2D,_e,W,ce.width,ce.height,0,ce.data):xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Re?He&&t.texSubImage2D(n.TEXTURE_2D,_e,0,0,ce.width,ce.height,Le,Xe,ce.data):t.texImage2D(n.TEXTURE_2D,_e,W,ce.width,ce.height,0,Le,Xe,ce.data)}else if(b.isDataArrayTexture)if(Re){if(Oe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,lt,W,he.width,he.height,he.depth),He)if(b.layerUpdates.size>0){let _e=Pu(he.width,he.height,b.format,b.type);for(let St of b.layerUpdates){let Ke=he.data.subarray(St*_e/he.data.BYTES_PER_ELEMENT,(St+1)*_e/he.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,St,he.width,he.height,1,Le,Xe,Ke)}b.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,Le,Xe,he.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,W,he.width,he.height,he.depth,0,Le,Xe,he.data);else if(b.isData3DTexture)Re?(Oe&&t.texStorage3D(n.TEXTURE_3D,lt,W,he.width,he.height,he.depth),He&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,Le,Xe,he.data)):t.texImage3D(n.TEXTURE_3D,0,W,he.width,he.height,he.depth,0,Le,Xe,he.data);else if(b.isFramebufferTexture){if(Oe)if(Re)t.texStorage2D(n.TEXTURE_2D,lt,W,he.width,he.height);else{let _e=he.width,St=he.height;for(let Ke=0;Ke<lt;Ke++)t.texImage2D(n.TEXTURE_2D,Ke,W,_e,St,0,Le,Xe,null),_e>>=1,St>>=1}}else if(b.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let _e=n.canvas;if(_e.getAttribute("content")!=="drawable"&&_e.setAttribute("content","drawable"),he.hasAttribute("drawable")||he.setAttribute("drawable",""),he.parentNode!==_e){_e.appendChild(he),f.add(b),_e.onpaint=wt=>{let Mn=wt.changedElements;for(let ii of f)Mn.includes(ii.image)&&(ii.needsUpdate=!0)},_e.requestPaint();return}let St;try{St=_e.getElementImageDefaultSize(he)}catch(wt){if(wt.name!=="InvalidStateError")throw wt;_e.requestPaint();return}let Ke=Math.ceil(St.width),ze=Math.ceil(St.height);if(Ke===0||ze===0)return;(Oe||F.__width!==Ke||F.__height!==ze)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ke,ze,0,n.RGBA,n.UNSIGNED_BYTE,null),F.__width=Ke,F.__height=ze),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,he,{width:Ke,height:ze}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ye.length>0){if(Re&&Oe){let _e=pt(ye[0]);t.texStorage2D(n.TEXTURE_2D,lt,W,_e.width,_e.height)}for(let _e=0,St=ye.length;_e<St;_e++)ce=ye[_e],Re?He&&t.texSubImage2D(n.TEXTURE_2D,_e,0,0,Le,Xe,ce):t.texImage2D(n.TEXTURE_2D,_e,W,Le,Xe,ce);b.generateMipmaps=!1}else if(Re){if(Oe){let _e=pt(he);t.texStorage2D(n.TEXTURE_2D,lt,W,_e.width,_e.height)}He&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Le,Xe,he)}else t.texImage2D(n.TEXTURE_2D,0,W,Le,Xe,he);A(b)&&b.mipmapsAutoUpdate===!0&&S(ve),Fe.__version=Ie.version,b.onUpdate&&b.onUpdate(b)}F.__version=b.version}function We(F,b,ne){if(b.image.length!==6)return;let ve=Ee(F,b),pe=b.source;t.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+ne);let Ie=i.get(pe);if(pe.version!==Ie.__version||ve===!0){t.activeTexture(n.TEXTURE0+ne);let Fe=Ht.getPrimaries(Ht.workingColorSpace),de=b.colorSpace===Ks?null:Ht.getPrimaries(b.colorSpace),he=b.colorSpace===Ks||Fe===de?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);let Le=b.isCompressedTexture||b.image[0].isCompressedTexture,Xe=b.image[0]&&b.image[0].isDataTexture,W=[];for(let ze=0;ze<6;ze++)!Le&&!Xe?W[ze]=x(b.image[ze],!0,s.maxCubemapSize):W[ze]=Xe?b.image[ze].image:b.image[ze],W[ze]=at(b,W[ze]);let ce=W[0],ye=r.convert(b.format,b.colorSpace),Re=r.convert(b.type),Oe=v(b.internalFormat,ye,Re,b.normalized,b.colorSpace),He=b.isVideoTexture!==!0,lt=Ie.__version===void 0||ve===!0,_e=pe.dataReady,St=M(b,ce);qe(n.TEXTURE_CUBE_MAP,b);let Ke;if(b.isDepthTexture){if(Oe=g(b.format===Ls,b.type),lt)if(He)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Oe,ce.width,ce.height);else for(let ze=0;ze<6;ze++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,Oe,ce.width,ce.height,0,ye,Re,null)}else if(Le){He&&lt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,St,Oe,ce.width,ce.height);for(let ze=0;ze<6;ze++){Ke=W[ze].mipmaps;for(let wt=0;wt<Ke.length;wt++){let Mn=Ke[wt];b.format!==ls?ye!==null?He?_e&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ze,wt,0,0,Mn.width,Mn.height,ye,Mn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ze,wt,Oe,Mn.width,Mn.height,0,Mn.data):xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):He?_e&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ze,wt,0,0,Mn.width,Mn.height,ye,Re,Mn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ze,wt,Oe,Mn.width,Mn.height,0,ye,Re,Mn.data)}}}else{if(Ke=b.mipmaps,He&&lt){Ke.length>0&&St++;let ze=pt(W[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,St,Oe,ze.width,ze.height)}for(let ze=0;ze<6;ze++)if(Xe){He?_e&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,0,0,W[ze].width,W[ze].height,ye,Re,W[ze].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,Oe,W[ze].width,W[ze].height,0,ye,Re,W[ze].data);for(let wt=0;wt<Ke.length;wt++){let ii=Ke[wt].image[ze].image;He?_e&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ze,wt+1,0,0,ii.width,ii.height,ye,Re,ii.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ze,wt+1,Oe,ii.width,ii.height,0,ye,Re,ii.data)}}else{He?_e&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,0,0,ye,Re,W[ze]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,Oe,ye,Re,W[ze]);for(let wt=0;wt<Ke.length;wt++){let Mn=Ke[wt];He?_e&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ze,wt+1,0,0,ye,Re,Mn.image[ze]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ze,wt+1,Oe,ye,Re,Mn.image[ze])}}}A(b)&&b.mipmapsAutoUpdate===!0&&S(n.TEXTURE_CUBE_MAP),Ie.__version=pe.version,b.onUpdate&&b.onUpdate(b)}F.__version=b.version}function Ae(F,b,ne,ve,pe,Ie){let Fe=r.convert(ne.format,ne.colorSpace),de=r.convert(ne.type),he=v(ne.internalFormat,Fe,de,ne.normalized,ne.colorSpace),Le=i.get(b),Xe=i.get(ne);if(Xe.__renderTarget=b,!Le.__hasExternalTextures){let W=Math.max(1,b.width>>Ie),ce=Math.max(1,b.height>>Ie);pe===n.TEXTURE_3D||pe===n.TEXTURE_2D_ARRAY?t.texImage3D(pe,Ie,he,W,ce,b.depth,0,Fe,de,null):t.texImage2D(pe,Ie,he,W,ce,0,Fe,de,null)}t.bindFramebuffer(n.FRAMEBUFFER,F),Ce(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ve,pe,Xe.__webglTexture,0,jt(b)):(pe===n.TEXTURE_2D||pe>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&pe<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ve,pe,Xe.__webglTexture,Ie),t.bindFramebuffer(n.FRAMEBUFFER,null)}function dt(F,b,ne){if(n.bindRenderbuffer(n.RENDERBUFFER,F),b.depthBuffer){let ve=b.depthTexture,pe=ve&&ve.isDepthTexture?ve.type:null,Ie=g(b.stencilBuffer,pe),Fe=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Ce(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,jt(b),Ie,b.width,b.height):ne?n.renderbufferStorageMultisample(n.RENDERBUFFER,jt(b),Ie,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,Ie,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Fe,n.RENDERBUFFER,F)}else{let ve=b.textures;for(let pe=0;pe<ve.length;pe++){let Ie=ve[pe],Fe=r.convert(Ie.format,Ie.colorSpace),de=r.convert(Ie.type),he=v(Ie.internalFormat,Fe,de,Ie.normalized,Ie.colorSpace);Ce(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,jt(b),he,b.width,b.height):ne?n.renderbufferStorageMultisample(n.RENDERBUFFER,jt(b),he,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,he,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function $e(F,b,ne){let ve=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,F),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let pe=i.get(b.depthTexture);pe.__renderTarget=b;let Ie=ve?b.depthTexture.image[0]:b.depthTexture.image;(!pe.__webglTexture||Ie.width!==b.width||Ie.height!==b.height)&&(Ie.width=b.width,Ie.height=b.height,b.depthTexture.needsUpdate=!0),ve?ae(b.depthTexture,0):j(b.depthTexture,0);let Fe=pe.__webglTexture,de=jt(b),he=ve?n.TEXTURE_CUBE_MAP_POSITIVE_X+ne:n.TEXTURE_2D,Le=b.depthTexture.format===Ls?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(b.depthTexture.format===Es)Ce(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Le,he,Fe,0,de):n.framebufferTexture2D(n.FRAMEBUFFER,Le,he,Fe,0);else if(b.depthTexture.format===Ls)Ce(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Le,he,Fe,0,de):n.framebufferTexture2D(n.FRAMEBUFFER,Le,he,Fe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Rt(F){let b=i.get(F),ne=F.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==F.depthTexture){let ve=F.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ve){let pe=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ve.removeEventListener("dispose",pe)};ve.addEventListener("dispose",pe),b.__depthDisposeCallback=pe}b.__boundDepthTexture=ve}if(F.depthTexture&&!b.__autoAllocateDepthBuffer)if(ne)for(let ve=0;ve<6;ve++)$e(b.__webglFramebuffer[ve],F,ve);else F.texture.mipmaps.length>0?$e(b.__webglFramebuffer[0],F,0):$e(b.__webglFramebuffer,F,0);else if(ne){b.__webglDepthbuffer=[];for(let ve=0;ve<6;ve++)if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[ve]),b.__webglDepthbuffer[ve]===void 0)b.__webglDepthbuffer[ve]=n.createRenderbuffer(),dt(b.__webglDepthbuffer[ve],F,!1);else{let pe=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ie=b.__webglDepthbuffer[ve];n.bindRenderbuffer(n.RENDERBUFFER,Ie),n.framebufferRenderbuffer(n.FRAMEBUFFER,pe,n.RENDERBUFFER,Ie)}}else if(F.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),dt(b.__webglDepthbuffer,F,!1);else{let pe=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ie=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Ie),n.framebufferRenderbuffer(n.FRAMEBUFFER,pe,n.RENDERBUFFER,Ie)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Nt(F,b,ne){let ve=i.get(F);b!==void 0&&Ae(ve.__webglFramebuffer,F,F.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),ne!==void 0&&Rt(F)}function zt(F){let b=F.texture,ne=i.get(F),ve=i.get(b);F.addEventListener("dispose",q),O(F);let pe=F.textures,Ie=F.isWebGLCubeRenderTarget===!0,Fe=pe.length>1;if(Fe||(ve.__webglTexture===void 0&&(ve.__webglTexture=n.createTexture()),ve.__version=b.version,o.memory.textures++),Ie){ne.__webglFramebuffer=[];for(let de=0;de<6;de++)if(b.mipmaps.length>0){ne.__webglFramebuffer[de]=[];for(let he=0;he<b.mipmaps.length;he++)ne.__webglFramebuffer[de][he]=n.createFramebuffer()}else ne.__webglFramebuffer[de]=n.createFramebuffer()}else{if(b.mipmaps.length>0){ne.__webglFramebuffer=[];for(let de=0;de<b.mipmaps.length;de++)ne.__webglFramebuffer[de]=n.createFramebuffer()}else ne.__webglFramebuffer=n.createFramebuffer();if(Fe)for(let de=0,he=pe.length;de<he;de++){let Le=i.get(pe[de]);Le.__webglTexture===void 0&&(Le.__webglTexture=n.createTexture(),o.memory.textures++)}if(F.samples>0&&Ce(F)===!1){ne.__webglMultisampledFramebuffer=n.createFramebuffer(),ne.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,ne.__webglMultisampledFramebuffer);for(let de=0;de<pe.length;de++){let he=pe[de];ne.__webglColorRenderbuffer[de]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,ne.__webglColorRenderbuffer[de]);let Le=r.convert(he.format,he.colorSpace),Xe=r.convert(he.type),W=v(he.internalFormat,Le,Xe,he.normalized,he.colorSpace,F.isXRRenderTarget===!0),ce=jt(F);n.renderbufferStorageMultisample(n.RENDERBUFFER,ce,W,F.width,F.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.RENDERBUFFER,ne.__webglColorRenderbuffer[de])}n.bindRenderbuffer(n.RENDERBUFFER,null),F.depthBuffer&&(ne.__webglDepthRenderbuffer=n.createRenderbuffer(),dt(ne.__webglDepthRenderbuffer,F,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Ie){t.bindTexture(n.TEXTURE_CUBE_MAP,ve.__webglTexture),qe(n.TEXTURE_CUBE_MAP,b);for(let de=0;de<6;de++)if(b.mipmaps.length>0)for(let he=0;he<b.mipmaps.length;he++)Ae(ne.__webglFramebuffer[de][he],F,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+de,he);else Ae(ne.__webglFramebuffer[de],F,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);A(b)?S(n.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(Fe){for(let de=0,he=pe.length;de<he;de++){let Le=pe[de],Xe=i.get(Le),W=n.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(W=F.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(W,Xe.__webglTexture),qe(W,Le),Ae(ne.__webglFramebuffer,F,Le,n.COLOR_ATTACHMENT0+de,W,0),A(Le)&&S(W)}t.unbindTexture()}else{let de=n.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(de=F.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(de,ve.__webglTexture),qe(de,b),b.mipmaps.length>0)for(let he=0;he<b.mipmaps.length;he++)Ae(ne.__webglFramebuffer[he],F,b,n.COLOR_ATTACHMENT0,de,he);else Ae(ne.__webglFramebuffer,F,b,n.COLOR_ATTACHMENT0,de,0);A(b)?S(de):b.mipmaps.length>0&&n.texParameteri(de,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}F.depthBuffer&&Rt(F)}function Z(F){let b=F.textures;for(let ne=0,ve=b.length;ne<ve;ne++){let pe=b[ne];if(A(pe)&&pe.mipmapsAutoUpdate===!0){let Ie=w(F),Fe=i.get(pe).__webglTexture;t.bindTexture(Ie,Fe),S(Ie),t.unbindTexture()}}}let vn=[];function It(F){if(F.samples>0){if(Ce(F)===!1){let b=F.textures,ne=F.width,ve=F.height,pe=n.COLOR_BUFFER_BIT,Ie=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Fe=i.get(F),de=b.length>1;if(de)for(let Le=0;Le<b.length;Le++)t.bindFramebuffer(n.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),F.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer);for(let Le=0;Le<b.length;Le++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(pe|=n.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(pe|=n.STENCIL_BUFFER_BIT)),de){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Fe.__webglColorRenderbuffer[Le]);let Xe=i.get(b[Le]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Xe,0)}n.blitFramebuffer(0,0,ne,ve,0,0,ne,ve,pe,n.NEAREST),l===!0&&(vn.length=0,vn.push(n.COLOR_ATTACHMENT0+Le),F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&vn.push(Ie),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,vn))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),de)for(let Le=0;Le<b.length;Le++){t.bindFramebuffer(n.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.RENDERBUFFER,Fe.__webglColorRenderbuffer[Le]);let Xe=i.get(b[Le]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.TEXTURE_2D,Xe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&l){let b=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function jt(F){return Math.min(s.maxSamples,F.samples)}function Ce(F){let b=i.get(F);return F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Zt(F){let b=o.render.frame;h.get(F)!==b&&(h.set(F,b),F.update())}function at(F,b){let ne=F.colorSpace,ve=F.format,pe=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||ne!==va&&ne!==Ks&&(Ht.getTransfer(ne)===$t?(ve!==ls||pe!==Si)&&xt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ft("WebGLTextures: Unsupported texture color space:",ne)),b}function pt(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(c.width=F.naturalWidth||F.width,c.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(c.width=F.displayWidth,c.height=F.displayHeight):(c.width=F.width,c.height=F.height),c}this.allocateTextureUnit=ie,this.resetTextureUnits=N,this.getTextureUnits=G,this.setTextureUnits=K,this.setTexture2D=j,this.setTexture2DArray=oe,this.setTexture3D=fe,this.setTextureCube=ae,this.rebindTextures=Nt,this.setupRenderTarget=zt,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=It,this.setupDepthRenderbuffer=Rt,this.setupFrameBufferTexture=Ae,this.useMultisampledRTT=Ce,this.dispose=R}function _v(n,e){function t(i,s=Ks){let r,o=Ht.getTransfer(s);if(i===Si)return n.UNSIGNED_BYTE;if(i===Qc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===eh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===_u)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===xu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===mu)return n.BYTE;if(i===gu)return n.SHORT;if(i===zo)return n.UNSIGNED_SHORT;if(i===jc)return n.INT;if(i===os)return n.UNSIGNED_INT;if(i===Ni)return n.FLOAT;if(i===as)return n.HALF_FLOAT;if(i===yu)return n.ALPHA;if(i===vu)return n.RGB;if(i===ls)return n.RGBA;if(i===Es)return n.DEPTH_COMPONENT;if(i===Ls)return n.DEPTH_STENCIL;if(i===th)return n.RED;if(i===nh)return n.RED_INTEGER;if(i===Mr)return n.RG;if(i===ih)return n.RG_INTEGER;if(i===sh)return n.RGBA_INTEGER;if(i===ja||i===Qa||i===el||i===tl)if(o===$t)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ja)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===el)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===tl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ja)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Qa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===el)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===tl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===rh||i===oh||i===ah||i===lh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===rh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===oh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ah)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===lh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ch||i===hh||i===fh||i===uh||i===dh||i===nl||i===ph)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ch||i===hh)return o===$t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===fh)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===uh)return r.COMPRESSED_R11_EAC;if(i===dh)return r.COMPRESSED_SIGNED_R11_EAC;if(i===nl)return r.COMPRESSED_RG11_EAC;if(i===ph)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===mh||i===gh||i===_h||i===xh||i===yh||i===vh||i===Mh||i===Sh||i===bh||i===Eh||i===wh||i===Th||i===Ah||i===Rh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===mh)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===gh)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===_h)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===xh)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===yh)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===vh)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Mh)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Sh)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===bh)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Eh)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===wh)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Th)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ah)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Rh)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ch||i===Ph||i===Ih)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Ch)return o===$t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ph)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ih)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Lh||i===Dh||i===il||i===Nh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Lh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Dh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===il)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Nh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Vr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var xv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yv=`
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

}`,Xu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Da(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new ki({vertexShader:xv,fragmentShader:yv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new rn(new Fn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},qu=class extends ws{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,_=null,y=typeof XRWebGLBinding<"u",p=new Xu,m={},x=t.getContextAttributes(),A=null,S=null,w=[],v=[],g=new me,M=null,O=null,P=new Un;P.viewport=new ln;let X=new Un;X.viewport=new ln;let q=[P,X],k=new Zc,T=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let j=w[B];return j===void 0&&(j=new Ro,w[B]=j),j.getTargetRaySpace()},this.getControllerGrip=function(B){let j=w[B];return j===void 0&&(j=new Ro,w[B]=j),j.getGripSpace()},this.getHand=function(B){let j=w[B];return j===void 0&&(j=new Ro,w[B]=j),j.getHandSpace()};function U(B){let j=v.indexOf(B.inputSource);if(j===-1)return;let oe=w[j];oe!==void 0&&(oe.update(B.inputSource,B.frame,c||o),oe.dispatchEvent({type:B.type,data:B.inputSource}))}function I(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",I),s.removeEventListener("inputsourceschange",L);for(let B=0;B<w.length;B++){let j=v[B];j!==null&&(v[B]=null,w[B].disconnect(j))}T=null,R=null,p.reset();for(let B in m)delete m[B];if(e.setRenderTarget(A),d=null,u=null,f=null,s=null,S=null,ie.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(g.width,g.height,!1),O!==null){let B=O.camera;B.fov=O.fov,B.zoom=O.zoom,B.updateProjectionMatrix(),O=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,i.isPresenting===!0&&xt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){a=B,i.isPresenting===!0&&xt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(B){c=B},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&y&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(B){if(s=B,s!==null){if(A=e.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",I),s.addEventListener("inputsourceschange",L),x.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(g),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let oe=null,fe=null,ae=null;x.depth&&(ae=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=x.stencil?Ls:Es,fe=x.stencil?Vr:os);let Pe={colorFormat:t.RGBA8,depthFormat:ae,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Pe),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),S=new Pi(u.textureWidth,u.textureHeight,{format:ls,type:Si,depthTexture:new Ys(u.textureWidth,u.textureHeight,fe,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let oe={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,oe),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new Pi(d.framebufferWidth,d.framebufferHeight,{format:ls,type:Si,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ie.setContext(s),ie.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function L(B){for(let j=0;j<B.removed.length;j++){let oe=B.removed[j],fe=v.indexOf(oe);fe>=0&&(v[fe]=null,w[fe].disconnect(oe))}for(let j=0;j<B.added.length;j++){let oe=B.added[j],fe=v.indexOf(oe);if(fe===-1){for(let Pe=0;Pe<w.length;Pe++)if(Pe>=v.length){v.push(oe),fe=Pe;break}else if(v[Pe]===null){v[Pe]=oe,fe=Pe;break}if(fe===-1)break}let ae=w[fe];ae&&ae.connect(oe)}}function D(B,j){j===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(j.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(s===null)return;let j=B.near,oe=B.far;p.texture!==null&&(p.depthNear>0&&(j=p.depthNear),p.depthFar>0&&(oe=p.depthFar)),k.near=X.near=P.near=j,k.far=X.far=P.far=oe,(T!==k.near||R!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),T=k.near,R=k.far),k.layers.mask=B.layers.mask|6,P.layers.mask=k.layers.mask&-5,X.layers.mask=k.layers.mask&-3;let fe=B.parent,ae=k.cameras;D(k,fe);for(let Pe=0;Pe<ae.length;Pe++)D(ae[Pe],fe);k.projectionMatrix.copy(P.projectionMatrix),k.projectionMatrixInverse.copy(P.projectionMatrixInverse),O===null&&B.isPerspectiveCamera&&(O={camera:B,fov:B.fov,zoom:B.zoom}),N(B,k,fe)};function N(B,j,oe){oe===null?B.matrix.copy(j.matrixWorld):(B.matrix.copy(oe.matrixWorld),B.matrix.invert(),B.matrix.multiply(j.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(j.projectionMatrix),B.projectionMatrixInverse.copy(j.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=Ec*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(B){l=B,u!==null&&(u.fixedFoveation=B),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=B)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(k)},this.getCameraTexture=function(B){return m[B]};let G=null;function K(B,j){if(h=j.getViewerPose(c||o),_=j,h!==null){let oe=h.views;d!==null&&(e.setRenderTargetFramebuffer(S,d.framebuffer),e.setRenderTarget(S));let fe=!1;oe.length!==k.cameras.length&&(k.cameras.length=0,fe=!0);for(let Te=0;Te<oe.length;Te++){let qe=oe[Te],Ee=null;if(d!==null)Ee=d.getViewport(qe);else{let ue=f.getViewSubImage(u,qe);Ee=ue.viewport,Te===0&&(e.setRenderTargetTextures(S,ue.colorTexture,ue.depthStencilTexture),e.setRenderTarget(S))}let ee=q[Te];ee===void 0&&(ee=new Un,ee.layers.enable(Te),ee.viewport=new ln,q[Te]=ee),ee.matrix.fromArray(qe.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(qe.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(Ee.x,Ee.y,Ee.width,Ee.height),Te===0&&(k.matrix.copy(ee.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),fe===!0&&k.cameras.push(ee)}let ae=s.enabledFeatures;if(ae&&ae.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){f=i.getBinding();let Te=f.getDepthInformation(oe[0]);Te&&Te.isValid&&Te.texture&&p.init(Te,s.renderState)}if(ae&&ae.includes("camera-access")&&y){e.state.unbindTexture(),f=i.getBinding();for(let Te=0;Te<oe.length;Te++){let qe=oe[Te].camera;if(qe){let Ee=m[qe];Ee||(Ee=new Da,m[qe]=Ee);let ee=f.getCameraImage(qe);Ee.sourceTexture=ee}}}}for(let oe=0;oe<w.length;oe++){let fe=v[oe],ae=w[oe];fe!==null&&ae!==void 0&&ae.update(fe,j,c||o)}G&&G(B,j),j.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:j}),_=null}let ie=new bm;ie.setAnimationLoop(K),this.setAnimationLoop=function(B){G=B},this.dispose=function(){}}},vv=new Bt,Dm=new bt;Dm.set(-1,0,0,0,1,0,0,0,1);function Mv(n,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,Au(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,x,A,S){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),f(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),u(p,m),m.isMeshPhysicalMaterial&&d(p,m,S)):m.isMeshMatcapMaterial?(r(p,m),_(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),y(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,x,A):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===ti&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===ti&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let x=e.get(m),A=x.envMap,S=x.envMapRotation;A&&(p.envMap.value=A,p.envMapRotation.value.setFromMatrix4(vv.makeRotationFromEuler(S)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Dm),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,x,A){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*x,p.scale.value=A*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function f(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,x){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===ti&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function _(p,m){m.matcap&&(p.matcap.value=m.matcap)}function y(p,m){let x=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Sv(n,e,t,i){let s={},r={};function o(x,A){let S=A.program;i.uniformBlockBinding(x,S,s[x.id])}function a(x,A){let S=s[x.id];S===void 0&&(_(x),S=l(x),s[x.id]=S,x.addEventListener("dispose",p));let w=A.program;i.updateUBOMapping(x,w);let v=e.render.frame;r[x.id]!==v&&(c(x),r[x.id]=v)}function l(x){let A=n.createBuffer(),S=x.__size,w=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,A),n.bufferData(n.UNIFORM_BUFFER,S,w),n.bindBuffer(n.UNIFORM_BUFFER,null),A}function c(x){let A=s[x.id],S=x.uniforms,w=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,A);for(let v=0,g=S.length;v<g;v++){let M=S[v];if(Array.isArray(M))for(let O=0,P=M.length;O<P;O++)h(M[O],v,O,w);else h(M,v,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(x,A,S,w){if(u(x,A,S,w)===!0){let v=x.__offset,g=x.value;if(Array.isArray(g)){let M=0;for(let O=0;O<g.length;O++){let P=g[O],X=y(P,!0);f(P,x.__data,M),M+=X.storage/Float32Array.BYTES_PER_ELEMENT}}else f(g,x.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,v,x.__data)}}function f(x,A,S){typeof x=="number"||typeof x=="boolean"?A[S]=x:x.isMatrix3?(A[S]=x.elements[0],A[S+1]=x.elements[1],A[S+2]=x.elements[2],A[S+3]=0,A[S+4]=x.elements[3],A[S+5]=x.elements[4],A[S+6]=x.elements[5],A[S+7]=0,A[S+8]=x.elements[6],A[S+9]=x.elements[7],A[S+10]=x.elements[8],A[S+11]=0):ArrayBuffer.isView(x)?A.set(x.subarray(0,A.length-S),S):x.toArray(A,S)}function u(x,A,S,w){let v=x.value,g=A+"_"+S;if(Array.isArray(v)){w[g]===void 0&&(w[g]=[]);let M=w[g],O=!1;for(let P=0;P<v.length;P++)d(v[P],M,P)===!0&&(O=!0);return O}return d(v,w,g)}function d(x,A,S){if(A[S]===void 0)return typeof x=="number"||typeof x=="boolean"?A[S]=x:ArrayBuffer.isView(x)?A[S]=x.slice():A[S]=x.clone(),!0;{let w=A[S];if(typeof x=="number"||typeof x=="boolean"){if(w!==x)return A[S]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(w.equals(x)===!1)return w.copy(x),!0}}return!1}function _(x){let A=x.uniforms,S=0,w=16;for(let g=0,M=A.length;g<M;g++){let O=Array.isArray(A[g])?A[g]:[A[g]];for(let P=0,X=O.length;P<X;P++){let q=O[P],k=Array.isArray(q.value)?q.value:[q.value],T=Array.isArray(A[g])||Array.isArray(q.value),R=S;for(let I=0,L=k.length;I<L;I++){let D=k[I],N=y(D,T),G=S%w,K=G%N.boundary,ie=G+K;S+=K,ie!==0&&w-ie<N.storage&&(S+=w-ie),I===0&&(R=S),S+=N.storage}let U=q.type==="int"?Int32Array:q.type==="uint"?Uint32Array:Float32Array;q.__data=new U((S-R)/Float32Array.BYTES_PER_ELEMENT),q.__offset=R}}let v=S%w;return v>0&&(S+=w-v),x.__size=S,x.__cache={},this}function y(x,A){let S={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(S.boundary=4,S.storage=4):x.isVector2?(S.boundary=8,S.storage=8):x.isVector3||x.isColor?(S.boundary=16,S.storage=12):x.isVector4?(S.boundary=16,S.storage=16):x.isMatrix3?(S.boundary=16,S.storage=48):x.isMatrix4?(S.boundary=16,S.storage=64):x.isTexture?xt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(S.boundary=16,S.storage=x.byteLength):xt("WebGLRenderer: Unsupported uniform value type.",x),A===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function p(x){let A=x.target;A.removeEventListener("dispose",p),n.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function m(){for(let x in s)n.deleteBuffer(s[x]);s={},r={}}return{bind:o,update:a,dispose:m}}var bv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ds=null;function Ev(){return Ds===null&&(Ds=new Ca(bv,16,16,Mr,as),Ds.name="DFG_LUT",Ds.minFilter=mi,Ds.magFilter=mi,Ds.wrapS=Ss,Ds.wrapT=Ss,Ds.generateMipmaps=!1,Ds.needsUpdate=!0),Ds}var Gh=class{constructor(e={}){let{canvas:t=Gp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Si}=e;this.isWebGLRenderer=!0;let _;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=i.getContextAttributes().alpha}else _=o;let y=d,p=new Set([sh,ih,nh]),m=new Set([Si,os,zo,Vr,Qc,eh]),x=new Uint32Array(4),A=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,v=null,g=[],M=[],O=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Is,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,X=!1,q=null,k=null,T=null,R=null;this._outputColorSpace=Kn;let U=0,I=0,L=null,D=-1,N=null,G=new ln,K=new ln,ie=null,B=new _t(0),j=0,oe=t.width,fe=t.height,ae=1,Pe=null,Ge=null,Te=new ln(0,0,oe,fe),qe=new ln(0,0,oe,fe),Ee=!1,ee=new cr,ue=new Cc,ge=!1,We=!1,Ae=new Bt,dt=new V,$e=new ln,Rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Nt=!1;function zt(){return L===null?ae:1}let Z=i;function vn(E,Y){return t.getContext(E,Y)}let It,jt,Ce,Zt,at,pt,F,b,ne,ve,pe,Ie,Fe,de,he,Le,Xe,W,ce,ye,Re,Oe,He;try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",St,!1),t.addEventListener("webglcontextrestored",Ke,!1),t.addEventListener("webglcontextcreationerror",ze,!1),Z===null){let Y="webgl2";if(Z=vn(Y,E),Z===null)throw vn(Y)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}lt()}catch(E){throw t.removeEventListener("webglcontextlost",St,!1),t.removeEventListener("webglcontextrestored",Ke,!1),t.removeEventListener("webglcontextcreationerror",ze,!1),ft("WebGLRenderer: "+E.message),E}function lt(){It=new Ux(Z),It.init(),Re=new _v(Z,It),jt=new Ex(Z,It,e,Re),Ce=new mv(Z,It),jt.reversedDepthBuffer&&u&&Ce.buffers.depth.setReversed(!0),k=Z.createFramebuffer(),T=Z.createFramebuffer(),R=Z.createFramebuffer(),Zt=new Bx(Z),at=new tv,pt=new gv(Z,It,Ce,at,jt,Re,Zt),F=new Nx(P),b=new Og(Z),Oe=new Sx(Z,b),ne=new Fx(Z,b,Zt,Oe),ve=new Hx(Z,ne,b,Oe,Zt),W=new zx(Z,jt,pt),he=new wx(at),pe=new ev(P,F,It,jt,Oe,he),Ie=new Mv(P,at),Fe=new iv,de=new cv(It),Xe=new Mx(P,F,Ce,ve,_,l),Le=new pv(P,ve,jt),He=new Sv(Z,Zt,jt,Ce),ce=new bx(Z,It,Zt),ye=new Ox(Z,It,Zt),Zt.programs=pe.programs,P.capabilities=jt,P.extensions=It,P.properties=at,P.renderLists=Fe,P.shadowMap=Le,P.state=Ce,P.info=Zt}y!==Si&&(O=new Vx(y,t.width,t.height,a,s,r));let _e=new qu(P,Z);this.xr=_e,this.getContext=function(){return Z},this.getContextAttributes=function(){return Z.getContextAttributes()},this.forceContextLoss=function(){let E=It.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=It.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return ae},this.setPixelRatio=function(E){E===void 0||E===ae||(ae=E,this.setSize(oe,fe,!1))},this.getSize=function(E){return E.set(oe,fe)},this.setSize=function(E,Y,le=!0){if(_e.isPresenting){xt("WebGLRenderer: Can't change size while VR device is presenting.");return}oe=E,fe=Y,t.width=Math.floor(E*ae),t.height=Math.floor(Y*ae),le===!0&&(t.style.width=E+"px",t.style.height=Y+"px"),O!==null&&O.setSize(t.width,t.height),this.setViewport(0,0,E,Y)},this.getDrawingBufferSize=function(E){return E.set(oe*ae,fe*ae).floor()},this.setDrawingBufferSize=function(E,Y,le){oe=E,fe=Y,ae=le,t.width=Math.floor(E*le),t.height=Math.floor(Y*le),O!==null&&O.setSize(t.width,t.height),this.setViewport(0,0,E,Y)},this.setEffects=function(E){if(y===Si){ft("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let Y=0;Y<E.length;Y++)if(E[Y].isOutputPass===!0){xt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}O.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(G)},this.getViewport=function(E){return E.copy(Te)},this.setViewport=function(E,Y,le,Q){E.isVector4?Te.set(E.x,E.y,E.z,E.w):Te.set(E,Y,le,Q),Ce.viewport(G.copy(Te).multiplyScalar(zt()).round())},this.getScissor=function(E){return E.copy(qe)},this.setScissor=function(E,Y,le,Q){E.isVector4?qe.set(E.x,E.y,E.z,E.w):qe.set(E,Y,le,Q),Ce.scissor(K.copy(qe).multiplyScalar(zt()).round())},this.getScissorTest=function(){return Ee},this.setScissorTest=function(E){Ce.setScissorTest(Ee=E)},this.setOpaqueSort=function(E){Pe=E},this.setTransparentSort=function(E){Ge=E},this.getClearColor=function(E){return E.copy(Xe.getClearColor())},this.setClearColor=function(){Xe.setClearColor(...arguments)},this.getClearAlpha=function(){return Xe.getClearAlpha()},this.setClearAlpha=function(){Xe.setClearAlpha(...arguments)},this.clear=function(E=!0,Y=!0,le=!0){let Q=0;if(E){let se=!1;if(L!==null){let Me=L.texture.format;se=p.has(Me)}if(se){let Me=L.texture.type,Ye=m.has(Me),De=Xe.getClearColor(),Be=Xe.getClearAlpha(),st=De.r,mt=De.g,Ct=De.b;Ye?(x[0]=st,x[1]=mt,x[2]=Ct,x[3]=Be,Z.clearBufferuiv(Z.COLOR,0,x)):(A[0]=st,A[1]=mt,A[2]=Ct,A[3]=Be,Z.clearBufferiv(Z.COLOR,0,A))}else Q|=Z.COLOR_BUFFER_BIT}Y&&(Q|=Z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),le&&(Q|=Z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&Z.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),q=E},this.dispose=function(){t.removeEventListener("webglcontextlost",St,!1),t.removeEventListener("webglcontextrestored",Ke,!1),t.removeEventListener("webglcontextcreationerror",ze,!1),O!==null&&O.dispose(),Xe.dispose(),Fe.dispose(),de.dispose(),pt.dispose(),at.dispose(),F.dispose(),ve.dispose(),ne.dispose(),Oe.dispose(),He.dispose(),pe.dispose(),_e.dispose(),_e.removeEventListener("sessionstart",gl),_e.removeEventListener("sessionend",_l),Us.stop()};function St(E){E.preventDefault(),ba("WebGLRenderer: Context Lost."),X=!0}function Ke(){ba("WebGLRenderer: Context Restored."),X=!1;let E=Zt.autoReset,Y=Le.enabled,le=Le.autoUpdate,Q=Le.needsUpdate,se=Le.type;lt(),Zt.autoReset=E,Le.enabled=Y,Le.autoUpdate=le,Le.needsUpdate=Q,Le.type=se}function ze(E){ft("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function wt(E){let Y=E.target;Y.removeEventListener("dispose",wt),Mn(Y)}function Mn(E){ii(E),at.remove(E)}function ii(E){let Y=at.get(E).programs;Y!==void 0&&(Y.forEach(function(le){pe.releaseProgram(le)}),(E.isShaderMaterial||E.isNodeMaterial)&&pe.releaseShaderCache(E))}this.renderBufferDirect=function(E,Y,le,Q,se,Me){Y===null&&(Y=Rt);let Ye=se.isMesh&&se.matrixWorld.determinantAffine()<0,De=rf(E,Y,le,Q,se);Ce.setMaterial(Q,Ye);let Be=le.index,st=1;if(Q.wireframe===!0){if(Be=ne.getWireframeAttribute(le),Be===void 0)return;st=2}let mt=le.drawRange,Ct=le.attributes.position,je=mt.start*st,Pt=(mt.start+mt.count)*st;Me!==null&&(je=Math.max(je,Me.start*st),Pt=Math.min(Pt,(Me.start+Me.count)*st)),Be!==null?(je=Math.max(je,0),Pt=Math.min(Pt,Be.count)):Ct!=null&&(je=Math.max(je,0),Pt=Math.min(Pt,Ct.count));let dn=Pt-je;if(dn<0||dn===1/0)return;Oe.setup(se,Q,De,le,Be);let Qt,en=ce;if(Be!==null&&(Qt=b.get(Be),en=ye,en.setIndex(Qt)),se.isMesh)Q.wireframe===!0?(Ce.setLineWidth(Q.wireframeLinewidth*zt()),en.setMode(Z.LINES)):en.setMode(Z.TRIANGLES);else if(se.isLine){let Vn=Q.linewidth;Vn===void 0&&(Vn=1),Ce.setLineWidth(Vn*zt()),se.isLineSegments?en.setMode(Z.LINES):se.isLineLoop?en.setMode(Z.LINE_LOOP):en.setMode(Z.LINE_STRIP)}else se.isPoints?en.setMode(Z.POINTS):se.isSprite&&en.setMode(Z.TRIANGLES);if(se.isBatchedMesh)if(It.get("WEBGL_multi_draw"))en.renderMultiDraw(se._multiDrawStarts,se._multiDrawCounts,se._multiDrawCount);else{let Vn=se._multiDrawStarts,Ze=se._multiDrawCounts,Cn=se._multiDrawCount,qt=Be?b.get(Be).bytesPerElement:1,ps=at.get(Q).currentProgram.getUniforms();for(let kn=0;kn<Cn;kn++)ps.setValue(Z,"_gl_DrawID",kn),en.render(Vn[kn]/qt,Ze[kn])}else if(se.isInstancedMesh)en.renderInstances(je,dn,se.count);else if(le.isInstancedBufferGeometry){let Vn=le._maxInstanceCount!==void 0?le._maxInstanceCount:1/0,Ze=Math.min(le.instanceCount,Vn);en.renderInstances(je,dn,Ze)}else en.render(je,dn)};function Jo(E,Y,le,Q){q!==null&&E.isNodeMaterial&&q.setObject(Q,E),ge===!0&&he.setState(E,le,!1),E.transparent===!0&&E.side===mn&&E.forceSinglePass===!1?(E.side=ti,E.needsUpdate=!0,Zi(E,Y,Q),E.side=xr,E.needsUpdate=!0,Zi(E,Y,Q),E.side=mn):Zi(E,Y,Q)}this.compile=function(E,Y,le=null){le===null&&(le=E),q!==null&&q.renderStart(E,Y,le),v=de.get(le),v.init(Y),M.push(v),le.traverseVisible(function(se){se.isLight&&se.layers.test(Y.layers)&&(v.pushLight(se),se.castShadow&&v.pushShadow(se))}),E!==le&&E.traverseVisible(function(se){se.isLight&&se.layers.test(Y.layers)&&(v.pushLight(se),se.castShadow&&v.pushShadow(se))}),v.setupLights(),q!==null&&q.updateLights(v.state.lightsArray),We=this.localClippingEnabled,ge=he.init(this.clippingPlanes,We),ge===!0&&he.setGlobalState(this.clippingPlanes,Y),q!==null&&Le.render(v.state.shadowsArray,le,Y);let Q=new Set;return E.traverse(function(se){if(!(se.isMesh||se.isPoints||se.isLine||se.isSprite))return;let Me=se.material;if(Me)if(Array.isArray(Me))for(let Ye=0;Ye<Me.length;Ye++){let De=Me[Ye];Jo(De,le,Y,se),Q.add(De)}else Jo(Me,le,Y,se),Q.add(Me)}),v=M.pop(),q!==null&&q.renderEnd(),Q},this.compileAsync=function(E,Y,le=null){let Q=this.compile(E,Y,le);return new Promise(se=>{function Me(){if(Q.forEach(function(Ye){let Be=at.get(Ye).currentProgram;(Be===void 0||Be.isReady())&&Q.delete(Ye)}),Q.size===0){se(E);return}setTimeout(Me,10)}It.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let $o=null;function sf(E){$o&&$o(E)}function gl(){Us.stop()}function _l(){Us.start()}let Us=new bm;Us.setAnimationLoop(sf),typeof self<"u"&&Us.setContext(self),this.setAnimationLoop=function(E){$o=E,_e.setAnimationLoop(E),E===null?Us.stop():Us.start()},_e.addEventListener("sessionstart",gl),_e.addEventListener("sessionend",_l),this.render=function(E,Y){if(Y!==void 0&&Y.isCamera!==!0){ft("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(X===!0)return;q!==null&&q.renderStart(E,Y);let le=_e.enabled===!0&&_e.isPresenting===!0,Q=O!==null&&(L===null||le)&&O.begin(P,L);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),_e.enabled===!0&&_e.isPresenting===!0&&(O===null||O.isCompositing()===!1)&&(_e.cameraAutoUpdate===!0&&_e.updateCamera(Y),Y=_e.getCamera()),E.isScene===!0&&E.onBeforeRender(P,E,Y,L),v=de.get(E,M.length),v.init(Y),v.state.textureUnits=pt.getTextureUnits(),M.push(v),Ae.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Y.isArrayCamera?ue.setFromArrayCamera(Y):ee.setFromProjectionMatrix(Ae,Gi,Y.reversedDepth),We=this.localClippingEnabled,ge=he.init(this.clippingPlanes,We),w=Fe.get(E,g.length),w.init(),g.push(w),this.info.render.frame++,_e.enabled===!0&&_e.isPresenting===!0){let Ye=P.xr.getDepthSensingMesh();Ye!==null&&Ko(Ye,Y,-1/0,P.sortObjects)}Ko(E,Y,0,P.sortObjects),w.finish(),q!==null&&q.updateLights(v.state.lightsArray),P.sortObjects===!0&&w.sort(Pe,Ge),Nt=_e.enabled===!1||_e.isPresenting===!1||_e.hasDepthSensing()===!1,Nt&&Xe.addToRenderList(w,E),this.info.autoReset===!0&&this.info.reset(),ge===!0&&he.beginShadows();let se=v.state.shadowsArray;if(Le.render(se,E,Y),ge===!0&&he.endShadows(),(Q&&O.hasRenderPass())===!1){let Ye=w.opaque,De=w.transmissive;if(v.setupLights(),Y.isArrayCamera){let Be=Y.cameras;if(De.length>0)for(let st=0,mt=Be.length;st<mt;st++){let Ct=Be[st];Qo(Ye,De,E,Ct)}Nt&&Xe.render(E);for(let st=0,mt=Be.length;st<mt;st++){let Ct=Be[st];jo(w,E,Ct,Ct.viewport)}}else De.length>0&&Qo(Ye,De,E,Y),Nt&&Xe.render(E),jo(w,E,Y)}L!==null&&I===0&&(pt.updateMultisampleRenderTarget(L),pt.updateRenderTargetMipmap(L)),Q&&O.end(P),E.isScene===!0&&E.onAfterRender(P,E,Y),Oe.resetDefaultState(),D=-1,N=null,M.pop(),M.length>0?(v=M[M.length-1],pt.setTextureUnits(v.state.textureUnits),ge===!0&&he.setGlobalState(P.clippingPlanes,v.state.camera)):v=null,g.pop(),g.length>0?w=g[g.length-1]:w=null,q!==null&&q.renderEnd()};function Ko(E,Y,le,Q){if(E.visible===!1)return;if(E.layers.test(Y.layers)){if(E.isGroup)le=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(Y);else if(E.isLight)v.pushLight(E),E.castShadow&&v.pushShadow(E);else if(E.isSprite){let Ye=Y.isArrayCamera?ue:ee;if(!E.frustumCulled||E.intersectsFrustum(Ye)){Q&&$e.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Ae);let De=ve.update(E),Be=E.material;Be.visible&&w.push(E,De,Be,le,$e.z,null,Y)}}else if(E.isMesh||E.isLine||E.isPoints){let Ye=Y.isArrayCamera?ue:ee;if(!E.frustumCulled||E.intersectsFrustum(Ye)){let De=ve.update(E),Be=E.material;if(Q&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),$e.copy(E.boundingSphere.center)):(De.boundingSphere===null&&De.computeBoundingSphere(),$e.copy(De.boundingSphere.center)),$e.applyMatrix4(E.matrixWorld).applyMatrix4(Ae)),Array.isArray(Be)){let st=De.groups;for(let mt=0,Ct=st.length;mt<Ct;mt++){let je=st[mt],Pt=Be[je.materialIndex];Pt&&Pt.visible&&w.push(E,De,Pt,le,$e.z,je,Y)}}else Be.visible&&w.push(E,De,Be,le,$e.z,null,Y)}}}let Me=E.children;for(let Ye=0,De=Me.length;Ye<De;Ye++)Ko(Me[Ye],Y,le,Q)}function jo(E,Y,le,Q){let{opaque:se,transmissive:Me,transparent:Ye}=E;v.setupLightsView(le),ge===!0&&he.setGlobalState(P.clippingPlanes,le),Q&&Ce.viewport(G.copy(Q)),se.length>0&&$r(se,Y,le),Me.length>0&&$r(Me,Y,le),Ye.length>0&&$r(Ye,Y,le),Ce.buffers.depth.setTest(!0),Ce.buffers.depth.setMask(!0),Ce.buffers.color.setMask(!0),Ce.setPolygonOffset(!1)}function Qo(E,Y,le,Q){if((le.isScene===!0?le.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[Q.id]===void 0){let je=It.has("EXT_color_buffer_half_float")||It.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[Q.id]=new Pi(1,1,{generateMipmaps:!0,type:je?as:Si,minFilter:Gr,samples:Math.max(4,jt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ht.workingColorSpace})}let Me=v.state.transmissionRenderTarget[Q.id],Ye=Q.viewport||G;Me.setSize(Ye.z*P.transmissionResolutionScale,Ye.w*P.transmissionResolutionScale);let De=P.getRenderTarget(),Be=P.getActiveCubeFace(),st=P.getActiveMipmapLevel();P.setRenderTarget(Me),P.getClearColor(B),j=P.getClearAlpha(),j<1&&P.setClearColor(16777215,.5),P.clear(),Nt&&Xe.render(le);let mt=P.toneMapping;P.toneMapping=Is;let Ct=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),v.setupLightsView(Q),ge===!0&&he.setGlobalState(P.clippingPlanes,Q),$r(E,le,Q),pt.updateMultisampleRenderTarget(Me),pt.updateRenderTargetMipmap(Me),It.has("WEBGL_multisampled_render_to_texture")===!1){let je=!1;for(let Pt=0,dn=Y.length;Pt<dn;Pt++){let Qt=Y[Pt],{object:en,geometry:Vn,material:Ze,group:Cn}=Qt;if(Ze.side===mn&&en.layers.test(Q.layers)){let qt=Ze.side;Ze.side=ti,Ze.needsUpdate=!0,ea(en,le,Q,Vn,Ze,Cn),Ze.side=qt,Ze.needsUpdate=!0,je=!0}}je===!0&&(pt.updateMultisampleRenderTarget(Me),pt.updateRenderTargetMipmap(Me))}P.setRenderTarget(De,Be,st),P.setClearColor(B,j),Ct!==void 0&&(Q.viewport=Ct),P.toneMapping=mt}function $r(E,Y,le){let Q=Y.isScene===!0?Y.overrideMaterial:null;for(let se=0,Me=E.length;se<Me;se++){let Ye=E[se],{object:De,geometry:Be,group:st}=Ye,mt=Ye.material;mt.allowOverride===!0&&Q!==null&&(mt=Q),De.layers.test(le.layers)&&ea(De,Y,le,Be,mt,st)}}function ea(E,Y,le,Q,se,Me){q!==null&&se.isNodeMaterial&&q.setObject(E,se),E.onBeforeRender(P,Y,le,Q,se,Me),E.modelViewMatrix.multiplyMatrices(le.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),se.onBeforeRender(P,Y,le,Q,E,Me),se.transparent===!0&&se.side===mn&&se.forceSinglePass===!1?(se.side=ti,se.needsUpdate=!0,P.renderBufferDirect(le,Y,Q,se,E,Me),se.side=xr,se.needsUpdate=!0,P.renderBufferDirect(le,Y,Q,se,E,Me),se.side=mn):P.renderBufferDirect(le,Y,Q,se,E,Me),E.onAfterRender(P,Y,le,Q,se,Me)}function Kr(E){let Y=0;for(let le of E)le.texture!==null&&Y++;return Y}function Zi(E,Y,le){Y.isScene!==!0&&(Y=Rt);let Q=at.get(E),se=v.state.lights,Me=v.state.shadowsArray,Ye=se.state.version,De=pe.getParameters(E,se.state,Me,Y,le,v.state.lightProbeGridArray),Be=pe.getProgramCacheKey(De),st=Q.programs;Q.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?Y.environment:null,Q.fog=Y.fog;let mt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;Q.envMap=F.get(E.envMap||Q.environment,mt),Q.envMapRotation=Q.environment!==null&&E.envMap===null?Y.environmentRotation:E.envMapRotation,st===void 0&&(E.addEventListener("dispose",wt),st=new Map,Q.programs=st,Q.programVariants=new Map);let Ct=st.get(Be);if(Ct!==void 0){if(Q.currentProgram===Ct&&Q.lightsStateVersion===Ye)return ds(E,De),Ct}else De.uniforms=pe.getUniforms(E),q!==null&&E.isNodeMaterial&&q.build(E,le,De),E.onBeforeCompile(De,P),Ct=pe.acquireProgram(De,Be),st.set(Be,Ct),Q.uniforms=De.uniforms;let je=Q.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(je.clippingPlanes=he.uniform),ds(E,De),Q.needsLights=of(E),Q.lightsStateVersion=Ye,Q.needsLights&&(je.ambientLightColor.value=se.state.ambient,je.sunLights.value=se.state.sun,je.sunLightShadows.value=se.state.sunShadow,je.directionalLights.value=se.state.directional,je.directionalLightShadows.value=se.state.directionalShadow,je.spotLights.value=se.state.spot,je.spotLightShadows.value=se.state.spotShadow,je.rectAreaLights.value=se.state.rectArea,je.ltc_1.value=se.state.rectAreaLTC1,je.ltc_2.value=se.state.rectAreaLTC2,je.pointLights.value=se.state.point,je.pointLightShadows.value=se.state.pointShadow,je.hemisphereLights.value=se.state.hemi,je.sunShadowMatrix.value=se.state.sunShadowMatrix,je.sunShadowCascade.value=se.state.sunShadowCascade,je.directionalShadowMatrix.value=se.state.directionalShadowMatrix,je.spotLightMatrix.value=se.state.spotLightMatrix,je.spotLightMap.value=se.state.spotLightMap,je.pointShadowMatrix.value=se.state.pointShadowMatrix),Q.numLightProbeGrids=Kr(v.state.lightProbeGridArray),Q.currentProgram=Ct,Q.uniformsList=null,Ct}function Tr(E,Y,le,Q,se){let Me=at.get(E),Ye=Me.currentProgram.id+","+Q+","+se,De=Me.programVariants.get(Ye);return De===void 0?(De=Zi(E,Y,le),Me.programVariants.set(Ye,De)):(Me.currentProgram=De,Me.uniformsList=null,Me.outputColorSpace=Q,Me.toneMapping=se),De}function Ji(E){if(E.uniformsList===null){let Y=E.currentProgram.getUniforms();E.uniformsList=Ho.seqWithValue(Y.seq,E.uniforms)}return E.uniformsList}function ds(E,Y){let le=at.get(E);le.outputColorSpace=Y.outputColorSpace,le.batching=Y.batching,le.batchingColor=Y.batchingColor,le.instancing=Y.instancing,le.instancingColor=Y.instancingColor,le.instancingMorph=Y.instancingMorph,le.skinning=Y.skinning,le.morphTargets=Y.morphTargets,le.morphNormals=Y.morphNormals,le.morphColors=Y.morphColors,le.morphTargetsCount=Y.morphTargetsCount,le.numClippingPlanes=Y.numClippingPlanes,le.numIntersection=Y.numClipIntersection,le.vertexAlphas=Y.vertexAlphas,le.vertexTangents=Y.vertexTangents,le.toneMapping=Y.toneMapping}function rf(E,Y,le,Q,se){Y.isScene!==!0&&(Y=Rt),pt.resetTextureUnits();let Me=Y.fog,Ye=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?Y.environment:null,De=L===null?P.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Ht.workingColorSpace,Be=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,st=F.get(Q.envMap||Ye,Be),mt=Q.vertexColors===!0&&!!le.attributes.color&&le.attributes.color.itemSize===4,Ct=!!le.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),je=!!le.morphAttributes.position,Pt=!!le.morphAttributes.normal,dn=!!le.morphAttributes.color,Qt=Is;Q.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Qt=P.toneMapping);let en=le.morphAttributes.position||le.morphAttributes.normal||le.morphAttributes.color,Vn=en!==void 0?en.length:0,Ze=at.get(Q),Cn=v.state.lights;if(ge===!0&&(We===!0||E!==N)){let nn=E===N&&Q.id===D;he.setState(Q,E,nn)}let qt=!1,ps=!1;Q.version===Ze.__version?Ze.needsLights&&Ze.lightsStateVersion!==Cn.state.version||se.isBatchedMesh&&Ze.batching===!1||!se.isBatchedMesh&&Ze.batching===!0||se.isBatchedMesh&&Ze.batchingColor===!0&&se._colorsTexture===null||se.isBatchedMesh&&Ze.batchingColor===!1&&se._colorsTexture!==null||se.isInstancedMesh&&Ze.instancing===!1||!se.isInstancedMesh&&Ze.instancing===!0||se.isSkinnedMesh&&Ze.skinning===!1||!se.isSkinnedMesh&&Ze.skinning===!0||se.isInstancedMesh&&Ze.instancingColor===!0&&se.instanceColor===null||se.isInstancedMesh&&Ze.instancingColor===!1&&se.instanceColor!==null||se.isInstancedMesh&&Ze.instancingMorph===!0&&se.morphTexture===null||se.isInstancedMesh&&Ze.instancingMorph===!1&&se.morphTexture!==null||Ze.envMap!==st||Q.fog===!0&&Ze.fog!==Me||Ze.numClippingPlanes!==void 0&&(Ze.numClippingPlanes!==he.numPlanes||Ze.numIntersection!==he.numIntersection)||Ze.vertexAlphas!==mt||Ze.vertexTangents!==Ct||Ze.morphTargets!==je||Ze.morphNormals!==Pt||Ze.morphColors!==dn||Ze.morphTargetsCount!==Vn||Ze.numLightProbeGrids!==Kr(v.state.lightProbeGridArray)?qt=!0:(Ze.outputColorSpace!==De||Ze.toneMapping!==Qt)&&(ps=!0):(qt=!0,Ze.__version=Q.version);let kn=Ze.currentProgram;(qt===!0||ps===!0)&&(kn=ps===!0?Tr(Q,Y,se,De,Qt):Zi(Q,Y,se),q&&Q.isNodeMaterial&&q.onUpdateProgram(Q,kn,Ze));let Fs=!1,Nn=!1,ms=!1,Ut=kn.getUniforms(),Pn=Ze.uniforms;if(Ce.useProgram(kn.program)&&(Fs=!0,Nn=!0,ms=!0),Q.id!==D&&(D=Q.id,Nn=!0),Fs||N!==E){Ce.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Ut.setValue(Z,"projectionMatrix",E.projectionMatrix),Ut.setValue(Z,"viewMatrix",E.matrixWorldInverse);let gn=Ut.map.cameraPosition;gn!==void 0&&gn.setValue(Z,dt.setFromMatrixPosition(E.matrixWorld)),jt.logarithmicDepthBuffer&&Ut.setValue(Z,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Ut.setValue(Z,"isOrthographic",E.isOrthographicCamera===!0),N!==E&&(N=E,Nn=!0,ms=!0)}if(Ze.needsLights&&(Cn.state.sunShadowMap.length>0&&Ut.setValue(Z,"sunShadowMap",Cn.state.sunShadowMap,pt),Cn.state.directionalShadowMap.length>0&&Ut.setValue(Z,"directionalShadowMap",Cn.state.directionalShadowMap,pt),Cn.state.spotShadowMap.length>0&&Ut.setValue(Z,"spotShadowMap",Cn.state.spotShadowMap,pt),Cn.state.pointShadowMap.length>0&&Ut.setValue(Z,"pointShadowMap",Cn.state.pointShadowMap,pt)),se.isSkinnedMesh){Ut.setOptional(Z,se,"bindMatrix"),Ut.setOptional(Z,se,"bindMatrixInverse");let nn=se.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),Ut.setValue(Z,"boneTexture",nn.boneTexture,pt))}se.isBatchedMesh&&(Ut.setOptional(Z,se,"batchingTexture"),Ut.setValue(Z,"batchingTexture",se._matricesTexture,pt),Ut.setOptional(Z,se,"batchingIdTexture"),Ut.setValue(Z,"batchingIdTexture",se._indirectTexture,pt),Ut.setOptional(Z,se,"batchingColorTexture"),se._colorsTexture!==null&&Ut.setValue(Z,"batchingColorTexture",se._colorsTexture,pt));let wi=le.morphAttributes;if((wi.position!==void 0||wi.normal!==void 0||wi.color!==void 0)&&W.update(se,le,kn),(Nn||Ze.receiveShadow!==se.receiveShadow)&&(Ze.receiveShadow=se.receiveShadow,Ut.setValue(Z,"receiveShadow",se.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&Y.environment!==null&&(Pn.envMapIntensity.value=Y.environmentIntensity),Pn.dfgLUT!==void 0&&(Pn.dfgLUT.value=Ev()),Nn){if(Ut.setValue(Z,"toneMappingExposure",P.toneMappingExposure),Ze.needsLights&&xl(Pn,ms),Me&&Q.fog===!0&&Ie.refreshFogUniforms(Pn,Me),Ie.refreshMaterialUniforms(Pn,Q,ae,fe,v.state.transmissionRenderTarget[E.id]),Ze.needsLights&&Ze.numLightProbeGrids>0){let nn=S,gn=0;for(let Ti of v.state.lightProbeGridArray)Ti.texture!==null&&(nn.textures[gn]=Ti.texture,nn.min[gn]=Ti.boundingBox.min,nn.max[gn]=Ti.boundingBox.max,nn.resolution[gn]=Ti.resolution,nn.intensity[gn]=Ti.intensity,gn++);for(let Ti in nn)nn[Ti].length=gn;Pn.probesSH.value=nn.textures,Pn.probesMin.value=nn.min,Pn.probesMax.value=nn.max,Pn.probesResolution.value=nn.resolution,Pn.probesIntensity.value=nn.intensity}Ho.upload(Z,Ji(Ze),Pn,pt)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Ho.upload(Z,Ji(Ze),Pn,pt),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Ut.setValue(Z,"center",se.center),Ut.setValue(Z,"modelViewMatrix",se.modelViewMatrix),Ut.setValue(Z,"normalMatrix",se.normalMatrix),Ut.setValue(Z,"modelMatrix",se.matrixWorld),Q.uniformsGroups!==void 0){let nn=Q.uniformsGroups;for(let gn=0,Ti=nn.length;gn<Ti;gn++){let vl=nn[gn];He.update(vl,kn),He.bind(vl,kn)}}return kn}function xl(E,Y){E.ambientLightColor.needsUpdate=Y,E.sunLights.needsUpdate=Y,E.sunLightShadows.needsUpdate=Y,E.directionalLights.needsUpdate=Y,E.directionalLightShadows.needsUpdate=Y,E.pointLights.needsUpdate=Y,E.pointLightShadows.needsUpdate=Y,E.spotLights.needsUpdate=Y,E.spotLightShadows.needsUpdate=Y,E.rectAreaLights.needsUpdate=Y,E.hemisphereLights.needsUpdate=Y}function of(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(E,Y,le){let Q=at.get(E);Q.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),at.get(E.texture).__webglTexture=Y,at.get(E.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:le,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,Y){let le=at.get(E);le.__webglFramebuffer=Y,le.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(E,Y=0,le=0){L=E,U=Y,I=le;let Q=null,se=!1,Me=!1;if(E){let De=at.get(E);if(De.__useDefaultFramebuffer!==void 0){Ce.bindFramebuffer(Z.FRAMEBUFFER,De.__webglFramebuffer),G.copy(E.viewport),K.copy(E.scissor),ie=E.scissorTest,Ce.viewport(G),Ce.scissor(K),Ce.setScissorTest(ie),D=-1;return}else if(De.__webglFramebuffer===void 0)pt.setupRenderTarget(E);else if(De.__hasExternalTextures)pt.rebindTextures(E,at.get(E.texture).__webglTexture,at.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let mt=E.depthTexture;if(De.__boundDepthTexture!==mt){if(mt!==null&&at.has(mt)&&(E.width!==mt.image.width||E.height!==mt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");pt.setupDepthRenderbuffer(E)}}let Be=E.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(Me=!0);let st=at.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(st[Y])?Q=st[Y][le]:Q=st[Y],se=!0):E.samples>0&&pt.useMultisampledRTT(E)===!1?Q=at.get(E).__webglMultisampledFramebuffer:Array.isArray(st)?Q=st[le]:Q=st,G.copy(E.viewport),K.copy(E.scissor),ie=E.scissorTest}else G.copy(Te).multiplyScalar(ae).round(),K.copy(qe).multiplyScalar(ae).round(),ie=Ee;if(le!==0&&(Q=k),Ce.bindFramebuffer(Z.FRAMEBUFFER,Q)&&Ce.drawBuffers(E,Q),Ce.viewport(G),Ce.scissor(K),Ce.setScissorTest(ie),se){let De=at.get(E.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_CUBE_MAP_POSITIVE_X+Y,De.__webglTexture,le)}else if(Me){let De=Y;for(let Be=0;Be<E.textures.length;Be++){let st=at.get(E.textures[Be]);Z.framebufferTextureLayer(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0+Be,st.__webglTexture,le,De)}}else if(E!==null&&le!==0){let De=at.get(E.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,De.__webglTexture,le)}D=-1};function yl(E){let Y=at.get(E);return(Y.__readFormat!==E.format||Y.__readType!==E.type)&&(Y.__readFormat=E.format,Y.__readType=E.type,Y.__formatReadable=jt.textureFormatReadable(E.format),Y.__typeReadable=jt.textureTypeReadable(E.type)),Y}this.readRenderTargetPixels=function(E,Y,le,Q,se,Me,Ye,De=0){if(!(E&&E.isWebGLRenderTarget)){ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=at.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ye!==void 0&&(Be=Be[Ye]),Array.isArray(Be)&&(Be=Be[0]),Be){let st=Ce.getBoundFramebuffer(Z.READ_FRAMEBUFFER);Ce.bindFramebuffer(Z.READ_FRAMEBUFFER,Be);try{let mt=E.textures[De],Ct=mt.format,je=mt.type;E.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+De);let Pt=yl(mt);if(Pt.__formatReadable===!1){ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Pt.__typeReadable===!1){ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=E.width-Q&&le>=0&&le<=E.height-se&&Z.readPixels(Y,le,Q,se,Re.convert(Ct),Re.convert(je),Me)}finally{Ce.bindFramebuffer(Z.READ_FRAMEBUFFER,st)}}},this.readRenderTargetPixelsAsync=async function(E,Y,le,Q,se,Me,Ye,De=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=at.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ye!==void 0&&(Be=Be[Ye]),Array.isArray(Be)&&(Be=Be[0]),Be)if(Y>=0&&Y<=E.width-Q&&le>=0&&le<=E.height-se){let st=Ce.getBoundFramebuffer(Z.READ_FRAMEBUFFER);Ce.bindFramebuffer(Z.READ_FRAMEBUFFER,Be);let mt=E.textures[De],Ct=mt.format,je=mt.type;E.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+De);let Pt=yl(mt);if(Pt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Pt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let dn=Z.createBuffer();Z.bindBuffer(Z.PIXEL_PACK_BUFFER,dn),Z.bufferData(Z.PIXEL_PACK_BUFFER,Me.byteLength,Z.STREAM_READ),Z.readPixels(Y,le,Q,se,Re.convert(Ct),Re.convert(je),0),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null),Ce.bindFramebuffer(Z.READ_FRAMEBUFFER,st);let Qt=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);return Z.flush(),await kp(Z,Qt,4),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,dn),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,Me),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null),Z.deleteBuffer(dn),Z.deleteSync(Qt),Me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,Y=null,le=0){let Q=Math.pow(2,-le),se=Math.floor(E.image.width*Q),Me=Math.floor(E.image.height*Q),Ye=Y!==null?Y.x:0,De=Y!==null?Y.y:0;pt.setTexture2D(E,0),Ce.activeTexture(Z.TEXTURE0),Z.copyTexSubImage2D(Z.TEXTURE_2D,le,0,0,Ye,De,se,Me),Ce.unbindTexture()},this.copyTextureToTexture=function(E,Y,le=null,Q=null,se=0,Me=0){let Ye,De,Be,st,mt,Ct,je,Pt,dn,Qt=E.isCompressedTexture?E.mipmaps[Me]:E.image;if(le!==null)Ye=le.max.x-le.min.x,De=le.max.y-le.min.y,Be=le.isBox3?le.max.z-le.min.z:1,st=le.min.x,mt=le.min.y,Ct=le.isBox3?le.min.z:0;else{let Ut=Math.pow(2,-se);Ye=Math.floor(E.width*Ut),De=Math.floor(E.height*Ut),E.isDataArrayTexture?Be=Qt.depth:E.isData3DTexture?Be=Math.floor(Qt.depth*Ut):Be=1,st=0,mt=0,Ct=0}Q!==null?(je=Q.x,Pt=Q.y,dn=Q.z):(je=0,Pt=0,dn=0);let en=Re.convert(Y.format),Vn=Re.convert(Y.type),Ze;Y.isData3DTexture?(pt.setTexture3D(Y,0),Ze=Z.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(pt.setTexture2DArray(Y,0),Ze=Z.TEXTURE_2D_ARRAY):(pt.setTexture2D(Y,0),Ze=Z.TEXTURE_2D),Ce.activeTexture(Z.TEXTURE0),Ce.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,Y.flipY),Ce.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),Ce.pixelStorei(Z.UNPACK_ALIGNMENT,Y.unpackAlignment);let Cn=Ce.getParameter(Z.UNPACK_ROW_LENGTH),qt=Ce.getParameter(Z.UNPACK_IMAGE_HEIGHT),ps=Ce.getParameter(Z.UNPACK_SKIP_PIXELS),kn=Ce.getParameter(Z.UNPACK_SKIP_ROWS),Fs=Ce.getParameter(Z.UNPACK_SKIP_IMAGES);Ce.pixelStorei(Z.UNPACK_ROW_LENGTH,Qt.width),Ce.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,Qt.height),Ce.pixelStorei(Z.UNPACK_SKIP_PIXELS,st),Ce.pixelStorei(Z.UNPACK_SKIP_ROWS,mt),Ce.pixelStorei(Z.UNPACK_SKIP_IMAGES,Ct);let Nn=E.isDataArrayTexture||E.isData3DTexture,ms=Y.isDataArrayTexture||Y.isData3DTexture;if(E.isDepthTexture){let Ut=at.get(E),Pn=at.get(Y),wi=at.get(Ut.__renderTarget),nn=at.get(Pn.__renderTarget);Ce.bindFramebuffer(Z.READ_FRAMEBUFFER,wi.__webglFramebuffer),Ce.bindFramebuffer(Z.DRAW_FRAMEBUFFER,nn.__webglFramebuffer);for(let gn=0;gn<Be;gn++)Nn&&(Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,at.get(E).__webglTexture,se,Ct+gn),Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,at.get(Y).__webglTexture,Me,dn+gn)),Z.blitFramebuffer(st,mt,st+Ye,mt+De,je,Pt,je+Ye,Pt+De,Z.DEPTH_BUFFER_BIT,Z.NEAREST);Ce.bindFramebuffer(Z.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else if(se!==0||E.isRenderTargetTexture||at.has(E)){let Ut=at.get(E),Pn=at.get(Y);Ce.bindFramebuffer(Z.READ_FRAMEBUFFER,T),Ce.bindFramebuffer(Z.DRAW_FRAMEBUFFER,R);for(let wi=0;wi<Be;wi++)Nn?Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Ut.__webglTexture,se,Ct+wi):Z.framebufferTexture2D(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Ut.__webglTexture,se),ms?Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Pn.__webglTexture,Me,dn+wi):Z.framebufferTexture2D(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Pn.__webglTexture,Me),se!==0?Z.blitFramebuffer(st,mt,st+Ye,mt+De,je,Pt,je+Ye,Pt+De,Z.COLOR_BUFFER_BIT,Z.NEAREST):ms?Z.copyTexSubImage3D(Ze,Me,je,Pt,dn+wi,st,mt,Ye,De):Z.copyTexSubImage2D(Ze,Me,je,Pt,st,mt,Ye,De);Ce.bindFramebuffer(Z.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else ms?E.isDataTexture||E.isData3DTexture?Z.texSubImage3D(Ze,Me,je,Pt,dn,Ye,De,Be,en,Vn,Qt.data):Y.isCompressedArrayTexture?Z.compressedTexSubImage3D(Ze,Me,je,Pt,dn,Qt.width,Qt.height,Be,en,Qt.data):Z.texSubImage3D(Ze,Me,je,Pt,dn,Ye,De,Be,en,Vn,Qt):E.isDataTexture?Z.texSubImage2D(Z.TEXTURE_2D,Me,je,Pt,Ye,De,en,Vn,Qt.data):E.isCompressedTexture?Z.compressedTexSubImage2D(Z.TEXTURE_2D,Me,je,Pt,Qt.width,Qt.height,en,Qt.data):Z.texSubImage2D(Z.TEXTURE_2D,Me,je,Pt,Ye,De,en,Vn,Qt);Ce.pixelStorei(Z.UNPACK_ROW_LENGTH,Cn),Ce.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,qt),Ce.pixelStorei(Z.UNPACK_SKIP_PIXELS,ps),Ce.pixelStorei(Z.UNPACK_SKIP_ROWS,kn),Ce.pixelStorei(Z.UNPACK_SKIP_IMAGES,Fs),Me===0&&Y.generateMipmaps===!0&&Y.mipmapsAutoUpdate===!0&&Z.generateMipmap(Ze),Ce.unbindTexture()},this.initRenderTarget=function(E){at.get(E).__webglFramebuffer===void 0&&pt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?pt.setTextureCube(E,0):E.isData3DTexture?pt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?pt.setTexture2DArray(E,0):pt.setTexture2D(E,0),Ce.unbindTexture()},this.resetState=function(){U=0,I=0,L=null,Ce.reset(),Oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ht._getUnpackColorSpace()}};var{sin:Nm,cos:wv,PI:Xn,abs:Ob,hypot:Tv,floor:Bb}=Math,bi=2.3,js=.3,Wr=n=>{let e=new rs;return n(e),e.getSpacedPoints(180).slice(0,-1)},Av=(n,e,t,i,s)=>{n.moveTo(0,t),n.lineTo(e-s,t),n.quadraticCurveTo(e,t,e,t+s),n.lineTo(e,i-s),n.quadraticCurveTo(e,i,e-s,i),n.lineTo(-e+s,i),n.quadraticCurveTo(-e,i,-e,i-s),n.lineTo(-e,t+s),n.quadraticCurveTo(-e,t,-e+s,t),n.lineTo(0,t)},ll={arch:{sill:bi,pts:()=>Wr(n=>{n.moveTo(0,js),n.lineTo(bi,js),n.lineTo(bi,2.75),n.absarc(0,2.75,bi,0,Xn,!1),n.lineTo(-bi,js),n.lineTo(0,js)})},rect:{sill:bi,bars:"cross",pts:()=>Wr(n=>Av(n,bi,js,4.85,.16))},circle:{pts:()=>Wr(n=>n.absarc(0,2.75,2.35,-Xn/2,Xn*1.5,!1))},gothic:{sill:bi,bars:"mid",pts:()=>Wr(n=>{n.moveTo(0,js),n.lineTo(bi,js),n.lineTo(bi,2.5),n.quadraticCurveTo(bi,4.3,0,5.35),n.quadraticCurveTo(-bi,4.3,-bi,2.5),n.lineTo(-bi,js),n.lineTo(0,js)})},hexwin:{pts:()=>Wr(n=>{let t=i=>[wv(i*Xn/3-Xn/3)*2.55,2.7+Nm(i*Xn/3-Xn/3)*2.55];n.moveTo(0,t(0)[1]);for(let i=0;i<6;i++)n.lineTo(...t(i));n.lineTo(0,t(0)[1])})},cloud:{pts:()=>Wr(n=>{n.moveTo(0,.55),n.lineTo(1.5,.55),n.absarc(1.5,1.6,1.05,-Xn/2,Xn*.32,!1),n.absarc(1.25,3.2,.98,-Xn*.12,Xn*.62,!1),n.absarc(-.15,3.85,1.12,Xn*.1,Xn*.95,!1),n.absarc(-1.4,2.95,.95,Xn*.42,Xn*1.12,!1),n.absarc(-1.5,1.6,1.05,Xn*.68,Xn*1.5,!1),n.lineTo(0,.55)})},heart:{pts:()=>Wr(n=>{n.moveTo(0,.3),n.bezierCurveTo(.9,1.15,2.6,2.1,2.6,3.55),n.bezierCurveTo(2.6,5.35,.55,5.5,0,4.2),n.bezierCurveTo(-.55,5.5,-2.6,5.35,-2.6,3.55),n.bezierCurveTo(-2.6,2.1,-.9,1.15,0,.3)})}};function cl(n,e){let t=n.length;return n.map((i,s)=>{let r=n[(s+t-2)%t],o=n[(s+2)%t],a=o.x-r.x,l=o.y-r.y,c=Tv(a,l)||1;return new me(i.x+l/c*e,i.y-a/c*e)})}function Um(n,e){let t=cl(n,.13).filter(s=>s.y>1.05),i=[0];for(let s=1;s<t.length;s++)i[s]=i[s-1]+t[s].distanceTo(t[s-1]);return Array.from({length:e},(s,r)=>{let o=r/(e-1)*i.at(-1),a=i.findIndex(l=>l>=o);return t[a<0?t.length-1:a]})}var Wh={"":{color:"#ffffff"},fwood:{color:"#b0743f",rough:.6},fmint:{color:"#8fdcc0"},fpink:{color:"#ffa9bf"},fblack:{color:"#39404a",rough:.35},fcandy:{candy:!0,color:"#ffffff"},fgold:{color:"#ffc94f",rough:.24,metal:.8}},Fm={cwhite:["#ffffff"],cred:["#d8434a"],cgreen:["#4f9c74"],cdots:["#ffd1dc","dots"],csky:["#5b6fd0","stars"]};function Om(n){let e=new Fn(1,1,40,36),t=e.attributes.position;for(let i=0;i<t.count;i++){let s=t.getX(i)+.5,r=t.getY(i)+.5,o=Math.exp(-((r-.36)**2)/.022),a=1.15*(1-.5*o)*(.86+.14*r),l=s*a;t.setXYZ(i,n*(2.95-l),-.1+r*5.6,Nm(s*Xn*9)*.075*(1-.4*o)+o*.06)}if(n>0){let i=e.index.array;for(let s=0;s<i.length;s+=3)[i[s],i[s+1]]=[i[s+1],i[s]]}return e.computeVertexNormals(),e}var{sin:Yt,cos:Qs,PI:tn,min:Xr,max:Yu,exp:Hb,abs:Gb,random:Xo}=Math,br=(n,e,t)=>new V(n,e,t);function Bm({std:n,mesh:e,sph:t,canvasTex:i,glow:s,sprite:r,calm:o}){let a=n("#2a1c1a",{roughness:.25}),l=new pn({color:"#fff"}),c=n("#f58ea0",{roughness:.5}),h=(w,v,g,M,O,P,X=P,q=P)=>{let k=e(t,w,v,g,M,O);return k.scale.set(P,X,q),k},f=(w,v,g,M,O=24)=>e(new li(new ei(w.map(P=>br(...P))),O,v,10),g,M),u=(w,v,g,M,O)=>{let P=f(w,1,M,O,40),X=P.geometry.attributes.position,q=new ei(w.map(T=>br(...T))),k=br();for(let T=0;T<=40;T++){let R=T/40,U=q.getPointAt(R),I=v+(g-v)*R;for(let L=0;L<=10;L++){let D=T*11+L;k.fromBufferAttribute(X,D).sub(U).setLength(I).add(U),X.setXYZ(D,k.x,k.y,k.z)}}return P.geometry.computeVertexNormals(),h(M,O,...w.at(-1),g),P},d=(w,v,g)=>i(512,256,(M,O,P)=>{if(M.fillStyle=w,M.fillRect(0,0,O,P),M.fillStyle=v,M.strokeStyle=v,M.lineCap="round",g==="stripe")for(let X=0;X<14;X++){M.lineWidth=11,M.beginPath();let q=(X+.5)*O/14;M.moveTo(q,6),M.quadraticCurveTo(q+13,70,q-3,118+X%3*16),M.stroke()}if(g==="patch")for(let[X,q,k,T]of[[90,50,62,"#ee9a4a"],[250,74,56,"#3f3531"],[400,40,66,"#ee9a4a"],[330,130,34,"#3f3531"]])M.fillStyle=T,M.beginPath(),M.ellipse(X,q,k,k*.72,X,0,7),M.fill();for(let X=0;X<500;X++){M.strokeStyle=X%2?"rgba(255,255,255,.09)":"rgba(60,25,5,.07)",M.lineWidth=2;let q=Xo()*O,k=Xo()*P;M.beginPath(),M.moveTo(q,k),M.lineTo(q+3,k+10),M.stroke()}});function _(w,v,g,M,O,P){let X=[],q=[];for(let k of[-1,1]){let T=e(new ai(O*.85,.013,8,18,tn),a,w,k*v,g,M,!1);T.rotation.set(0,k*.35,tn),X.push(T);let R=new Se;R.position.set(k*v,g,M-.02),R.rotation.y=k*.35,w.add(R),q.push(R),P&&h(n(P,{roughness:.15}),R,0,0,0,O,O*1.08,.03),h(a,R,0,0,P?.018:0,P?O*.55:O,P?O*.9:O*1.05,.028),e(t,l,R,O*.3,O*.38,.045,!1).scale.setScalar(O*.24)}return(k,T)=>{X.forEach(R=>{R.visible=k<.5}),q.forEach(R=>{R.visible=k>=.5,R.scale.y=T?.12:1})}}function y({fur:w,belly:v,kind:g,mark:M,iris:O,dog:P,ear:X}){let q=new Se,k=d(w,M||w,g),T=n("#fff",{map:k,roughness:.95}),R=n(w,{roughness:.95}),U=n(v,{roughness:.95}),I=n(X||w,{roughness:.95}),L=e(new Qn(.8,.84,.11,40),n(P?"#6fa8d6":"#e9788b",{roughness:1}),q,0,.055,0);L.scale.z=.72;let D=e(new ai(.78,.085,12,48),n(P?"#8fc1e8":"#f79aa8",{roughness:1}),q,0,.12,0);D.rotation.x=tn/2,D.scale.y=.72;let N=new Se;N.position.y=.13,q.add(N);let G=h(T,N,-.06,.25,-.06,.56,.33,.4);G.rotation.y=.1,h(T,N,-.36,.2,.08,.31,.27,.32);let K=h(R,N,.3,.2,.08,.25,.23,.25);for(let[Ee,ee]of[[.24,.4],[.5,.36]]){let ue=h(U,N,Ee,.055,ee,.125,.07,.1);ue.rotation.y=-.3}h(U,N,-.24,.06,.37,.15,.07,.095);let ie=new Se;N.add(ie),P?u([[-.6,.2,-.05],[-.74,.27,.08],[-.7,.36,.2]],.075,.045,R,ie):u([[-.6,.12,-.08],[-.76,.09,.16],[-.55,.08,.42],[-.2,.09,.5],[.04,.09,.47]],.075,.055,R,ie);let B=new Se;if(N.add(B),h(R,B,0,0,0,.29,.245,.245),g==="stripe")for(let Ee of[-.07,0,.07])f([[Ee,.225,.1],[Ee*1.1,.17,.185]],.013,n(M),B,6);let j=[];if(P){for(let Ee of[-1,1]){let ee=new Se;ee.position.set(Ee*.2,.15,0),B.add(ee);let ue=h(I,ee,Ee*.07,-.12,.03,.075,.17,.11);ue.rotation.z=Ee*.3,j.push(ee)}h(U,B,0,-.075,.2,.13,.095,.12),h(a,B,0,-.025,.315,.045,.034,.03)}else{for(let Ee of[-1,1]){let ee=new Se;ee.position.set(Ee*.165,.16,-.01),ee.rotation.z=-Ee*.3,B.add(ee);let ue=e(new Tn(.105,.2,20),R,ee,0,.07,0);ue.scale.z=.55;let ge=e(new Tn(.062,.13,16),c,ee,0,.055,.035,!1);ge.scale.z=.45,j.push(ee)}for(let Ee of[-1,1])h(U,B,Ee*.048,-.075,.212,.062,.05,.05);e(t,c,B,0,-.03,.252,!1).scale.set(.026,.019,.017);for(let Ee of[-1,1])for(let ee of[-.1,.08]){let ue=f([[Ee*.08,-.07,.24],[Ee*.22,-.06+ee*.5,.25],[Ee*.34,-.07+ee,.2]],.0045,l,B,8);ue.castShadow=!1}}let oe=_(B,P?.105:.112,P?.035:.03,.222,P?.036:.05,O),fe=e(t,c,B,0,P?-.17:-.115,P?.26:.235,!1);fe.scale.set(P?.045:.026,P?.06:.024,.02);let ae=0,Pe=0,Ge=0,Te=1,qe=9;return{g:q,r:.75,y:.35,word:P?"\u10F0\u10D0\u10D5!":"\u10DB\u10D8\u10D0\u10E3!",tap(){return Pe=1,Ge=6,qe=0,this.word},tick(Ee,ee){Ge>0&&(Ge-=ee)<=0&&(Pe=0),ae+=(Pe-ae)*Xr(1,ee*(Pe?6:2.2)),qe+=ee;let ue=o?0:1,ge=Yt(Ee*1.7)*.018*ue;G.scale.y=.33+ge,K.scale.y=.23+ae*.09+ge*.5,K.position.y=.2+ae*.08;let We=ae>.5?Yu(0,Yt(Xr(tn,qe*7)))*.05*ue:0;return B.position.set(.4-ae*.05,.2+ae*.36+ge*.6+We,.3-ae*.07),B.rotation.set(.2*(1-ae),-.1+Yt(Ee*.9)*.22*ae*ue,-.3*(1-ae)+Yt(Ee*1.3)*.1*ae*ue),oe(ae,ae>.8&&Yt(Ee*1.1)>.985),fe.visible=ae>.5,j.forEach((Ae,dt)=>{let $e=dt?1:-1;P?Ae.rotation.z=$e*(.05+ae*.2+Yt(Ee*9)*.12*ae*ue):Ae.rotation.x=-.25*(1-ae)+(Yt(Ee*2.3+dt)>.97?.25:0)*ue}),P?ie.rotation.y=Yt(Ee*13)*.32*ae*ue:ie.rotation.y=Yt(Ee*1.8)*.05*(.4+ae)*ue,(!ae||ae<.1)&&(Te-=ee)<=0&&!o?(Te=2.6,"z"):""},z:br(.5,.75,.4)}}function p(){let w=new Se,v=new Se;w.add(v);let g=n("#8a6248",{roughness:1}),M=n("#f2d6b3",{roughness:.9});h(g,v,-.06,.33,0,.43,.34,.36);let O=new Tn(.036,.19,7);O.translate(0,.08,0);let P=190,X=new jn(O,n("#5f4030",{roughness:.8}),P),q=new Kt,k=br(0,1,0),T=0;X.castShadow=!0;for(let B=0;T<P&&B<900;B++){let j=1-(B+.5)/260*2;if(j<-.45)break;let oe=B*2.39996,fe=Math.sqrt(1-j*j),ae=br(Qs(oe)*fe,j,Yt(oe)*fe);ae.x>.62||(q.position.set(-.06+ae.x*.42,.33+ae.y*.33,ae.z*.35),ae.x-=.35,ae.y+=.15,q.quaternion.setFromUnitVectors(k,ae.normalize()),q.updateMatrix(),X.setMatrixAt(T++,q.matrix))}X.count=T,v.add(X);let R=new Se;v.add(R),h(M,R,0,0,0,.23,.21,.22);let U=e(new Tn(.115,.24,20),M,R,0,-.03,.24);U.rotation.x=tn/2,h(a,R,0,-.03,.365,.042);for(let B of[-1,1]){h(g,R,B*.17,.16,0,.065,.07,.03);let j=h(c,R,B*.13,-.06,.17,.04,.026,.02);j.castShadow=!1}let I=_(R,.09,.045,.192,.034),L=[[.2,.2],[.2,-.16],[-.26,.2],[-.26,-.16]].map(([B,j])=>h(M,v,B,.04,j,.09,.05,.07)),D=0,N=0,G=0,K=9,ie=2;return{g:w,r:.6,y:.35,word:"\u10E4\u10E8\u10E3\u10E2!",z:br(.4,.75,.3),tap(){return N=1,G=6,K=0,this.word},tick(B,j){G>0&&(G-=j)<=0&&(N=0),D+=(N-D)*Xr(1,j*(N?6:2.2)),K+=j;let oe=o?0:1;return R.position.set(.2+D*.16,.2+D*.1,.1),R.rotation.set(.35*(1-D),.75+Yt(B*1.2)*.15*D*oe,0),R.scale.setScalar(.82+.18*D),I(D,Yt(B*1.3)>.985),v.position.y=Yu(0,Yt(Xr(tn*2,K*9)))*.16*oe,v.scale.y=1+Yt(B*1.8)*.02*oe,v.rotation.y=-.3,L.forEach((fe,ae)=>{fe.position.x=[.2,.2,-.26,-.26][ae]+Yt(B*9+ae*tn/2)*.02*D*oe}),D<.1&&(ie-=j)<=0&&!o?(ie=2.8,"z"):""}}}let m=()=>new Wi({color:"#dff4ff",transparent:!0,opacity:.22,roughness:.04,depthWrite:!1,side:mn});function x(){let w=new Se,v=.52,g=2.45,M=e(new An(v,40,28,0,tn*2,.6,tn-.6),m(),w,0,.5,0,!1);M.renderOrder=4;let O=e(new ai(v*Yt(.6),.024,10,40),n("#e8f8ff",{roughness:.1}),w,0,.5+v*Qs(.6),0);O.rotation.x=tn/2;let P=e(new An(v*.96,36,20,0,tn*2,1.05,tn-1.05),new Wi({color:"#58bdf0",transparent:!0,opacity:.42,roughness:.1,depthWrite:!1}),w,0,.5,0,!1);P.renderOrder=2;let X=e(new Lo(v*.96*Yt(1.05),36),new _i({color:"#9fe0ff",transparent:!0,opacity:.6,roughness:.1,depthWrite:!1}),w,0,.5+v*.96*Qs(1.05),0,!1);X.rotation.x=-tn/2,X.renderOrder=3,h(n("#f0d59a",{roughness:1}),w,0,.1,0,.33,.09,.33);let q=n("#35a865",{side:mn}),k=[[-.2,-.1,.42],[-.12,-.2,.3],[.24,-.12,.34]].map(([G,K,ie])=>{let B=new Se;return B.position.set(G,.12,K),w.add(B),u([[0,0,0],[.03,ie*.35,0],[-.03,ie*.7,0],[.02,ie,0]],.03,.01,q,B),B}),T=new Se,R=n("#ff8126",{roughness:.4});w.add(T),h(R,T,0,0,0,.125,.085,.055);let U=new Se;U.position.x=-.11,T.add(U);let I=e(new Tn(.08,.13,4),R,U,-.05,0,0);I.rotation.z=-tn/2,I.scale.z=.25,h(l,T,.02,0,0,.022,.083,.054);let L=e(new Tn(.045,.09,4),R,T,-.01,.09,0);L.scale.z=.3;for(let G of[-1,1])h(l,T,.075,.022,G*.04,.022),h(a,T,.082,.024,G*.055,.013);let D=9,N=Array.from({length:5},(G,K)=>e(t,new pn({color:"#fff",transparent:!0,opacity:.7}),w,.1,.2,0,!1));return{g:w,r:.6,y:.5,word:"\u10ED\u10E7\u10E3\u10DB\u10DE!",tap(){return D=0,"splash"},tick(G,K){D+=K;let ie=o?.3:1,B=G*.8*ie;if(U.rotation.y=Yt(G*9)*.5,k.forEach((j,oe)=>{j.rotation.z=Yt(G*1.3+oe)*.1}),D<1.1){let j=D/1.1;T.position.set(-.3+j*.6,.55+Yt(j*tn)*.85,.05),T.rotation.set(0,0,Qs(j*tn)*1.15)}else T.position.set(Qs(B)*.25,.46+Yt(G*1.1)*.07,Yt(B)*.2),T.rotation.set(0,-B-tn/2,0),Yt(B)!==9&&(T.rotation.y=Math.atan2(-Qs(B)*.2,-Yt(B)*.25));return N.forEach((j,oe)=>{let fe=(G*.35+oe*.2)%1;j.position.set(.24+Yt(G*3+oe*2)*.02,.16+fe*.56,-.08),j.scale.setScalar(.014+oe%3*.006)}),""}}}function A(){let w=new Se,v=new Se;w.add(v),e(new Qn(.4,.47,.2,40),n("#9b5b34",{roughness:.5}),v,0,.1,0);let g=e(new ai(.405,.03,10,40),n("#ffc94f",{roughness:.25,metalness:.7}),v,0,.2,0);g.rotation.x=tn/2;let M=e(new An(.47,40,28),m(),v,0,.58,0,!1);M.renderOrder=4,e(new An(.44,30,14,0,tn*2,tn*.68,tn*.32),n("#fff",{roughness:1}),v,0,.58,0,!1);let O=e(new Qn(.37,.37,.02,30),n("#fff",{roughness:1}),v,0,.345,0,!1),P=e(new wn(.2,.16,.16),n("#e0574f"),v,.08,.43,.04,!1),X=e(new Tn(.17,.13,4),n("#fff",{roughness:1}),v,.08,.575,.04,!1);X.rotation.y=tn/4;let q=e(new Fn(.06,.07),new pn({color:"#ffd45e"}),v,.08,.43,.122,!1);for(let[N,G,K]of[[-.16,0,1],[-.05,-.17,.8]])for(let ie=0;ie<3;ie++)e(new Tn((.1-ie*.023)*K,.13*K,12),n(ie===2?"#dff3ea":"#2f8f5b"),v,N,.4+ie*.075*K,G,!1);let k=70,T=new Float32Array(k*3),R=Array.from({length:k},()=>({a:Xo()*7,r:Xo()*.33,y:Xo(),v:.3+Xo()*.7})),U=new sn;U.setAttribute("position",new Wn(T,3));let I=new Nr(U,new hr({map:s,color:"#fff",size:.055,transparent:!0,depthWrite:!1}));I.frustumCulled=!1,v.add(I);let L=9,D=.25;return{g:w,r:.55,y:.5,word:"",tap(){return L=0,D=1.6,""},tick(N,G){L+=G,D+=(.22-D)*Xr(1,G*.35);let K=L<1?Yt(L*26)*(1-L):0;return v.rotation.z=K*.22,v.position.x=K*.05,R.forEach((ie,B)=>{ie.y-=G*ie.v*.22*(.6+D),ie.a+=G*D*2.4*(o?.3:1),ie.y<0&&(ie.y=1);let j=-.2+ie.y*.58,oe=Math.sqrt(Yu(.01,.42*.42-j*j)),fe=Xr(ie.r,oe*.95);T[B*3]=Qs(ie.a)*fe,T[B*3+1]=.58+j,T[B*3+2]=Yt(ie.a)*fe}),U.attributes.position.needsUpdate=!0,""}}}function S(){let w=new Se,v=new _i({color:"#f0504a",emissive:"#ff5a3c",emissiveIntensity:0,roughness:.4}),g=new _i({color:"#fff7e6",emissive:"#ffe2a0",emissiveIntensity:0}),M=new _i({color:"#fff1d8",emissive:"#ffc873",emissiveIntensity:0,roughness:.8});e(new Li([[0,0],[.3,0],[.27,.1],[.17,.28],[.15,.46],[.2,.56],[0,.56]].map(I=>new me(...I)),36),M,w);let O=new Se;O.position.y=.5,w.add(O),e(new An(.5,40,20,0,tn*2,0,tn/2),v,O).scale.y=.82;let P=e(new Lo(.5,40),M,O,0,0,0,!1);P.rotation.x=tn/2;for(let[I,L,D]of[[0,.25,.1],[.9,.9,.075],[-.85,.85,.085],[.15,1.15,.065],[2.4,.8,.09],[-2.3,.9,.08],[1.8,1.2,.06],[-1.6,1.25,.06]]){let N=br(Yt(L)*Yt(I),Qs(L),Yt(L)*Qs(I)),G=e(t,g,O,N.x*.495,N.y*.41,N.z*.495,!1);G.scale.set(D,D,.022),G.lookAt(N.x*2,.5+N.y*2,N.z*2)}for(let I of[-1,1])e(t,a,w,I*.06,.32,.158,!1).scale.set(.018,.024,.012);let X=e(new ai(.03,.008,6,14,tn),a,w,0,.285,.168,!1);X.rotation.z=tn;let q=r(s,"#ffb45e",2.6,w);q.position.set(0,.55,.1);let k=new Zs("#ffb765",0,6,1.7);k.position.set(0,.75,.75),w.add(k);let T=null,R=0,U=9;return{g:w,r:.6,y:.45,word:"",tap(){return T=!(R>.5),U=0,""},tick(I,L,D,N=1){return U+=L,R+=((T??D?1:0)-R)*Xr(1,L*7),v.emissiveIntensity=R*.75,g.emissiveIntensity=R*1.2,M.emissiveIntensity=R*.55,q.material.opacity=R*(D?.6:.3),q.visible=R>.01,k.intensity=R*(D?5:1.6),O.scale.y=1-(U<.5?Yt(U/.5*tn)*.18:0),O.scale.x=O.scale.z=1+(U<.5?Yt(U/.5*tn)*.07:0),""}}}return{catR:()=>y({fur:"#f0a050",belly:"#fff0dc",kind:"stripe",mark:"#d0752a",iris:"#8fcf5a"}),catB:()=>y({fur:"#3d3a42",belly:"#55525c",iris:"#ffd23f"}),catM:()=>y({fur:"#fff6ea",belly:"#ffffff",kind:"patch",iris:"#63bdf0"}),dog:()=>y({fur:"#d9a066",belly:"#fff2df",ear:"#8d5a34",dog:!0}),hedge:p,aqua:x,globe:A,mush:S}}var hl=new V;function Xi(n,e,t,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;hl.copy(e),hl[i]=0,hl.normalize();let c=.5*o/(o+a),h=1-hl.angleTo(n)/l;return Math.sign(hl[t])===1?h*c:a/(o+a)+c+c*(1-h)}var Xh=class n extends wn{constructor(e=1,t=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new V,c=new V,h=new V(e,t,i).divideScalar(2).subScalar(r),f=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,_=f.length/6,y=new V,p=.5/o;for(let m=0,x=0;m<f.length;m+=3,x+=2)switch(l.fromArray(f,m),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),f[m+0]=h.x*Math.sign(l.x)+c.x*r,f[m+1]=h.y*Math.sign(l.y)+c.y*r,f[m+2]=h.z*Math.sign(l.z)+c.z*r,u[m+0]=c.x,u[m+1]=c.y,u[m+2]=c.z,Math.floor(m/_)){case 0:y.set(1,0,0),d[x+0]=Xi(y,c,"z","y",r,i),d[x+1]=1-Xi(y,c,"y","z",r,t);break;case 1:y.set(-1,0,0),d[x+0]=1-Xi(y,c,"z","y",r,i),d[x+1]=1-Xi(y,c,"y","z",r,t);break;case 2:y.set(0,1,0),d[x+0]=1-Xi(y,c,"x","z",r,e),d[x+1]=Xi(y,c,"z","x",r,i);break;case 3:y.set(0,-1,0),d[x+0]=1-Xi(y,c,"x","z",r,e),d[x+1]=1-Xi(y,c,"z","x",r,i);break;case 4:y.set(0,0,1),d[x+0]=1-Xi(y,c,"x","y",r,e),d[x+1]=1-Xi(y,c,"y","x",r,t);break;case 5:y.set(0,0,-1),d[x+0]=Xi(y,c,"x","y",r,e),d[x+1]=1-Xi(y,c,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};var{sin:fs,cos:Zh,PI:qr,sqrt:Ju,abs:qb,pow:$u}=Math,Jh=n=>new _t(n),qh=12,Yh=["0","1","2","3","4","5","r","s2","s1","soil","h","b"],Er=(n={})=>new Wi({roughness:.36,clearcoat:.55,clearcoatRoughness:.28,vertexColors:!0,...n}),Ln=(n,e={})=>Er({color:n,vertexColors:!1,...e});function cs({w:n=.3,l:e=.7,t=.07,cup:i=.3,curl:s=0,wide:r=.8,a:o="#900",b:a="#f66",crease:l=0}){let c=new An(1,22,18),h=c.attributes.position,f=new Float32Array(h.count*3),u=Jh(o),d=Jh(a),_=new _t;for(let y=0;y<h.count;y++){let p=h.getX(y),m=$u((h.getY(y)+1)/2,r),x=h.getZ(y),A=p*n;h.setXYZ(y,A,m*e,x*t+i*m*m*e+s*A*A/n-l*Math.exp(-A*A*900*.09/(n*n))*(x>0?t:0)),_.copy(u).lerp(d,$u(m,.9)),_.toArray(f,y*3)}return c.setAttribute("color",new Wn(f,3)),c.computeVertexNormals(),c}var bn=(n,e,t,i=0,s=0,r=0)=>{let o=new rn(e,t);return o.position.set(i,s,r),o.castShadow=o.receiveShadow=!0,n.add(o),o},hs=(n,e,t,i,{tilt:s=.2,off:r=0,z:o=0,r:a=0,s:l=1})=>{for(let c=0;c<e;c++){let h=new Se;h.rotation.z=(c+r)/e*qr*2,h.position.z=o,n.add(h);let f=bn(h,t,Array.isArray(i)?i[c%i.length]:i,0,a,0);f.rotation.x=s,f.scale.setScalar(l)}},qi=new An(1,28,20),qo=(n,e,t,i)=>bn(i,new li(new ei(n.map(s=>new V(...s))),28,e,8),t),Rv={0:n=>{let e=Er({roughness:.42}),t=(s,r,o,a,l,c)=>cs({w:s,l:r,cup:o,a,b:l,curl:c,t:.06,wide:.62});hs(n,5,t(.47,.9,.12,"#7c0a28","#f23c62",.25),e,{tilt:.12}),hs(n,5,t(.42,.74,.3,"#6d0822","#dd2850",.4),e,{tilt:.34,off:.5,z:.1}),hs(n,4,t(.36,.56,.5,"#5c061c","#c81f45",.7),e,{tilt:.62,off:.2,z:.2}),hs(n,3,t(.27,.42,.6,"#4c0416","#b8183c",1.1),e,{tilt:.95,off:.6,z:.26});let i=[];for(let s=0;s<=26;s++){let r=s/26,o=r*qr*3.6;i.push([Zh(o)*.15*r,fs(o)*.15*r,.62-r*.1])}qo(i,.035,Ln("#c8244a"),n),bn(n,qi,Ln("#7d0c2a"),0,0,.4).scale.set(.2,.2,.18)},1:n=>{let e=Er({roughness:.45}),t=cs({w:.15,l:.93,cup:.1,t:.05,wide:.8,a:"#d47f06",b:"#ffb91c"}),i=cs({w:.15,l:.8,cup:.24,t:.05,wide:.8,a:"#e08c0c",b:"#ffcb35"});hs(n,15,t,e,{tilt:.06}),hs(n,15,i,e,{tilt:.16,off:.5,z:.08}),bn(n,qi,Ln("#4a2811",{roughness:.8,clearcoat:0}),0,0,.1).scale.set(.4,.4,.24);let s=120,r=new jn(new An(1,8,6),Ln("#ffffff",{roughness:.6,clearcoat:.2}),s),o=new Kt;for(let a=0;a<s;a++){let l=.385*Ju((a+.5)/s),c=a*2.39996;o.position.set(Zh(c)*l,fs(c)*l,.1+.24*Ju(Math.max(0,1-l*l/.16))),o.scale.setScalar(.024),o.updateMatrix(),r.setMatrixAt(a,o.matrix),r.setColorAt(a,Jh(l>.27?"#e09a2f":l>.15?"#7a441c":"#9db04a"))}r.castShadow=!0,n.add(r)},2:n=>{let e=new Se;e.rotation.z=-.66,e.position.set(-.55,-.72,0),n.add(e);let t=1.86,i=.58;bn(e,cs({w:i,l:t,t:.12,cup:.02,curl:.42,wide:1.06,a:"#0b4f2b",b:"#46b04a",crease:.5}),Er({roughness:.3,clearcoat:.8}));let s=Ln("#d4f3b0",{roughness:.5}),r=(o,a)=>.118+.02*(a/t)**2*t+.42*o*o/i;qo([[0,-.2,0],[0,.1,.06],[0,t*.5,r(0,.9)],[0,t*.93,.05]],.03,s,e);for(let o=0;o<4;o++)for(let a of[-1,1]){let l=.42+o*.3,c=[.4,.42,.34,.2][o];qo([[0,l,r(0,l)],[a*c*.5,l+.13,r(c*.5,l)-.015],[a*c,l+.3,r(c,l)-.07]],.016,s,e)}},3:n=>{let e=[];for(let s=0;s<=40;s++){let r=s/40,o=r*qr;e.push(new me(.84*fs(o)*$u(fs(o/2),1.35),.98*Zh(o)+.02))}let t=bn(n,new Li(e.reverse(),48),Ln("#1f8fe0",{roughness:.06,clearcoat:1,clearcoatRoughness:.03,emissive:"#0a4f9c",emissiveIntensity:.35,envMapIntensity:1.6}));t.material.side=2,bn(n,qi,new pn({color:"#8fdcff",transparent:!0,opacity:.5}),.1,-.52,.54).scale.set(.34,.16,.06);let i=bn(n,qi,new pn({color:"#fff",transparent:!0,opacity:.92}),-.24,-.05,.58);i.scale.set(.075,.2,.04),i.rotation.z=-.32,bn(n,qi,i.material,-.29,-.36,.5).scale.set(.055,.06,.04),n.children.forEach(s=>{s!==t&&(s.castShadow=s.receiveShadow=!1)})},4:n=>{let e=Er({roughness:.38});hs(n,5,cs({w:.46,l:.97,cup:.14,t:.07,wide:.66,a:"#2d0d78",b:"#8347e0",curl:.22,crease:.35}),e,{tilt:.08}),hs(n,5,cs({w:.13,l:.5,cup:.12,t:.04,a:"#fff0a8",b:"#c9a2ff"}),e,{tilt:.14,z:.09}),bn(n,qi,Ln("#ffc21f",{roughness:.4}),0,0,.16).scale.set(.15,.15,.13),hs(n,7,qi,Ln("#ffe27a"),{r:.15,z:.24,s:.038})},5:n=>{let e=new Se;e.position.y=-.12,n.add(e);let t=Er({roughness:.34}),i=cs({w:.36,l:1.12,cup:.06,t:.06,wide:.85,a:"#8c2003",b:"#f56a14",curl:-.35}),s=cs({w:.42,l:1.1,cup:-.1,t:.08,wide:.9,a:"#c23405",b:"#ff8a26",curl:-.55,crease:.3});for(let[l,c,h,f]of[[-.13,.3,-.14,i],[.13,-.3,-.14,i],[0,0,-.2,i],[-.24,.2,.06,s],[.24,-.2,.06,s],[0,0,.26,s]]){let u=bn(e,f,t,l,-.18,h);u.rotation.z=c}bn(e,qi,t.clone(),0,0,0).scale.set(.4,.27,.32),e.children.at(-1).material.vertexColors=!1,e.children.at(-1).material.color.set("#c93c0b");let r=Ln("#3f9a4d");qo([[0,-.2,0],[.02,-.5,0],[0,-.86,0]],.065,r,e);let o=cs({w:.19,l:.82,cup:.2,t:.05,a:"#1d6b38",b:"#7ccc6c",curl:.5}),a=Er();for(let l of[-1,1]){let c=bn(e,o,a,0,-.84,.05);c.rotation.z=l*-.82}},r:n=>{let e=Array.from({length:12},(i,s)=>cs({w:.21,l:.97,cup:.1,t:.07,wide:.7,a:"#ffffff",b:"#"+Jh(0).setHSL(s/12,.95,.42).getHexString()})),t=Er({roughness:.16,clearcoat:1});e.forEach((i,s)=>{let r=new Se;r.rotation.z=s/12*qr*2,n.add(r),bn(r,i,t,0,0,s%2*.05).rotation.x=.08}),hs(n,12,cs({w:.13,l:.55,cup:.24,t:.05,a:"#ffe9b0",b:"#ffffff"}),t,{tilt:.2,off:.5,z:.1}),bn(n,qi,Ln("#ffd35c",{metalness:.6,roughness:.18}),0,0,.2).scale.set(.2,.2,.17)},s2:n=>zm(n,0),s1:n=>zm(n,1),soil:n=>{let e=new Xh(2.02,2.02,.5,5,.16),t=Ln("#9b6a3f",{roughness:.95,clearcoat:0}),i=Ln("#3a2110",{roughness:1,clearcoat:0});bn(n,e,t,0,0,-.55);for(let[o,a]of[[[[-1,.3],[-.45,.42],[-.2,.02],[.3,.2],[1,-.02]],.036],[[[-.2,.02],[-.34,-.45],[-.62,-1]],.03],[[[.3,.2],[.28,.62],[.5,1]],.03],[[[.1,.12],[.35,-.4],[.8,-.55],[.95,-.95]],.028],[[[-.45,.42],[-.6,.75],[-.5,1]],.024]])qo(o.map(([l,c])=>[l*.98,c*.98,-.29]),a,i,n).scale.z=1;let s=3,r=()=>(s=s*16807%2147483647)/2147483647;for(let o=0;o<26;o++){let a=.03+r()*.055;bn(n,qi,Ln(r()<.5?"#b98554":"#7b5130",{roughness:1,clearcoat:0}),r()*1.8-.9,r()*1.8-.9,-.29).scale.set(a,a*.8,a*.6)}},h:n=>{let e=Ln("#ffd66b",{metalness:.75,roughness:.2});for(let t of[-1,1]){let i=bn(n,new Tn(.2,.3,4,1),e,t*.98,0,.5);i.rotation.z=-t*qr/2,i.scale.z=.7,bn(n,new Ps(.05,.2,6,12),e,t*.74,0,.5).rotation.z=qr/2}},b:n=>{let e=Ln("#ffd66b",{metalness:.75,roughness:.18});bn(n,new ai(1.02,.055,14,60),e,0,0,.1),hs(n,8,qi,Ln("#fff3c8",{emissive:"#ffb52e",emissiveIntensity:.7}),{r:1.02,z:.14,s:.1})}};function zm(n,e){let t=(a,l,c)=>1+.07*fs(a*3.1+1)*Zh(l*2.7)+.05*fs(c*5+a*4)+.028*fs(l*9+a*7),i=new Ga(1,5),s=i.attributes.position,r=[.92,.78,.62];for(let a=0;a<s.count;a++){let l=s.getX(a),c=s.getY(a),h=s.getZ(a),f=t(l,c,h);s.setXYZ(a,l*f*r[0],c*f*r[1],h*f*r[2])}i.computeVertexNormals(),bn(n,i,Ln("#8f9a97",{roughness:.85,clearcoat:.08,flatShading:!0}));let o=(a,l,c=1)=>{let h=Ju(Math.max(.02,1-a*a-l*l)),f=t(a,l,h)*c;return[a*f*r[0],l*f*r[1],h*f*r[2]]};if(e){let a=Ln("#20282a",{roughness:1,clearcoat:0});for(let[l,c]of[[[[-.1,.95],[.06,.6],[-.1,.3],[.12,0],[0,-.35],[.14,-.9]],.045],[[[-.1,.3],[-.42,.18],[-.62,-.12],[-.92,-.2]],.034],[[[.12,0],[.45,.16],[.6,.45],[.86,.42]],.034],[[[0,-.35],[-.3,-.55],[-.42,-.85]],.026]])qo(l.map(([h,f])=>o(h,f)),c,a,n)}else{let a=Ln("#5f9a45",{roughness:1,clearcoat:0}),l=Ln("#84bb58",{roughness:1,clearcoat:0}),c=5,h=()=>(c=c*16807%2147483647)/2147483647;for(let f=0;f<46;f++){let u=h()*1.3-.65,d=.52+h()*.4-u*u*.35,_=.07+h()*.07;u*u+d*d<.96&&bn(n,qi,f%3?a:l,...o(u,d,.99)).scale.set(_,_*.8,_*.7)}}}var Zu;function Hm(n,e,t){if(!Zu){let f=new Rs;f.environment=e,f.environmentIntensity=.36,f.add(new _r("#ffffff","#40504a",.55));let u=new Js("#fff1d6",2.7);u.position.set(-2.6,4.2,5),u.castShadow=!0,u.shadow.mapSize.set(512,512),Object.assign(u.shadow.camera,{left:-1.5,right:1.5,top:1.5,bottom:-1.5,near:1,far:12}),u.shadow.radius=3,u.shadow.normalBias=.02,f.add(u);let d=new Js("#bfe0ff",.7);d.position.set(3,-2,3),f.add(d);let _=new Un(22,1,.1,30);_.position.set(0,.55,6.05),_.lookAt(0,0,0),Zu={s:f,cam:_,L:Yh.map(y=>{let p=new Se;return Rv[y](p),p.visible=!1,f.add(p),p})}}let{s:i,cam:s,L:r}=Zu,{width:o}=n.domElement,a=n.shadowMap.autoUpdate,l=n.getClearAlpha(),c=n.getPixelRatio();n.setPixelRatio(1),n.setSize(t*qh,t*r.length,!1),n.setClearAlpha(0),n.clear(),n.autoClear=!1,n.shadowMap.autoUpdate=!0,n.setScissorTest(!0),r.forEach((f,u)=>{let d=["soil","h","b"].includes(Yh[u]);f.visible=!0;for(let _=0;_<(d?1:qh);_++){let y=_/qh*qr*2;d?f.rotation.set(Yh[u]==="soil"?-.09:0,0,0):Yh[u]==="r"?f.rotation.set(-.12,.22*fs(y),0):f.rotation.set(-.12+.1*fs(y*2),.62*fs(y),.1*fs(y));let p=(r.length-1-u)*t;n.setViewport(_*t,p,t,t),n.setScissor(_*t,p,t,t),n.render(i,s)}f.visible=!1});let h=document.createElement("canvas");return h.width=t*qh,h.height=t*r.length,h.getContext("2d").drawImage(n.domElement,0,0),n.setScissorTest(!1),n.autoClear=!0,n.shadowMap.autoUpdate=a,n.setClearAlpha(l),n.setPixelRatio(c),h}var Yr=8,$h=512,Kh=160,{sin:Yi,cos:jh,PI:Cv}=Math;function Pv(n,e){let t=(o,a,...l)=>{n.strokeStyle=o,n.lineWidth=a,n.beginPath(),n.moveTo(l[0],l[1]);for(let c=2;c<l.length;c+=2)n.lineTo(l[c],l[c+1]);n.stroke()},i=(o,a,l,c,h,f=0)=>{n.fillStyle=o,n.beginPath(),n.ellipse(a,l,c,h,f,0,7),n.fill()},s=(o,a)=>{n.fillStyle=o,n.fill(new Path2D(a))};n.lineCap=n.lineJoin="round";for(let o=0;o<9;o++){let a=58-o*6.5,l=112+Yi(o*2.3+e)*12,c=(3.6-o*.28)*(.7+.3*Yi(e+o*1.7));n.globalAlpha=1-o*.095,s("#ffe58f",`M${a} ${l-c*1.8}L${a+c*.5} ${l-c*.5}L${a+c*1.8} ${l}L${a+c*.5} ${l+c*.5}L${a} ${l+c*1.8}L${a-c*.5} ${l+c*.5}L${a-c*1.8} ${l}L${a-c*.5} ${l-c*.5}Z`)}n.globalAlpha=1,t("#7b4a2a",2.5,172,84,262,74+Yi(e)*2,348,74+Yi(e+2)*2,436,74+Yi(e+4)*2);let r=(o,a,l)=>{let c=80+Yi(a)*3,h=(f,u,d)=>{let _=Yi(a+u)*.75,y=f+Yi(_)*17,p=c+10+jh(_)*17,m=_-.5-.5*jh(a+u);t(d,6,f,c+8,y,p,y+Yi(m)*17,p+jh(m)*17),i("#3b2417",y+Yi(m)*18,p+jh(m)*18,3.6,3)};h(o-19,.5,"#7f4e2b"),h(o+17,3.4,"#7f4e2b"),t("#5a3a22",3.2,o+38,c-40,o+32,c-56,o+36,c-68),t("#5a3a22",3.2,o+33,c-54,o+24,c-62),t("#5a3a22",3.2,o+42,c-40,o+45,c-55,o+53,c-65),t("#5a3a22",3.2,o+45,c-54,o+41,c-66),t("#a4683a",16,o+18,c-4,o+36,c-26),i("#a4683a",o,c,31,15.5,-.08),i("#e9cfae",o-30,c-7,6.5,5,-.5),i("#c98d5a",o-2,c+8,20,6),i("#7f4e2b",o+31,c-38,7.5,3.8,-.5),i("#a4683a",o+43,c-31,14.5,9.5,.28),i("#23180f",o+43,c-34,2.2,2.6),l&&(n.globalAlpha=.35,i("#ff5a4d",o+57,c-27,10,10),n.globalAlpha=1),i(l?"#ff3b30":"#3b2417",o+57,c-27,l?5.5:3.6,l?5.5:3.6),t("#d6382f",6,o+22,c-16,o+34,c-7),i("#ffd45e",o+31,c-5,3.4,3.4),t("#d6382f",5,o-4,c-15,o-3,c+14),h(o-13,0,"#a4683a"),h(o+22,2.9,"#a4683a")};r(258,e),r(344,e+2),r(430,e+4,!0),i("#8a5a34",88,62,25,27,-.2),i("#a87243",84,58,17,20,-.2),t("#ffd45e",4,76,38,94,36),s("#d6382f","M112 86C108 52 118 40 132 40C148 40 156 58 154 88Z"),t("#fff",6,131,58,133,86),t("#d6382f",12,140,62,158,74,170,76),i("#2c3a2f",173,80,6.5,6),i("#ffd9bd",135,34,14,14),s("#fff","M121 36C120 58 140 62 149 48C152 42 149 38 146 38C140 42 130 42 124 32Z"),i("#f2a184",149,35,4,3.5),i("#23180f",142,30,1.9,2.4),s("#d6382f","M120 27C120 10 132 4 141 10C147 14 149 20 149 26Z"),t("#d6382f",8,128,12,112,16+Yi(e)*2),i("#fff",107,18+Yi(e)*3,6,6),t("#fff",7.5,121,28,149,26),s("#b3261e","M52 52C60 50 64 58 67 68C72 78 84 78 100 78L166 78C176 78 178 64 188 62C196 61 198 72 190 74C186 92 176 110 156 112L84 112C62 112 54 84 52 52Z"),t("#ffd45e",4.5,53,53,62,60,68,74,84,80,164,80,174,74,184,65),s("#ffd45e","M120 88l3 6 6.500.8-4.800 4.500 1.200 6.500-5.900-3.200-5.900 3.200 1.200-6.500-4.800-4.500 6.500-.8Z"),t("#8a5a1c",4,86,112,82,126),t("#8a5a1c",4,152,112,156,126),n.strokeStyle="#e0a52f",n.lineWidth=5,n.stroke(new Path2D("M60 122C64 128 72 127 80 127L180 127C196 127 202 114 194 106"))}function Gm(){let n=document.createElement("canvas");n.width=$h*2,n.height=Kh*Yr/2;let e=n.getContext("2d");for(let i=0;i<Yr;i++)e.save(),e.beginPath(),e.rect(i%2*$h,(i>>1)*Kh,$h,Kh),e.clip(),e.translate(i%2*$h,(i>>1)*Kh),Pv(e,i/Yr*Cv*2),e.restore();let t=new Ur(n);return t.colorSpace=Kn,t.repeat.set(.5,2/Yr),t.anisotropy=4,t}var Qh=class extends Rs{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new wn;e.deleteAttribute("uv");let t=new _i({side:ti}),i=new _i,s=new Zs(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new rn(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new jn(e,i,6),a=new Kt;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new rn(e,Yo(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new rn(e,Yo(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new rn(e,Yo(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let f=new rn(e,Yo(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);let u=new rn(e,Yo(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);let d=new rn(e,Yo(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Yo(n){return new ka({color:0,emissive:16777215,emissiveIntensity:n})}var Vm=Object.fromEntries(Object.entries({leafy:["\u10E4\u10DD\u10D7\u10DA\u10DD\u10D5\u10D0\u10DC\u10D8",0,30,"#c4704c"],monstera:["\u10DB\u10DD\u10DC\u10E1\u10E2\u10D4\u10E0\u10D0",0,30,"#ece4d6"],ficus:["\u10E4\u10D8\u10D9\u10E3\u10E1\u10D8",0,30,"#b9654f"],benjamin:["\u10E4\u10D8\u10D9\u10E3\u10E1\u10D8 \u10D1\u10D4\u10DC\u10EF\u10D0\u10DB\u10D8\u10DC\u10D0",0,30,"#5f7f9e"],dracaena:["\u10D3\u10E0\u10D0\u10EA\u10D4\u10DC\u10D0",0,25,"#d0a049"],yucca:["\u10D8\u10E3\u10D9\u10D0",0,15,"#9a90b5"],palm:["\u10DE\u10D0\u10DA\u10DB\u10D0",0,35,"#c79a68"],zamio:["\u10D6\u10D0\u10DB\u10D8\u10DD\u10D9\u10E3\u10DA\u10D9\u10D0\u10E1\u10D8",0,15,"#ece4d6"],pothos:["\u10E1\u10EA\u10D8\u10DC\u10D3\u10D0\u10DE\u10E1\u10E3\u10E1\u10D8",0,25,"#c48d90"],ivy:["\u10E1\u10E3\u10E0\u10DD",0,30,"#c4704c"],philo:["\u10E4\u10D8\u10DA\u10DD\u10D3\u10D4\u10DC\u10D3\u10E0\u10DD\u10DC\u10D8",0,30,"#5f7f9e"],dieff:["\u10D3\u10D8\u10E4\u10D4\u10DC\u10D1\u10D0\u10EE\u10D8\u10D0",0,30,"#7d9d82"],cala:["\u10D9\u10D0\u10DA\u10D0\u10D7\u10D4\u10D0",0,38,"#a4473d"],aglao:["\u10D0\u10D2\u10DA\u10D0\u10DD\u10DC\u10D4\u10DB\u10D0",0,30,"#ece4d6"],alocasia:["\u10D0\u10DA\u10DD\u10D9\u10D0\u10D6\u10D8\u10D0",0,35,"#d0a049"],aspi:["\u10D0\u10E1\u10DE\u10D8\u10D3\u10D8\u10E1\u10E2\u10E0\u10D0",0,20,"#9a90b5"],chloro:["\u10E5\u10DA\u10DD\u10E0\u10DD\u10E4\u10D8\u10E2\u10E3\u10DB\u10D8",0,30,"#c4704c"],fern:["\u10D2\u10D5\u10D8\u10DB\u10E0\u10D0",0,38,"#c79a68"],trades:["\u10E2\u10E0\u10D0\u10D3\u10D4\u10E1\u10D9\u10D0\u10DC\u10EA\u10D8\u10D0",0,30,"#ece4d6"],croton:["\u10D9\u10E0\u10DD\u10E2\u10DD\u10DC\u10D8",0,35,"#5f7f9e"],coleus:["\u10D9\u10DD\u10DA\u10D4\u10E3\u10E1\u10D8",0,35,"#d0a049"],pepe:["\u10DE\u10D4\u10DE\u10D4\u10E0\u10DD\u10DB\u10D8\u10D0",0,25,"#c48d90"],scheff:["\u10E8\u10D4\u10E4\u10DA\u10D4\u10E0\u10D0",0,30,"#b9654f"],pachira:["\u10DE\u10D0\u10EE\u10D8\u10E0\u10D0",0,20,"#7d9d82"],cyperus:["\u10EA\u10D8\u10DE\u10D4\u10E0\u10E3\u10E1\u10D8",0,39,"#5f7f9e"],bamboo:["\u10D1\u10D0\u10DB\u10D1\u10E3\u10D9\u10D8",0,39,"#a4473d"],bonsai:["\u10D1\u10DD\u10DC\u10E1\u10D0\u10D8",0,35,"#4a6fb5"],arauc:["\u10D0\u10E0\u10D0\u10E3\u10D9\u10D0\u10E0\u10D8\u10D0",0,35,"#a4473d"],flower:["\u10D2\u10D5\u10D8\u10E0\u10D8\u10DA\u10D0",1,30,"#5f7f9e"],orchid:["\u10DD\u10E0\u10E5\u10D8\u10D3\u10D4\u10D0",1,25,"#9a90b5"],rose:["\u10D5\u10D0\u10E0\u10D3\u10D8",1,35,"#ece4d6"],tulip:["\u10E2\u10D8\u10E2\u10D0",1,35,"#7d9d82"],spath:["\u10E1\u10DE\u10D0\u10D7\u10D8\u10E4\u10D8\u10DA\u10E3\u10DB\u10D8",1,38,"#9a90b5"],anth:["\u10D0\u10DC\u10D7\u10E3\u10E0\u10D8\u10E3\u10DB\u10D8",1,35,"#ece4d6"],viol:["\u10E1\u10D4\u10DC\u10DE\u10DD\u10DA\u10D8\u10D0",1,30,"#d0a049"],geran:["\u10D2\u10D4\u10E0\u10D0\u10DC\u10D8",1,25,"#c4704c"],hibis:["\u10F0\u10D8\u10D1\u10D8\u10E1\u10D9\u10E3\u10E1\u10D8",1,35,"#7d9d82"],cyc:["\u10EA\u10D8\u10D9\u10DA\u10D0\u10DB\u10D4\u10DC\u10D8",1,35,"#ece4d6"],hydra:["\u10F0\u10DD\u10E0\u10E2\u10D4\u10DC\u10D6\u10D8\u10D0",1,39,"#c48d90"],azal:["\u10D0\u10D6\u10D0\u10DA\u10D8\u10D0",1,39,"#5f7f9e"],lily:["\u10E8\u10E0\u10DD\u10E8\u10D0\u10DC\u10D8",1,35,"#7d9d82"],amar:["\u10D0\u10DB\u10D0\u10E0\u10D8\u10DA\u10D8\u10E1\u10D8",1,25,"#ece4d6"],hya:["\u10F0\u10D8\u10D0\u10EA\u10D8\u10DC\u10E2\u10D8",1,30,"#d0a049"],narc:["\u10DC\u10D0\u10E0\u10EA\u10D8\u10E1\u10D8",1,30,"#5f7f9e"],chrys:["\u10E5\u10E0\u10D8\u10D6\u10D0\u10DC\u10D7\u10D4\u10DB\u10D0",1,35,"#9a90b5"],gerb:["\u10D2\u10D4\u10E0\u10D1\u10D4\u10E0\u10D0",1,35,"#7d9d82"],lav:["\u10DA\u10D0\u10D5\u10D0\u10DC\u10D3\u10D0",1,20,"#ece4d6"],jas:["\u10DF\u10D0\u10E1\u10DB\u10D8\u10DC\u10D8",1,35,"#5f7f9e"],gard:["\u10D2\u10D0\u10E0\u10D3\u10D4\u10DC\u10D8\u10D0",1,38,"#b9654f"],fuch:["\u10E4\u10E3\u10E5\u10E1\u10D8\u10D0",1,35,"#ece4d6"],petu:["\u10DE\u10D4\u10E2\u10E3\u10DC\u10D8\u10D0",1,35,"#d0a049"],prim:["\u10E4\u10E3\u10E0\u10D8\u10E1\u10E3\u10DA\u10D0",1,35,"#5f7f9e"],carn:["\u10DB\u10D8\u10EE\u10D0\u10D9\u10D8",1,30,"#7d9d82"],calla:["\u10D9\u10D0\u10DA\u10D0",1,38,"#a4473d"],kalan:["\u10D9\u10D0\u10DA\u10D0\u10DC\u10E5\u10DD\u10D4",1,15,"#5f7f9e"],schl:["\u10D3\u10D4\u10D9\u10D4\u10DB\u10D1\u10E0\u10D8\u10E1\u10E2\u10D8",1,25,"#ece4d6"],poin:["\u10DE\u10E3\u10D0\u10DC\u10E1\u10D4\u10E2\u10D8\u10D0",1,30,"#d0a049"],guzm:["\u10D2\u10E3\u10D6\u10DB\u10D0\u10DC\u10D8\u10D0",1,30,"#9a90b5"],begon:["\u10D1\u10D4\u10D2\u10DD\u10DC\u10D8\u10D0",1,30,"#c79a68"],clivia:["\u10D9\u10DA\u10D8\u10D5\u10D8\u10D0",1,25,"#5f7f9e"],strel:["\u10E1\u10E2\u10E0\u10D4\u10DA\u10D8\u10EA\u10D8\u10D0",1,30,"#ece4d6"],hoya:["\u10F0\u10DD\u10D8\u10D0",1,20,"#7d9d82"],cactus:["\u10D9\u10D0\u10E5\u10E2\u10E3\u10E1\u10D8",2,12,"#d0a049"],snake:["\u10E1\u10D0\u10DC\u10E1\u10D4\u10D5\u10D8\u10D4\u10E0\u10D8\u10D0",2,15,"#ece4d6"],aloe:["\u10D0\u10DA\u10DD\u10D4",2,15,"#b9654f"],jade:["\u10D9\u10E0\u10D0\u10E1\u10E3\u10DA\u10D0 (\u10E4\u10E3\u10DA\u10D8\u10E1 \u10EE\u10D4)",2,15,"#5f7f9e"],eche:["\u10D4\u10E9\u10D4\u10D5\u10D4\u10E0\u10D8\u10D0",2,12,"#9a90b5"],hawo:["\u10F0\u10D0\u10D5\u10DD\u10E0\u10E2\u10D8\u10D0",2,15,"#c48d90"],opun:["\u10DD\u10DE\u10E3\u10DC\u10EA\u10D8\u10D0",2,12,"#b9654f"],agave:["\u10D0\u10D2\u10D0\u10D5\u10D0",2,12,"#d0a049"],sene:["\u10E1\u10D4\u10DC\u10D4\u10EA\u10D8\u10DD",2,15,"#ece4d6"],litho:["\u10DA\u10D8\u10D7\u10DD\u10DE\u10E1\u10D8",2,10,"#c79a68"],sedum:["\u10E1\u10D4\u10D3\u10E3\u10DB\u10D8",2,15,"#5f7f9e"],euph:["\u10D4\u10E3\u10E4\u10DD\u10E0\u10D1\u10D8\u10D0",2,12,"#7d9d82"],basil:["\u10E0\u10D4\u10F0\u10D0\u10DC\u10D8",3,39,"#c4704c"],mint:["\u10DE\u10D8\u10E2\u10DC\u10D0",3,39,"#ece4d6"],rosem:["\u10E0\u10DD\u10D6\u10DB\u10D0\u10E0\u10D8\u10DC\u10D8",3,20,"#b9654f"],pars:["\u10DD\u10EE\u10E0\u10D0\u10EE\u10E3\u10E8\u10D8",3,38,"#d0a049"],lemon:["\u10DA\u10D8\u10DB\u10DD\u10DC\u10D8",3,30,"#5f7f9e"],mandar:["\u10DB\u10D0\u10DC\u10D3\u10D0\u10E0\u10D8\u10DC\u10D8",3,30,"#7d9d82"],pomeg:["\u10D1\u10E0\u10DD\u10EC\u10D4\u10E3\u10DA\u10D8",3,25,"#ece4d6"],olive:["\u10D6\u10D4\u10D7\u10D8\u10E1\u10EE\u10D8\u10DA\u10D8",3,20,"#c79a68"],laurel:["\u10D3\u10D0\u10E4\u10DC\u10D0",3,25,"#9a90b5"],coffee:["\u10E7\u10D0\u10D5\u10D8\u10E1 \u10EE\u10D4",3,35,"#c48d90"],avoc:["\u10D0\u10D5\u10DD\u10D9\u10D0\u10D3\u10DD",3,35,"#d0a049"],chili:["\u10EC\u10D8\u10EC\u10D0\u10D9\u10D0",3,35,"#ece4d6"],tomato:["\u10DE\u10DD\u10DB\u10D8\u10D3\u10DD\u10E0\u10D8",3,38,"#5f7f9e"],straw:["\u10DB\u10D0\u10E0\u10EC\u10E7\u10D5\u10D8",3,38,"#ece4d6"],other:["\u10E1\u10EE\u10D5\u10D0 \u10DB\u10EA\u10D4\u10DC\u10D0\u10E0\u10D4",4,30,"#8f83aa"]}).map(([n,[e,t,i,s]])=>[n,{type:e,cat:t,dry:i,pot:s}]));var{sin:ni,cos:Hn,PI:cn,random:Iv,max:fl,min:km}=Math,hn=2.39996,zn=cn*2,Jr=(n,e)=>n+Iv()*(e-n),hi=(n,e,t)=>n+(e-n)*t,Xm=({canvasTex:n,leafTex:e,dot:t})=>{let i=(a,l,c,h,f=6,u=6)=>{a.strokeStyle=h,a.lineCap="round",a.lineWidth=f,a.beginPath(),a.moveTo(l/2,c),a.lineTo(l/2,10),a.stroke(),a.lineWidth=f*.5;for(let d=0;d<u;d++)for(let _ of[-1,1]){let y=c*(.92-d*.82/u);a.beginPath(),a.moveTo(l/2,y),a.quadraticCurveTo(l/2+_*50,y-16,l/2+_*118,y-58),a.stroke()}},s=a=>n(256,256,(l,c,h)=>a(l,c,h)),r=(a,l,c,h,f)=>{let u=a.createLinearGradient(0,c,0,0);u.addColorStop(0,h),u.addColorStop(1,f),a.fillStyle=u,a.fillRect(0,0,l,c)},o=(a,l,c,h)=>{a.beginPath(),a.moveTo(l/2,c),a.bezierCurveTo(l*(.5-h),c*.75,l*(.5-h*.8),c*.3,l/2,c*.06),a.bezierCurveTo(l*(.5+h*.8),c*.3,l*(.5+h),c*.75,l/2,c),a.fill()};return{leaf:e,flat:(a,l=a)=>n(64,64,(c,h,f)=>r(c,h,f,a,l)),three:(a,l,c)=>n(64,64,(h,f,u)=>{let d=h.createLinearGradient(0,u,0,0);d.addColorStop(0,a),d.addColorStop(.45,l),d.addColorStop(1,c),h.fillStyle=d,h.fillRect(0,0,f,u)}),heart:(a,l,c,h=.34)=>s((f,u,d)=>{r(f,u,d,a,a),f.fillStyle=l,f.filter="blur(5px)",o(f,u,d,h),f.filter="none",i(f,u,d,c)}),spot:(a,l,c,h,f=46)=>s((u,d,_)=>{r(u,d,_,a,l),u.fillStyle=c;for(let y=0;y<f;y++)u.beginPath(),u.ellipse(Jr(0,d),Jr(0,_),Jr(4,15),Jr(3,9),Jr(0,3),0,7),u.fill();i(u,d,_,h,5)}),brush:(a,l,c,h)=>s((f,u,d)=>{r(f,u,d,a,l),f.fillStyle=c;for(let _=0;_<6;_++)for(let y of[-1,1]){let p=d*(.86-_*.135);f.save(),f.translate(u/2+y*46,p-18),f.rotate(y*-.5),f.beginPath(),f.ellipse(0,0,38,_%2?8:13,0,0,7),f.fill(),f.restore()}i(f,u,d,h,5)}),bands:(a,l=1)=>n(128,128,(c,h,f)=>{let u=0,d=a.reduce((_,y)=>_+y[1],0);for(let[_,y]of a)c.fillStyle=_,c.fillRect(u,0,h*y/d+1,f),u+=h*y/d}),rungs:(a,l,c=12,h=.4)=>n(64,256,(f,u,d)=>{f.fillStyle=a,f.fillRect(0,0,u,d),f.fillStyle=l;for(let _=0;_<c;_++)f.fillRect(0,(_+.3)*d/c,u,d/c*h)}),veined:(a,l,c,h=13)=>s((f,u,d)=>{r(f,u,d,a,l),i(f,u,d,c,h)})}},qn=n=>n.leaf("#1f7f48","#3fb767","#8fdc95"),Yn=n=>n.leaf("#2f9a55","#6fd07a","#c4f2b4"),wr=n=>n.leaf("#145436","#23764a","#5fae7c"),er=n=>n.leaf("#1b6540","#2f8b57","#7cc592"),Lv=n=>n.leaf("#4d9e3c","#86cf5a","#cdf0a0"),Wm=n=>n.leaf("#66b548","#a5df74","#e2f7bd"),Zr=(n,e)=>[qn(n),Yn(n),e||Yn(n)],Zo=(n,e)=>[wr(n),er(n),e||er(n)],ef=(n,e)=>[Lv(n),Wm(n),e||Wm(n)],ul={monstera:[Zo,(n,e)=>e.stalks(n,{geo:e.monstera(1.25),n:8,len:[1.75,.6],tilt:[.04,.62],size:[1,.7]})],ficus:[n=>[n.leaf("#123f2c","#1f6a43","#a5c98a"),n.leaf("#1b5638","#2f8653","#c0dc9c"),n.flat("#c0392b")],(n,e)=>e.bush(n,{n:3,len:[2.3,1.5],tilt:[.04,.24],r:.055,wood:1,joints:7,per:1,geo:e.leaf(.98,.56,.45,.1,.85),lt:.95,s:[1,.7],from:1})],benjamin:[Zr,(n,e)=>e.tree(n,{h:.95,r:.085,crown:t=>e.bush(t,{n:9,len:[1.15,.75],tilt:[.1,1.15],r:.025,wood:1,joints:6,per:5,geo:e.leaf(.34,.17,.5,.08,.75),lt:1.15,s:[1,.8]})})],dracaena:[n=>[n.bands([["#7c2f45",1],["#2f8a4f",3],["#c9e27e",1.2],["#2f8a4f",3],["#7c2f45",1]]),n.bands([["#8c3a50",1],["#46a563",3],["#dcef9a",1.2],["#46a563",3],["#8c3a50",1]]),n.flat("#fff")],(n,e)=>{for(let[t,i,s,r]of[[0,0,1.05,1],[.38,.12,.55,.8],[-.36,.1,.25,.7]])e.tree(n,{x:t,z:i,h:s,r:.07,crown:o=>e.rosette(o,e.leaf(1.15,.16,.9,.3,.4),[[7,1,.03,r],[6,.62,.02,r],[4,.2,0,r*.9]])})}],yucca:[n=>[n.leaf("#2b7a4e","#4fa86a","#6fbf85"),n.leaf("#3a8f5b","#6cc080","#8fd59c"),n.flat("#fff")],(n,e)=>{for(let[t,i,s,r]of[[-.2,0,1.2,.95],[.32,.1,.6,.8]])e.tree(n,{x:t,z:i,h:s,r:.13,crown:o=>e.rosette(o,e.leaf(1,.15,.12,.5,.35),[[8,1.25,.05,r,.3],[8,.8,.05,r,.3],[6,.35,.03,r,.3]])})}],palm:[Zr,(n,e)=>e.fronds(n,{n:9,len:[2.3,1.5],tilt:[.08,.5],bend:.13,geo:e.leaf(.68,.12,.5,.2,.5),per:2,open:.95,s:[1,.55],from:2,joints:9})],zamio:[n=>[n.leaf("#0f4a30","#1f7a4b","#3f9a66"),n.leaf("#185c3b","#319a5f","#5bb981"),n.flat("#fff")],(n,e)=>e.fronds(n,{n:8,len:[1.95,1.2],tilt:[.05,.5],bend:.045,r:.06,geo:e.leaf(.46,.25,.3,.1,.75),per:2,open:.95,s:[1,.8],from:1,joints:8})],pothos:[n=>[n.spot("#2c9150","#58bd68","#e9ee9c","#bfe39a",30),n.spot("#3aa35c","#74cf7a","#f3f5b8","#d5efb0",24),n.flat("#fff")],(n,e)=>{e.stalks(n,{geo:e.leaf(.72,.66,.5,.12,.5),n:9,len:[.95,.4],tilt:[.05,.7],size:[1,.8]}),e.vines(n,{n:7,len:[1.75,1],geo:e.leaf(.42,.38,.4,.1,.5),per:1,s:[1,.7]})}],ivy:[n=>[n.veined("#1d6a42","#2f8a55","#d8efc8",9),n.veined("#2a7f4e","#48a869","#eaf7dc",9),n.flat("#fff")],(n,e)=>{e.bush(n,{n:7,len:[.8,.5],tilt:[.1,.8],r:.025,joints:4,per:2,geo:e.ivy(.42),lt:1,s:[1,.9]}),e.vines(n,{n:8,len:[1.8,1.1],geo:e.ivy(.36),per:2,s:[1,.65]})}],philo:[n=>[n.leaf("#1f7a45","#37a25c","#a9e0a5"),n.leaf("#c8a24a","#e6d06a","#f6eeb0"),n.flat("#fff")],(n,e)=>{e.stalks(n,{geo:e.leaf(1.05,.92,.5,.14,.48),n:9,len:[1.45,.45],tilt:[.04,.7],size:[1,.7]})}],dieff:[n=>[n.heart("#23774a","#f2f3c0","#fbfbe0",.3),n.heart("#2f8c57","#f8f7d2","#ffffff",.34),n.flat("#fff")],(n,e)=>e.stalks(n,{geo:e.leaf(1.25,.72,.75,.14,.7),n:9,len:[1.35,.4],tilt:[.03,.6],size:[1,.75],r:.055})],cala:[n=>[n.brush("#9fd98a","#c5eba6","#1d5a3a","#e8f7d0"),n.brush("#8bcf84","#b5e49c","#174f34","#e0f4c8"),n.flat("#8a2f5a")],(n,e)=>e.stalks(n,{geo:e.leaf(1.12,.76,.5,.14,.72),n:10,len:[1.35,.4],tilt:[.04,.66],size:[1,.75]})],aglao:[n=>[n.heart("#2a7c4e","#e8627f","#f8c3cc",.36),n.spot("#d95877","#f08aa0","#2f8a55","#ffd9de",26),n.flat("#fff")],(n,e)=>e.stalks(n,{geo:e.leaf(1.05,.5,.6,.14,.72),n:12,len:[1,.3],tilt:[.03,.75],size:[1,.75]})],alocasia:[n=>[n.veined("#0f3f2c","#1c5a3c","#e9f7e0",14),n.veined("#144a34","#236a48","#e9f7e0",14),n.flat("#fff")],(n,e)=>e.stalks(n,{geo:e.leaf(1.45,.85,.35,.12,.5),n:6,len:[1.7,.7],tilt:[.04,.5],size:[1,.75]})],aspi:[Zo,(n,e)=>e.rosette(n,e.leaf(1.95,.46,.45,.2,.62),[[5,.1,.12,1],[6,.34,.22,.92],[5,.6,.28,.72]])],chloro:[n=>[n.bands([["#3f9c4c",2],["#f6f7d8",1.7],["#3f9c4c",2]]),n.bands([["#5cb55e",2],["#fdfdea",1.7],["#5cb55e",2]]),n.flat("#fff")],(n,e)=>{e.rosette(n,e.leaf(1.65,.19,1.75,.3,.4),[[9,.75,.12,1],[8,.4,.08,1],[6,.12,.04,.9]]),e.vines(n,{n:2,yaws:[1.15,-1.25],len:[1.3,1.1],geo:e.leaf(.34,.09,.9,.2,.4),per:0,s:[1,1],end:t=>e.fan(t,e.leaf(.42,.1,.9,.2,.4),7,1.1)})}],fern:[ef,(n,e)=>e.fronds(n,{n:16,len:[2,1.1],tilt:[.03,.7],bend:.15,r:.02,geo:e.leaf(.3,.11,.3,.05,.6),per:4,open:1.25,s:[1.15,.35],from:1,joints:9})],trades:[n=>[n.bands([["#6d2f8a",2],["#cfe3d4",1.4],["#7d3a9c",1.2],["#cfe3d4",1.4],["#6d2f8a",2]]),n.bands([["#8a46ad",2],["#e2f0e2",1.2],["#5b2a78",1.4],["#e2f0e2",1.2],["#8a46ad",2]]),n.flat("#e88fd0")],(n,e)=>{e.bush(n,{n:8,len:[.85,.5],tilt:[.1,.9],r:.035,joints:4,per:2,geo:e.leaf(.52,.22,.6,.22,.6),lt:1,s:[1,.8]}),e.vines(n,{n:7,len:[1.6,1],geo:e.leaf(.42,.19,.5,.2,.6),per:2,s:[1,.75]})}],croton:[n=>[n.veined("#2c7a3f","#e2492f","#ffd24a",20),n.veined("#e8a51f","#3b9048","#ffe88a",20),n.flat("#fff")],(n,e)=>e.bush(n,{n:7,len:[1.6,.8],tilt:[.04,.55],r:.045,wood:1,joints:6,per:3,geo:e.leaf(.82,.32,.5,.12,.75),lt:.9,s:[1,.75],from:1})],coleus:[n=>[n.heart("#7fc23c","#b01e4f","#ff7a9a",.42),n.heart("#a6d858","#8a1a5e","#ff94b8",.4),n.flat("#a78be8")],(n,e)=>e.bush(n,{n:9,len:[1.45,.7],tilt:[.04,.65],r:.035,joints:6,per:4,geo:e.leaf(.56,.42,.45,.1,.6),lt:1.05,s:[1.1,.8],from:1})],pepe:[n=>[n.bands([["#2f7a4c",1],["#d6e6d2",1],["#2f7a4c",1],["#d6e6d2",1],["#2f7a4c",1],["#d6e6d2",1],["#2f7a4c",1]]),n.bands([["#3d8f5b",1],["#e4f0de",1],["#3d8f5b",1],["#e4f0de",1],["#3d8f5b",1],["#e4f0de",1],["#3d8f5b",1]]),n.flat("#fff")],(n,e)=>e.stalks(n,{geo:e.leaf(.72,.68,.35,.16,.55),n:15,len:[.95,.3],tilt:[.03,.85],size:[1,.8],r:.03})],scheff:[Zr,(n,e)=>e.stalks(n,{n:11,len:[2,.7],tilt:[.04,.62],size:[1,.75],head:t=>e.fan(t,e.leaf(.68,.25,.3,.08,.85),8,1.35)})],pachira:[Zr,(n,e)=>{e.braid(n,1.1),e.stalks(n,{y:1.05,n:9,len:[.8,.45],tilt:[.08,1.05],size:[1,.85],head:t=>e.fan(t,e.leaf(.74,.27,.35,.08,.85),6,1.35)})}],cyperus:[Zr,(n,e)=>e.stalks(n,{n:12,len:[2.1,.9],tilt:[.03,.42],size:[1,.75],r:.028,head:t=>e.fan(t,e.leaf(.78,.085,.75,.1,.45),15,1.3)})],bamboo:[ef,(n,e)=>{for(let[t,i,s]of[[-.3,.05,1.75],[0,-.1,2.15],[.3,.08,1.45],[.1,.3,1.05]])e.cane(n,t,i,s)}],bonsai:[Zo,(n,e)=>e.bonsai(n)],arauc:[n=>[n.leaf("#1c6b45","#3a9a63","#4fae76"),n.leaf("#2a8155","#55b57b","#74cb93"),n.flat("#fff")],(n,e)=>e.conifer(n)],other:[Zr,(n,e)=>e.bush(n,{n:11,len:[1.5,.6],tilt:[.03,.75],r:.035,joints:5,per:3,geo:e.leaf(.5,.32,.45,.1,.75),lt:1,s:[1,.85],from:1})],spath:[n=>[wr(n),er(n),n.three("#dfeccb","#ffffff","#ffffff")],(n,e)=>{e.stalks(n,{geo:e.leaf(1.2,.46,.7,.12,.72),n:11,len:[.95,.3],tilt:[.1,.75],size:[1,.8]}),e.blooms(n,[[.25,2,.05,1.1],[2.2,1.7,.2,.95],[-1.9,1.55,.22,.9]],t=>e.spathe(t,.78,.52,"#f3e7a0",.45))}],anth:[n=>[wr(n),er(n),n.three("#c4142c","#e8273c","#ff5a62")],(n,e)=>{e.stalks(n,{geo:e.leaf(1.05,.74,.55,.12,.5),n:10,len:[.95,.3],tilt:[.12,.75],size:[1,.8]}),e.blooms(n,[[.2,1.85,.05,1.05],[1.7,1.55,.22,.95],[-1.6,1.6,.2,.95],[3,1.75,.14,.9]],t=>e.spathe(t,.66,.72,"#ffd75e",.95))}],viol:[n=>[n.leaf("#2a7a4c","#4aa267","#8fd09a"),n.leaf("#3a8d5a","#62b97b","#a9dfb0"),n.three("#4b2fb0","#7a55e0","#a78bf5")],(n,e)=>{e.stalks(n,{geo:e.leaf(.68,.62,.35,.14,.6),n:12,len:[.5,.22],tilt:[.7,1.15],size:[1,.8],r:.035}),e.blooms(n,e.spread(9,.85,.55,.55),t=>e.open(t,{geo:e.leaf(.26,.25,.3,.1,.9),n:5,eye:"#ffd23f",er:.06}))}],geran:[n=>[n.heart("#3f9a4e","#6cc465","#cdeeb0",.3),n.heart("#4fab59","#86d277","#def5c4",.3),n.three("#c8203c","#f0364f","#ff6d7c")],(n,e)=>{e.stalks(n,{geo:e.round(.46),n:15,len:[1.1,.35],tilt:[.05,.85],size:[1,.8],r:.035}),e.blooms(n,[[.2,1.8,.05,1],[1.9,1.5,.26,.9],[-1.8,1.45,.28,.9],[3.1,1.65,.16,.85],[.9,1.15,.45,.75]],t=>e.ball(t,.3,26,.2))}],hibis:[n=>[wr(n),er(n),n.three("#8e1230","#ee3357","#ff7a8f")],(n,e)=>{e.bush(n,{n:9,len:[1.6,.8],tilt:[.05,.6],r:.04,wood:1,joints:6,per:3,geo:e.leaf(.52,.38,.4,.1,.65),lt:1,s:[1,.85],from:1}),e.blooms(n,[[.1,1.75,.06,1],[1.5,1.4,.36,.85],[-1.3,1.25,.38,.9],[2.9,1.6,.2,.8]],t=>{e.open(t,{geo:e.leaf(.52,.52,.55,.12,1.1),n:5,tilt:.4}),e.pistil(t,.5,"#ffd34d")})}],cyc:[n=>[n.heart("#2f7d4d","#b9d9b8","#e4f3dd",.3),n.heart("#3c8f5a","#c9e4c4","#eef8e6",.3),n.three("#b3185e","#f0609c","#ffb0cd")],(n,e)=>{e.stalks(n,{geo:e.leaf(.66,.68,.35,.12,.5),n:13,len:[.6,.25],tilt:[.35,1],size:[1,.8],r:.03}),e.blooms(n,e.spread(8,1.5,1.05,.45),t=>e.up(t,e.leaf(.52,.27,-.3,.1,.8),[[5,.28,.05,1]],"#8e1250"))}],hydra:[n=>[qn(n),Yn(n),n.three("#7f9bf5","#a9bcff","#e0e6ff")],(n,e)=>{e.stalks(n,{geo:e.leaf(.82,.56,.4,.1,.75),n:13,len:[.95,.3],tilt:[.15,.9],size:[1,.85]}),e.blooms(n,[[.1,1.35,.05,1.15],[1.6,1.1,.42,1],[-1.6,1.1,.42,1],[3.1,1.3,.3,.95]],t=>e.ball(t,.44,54,.19,4))}],azal:[n=>[wr(n),er(n),n.three("#d3246f","#ff6aa6","#ffc0d8")],(n,e)=>{e.bush(n,{n:11,len:[1.15,.6],tilt:[.05,.95],r:.035,wood:1,joints:5,per:4,geo:e.leaf(.32,.17,.35,.1,.75),lt:1,s:[1,.9]}),e.blooms(n,e.spread(13,1.25,.75,.85),t=>e.open(t,{geo:e.leaf(.3,.25,.4,.1,.85),n:6,tilt:.35,twice:1}),.9)}],lily:[n=>[qn(n),Yn(n),n.three("#ff9fc2","#ffe3ee","#ffffff")],(n,e)=>{e.blooms(n,[[.15,2.1,.04,1.1],[1.9,1.7,.24,1],[-1.8,1.75,.22,1]],t=>{e.open(t,{geo:e.leaf(.68,.28,.85,.16,.75),n:6,tilt:.45,z:-.05}),e.stamens(t,6,.34,"#b5471f")},1,e.leaf(.62,.13,.7,.12,.5))}],amar:[n=>[qn(n),Yn(n),n.three("#8e0f1f","#e32636","#ff5a55")],(n,e)=>{e.blooms(n,[[0,2,.03,1],[2.4,1.6,.14,.85]],t=>{for(let i of[-.95,.15,1.25]){let s=new Se;s.rotation.y=i,s.position.set(ni(i)*.18,0,Hn(i)*.18),t.add(s),e.open(s,{geo:e.leaf(.56,.32,.7,.12,.75),n:6,tilt:.55}),e.stamens(s,5,.3,"#ffe27a")}}),e.rosette(n,e.leaf(1.6,.25,.85,.2,.45),[[4,.5,.14,1],[3,.25,.1,.9]])}],hya:[n=>[qn(n),Yn(n),n.three("#4a3fc4","#7a78f0","#b9b8ff")],(n,e)=>{e.rosette(n,e.leaf(1.15,.24,.35,.4,.5),[[7,.42,.3,1],[4,.2,.2,.9]]),e.spikes(n,[[0,1.65,.02,1.15],[1.9,1.3,.2,.95],[-1.9,1.35,.2,.95]],{geo:e.leaf(.2,.1,1.2,.1,.7),h:.85,r:.1,n:60,s:1.25})}],narc:[n=>[qn(n),Yn(n),n.three("#fff3b0","#ffffff","#ffffff")],(n,e)=>{e.rosette(n,e.leaf(1.5,.16,.35,.3,.4),[[7,.3,.22,1],[5,.1,.1,.95]]),e.blooms(n,[[.1,1.9,.03,1],[1.7,1.6,.2,.9],[-1.7,1.6,.22,.9],[2.9,1.75,.12,.85]],t=>{e.open(t,{geo:e.leaf(.42,.28,.12,.08,.75),n:6}),e.cup(t,"#ffa92e")})}],chrys:[n=>[qn(n),Yn(n),n.three("#d07a08","#ffc02e","#ffe98a")],(n,e)=>{e.bush(n,{n:11,len:[1.15,.6],tilt:[.05,.8],r:.035,joints:5,per:3,geo:e.leaf(.4,.26,.4,.1,.7),lt:1.05,s:[1,.85]}),e.blooms(n,e.spread(10,1.5,.95,.75),t=>e.pom(t,e.leaf(.36,.11,-.5,.2,.75),1))}],gerb:[n=>[qn(n),Yn(n),n.three("#e0531f","#ff7e3d","#ffb27a")],(n,e)=>{e.rosette(n,e.leaf(1.15,.42,.7,.15,.75),[[8,1,.12,.95],[5,.65,.08,.8]]),e.blooms(n,[[.05,1.95,.03,1.15],[1.7,1.6,.24,1],[-1.7,1.55,.25,1],[3,1.75,.14,.9]],t=>{e.open(t,{geo:e.leaf(.46,.13,.1,.1,.85),n:20,r:.1}),e.open(t,{geo:e.leaf(.3,.1,.1,.1,.85),n:16,r:.07,z:.05,tilt:.3}),e.disc(t,.13,"#5a2a1c")})}],lav:[n=>[n.leaf("#6d9c7c","#93bf9b","#b5d8b8"),n.leaf("#7fae8b","#a8cfab","#c8e5c8"),n.three("#6a49c8","#9474ee","#c3aeff")],(n,e)=>{e.bush(n,{n:12,len:[.75,.45],tilt:[.05,.85],r:.025,joints:4,per:5,geo:e.leaf(.46,.065,.3,.1,.5),lt:.75,s:[1,.9]}),e.spikes(n,e.spread(13,1.85,1.2,.5),{geo:e.leaf(.11,.08,.5,.1,.8),h:.52,r:.05,n:30,s:1.05})}],jas:[n=>[wr(n),er(n),n.three("#fff7dc","#ffffff","#ffffff")],(n,e)=>{e.bush(n,{n:12,len:[1.6,.7],tilt:[.03,.85],r:.025,joints:6,per:4,geo:e.leaf(.34,.17,.4,.1,.75),lt:1.1,s:[1,.85]}),e.blooms(n,e.spread(16,1.7,.8,.85),t=>e.open(t,{geo:e.leaf(.24,.13,.15,.08,.85),n:6,eye:"#ffe48a",er:.035}),.9)}],gard:[n=>[n.leaf("#0f4a2e","#1b6a42","#5aa677"),n.leaf("#175a39","#277e50","#74b98c"),n.three("#fbf3d8","#ffffff","#ffffff")],(n,e)=>{e.bush(n,{n:11,len:[1.35,.65],tilt:[.04,.8],r:.035,wood:1,joints:5,per:4,geo:e.leaf(.52,.28,.4,.1,.8),lt:1,s:[1,.85]}),e.blooms(n,e.spread(6,1.5,1,.65),t=>e.rosy(t,1),1)}],fuch:[n=>[qn(n),Yn(n),n.three("#c2185b","#ef3f86","#ff86b4")],(n,e)=>{e.bush(n,{n:11,len:[1.5,.8],tilt:[.05,.9],r:.03,joints:6,per:3,geo:e.leaf(.38,.22,.4,.1,.7),lt:1.05,s:[1,.85]}),e.drops(n,12,t=>{e.up(t,e.leaf(.36,.11,.9,.1,.7),[[4,1,.02,1]]);let i=e.std("#6b3fd0",{roughness:.5});e.mesh(e.sph,i,t,0,.12,0).scale.set(.09,.13,.09),e.mesh(e.sph,e.std("#ef3f86"),t,0,-.06,0).scale.set(.05,.09,.05)})}],petu:[n=>[qn(n),Yn(n),n.three("#ffffff","#8a3fd0","#a45bea")],(n,e)=>{e.bush(n,{n:10,len:[.9,.5],tilt:[.05,1],r:.03,joints:4,per:4,geo:e.leaf(.32,.2,.4,.1,.75),lt:1,s:[1,.9]}),e.vines(n,{n:6,len:[1.2,.8],geo:e.leaf(.28,.18,.3,.1,.75),per:2,s:[1,.8]}),e.blooms(n,e.spread(12,1.15,.6,1.05),t=>e.open(t,{geo:e.leaf(.33,.4,.5,.08,1.15),n:5,tilt:.3}))}],prim:[n=>[n.veined("#3f9a45","#78c65f","#c4eaa0",8),n.veined("#51aa52","#8fd672","#d6f2b6",8),n.three("#ffe23a","#f0508c","#ff8fb8")],(n,e)=>{e.rosette(n,e.leaf(.95,.42,.8,.14,.8),[[9,1.05,.14,1],[6,.7,.08,.85]]),e.blooms(n,e.spread(10,.85,.5,.55),t=>e.open(t,{geo:e.leaf(.27,.27,.1,.06,1),n:6,eye:"#ffd52e",er:.07}))}],carn:[n=>[n.leaf("#5f9c86","#8bc0a5","#a9d6bd"),n.leaf("#74ae97","#a0d0b7","#bfe3cd"),n.three("#d83a6a","#ff7f9f","#ffc9d5")],(n,e)=>{e.rosette(n,e.leaf(.9,.09,.7,.2,.4),[[10,.8,.15,1],[8,.4,.1,1]]),e.blooms(n,[[.1,1.95,.03,1],[1.5,1.6,.22,.95],[-1.5,1.65,.22,.95],[2.8,1.75,.14,.9],[.7,1.2,.36,.8]],t=>e.pom(t,e.leaf(.34,.24,.3,.2,1.1),.9))}],calla:[n=>[n.spot("#23804b","#49b069","#d5f0d0","#8fd49c",26),n.spot("#2f9257","#5dc07a","#e2f5dc","#a5dfae",22),n.three("#d9e8b0","#fffdf5","#ffffff")],(n,e)=>{e.stalks(n,{geo:e.leaf(1.15,.56,.5,.12,.55),n:8,len:[.95,.35],tilt:[.12,.7],size:[1,.8]}),e.blooms(n,[[.2,1.8,.03,1.1],[1.8,1.55,.2,1],[-1.7,1.5,.22,1],[3,1.65,.12,.9]],t=>e.funnel(t))}],kalan:[n=>[n.leaf("#2f8e54","#57b56e","#7fce8d"),n.leaf("#41a263","#74c985","#9add9f"),n.three("#e8481f","#ff7a35","#ffb35c")],(n,e)=>{e.stalks(n,{geo:e.leaf(.72,.52,.3,.2,.9),n:13,len:[.55,.2],tilt:[.25,.95],size:[1,.85],r:.05}),e.blooms(n,[[.1,1.35,.04,1],[1.4,1.15,.32,.9],[-1.4,1.15,.32,.9],[2.9,1.25,.22,.85],[.75,.95,.42,.75]],t=>e.ball(t,.3,26,.17,4))}],schl:[n=>[n.leaf("#2a8a50","#4fb36b","#8fd89a"),n.leaf("#3a9d60","#69c680","#a8e4ad"),n.three("#ffd0e2","#ff4f90","#e01f6c")],(n,e)=>{e.vines(n,{n:15,len:[1.45,.85],start:.25,bend:.3,geo:e.leaf(.3,.24,.1,.06,1),chainOnly:1,all:1}).forEach((i,s)=>{s%5!==4&&e.up(i,e.leaf(.34,.11,.8,.1,.7),[[8,.35,.02,1],[6,.9,.02,.9]])})}],poin:[n=>[wr(n),er(n),n.leaf("#c4162c","#ee3340","#ff8a86")],(n,e)=>{e.bush(n,{n:9,len:[1.35,.7],tilt:[.05,.7],r:.04,joints:5,per:3,geo:e.leaf(.6,.34,.4,.1,.7),lt:1.05,s:[1,.9]}),e.blooms(n,[[.1,1.75,.04,1.15],[1.6,1.4,.36,1],[-1.6,1.4,.36,1],[3.1,1.6,.25,.9]],t=>{e.open(t,{geo:e.leaf(.66,.32,.2,.1,.75),n:7,r:.03}),e.open(t,{geo:e.leaf(.42,.22,.2,.1,.75),n:6,z:.05,tilt:.3}),e.dots(t,7,.08,"#ffdc4a")})}],guzm:[n=>[n.leaf("#2a8a4e","#4db069","#6cc583"),n.leaf("#3b9d5d","#66c47d","#8bd798"),n.three("#ffb52e","#f2452f","#d6202f")],(n,e)=>{e.rosette(n,e.leaf(1.55,.27,1.35,.3,.45),[[9,.85,.15,1],[7,.5,.1,.9]]),e.blooms(n,[[0,1,.02,1.05]],t=>e.up(t,e.leaf(.85,.25,.8,.2,.6),[[8,.9,.05,1],[7,.55,.04,.95],[5,.2,.02,.85]]),0)}],begon:[n=>[n.spot("#1f5f45","#33805a","#f0f5ee","#8fbfa0",40),n.spot("#2a7253","#449a6d","#fff","#a5cfb2",34),n.three("#e84a6f","#ff8ba5","#ffd0da")],(n,e)=>{e.stalks(n,{geo:e.leaf(.86,.56,.5,.12,.55),n:13,len:[1.2,.35],tilt:[.05,.75],size:[1,.8]}),e.drops(n,8,t=>e.up(t,e.leaf(.24,.2,.3,.1,.9),[[4,.45,.02,1]]))}],clivia:[n=>[wr(n),er(n),n.three("#ffe27a","#ff8a2e","#ff5a1f")],(n,e)=>{e.fanFlat(n,e.leaf(1.65,.27,.95,.2,.5),7),e.blooms(n,[[.1,1.65,.03,1.1]],t=>{for(let i=0;i<9;i++){let s=new Se,r=i*hn,o=Math.sqrt(i/9)*.95;s.rotation.set(-Hn(r)*o,ni(r)*o,0),s.position.set(ni(r)*o*.3,.1+Hn(r)*o*.25,.12),t.add(s),e.open(s,{geo:e.leaf(.34,.16,.3,.1,.8),n:6,tilt:.75})}})}],strel:[n=>[n.leaf("#2b7a57","#4aa377","#a9dcc0"),n.leaf("#3a8f68","#62b98c","#c0e8d0"),n.three("#ff7a1f","#ffa02e","#ffc65a")],(n,e)=>{e.stalks(n,{geo:e.leaf(1.35,.56,.4,.16,.75),n:7,len:[1.4,.5],tilt:[.12,.55],size:[1,.8],r:.05}),e.blooms(n,[[.1,2.05,.04,1.1],[-1.7,1.75,.18,.95]],t=>e.crane(t),0)}],hoya:[n=>[n.leaf("#256e45","#439a62","#6fb985"),n.spot("#2f8052","#52ab70","#e6f2d2","#8fcb9d",20),n.three("#f7a8bf","#ffd7e1","#fff1f4")],(n,e)=>{e.bush(n,{n:7,len:[1,.5],tilt:[.08,.9],r:.03,joints:4,per:2,geo:e.leaf(.52,.26,.3,.12,.85),lt:1,s:[1,.9]}),e.vines(n,{n:6,len:[1.6,1],geo:e.leaf(.42,.22,.3,.1,.85),per:2,s:[1,.8]}),e.blooms(n,[[.35,1,.5,.75],[-1.2,1.15,.4,.75],[1.6,1,.6,.7]],t=>e.ball(t,.28,24,.15))}],jade:[n=>[n.leaf("#3a9a56","#74c877","#8fd88c"),n.leaf("#4fae66","#95d98b","#e58a6a"),n.flat("#fff")],(n,e)=>{e.trunk(n,0,0,.55,.14),e.bush(n,{y:.5,n:9,len:[1.05,.6],tilt:[.08,1],r:.06,wood:1,joints:5,per:3,geo:e.bean(.17,.23,.075),lt:.9,s:[1.15,.85],from:1,off:.12})}],eche:[n=>[n.leaf("#6fb0a0","#a5d8c8","#c0e6d8"),n.three("#7fbfae","#b3e0d0","#f29ab0"),n.three("#f0705a","#ff9a78","#ffc08a")],(n,e)=>{let t=e.bean(.21,.36,.075);e.rosette(n,t,[[10,1.25,.34,1.45,.2,.16],[9,.98,.26,1.3,.2,.22],[8,.7,.18,1.1,.2,.28],[6,.4,.1,.85,.2,.32],[3,.15,.04,.6,.2,.36]]),e.blooms(n,[[2.6,1.2,.3,.7],[-2.4,1.05,.34,.65]],i=>e.dots(i,6,.12,null,.075))}],hawo:[n=>[n.rungs("#236b45","#f4f8ee",13,.3),n.rungs("#2f7f54","#ffffff",13,.3),n.flat("#fff")],(n,e)=>e.rosette(n,e.leaf(1.05,.25,-.45,.7,.3),[[10,.98,.2,1],[9,.62,.14,1],[6,.28,.08,.95],[3,.08,.02,.8]])],opun:[n=>[qn(n),Yn(n),n.three("#ff8a2e","#ffd23f","#fff0a0")],(n,e)=>e.opuntia(n)],agave:[n=>[n.bands([["#f2edb8",1],["#5fa79a",5],["#f2edb8",1]]),n.bands([["#f7f3c8",1],["#7cbfb0",5],["#f7f3c8",1]]),n.flat("#fff")],(n,e)=>e.rosette(n,e.leaf(1.4,.42,.25,.5,.42),[[8,1.1,.16,1,.25],[8,.75,.14,1,.25],[5,.4,.08,.95,.25],[3,.1,.02,.85,.25]])],sene:[Zr,(n,e)=>e.pearls(n)],litho:[n=>[qn(n),Yn(n),n.three("#ffd84a","#ffffff","#ffffff")],(n,e)=>e.stones(n)],sedum:[n=>[n.three("#4fa56a","#8fd07a","#f0876a"),n.three("#62b67a","#a8dd8a","#ff9f7f"),n.flat("#fff")],(n,e)=>{let t=e.bean(.095,.15,.07);e.bush(n,{n:15,len:[.95,.5],tilt:[.03,1],r:.045,joints:6,per:5,geo:t,lt:.8,s:[1.15,.85],off:.04}),e.vines(n,{n:5,len:[1.1,.8],geo:t,per:5,s:[1,.8]})}],euph:[n=>[qn(n),Yn(n),n.flat("#ff5a6a")],(n,e)=>e.candle(n)],basil:[ef,(n,e)=>e.bush(n,{n:11,len:[1.35,.7],tilt:[.03,.65],r:.035,joints:5,per:4,geo:e.leaf(.52,.38,.8,.3,.75),lt:1,s:[1,.85],from:1})],mint:[n=>[n.veined("#2f9a5a","#57c07a","#b9ecc4",8),n.veined("#42ad6c","#76d392","#d0f4d6",8),n.flat("#b9a5f0")],(n,e)=>e.bush(n,{n:13,len:[1.6,.7],tilt:[.03,.75],r:.03,joints:7,per:4,geo:e.leaf(.36,.24,.4,.1,.7),lt:1.05,s:[1.1,.8]})],rosem:[n=>[n.leaf("#3f7a5c","#6aa684","#8fc2a2"),n.leaf("#528d6e","#80b897","#a5d0b4"),n.three("#6f8ce8","#9db2ff","#d0dbff")],(n,e)=>{e.bush(n,{n:13,len:[1.8,.8],tilt:[.03,.7],r:.03,wood:1,joints:9,per:9,geo:e.leaf(.27,.05,.2,.1,.7),lt:.8,s:[1,.8]}),e.blooms(n,e.spread(10,1.45,.8,.6),t=>e.open(t,{geo:e.leaf(.12,.09,.2,.1,.9),n:5}),.9)}],pars:[ef,(n,e)=>e.stalks(n,{n:17,len:[1.35,.45],tilt:[.03,.8],size:[1,.8],r:.022,head:t=>e.fan(t,e.ivy(.4),5,1)})],lemon:[Zo,(n,e)=>e.tree(n,{h:.75,r:.08,crown:t=>{e.bush(t,{n:11,len:[1.15,.75],tilt:[.05,1.2],r:.03,wood:1,joints:5,per:4,geo:e.leaf(.46,.24,.4,.1,.75),lt:1,s:[1,.9]}),e.fruits(t,7,.16,"#ffd62e",[1,1.25,1],.8)}})],mandar:[Zo,(n,e)=>e.tree(n,{h:.75,r:.08,crown:t=>{e.bush(t,{n:11,len:[1.15,.75],tilt:[.05,1.2],r:.03,wood:1,joints:5,per:4,geo:e.leaf(.44,.22,.4,.1,.75),lt:1,s:[1,.9]}),e.fruits(t,9,.16,"#ff8a1f",[1,.88,1],.8)}})],pomeg:[n=>[qn(n),Yn(n),n.three("#e8371f","#ff5a35","#ff8a5a")],(n,e)=>e.tree(n,{h:.7,r:.08,crown:t=>{e.bush(t,{n:12,len:[1.2,.75],tilt:[.05,1.15],r:.03,wood:1,joints:6,per:4,geo:e.leaf(.38,.15,.3,.1,.75),lt:.95,s:[1,.9]}),e.fruits(t,5,.2,"#d92b3a",[1,1,1],.78,1)}})],olive:[n=>[n.leaf("#6b8f6a","#9dba8f","#c3d6b0"),n.leaf("#86a681","#b7cfa8","#d8e6c8"),n.flat("#fff")],(n,e)=>e.tree(n,{h:.9,r:.1,crown:t=>{e.bush(t,{n:13,len:[1.15,.8],tilt:[.05,1.2],r:.025,wood:1,joints:6,per:5,geo:e.leaf(.36,.1,.15,.1,.8),lt:.85,s:[1,.9]}),e.fruits(t,10,.075,"#4a3a5e",[1,1.3,1],.8)}})],laurel:[Zo,(n,e)=>e.tree(n,{h:.85,r:.07,crown:t=>e.bush(t,{n:14,len:[1.05,.75],tilt:[.03,1.35],r:.025,wood:1,joints:5,per:5,geo:e.leaf(.42,.18,.2,.1,.8),lt:.9,s:[1,.9]})})],coffee:[n=>[n.leaf("#0f4d2f","#1f7446","#66ad7c"),n.leaf("#195f3c","#2d8c56","#83c596"),n.flat("#fff")],(n,e)=>{e.bush(n,{n:7,len:[1.75,.9],tilt:[.03,.55],r:.04,wood:1,joints:7,per:2,geo:e.leaf(.72,.32,.55,.14,.75),lt:1.1,s:[1,.8],from:1}),e.fruits(n,14,.075,"#d4232f",[1,1.15,1],.55,0,.85)}],avoc:[n=>[qn(n),n.leaf("#3a9d5a","#7acb7f","#d0efb8"),n.flat("#fff")],(n,e)=>{e.mesh(e.sph,e.std("#a8713f",{roughness:.7}),n,0,.08,0).scale.set(.24,.28,.24),e.bush(n,{n:2,len:[1.9,1.3],tilt:[.02,.14],r:.045,joints:7,per:2,geo:e.leaf(.88,.38,.6,.12,.75),lt:1.15,s:[1,.75],from:3})}],chili:[n=>[qn(n),Yn(n),n.flat("#fff")],(n,e)=>{e.bush(n,{n:10,len:[1.45,.75],tilt:[.04,.75],r:.035,joints:6,per:3,geo:e.leaf(.42,.22,.4,.1,.7),lt:1.05,s:[1,.85],from:1}),e.peppers(n,13)}],tomato:[n=>[qn(n),Yn(n),n.flat("#fff")],(n,e)=>{e.fronds(n,{n:11,len:[1.75,.8],tilt:[.04,.75],bend:.06,r:.035,geo:e.leaf(.36,.22,.4,.1,.7),per:3,open:1.1,s:[1.1,.8],from:1,joints:6}),e.fruits(n,9,.15,"#ee3a2c",[1,.92,1],.62,0,.9)}],straw:[n=>[qn(n),Yn(n),n.three("#fff","#fff","#fff")],(n,e)=>{e.stalks(n,{n:13,len:[.9,.35],tilt:[.08,.85],size:[1,.85],r:.025,head:t=>e.fan(t,e.leaf(.46,.38,.3,.1,.95),3,.95)}),e.berries(n,6),e.blooms(n,e.spread(4,.95,.7,.45),t=>e.open(t,{geo:e.leaf(.18,.19,.1,.06,1.1),n:5,eye:"#ffd23f",er:.06}))}]};function qm({mesh:n,std:e,leafGeo:t,chain:i,blades:s,solids:r,A:o,B:a,P:l,stemM:c,cactM:h,sph:f,smallSph:u,geos:d,push:_}){let y=new Se,p=new Kt;y.add(p);let m=([T,R,U,I,L,D,N=0])=>(y.rotation.set(0,0,0),T==="z"?(y.rotation.z=R,p.position.set(0,U,I)):(y.rotation.y=R,p.position.set(0,I,U)),p.rotation.set(L,0,N),p.scale.setScalar(D),y.updateMatrixWorld(!0),p.matrixWorld.clone()),x=(T,R,U,I)=>{I.length&&_(T,R,U,I.map(m))},A=(T,R,U,I)=>{let L=new jn(R,U,I.length);return L.castShadow=L.receiveShadow=!0,I.forEach((D,N)=>L.setMatrixAt(N,m(D))),L.frustumCulled=!1,T.add(L),L},S=(T,R)=>d[T]||=R(),w=(T,R,U,I,L=.8)=>S("l"+[T,R,U,I,L],()=>t(T,R,U,I,L,...T>.75?[6,12]:T>.3?[4,7]:[2,5])),v=e("#8c6242",{roughness:.9}),g=e("#6f8a4a",{roughness:.8}),M=(T,R,U)=>{let I=new Mi(T.map(ie=>new me(...ie))),L=new dr(I),D=L.attributes.position,N=L.attributes.uv;L.computeBoundingBox();let{min:G,max:K}=L.boundingBox;for(let ie=0;ie<D.count;ie++){let B=D.getX(ie),j=D.getY(ie);N.setXY(ie,(B-G.x)/(K.x-G.x),(j-G.y)/(K.y-G.y)),D.setXYZ(ie,B*R,j*R,(U*Math.abs(B)+.16*j*j)*R)}return L.computeVertexNormals(),L},O=(T,R,U,I,L,D=v)=>n(new Qn(L*.8,L,I,12),D,T,R,I/2,U),P={mesh:n,std:e,sph:f,leaf:w,monstera:T=>S("mon"+T,()=>{let R=[];for(let I=0;I<=42;I++){let L=I/42,D=.52*Math.pow(ni(cn*Math.pow(L*.97+.02,.62)),.75),N=L*7%1,G=L>.16&&L<.9&&N>.62&&N<.92;R.push([G?D*.42:D,L-(G?.03:0)])}return M([[0,.06],...R,...R.slice().reverse().map(([I,L])=>[-I,L])],T,.16)}),ivy:T=>S("ivy"+T,()=>M([[0,0],[.12,-.1],[.46,-.02],[.3,.2],[.52,.52],[.2,.5],[0,1],[-.2,.5],[-.52,.52],[-.3,.2],[-.46,-.02],[-.12,-.1]],T,.14)),round:T=>S("rnd"+T,()=>M(Array.from({length:48},(R,U)=>{let I=-cn/2+(U+.5)/48*zn,L=.5+.035*Hn(U*cn/2.4),D=Math.abs(I+cn/2)<.25||Math.abs(I-cn*1.5)<.25?.35:1;return[Hn(I)*L*D,.5+ni(I)*L*D]}),T*1.35,.3)),bean:(T,R,U)=>S("bean"+T+R,()=>{let I=new An(1,10,8),L=I.attributes.position;for(let N=0;N<L.count;N++){let G=L.getY(N),K=.72+.28*G;L.setXYZ(N,L.getX(N)*T*K,(G+1)*R,L.getZ(N)*U+.05*(G+1)*(G+1)*R)}let D=I.attributes.uv;for(let N=0;N<L.count;N++)D.setXY(N,.5+L.getX(N)/T*.5,L.getY(N)/R/2);return I.computeVertexNormals(),I}),rosette(T,R,U){U.forEach(([I,L,D,N,G=.4,K=0],ie)=>{for(let B of[0,1]){let j=[];for(let fe=B;fe<I;fe+=2)j.push(["y",fe/I*zn+ie*.7+.35+fe%3*.06,D,0,0,N*(1-fe%3*.05)]);if(!j.length)continue;let oe=A(T,R,B?o:a,j);oe.position.y=K,s.push({I:oe,list:j,tilt:L,dr:G,ph:ie*2+B})}})},fan(T,R,U,I,L=o){x(T,R,L,Array.from({length:U},(D,N)=>["y",N/U*zn+.3,.02,0,I+N%2*.12,1-N%3*.06]))},fanFlat(T,R,U){for(let I=0;I<U;I++)for(let L of[-1,1]){let D=[["y",L*cn/2+(I%2-.5)*.35,.04+I*.035,0,0,1-I*.035]];s.push({I:A(T,R,I%2?o:a,D),list:D,tilt:.1+I*.13,dr:.4,ph:I+L})}},stalks(T,{geo:R,n:U,len:I,tilt:L,size:D,r:N=.04,y:G=0,head:K}){for(let ie=0;ie<U;ie++){let B=U>1?ie/(U-1):0,j=ie*hn+.4,oe=hi(...I,B)*(1+(ie%3-1)*.05),fe=i(T,{n:5,len:oe,r:N,yaw:j,tilt:hi(...L,Math.sqrt(B)),bend:.035,droop:Hn(j)>.8?.07:.2,phase:ie*1.7});fe.J[0].position.set(0,G,G?0:.06+B*.12);let ae=hi(...D,B);if(K){let Te=new Se;Te.scale.setScalar(ae),fe.tip.add(Te),K(Te);continue}let Pe=n(R,ie%3===1?a:o,fe.tip);Pe.scale.setScalar(ae),fe.leaf=Pe,fe.leafDroop=.75,fe.lt=.25+B*.35;let Ge=Math.atan2(ni(j),Hn(j));Pe.rotation.y=-(Ge>cn/2?Ge-cn:Ge<-cn/2?Ge+cn:Ge)*.75}},bush(T,{n:R,len:U,tilt:I,r:L,joints:D,per:N,geo:G,lt:K,s:ie,from:B=0,wood:j,y:oe=0,off:fe=0}){for(let ae=0;ae<R;ae++){let Pe=R>1?ae/(R-1):0,Ge=i(T,{n:D,len:hi(...U,Pe)*(1+(ae%3-1)*.06),r:L,yaw:ae*hn+.3,tilt:hi(...I,Math.sqrt(Pe)),bend:.03,droop:Hn(ae*hn+.3)>.8?.05:.13,phase:ae*1.3,mat:j?v:null});oe&&(Ge.J[0].position.y=oe);for(let Te=B;Te<D;Te++){let qe=hi(...ie,Te/D),Ee=[],ee=[];for(let ge=0;ge<N;ge++)(ge%2?ee:Ee).push(["y",ge/N*zn+Te*(N===2?cn/2:hn),fe,U[0]/D*(ge/N),K+ge%3*.1-Te/D*.3,qe]);let ue=Te%2?[o,a]:[a,o];x(Ge.J[Te],G,ue[0],Ee),x(Ge.J[Te],G,ue[1],ee)}x(Ge.tip,G,a,[0,1,2].map(Te=>["y",Te*2.1+ae,fe*.5,0,.35+Te*.12,ie[1]*.85]))}},fronds(T,{n:R,len:U,tilt:I,bend:L,r:D=.03,geo:N,per:G,open:K,s:ie,from:B,joints:j}){for(let oe=0;oe<R;oe++){let fe=oe/(R-1),ae=i(T,{n:j,len:hi(...U,fe),r:D,yaw:oe*hn+.5,tilt:hi(...I,Math.sqrt(fe)),bend:L*(1+fe*.3),droop:.09,phase:oe*1.6}),Pe=hi(...U,fe)/j;ae.J[0].position.z=.05;for(let Ge=B;Ge<j;Ge++){let Te=[],qe=hi(...ie,(Ge-B)/(j-B));for(let Ee=0;Ee<G/2;Ee++)for(let ee of[-1,1])Te.push(["y",0,0,Pe*Ee/(G/2),0,qe*(Ge===B?.8:1),-ee*(K-Ge/j*.3)]);G%2&&Te.push(["y",0,0,0,.8,qe]),x(ae.J[Ge],N,(oe+Ge)%2?o:a,Te)}x(ae.tip,N,a,[["y",0,0,0,.1,ie[1]]])}},vines(T,{n:R,len:U,geo:I,per:L,s:D,yaws:N,end:G,start:K=.35,bend:ie=.34,chainOnly:B,all:j}){let oe=[];for(let fe=0;fe<R;fe++){let ae=R>1?fe/(R-1):0,Pe=N?N[fe]:j?fe*hn:.95+(zn-1.9)*ae,Ge=hi(...U,fe*.618%1),Te=8,qe=i(T,{n:Te,len:Ge,r:.022,yaw:Pe,tilt:j?K+fe%5*.13:1.15,bend:j?ie*(.5+fe%3*.22):.42,droop:.02,phase:fe*1.4});j||(qe.stop=4,qe.J[0].position.set(0,.06,.74));for(let Ee=0;Ee<Te;Ee++){let ee=hi(...D||[1,1],Ee/Te);B?x(qe.J[Ee],I,Ee%2?o:a,[["y",0,0,0,0,.8]]):x(qe.J[Ee],I,(fe+Ee)%2?o:a,Array.from({length:L},(ue,ge)=>["y",ge*cn+Ee*1.9,.01,Ge/Te*ge/fl(1,L),L>3?.9:1.1,ee]))}G?.(qe.tip),oe.push(qe.tip)}return oe},trunk:(T,R,U,I,L)=>O(T,R,U,I,L),tree(T,{x:R=0,z:U=0,h:I,r:L,crown:D}){let N=i(T,{n:3,len:I,r:L*1.15,yaw:0,tilt:0,bend:.01,droop:.02,phase:R*5,mat:v});N.J[0].position.set(R,0,U),D(N.tip)},braid(T,R){for(let U=0;U<3;U++){let I=Array.from({length:16},(L,D)=>{let N=D/15,G=N*zn*1.6+U*zn/3,K=.13-N*.03;return new V(Hn(G)*K,N*R,ni(G)*K)});n(new li(new ei(I),40,.085,10),v,T)}},cane(T,R,U,I){let L=i(T,{n:6,len:I,r:.085,yaw:0,tilt:0,bend:.004,droop:.02,phase:R*9}),D=w(.75,.13,.7,.15,.5);L.J[0].position.set(R,0,U);let N=e("#d8c98a",{roughness:.7});L.J.forEach((G,K)=>{K&&(n(new ai(.08,.016,8,20),N,G,0,0,0).rotation.x=cn/2),K>2&&x(G,D,K%2?o:a,[0,1].map(ie=>["y",ie*cn+K*1.4,.05,.1,.75,.8]))}),x(L.tip,D,o,[0,1,2,3,4].map(G=>["y",G*zn/5,.02,0,.5+G%2*.3,1]))},bonsai(T){let R=new ei([[0,0,0],[.22,.35,.05],[-.1,.75,0],[.18,1.15,.02],[.05,1.5,0]].map(U=>new V(...U)));n(new li(R,40,.12,12),v,T),n(f,v,T,0,.04,0).scale.set(.26,.12,.24);for(let[U,I,L,D]of[[.05,1.68,0,.52],[-.62,1,.1,.46],[.7,1.12,.05,.46],[-.3,1.4,-.25,.36]]){let N=R.getPoint(km(1,I/1.7));n(new li(new No(N,new V(U,I-.05,L)),6,.05,8),v,T);let G=new Se;G.position.set(U,I,L),T.add(G);let K=w(.2,.13,.3,.08,.8);for(let B of[o,a]){let j=[];for(let oe=B===o?0:1;oe<90;oe+=2){let fe=1-oe/90*1.15,ae=oe*hn,Pe=Math.sqrt(fl(0,1-fe*fe));j.push(["y",ae,Pe*D,fe*D*.42,fl(.15,1.45-fe*1.2),1])}x(G,K,B,j)}n(f,c,G).scale.set(D*.92,D*.36,D*.92),s.push({sway:G,ph:U*4,tilt:0,dr:.2})}},conifer(T){O(T,0,0,2.2,.06);let R=w(.17,.04,.1,.1,.7);for(let U=0;U<6;U++){let I=.35+U*.34,L=1.05-U*.16;for(let D=0;D<6;D++){let N=i(T,{n:4,len:L,r:.028,yaw:D/6*zn+U*.5,tilt:1.25,bend:.03,droop:.07,phase:D+U});N.J[0].position.y=I,N.J.forEach((G,K)=>x(G,R,(D+K)%2?o:a,Array.from({length:12},(ie,B)=>["y",B*hn,.01,L/4*B/12,.85,1.15-K*.1]))),x(N.tip,R,a,[0,1,2,3].map(G=>["y",G*1.6,0,0,.4,1]))}}x(T,R,a,Array.from({length:14},(U,I)=>["y",I*hn,.01,1.95+I*.025,.7,1.2]))},spread:(T,R,U,I)=>Array.from({length:T},(L,D)=>{let N=T>1?D/(T-1):0;return[D*hn,hi(R,U,N),I*Math.sqrt(N),1-D%3*.07]}),blooms(T,R,U,I=1,L){R.forEach(([D,N,G,K],ie)=>{let B=i(T,{n:6,len:N,r:.032,yaw:D,tilt:G,bend:.015,droop:.12,phase:ie*1.9+1}),j=new Se;if(j.scale.setScalar(K),B.tip.add(j),I&&(B.head=j,B.headYaw=-D*1+k(D)*.55,B.hx=-.12),U(j),L)for(let oe=0;oe<5;oe++)x(B.J[oe],L,oe%2?o:a,[0,1,2].map(fe=>["y",fe*2.1+oe*.8,.02,fe*.08,.95,1]))})},open(T,{geo:R,n:U,r:I=.02,tilt:L=.12,z:D=0,eye:N,er:G,twice:K}){x(T,R,l,Array.from({length:U},(ie,B)=>["z",B/U*zn+(D?cn/U:0),I,D+B%2*.012,L,1])),K&&x(T,R,l,Array.from({length:5},(ie,B)=>["z",B/5*zn+.4,.01,.05,L+.45,.72])),N&&n(f,q(N),T,0,0,D+.03).scale.set(G,G,G*.8)},up(T,R,U,I){for(let[L,D,N,G]of U)x(T,R,l,Array.from({length:L},(K,ie)=>["y",ie/L*zn+D*3,N,0,D,G]));I&&n(f,q(I),T,0,.03,0).scale.set(.09,.06,.09)},rosy(T,R){let U=new Se;U.rotation.x=cn/2-.25,U.scale.setScalar(R),T.add(U),P.up(U,w(.36,.36,-.7,.25,.95),[[6,1.25,.05,1],[5,.85,.05,.9],[4,.45,.03,.75],[3,.15,.02,.6]])},pom(T,R,U){let I=[];for(let L=0;L<46;L++){let D=L/46;I.push(["z",L*hn,.02+.05*D,.12*(1-D),hi(1.45,.05,D),U*hi(.55,1,D)])}x(T,R,l,I)},ball(T,R,U,I,L=5){let D=S("floret"+L,()=>{let ie=[],B=[],j=[],oe=t(1,.85,.25,.05,1.05,2,4),fe=oe.attributes.position,ae=oe.attributes.uv;for(let Ge=0;Ge<L;Ge++){let Te=Hn(Ge/L*zn),qe=ni(Ge/L*zn),Ee=ie.length/3;for(let ee=0;ee<fe.count;ee++){let ue=fe.getX(ee)*.5,ge=fe.getY(ee)*.5;ie.push(ue*Te-ge*qe,ue*qe+ge*Te,fe.getZ(ee)*.5),B.push(ae.getX(ee),ae.getY(ee))}for(let ee of oe.index.array)j.push(ee+Ee)}let Pe=new sn;return Pe.setAttribute("position",new Mt(ie,3)),Pe.setAttribute("uv",new Mt(B,2)),Pe.setIndex(j),Pe.computeVertexNormals(),Pe}),N=[],G=new Kt,K=new V;for(let ie=0;ie<U;ie++){let B=1-(ie+.5)/U*1.65,j=ie*hn,oe=Math.sqrt(1-B*B);K.set(Hn(j)*oe,B,ni(j)*oe),G.position.copy(K).multiplyScalar(R),G.position.y+=R*.5,G.lookAt(G.position.x+K.x,G.position.y+K.y,G.position.z+K.z),G.rotateZ(ie),G.scale.setScalar(I*1.5),G.updateMatrix(),N.push(G.matrix.clone())}_(T,D,l,N),n(f,c,T,0,R*.4,0).scale.setScalar(R*.8)},spathe(T,R,U,I,L){let D=w(R,U,.25,.22,.5),N=n(D,l,T,0,-.12,-.03);N.rotation.x=-.05;let G=n(f,q(I),T,0,.13,.09);G.scale.set(.05,.2,.05),G.rotation.x=L*.3},funnel(T){let R=S("funnel",()=>{let U=new Fn(1,1,28,10),I=U.attributes.position;for(let L=0;L<I.count;L++){let D=I.getX(L)+.5,N=I.getY(L)+.5,G=D*zn*1.05,K=(1+Hn(G))/2,ie=.06+.32*Math.pow(N,1.7),B=.62*N-K*.28*N*N+(1-K)*.24*N*N;I.setXYZ(L,ni(G)*ie,B,Hn(G)*ie-(1-K)*.12*N*N)}return U.computeVertexNormals(),U});n(R,l,T,0,-.1,0),n(f,q("#ffce3a"),T,0,.24,.02).scale.set(.045,.22,.045)},crane(T){let R=n(f,e("#4c8f6a",{roughness:.5}),T,.28,.02,.05);R.scale.set(.5,.075,.075),R.rotation.z=.12;let U=w(.68,.2,.1,.3,.7);x(T,U,l,[-1.05,-.55,-.1,.3].map((L,D)=>["z",L,.02,.03*D,.1,1-D%2*.1]));let I=e("#3456d8",{roughness:.4,side:mn});x(T,w(.52,.1,.1,.3,.7),I,[-.85,-.3].map(L=>["z",L,.02,.12,.1,1]))},pistil(T,R,U){n(f,q("#ffe9b0"),T,0,.02,R*.5).scale.set(.025,.025,R*.5),x(T,u,q(U),Array.from({length:12},(L,D)=>["z",D*hn,.045,R*.55+D*R*.035,0,.024]))},stamens(T,R,U,I){x(T,u,q(I),Array.from({length:R},(D,N)=>["z",N/R*zn,.1,U,0,.035]));let L=S("stam"+U,()=>{let D=new Qn(.008,.008,U,5);return D.rotateX(cn/2),D.translate(0,0,U/2),D});x(T,L,q("#e9f2c0"),Array.from({length:R},(D,N)=>["z",N/R*zn,.07,0,0,1]))},cup(T,R){let U=S("cup",()=>{let I=new Li([[.05,0],[.09,.08],[.12,.17],[.17,.23]].map(L=>new me(...L)),24);return I.rotateX(cn/2),I});n(U,e(R,{side:mn,roughness:.55}),T,0,0,.02)},disc:(T,R,U)=>{n(f,q(U),T,0,0,.07).scale.set(R,R,R*.5)},dots(T,R,U,I,L=.045){x(T,u,I?q(I):l,Array.from({length:R},(D,N)=>["z",N*hn,U*Math.sqrt(N/R),.08,0,L]))},spikes(T,R,{geo:U,h:I,r:L,n:D,s:N}){P.blooms(T,R,G=>{x(G,U,l,Array.from({length:D},(ie,B)=>{let j=B/D;return["y",B*hn,L*(1-j*.5),-I*.55+j*I,hi(1.25,.35,j),N*(1-j*.35)]})),n(f,c,G,0,-I*.08,0,!1).scale.set(L*.9,I*.5,L*.9)},0)},drops(T,R,U){for(let I=0;I<R;I++){let L=I/(R-1),D=i(T,{n:6,len:1.55-L*.5,r:.02,yaw:I*hn+.2,tilt:.2+L*.45,bend:.32,droop:.03,phase:I}),N=new Se;N.scale.setScalar(1.05),D.tip.add(N),U(N)}},fruits(T,R,U,I,L,D,N,G=0){let K=e(I,{roughness:.42}),ie=e("#4d7a35");for(let B=0;B<R;B++){let j=B*hn+.3,oe=(B+.5)/R,fe=G?.35+oe*1:.15+oe*.75,ae=ni(j)*D,Pe=Hn(j)*D*(G?.95:1),Ge=n(f,K,T,ae*(1-oe*.25),fe,Pe*(1-oe*.25));Ge.scale.set(U*L[0],U*L[1],U*L[2]),U>.1&&n(N?new Tn(.07,.1,6,1,!0):u,N?K:ie,T,Ge.position.x,fe+(N?-U*1.15:U*L[1]*.97),Ge.position.z).scale.setScalar(N?1:.035)}},peppers(T,R){let U=new Ps(.055,.24,6,10),I=U.attributes.position;for(let N=0;N<I.count;N++){let G=(I.getY(N)+.175)/.35;I.setX(N,I.getX(N)*(.35+G*.75)+.05*(1-G)*(1-G)),I.setZ(N,I.getZ(N)*(.35+G*.75))}U.computeVertexNormals();let L=[e("#e8291f",{roughness:.3}),e("#ff9a1f",{roughness:.3})],D=e("#3f8a3c");for(let N=0;N<R;N++){let G=N*hn+.2,K=(N+.5)/R,ie=.78-K*.3,B=.4+K*.95;n(U,L[N%4===3?1:0],T,ni(G)*ie,B,Hn(G)*ie),n(u,D,T,ni(G)*ie,B+.18,Hn(G)*ie).scale.set(.05,.035,.05)}},berries(T,R){let U=new An(1,18,14),I=U.attributes.position;for(let G=0;G<I.count;G++){let K=I.getY(G),ie=.75+.35*K-.1*K*K;I.setX(G,I.getX(G)*ie),I.setZ(G,I.getZ(G)*ie)}U.computeVertexNormals();let L=e("#ee2c3c",{roughness:.4}),D=e("#ffe08a"),N=w(.12,.07,.8,.1,.7);for(let G=0;G<R;G++){let K=[.95,1.5,2.6,-.95,-1.6,3.6][G],ie=i(T,{n:6,len:1.25,r:.018,yaw:K,tilt:.55,bend:.34,droop:.01,phase:G}),B=new Se;B.rotation.x=cn-.55-.34*5,ie.tip.add(B),n(U,L,B,0,-.16,0).scale.set(.15,.19,.15),x(B,u,D,Array.from({length:22},(oe,fe)=>{let ae=fe/22;return["y",fe*hn,.15*Math.sqrt(1-(ae*1.7-.85)**2)*(1.02-ae*.55),-.02-ae*.27,0,.011]})),x(B,N,o,Array.from({length:6},(oe,fe)=>["y",fe/6*zn,.01,.02,1.35,1]))}},opuntia(T){let R=S("pad",()=>{let K=new An(1,26,20),ie=K.attributes.position;for(let B=0;B<ie.count;B++){let j=ie.getY(B);ie.setXYZ(B,ie.getX(B)*.38*(1+j*.16),(j+1)*.5,ie.getZ(B)*.13)}return K.computeVertexNormals(),K}),U=e("#fff3cf"),I=S("thorn",()=>new Tn(.01,.1,4));r.push(T);let L=(K,ie,B,j,oe,fe,ae,Pe)=>{let Ge=new Se;Ge.position.set(ie,B,j),Ge.rotation.set(0,fe,oe),Ge.scale.setScalar(ae),K.add(Ge),n(R,h,Ge);let Te=[],qe=new Kt;for(let Ee=0;Ee<44;Ee++){let ee=Ee%2?1:-1,ue=Ee*.618%1*1.5-.75,ge=Ee*.382%1*1.6-.8,We=fl(0,1-ue*ue-ge*ge);qe.position.set(ue*.38*(1+ge*.16),(ge+1)*.5,ee*.13*Math.sqrt(We)),qe.rotation.set(ee*cn/2+Jr(-.4,.4),0,Jr(-.4,.4)),qe.updateMatrix(),Te.push(qe.matrix.clone())}if(_(Ge,I,U,Te),Pe){let Ee=new Se;Ee.position.y=.98,Ge.add(Ee),P.up(Ee,w(.24,.17,.4,.1,.9),[[7,.55,.02,1],[5,.2,.02,.8]],"#f0702e")}return Ge},D=L(T,0,-.02,0,0,.1,1.15),N=L(D,-.27,.72,0,.62,.3,.82),G=L(D,.25,.8,0,-.5,-.3,.8,1);L(D,0,.96,.02,.05,.5,.74,1),L(N,-.12,.9,0,.35,0,.72,1),L(G,.22,.7,0,-.75,.4,.62),L(T,.42,-.03,.15,-.35,-.4,.62)},pearls(T){let R=h;for(let U=0;U<17;U++){let I=1+(zn-2)*U/16,L=1+U*.618%1*.65,D=i(T,{n:7,len:L,r:.012,yaw:I,tilt:1.25,bend:.5,droop:.02,phase:U});D.stop=3,D.J[0].position.set(0,.07,.76),D.J.forEach((N,G)=>x(N,u,R,[0,1,2].map(K=>["y",(G*3+K)*hn,.055,L/7*K/3,0,.062])))}x(T,u,R,Array.from({length:170},(U,I)=>{let L=Math.sqrt(I/170)*.88;return["y",I*hn,L,.1+(1-L*L)*.12+I%3*.035,0,.075]})),r.push(null)},stones(T){let R=S("stone",()=>{let L=new An(1,26,18,0,cn),D=L.attributes.position;for(let N=0;N<D.count;N++){let G=D.getY(N);D.setY(N,G>.35?.35+(G-.35)*.35:G)}return L.computeVertexNormals(),L}),U=[["#b9a07c","#7d5f48"],["#a7b08a","#66704f"],["#c79a86","#8a5648"],["#9fb0a0","#5c7466"]];[[0,.05,.42,0],[-.52,.22,.31,1],[.5,.28,.33,2],[-.3,-.45,.3,3],[.36,-.42,.32,1],[.03,.62,.25,3],[-.7,-.18,.2,2],[.76,-.08,.2,0]].forEach(([L,D,N,G],K)=>{let ie=new Se;ie.position.set(L,.1+N*.25,D),ie.rotation.y=K*1.1,T.add(ie);let B=e(U[G][0],{roughness:.75}),j=e(U[G][1],{roughness:.8});for(let oe of[0,1]){let fe=new Se;fe.rotation.y=oe*cn,ie.add(fe),n(R,B,fe,0,0,N*.05).scale.set(N,N*1.1,N*.85),x(fe,u,j,Array.from({length:12},(ae,Pe)=>{let Ge=Pe*hn,Te=Math.sqrt(Pe/12);return["y",0,N*(.42+Hn(Ge)*Te*.28),N*.575,0,N*.055,0].map((qe,Ee)=>Ee===1?ni(Ge)*Te*.9:qe)}))}if(K===0||K===2){let oe=new Se;oe.position.y=N*.6,oe.rotation.x=-cn/2+.75,ie.rotation.y=0,ie.add(oe),P.open(oe,{geo:w(.36,.075,.2,.1,.8),n:22,eye:"#ffd23f",er:.08})}});let I=[e("#d8cbb5"),e("#a89c8c"),e("#efe6d6")];for(let L=0;L<40;L++){let D=.35+Math.sqrt(L/40)*.5;n(u,I[L%3],T,ni(L*hn)*D,.07,Hn(L*hn)*D,!1).scale.set(.06,.04,.055)}},candle(T){r.push(T);let R=(L,D)=>{let N=new Ps(L,D,10,48,1),G=N.attributes.position;for(let K=0;K<G.count;K++){let ie=Math.atan2(G.getZ(K),G.getX(K)),B=1-.34*Math.abs(ni(ie*2));G.setX(K,G.getX(K)*B),G.setZ(K,G.getZ(K)*B)}return N.computeVertexNormals(),N},U=e("#6d4630"),I=w(.24,.13,.4,.1,.85);for(let[L,D,N,G]of[[0,0,2.1,.23],[-.4,.1,1.5,.18],[.4,.05,1.25,.18],[.12,.42,.75,.15],[-.2,-.35,1.75,.17]]){n(R(G,N-G*2),h,T,L,N/2,D);let K=[];for(let j=0;j<4;j++)for(let oe=.2;oe<N-.1;oe+=.17)K.push(["y",j*cn/2,G*.98,oe,cn/2,.9]);A(T,S("thorn2",()=>new Tn(.014,.1,5)),U,K).position.set(L,0,D),A(T,I,a,Array.from({length:8},(j,oe)=>["y",oe*hn,G*.55,N-.12-oe%3*.1,.75,1])).position.set(L,0,D)}}},X={},q=T=>X[T]||=e(T,{roughness:.7}),k=T=>{let R=Math.atan2(ni(T),Hn(T));return fl(-1,km(1,R))};return P}var{sin:Ve,cos:Gt,PI:et,min:Ei,max:Fi,random:tr,sqrt:tf,asin:Dv,exp:fi}=Math,Rn=n=>new _t(n),Ue=(n,e)=>n+tr()*(e-n),dl=n=>n*n*(3-2*n),Gn=(n,e=0,t=1)=>Ei(t,Fi(e,n)),Nv={morning:{wall:"#e0c4aa",top:"#e8b698",bot:"#faeedb",hill:"#acbd97",wood:"#ab7f5a",hemi:"#fff1e2",gnd:"#d9a98a",key:"#ffd9a8",ki:2.5,hi:1.25,env:.4},day:{wall:"#a9bcae",top:"#8dbcd6",bot:"#edf3ee",hill:"#9dbb92",wood:"#a67c58",hemi:"#ffffff",gnd:"#b7c9b8",key:"#fff3da",ki:2.5,hi:1.15,env:.42},evening:{wall:"#c79a86",top:"#5b3f86",bot:"#ff9f6b",hill:"#7c6a78",wood:"#8d6248",hemi:"#ffd0c0",gnd:"#8a5a62",key:"#ffa877",ki:2.3,hi:1,env:.3},night:{wall:"#2f3d5e",top:"#0b1433",bot:"#3a4f92",hill:"#24365f",wood:"#4c4250",hemi:"#8fa4ea",gnd:"#2b2d55",key:"#b9c8ff",ki:1.25,hi:.85,env:.14}};function xi(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"),n,e);let s=new Ur(i);return s.colorSpace=Kn,s.anisotropy=4,s}var Ui=(n,e,t)=>xi(256,256,(i,s,r)=>{let o=i.createLinearGradient(0,r,0,0);o.addColorStop(0,n),o.addColorStop(1,e),i.fillStyle=o,i.fillRect(0,0,s,r),i.strokeStyle=t,i.lineCap="round",i.lineWidth=8,i.beginPath(),i.moveTo(s/2,r),i.lineTo(s/2,14),i.stroke(),i.lineWidth=4;for(let a=0;a<6;a++)for(let l of[-1,1]){let c=r*(.9-a*.14);i.beginPath(),i.moveTo(s/2,c),i.quadraticCurveTo(s/2+l*50,c-18,s/2+l*112,c-62),i.stroke()}}),Uv=()=>xi(512,256,(n,e,t)=>{n.fillStyle="#fff",n.fillRect(0,0,e,t);for(let i=0;i<60;i++){let s=tr()*t;n.strokeStyle=`rgba(90,45,20,${Ue(.04,.16)})`,n.lineWidth=Ue(1,4),n.beginPath(),n.moveTo(0,s),n.bezierCurveTo(e*.3,s+Ue(-9,9),e*.6,s+Ue(-9,9),e,s),n.stroke()}}),Fv=()=>xi(128,128,(n,e)=>{let t=n.createRadialGradient(e/2,e/2,0,e/2,e/2,e/2);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.3,"rgba(255,255,255,.45)"),t.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=t,n.fillRect(0,0,e,e)}),ml=(n,e,t,i)=>{n.beginPath(),n.moveTo(e,t+i),n.bezierCurveTo(e-i*1.9,t-i*.1,e-i*.9,t-i*1.35,e,t-i*.4),n.bezierCurveTo(e+i*.9,t-i*1.35,e+i*1.9,t-i*.1,e,t+i),n.fill()},us=(n,e,t,i)=>{n.beginPath();for(let s=0;s<10;s++){let r=s%2?i*.45:i,o=-et/2+s*et/5;n[s?"lineTo":"moveTo"](e+Gt(o)*r,t+Ve(o)*r)}n.fill()},nf=(n,e,t,i,s)=>{n.save(),n.translate(e,t),n.rotate(s),n.beginPath(),n.moveTo(0,i),n.quadraticCurveTo(-i,0,0,-i),n.quadraticCurveTo(i,0,0,i),n.fill(),n.restore()},yi=(n,e,t,i)=>{n.beginPath(),n.arc(e,t,i,0,7),n.fill()},Dn=(n,e,t)=>()=>xi(1024,288,(i,s,r)=>{i.fillStyle=n,i.fillRect(0,0,s,r),t(i,s,r),e&&(i.fillStyle=e,i.fillRect(0,0,s,72))}),pl={dots:{tex:Dn("#f07f98","#fff3e2",(n,e)=>{n.fillStyle="#fff3e2";for(let t=0;t<4;t++)for(let i=0;i<16;i++)yi(n,(i+t%2/2)*e/16+1,100+t*52,12)})},stripes:{tex:Dn("#fff3e2","#2f9c8d",(n,e,t)=>{n.fillStyle="#5fc2b3";for(let i=0;i<16;i++)n.fillRect((i+.25)*e/16,0,e/32,t)})},melon:{tex:Dn("#8fd468","#ff6168",(n,e,t)=>{n.strokeStyle="#4c9f43",n.lineWidth=15,n.lineJoin="round";for(let i=0;i<12;i++){n.beginPath();for(let s=60,r=0;s<=t;s+=22,r++)n.lineTo((i+.5)*e/12+(r%2?9:-9),s);n.stroke()}n.fillStyle="#fff6e0",n.fillRect(0,70,e,14)})},rainbow:{tex:Dn("#fff",null,(n,e,t)=>["#ff6f6f","#ff9d4d","#ffd84f","#6fd08a","#5fb4f5","#a78bf0"].forEach((i,s)=>{n.fillStyle=i,n.fillRect(0,s*t/6,e,t/6+1)}))},orn:{tex:Dn("#cf6c42","#8f3b26",(n,e,t)=>{n.fillStyle="#f6dcae",n.fillRect(0,76,e,6),n.fillRect(0,226,e,6);for(let i=0;i<24;i++){let s=(i+.5)*e/24;for(let[r,o]of[[36,17],[256,17]])n.fillStyle="#f6dcae",n.beginPath(),n.moveTo(s,r-o),n.lineTo(s+o,r),n.lineTo(s,r+o),n.lineTo(s-o,r),n.fill(),n.fillStyle="#8f3b26",n.fillRect(s-2,r-9,4,18),n.fillRect(s-9,r-2,18,4)}})},marble:{rough:.18,tex:Dn("#f5f2ee","#e6bd62",(n,e,t)=>{for(let i=0;i<22;i++){n.strokeStyle=`rgba(120,122,140,${Ue(.18,.42)})`,n.lineWidth=Ue(1.5,7);let s=Ue(10,e-210),r=Ue(40,t-60);n.beginPath(),n.moveTo(s,r);for(let o=0;o<5;o++)s+=Ue(16,40),r+=Ue(4,26),n.lineTo(s,r);n.stroke()}})},stars:{tex:Dn("#8f7be0","#5f4bb8",(n,e)=>{n.fillStyle="#ffe27a";for(let t=0;t<34;t++)us(n,16+t*(e-32)/33,100+[0,95,45,150,20,120,70][t%7],8+t%3*5)})},bee:{tex:Dn("#ffd254","#3a2a22",(n,e)=>{n.strokeStyle="#f2a51f",n.lineWidth=6;let t=26,i=e/24,s=39;for(let r=0;r<7;r++)for(let o=0;o<=24;o++){let a=(o+r%2/2)*i,l=78+r*s;n.beginPath();for(let c=0;c<6;c++){let h=et/6+c*et/3;n[c?"lineTo":"moveTo"](a+Gt(h)*t*.95,l+Ve(h)*t)}n.closePath(),n.stroke(),(o*5+r*3)%11===0&&(n.fillStyle="#f2a51f",n.fill())}for(let[r,o]of[[190,130],[330,220],[500,140],[690,210],[840,130]]){n.fillStyle="rgba(255,255,255,.95)";for(let a of[-7,8])n.beginPath(),n.ellipse(r+a,o-15,8,13,a*.04,0,7),n.fill();n.save(),n.beginPath(),n.ellipse(r,o,21,14,0,0,7),n.clip(),n.fillStyle="#ffb91f",n.fillRect(r-22,o-15,44,30),n.fillStyle="#33241d";for(let a of[-21,-7,6])n.fillRect(r+a,o-15,7,30);n.restore()}})},crystal:{rough:.07,glow:.32,tex:Dn("#8fe4ff",null,(n,e,t)=>{let i=["#c9f6ff","#8fe6ff","#6fc6ff","#a9b6ff","#d3bcff","#e9fbff","#7fd8f5"],r=e/16,o=t/4,a=0;for(let l=0;l<4;l++)for(let c=-1;c<=16;c++)for(let h of[0,1]){let f=(c+l%2/2)*r,u=l*o;n.fillStyle=i[((c+16)%16*3+l*5+h*2+a++%1)%i.length],n.beginPath(),h?(n.moveTo(f,u+o),n.lineTo(f+r,u+o),n.lineTo(f+r/2,u)):(n.moveTo(f+r/2,u),n.lineTo(f+r*1.5,u),n.lineTo(f+r,u+o)),n.fill(),n.strokeStyle="rgba(255,255,255,.75)",n.lineWidth=2.5,n.stroke()}})},gold:{rough:.24,metal:.8,color:"#ffc94f"},silver:{rough:.2,metal:.85,color:"#dfe6ee"},rgold:{rough:.24,metal:.75,color:"#f5a898"},hearts:{tex:Dn("#fff0f2","#f2607f",(n,e)=>{for(let t=0;t<4;t++)for(let i=0;i<14;i++)n.fillStyle=(i+t)%3?"#f2607f":"#ffb1c2",ml(n,(i+t%2/2)*e/14+18,98+t*54,15)})},check:{tex:Dn("#fff6e6","#3b4a5a",(n,e)=>{n.fillStyle="#3b4a5a";let t=e/32;for(let i=0;i<8;i++)for(let s=0;s<32;s++)(s+i)%2&&n.fillRect(s*t,72+i*t,t,t)})},waves:{tex:Dn("#dff4ff","#2f8fd1",(n,e,t)=>{["#8fd0f5","#4fb0ea","#2f8fd1","#1f6fb5"].forEach((i,s)=>{n.fillStyle=i,n.beginPath(),n.moveTo(0,t);for(let r=0;r<=e;r+=8)n.lineTo(r,112+s*52+Ve(r/e*et*2*12+s*1.6)*13);n.lineTo(e,t),n.fill()})})},straw:{tex:Dn("#f0465a","#4fae57",(n,e)=>{n.fillStyle="#ffe08a";for(let t=0;t<5;t++)for(let i=0;i<18;i++)n.beginPath(),n.ellipse((i+t%2/2)*e/18+6,98+t*44,5,9,0,0,7),n.fill()})},cow:{tex:Dn("#ffffff","#f7a8b8",(n,e)=>{n.fillStyle="#33302f";for(let[t,i,s,r,o]of[[70,130,52,36,.4],[210,220,60,34,-.3],[330,120,40,44,.2],[460,200,62,38,.5],[610,130,46,34,-.5],[720,236,58,32,.2],[850,140,56,40,-.2],[960,230,40,30,.6]])n.beginPath(),n.ellipse(t/1024*e,i,s,r,o,0,7),n.fill(),n.beginPath(),n.ellipse(t/1024*e+s*.6,i+r*.5,s*.5,r*.55,o,0,7),n.fill()})},daisy:{tex:Dn("#7cc3e8","#fff6dc",(n,e)=>{for(let t=0;t<3;t++)for(let i=0;i<11;i++){let s=(i+t%2/2)*e/11+24,r=108+t*70;n.fillStyle="#fff";for(let o=0;o<8;o++)n.beginPath(),n.ellipse(s+Gt(o*et/4)*16,r+Ve(o*et/4)*16,12,6.5,o*et/4,0,7),n.fill();n.fillStyle="#ffc93a",yi(n,s,r,9)}})},terra:{tex:Dn("#f7efe4","#e8dccb",(n,e)=>{let t=["#e0785a","#3f7f77","#f0b84f","#8a6fb0","#2f4858","#f09aa8"];for(let i=0;i<120;i++){n.fillStyle=t[i%6];let s=Ue(20,e-20),r=Ue(84,300),o=Ue(0,6),a=Ue(6,16);n.beginPath();for(let l=0;l<4;l++)n.lineTo(s+Gt(o+l*1.6)*a*Ue(.7,1.1),r+Ve(o+l*1.6)*a*Ue(.6,1));n.fill()}})},sky:{tex:Dn("#8fd0f7","#ffffff",(n,e)=>{n.fillStyle="#fff";for(let t=0;t<3;t++)for(let i=0;i<7;i++){let s=(i+t%2/2)*e/7+40,r=116+t*68;for(let[o,a,l]of[[-24,4,13],[-6,-5,19],[16,0,15],[30,6,9]])yi(n,s+o,r+a,l);n.fillRect(s-26,r+4,58,12)}})},leo:{tex:Dn("#eebc72","#3a2a22",(n,e)=>{for(let t=0;t<5;t++)for(let i=0;i<17;i++){let s=(i+t%2/2)*e/17+14+Ue(-6,6),r=98+t*45+Ue(-6,6);n.fillStyle="#c9843e",yi(n,s,r,10),n.strokeStyle="#3a2a22",n.lineWidth=7,n.lineCap="round";let o=Ue(0,6);n.beginPath(),n.arc(s,r,13,o,o+2),n.stroke(),n.beginPath(),n.arc(s,r,13,o+2.9,o+5),n.stroke()}})},frost:{tex:Dn("#4a7fc4","#eaf4ff",(n,e)=>{n.strokeStyle="#fff",n.lineCap="round";for(let t=0;t<3;t++)for(let i=0;i<12;i++){let s=(i+t%2/2)*e/12+20,r=110+t*70,o=17+(i+t)%2*7;n.lineWidth=4;for(let a=0;a<6;a++){let l=a*et/3,c=s+Gt(l)*o,h=r+Ve(l)*o;n.beginPath(),n.moveTo(s,r),n.lineTo(c,h);for(let f of[-.6,.6])n.moveTo(s+Gt(l)*o*.6,r+Ve(l)*o*.6),n.lineTo(s+Gt(l)*o*.6+Gt(l+f)*8,r+Ve(l)*o*.6+Ve(l+f)*8);n.stroke()}}})},dusk:{tex:Dn("#ff9a62","#5b3f86",(n,e,t)=>{let i=n.createLinearGradient(0,70,0,t);i.addColorStop(0,"#6a4a9c"),i.addColorStop(.5,"#f0708a"),i.addColorStop(1,"#ffc46b"),n.fillStyle=i,n.fillRect(0,70,e,t),n.fillStyle="#ffe9a8";for(let s=0;s<5;s++)yi(n,(s+.5)*e/5,236,26);n.fillStyle="#4a2f66";for(let s=0;s<20;s++)n.beginPath(),n.moveTo((s-.3)*e/20,t),n.lineTo((s+.5)*e/20,262-s%3*12),n.lineTo((s+1.3)*e/20,t),n.fill()})}},ui=n=>()=>{let e=xi(256,256,(t,i,s)=>{t.fillStyle="#e9e9e9",t.fillRect(0,0,i,s),n(t,i,s)});return e.wrapS=e.wrapT=qs,e.repeat.set(1.1,1.1),e},Ku={wflowers:ui(n=>{for(let[e,t,i]of[[64,64,"#ffd3dc"],[192,192,"#fff"]]){n.fillStyle=i;for(let s=0;s<6;s++)yi(n,e+Gt(s*et/3)*22,t+Ve(s*et/3)*22,14);n.fillStyle="#ffcf5a",yi(n,e,t,12)}}),wstripes:ui((n,e,t)=>{n.fillStyle="#fff",n.fillRect(0,0,64,t),n.fillRect(128,0,64,t)}),wleaves:ui(n=>{n.fillStyle="#9fcfa2",nf(n,64,70,40,.6),nf(n,192,198,40,-.6),n.fillStyle="#fff",nf(n,192,66,24,-.5),nf(n,64,194,24,.5)}),wdots:ui(n=>{n.fillStyle="#fff";for(let[e,t]of[[32,32],[160,32],[96,96],[224,96],[32,160],[160,160],[96,224],[224,224]])yi(n,e,t,14)}),whearts:ui(n=>{n.fillStyle="#ffb9c8",ml(n,64,64,26),ml(n,192,192,26),n.fillStyle="#fff",ml(n,192,64,15),ml(n,64,192,15)}),wcheck:ui((n,e,t)=>{n.fillStyle="rgba(255,255,255,.6)";for(let i of[0,128])n.fillRect(i,0,64,t),n.fillRect(0,i,e,64)}),wbrick:ui((n,e)=>{n.fillStyle="#f7f3ee",n.fillRect(0,0,e,e);for(let t=0;t<4;t++)for(let i=-1;i<2;i++){n.fillStyle=["#e3b9a4","#d9a992","#e8c4b1"][(i+t+3)%3];let s=i*128+t%2*64;n.beginPath(),n.roundRect(s+4,t*64+4,120,56,6),n.fill(),s+124>e&&(n.beginPath(),n.roundRect(s+4-e,t*64+4,120,56,6),n.fill())}}),wplank:ui((n,e,t)=>{for(let i=0;i<4;i++){n.fillStyle=["#f4efe7","#e9e2d6","#f0eadf","#e5ddd0"][i],n.fillRect(i*64,0,64,t),n.fillStyle="rgba(90,60,40,.28)",n.fillRect(i*64,0,4,t),n.strokeStyle="rgba(120,85,55,.13)",n.lineWidth=3;for(let s=0;s<3;s++)n.beginPath(),n.moveTo(i*64+16+s*16,0),n.lineTo(i*64+16+s*16,t),n.stroke()}}),wcloud:ui(n=>{n.fillStyle="#fff";for(let[e,t,i]of[[70,72,1],[190,196,1.15]]){for(let[s,r,o]of[[-30,6,15],[-8,-5,22],[18,0,18],[36,8,11]])yi(n,e+s*i,t+r*i,o*i);n.fillRect(e-30*i,t+6*i,66*i,15*i)}}),wwave:ui((n,e)=>{n.lineWidth=13,n.strokeStyle="#fff";for(let t=0;t<4;t++){n.beginPath();for(let i=-8;i<=e+8;i+=4)n.lineTo(i,32+t*64+Ve(i/e*et*4)*14);n.stroke()}}),wpaw:ui(n=>{for(let[e,t,i]of[[64,70,"#fff"],[192,198,"#f7c9a8"]]){n.fillStyle=i,n.beginPath(),n.ellipse(e,t+10,21,17,0,0,7),n.fill();for(let[s,r]of[[-26,-8],[-10,-23],[10,-23],[26,-8]])yi(n,e+s,t+r,9)}}),wrain:ui((n,e)=>["#ffb3b3","#ffd9a3","#fff1a6","#b9e8bd","#b3d9fb","#d6c4f7"].forEach((t,i)=>{n.fillStyle=t,n.fillRect(i*e/6,0,e/6+1,e)})),wlemon:ui(n=>{for(let[e,t,i]of[[68,68,.5],[190,194,-.6]])n.save(),n.translate(e,t),n.rotate(i),n.fillStyle="#ffd83f",n.beginPath(),n.ellipse(0,0,36,25,0,0,7),n.fill(),n.beginPath(),n.ellipse(36,0,9,7,0,0,7),n.fill(),n.fillStyle="#6fbf73",n.beginPath(),n.ellipse(-40,-14,18,8,.6,0,7),n.fill(),n.restore();n.fillStyle="#fff",yi(n,192,64,9),yi(n,64,192,9)}),whex:ui((n,e)=>{n.strokeStyle="#fff",n.lineWidth=9;let t=e/4;for(let i=-1;i<4;i++)for(let s=-1;s<3;s++){let r=s*128+(i&1)*64+64,o=i*85.333+42.667;n.beginPath();for(let a=0;a<=6;a++)n.lineTo(r+Ve(a*et/3)*64,o+Gt(a*et/3)*56.9);n.stroke()}}),wmoon:ui(n=>{n.fillStyle="#fff3b8";for(let[e,t]of[[64,64],[192,192]])n.beginPath(),n.arc(e,t,30,.9,5.4),n.quadraticCurveTo(e-14,t,e+Gt(.9)*30,t+Ve(.9)*30),n.fill();n.fillStyle="#fff",us(n,192,64,14),us(n,64,192,14),us(n,128,128,8),us(n,250,120,6)}),wstars:ui(n=>{n.fillStyle="#ffe58f",us(n,64,64,30),us(n,192,192,30),n.fillStyle="#fff",us(n,192,64,15),us(n,64,192,15)})},ju=(n="z")=>xi(128,128,e=>{e.fillStyle="#fff",e.font="900 104px system-ui,sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText(n,64,58)});function di(n,e,t,i,s=.8,r=8,o=14){let a=new Fn(1,1,r,o),l=a.attributes.position;for(let c=0;c<l.count;c++){let h=l.getX(c)*2,f=l.getY(c)+.5,u=e*.5*Math.pow(Ve(et*Math.pow(f,s)),.8)+.004,d=t*f,_=t?n*Ve(d)/t:n*f,y=t?n*(1-Gt(d))/t:0;l.setXYZ(c,h*u,_,y+i*h*h*u-.03*(1-Math.abs(h)))}return a.computeVertexNormals(),a}function Ov(){let n=new Mi;return n.moveTo(0,-.5),n.bezierCurveTo(-.9,.05,-.5,.65,0,.25),n.bezierCurveTo(.5,.65,.9,.05,0,-.5),n}function Bv(){let n=new Mi;for(let e=0;e<10;e++){let t=e%2?.24:.52,i=et/2+e*et/5;n[e?"lineTo":"moveTo"](Gt(i)*t,Ve(i)*t)}return n}function o2(n,{onEdge:e,calm:t=!1}={}){let i=new Gh({canvas:n,antialias:!0,alpha:!0,powerPreference:"low-power"});i.setPixelRatio(Ei(devicePixelRatio||1,2)),i.shadowMap.enabled=!0,i.shadowMap.type=Or,i.toneMapping=Ja;let s=t?0:1,r=new Rs,o=new Un(30,1,.1,120),a=new Go(i);r.environment=a.fromScene(new Qh,.04).texture,a.dispose();let l=(C,z={})=>new _i({color:C,roughness:.6,...z}),c=(C,z,$,H=0,J=0,te=0,re=!0)=>{let Ne=new rn(C,z);return Ne.position.set(H,J,te),Ne.castShadow=re,Ne.receiveShadow=re,$?.add(Ne),Ne},h=new An(1,24,18),f=new An(1,10,8),u=Fv(),d=(C,z,$,H,J=!0)=>{let te=new Ra(new Po({map:C,color:z,transparent:!0,depthWrite:!1,blending:J?zr:yr}));return te.scale.setScalar($),H?.add(te),te},_=new _r("#fff","#ccc",1);r.add(_);let y=new Js("#fff",2);y.position.set(-4,8,7),y.target.position.set(0,1.5,0),r.add(y,y.target),y.castShadow=!0,y.shadow.mapSize.set(1024,1024),y.shadow.radius=5,y.shadow.bias=-6e-4,y.shadow.normalBias=.03,Object.assign(y.shadow.camera,{left:-4,right:4,top:5,bottom:-3,near:1,far:22});let p=new Zs("#ffc27a",0,9,1.6);p.position.set(2.2,3.2,2.6),r.add(p);let m=new Se;r.add(m);let x=l("#fff",{roughness:.95}),A=l("#fff",{map:Uv(),roughness:.55}),S=l("#ffffff",{roughness:.45}),w=new Se,v=new Se;m.add(w,v);let g=null,M=()=>{let C=xi(128,128,(z,$)=>{z.fillStyle="#fff",z.fillRect(0,0,$,$),z.strokeStyle="#ee4058",z.lineWidth=23;for(let H=-2;H<4;H++)z.beginPath(),z.moveTo(H*64-20,$+20),z.lineTo(H*64+$+20,-20),z.stroke()});return C.wrapS=C.wrapT=qs,C.repeat.set(1.5,1.5),C},O,P=2.55,X=5.3;function q(C){w.traverse(re=>re.geometry?.dispose()),w.clear();let z=ll[C]||ll.arch,$=z.pts(),H=new Mi([[-30,-25],[30,-25],[30,30],[-30,30]].map(re=>new me(...re)));H.holes.push(new rs($)),c(new dr(H),x,w,0,0,-2).castShadow=!1;let J=new Mi(cl($,.19));J.holes.push(new rs(cl($,-.02)));let te=new ur(J,{depth:.32,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:2});if(c(te,S,w,0,0,-2.12),z.sill&&c(new wn(z.sill*2+.8,.16,.7),S,w,0,.24,-1.8),z.bars){let re=Math.max(...$.map(Ne=>Ne.y));c(new wn(.1,re-.3,.1),S,w,0,(re+.3)/2,-2),z.bars==="cross"&&c(new wn(4.6,.1,.1),S,w,0,3.05,-2)}P=Math.max(...$.map(re=>Math.abs(re.x)))+.25,X=Math.max(...$.map(re=>re.y))+.25,g?.($)}function k(C){let z=Wh[C]||Wh[""];S.map=z.candy?O||=M():null,S.roughness=z.rough??.45,S.metalness=z.metal||0,S.needsUpdate=!0,T.set(z.color)}let T=Rn("#ffffff"),R=[],U={};function I(C,z=v){z.clear();let $=Fm[C];if(!$)return;let H=l($[0],{roughness:.9,side:mn});$[1]&&(H.color.set("#fff"),H.map=U[C]||=(()=>{let te=xi(128,128,re=>{re.fillStyle=$[0],re.fillRect(0,0,128,128),re.fillStyle=$[1]==="dots"?"#fff":"#ffe27a";for(let[Ne,vt]of[[32,32],[96,96]])$[1]==="dots"?yi(re,Ne,vt,13):us(re,Ne,vt,17)});return te.wrapS=te.wrapT=qs,te.repeat.set(2.5,9),te})());for(let[te,re]of[[0,-1],[1,1]])c(R[te]||=Om(re),H,z,0,0,-1.42),c(h,l("#ffc94f",{roughness:.3,metalness:.5}),z,re*2.66,1.92,-1.3).scale.set(.36,.06,.13);let J=c(new Qn(.055,.055,6.4,12),l("#8c5a36",{roughness:.5}),z,0,5.52,-1.42);J.rotation.z=et/2;for(let te of[-1,1])c(h,J.material,z,te*3.2,5.52,-1.42).scale.setScalar(.12)}A.map.wrapS=A.map.wrapT=qs,A.map.repeat.set(5,1);let L=new Se;r.add(L),c(new wn(50,.3,5),A,L,0,-.15,.3);let D=l("#fff",{roughness:.8});c(new wn(49.6,24,4.6),D,L,0,-12.3,.2);let N=new Se;m.add(N);let G={a:{value:Rn("#fff")},b:{value:Rn("#fff")}};c(new Fn(40,22),new ki({uniforms:G,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform vec3 a,b;varying vec2 v;void main(){gl_FragColor=vec4(mix(b,a,smoothstep(.36,.66,v.y)),1.);
#include <colorspace_fragment>
}`}),N,0,3,-14,!1);let K=l("#fff",{roughness:1}),ie=l("#fff",{roughness:1});c(h,ie,N,-3.4,-3.6,-11.5,!1).scale.set(6,4.6,1.5),c(h,K,N,3.2,-4.2,-10,!1).scale.set(6,4.7,1.5);let B=new Se;r.add(B);{c(new wn(12,.2,2.5),A,B,0,-.1,0);let C=l("#e9d5ad",{roughness:.9});for(let z of[-1,1])for(let $ of[-.9,.9]){let H=c(new Qn(.035,.035,12,8),C,B,z,5.8,$);H.name="rope",H.userData.x=z}}B.visible=!1;let j=l("#fff",{roughness:1});for(let[C,z,$,H]of[[1.2,.1,-9,.55],[2.1,.35,-9.2,.75],[-2.3,.55,-10.5,.6]])for(let J=0;J<3;J++)c(new Tn((.62-J*.14)*H,.8*H,12),j,N,C,z+J*.42*H,$,!1);let oe=new Se;N.add(oe),c(h,new pn({color:"#ffd45e",toneMapped:!1}),oe,0,0,0,!1).scale.setScalar(.62);let fe=d(u,"#ffcf70",4.2,oe);fe.material.opacity=.65;let ae=new Se;N.add(ae);let Pe=new pn({color:"#fff0c2",toneMapped:!1});c(h,Pe,ae,0,0,0,!1).scale.setScalar(.52);for(let[C,z,$]of[[-.16,.12,.12],[.14,-.1,.16],[.16,.24,.08]])c(h,new pn({color:"#e6d39c",toneMapped:!1}),ae,C,z,.45,!1).scale.set($,$,.04);d(u,"#aebfff",3.4,ae).material.opacity=.5;let Ge=l("#fff",{roughness:1,transparent:!0}),Te=[];for(let[C,z,$,H]of[[-1.4,4.6,-8,.8],[2.2,3.7,-9,1],[-3.6,3.2,-10,1.1]]){let J=new Se;for(let[te,re,Ne]of[[-.7,0,.42],[-.2,.2,.58],[.42,.1,.48],[.85,-.04,.32]])c(h,Ge,J,te,re,0,!1).scale.set(Ne,Ne*.85,Ne*.7);J.position.set(C,z,$),J.scale.setScalar(H),J.userData.x=C,Te.push(J),N.add(J)}let qe=(C,z,$,H)=>{let J=new Float32Array(C*3);for(let Ne=0;Ne<C;Ne++)J.set(z(),Ne*3);let te=new sn;te.setAttribute("position",new Wn(J,3));let re=new Nr(te,new hr({map:u,color:"#fff",size:$,transparent:!0,opacity:H,depthWrite:!1}));return re.frustumCulled=!1,N.add(re),re},Ee=[qe(45,()=>[Ue(-5,5),Ue(1.6,8),-13],.26,1),qe(45,()=>[Ue(-5,5),Ue(1.6,8),-13],.2,1)],ee=new rn(new Fn(3.4,1.0625),new pn({transparent:!0,depthWrite:!1,side:mn,toneMapped:!1}));ee.visible=!1,N.add(ee);let ue={wait:7,t:-1,dir:1,y:3};function ge(C,z){if(!fn.festive||!s||Ml){ee.visible=!1,ue.t=-1,ue.wait=Fi(ue.wait,5);return}if(ue.t<0){if((ue.wait-=C)>0)return;ee.material.map||(ee.material.map=Gm(),ee.material.needsUpdate=!0),ue.t=0,ue.dir*=-1,ue.y=Ue(2.7,3.3),ee.visible=!0}ue.t+=C;let $=ue.t/13,H=ue.dir,J=5.6;if($>=1){ee.visible=!1,ue.t=-1,ue.wait=Ue(30,60);return}ee.position.set(H*J*($*2-1),ue.y+Ve($*et)*.75+Ve(ue.t*2.2)*.05,-10.6),ee.scale.x=H,ee.rotation.z=H*(Gt($*et)*.16+Ve(ue.t*2.2)*.02);let te=Math.floor(ue.t*13)%Yr,re=ee.material;re.map.offset.set(te%2/2,1-(Math.floor(te/2)+1)/(Yr/2)),re.color.set(z?"#b9c4ee":"#ffffff")}let We=qe(190,()=>[Ue(-4.6,4.6),Ue(0,6),Ue(-7,-3)],.15,.95),Ae=new Se;m.add(Ae);let dt=["#ff4d4d","#ffc928","#3fd07f","#4aa3ff"].map(C=>new _i({color:C,emissive:C,emissiveIntensity:1,roughness:.3})),$e=new Fn(1,1),Rt=["#ff3b3b","#ffb81c","#2fe07a","#3d9bff"].map(C=>new pn({map:u,color:C,transparent:!0,depthWrite:!1,toneMapped:!1,blending:zr})),Nt=Rt.map(()=>new pn({map:u,color:"#fff3d8",transparent:!0,depthWrite:!1,toneMapped:!1,blending:zr})),zt=[[],[],[],[]],Z=l("#2b5a40");g=C=>{Ae.traverse(H=>{H.geometry&&H.geometry!==f&&H.geometry!==$e&&H.geometry.dispose(),H.dispose?.()}),Ae.clear(),zt.forEach(H=>{H.length=0});let z=Um(C,21).map(H=>new V(H.x,H.y,-1.68));z.forEach(({x:H,y:J},te)=>{c(f,dt[te%4],Ae,H,J-.1,-1.62,!1).scale.set(.085,.118,.085),zt[te%4].push([H,J-.1])}),c(new li(new ei(z),110,.014,6),Z,Ae,0,0,0,!1);let $=new Kt;zt.forEach((H,J)=>[[Rt[J],1.15,-1.5],[Nt[J],.2,-1.46]].forEach(([te,re,Ne])=>{let vt=new jn($e,te,H.length);H.forEach(([kt,ot],on)=>{$.position.set(kt,ot,Ne),$.scale.setScalar(re),$.updateMatrix(),vt.setMatrixAt(on,$.matrix)}),vt.renderOrder=1,Ae.add(vt)}))},q("arch");let vn=Xm({canvasTex:xi,leafTex:Ui,dot:yi}),It={},jt=[[0,0],[.58,0],[.66,.04],[.7,.12],[.92,1.12],[1.02,1.14],[1.07,1.2],[1.08,1.42],[1.04,1.5],[.96,1.5],[.92,1.44],[.9,1.3]].map(C=>new me(...C)),Ce=new Li(new fr(jt).getPoints(70),56);{let C=Ce.attributes.position,z=Ce.attributes.uv;for(let $=0;$<C.count;$++)z.setY($,Gn(C.getY($)/1.5))}let Zt=(C,z)=>{let $=new Li(new fr(C.map(te=>new me(...te))).getPoints(70),72);z&&at($,z);let H=$.attributes.position,J=$.attributes.uv;for(let te=0;te<H.count;te++)J.setY(te,Gn(H.getY(te)/1.5));$.computeVertexNormals();{let te=$.attributes.normal,re=71;for(let Ne=0;Ne<re;Ne++){let vt=72*re+Ne,kt=te.getX(Ne)+te.getX(vt),ot=te.getY(Ne)+te.getY(vt),on=te.getZ(Ne)+te.getZ(vt),Jt=Math.hypot(kt,ot,on)||1;te.setXYZ(Ne,kt/Jt,ot/Jt,on/Jt),te.setXYZ(vt,kt/Jt,ot/Jt,on/Jt)}}return $},at=(C,z)=>{let $=C.attributes.position;for(let H=0;H<$.count;H++){let J=$.getX(H),te=$.getZ(H),re=z(Math.atan2(J,te));$.setX(H,J*re),$.setZ(H,te*re)}return C},pt=C=>1/Math.pow(Math.pow(Math.abs(Gt(C)),7)+Math.pow(Math.abs(Ve(C)),7),1/7),F=C=>{let z=((C+et/6)%(et/3)+et/3)%(et/3)-et/6;return .93/Gt(z)},b=(C,z=.06)=>[[C+z*.6,1.2],[C+z,1.42],[C+z*.5,1.5],[C-.06,1.5],[C-.1,1.44],[C-.12,1.3]],ne={classic:()=>({g:Ce,face:[.64,.835,.2,.82]}),round:()=>({g:Zt([[0,0],[.45,0],[.62,.03],[.98,.32],[1.13,.72],[1.04,1.1],[.95,1.25],[1,1.4],[1,1.5],[.92,1.5],[.88,1.42],[.86,1.3]]),face:[.7,1.13,0,1.12],soil:.9}),square:()=>({g:Zt([[0,0],[.7,0],[.78,.03],[.8,.12],[.9,1.08],[.92,1.16],[.98,1.2],[1,1.42],[.97,1.5],[.88,1.5],[.85,1.42],[.84,1.3]],pt),face:[.62,.86,.1,30],soil:.86,map:pt}),cup:()=>({g:Zt([[0,0],[.72,0],[.84,.04],[.9,.16],[.94,.6],[.96,1.1],[.97,1.4],[.96,1.5],[.9,1.5],[.88,1.42],[.87,1.3]]),face:[.72,.945,.03,.94],soil:.89,add:(C,z)=>{let $=c(new ai(.33,.09,14,36),C,z,1.12,.78,0);$.scale.y=1.12}}),tall:()=>({g:Zt([[0,0],[.56,0],[.64,.03],[.67,.12],[.75,1.1],[.76,1.18],[.81,1.22],[.83,1.42],[.81,1.5],[.74,1.5],[.71,1.42],[.7,1.3]]),face:[.68,.7,.08,.7],soil:.72}),hex:()=>({g:Zt([[0,0],[.62,0],[.72,.03],[.76,.12],[.98,1.06],[1.02,1.14],[1.08,1.2],[1.1,1.42],[1.06,1.5],[.97,1.5],[.94,1.42],[.92,1.3]],F),face:[.62,.84,.22,6],soil:.93,map:F}),qvevri:()=>({g:Zt([[0,0],[.28,0],[.42,.05],[.8,.42],[1.07,.85],[1.08,1.05],[.95,1.24],[.94,1.32],[1.04,1.4],[1.03,1.5],[.92,1.5],[.88,1.42],[.86,1.3]]),face:[.83,1.075,.12,1.06],soil:.9}),legs:()=>({g:Zt([[0,.4],[.4,.4],[.68,.44],[.93,.66],[1,.95],[1,1.2],[1.01,1.42],[.98,1.5],[.91,1.5],[.88,1.42],[.87,1.3]]),face:[.93,1.01,.03,1],soil:.9,add:(C,z)=>{let $=l("#c08a55",{roughness:.6});for(let H=0;H<4;H++){let J=et/4+H*et/2;c(new Qn(.085,.05,.62,14),$,z,Ve(J)*.68,.29,Gt(J)*.68).rotation.set(Gt(J)*-.16,0,Ve(J)*.16)}}})},ve={},pe=C=>ve[C]||=ne[ne[C]?C:"classic"](),Ie={},Fe=C=>{let z=pe(C);return z.map?Ie[C]||=at(h.clone(),z.map):h},de={},he=(C,z)=>de[z]||=C[z].tex?C[z].tex():C[z]();function Le(C,z){let $=pl[z];return C.map=$?.tex?he(pl,z):null,C.roughness=$?.rough??.38,C.metalness=$?.metal??0,C.emissiveMap=$?.glow?C.map:null,C.emissive.set($?.glow?"#ffffff":"#000000"),C.emissiveIntensity=$?.glow||0,C.needsUpdate=!0,$?$.color||"#ffffff":z}let Xe=.82,W=C=>Xe-tf(Fi(.01,Xe*Xe-C*C)),ce=l("#2a1c1a",{roughness:.22}),ye=new pn({color:"#fff"}),Re=new pn({color:"#ff8f8f",transparent:!0,opacity:.55,depthWrite:!1}),Oe=l("#ff7d7d",{roughness:.5}),He=(C,z,$,H=0)=>(C.position.set(z,$,-W(z)+H),C.rotation.y=Dv(z/Xe),C),lt=(C,z=.03)=>c(new li(new ei(C.map(([$,H])=>new V($,H,-W($)+.02))),20,z,8),ce,null,0,0,0,!1),_e=(C,z,$,H)=>lt([[C-$,z],[C-$*.55,z+H*.75],[C,z+H],[C+$*.55,z+H*.75],[C+$,z]]),St=(C,z,$)=>xi(64,64,(H,J,te)=>{let re=H.createLinearGradient(0,te,0,0);re.addColorStop(0,C),re.addColorStop(.5,z),re.addColorStop(1,$),H.fillStyle=re,H.fillRect(0,0,J,te)}),Ke=(C,z,$)=>xi(128,512,(H,J,te)=>{H.fillStyle=C,H.fillRect(0,0,J,te);for(let re=0;re<te;re+=26){H.strokeStyle=z,H.lineWidth=Ue(5,13),H.beginPath(),H.moveTo(0,re+Ue(-6,6));for(let Ne=0;Ne<=J;Ne+=16)H.lineTo(Ne,re+Ue(-9,9));H.stroke()}H.fillStyle=$,H.fillRect(0,0,17,te),H.fillRect(J-17,0,17,te)}),ze=(C,z)=>xi(128,256,($,H,J)=>{let te=$.createLinearGradient(0,J,0,0);te.addColorStop(0,z),te.addColorStop(1,C),$.fillStyle=te,$.fillRect(0,0,H,J),$.fillStyle="rgba(255,255,255,.55)";for(let re=0;re<40;re++)$.beginPath(),$.ellipse(Ue(8,H-8),Ue(0,J),2.5,6,0,0,7),$.fill()}),wt={leafy:()=>[Ui("#1f7f48","#3fb767","#8fdc95"),Ui("#2f9a55","#6fd07a","#c4f2b4"),St("#ff7fa6","#ffc2d3","#fff0f4")],snake:()=>[Ke("#2f8f57","#1c5f3c","#e8dc7a"),Ke("#3da867","#237247","#f2e78c"),ii("leafy")[2]],aloe:()=>[ze("#4fb58d","#a5e0bd"),ze("#6cc9a0","#c1edd0"),ii("leafy")[2]],orchid:()=>[Ui("#1f7a48","#3da863","#6fc98a"),Ui("#2a8d53","#55bb74","#8fdc9f"),St("#c02f93","#ee8fd2","#fff2fb")],rose:()=>[Ui("#1c6b40","#2f9455","#74c58b"),Ui("#247a49","#3fa964","#8bd49d"),St("#a80f2f","#e02a4b","#ff6f84")],tulip:()=>[Ui("#2c8f5c","#5dbb7c","#9adbb0"),Ui("#3a9d68","#74c98e","#b0e6c0"),St("#ffc93f","#ff6a3d","#f0353f")]},Mn={},ii=C=>Mn[C]||=ul[C]?ul[C][0](vn):wt[wt[C]?C:"leafy"](),Jo=(C,z,$)=>xi(256,256,(H,J,te)=>{let re=H.createLinearGradient(0,te,0,0);re.addColorStop(0,C),re.addColorStop(.5,z),re.addColorStop(1,$),H.fillStyle=re,H.fillRect(0,0,J,te),H.strokeStyle="rgba(255,255,255,.6)",H.lineWidth=5,H.beginPath(),H.moveTo(J/2,te),H.lineTo(J/2,14),H.stroke(),H.lineWidth=2.5;for(let Ne=0;Ne<6;Ne++)for(let vt of[-1,1]){let kt=te*(.9-Ne*.14);H.beginPath(),H.moveTo(J/2,kt),H.quadraticCurveTo(J/2+vt*50,kt-18,J/2+vt*112,kt-62),H.stroke()}H.fillStyle="#fff";for(let Ne=0;Ne<46;Ne++)Ne%5?yi(H,Ue(0,J),Ue(0,te),Ue(1,3)):us(H,Ue(20,J-20),Ue(10,te-10),Ue(6,11))}),$o={sakura:{a:()=>Ui("#dc4f86","#ff9dc0","#ffd9e6"),b:()=>Ui("#f27fa9","#ffc4d8","#ffffff"),petal:"#ffc0da",cact:"#f58bb2",stem:"#a8607a",glow:.16},golden:{a:()=>Ui("#d18c0c","#ffd75a","#fff6c8"),b:()=>Ui("#e8a823","#ffe88f","#ffffff"),petal:"#ffdb70",cact:"#f5b930",stem:"#c98f1d",metal:.35,rough:.26,glow:.3},galaxy:{a:()=>Jo("#3a1b9c","#5b45f0","#2fc8f5"),b:()=>Jo("#7a1fb0","#d048e8","#ff8fd0"),petal:"#c9a6ff",cact:"#7657f0",stem:"#6a4fe0",rough:.3,glow:.55,hue:1}},sf={},gl=new Fn(3.6,3),_l=new Va(.86,1.02,48),Us=new pn({color:"#fff3c4",transparent:!0,opacity:.9,depthWrite:!1}),Ko=()=>fn.sel,jo=new Bt,Qo=new Bt,$r=new Bt,ea=new Qn(.92,1,1.05,9);ea.translate(0,.5,0);let Kr=new Se,Zi=new Kt;Kr.add(Zi);function Tr(){let C=new Se,z=new Se;C.add(z);let $=new Wi({color:"#ee7b48",roughness:.38,clearcoat:.5,clearcoatRoughness:.3}),H=new Se;z.add(H);let J=l("#4a2c1d",{roughness:1}),te=c(h,J,z,0,1.3,0);te.scale.set(.93,.14,.93);for(let xe=0;xe<16;xe++){let nt=Ue(0,7),Je=Ue(.35,.82),ut=Ue(.03,.07);c(f,J,z,Gt(nt)*Je,1.41-Je*Je*.06,Ve(nt)*Je,!1).scale.set(ut,ut*.7,ut)}let re,Ne={},vt=[],kt=[],ot="";function on(xe){ot=xe;let nt=pe(xe),[Je,ut,ht,ct]=nt.face;H.clear(),c(nt.g,$,H),nt.add?.($,H),te.geometry=Fe(xe);let gt=nt.soil||.93;te.scale.set(gt,.14,gt),re&&z.remove(re),re=new Se,re.position.set(0,Je,ut),re.rotation.x=ht,z.add(re),vt=[],kt=[],Xe=ct;let it=(tt,Qe,Et,Tt,Ot)=>{let At=new Se;He(At,Qe,Et),Ot&&c(h,l("#fff",{roughness:.25}),At,0,0,0,!1).scale.set(Tt*1.55,Tt*1.55,.05);let Xt=new Se;At.add(Xt),c(h,ce,Xt,0,0,Ot?.04:0,!1).scale.set(Tt,Tt*1.12,.06),c(h,ye,Xt,Tt*.32,Tt*.42,.055+(Ot?.04:0),!1).scale.set(Tt*.3,Tt*.3,.02),c(h,ye,Xt,-Tt*.3,-Tt*.35,.055+(Ot?.04:0),!1).scale.set(Tt*.14,Tt*.14,.015),vt.push(Xt),kt.push(At),tt.add(At)},Wt=tt=>{let Qe=new Se;return tt(Qe),Qe.visible=!1,re.add(Qe),Qe};Ne={ok:Wt(tt=>{it(tt,-.29,.06,.088),it(tt,.29,.06,.088),tt.add(_e(0,-.09,.12,-.09))}),happy:Wt(tt=>{tt.add(_e(-.29,.02,.1,.11),_e(.29,.02,.1,.11)),tt.add(_e(0,-.08,.17,-.13))}),thirsty:Wt(tt=>{it(tt,-.29,.03,.08),it(tt,.29,.03,.08),tt.add(_e(0,-.22,.13,.09),lt([[-.4,.16],[-.3,.22],[-.2,.25]],.024),lt([[.4,.16],[.3,.22],[.2,.25]],.024))}),wet:Wt(tt=>{it(tt,-.29,.06,.07,1),it(tt,.29,.06,.07,1),tt.add(lt([[-.17,-.17],[-.1,-.12],[-.03,-.18],[.04,-.12],[.11,-.18],[.17,-.13]]))}),sleep:Wt(tt=>{tt.add(_e(-.29,.06,.1,-.07),_e(.29,.06,.1,-.07)),c(h,ce,tt,0,-.13,.02,!1).scale.set(.045,.055,.03)})}}let Jt=c(h,l("#8fdcff",{roughness:.1,transparent:!0,opacity:.9}),z,.72,.98,.72,!1);Jt.scale.set(.05,.075,.05);let we=l("#3c8f4e"),yt=Rn("#a78b45"),an=Rn("#3c8f4e"),$i=()=>{let xe=l("#fff",{map:ii("leafy")[0],side:mn,roughness:.48});return xe.userData.base=Rn("#ffffff"),xe},Sn=$i(),En=$i(),Ki=$i(),ff=[],ir=l("#49b06a",{roughness:.65});ir.userData.base=Rn("#49b06a");let pd=[],md=[],Tl=[],m0=xe=>{let nt=new Map,Je=xe.userData.batch=[];for(let[ut,ht,ct,gt]of Tl){let it=ht.uuid+ct.uuid;nt.has(it)||nt.set(it,{geo:ht,m:ct,n:0,parts:[]});let Wt=nt.get(it);Wt.parts.push([ut,gt]),Wt.n+=gt.length}for(let{geo:ut,m:ht,n:ct,parts:gt}of nt.values()){let it=new jn(ut,ht,ct);it.castShadow=it.receiveShadow=!0,it.frustumCulled=!1,xe.add(it),Je.push([it,gt])}Tl=[]},g0=xe=>{xe.updateWorldMatrix(!0,!0),jo.copy(xe.matrixWorld).invert();for(let[nt,Je]of xe.userData.batch){let ut=0,ht=nt.instanceMatrix.array;for(let[ct,gt]of Je){Qo.multiplyMatrices(jo,ct.matrixWorld);for(let it of gt)$r.multiplyMatrices(Qo,it).toArray(ht,16*ut++)}nt.instanceMatrix.needsUpdate=!0}};function no(xe,{n:nt=6,len:Je=1.2,r:ut=.045,yaw:ht=0,tilt:ct=.1,bend:gt=.06,droop:it=.2,phase:Wt=0,mat:tt=null}){let Qe=new Se;Qe.rotation.y=ht,xe.add(Qe);let Et=Qe,Tt=[],Ot=Je/nt;for(let be=0;be<nt;be++){let Ft=new Se;be&&(Ft.position.y=Ot),Et.add(Ft);let $n=ut*(1-be/nt*.45);Tl.push([Ft,ea,tt||we,[new Bt().makeScale($n,Ot,$n)]]),Tt.push(Ft),Et=Ft}let At=new Se;At.position.y=Ot,Et.add(At);let Xt={J:Tt,tip:At,tilt:ct,bend:gt,droop:it,phase:Wt};return pd.push(Xt),Xt}let zs={},_s={};zs.leafy=xe=>{let nt=di(1.25,1.12,.55,.16),Je=di(1.1,.98,.6,.16);[[0,.02,1.55,1],[2.2,.1,1.4,0],[4.1,.1,1.42,1],[1.15,.32,1.12,0],[5.15,.32,1.1,0],[3.2,.3,1.2,1],[.25,.55,.78,1],[2.9,.55,.8,0],[1.75,.6,.72,1],[4.6,.58,.74,0]].forEach(([ht,ct,gt,it],Wt)=>{let tt=no(xe,{len:gt,yaw:ht,tilt:ct,bend:.035,droop:Gt(ht)>.8?.07:.2,phase:Wt*1.7});tt.J[0].position.set(0,0,.12);let Qe=c(gt>1.2?nt:Je,it?Sn:En,tt.tip);Qe.rotation.x=.25,Qe.scale.setScalar(gt<.85?.82:1),tt.leaf=Qe,tt.leafDroop=.75;let Et=Math.atan2(Ve(ht),Gt(ht));Qe.rotation.y=-(Et>et/2?Et-et:Et<-et/2?Et+et:Et)*.8})},zs.flower=xe=>{let nt=di(.56,.3,-.5,.12,.62),Je=di(.8,.4,.7,.18),ut=l("#f7b52c",{roughness:.8}),ht=l("#d98a17",{roughness:.9}),ct=(gt,it,Wt,tt,Qe,Et)=>{let Tt=no(xe,{n:8,len:it,r:.05,yaw:gt,tilt:tt,bend:.015,droop:.13,phase:Qe}),Ot=new Se;Ot.scale.setScalar(Wt),Tt.tip.add(Ot),Tt.head=Ot,Tt.headYaw=-gt;for(let At=0;At<2;At++)for(let Xt=0;Xt<12;Xt++){let be=new Se;be.rotation.z=(Xt+At*.5)/12*et*2;let Ft=c(nt,Ki,be,0,.17,At*-.05);Ft.rotation.x=.12+At*-.12,Ot.add(be)}c(h,ut,Ot,0,0,.05).scale.set(.25,.25,.13);for(let At=0;At<26;At++){let Xt=.21*tf(At/26),be=At*2.4;c(f,ht,Ot,Gt(be)*Xt,Ve(be)*Xt,.05+.13*tf(Fi(0,1-Xt*Xt/.0625)),!1).scale.setScalar(.02)}Et.forEach(([At,Xt])=>{let be=new Se;be.rotation.y=Xt,Tt.J[At].add(be);let Ft=c(Je,En,be);Ft.rotation.x=.85,(Tt.side||=[]).push(Ft)})};ct(0,2.05,1.15,.02,0,[[1,1.6],[2,-1.6],[4,1.2]]),ct(2,1.35,.72,.3,2,[[1,0]]),ct(-2,1.1,.62,.36,4,[[1,0]])},zs.cactus=xe=>{let ht=c(((Qe,Et,Tt)=>{let Ot=new Ps(Qe,Et,14,72,1),At=Ot.attributes.position;for(let Xt=0;Xt<At.count;Xt++){let be=At.getX(Xt),Ft=At.getZ(Xt),$n=Math.atan2(Ft,be),Dl=1+.075*Gt($n*Tt);At.setX(Xt,be*Dl),At.setZ(Xt,Ft*Dl)}return Ot.computeVertexNormals(),Ot})(.56,1.166,10),ir,xe,0,.995,0);ht.name="b";let ct=l("#fff6da",{roughness:.5}),gt=new jn(new Tn(.016,.19,5),ct,210),it=new Kt,Wt=0;for(let Qe=0;Qe<10;Qe++)for(let Et=0;Et<7;Et++)for(let Tt of[-.35,0,.35]){let Ot=Qe/10*et*2,At=.2+Et*.25,Xt=1.95-.56*.7+.02,be=(At>Xt?tf(Fi(.02,.56*.56-(At-Xt)**2)):.56)*1.07;it.position.set(Gt(Ot)*be,At,Ve(Ot)*be),it.lookAt(Gt(Ot+Tt)*9,At+(At>Xt?6:.8),Ve(Ot+Tt)*9),it.rotateX(et/2),it.updateMatrix(),gt.setMatrixAt(Wt++,it.matrix)}xe.add(gt);for(let[Qe,Et,Tt]of[[-1,.72,.62],[1,1.02,.5]]){let Ot=new ei([[Qe*.35,Et,0],[Qe*.8,Et,.02],[Qe*.98,Et+.2,.03],[Qe*.99,Et+Tt,.03]].map(At=>new V(...At)));c(new li(Ot,24,.19,16),ir,xe),c(h,ir,xe,Qe*.99,Et+Tt,.03).scale.setScalar(.19)}let tt=di(.34,.2,.7,.1,.7);for(let Qe=0;Qe<2;Qe++)for(let Et=0;Et<9;Et++){let Tt=new Se;Tt.position.set(.1,1.95+.16,.1),Tt.rotation.set(.12,(Et+Qe/2)/9*et*2,0);let Ot=c(tt,Ki,Tt);Ot.rotation.x=Qe?.35:.85,xe.add(Tt)}c(h,l("#ffd34d"),xe,.1,1.95+.2,.1).scale.setScalar(.075)};let Al=(xe,nt,Je,ut,ht,ct,gt,it)=>{let Wt=new Se;Wt.rotation.y=ut,Wt.position.set(Ve(ut)*ct,0,Gt(ut)*ct),xe.add(Wt);let tt=c(nt,Je,Wt);tt.scale.set(gt,gt,gt),ff.push({l:tt,tilt:ht,dr:it,ph:ut*3})};zs.snake=xe=>{let nt=di(2.15,.46,.1,.42,.42);[[0,.02,.06,1],[1.9,.1,.22,.86],[4.2,.1,.22,.9],[.7,.16,.34,.7],[5.5,.16,.34,.74],[3.1,.12,.26,.95],[2.6,.24,.44,.52],[.1,.2,.46,.55],[4.8,.22,.44,.6]].forEach(([Je,ut,ht,ct],gt)=>Al(xe,nt,gt%3?Sn:En,Je,ut,ht,ct,.42))},zs.aloe=xe=>{let nt=di(1.55,.42,-.35,.75,.34);for(let Je=0;Je<3;Je++)for(let ut=0;ut<[8,6,4][Je];ut++)Al(xe,nt,(ut+Je)%2?Sn:En,ut/[8,6,4][Je]*et*2+Je*.5+.2,[.95,.58,.22][Je],[.2,.12,.05][Je],[.9,1,.95][Je],[.35,.4,.4][Je])},zs.orchid=xe=>{let nt=di(1.15,.5,.9,.2,.6),Je=di(.36,.34,.25,.12,.8),ut=l("#ffcf4a",{roughness:.5});[.5,1.9,4.4,5.8,3.1].forEach((ct,gt)=>Al(xe,nt,gt%2?Sn:En,ct,.75,.12,.95,.5));let ht=(ct,gt,it,Wt)=>{let tt=new Se;tt.rotation.set(-it,-gt,0,"YXZ"),tt.position.set(0,.1,.12),tt.scale.setScalar(Wt),ct.add(tt);for(let Qe=0;Qe<5;Qe++){let Et=new Se;Et.rotation.z=Qe/5*et*2,c(Je,Ki,Et,0,.03,Qe%2?.03:0).scale.setScalar(Qe===1||Qe===4?1.15:.95),tt.add(Et)}c(h,ut,tt,0,-.05,.08).scale.set(.07,.09,.07),(xe.userData.heads||=[]).push(tt)};for(let[ct,gt,it,Wt]of[[.9,2.35,.06,0],[-1.1,1.95,.1,2]]){let tt=no(xe,{n:9,len:gt,r:.035,yaw:ct,tilt:it,bend:.085,droop:.09,phase:Wt});for(let Qe of[4,5,6,7,8])ht(tt.J[Qe],ct,it+.085*Qe,.8-Qe*.035)}},zs.rose=xe=>{let nt=di(.4,.44,-1.1,.34,.85),Je=di(.52,.36,.6,.16,.8);[[0,1.75,.02,1.1],[1.9,1.35,.3,.9],[-1.9,1.25,.32,.9],[.5,.95,.42,.72],[3.3,1.5,.24,.85]].forEach(([ht,ct,gt,it],Wt)=>{let tt=no(xe,{n:6,len:ct,r:.042,yaw:ht,tilt:gt,bend:.02,droop:.17,phase:Wt*1.3}),Qe=new Se;Qe.scale.setScalar(it),Qe.rotation.x=.3,tt.tip.add(Qe);for(let[Et,Tt,Ot,At,Xt]of[[5,1,.08,1,0],[5,.68,.07,.95,.6],[4,.36,.05,.85,.2],[3,.08,.03,.72,.8]])for(let be=0;be<Et;be++){let Ft=new Se;Ft.rotation.y=be/Et*et*2+Xt;let $n=c(nt,Ki,Ft,0,0,Ot);$n.rotation.x=Tt,$n.scale.setScalar(At),Qe.add(Ft)}for(let[Et,Tt]of[[1,1.4],[2,-1.5],[3,1.1],[4,-1]]){let Ot=new Se;Ot.rotation.y=Tt,tt.J[Et].add(Ot);let At=c(Je,Et%2?Sn:En,Ot);At.rotation.x=1,(tt.side||=[]).push(At)}})},zs.tulip=xe=>{let nt=di(.62,.46,-.95,.34,.72),Je=di(1.35,.36,.5,.4,.5);[[0,1.85,.02,1.1],[1.6,1.5,.22,.95],[-1.6,1.55,.22,.95],[2.7,1.7,.16,.95],[.5,1.15,.3,.85]].forEach(([ut,ht,ct,gt],it)=>{let Wt=no(xe,{n:6,len:ht,r:.045,yaw:ut,tilt:ct,bend:.02,droop:.2,phase:it*1.6}),tt=new Se;tt.scale.setScalar(gt),Wt.tip.add(tt);for(let Qe=0;Qe<6;Qe++){let Et=new Se;Et.rotation.y=Qe*et/3;let Tt=c(nt,Ki,Et,0,0,Qe%2?.05:.03);Tt.rotation.x=Qe%2?.52:.44,tt.add(Et)}}),[.7,2.3,3.9,5.3].forEach((ut,ht)=>Al(xe,Je,ht%2?Sn:En,ut,.3,.2,.95,.5))};let _0,x0=xe=>{if(!_s[xe]){let nt=_s[xe]=new Se;ul[xe]?ul[xe][1](nt,_0||=qm({mesh:c,std:l,leafGeo:di,chain:no,blades:ff,solids:md,A:Sn,B:En,P:Ki,stemM:we,cactM:ir,sph:h,smallSph:f,geos:It,push:(...Je)=>Tl.push(Je)})):zs[xe](nt),m0(nt),nt.position.y=1.36,nt.visible=!1,z.add(nt)}return _s[xe]},_n={kind:"leafy",mood:"ok",droop:0},rt={droop:0,yaw:0,yawV:0,yawG:0,vel:0,lag:0,lagV:0,sq:0,sqV:0,hop:0},xs=new V,gd=new V,y0=Ue(0,9),uf="",Rl="",_d=0,vi=null,Cl=0,xd=0,yd=4+Ue(0,4),df=0,ys=!0,sr=null,Jn=null,pf="";function v0(xe){[Sn,En,Ki].forEach((Je,ut)=>{Je.userData.map=ii(_n.kind)[ut]}),pf=xe,Jn=$o[xe]||null;let nt=Jn&&(sf[xe]||=[Jn.a(),Jn.b()]);[Sn,En,Ki,ir].forEach((Je,ut)=>{ut<3&&(Je.map=nt&&ut<2?nt[ut]:Je.userData.map),Je.userData.base.set(ut===3?Jn?.cact||"#49b06a":ut===2&&Jn?Jn.petal:"#ffffff"),Je.metalness=Jn?.metal||0,Je.roughness=Jn?.rough??(ut===3?.65:.48),Je.emissiveMap=Jn?.glow&&Je.map?Je.map:null,Je.emissive.set(Jn?.glow?ut===3?Jn.cact:"#ffffff":"#000000"),Je.emissiveIntensity=Jn?.glow||0,Je.color.copy(Je.userData.base),Je.needsUpdate=!0}),an.set(Jn?.stem||"#3c8f4e"),we.color.copy(an)}let vd=new pn({map:u,color:"#000",transparent:!0,opacity:.38,depthWrite:!1}),Pl=c(gl,vd,C,0,.006,.1,!1);Pl.rotation.x=-et/2;let Il=c(_l,Us,C,0,.012,0,!1);Il.rotation.x=-et/2;let M0=xe=>{for(let nt in Ne)Ne[nt].visible=nt===xe;df=1},Ll=(xe,nt)=>{s&&(vi={name:xe,dur:nt,t:0})},Md={bare(){for(let xe of z.children)Object.values(_s).includes(xe)||(xe.visible=!1);for(let xe of C.children)xe!==z&&(xe.visible=!1)},empty(){for(let xe in _s)_s[xe].visible=!1;Il.visible=Pl.visible=!1},root:C,go:Ll,at:xs,droop:()=>rt.droop,hold(){Cl=1.5},pick(){rt.sqV=-5*(s||.3),Ll("hop",.7)},goal(xe,nt){gd.set(xe,nt,0)},grab(){rt.yawG=rt.yaw},turn(xe){rt.yawG+=xe*.012},drop(){(rt.yaw>et||rt.yaw<-et)&&(rt.yaw=Math.atan2(Ve(rt.yaw),Gt(rt.yaw)))},poke(){rt.sqV=-7*(s||.3),_n.mood!=="sleep"&&_n.mood!=="thirsty"&&(Nn("heart",5,xs),Ll(tr()<.5?"hop":"wiggle",.8))},set(xe,nt){let Je=xe.kind!==_n.kind||ys;if(Je){_n.kind=xe.kind,x0(xe.kind);for(let it in _s)_s[it].visible=it===xe.kind;ys||(rt.sqV=5,Nn("star",6,xs))}let ut=xe.shape||"classic",ht=ut!==ot;ht&&(on(ut),ys||(rt.sqV=6,Nn("star",6,xs)));let ct=xe.pot||Vm[xe.kind].pot;if(ct!==Rl){let it=!pl[ct]&&!pl[Rl];Rl=ct,uf=Le($,ct),(ys||!it)&&$.color.set(uf),ys||(rt.sqV=4)}let gt=xe.skin||"";if(gt!==pf||Je){let it=gt!==pf;v0(gt),it&&(sr&&C.remove(sr),sr=E[gt]?E[gt]():null,sr&&C.add(sr),ys||(rt.sqV=5,Nn("conf",26,xs)))}(xe.mood!==_n.mood||ys||ht)&&M0(xe.mood),xe.droop<_n.droop&&nt&&(Cl=1.5),ys&&(rt.droop=xe.droop),_n.mood=xe.mood,_n.droop=xe.droop},frame(xe,nt,Je,ut){let ht=nt+y0;Cl>0?Cl-=xe:rt.droop+=(_n.droop-rt.droop)*(gs?1:1-fi(-xe*1.7));let ct=rt.droop;we.color.copy(an).lerp(yt,ct*.8);for(let be of[Sn,En,Ki,ir])be.color.copy(be.userData.base).lerp(o0,ct*.85);if(Jn?.hue)for(let be of[Sn,En,Ki])be.userData.base.setHSL(ht*.05*(s||0)%1,.75,.84);if(Jn?.glow)for(let be of[Sn,En,Ki,ir])be.emissiveIntensity=Jn.glow*(Je?1.25:1)*(1-ct*.85);$.emissiveMap&&($.emissiveIntensity=pl[Rl].glow*(Je?1.6:1)*(1-Oi*.7)),J.color.set("#4a2c1d").lerp(Rn("#b98f66"),ct*.85);let gt=ta&&_n.mood!=="sleep"?2.4:_n.mood==="happy"?1.7:_n.mood==="sleep"?.5:1;for(let be of pd)be.J.forEach((Ft,$n)=>{Ft.rotation.x=($n?$n>be.stop?.03:be.bend:be.tilt)+ct*be.droop*($n?1:.6)+Ve(ht*1.3*gt+be.phase+$n*.45)*.012*gt*s,Ft.rotation.z=Gt(ht*1.05*gt+be.phase+$n*.4)*.014*gt*s+rt.lag}),be.leaf&&(be.leaf.rotation.x=(be.lt??.1)+ct*be.leafDroop+Ve(ht*1.6+be.phase)*.05*s),be.head&&(be.head.rotation.set((be.hx??-.1)+ct*1.25+Ve(ht*1.1+be.phase)*.05*s,be.headYaw,Ve(ht*.9+be.phase)*.06*s,"YXZ"),be.side?.forEach((Ft,$n)=>{Ft.rotation.x=.85+ct*1.05+Ve(ht*1.5+$n)*.05*s}));for(let be of ff){let Ft=be.tilt+ct*be.dr+Ve(ht*1.4*gt+be.ph)*.03*s+rt.lag*.3;be.l?be.l.rotation.x=Ft:be.sway?be.sway.rotation.z=Ve(ht*1.2*gt+be.ph)*.03*s+ct*.12+rt.lag:Math.abs(Ft-(be.was??9))>.002&&(be.was=Ft,be.list.forEach(([,$n,Dl,S0,,b0],E0)=>{Kr.rotation.y=$n,Zi.position.set(0,S0,Dl),Zi.rotation.x=Ft,Zi.scale.setScalar(b0),Kr.updateMatrixWorld(!0),be.I.setMatrixAt(E0,Zi.matrixWorld)}),be.I.instanceMatrix.needsUpdate=!0)}for(let be of[_s.cactus,...md])be&&(be.scale.set(1-ct*.16+Ve(ht*1.7)*.008*s,1-ct*.1,1-ct*.16),be.rotation.z=ct*.16+Ve(ht*1.1)*.018*s);g0(_s[_n.kind]),$.color.lerp(Bs(uf),1-fi(-xe*5)),!vi&&!ta&&s&&_n.mood!=="sleep"&&ht>yd&&(yd=ht+Ue(5,10),Ll(_n.mood==="thirsty"?"sigh":["wiggle","hop","peek","peek"][tr()*4|0],_n.mood==="thirsty"?1.6:1.1));let it=0,Wt=0,tt=0;if(vi){vi.t+=xe;let be=vi.t/vi.dur;if(be>=1)vi=null;else{let Ft=Ve(be*et);vi.name==="hop"&&(it=Math.abs(Ve(be*et*2))*.28*(1-be*.4)),vi.name==="wiggle"&&(Wt=Ve(be*et*4)*.09*Ft),vi.name==="spin"&&(tt=dl(be)*et*2,it=Ft*.5),vi.name==="no"&&(tt=Ve(be*et*5)*.3*Ft),vi.name==="peek"&&(tt=Ve(be*et*2)*.35,Wt=Ve(be*et*2)*.04),vi.name==="sigh"&&(rt.sqV-=xe*3*Ft)}}if(ta&&!vi){let be=ta()*et,Ft=_n.mood==="sleep"?.3:1;it=Math.abs(Ve(be))*.17*Ft*Ft*s,Wt=Ve(be)*.1*Ft*s,tt=Ve(be/4)*.45*Ft*s,(_d-=xe)<0&&(_d=.55/Ft*Vt.length,Nn("note",1,xs))}rt.hop>.03&&it<=.03&&(rt.sqV-=2.4),rt.hop=it,rt.sqV+=(-rt.sq*190-rt.sqV*11)*xe,rt.sq=Gn(rt.sq+rt.sqV*xe,-.25,.25);let Qe=Ve(ht*(_n.mood==="sleep"?1.3:2))*(_n.mood==="sleep"?.018:.009)*s,Et=1+rt.sq+Qe;z.scale.set(1-(rt.sq+Qe)*.55,Et,1-(rt.sq+Qe)*.55);let Tt=rt.yaw;Zn?.p===Md?(rt.yaw+=(rt.yawG-rt.yaw)*(1-fi(-xe*16)),rt.yawV=rt.vel):(rt.yawV+=-rt.yaw*14*xe,rt.yawV*=fi(-xe*4.5),rt.yaw+=rt.yawV*xe),xe&&(rt.vel+=((rt.yaw-Tt)/xe-rt.vel)*(1-fi(-xe*9))),rt.lagV+=((Gn(rt.vel*-.011,-.07,.07)-rt.lag)*60-rt.lagV*13)*xe,rt.lag+=rt.lagV*xe,xs.lerp(gd,gs||ys?1:1-fi(-xe*5)),ys=!1,C.position.set(xs.x,xs.y+it,0),C.rotation.set(0,rt.yaw+tt,Wt),Pl.position.y=.006-it,vd.opacity=(Je?.5:.36)*(1-it),Pl.scale.setScalar(1+it*.3);let Ot=ht%4.2,At=Ot<.16?Fi(.08,Math.abs(Ot-.08)/.08):1;if(kt.forEach(be=>{be.scale.y=At}),vt.forEach(be=>{be.position.set(Gn(Os.x)*.03-Gn(-Os.x)*.03,Os.y*.03,0)}),df*=fi(-xe*9),re.scale.setScalar(.88+df*.1),Jt.visible=_n.mood==="thirsty",Jt.visible){let be=ht*.55%1;Jt.position.y=1.02-be*.55,Jt.position.z=.72-be*.1,Jt.scale.set(.05*Ei(1,be*5),.075*Ei(1,be*5),.05),Jt.material.opacity=.9*(1-be*be)}sr&&(sr.visible=_n.mood!=="thirsty",sr.userData.tick(ht));let Xt=Vt.length>1;Il.visible=Xt&&ut===Ko(),Il.scale.setScalar(1+Ve(nt*2.4)*.03*s),_n.mood==="sleep"&&(xd-=xe)<0&&(xd=1.25*Vt.length,Nn("z",1,xs))}};return Md}let Ji=new Se;r.add(Ji);let ds=new Se;Ji.add(ds);let rf=l("#ff9a3d",{side:mn,roughness:.6}),xl=di(.3,.26,.2,0,.6),of=[-1,1].map(C=>{let z=new Se;ds.add(z);for(let[$,H]of[[.7,1],[1.9,.72]]){let J=c(xl,rf,z);J.rotation.z=-C*$,J.scale.setScalar(H)}return z.userData.s=C,z});c(h,ce,ds).scale.set(.022,.1,.022);let yl=C=>{let z=new Se,$=l(C,{side:mn,roughness:.5,emissive:C,emissiveIntensity:.35});return z.userData.w=[-1,1].map(H=>{let J=new Se;z.add(J);for(let[te,re]of[[.7,1],[1.9,.72]]){let Ne=c(xl,$,J);Ne.rotation.z=-H*te,Ne.scale.setScalar(re)}return J.userData.s=H,J}),c(h,ce,z).scale.set(.022,.1,.022),z},E={flies:()=>{let C=new Se,z=["#ff5f8f","#5aa9ff","#ffd23f","#a77bff","#4fd6a0","#ff8a4c"].map($=>{let H=yl($);return C.add(H),H});return C.userData.tick=$=>{C.visible=!Ml,z.forEach((H,J)=>{let te=$*(.34+J*.035)*s+J*1.05;H.position.set(Gt(te)*(1.25+J%2*.25),2.1+J*.3+Ve(te*2.1+J)*.35,.55+Ve(te)*.95),H.rotation.set(.5,-te,Ve(te*2)*.2),H.scale.setScalar(.85+J%3*.12),H.userData.w.forEach(re=>{re.rotation.y=re.userData.s*(.15+Math.abs(Ve($*12*s+J))*1.05)})})},C},sakura:()=>{let C=new Se,z=di(.17,.13,.5,.1,.7),$=l("#ffb3cf",{side:mn,roughness:.6,emissive:"#ff8fb8",emissiveIntensity:.2}),H=Array.from({length:26},()=>{let J=c(z,$,C,0,0,0,!1);return J.userData={x:Ue(-1.7,1.7),z:Ue(-1,1.5),p:tr(),v:Ue(.06,.11),s:Ue(1,3)},J});return C.userData.tick=J=>H.forEach(te=>{let re=te.userData,Ne=(J*re.v*(s||0)+re.p)%1;te.position.set(re.x+Ve(J*.8+re.p*9)*.3,4.7*(1-Ne)+.03,re.z),te.rotation.set(J*re.s*s,J*re.s*.7*s+re.p*6,re.p*5),te.scale.setScalar(Ei(1,Ne*8,(1-Ne)*8))}),C},golden:()=>{let C=new Se,z=xi(64,64,J=>{J.fillStyle="#fff",J.beginPath();for(let te=0;te<8;te++){let re=te*et/4,Ne=te%2?5:31;J[te?"lineTo":"moveTo"](32+Gt(re)*Ne,32+Ve(re)*Ne)}J.fill()}),$=Array.from({length:18},(J,te)=>{let re=d(z,te%3?"#ffe9a0":"#ffffff",.2,C);return re.userData={a:Ue(0,7),r:Ue(.5,1.35),y:Ue(1.5,4),p:tr()*6,s:Ue(.16,.34)},re}),H=d(u,"#ffc94a",4.6,C);return H.position.set(0,2.6,-1),H.material.opacity=.3,C.userData.tick=J=>$.forEach(te=>{let re=te.userData,Ne=Fi(0,Ve(J*1.5+re.p));te.position.set(Gt(re.a+J*.12)*re.r,re.y,Ve(re.a+J*.12)*re.r*.5+.75),te.scale.setScalar(.001+re.s*Ne),te.material.rotation=J*.5+re.p}),C},galaxy:()=>{let C=new Se,z=new Se;C.add(z),z.position.set(0,2.7,0),z.rotation.set(.32,0,.22);let $=Array.from({length:34},(te,re)=>{let Ne=re%5===0,vt=Ne?c(Qt,ps,z,0,0,0,!1):d(u,["#8fd8ff","#ff9be8","#fff3b0","#b9a0ff"][re%4],Ue(.1,.24),z);return vt.userData={a:re/34*et*2,r:Ue(1.32,1.62),y:Ue(-.09,.09),big:Ne},Ne&&vt.scale.setScalar(.15),vt}),H=d(u,"#7a5cff",5.6,C),J=d(u,"#ff5fc8",3.6,C);return H.position.set(-.2,2.9,-1.2),J.position.set(.5,2.2,-1.1),C.userData.tick=te=>{$.forEach(re=>{let Ne=re.userData,vt=Ne.a+te*.42*(s||.05);re.position.set(Gt(vt)*Ne.r,Ne.y+Ve(vt*3)*.05,Ve(vt)*Ne.r),Ne.big&&re.rotation.set(0,te*1.6+Ne.a,0)}),H.material.opacity=.42+Ve(te*1.1)*.1,J.material.opacity=.3+Ve(te*1.4+2)*.1},C}},Y={id:"",g:null},le=C=>{Y.g&&Ji.remove(Y.g),Y.id=C,Y.g=E[C]?E[C]():null,Y.g&&Ji.add(Y.g)},Q=new Se;Ji.add(Q);{c(h,l("#e8352e",{roughness:.25}),Q,0,.05,0).scale.set(.13,.1,.105),c(h,ce,Q,.12,.045,0).scale.set(.055,.05,.06);for(let[C,z]of[[.02,.06],[-.06,.045],[.02,-.06],[-.06,-.045]])c(f,ce,Q,C,.125,z,!1).scale.set(.022,.014,.02)}let se=Array.from({length:9},()=>{let C=d(u,"#ffe58a",.22,Ji);return C.userData={x:Ue(-1.9,1.9),y:Ue(.6,4),z:Ue(-1,1.6),p:Ue(0,9)},C}),Me=new Se;Me.visible=!1;let Ye=new Se;r.add(Ye),Ye.add(Me);{let C=new Wi({color:"#ff6b5e",roughness:.3,clearcoat:.7}),z=l("#ffd35a",{roughness:.4});c(new Li([[0,0],[.46,0],[.5,.05],[.44,.72],[.4,.78],[.34,.78]].map(J=>new me(...J)),36),C,Me,0,-.4,0),c(new li(new ei([[-.38,-.22,0],[-.7,0,0],[-.98,.42,0]].map(J=>new V(...J))),16,.075,12),C,Me);let $=c(new Qn(.17,.08,.14,20),z,Me,-1.03,.48,0);$.rotation.z=.75;let H=c(new ai(.36,.05,10,30,et*1.05),z,Me,.36,.02,0);H.rotation.z=-et/2}let De=70,Be=new jn(f,l("#7fd4ff",{roughness:.08,transparent:!0,opacity:.85}),De),st=Array.from({length:De},()=>({life:0,p:new V,v:new V,s:0}));Be.frustumCulled=!1,Ye.add(Be);let mt=0,Ct=[];function je(C){for(;Ct.length<C;){let z=new Se,$=Me.clone(),H=new jn(f,Be.material,De);H.instanceMatrix=Be.instanceMatrix,H.frustumCulled=!1,z.add($,H),z.userData.c=$,r.add(z),Ct.push(z)}Ct.forEach((z,$)=>{z.visible=$<C})}let Pt={depth:.14,bevelEnabled:!0,bevelSize:.05,bevelThickness:.05,bevelSegments:3},dn=new ur(Ov(),Pt),Qt=new ur(Bv(),Pt),en=new Fn(.5,.8),Vn=ju(),Ze=[ju("\u266A"),ju("\u266B")],Cn=C=>C==="z"||C==="note",qt=l("#ff4f74",{roughness:.3}),ps=l("#ffcf3a",{roughness:.3,emissive:"#7a4d00",emissiveIntensity:.5}),kn=["#ff5c7a","#ffc93a","#45cf8a","#52a8ff","#b98bff"].map(C=>l(C,{side:mn})),Fs=[];function Nn(C,z,$){t&&(z=Ei(z,3));for(let H=0;H<z;H++){let J=Cn(C)?d(C==="z"?Vn:Ze[tr()*2|0],C==="z"?"#fff":["#ff5c8a","#7a5cff","#1f9d6b","#ff8a1f"][tr()*4|0],.3,r,!1):c(C==="heart"?dn:C==="star"?Qt:en,C==="heart"?qt:C==="star"?ps:kn[H%5],r,0,0,0,!1),te={o:J,type:C,t:0,life:Cn(C)?3.2:C==="conf"?2.6:Ue(1.3,2),size:C==="note"?.5:C==="z"?.36:C==="conf"?.17:Ue(.18,.3),spin:Ue(-4,4),v:new V(Ue(-1.2,1.2),Ue(1,2.2),Ue(.2,.9))};if(C==="note"){let re=tr()<.5?-1:1;J.position.set(re*Ue(.9,1.3),Ue(1,1.8),1),te.v.set(re*.12,.75,0)}else C==="z"?(J.position.set(.75,1.25,1),te.v.set(.28,.62,0)):C==="conf"?(J.position.set(Ue(-.4,.4),2.4,1),te.v.set(Ue(-2.6,2.6),Ue(2.5,5),Ue(0,1.6))):J.position.set(Ue(-.9,.9),Ue(1.4,2.6),Ue(.8,1.2));$&&J.position.add($),J.scale.setScalar(.001),Fs.push(te)}}let ms=Bm({std:l,mesh:c,sph:h,canvasTex:xi,glow:u,sprite:d,calm:t}),Ut={pet:{id:"",p:null},decor:{id:"",p:null}};function Pn(C,z){let $=Ut[C];$.p&&(r.remove($.p.g),$.p.g.traverse(H=>{H.dispose?.(),H.geometry&&H.geometry!==h&&H.geometry.dispose()})),$.id=z,$.p=ms[z]?.()||null,$.p&&r.add($.p.g)}function wi(C,z,$){let H=Vt.length,J=H<=3?H:Math.ceil(H/2),te=J===1?{pet:1.02,decor:-1.16}:J===2?{pet:.1,decor:-2.05}:{pet:1.25,decor:-1.25},re=J===1?.92:J===2?1.1:1.35;for(let Ne in Ut){let vt=Ut[Ne].p;if(vt&&(vt.g.position.set(te[Ne],0,J===1?1.5:1.75),vt.g.scale.setScalar(re),vt.tick(z,C,$)==="z")){Nn("z",1,null);let kt=Fs.at(-1);kt.o.position.copy(vt.z).multiplyScalar(re).add(vt.g.position),kt.size=.24*re,kt.v.set(.12,.4,0)}}}let nn=new Za,gn=new is;function Ti(C){let z=n.getBoundingClientRect();nn.setFromCamera({x:(C.clientX-z.left)/z.width*2-1,y:1-(C.clientY-z.top)/z.height*2},o);for(let $ in Ut){let H=Ut[$].p;if(!H)continue;let J=H.g.scale.x;if(gn.center.copy(H.g.position).y+=H.y*J,gn.radius=H.r*J*.92,nn.ray.intersectsSphere(gn))return H}return null}function vl(C){let z=Ti(C);if(!z)return null;let $=z.tap(),H=z.g.position;return z.z&&Nn("heart",4,Ym.copy(H).add(Zm)),{word:$==="splash"?z.word:$}}let Ym=new V,Zm=new V(0,-1,0),fn={time:"day",festive:!1,sel:0,wall:void 0,fx:void 0,win:void 0,frame:void 0,curtain:void 0,pet:void 0,decor:void 0},si={bot:220,top:170,w:3.45,h:4.75,rs:1},Oi=0,Ml=!1,ta=null,Ai=-1,gs=!0,jr=1,Bi=1,Qu=220,ed=170,Os={x:0,y:0},Qr={x:0,y:0},Zn=null,Sl=null,Jm=Rn("#fff"),bl={morning:[.9,1,1.12],day:[.85,.85,.85],evening:[.8,1.25,1.35],night:[.07,.1,.28]};for(let C in bl)bl[C]=new _t(...bl[C]);let na={wall:Rn("#fff"),wood:Rn("#fff"),hill:Rn("#fff")},td=4.5,Vt=[],nd=0,id=-1,sd=0;function rd(C,z){let $=z<=3?z:Math.ceil(z/2),H=C>=$,J=H?z-$:$;return[((H?C-$:C)-(J-1)/2)*2.5,H?td:0]}let $m=C=>C===1?[3.45,4.75]:[(C===2||C===4?2:3)*2.5+(C>6?.75:.25),C>3?9.3:4.9],zi=0,nr=0,Ar=0,af=.02,eo=()=>Vt.length>6?(Math.ceil(Vt.length/2)-3)*1.25+.1:0,Km=C=>{nr=Gn(C,-eo(),eo()),Ar=0};function jm(C){for(;Vt.length>C.plants.length;)r.remove(Vt.pop().root);for(;Vt.length<C.plants.length;){let H=Tr();r.add(H.root),Vt.push(H)}C.fx!==fn.fx&&le(C.fx);for(let[H,J]of[["win",q],["frame",k],["curtain",I]])C[H]!==fn[H]&&(J(C[H]),fn[H]=C[H]);for(let H of["pet","decor"])C[H]!==fn[H]&&(Pn(H,C[H]),fn[H]=C[H]);C.wallc!==fn.wallc&&(fn.wallc=C.wallc,Sl=C.wallc?Rn(C.wallc):null),C.wall!==fn.wall&&(x.map=Ku[C.wall]?he(Ku,C.wall):null,x.needsUpdate=!0),C.sel!==fn.sel&&!gs&&Vt[C.sel]?.pick(),C.plants.forEach((H,J)=>{Vt[J].set(H,Ai>=0);let[te,re]=rd(J,Vt.length);Vt[J].goal(te,re)}),fn.time=C.time,fn.festive=C.festive,fn.sel=C.sel,fn.wall=C.wall,fn.fx=C.fx,Ml=C.plants.some(H=>H.droop>0),nd!==Vt.length&&(nd=Vt.length,ia()),B.visible=Vt.length>3,B.position.y=td;let z=Math.max(Vt.length===4?2:3,Math.ceil(Vt.length/2)),$=z*1.25-.02;B.children[0].scale.x=Math.max(1,(z*2.5+8)/12),(C.sel!==id||z!==sd)&&(id=C.sel,sd=z,Km(rd(C.sel,Vt.length)[0]),gs&&(zi=nr)),B.children.forEach(H=>{H.name==="rope"&&(H.position.x=H.userData.x*$)})}let to=()=>Vt[fn.sel]||Vt[0],Qm=()=>to()?.poke(),El=()=>{Ye.position.copy(to().at),Ai=0;let C=Vt.filter(z=>z!==to());je(C.length),C.forEach((z,$)=>Ct[$].position.copy(z.at)),Vt.forEach(z=>z.hold()),Me.visible=!0},e0=C=>{to().go("spin",1.1),Nn(C?"conf":"star",C?40:9,to().at)},t0=()=>to().go("no",.7);function ia(){i.setPixelRatio(Ei(devicePixelRatio||1,Vt.length>3?1.6:2)),jr=n.clientWidth||1,Bi=n.clientHeight||1,i.setSize(jr,Bi,!1)}let lf=new V;function n0(){let C=Fi(120,Bi-si.top-si.bot),z=2*Math.tan(o.fov*et/360),$=(ot,on)=>Fi(on*Bi/C,ot*Bi/jr)/z,H=$(si.w,si.h),J=si.rs=H/$(3.45,4.75);m.scale.setScalar(J),L.scale.setScalar(J),Ji.scale.setScalar(J),m.position.x=zi*.87,Ji.position.x=zi,af=z*H/Bi,o.far=120*J,y.position.set(-4,8,7).multiplyScalar(J),y.position.x+=zi,y.target.position.set(zi,1.5*J,0);let te=y.shadow.camera;Math.abs(te.right-4*J)>.01&&(Object.assign(te,{left:-4*J,right:4*J,top:5*J,bottom:-3*J,near:1,far:22*J}),te.updateProjectionMatrix()),p.position.set(2.2,3.2,2.6).multiplyScalar(J),p.position.x+=zi,p.distance=9*J,o.aspect=jr/Bi;let re=Gn((nr-zi)*.9,-1.6,1.6);o.position.set(zi+Os.x*.7*J-re,(2.45+Os.y*.35)*J+H*.045,H),o.lookAt(zi+re*.5,1.95*J,0),o.setViewOffset(jr,Bi,0,Bi/2-(si.top+C/2),jr,Bi),o.updateProjectionMatrix(),o.updateMatrixWorld();let Ne=ot=>(lf.set(0,ot,.5).unproject(o).sub(o.position),o.position.y+lf.y*(-2*J-o.position.z)/lf.z),vt=z/2*(H+2*J)*o.aspect/J,kt=Fi(1,Ei(vt*.97/P,Ne(1-2*Ei(64,Bi*.09)/Bi)/J/X));for(let ot of[w,v,Ae,N])ot.scale.set(kt,kt,1)}let i0=Rn("#fff"),s0=Rn("#8c9ad6"),r0=Rn("#ffffff"),wl={},Bs=C=>{let z=Rn(C);return Oi>.001&&(z.getHSL(wl),z.setHSL(wl.h,wl.s*(1-.82*Oi),wl.l*(1-.3*Oi))),z},cf=new V,od=new Bt,o0=Rn("#e8bd62"),a0=Rn("#f4f8ff"),l0=0,ad=0;function sa(C,z){let $=Vt.length>2;i.shadowMap.autoUpdate=!$,$&&!(l0++%3)&&(i.shadowMap.needsUpdate=!0);let H=gs?1:1-fi(-C*2.2),J=Nv[fn.time],te=fn.time==="night";Oi=Gn(Fi(0,...Vt.map(we=>we.droop()))*1.8),na.wall.lerp(Bs(Sl?Jm.copy(Sl).multiply(bl[fn.time]):J.wall),Sl?Ei(1,H*2.5):H),x.color.copy(na.wall),na.wood.lerp(Bs(J.wood),H),A.color.copy(na.wood),D.color.copy(na.wood).multiplyScalar(.72),G.a.value.lerp(Bs(J.top),H),G.b.value.lerp(Bs(J.bot),H);let re=Bs(J.hill);fn.festive&&re.lerp(a0,te?.3:.85),K.color.lerp(re,H),ie.color.copy(K.color).multiplyScalar(.9),j.color.copy(Rn("#3f8f62")).lerp(K.color,te?.75:.25),_.color.lerp(Bs(J.hemi),H),_.groundColor.lerp(Bs(J.gnd),H),_.intensity+=(J.hi*(1-.15*Oi)-_.intensity)*H,y.color.lerp(Bs(J.key),H),y.intensity+=(J.ki*(1-.55*Oi)-y.intensity)*H,r.environmentIntensity+=(J.env-r.environmentIntensity)*H,p.intensity+=((te?11*si.rs**1.6:0)-p.intensity)*H,S.color.lerp(i0.copy(T).multiply(te?s0:r0),H);let Ne={morning:[-1.5,2.2],day:[1.5,4.7],evening:[1.6,1.4],night:[2,-4]}[fn.time];if(oe.position.x+=(Ne[0]-oe.position.x)*H,oe.position.y+=(Ne[1]-oe.position.y)*H,oe.position.z=-12.4,fe.scale.setScalar(4.2+Ve(z*1.4)*.25*s),oe.scale.setScalar(Fi(.001,1-Oi)),ae.position.set(1.35,ae.position.y+((te?4.9:11)-ae.position.y)*H,-12.4),Te.forEach((we,yt)=>{we.position.x=we.userData.x+Ve(z*.07+yt*2)*1.3*s}),Ge.opacity+=((te?.22+.4*Oi:.95)-Ge.opacity)*H,Ge.color.set("#ffffff").lerp(Rn("#6d7780"),Oi),Te.forEach((we,yt)=>we.scale.setScalar([.8,1,1.1][yt]*(1+.55*Oi))),Ee.forEach((we,yt)=>{we.visible=te,we.material.opacity=.7+.3*Ve(z*1.6+yt*et)}),ge(C,te),We.visible=fn.festive,fn.festive&&s){let we=We.geometry.attributes.position;for(let yt=0;yt<we.count;yt++){let an=we.getY(yt)-C*(.45+yt%5*.09);an<0&&(an=6),we.setY(yt,an),we.setX(yt,we.getX(yt)+Ve(z+yt)*C*.12)}we.needsUpdate=!0}Ae.visible=fn.festive,dt.forEach((we,yt)=>{let an=(.5+.5*Ve(z*1.5+yt*et/2)**2)*(1-.35*Oi);we.emissiveIntensity=(te?2.6:1.7)*an,Rt[yt].opacity=(te?.55:.2)*an,Nt[yt].opacity=an});let[vt,kt]=$m(Vt.length),ot=gs?1:1-fi(-C*4);si.w+=(vt-si.w)*ot,si.h+=(kt-si.h)*ot,Os.x+=(Qr.x-Os.x)*Ei(1,C*5),Os.y+=(Qr.y-Os.y)*Ei(1,C*5),Zn||(Qr.x*=fi(-C*.5),Qr.y*=fi(-C*.5)),Zn||(nr=Gn(nr+Ar*C,-eo(),eo()),Ar*=fi(-C*3.2)),zi+=(nr-zi)*(gs?1:1-fi(-C*9));let on=si.w/2+2;if(ad++,Vt.forEach((we,yt)=>{let an=Math.abs(we.at.x-zi)<on||Vt.length<7;we.root.visible=an,(an||gs||ad%12===yt%12)&&we.frame(an?C:C*12,z,te,yt)}),Y.g?.userData.tick(z),wi(C,z,te),Q.visible=!1,ds.visible=!te&&!Ml,ds.visible){let we=z*.42*(s||0)+1;ds.position.set(Ve(we)*1.45,3.3+Ve(we*2.3)*.75,.9+Gt(we)*.9),ds.rotation.set(.5,Gt(we)*1.1,0),of.forEach(yt=>{yt.rotation.y=yt.userData.s*(.15+Math.abs(Ve(z*13*s+.6))*1.05)})}{let yt=z*.16*(s||1)%10.4,an=yt<5.2?yt:5.2*2-yt;Q.position.set(an-5.2/2,0,1.9),Q.rotation.y=yt<5.2?0:et,Q.position.y=Math.abs(Ve(z*9))*.008}if(se.forEach(we=>{we.visible=te;let yt=we.userData;we.position.set(yt.x+Ve(z*.5+yt.p)*.5*s,yt.y+Gt(z*.4+yt.p*2)*.4*s,yt.z),we.material.opacity=Gn(.55+.6*Ve(z*1.8+yt.p*3))}),Ai>=0){Ai+=C;let we=dl(Gn(Ai/.7)),yt=dl(Gn((Ai-2.9)/.7)),an=we-yt,$i=dl(Gn((Ai-.5)/.45))-dl(Gn((Ai-2.5)/.4));if(Me.position.set(1.62+(1-an)*3,4.45+(1-an)*1.6+Ve(z*5)*.03,.75),Me.rotation.z=$i*.78,Me.rotation.y=-.15,Ai>.95&&Ai<2.55)for(let Sn=0;Sn<2;Sn++){let En=st[mt++%De];Me.updateMatrix(),En.p.set(-1.1,.55,0).applyMatrix4(Me.matrix),En.p.x+=Ue(-.12,.12),En.p.z+=Ue(-.14,.14),En.v.set(Ue(-.9,-.1),Ue(-1.2,-.4),Ue(-.25,.1)),En.life=1.4,En.s=Ue(.03,.055),En.b=0}Ai>2&&!El.h&&(El.h=1,Vt.forEach(Sn=>{Nn("heart",Vt.length>1?4:9,Sn.at),Sn.go("hop",1.2)})),Ai>3.8&&(Ai=-1,Me.visible=!1,El.h=0);for(let{userData:{c:Sn}}of Ct)Sn.position.copy(Me.position),Sn.rotation.copy(Me.rotation),Sn.visible=Me.visible}st.forEach((we,yt)=>{if(we.life>0){we.life-=C,we.v.y-=9*C,we.p.addScaledVector(we.v,C);let $i=cf.set(we.p.x,0,we.p.z).length()<.95?1.45:.03;we.p.y<$i&&we.v.y<0&&(we.b++&&(we.life=0),we.p.y=$i,we.v.set(Ue(-1,1),Ue(1,2),Ue(-.6,1)),we.s*=.6)}let an=we.life>0?we.s:0;od.makeScale(an,an*1.4,an).setPosition(we.p),Be.setMatrixAt(yt,od)}),Be.instanceMatrix.needsUpdate=!0,Fs=Fs.filter(we=>{we.t+=C;let yt=we.t/we.life;return yt>=1?(r.remove(we.o),Cn(we.type)&&we.o.material.dispose(),!1):(we.type==="conf"?(we.v.y-=5.5*C,we.v.x*=fi(-C),we.o.rotation.set(we.t*we.spin*2,we.t*3,we.t*we.spin)):Cn(we.type)?(we.o.material.opacity=Ve(yt*et),we.o.position.x+=Ve(we.t*3)*C*.15):(we.v.multiplyScalar(fi(-C*.9)),we.o.rotation.set(0,Ve(we.t*3)*.5,Ve(we.t*we.spin)*.3)),we.o.position.addScaledVector(we.v,C),we.o.scale.setScalar(Fi(.001,we.size*Ei(1,yt*7,(1-yt)*4))),!0)});let Jt=gs?1:1-fi(-C*6);si.bot+=(Qu-si.bot)*Jt,si.top+=(ed-si.top)*Jt,n0(),i.render(r,o),gs=!1,e&&!(c0++%24)&&h0()}let c0=0,ld="",h0=()=>{let C=i.getContext(),z=C.drawingBufferWidth,$=new Uint8Array(z*4);C.readPixels(0,C.drawingBufferHeight-1,z,1,C.RGBA,C.UNSIGNED_BYTE,$);let H=[0,0,0];for(let te=0;te<$.length;te+=4)for(let re=0;re<3;re++)H[re]+=$[te+re];let J=`rgb(${H.map(te=>Math.round(te/z))})`;J!==ld&&e(ld=J)},cd=C=>{let z=n.getBoundingClientRect();Qr.x=Gn((C.clientX-z.left)/z.width*2-1,-1,1),Qr.y=Gn(1-(C.clientY-z.top)/z.height*2,-1,1)};function hd(C){let z=n.getBoundingClientRect(),$=0,H=1e9;return Vt.forEach((J,te)=>{let re=cf.set(J.at.x,J.at.y+1.7,0).project(o),Ne=Math.hypot(((re.x+1)/2*z.width+z.left-C.clientX)*1.5,(1-re.y)/2*z.height+z.top-C.clientY);Ne<H&&(H=Ne,$=te)}),$}function f0(C,z){let $=n.getBoundingClientRect(),H=(vt,kt)=>{let ot=cf.set(vt,kt,.6).project(o);return[(ot.x+1)/2*$.width+$.left,(1-ot.y)/2*$.height+$.top]},[J,te]=H(z.at.x-1.08,z.at.y+1.6),[re,Ne]=H(z.at.x+1.08,z.at.y-.1);return C.clientX>J&&C.clientX<re&&C.clientY>te&&C.clientY<Ne}function u0(C){let z=0;C.addEventListener("pointerdown",H=>{if(Ti(H)){z=0;return}let J=Vt[hd(H)];if(J){Zn={x:H.clientX,p:eo()&&!f0(H,J)?null:J,t:H.timeStamp},Ar=0,z=0,Zn.p?.grab(),cd(H);try{C.setPointerCapture(H.pointerId)}catch{}}}),C.addEventListener("pointermove",H=>{if(cd(H),!Zn)return;let J=H.clientX-Zn.x;if(Zn.x=H.clientX,z+=Math.abs(J),z>8)if(Zn.p)Zn.p.turn(J);else{let te=eo(),re=Math.max(1,H.timeStamp-Zn.t)/1e3;nr=Gn(nr-J*af,-te-.5,te+.5),Ar+=(Gn(-J*af/re,-26,26)-Ar)*.4}Zn.t=H.timeStamp});let $=H=>{Zn&&(Zn.p?.drop(),!Zn.p&&H.timeStamp-Zn.t>90&&(Ar=0)),Zn=null};C.addEventListener("pointerup",$),C.addEventListener("pointercancel",$),C.addEventListener("click",H=>{z>8&&(H.stopImmediatePropagation(),z=0)},!0)}let ra=0,hf=0,Rr=0,oa=null;function fd(C,z,$,H=220){if(!oa){let ot=new Rs;ot.environment=r.environment,ot.environmentIntensity=.5,ot.add(new _r("#fff","#d8c8b8",1.3));let on=new Js("#fff3da",2.4);on.position.set(-3,5,6),ot.add(on),oa={s:ot,cam:new Un(26,1,.1,50)}}let{s:J,cam:te}=oa,re;if(C==="pot"){let ot=new Wi({roughness:.38,clearcoat:.5,clearcoatRoughness:.3});ot.color.set(Le(ot,z)),re=new rn(Ce,ot),te.position.set(0,2.2,5.4),te.lookAt(0,.74,0)}else if(C==="shape"){let ot=Tr();ot.set({kind:"leafy",mood:"ok",droop:0,pot:"#ee7b48",shape:z}),ot.empty(),re=ot.root;let on=z==="cup"?.2:0;te.position.set(on,2.1,z==="cup"?6.6:5.7),te.lookAt(on,.74,0)}else if(C==="kind"){let ot=Tr();ot.set({kind:z,mood:"happy",droop:0,...$}),ot.frame(0,2,!1,-1),re=ot.root,te.position.set(0,3.1,10.6),te.lookAt(0,1.98,0)}else if(C==="skin"){let ot=Tr();ot.set({kind:$||"leafy",mood:"happy",droop:0,pot:"#fff1de",skin:z}),ot.frame(0,2,!1,-1),re=ot.root,te.position.set(0,3.1,10.6),te.lookAt(0,2.15,0)}else if(C==="fx")re=E[z](),re.userData.tick(1),re.visible=!0,te.position.set(0,2.9,7.6),te.lookAt(0,2.85,0);else if(C==="pet"||C==="decor"){let ot=ms[z]();if(C==="pet"){ot.tap();for(let Jt=0;Jt<20;Jt++)ot.tick(Jt*.1,.1,!1)}else{z==="mush"&&ot.tap();for(let Jt=0;Jt<24;Jt++)ot.tick(4+Jt*.1,.1,!1)}re=ot.g;let on=C==="pet"?4.3:3.3;te.position.set(.25,1.2,on),te.lookAt(0,C==="pet"?.42:.5,0)}else if(C==="win"||C==="frame"){re=new Se;let ot=ll[C==="win"?z:"arch"].pts(),on=Wh[C==="frame"?z:""],Jt=new Mi(cl(ot,.3));Jt.holes.push(new rs(ot));let we=l(on.color,{roughness:on.rough??.45,metalness:on.metal||0,map:on.candy?O||=M():null});c(new ur(Jt,{depth:.3,bevelSize:.04,bevelThickness:.04,bevelSegments:2}),we,re);let yt=c(new dr(new Mi(ot)),new pn({color:"#8fd3f5"}),re),an=c(h,new pn({color:"#8ccf7e"}),re,0,0,0);an.visible=!1;let $i=ll[C==="win"?z:"arch"];$i.bars&&(c(new wn(.12,4.6,.1),we,re,0,2.7,.1),$i.bars==="cross"&&c(new wn(4.6,.12,.1),we,re,0,3,.1)),te.position.set(0,2.75,13.5),te.lookAt(0,2.75,0)}else if(C==="curtain")re=new Se,I(z,re),te.position.set(0,2.75,14.5),te.lookAt(0,2.75,0);else{let ot=new Fn(3,3);ot.attributes.uv.array.forEach((on,Jt,we)=>{we[Jt]=on*1.7}),re=new rn(ot,l("#e2c3a6",{map:he(Ku,z),roughness:.95})),te.position.set(0,0,4),te.lookAt(0,0,0)}J.add(re);let Ne=i.getPixelRatio(),vt=i.getClearAlpha();i.setPixelRatio(1),i.setSize(H,H,!1),i.setClearAlpha(0),i.render(J,te);let kt=document.createElement("canvas");return kt.width=kt.height=H,kt.getContext("2d").drawImage(n,0,0),J.remove(re),i.shadowMap.needsUpdate=!0,i.setClearAlpha(vt),i.setPixelRatio(Ne),ia(),sa(0,Rr),kt}let ud=()=>{i.shadowMap.needsUpdate=!0,ia(),sa(0,Rr)};function d0(C){let z=Hm(i,r.environment,C);return ud(),z}function p0(C,z){oa||fd("kind","leafy",{});let{s:$,cam:H}=oa,J={},te=i.getPixelRatio(),re=i.getClearAlpha();i.setPixelRatio(1),i.setSize(z,z,!1),i.setClearAlpha(0),H.position.set(0,3.3,9.6),H.lookAt(0,3.05,0);for(let Ne of C){let vt=Tr();vt.set({kind:Ne,mood:"happy",droop:0}),vt.frame(0,2,!1,-1),vt.bare(),$.add(vt.root),i.render($,H),$.remove(vt.root);let kt=document.createElement("canvas");kt.width=kt.height=z,kt.getContext("2d").drawImage(n,0,0),J[Ne]=kt}return i.setClearAlpha(re),i.setPixelRatio(te),ud(),J}let dd=C=>{ra=requestAnimationFrame(dd);let z=Ei(.05,(C-hf)/1e3||.016);hf=C,Rr+=z,sa(z,Rr)};return ia(),new ResizeObserver(ia).observe(n),{dance(C){ta=C},photo:()=>new Promise(C=>{sa(0,Rr),n.toBlob(C,"image/png")}),set:jm,thumb:fd,gems:d0,flora:p0,near:hd,touch:vl,poke:Qm,water:El,cheer:e0,nope:t0,bind:u0,info:i.info,inset(C,z){ed=C,Qu=z},start(){ra||(hf=performance.now(),ra=requestAnimationFrame(dd))},stop(){cancelAnimationFrame(ra),ra=0},step(C){for(let z=0;z<C*30;z++)Rr+=1/30,sa(1/30,Rr)}}}export{o2 as createScene};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
