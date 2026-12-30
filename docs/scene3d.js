var zd=0,Fu=1,Hd=2;var Rr=1,Gd=2,Pa=3,ur=0,Jn=1,mn=2,Cr=0,fr=1,Pr=2,Ou=3,Bu=4,Vd=5;var Ir=100,kd=101,Wd=102,Xd=103,qd=104,Yd=200,Zd=201,Jd=202,$d=203,zu=204,Hu=205,Kd=206,jd=207,Qd=208,ep=209,tp=210,np=211,ip=212,sp=213,rp=214,nc=0,ic=1,sc=2,da=3,rc=4,ac=5,oc=6,lc=7,Fc=0,ap=1,op=2,Ms=0,Gu=1,Vu=2,ku=3,Wu=4,Xu=5,qu=6,Lo=7;var Yu=300,Hs=301,dr=302,Do=303,No=304,Os=1e3,ds=1001,cc=1002,xn=1003,Oc=1004;var Zu=1005;var li=1006,lp=1007;var Lr=1008;var Mi=1009,Ju=1010,$u=1011,Ia=1012,Bc=1013,ts=1014,Ii=1015,ns=1016,zc=1017,Hc=1018,Dr=1020,Ku=35902,ju=35899,Qu=1021,ef=1022,is=1023,ms=1026,Ss=1027,Gc=1028,Vc=1029,pr=1030,kc=1031;var Wc=1033,Uo=33776,Fo=33777,Oo=33778,Bo=33779,Xc=35840,qc=35841,Yc=35842,Zc=35843,Jc=36196,$c=37492,Kc=37496,jc=37488,Qc=37489,zo=37490,eh=37491,th=37808,nh=37809,ih=37810,sh=37811,rh=37812,ah=37813,oh=37814,lh=37815,ch=37816,hh=37817,uh=37818,fh=37819,dh=37820,ph=37821,mh=36492,gh=36494,_h=36495,xh=36283,yh=36284,Ho=36285,vh=36286;var no=2300,hc=2301,ec=2302,bu=2303,Eu=2400,Tu=2401,wu=2402;var cp=3200;var Go=0,hp=1,Gs="",Xn="srgb",io="srgb-linear",so="linear",Jt="srgb";var tc=7680;var up=519,fp=512,dp=513,pp=514,tf=515,mp=516,gp=517,nf=518,sf=519,rf=35044;var af="300 es",zi=2e3,pa=2001;function Zm(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var Jm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Jm.Float16Array=Float16Array);function $m(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function ro(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function _p(){let n=ro("canvas");return n.style.display="block",n}var jf={},ma=null;function ao(...n){let e="THREE."+n.shift();ma?ma("log",e,...n):console.log(e,...n)}function xp(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function _t(...n){n=xp(n);let e="THREE."+n.shift();if(ma)ma("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function ft(...n){n=xp(n);let e="THREE."+n.shift();if(ma)ma("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Hi(...n){let e=n.join(" ");e in jf||(jf[e]=!0,_t(...n))}function yp(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var vp={[nc]:nc,[sc]:oc,[rc]:rc,[da]:ac,[ic]:ic,[oc]:sc,[lc]:lc,[ac]:da},gs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},jn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Jh=Math.PI/180,uc=180/Math.PI;function mr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(jn[n&255]+jn[n>>8&255]+jn[n>>16&255]+jn[n>>24&255]+"-"+jn[e&255]+jn[e>>8&255]+"-"+jn[e>>16&15|64]+jn[e>>24&255]+"-"+jn[t&63|128]+jn[t>>8&255]+"-"+jn[t>>16&255]+jn[t>>24&255]+jn[i&255]+jn[i>>8&255]+jn[i>>16&255]+jn[i>>24&255]).toLowerCase()}function It(n,e,t){return Math.max(e,Math.min(t,n))}function Km(n,e){return(n%e+e)%e}function $h(n,e,t){return(1-t)*n+t*e}function Mh(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Sh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Mp(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Sh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Sp(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Sh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var ff=class ff{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=It(this.x,e.x,t.x),this.y=It(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=It(this.x,e,t),this.y=It(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(It(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(It(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ff.prototype.isVector2=!0;var ge=ff,_s=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[a+0],d=r[a+1],m=r[a+2],x=r[a+3];if(u!==x||l!==f||c!==d||h!==m){let p=l*f+c*d+h*m+u*x;p<0&&(f=-f,d=-d,m=-m,x=-x,p=-p);let g=1-o;if(p<.9995){let y=Math.acos(p),D=Math.sin(y);g=Math.sin(g*y)/D,o=Math.sin(o*y)/D,l=l*g+f*o,c=c*g+d*o,h=h*g+m*o,u=u*g+x*o}else{l=l*g+f*o,c=c*g+d*o,h=h*g+m*o,u=u*g+x*o;let y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],f=r[a+1],d=r[a+2],m=r[a+3];return e[t]=o*m+h*u+l*d-c*f,e[t+1]=l*m+h*f+c*u-o*d,e[t+2]=c*m+h*d+o*f-l*u,e[t+3]=h*m-o*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),f=l(i/2),d=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"YZX":this._x=f*h*u+c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u-f*d*m;break;case"XZY":this._x=f*h*u-c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u+f*d*m;break;default:_t("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=i+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(i>o&&i>u){let d=2*Math.sqrt(1+i-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-i-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(It(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},df=class df{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Qf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Qf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*t-r*s),u=2*(r*i-a*t);return this.x=t+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=It(this.x,e.x,t.x),this.y=It(this.y,e.y,t.y),this.z=It(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=It(this.x,e,t),this.y=It(this.y,e,t),this.z=It(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(It(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Kh.copy(this).projectOnVector(e),this.sub(Kh)}reflect(e){return this.sub(Kh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(It(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};df.prototype.isVector3=!0;var X=df,Kh=new X,Qf=new _s,pf=class pf{constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],m=i[8],x=s[0],p=s[3],g=s[6],y=s[1],D=s[4],E=s[7],R=s[2],v=s[5],_=s[8];return r[0]=a*x+o*y+l*R,r[3]=a*p+o*D+l*v,r[6]=a*g+o*E+l*_,r[1]=c*x+h*y+u*R,r[4]=c*p+h*D+u*v,r[7]=c*g+h*E+u*_,r[2]=f*x+d*y+m*R,r[5]=f*p+d*D+m*v,r[8]=f*g+d*E+m*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,m=t*u+i*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=u*x,e[1]=(s*c-h*i)*x,e[2]=(o*i-s*a)*x,e[3]=f*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=d*x,e[7]=(i*l-c*t)*x,e[8]=(a*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Hi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(jh.makeScale(e,t)),this}rotate(e){return Hi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(jh.makeRotation(-e)),this}translate(e,t){return Hi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(jh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};pf.prototype.isMatrix3=!0;var vt=pf,jh=new vt,ed=new vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),td=new vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function jm(){let n={enabled:!0,workingColorSpace:io,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Jt&&(s.r=Fs(s.r),s.g=Fs(s.g),s.b=Fs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Jt&&(s.r=fa(s.r),s.g=fa(s.g),s.b=fa(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Gs?so:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[io]:{primaries:e,whitePoint:i,transfer:so,toXYZ:ed,fromXYZ:td,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Xn},outputColorSpaceConfig:{drawingBufferColorSpace:Xn}},[Xn]:{primaries:e,whitePoint:i,transfer:Jt,toXYZ:ed,fromXYZ:td,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Xn}}}),n}var Bt=jm();function Fs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function fa(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Zr,fc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Zr===void 0&&(Zr=ro("canvas")),Zr.width=e.width,Zr.height=e.height;let s=Zr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Zr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ro("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Fs(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Fs(t[i]/255)*255):t[i]=Fs(t[i]);return{data:t,width:e.width,height:e.height}}else return _t("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Qm=0,ga=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Qm++}),this.uuid=mr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Qh(s[a].image)):r.push(Qh(s[a]))}else r=Qh(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Qh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?fc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(_t("Texture: Unable to serialize Texture."),{})}var e0=0,eu=new X,ci=class n extends gs{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ds,s=ds,r=li,a=Lr,o=is,l=Mi,c=n.DEFAULT_ANISOTROPY,h=Gs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:e0++}),this.uuid=mr(),this.name="",this.source=new ga(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ge(0,0),this.repeat=new ge(1,1),this.center=new ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new vt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(eu).x}get height(){return this.source.getSize(eu).y}get depth(){return this.source.getSize(eu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){_t(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){_t(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Yu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Os:e.x=e.x-Math.floor(e.x);break;case ds:e.x=e.x<0?0:1;break;case cc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Os:e.y=e.y-Math.floor(e.y);break;case ds:e.y=e.y<0?0:1;break;case cc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ci.DEFAULT_IMAGE=null;ci.DEFAULT_MAPPING=Yu;ci.DEFAULT_ANISOTROPY=1;var mf=class mf{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=It(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],m=l[9],x=l[2],p=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(m+p)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let D=(c+1)/2,E=(d+1)/2,R=(g+1)/2,v=(h+f)/4,_=(u+x)/4,S=(m+p)/4;return D>E&&D>R?D<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(D),s=v/i,r=_/i):E>R?E<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),i=v/s,r=S/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=_/r,s=S/r),this.set(i,s,r,t),this}let y=Math.sqrt((p-m)*(p-m)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(p-m)/y,this.y=(u-x)/y,this.z=(f-h)/y,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=It(this.x,e.x,t.x),this.y=It(this.y,e.y,t.y),this.z=It(this.z,e.z,t.z),this.w=It(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=It(this.x,e,t),this.y=It(this.y,e,t),this.z=It(this.z,e,t),this.w=It(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(It(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};mf.prototype.isVector4=!0;var rn=mf,dc=class extends gs{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:li,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new rn(0,0,e,t),this.scissorTest=!1,this.viewport=new rn(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new ci({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:li,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ga(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ri=class extends dc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},oo=class extends ci{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=ds,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var pc=class extends ci{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=ds,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Uc=class Uc{constructor(e,t,i,s,r,a,o,l,c,h,u,f,d,m,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,h,u,f,d,m,x,p)}set(e,t,i,s,r,a,o,l,c,h,u,f,d,m,x,p){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=m,g[11]=x,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Uc().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Jr.setFromMatrixColumn(e,0).length(),r=1/Jr.setFromMatrixColumn(e,1).length(),a=1/Jr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=a*h,d=a*u,m=o*h,x=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+m*c,t[5]=f-x*c,t[9]=-o*l,t[2]=x-f*c,t[6]=m+d*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,m=c*h,x=c*u;t[0]=f+x*o,t[4]=m*o-d,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=d*o-m,t[6]=x+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,m=c*h,x=c*u;t[0]=f-x*o,t[4]=-a*u,t[8]=m+d*o,t[1]=d+m*o,t[5]=a*h,t[9]=x-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*h,d=a*u,m=o*h,x=o*u;t[0]=l*h,t[4]=m*c-d,t[8]=f*c+x,t[1]=l*u,t[5]=x*c+f,t[9]=d*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,d=a*c,m=o*l,x=o*c;t[0]=l*h,t[4]=x-f*u,t[8]=m*u+d,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*u+m,t[10]=f-x*u}else if(e.order==="XZY"){let f=a*l,d=a*c,m=o*l,x=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+x,t[5]=a*h,t[9]=d*u-m,t[2]=m*u-d,t[6]=o*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(t0,e,n0)}lookAt(e,t,i){let s=this.elements;return wi.subVectors(e,t),wi.lengthSq()===0&&(wi.z=1),wi.normalize(),Ks.crossVectors(i,wi),Ks.lengthSq()===0&&(Math.abs(i.z)===1?wi.x+=1e-4:wi.z+=1e-4,wi.normalize(),Ks.crossVectors(i,wi)),Ks.normalize(),Ml.crossVectors(wi,Ks),s[0]=Ks.x,s[4]=Ml.x,s[8]=wi.x,s[1]=Ks.y,s[5]=Ml.y,s[9]=wi.y,s[2]=Ks.z,s[6]=Ml.z,s[10]=wi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],m=i[2],x=i[6],p=i[10],g=i[14],y=i[3],D=i[7],E=i[11],R=i[15],v=s[0],_=s[4],S=s[8],B=s[12],I=s[1],W=s[5],q=s[9],V=s[13],T=s[2],w=s[6],N=s[10],A=s[14],L=s[3],P=s[7],F=s[11],z=s[15];return r[0]=a*v+o*I+l*T+c*L,r[4]=a*_+o*W+l*w+c*P,r[8]=a*S+o*q+l*N+c*F,r[12]=a*B+o*V+l*A+c*z,r[1]=h*v+u*I+f*T+d*L,r[5]=h*_+u*W+f*w+d*P,r[9]=h*S+u*q+f*N+d*F,r[13]=h*B+u*V+f*A+d*z,r[2]=m*v+x*I+p*T+g*L,r[6]=m*_+x*W+p*w+g*P,r[10]=m*S+x*q+p*N+g*F,r[14]=m*B+x*V+p*A+g*z,r[3]=y*v+D*I+E*T+R*L,r[7]=y*_+D*W+E*w+R*P,r[11]=y*S+D*q+E*N+R*F,r[15]=y*B+D*V+E*A+R*z,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],m=e[3],x=e[7],p=e[11],g=e[15],y=l*d-c*f,D=o*d-c*u,E=o*f-l*u,R=a*d-c*h,v=a*f-l*h,_=a*u-o*h;return t*(x*y-p*D+g*E)-i*(m*y-p*R+g*v)+s*(m*D-x*R+g*_)-r*(m*E-x*v+p*_)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],m=e[12],x=e[13],p=e[14],g=e[15],y=t*o-i*a,D=t*l-s*a,E=t*c-r*a,R=i*l-s*o,v=i*c-r*o,_=s*c-r*l,S=h*x-u*m,B=h*p-f*m,I=h*g-d*m,W=u*p-f*x,q=u*g-d*x,V=f*g-d*p,T=y*V-D*q+E*W+R*I-v*B+_*S;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/T;return e[0]=(o*V-l*q+c*W)*w,e[1]=(s*q-i*V-r*W)*w,e[2]=(x*_-p*v+g*R)*w,e[3]=(f*v-u*_-d*R)*w,e[4]=(l*I-a*V-c*B)*w,e[5]=(t*V-s*I+r*B)*w,e[6]=(p*E-m*_-g*D)*w,e[7]=(h*_-f*E+d*D)*w,e[8]=(a*q-o*I+c*S)*w,e[9]=(i*I-t*q-r*S)*w,e[10]=(m*v-x*E+g*y)*w,e[11]=(u*E-h*v-d*y)*w,e[12]=(o*B-a*W-l*S)*w,e[13]=(t*W-i*B+s*S)*w,e[14]=(x*D-m*R-p*y)*w,e[15]=(h*R-u*D+f*y)*w,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,m=r*u,x=a*h,p=a*u,g=o*u,y=l*c,D=l*h,E=l*u,R=i.x,v=i.y,_=i.z;return s[0]=(1-(x+g))*R,s[1]=(d+E)*R,s[2]=(m-D)*R,s[3]=0,s[4]=(d-E)*v,s[5]=(1-(f+g))*v,s[6]=(p+y)*v,s[7]=0,s[8]=(m+D)*_,s[9]=(p-y)*_,s[10]=(1-(f+x))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Jr.set(s[0],s[1],s[2]).length(),o=Jr.set(s[4],s[5],s[6]).length(),l=Jr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),qi.copy(this);let c=1/a,h=1/o,u=1/l;return qi.elements[0]*=c,qi.elements[1]*=c,qi.elements[2]*=c,qi.elements[4]*=h,qi.elements[5]*=h,qi.elements[6]*=h,qi.elements[8]*=u,qi.elements[9]*=u,qi.elements[10]*=u,t.setFromRotationMatrix(qi),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=zi,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(i-s),f=(t+e)/(t-e),d=(i+s)/(i-s),m,x;if(l)m=r/(a-r),x=a*r/(a-r);else if(o===zi)m=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===pa)m=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=zi,l=!1){let c=this.elements,h=2/(t-e),u=2/(i-s),f=-(t+e)/(t-e),d=-(i+s)/(i-s),m,x;if(l)m=1/(a-r),x=a/(a-r);else if(o===zi)m=-2/(a-r),x=-(a+r)/(a-r);else if(o===pa)m=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Uc.prototype.isMatrix4=!0;var Ot=Uc,Jr=new X,qi=new Ot,t0=new X(0,0,0),n0=new X(1,1,1),Ks=new X,Ml=new X,wi=new X,nd=new Ot,id=new _s,xs=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(It(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-It(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(It(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-It(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(It(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-It(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:_t("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return nd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(nd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return id.setFromEuler(this),this.setFromQuaternion(id,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xs.DEFAULT_ORDER="XYZ";var _a=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},i0=0,sd=new X,$r=new _s,Is=new Ot,Sl=new X,Wa=new X,s0=new X,r0=new _s,rd=new X(1,0,0),ad=new X(0,1,0),od=new X(0,0,1),ld={type:"added"},a0={type:"removed"},Kr={type:"childadded",child:null},tu={type:"childremoved",child:null},nu=!0,iu=!0,en=class n extends gs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:i0++}),this.uuid=mr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new X,t=new xs,i=new _s,s=new X(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ot},normalMatrix:{value:new vt}}),this.matrix=new Ot,this.matrixWorld=new Ot,this.matrixAutoUpdate=nu,this.matrixWorldAutoUpdate=iu,this.matrixWorldNeedsUpdate=!1,this.layers=new _a,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return $r.setFromAxisAngle(e,t),this.quaternion.multiply($r),this}rotateOnWorldAxis(e,t){return $r.setFromAxisAngle(e,t),this.quaternion.premultiply($r),this}rotateX(e){return this.rotateOnAxis(rd,e)}rotateY(e){return this.rotateOnAxis(ad,e)}rotateZ(e){return this.rotateOnAxis(od,e)}translateOnAxis(e,t){return sd.copy(e).applyQuaternion(this.quaternion),this.position.add(sd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(rd,e)}translateY(e){return this.translateOnAxis(ad,e)}translateZ(e){return this.translateOnAxis(od,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Is.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Sl.copy(e):Sl.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Wa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Is.lookAt(Wa,Sl,this.up):Is.lookAt(Sl,Wa,this.up),this.quaternion.setFromRotationMatrix(Is),s&&(Is.extractRotation(s.matrixWorld),$r.setFromRotationMatrix(Is),this.quaternion.premultiply($r.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ft("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ld),Kr.child=e,this.dispatchEvent(Kr),Kr.child=null):ft("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(a0),tu.child=e,this.dispatchEvent(tu),tu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Is.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Is.multiply(e.parent.matrixWorld)),e.applyMatrix4(Is),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ld),Kr.child=e,this.dispatchEvent(Kr),Kr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wa,e,s0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wa,r0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),d=a(e.animations),m=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Hi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),nu}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Hi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),nu=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Hi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),iu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Hi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),iu=e}};en.DEFAULT_UP=new X(0,1,0);var we=class extends en{constructor(){super(),this.isGroup=!0,this.type="Group"}},o0={type:"move"},xa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new we,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new we,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new we,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let p=t.getJointPose(x,i),g=this._getHandJoint(c,x);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(o0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new we;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},bp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yi={h:0,s:0,l:0},vr={h:0,s:0,l:0};function su(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var yt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Xn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Bt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Bt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Bt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Bt.workingColorSpace){if(e=Km(e,1),t=It(t,0,1),i=It(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=su(a,r,e+1/3),this.g=su(a,r,e),this.b=su(a,r,e-1/3)}return Bt.colorSpaceToWorking(this,s),this}setStyle(e,t=Xn){function i(r){r!==void 0&&parseFloat(r)<1&&_t("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:_t("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);_t("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Xn){let i=bp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):_t("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Fs(e.r),this.g=Fs(e.g),this.b=Fs(e.b),this}copyLinearToSRGB(e){return this.r=fa(e.r),this.g=fa(e.g),this.b=fa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Xn){return Bt.workingToColorSpace(Qn.copy(this),e),Math.round(It(Qn.r*255,0,255))*65536+Math.round(It(Qn.g*255,0,255))*256+Math.round(It(Qn.b*255,0,255))}getHexString(e=Xn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Bt.workingColorSpace){Bt.workingToColorSpace(Qn.copy(this),t);let i=Qn.r,s=Qn.g,r=Qn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Bt.workingColorSpace){return Bt.workingToColorSpace(Qn.copy(this),t),e.r=Qn.r,e.g=Qn.g,e.b=Qn.b,e}getStyle(e=Xn){Bt.workingToColorSpace(Qn.copy(this),e);let t=Qn.r,i=Qn.g,s=Qn.b;return e!==Xn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Yi),this.setHSL(Yi.h+e,Yi.s+t,Yi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Yi),e.getHSL(vr),Yi.s===0&&(Yi.h=vr.h),vr.s===0&&(vr.h=Yi.h);let i=$h(Yi.h,vr.h,t),s=$h(Yi.s,vr.s,t),r=$h(Yi.l,vr.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qn=new yt;yt.NAMES=bp;var tr=class extends en{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xs,this.environmentIntensity=1,this.environmentRotation=new xs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Zi=new X,Ls=new X,ru=new X,Ds=new X,jr=new X,Qr=new X,cd=new X,au=new X,ou=new X,lu=new X,cu=new rn,hu=new rn,uu=new rn,ya=class n{constructor(e=new X,t=new X,i=new X){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Zi.subVectors(e,t),s.cross(Zi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Zi.subVectors(s,t),Ls.subVectors(i,t),ru.subVectors(e,t);let a=Zi.dot(Zi),o=Zi.dot(Ls),l=Zi.dot(ru),c=Ls.dot(Ls),h=Ls.dot(ru),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,m=(a*h-o*l)*f;return r.set(1-d-m,m,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Ds)===null?!1:Ds.x>=0&&Ds.y>=0&&Ds.x+Ds.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,Ds)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ds.x),l.addScaledVector(a,Ds.y),l.addScaledVector(o,Ds.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return cu.setScalar(0),hu.setScalar(0),uu.setScalar(0),cu.fromBufferAttribute(e,t),hu.fromBufferAttribute(e,i),uu.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(cu,r.x),a.addScaledVector(hu,r.y),a.addScaledVector(uu,r.z),a}static isFrontFacing(e,t,i,s){return Zi.subVectors(i,t),Ls.subVectors(e,t),Zi.cross(Ls).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Zi.subVectors(this.c,this.b),Ls.subVectors(this.a,this.b),Zi.cross(Ls).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;jr.subVectors(s,i),Qr.subVectors(r,i),au.subVectors(e,i);let l=jr.dot(au),c=Qr.dot(au);if(l<=0&&c<=0)return t.copy(i);ou.subVectors(e,s);let h=jr.dot(ou),u=Qr.dot(ou);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(i).addScaledVector(jr,a);lu.subVectors(e,r);let d=jr.dot(lu),m=Qr.dot(lu);if(m>=0&&d<=m)return t.copy(r);let x=d*c-l*m;if(x<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(i).addScaledVector(Qr,o);let p=h*m-d*u;if(p<=0&&u-h>=0&&d-m>=0)return cd.subVectors(r,s),o=(u-h)/(u-h+(d-m)),t.copy(s).addScaledVector(cd,o);let g=1/(p+x+f);return a=x*g,o=f*g,t.copy(i).addScaledVector(jr,a).addScaledVector(Qr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ys=class{constructor(e=new X(1/0,1/0,1/0),t=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ji.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ji.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ji.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ji):Ji.fromBufferAttribute(r,a),Ji.applyMatrix4(e.matrixWorld),this.expandByPoint(Ji);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),bl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),bl.copy(i.boundingBox)),bl.applyMatrix4(e.matrixWorld),this.union(bl)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Ji),Ji.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Xa),El.subVectors(this.max,Xa),ea.subVectors(e.a,Xa),ta.subVectors(e.b,Xa),na.subVectors(e.c,Xa),!fu(l0,ea,ta,na,El)))return!1;js.subVectors(ta,ea),Qs.subVectors(na,ta),Mr.subVectors(ea,na);let t=[0,-js.z,js.y,0,-Qs.z,Qs.y,0,-Mr.z,Mr.y,js.z,0,-js.x,Qs.z,0,-Qs.x,Mr.z,0,-Mr.x,-js.y,js.x,0,-Qs.y,Qs.x,0,-Mr.y,Mr.x,0];return fu(t,ea,ta,na,El)?(Tl.crossVectors(js,Qs),t=[Tl.x,Tl.y,Tl.z],fu(t,ea,ta,na,El)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ji).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ji).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ns[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ns[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ns[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ns[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ns[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ns[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ns[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ns[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ns),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ns=[new X,new X,new X,new X,new X,new X,new X,new X],Ji=new X,bl=new ys,ea=new X,ta=new X,na=new X,js=new X,Qs=new X,Mr=new X,Xa=new X,El=new X,Tl=new X,Sr=new X,l0=[1,0,0,0,1,0,0,0,1];function fu(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Sr.fromArray(n,r);let o=s.x*Math.abs(Sr.x)+s.y*Math.abs(Sr.y)+s.z*Math.abs(Sr.z),l=e.dot(Sr),c=t.dot(Sr),h=i.dot(Sr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var An=new X,wl=new ge,c0=0,ei=class extends gs{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:c0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=rf,this.updateRanges=[],this.gpuType=Ii,this.version=0,this._normalizationScale=e!==void 0?Sh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)wl.fromBufferAttribute(this,t),wl.applyMatrix3(e),this.setXY(t,wl.x,wl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)An.fromBufferAttribute(this,t),An.applyMatrix3(e),this.setXYZ(t,An.x,An.y,An.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)An.fromBufferAttribute(this,t),An.applyMatrix4(e),this.setXYZ(t,An.x,An.y,An.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)An.fromBufferAttribute(this,t),An.applyNormalMatrix(e),this.setXYZ(t,An.x,An.y,An.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)An.fromBufferAttribute(this,t),An.transformDirection(e),this.setXYZ(t,An.x,An.y,An.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Mp(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Sp(e,this.array)}};var lo=class extends ei{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var co=class extends ei{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var bt=class extends ei{constructor(e,t,i){super(new Float32Array(e),t,i)}},h0=new ys,qa=new X,du=new X,Ki=class{constructor(e=new X,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):h0.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;qa.subVectors(e,this.center);let t=qa.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(qa,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(du.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(qa.copy(e.center).add(du)),this.expandByPoint(qa.copy(e.center).sub(du))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},u0=0,Bi=new Ot,pu=new en,ia=new X,Ai=new ys,Ya=new ys,us=new X,Al=new X,Rl=new X,an=class n extends gs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:u0++}),this.uuid=mr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Zm(e)?co:lo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new vt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Bi.makeRotationFromQuaternion(e),this.applyMatrix4(Bi),this}rotateX(e){return Bi.makeRotationX(e),this.applyMatrix4(Bi),this}rotateY(e){return Bi.makeRotationY(e),this.applyMatrix4(Bi),this}rotateZ(e){return Bi.makeRotationZ(e),this.applyMatrix4(Bi),this}translate(e,t,i){return Bi.makeTranslation(e,t,i),this.applyMatrix4(Bi),this}scale(e,t,i){return Bi.makeScale(e,t,i),this.applyMatrix4(Bi),this}lookAt(e){return pu.lookAt(e),pu.updateMatrix(),this.applyMatrix4(pu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ia).negate(),this.translate(ia.x,ia.y,ia.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new bt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&_t("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ys);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ft("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Ai.setFromBufferAttribute(r),this.morphTargetsRelative?(Al.addVectors(this.boundingBox.min,Ai.min),Rl.addVectors(this.boundingBox.max,Ai.max),this.boundingBox.expandByPoint(Al),this.boundingBox.expandByPoint(Rl)):(this.boundingBox.expandByPoint(Ai.min),this.boundingBox.expandByPoint(Ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ft('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ki);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ft("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(e){let i=this.boundingSphere.center;if(Ai.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ya.setFromBufferAttribute(o),this.morphTargetsRelative?(Al.addVectors(Ai.min,Ya.min),Rl.addVectors(Ai.max,Ya.max),Ai.expandByPoint(Al),Ai.expandByPoint(Rl)):(Ai.expandByPoint(Ya.min),Ai.expandByPoint(Ya.max))}Ai.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)us.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(us));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)us.fromBufferAttribute(o,c),l&&(ia.fromBufferAttribute(e,c),us.add(ia)),s=Math.max(s,i.distanceToSquared(us))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ft('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ft("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new ei(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let B=0;B<i.count;B++)o[B]=new X,l[B]=new X;let h=new X,u=new X,f=new X,d=new ge,m=new ge,x=new ge,p=new X,g=new X;function y(B,I,W){c[B]=c[I]=c[W]=1,h.fromBufferAttribute(i,B),u.fromBufferAttribute(i,I),f.fromBufferAttribute(i,W),d.fromBufferAttribute(r,B),m.fromBufferAttribute(r,I),x.fromBufferAttribute(r,W),u.sub(h),f.sub(h),m.sub(d),x.sub(d);let q=1/(m.x*x.y-x.x*m.y);isFinite(q)&&(p.copy(u).multiplyScalar(x.y).addScaledVector(f,-m.y).multiplyScalar(q),g.copy(f).multiplyScalar(m.x).addScaledVector(u,-x.x).multiplyScalar(q),o[B].add(p),o[I].add(p),o[W].add(p),l[B].add(g),l[I].add(g),l[W].add(g))}let D=this.groups;D.length===0&&(D=[{start:0,count:e.count}]);for(let B=0,I=D.length;B<I;++B){let W=D[B],q=W.start,V=W.count;for(let T=q,w=Math.min(e.count,q+V);T<w;T+=3)y(e.getX(T+0),e.getX(T+1),e.getX(T+2))}let E=new X,R=new X,v=new X,_=new X;function S(B){v.fromBufferAttribute(s,B),_.copy(v);let I=o[B];E.copy(I),E.sub(v.multiplyScalar(v.dot(I))).normalize(),E.lengthSq()===0&&(Math.abs(_.x)<.9?E.set(1,0,0):E.set(0,1,0),E.crossVectors(_,E).normalize()),R.crossVectors(_,I);let q=R.dot(l[B])<0?-1:1;a.setXYZW(B,E.x,E.y,E.z,q)}for(let B=0,I=i.count;B<I;++B)c[B]&&S(B);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new ei(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new X,r=new X,a=new X,o=new X,l=new X,c=new X,h=new X,u=new X;if(e)for(let f=0,d=e.count;f<d;f+=3){let m=e.getX(f+0),x=e.getX(f+1),p=e.getX(f+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,p),o.add(h),l.add(h),c.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)us.fromBufferAttribute(e,t),us.normalize(),e.setXYZ(t,us.x,us.y,us.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,m=0;for(let x=0,p=l.length;x<p;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*h;for(let g=0;g<h;g++)f[m++]=c[d++]}return new ei(f,h,u)}if(this.index===null)return _t("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,i);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},mc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=rf,this.updateRanges=[],this.version=0,this.uuid=mr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=hd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=hd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function hd(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=mr()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var oi=new X,ho=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?Sh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)oi.fromBufferAttribute(this,t),oi.applyMatrix4(e),this.setXYZ(t,oi.x,oi.y,oi.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)oi.fromBufferAttribute(this,t),oi.applyNormalMatrix(e),this.setXYZ(t,oi.x,oi.y,oi.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)oi.fromBufferAttribute(this,t),oi.transformDirection(e),this.setXYZ(t,oi.x,oi.y,oi.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){ao("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new ei(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ao("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Mp(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Sp(e,this.data.array)}},mu=new X,f0=new X,d0=new vt,$i=class{constructor(e=new X(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=mu.subVectors(i,t).cross(f0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(mu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||d0.getNormalMatrix(e),s=this.coplanarPoint(mu).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},p0=0,ji=class extends gs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:p0++}),this.uuid=mr(),this.name="",this.type="Material",this.blending=fr,this.side=ur,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zu,this.blendDst=Hu,this.blendEquation=Ir,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new yt(0,0,0),this.blendAlpha=0,this.depthFunc=da,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=up,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=tc,this.stencilZFail=tc,this.stencilZPass=tc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){_t(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){_t(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new yt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new $i().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ge().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ge().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},va=class extends ji{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new yt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},sa,Za=new X,ra=new X,aa=new X,oa=new ge,Ja=new ge,Ep=new Ot,Cl=new X,$a=new X,Pl=new X,ud=new ge,gu=new ge,fd=new ge,uo=class extends en{constructor(e=new va){if(super(),this.isSprite=!0,this.type="Sprite",sa===void 0){sa=new an;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new mc(t,5);sa.setIndex([0,1,2,0,2,3]),sa.setAttribute("position",new ho(i,3,0,!1)),sa.setAttribute("uv",new ho(i,2,3,!1))}this.geometry=sa,this.material=e,this.center=new ge(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&ft('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ra.setFromMatrixScale(this.matrixWorld),Ep.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),aa.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ra.multiplyScalar(-aa.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;Il(Cl.set(-.5,-.5,0),aa,a,ra,s,r),Il($a.set(.5,-.5,0),aa,a,ra,s,r),Il(Pl.set(.5,.5,0),aa,a,ra,s,r),ud.set(0,0),gu.set(1,0),fd.set(1,1);let o=e.ray.intersectTriangle(Cl,$a,Pl,!1,Za);if(o===null&&(Il($a.set(-.5,.5,0),aa,a,ra,s,r),gu.set(0,1),o=e.ray.intersectTriangle(Cl,Pl,$a,!1,Za),o===null))return;let l=e.ray.origin.distanceTo(Za);l<e.near||l>e.far||t.push({distance:l,point:Za.clone(),uv:ya.getInterpolation(Za,Cl,$a,Pl,ud,gu,fd,new ge),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function Il(n,e,t,i,s,r){oa.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Ja.x=r*oa.x-s*oa.y,Ja.y=s*oa.x+r*oa.y):Ja.copy(oa),n.copy(e),n.x+=Ja.x,n.y+=Ja.y,n.applyMatrix4(Ep)}var Us=new X,_u=new X,Ll=new X,Dl=new X,Ma=class{constructor(e=new X,t=new X(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Us)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Us.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Us.copy(this.origin).addScaledVector(this.direction,t),Us.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){_u.copy(e).add(t).multiplyScalar(.5),Ll.copy(t).sub(e).normalize(),Dl.copy(this.origin).sub(_u);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Ll),o=Dl.dot(this.direction),l=-Dl.dot(Ll),c=Dl.lengthSq(),h=Math.abs(1-a*a),u,f,d,m;if(h>0)if(u=a*l-o,f=a*o-l,m=r*h,u>=0)if(f>=-m)if(f<=m){let x=1/h;u*=x,f*=x,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(_u).addScaledVector(Ll,f),d}intersectSphere(e,t){if(e.radius<0)return null;Us.subVectors(e.center,this.origin);let i=Us.dot(this.direction),s=Us.dot(Us)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Us)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,f=e.y-a.y,d=e.z-a.z,m=t.x-a.x,x=t.y-a.y,p=t.z-a.z,g=i.x-a.x,y=i.y-a.y,D=i.z-a.z,E=Math.abs(l),R=Math.abs(c),v=Math.abs(h),_,S,B,I,W,q,V,T,w,N,A,L;if(E>=R&&E>=v?(B=l,q=u,w=m,L=g,l>=0?(_=c,S=h,I=f,W=d,V=x,T=p,N=y,A=D):(_=h,S=c,I=d,W=f,V=p,T=x,N=D,A=y)):R>=v?(B=c,q=f,w=x,L=y,c>=0?(_=h,S=l,I=d,W=u,V=p,T=m,N=D,A=g):(_=l,S=h,I=u,W=d,V=m,T=p,N=g,A=D)):(B=h,q=d,w=p,L=D,h>=0?(_=l,S=c,I=u,W=f,V=m,T=x,N=g,A=y):(_=c,S=l,I=f,W=u,V=x,T=m,N=y,A=g)),B===0)return null;let P=_/B,F=S/B,z=1/B,Q=I-P*q,te=W-F*q,O=V-P*w,J=T-F*w,ae=N-P*L,ce=A-F*L,oe=ae*J-ce*O,Re=Q*ce-te*ae,Ve=O*te-J*Q;if(s){if(oe<0||Re<0||Ve<0)return null}else if((oe<0||Re<0||Ve<0)&&(oe>0||Re>0||Ve>0))return null;let Ee=oe+Re+Ve;if(Ee===0)return null;let Ye=z*(oe*q+Re*w+Ve*L);return(Ee>0?Ye<0:Ye>0)?null:this.at(Ye/Ee,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},En=class extends ji{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xs,this.combine=Fc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},dd=new Ot,br=new Ma,Nl=new Ki,pd=new X,Ul=new X,Fl=new X,Ol=new X,md=new X,gd=new X,_d=new X,Bl=new ge,zl=new ge,Hl=new ge,xu=new rn,Gl=new rn,xd=new X,Vl=new X,pn=class extends en{constructor(e=new an,t=new En){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){Gl.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(xu.fromBufferAttribute(a[c],t),o?Gl.addScaledVector(xu,u):Gl.addScaledVector(xu.sub(i),u))}i.add(Gl)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Nl.copy(i.boundingSphere),Nl.applyMatrix4(r),br.copy(e.ray).recast(e.near),!(Nl.containsPoint(br.origin)===!1&&(br.intersectSphere(Nl,pd)===null||br.origin.distanceToSquared(pd)>(e.far-e.near)**2))&&(dd.copy(r).invert(),br.copy(e.ray).applyMatrix4(dd),!(i.boundingBox!==null&&br.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,br)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=f.length;m<x;m++){let p=f[m],g=a[p.materialIndex],y=Math.max(p.start,d.start),D=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let E=y,R=D;E<R;E+=3){let v=o.getX(E),_=o.getX(E+1),S=o.getX(E+2);s=kl(this,g,e,i,c,h,u,v,_,S),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let p=m,g=x;p<g;p+=3){let y=o.getX(p),D=o.getX(p+1),E=o.getX(p+2);s=kl(this,a,e,i,c,h,u,y,D,E),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,x=f.length;m<x;m++){let p=f[m],g=a[p.materialIndex],y=Math.max(p.start,d.start),D=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let E=y,R=D;E<R;E+=3){let v=E,_=E+1,S=E+2;s=kl(this,g,e,i,c,h,u,v,_,S),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let p=m,g=x;p<g;p+=3){let y=p,D=p+1,E=p+2;s=kl(this,a,e,i,c,h,u,y,D,E),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function m0(n,e,t,i,s,r,a,o){let l;if(e.side===Jn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===ur,o),l===null)return null;Vl.copy(o),Vl.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Vl);return c<t.near||c>t.far?null:{distance:c,point:Vl.clone(),object:n}}function kl(n,e,t,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,Ul),n.getVertexAttribute("position",l,Fl),n.getVertexAttribute("position",c,Ol);let h=m0(n,e,t,i,Ul,Fl,Ol,xd);if(h){let u=new X;ya.getBarycoord(xd,Ul,Fl,Ol,u),s&&(n.getVertexAttribute("uv",o,Bl),n.getVertexAttribute("uv",l,zl),n.getVertexAttribute("uv",c,Hl),h.uv=new ge().addScaledVector(Bl,u.x).addScaledVector(zl,u.y).addScaledVector(Hl,u.z)),r&&(n.getVertexAttribute("uv1",o,Bl),n.getVertexAttribute("uv1",l,zl),n.getVertexAttribute("uv1",c,Hl),h.uv1=new ge().addScaledVector(Bl,u.x).addScaledVector(zl,u.y).addScaledVector(Hl,u.z)),a&&(n.getVertexAttribute("normal",o,md),n.getVertexAttribute("normal",l,gd),n.getVertexAttribute("normal",c,_d),h.normal=new X().addScaledVector(md,u.x).addScaledVector(gd,u.y).addScaledVector(_d,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new X,materialIndex:0};ya.getNormal(Ul,Fl,Ol,f.normal),h.face=f,h.barycoord=u}return h}var fo=class extends ci{constructor(e=null,t=1,i=1,s,r,a,o,l,c=xn,h=xn,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var po=class extends ei{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},la=new Ot,yd=new Ot,Wl=[],vd=new ys,g0=new Ot,Ka=new pn,ja=new Ki,hi=class extends pn{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new po(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,g0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ys),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,la),vd.copy(e.boundingBox).applyMatrix4(la),this.boundingBox.union(vd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ki),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,la),ja.copy(e.boundingSphere).applyMatrix4(la),this.boundingSphere.union(ja)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Ka.geometry=this.geometry,Ka.material=this.material,Ka.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ja.copy(this.boundingSphere),ja.applyMatrix4(i),e.ray.intersectsSphere(ja)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,la),yd.multiplyMatrices(i,la),Ka.matrixWorld=yd,Ka.raycast(e,Wl);for(let a=0,o=Wl.length;a<o;a++){let l=Wl[a];l.instanceId=r,l.object=this,t.push(l)}Wl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new po(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new fo(new Float32Array(s*this.count),s,this.count,Gc,Ii));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Er=new Ki,_0=new ge(.5,.5),Xl=new X,nr=class{constructor(e=new $i,t=new $i,i=new $i,s=new $i,r=new $i,a=new $i){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=zi,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],m=r[8],x=r[9],p=r[10],g=r[11],y=r[12],D=r[13],E=r[14],R=r[15];if(s[0].setComponents(c-a,d-h,g-m,R-y).normalize(),s[1].setComponents(c+a,d+h,g+m,R+y).normalize(),s[2].setComponents(c+o,d+u,g+x,R+D).normalize(),s[3].setComponents(c-o,d-u,g-x,R-D).normalize(),i)s[4].setComponents(l,f,p,E).normalize(),s[5].setComponents(c-l,d-f,g-p,R-E).normalize();else if(s[4].setComponents(c-l,d-f,g-p,R-E).normalize(),t===zi)s[5].setComponents(c+l,d+f,g+p,R+E).normalize();else if(t===pa)s[5].setComponents(l,f,p,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Er.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Er.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Er)}intersectsSprite(e){Er.center.set(0,0,0);let t=_0.distanceTo(e.center);return Er.radius=.7071067811865476+t,Er.applyMatrix4(e.matrixWorld),this.intersectsSphere(Er)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Xl.x=s.normal.x>0?e.max.x:e.min.x,Xl.y=s.normal.y>0?e.max.y:e.min.y,Xl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Xl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Md=new Ot,gc=class n{constructor(){this.coordinateSystem=zi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Md.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new nr),i[s].setFromProjectionMatrix(Md,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new nr),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var ir=class extends ji{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new yt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Sd=new Ot,Au=new Ma,ql=new Ki,Yl=new X,Tr=class extends en{constructor(e=new an,t=new ir){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ql.copy(i.boundingSphere),ql.applyMatrix4(s),ql.radius+=r,e.ray.intersectsSphere(ql)===!1)return;Sd.copy(s).invert(),Au.copy(e.ray).applyMatrix4(Sd);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let m=f,x=d;m<x;m++){let p=c.getX(m);Yl.fromBufferAttribute(u,p),bd(Yl,p,l,s,e,t,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let m=f,x=d;m<x;m++)Yl.fromBufferAttribute(u,m),bd(Yl,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function bd(n,e,t,i,s,r,a){let o=Au.distanceSqToPoint(n);if(o<t){let l=new X;Au.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var mo=class extends ci{constructor(e=[],t=Hs,i,s,r,a,o,l,c,h){super(e,t,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},wr=class extends ci{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Bs=class extends ci{constructor(e,t,i=ts,s,r,a,o=xn,l=xn,c,h=ms,u=1){if(h!==ms&&h!==Ss)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ga(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},go=class extends Bs{constructor(e,t=ts,i=Hs,s,r,a=xn,o=xn,l,c=ms){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,i,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},_o=class extends ci{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Cn=class n extends an{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,i,t,e,a,r,0),m("z","y","x",1,-1,i,t,-e,a,r,1),m("x","z","y",1,1,e,i,t,s,a,2),m("x","z","y",1,-1,e,i,-t,s,a,3),m("x","y","z",1,-1,e,t,i,s,r,4),m("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new bt(c,3)),this.setAttribute("normal",new bt(h,3)),this.setAttribute("uv",new bt(u,2));function m(x,p,g,y,D,E,R,v,_,S,B){let I=E/_,W=R/S,q=E/2,V=R/2,T=v/2,w=_+1,N=S+1,A=0,L=0,P=new X;for(let F=0;F<N;F++){let z=F*W-V;for(let Q=0;Q<w;Q++){let te=Q*I-q;P[x]=te*y,P[p]=z*D,P[g]=T,c.push(P.x,P.y,P.z),P[x]=0,P[p]=0,P[g]=v>0?1:-1,h.push(P.x,P.y,P.z),u.push(Q/_),u.push(1-F/S),A+=1}}for(let F=0;F<S;F++)for(let z=0;z<_;z++){let Q=f+z+w*F,te=f+z+w*(F+1),O=f+(z+1)+w*(F+1),J=f+(z+1)+w*F;l.push(Q,te,J),l.push(te,O,J),L+=6}o.addGroup(d,L,B),d+=L,f+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},sr=class n extends an{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=t/2,u=Math.PI/2*e,f=t,d=2*u+f,m=i*2+r,x=s+1,p=new X,g=new X;for(let y=0;y<=m;y++){let D=0,E=0,R=0,v=0;if(y<=i){let B=y/i,I=B*Math.PI/2;E=-h-e*Math.cos(I),R=e*Math.sin(I),v=-e*Math.cos(I),D=B*u}else if(y<=i+r){let B=(y-i)/r;E=-h+B*t,R=e,v=0,D=u+B*f}else{let B=(y-i-r)/i,I=B*Math.PI/2;E=h+e*Math.sin(I),R=e*Math.cos(I),v=e*Math.sin(I),D=u+f+B*u}let _=Math.max(0,Math.min(1,D/d)),S=0;y===0?S=-.5/s:y===m&&(S=.5/s);for(let B=0;B<=s;B++){let I=B/s,W=I*Math.PI*2,q=Math.sin(W),V=Math.cos(W);g.x=-R*V,g.y=E,g.z=R*q,o.push(g.x,g.y,g.z),p.set(-R*V,v,R*q),p.normalize(),l.push(p.x,p.y,p.z),c.push(I+S,_)}if(y>0){let B=(y-1)*x;for(let I=0;I<s;I++){let W=B+I,q=B+I+1,V=y*x+I,T=y*x+I+1;a.push(W,q,V),a.push(q,T,V)}}}this.setIndex(a),this.setAttribute("position",new bt(o,3)),this.setAttribute("normal",new bt(l,3)),this.setAttribute("uv",new bt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Sa=class n extends an{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new X,h=new ge;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=i+u/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/e+1)/2,h.y=(a[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new bt(a,3)),this.setAttribute("normal",new bt(o,3)),this.setAttribute("uv",new bt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Yn=class n extends an{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],m=0,x=[],p=i/2,g=0;y(),a===!1&&(e>0&&D(!0),t>0&&D(!1)),this.setIndex(h),this.setAttribute("position",new bt(u,3)),this.setAttribute("normal",new bt(f,3)),this.setAttribute("uv",new bt(d,2));function y(){let E=new X,R=new X,v=0,_=(t-e)/i;for(let S=0;S<=r;S++){let B=[],I=S/r,W=I*(t-e)+e;for(let q=0;q<=s;q++){let V=q/s,T=V*l+o,w=Math.sin(T),N=Math.cos(T);R.x=W*w,R.y=-I*i+p,R.z=W*N,u.push(R.x,R.y,R.z),E.set(w,_,N).normalize(),f.push(E.x,E.y,E.z),d.push(V,1-I),B.push(m++)}x.push(B)}for(let S=0;S<s;S++)for(let B=0;B<r;B++){let I=x[B][S],W=x[B+1][S],q=x[B+1][S+1],V=x[B][S+1];(e>0||B!==0)&&(h.push(I,W,V),v+=3),(t>0||B!==r-1)&&(h.push(W,q,V),v+=3)}c.addGroup(g,v,0),g+=v}function D(E){let R=m,v=new ge,_=new X,S=0,B=E===!0?e:t,I=E===!0?1:-1;for(let q=1;q<=s;q++)u.push(0,p*I,0),f.push(0,I,0),d.push(.5,.5),m++;let W=m;for(let q=0;q<=s;q++){let T=q/s*l+o,w=Math.cos(T),N=Math.sin(T);_.x=B*N,_.y=p*I,_.z=B*w,u.push(_.x,_.y,_.z),f.push(0,I,0),v.x=w*.5+.5,v.y=N*.5*I+.5,d.push(v.x,v.y),m++}for(let q=0;q<s;q++){let V=R+q,T=W+q;E===!0?h.push(T,T+1,V):h.push(T+1,T,V),S+=3}c.addGroup(g,S,E===!0?1:2),g+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Pn=class n extends Yn{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ci=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){_t("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],f=i[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new ge:new X);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new X,s=[],r=[],a=[],o=new X,l=new Ot;for(let d=0;d<=e;d++){let m=d/e;s[d]=this.getTangentAt(m,new X)}r[0]=new X,a[0]=new X;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(It(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,m))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(It(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ba=class extends Ci{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ge){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},_c=class extends ba{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function of(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var Ed=new X,Td=new X,yu=new of,vu=new of,Mu=new of,ui=class extends Ci{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new X){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Td.subVectors(s[0],s[1]).add(s[0]),c=Td);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Ed.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ed),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),m<1e-4&&(m=x),p<1e-4&&(p=x),yu.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,m,x,p),vu.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,m,x,p),Mu.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,m,x,p)}else this.curveType==="catmullrom"&&(yu.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),vu.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Mu.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(yu.calc(l),vu.calc(l),Mu.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new X().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function wd(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function x0(n,e){let t=1-n;return t*t*e}function y0(n,e){return 2*(1-n)*n*e}function v0(n,e){return n*n*e}function eo(n,e,t,i){return x0(n,e)+y0(n,t)+v0(n,i)}function M0(n,e){let t=1-n;return t*t*t*e}function S0(n,e){let t=1-n;return 3*t*t*n*e}function b0(n,e){return 3*(1-n)*n*n*e}function E0(n,e){return n*n*n*e}function to(n,e,t,i,s){return M0(n,e)+S0(n,t)+b0(n,i)+E0(n,s)}var xo=class extends Ci{constructor(e=new ge,t=new ge,i=new ge,s=new ge){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new ge){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(to(e,s.x,r.x,a.x,o.x),to(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},xc=class extends Ci{constructor(e=new X,t=new X,i=new X,s=new X){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new X){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(to(e,s.x,r.x,a.x,o.x),to(e,s.y,r.y,a.y,o.y),to(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},yo=class extends Ci{constructor(e=new ge,t=new ge){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ge){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ge){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ea=class extends Ci{constructor(e=new X,t=new X){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new X){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new X){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vo=class extends Ci{constructor(e=new ge,t=new ge,i=new ge){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ge){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(eo(e,s.x,r.x,a.x),eo(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Mo=class extends Ci{constructor(e=new X,t=new X,i=new X){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new X){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(eo(e,s.x,r.x,a.x),eo(e,s.y,r.y,a.y),eo(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},rr=class extends Ci{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ge){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(wd(o,l.x,c.x,h.x,u.x),wd(o,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new ge().fromArray(s))}return this}},yc=Object.freeze({__proto__:null,ArcCurve:_c,CatmullRomCurve3:ui,CubicBezierCurve:xo,CubicBezierCurve3:xc,EllipseCurve:ba,LineCurve:yo,LineCurve3:Ea,QuadraticBezierCurve:vo,QuadraticBezierCurve3:Mo,SplineCurve:rr}),vc=class extends Ci{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new yc[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new yc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Qi=class extends vc{constructor(e){super(),this.type="Path",this.currentPoint=new ge,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new yo(this.currentPoint.clone(),new ge(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new vo(this.currentPoint.clone(),new ge(e,t),new ge(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new xo(this.currentPoint.clone(),new ge(e,t),new ge(i,s),new ge(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new rr(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let c=new ba(e,t,i,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},xi=class extends Qi{constructor(e){super(e),this.uuid=mr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Qi().fromJSON(s))}return this}};function T0(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=Tp(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=P0(n,e,r,t)),n.length>80*t){o=n[0],l=n[1];let h=o,u=l;for(let f=t;f<s;f+=t){let d=n[f],m=n[f+1];d<o&&(o=d),m<l&&(l=m),d>h&&(h=d),m>u&&(u=m)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return So(r,a,t,o,l,c,0),a}function Tp(n,e,t,i,s){let r;if(s===G0(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=Ad(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=Ad(a/i|0,n[a],n[a+1],r);return r&&Ta(r,r.next)&&(Eo(r),r=r.next),r}function Ar(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Ta(t,t.next)||_n(t.prev,t,t.next)===0)){if(Eo(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function So(n,e,t,i,s,r,a){if(!n)return;!a&&r&&U0(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?A0(n,i,s,r):w0(n)){e.push(l.i,n.i,c.i),Eo(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=R0(Ar(n),e),So(n,e,t,i,s,r,2)):a===2&&C0(n,e,t,i,s,r):So(Ar(n),e,t,i,s,r,1);break}}}function w0(n){let e=n.prev,t=n,i=n.next;if(_n(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,h=Math.min(s,r,a),u=Math.min(o,l,c),f=Math.max(s,r,a),d=Math.max(o,l,c),m=i.next;for(;m!==e;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&Qa(s,o,r,l,a,c,m.x,m.y)&&_n(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function A0(n,e,t,i){let s=n.prev,r=n,a=n.next;if(_n(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,f=a.y,d=Math.min(o,l,c),m=Math.min(h,u,f),x=Math.max(o,l,c),p=Math.max(h,u,f),g=Ru(d,m,e,t,i),y=Ru(x,p,e,t,i),D=n.prevZ,E=n.nextZ;for(;D&&D.z>=g&&E&&E.z<=y;){if(D.x>=d&&D.x<=x&&D.y>=m&&D.y<=p&&D!==s&&D!==a&&Qa(o,h,l,u,c,f,D.x,D.y)&&_n(D.prev,D,D.next)>=0||(D=D.prevZ,E.x>=d&&E.x<=x&&E.y>=m&&E.y<=p&&E!==s&&E!==a&&Qa(o,h,l,u,c,f,E.x,E.y)&&_n(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;D&&D.z>=g;){if(D.x>=d&&D.x<=x&&D.y>=m&&D.y<=p&&D!==s&&D!==a&&Qa(o,h,l,u,c,f,D.x,D.y)&&_n(D.prev,D,D.next)>=0)return!1;D=D.prevZ}for(;E&&E.z<=y;){if(E.x>=d&&E.x<=x&&E.y>=m&&E.y<=p&&E!==s&&E!==a&&Qa(o,h,l,u,c,f,E.x,E.y)&&_n(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function R0(n,e){let t=n;do{let i=t.prev,s=t.next.next;!Ta(i,s)&&Ap(i,t,t.next,s)&&bo(i,s)&&bo(s,i)&&(e.push(i.i,t.i,s.i),Eo(t),Eo(t.next),t=n=s),t=t.next}while(t!==n);return Ar(t)}function C0(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&B0(a,o)){let l=Rp(a,o);a=Ar(a,a.next),l=Ar(l,l.next),So(a,e,t,i,s,r,0),So(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function P0(n,e,t,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,c=Tp(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(O0(c))}s.sort(I0);for(let r=0;r<s.length;r++)t=L0(s[r],t);return t}function I0(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function L0(n,e){let t=D0(n,e);if(!t)return e;let i=Rp(t,n);return Ar(i,i.next),Ar(t,t.next)}function D0(n,e){let t=e,i=n.x,s=n.y,r=-1/0,a;if(Ta(n,t))return t;do{if(Ta(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&wp(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){let u=Math.abs(s-t.y)/(i-t.x);bo(t,n)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&N0(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function N0(n,e){return _n(n.prev,n,e.prev)<0&&_n(e.next,n,n.next)<0}function U0(n,e,t,i){let s=n;do s.z===0&&(s.z=Ru(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,F0(s)}function F0(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function Ru(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function O0(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function wp(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function Qa(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&wp(n,e,t,i,s,r,a,o)}function B0(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!z0(n,e)&&(bo(n,e)&&bo(e,n)&&H0(n,e)&&(_n(n.prev,n,e.prev)||_n(n,e.prev,e))||Ta(n,e)&&_n(n.prev,n,n.next)>0&&_n(e.prev,e,e.next)>0)}function _n(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Ta(n,e){return n.x===e.x&&n.y===e.y}function Ap(n,e,t,i){let s=Jl(_n(n,e,t)),r=Jl(_n(n,e,i)),a=Jl(_n(t,i,n)),o=Jl(_n(t,i,e));return!!(s!==r&&a!==o||s===0&&Zl(n,t,e)||r===0&&Zl(n,i,e)||a===0&&Zl(t,n,i)||o===0&&Zl(t,e,i))}function Zl(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Jl(n){return n>0?1:n<0?-1:0}function z0(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Ap(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function bo(n,e){return _n(n.prev,n,n.next)<0?_n(n,e,n.next)>=0&&_n(n,n.prev,e)>=0:_n(n,e,n.prev)<0||_n(n,n.next,e)<0}function H0(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Rp(n,e){let t=Cu(n.i,n.x,n.y),i=Cu(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Ad(n,e,t,i){let s=Cu(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Eo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Cu(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function G0(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Pu=class{static triangulate(e,t,i=2){return T0(e,t,i)}},ps=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Rd(e),Cd(i,e);let a=e.length;t.forEach(Rd);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Cd(i,t[l]);let o=Pu.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Rd(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Cd(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var ar=class n extends an{constructor(e=new xi([new ge(.5,.5),new ge(-.5,.5),new ge(-.5,-.5),new ge(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new bt(s,3)),this.setAttribute("uv",new bt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:V0,D,E=!1,R,v,_,S;if(g){D=g.getSpacedPoints(h),E=!0,f=!1;let j=g.isCatmullRomCurve3?g.closed:!1;R=g.computeFrenetFrames(h,j),v=new X,_=new X,S=new X}f||(p=0,d=0,m=0,x=0);let B=o.extractPoints(c),I=B.shape,W=B.holes;!ps.isClockWise(I)&&(I=I.reverse());for(let j=0,me=W.length;j<me;j++){let pe=W[j];ps.isClockWise(pe)&&(W[j]=pe.reverse())}function V(j){let pe=10000000000000001e-36,ze=j[0];for(let Ie=1;Ie<=j.length;Ie++){let pt=Ie%j.length,Je=j[pt],At=Je.x-ze.x,Rt=Je.y-ze.y,Gt=At*At+Rt*Rt,Z=Math.max(Math.abs(Je.x),Math.abs(Je.y),Math.abs(ze.x),Math.abs(ze.y)),yn=pe*Z*Z;if(Gt<=yn){j.splice(pt,1),Ie--;continue}ze=Je}}V(I),W.forEach(V);let T=W.length,w=I;for(let j=0;j<T;j++){let me=W[j];I=I.concat(me)}function N(j,me,pe){return me||ft("ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(me,pe)}let A=I.length;function L(j,me,pe){let ze,Ie,pt,Je=j.x-me.x,At=j.y-me.y,Rt=pe.x-j.x,Gt=pe.y-j.y,Z=Je*Je+At*At,yn=Je*Gt-At*Rt;if(Math.abs(yn)>Number.EPSILON){let Ct=Math.sqrt(Z),qt=Math.sqrt(Rt*Rt+Gt*Gt),Te=me.x-At/Ct,cn=me.y+Je/Ct,ot=pe.x-Gt/qt,mt=pe.y+Rt/qt,U=((ot-Te)*Gt-(mt-cn)*Rt)/(Je*Gt-At*Rt);ze=Te+Je*U-j.x,Ie=cn+At*U-j.y;let M=ze*ze+Ie*Ie;if(M<=2)return new ge(ze,Ie);pt=Math.sqrt(M/2)}else{let Ct=!1;Je>Number.EPSILON?Rt>Number.EPSILON&&(Ct=!0):Je<-Number.EPSILON?Rt<-Number.EPSILON&&(Ct=!0):Math.sign(At)===Math.sign(Gt)&&(Ct=!0),Ct?(ze=-At,Ie=Je,pt=Math.sqrt(Z)):(ze=Je,Ie=At,pt=Math.sqrt(Z/2))}return new ge(ze/pt,Ie/pt)}let P=[];for(let j=0,me=w.length,pe=me-1,ze=j+1;j<me;j++,pe++,ze++)pe===me&&(pe=0),ze===me&&(ze=0),P[j]=L(w[j],w[pe],w[ze]);let F=[],z,Q=P.concat();for(let j=0,me=T;j<me;j++){let pe=W[j];z=[];for(let ze=0,Ie=pe.length,pt=Ie-1,Je=ze+1;ze<Ie;ze++,pt++,Je++)pt===Ie&&(pt=0),Je===Ie&&(Je=0),z[ze]=L(pe[ze],pe[pt],pe[Je]);F.push(z),Q=Q.concat(z)}let te;if(p===0)te=ps.triangulateShape(w,W);else{let j=[],me=[];for(let pe=0;pe<p;pe++){let ze=pe/p,Ie=d*Math.cos(ze*Math.PI/2),pt=m*Math.sin(ze*Math.PI/2)+x;for(let Je=0,At=w.length;Je<At;Je++){let Rt=N(w[Je],P[Je],pt);Re(Rt.x,Rt.y,-Ie),ze===0&&j.push(Rt)}for(let Je=0,At=T;Je<At;Je++){let Rt=W[Je];z=F[Je];let Gt=[];for(let Z=0,yn=Rt.length;Z<yn;Z++){let Ct=N(Rt[Z],z[Z],pt);Re(Ct.x,Ct.y,-Ie),ze===0&&Gt.push(Ct)}ze===0&&me.push(Gt)}}te=ps.triangulateShape(j,me)}let O=te.length,J=m+x;for(let j=0;j<A;j++){let me=f?N(I[j],Q[j],J):I[j];E?(_.copy(R.normals[0]).multiplyScalar(me.x),v.copy(R.binormals[0]).multiplyScalar(me.y),S.copy(D[0]).add(_).add(v),Re(S.x,S.y,S.z)):Re(me.x,me.y,0)}for(let j=1;j<=h;j++)for(let me=0;me<A;me++){let pe=f?N(I[me],Q[me],J):I[me];E?(_.copy(R.normals[j]).multiplyScalar(pe.x),v.copy(R.binormals[j]).multiplyScalar(pe.y),S.copy(D[j]).add(_).add(v),Re(S.x,S.y,S.z)):Re(pe.x,pe.y,u/h*j)}for(let j=p-1;j>=0;j--){let me=j/p,pe=d*Math.cos(me*Math.PI/2),ze=m*Math.sin(me*Math.PI/2)+x;for(let Ie=0,pt=w.length;Ie<pt;Ie++){let Je=N(w[Ie],P[Ie],ze);Re(Je.x,Je.y,u+pe)}for(let Ie=0,pt=W.length;Ie<pt;Ie++){let Je=W[Ie];z=F[Ie];for(let At=0,Rt=Je.length;At<Rt;At++){let Gt=N(Je[At],z[At],ze);E?Re(Gt.x,Gt.y+D[h-1].y,D[h-1].x+pe):Re(Gt.x,Gt.y,u+pe)}}}ae(),ce();function ae(){let j=s.length/3;if(f){let me=0,pe=A*me;for(let ze=0;ze<O;ze++){let Ie=te[ze];Ve(Ie[2]+pe,Ie[1]+pe,Ie[0]+pe)}me=h+p*2,pe=A*me;for(let ze=0;ze<O;ze++){let Ie=te[ze];Ve(Ie[0]+pe,Ie[1]+pe,Ie[2]+pe)}}else{for(let me=0;me<O;me++){let pe=te[me];Ve(pe[2],pe[1],pe[0])}for(let me=0;me<O;me++){let pe=te[me];Ve(pe[0]+A*h,pe[1]+A*h,pe[2]+A*h)}}i.addGroup(j,s.length/3-j,0)}function ce(){let j=s.length/3,me=0;oe(w,me),me+=w.length;for(let pe=0,ze=W.length;pe<ze;pe++){let Ie=W[pe];oe(Ie,me),me+=Ie.length}i.addGroup(j,s.length/3-j,1)}function oe(j,me){let pe=j.length;for(;--pe>=0;){let ze=pe,Ie=pe-1;Ie<0&&(Ie=j.length-1);for(let pt=0,Je=h+p*2;pt<Je;pt++){let At=A*pt,Rt=A*(pt+1),Gt=me+ze+At,Z=me+Ie+At,yn=me+Ie+Rt,Ct=me+ze+Rt;Ee(Gt,Z,yn,Ct)}}}function Re(j,me,pe){l.push(j),l.push(me),l.push(pe)}function Ve(j,me,pe){Ye(j),Ye(me),Ye(pe);let ze=s.length/3,Ie=y.generateTopUV(i,s,ze-3,ze-2,ze-1);ye(Ie[0]),ye(Ie[1]),ye(Ie[2])}function Ee(j,me,pe,ze){Ye(j),Ye(me),Ye(ze),Ye(me),Ye(pe),Ye(ze);let Ie=s.length/3,pt=y.generateSideWallUV(i,s,Ie-6,Ie-3,Ie-2,Ie-1);ye(pt[0]),ye(pt[1]),ye(pt[3]),ye(pt[1]),ye(pt[2]),ye(pt[3])}function Ye(j){s.push(l[j*3+0]),s.push(l[j*3+1]),s.push(l[j*3+2])}function ye(j){r.push(j.x),r.push(j.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return k0(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new yc[s.type]().fromJSON(s)),new n(i,e.options)}},V0={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new ge(r,a),new ge(o,l),new ge(c,h)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],h=e[i*3+1],u=e[i*3+2],f=e[s*3],d=e[s*3+1],m=e[s*3+2],x=e[r*3],p=e[r*3+1],g=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ge(a,1-l),new ge(c,1-u),new ge(f,1-m),new ge(x,1-g)]:[new ge(o,1-l),new ge(h,1-u),new ge(d,1-m),new ge(p,1-g)]}};function k0(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var es=class n extends an{constructor(e=[new ge(0,-.5),new ge(.5,0),new ge(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=It(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,u=new X,f=new ge,d=new X,m=new X,x=new X,p=0,g=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:p=e[y+1].x-e[y].x,g=e[y+1].y-e[y].y,d.x=g*1,d.y=-p,d.z=g*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:p=e[y+1].x-e[y].x,g=e[y+1].y-e[y].y,d.x=g*1,d.y=-p,d.z=g*0,m.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(m)}for(let y=0;y<=t;y++){let D=i+y*h*s,E=Math.sin(D),R=Math.cos(D);for(let v=0;v<=e.length-1;v++){u.x=e[v].x*E,u.y=e[v].y,u.z=e[v].x*R,a.push(u.x,u.y,u.z),f.x=y/t,f.y=v/(e.length-1),o.push(f.x,f.y);let _=l[3*v+0]*E,S=l[3*v+1],B=l[3*v+0]*R;c.push(_,S,B)}}for(let y=0;y<t;y++)for(let D=0;D<e.length-1;D++){let E=D+y*e.length,R=E,v=E+e.length,_=E+e.length+1,S=E+1;r.push(R,v,S),r.push(_,S,v)}this.setIndex(r),this.setAttribute("position",new bt(a,3)),this.setAttribute("uv",new bt(o,2)),this.setAttribute("normal",new bt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var In=class n extends an{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=e/o,f=t/l,d=[],m=[],x=[],p=[];for(let g=0;g<h;g++){let y=g*f-a;for(let D=0;D<c;D++){let E=D*u-r;m.push(E,-y,0),x.push(0,0,1),p.push(D/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<o;y++){let D=y+c*g,E=y+c*(g+1),R=y+1+c*(g+1),v=y+1+c*g;d.push(D,E,v),d.push(E,R,v)}this.setIndex(d),this.setAttribute("position",new bt(m,3)),this.setAttribute("normal",new bt(x,3)),this.setAttribute("uv",new bt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},To=class n extends an{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=e,f=(t-e)/s,d=new X,m=new ge;for(let x=0;x<=s;x++){for(let p=0;p<=i;p++){let g=r+p/i*a;d.x=u*Math.cos(g),d.y=u*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/t+1)/2,m.y=(d.y/t+1)/2,h.push(m.x,m.y)}u+=f}for(let x=0;x<s;x++){let p=x*(i+1);for(let g=0;g<i;g++){let y=g+p,D=y,E=y+i+1,R=y+i+2,v=y+1;o.push(D,E,v),o.push(E,R,v)}}this.setIndex(o),this.setAttribute("position",new bt(l,3)),this.setAttribute("normal",new bt(c,3)),this.setAttribute("uv",new bt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},or=class n extends an{constructor(e=new xi([new ge(0,.5),new ge(-.5,-.5),new ge(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new bt(s,3)),this.setAttribute("normal",new bt(r,3)),this.setAttribute("uv",new bt(a,2));function c(h){let u=s.length/3,f=h.extractPoints(t),d=f.shape,m=f.holes;ps.isClockWise(d)===!1&&(d=d.reverse());for(let p=0,g=m.length;p<g;p++){let y=m[p];ps.isClockWise(y)===!0&&(m[p]=y.reverse())}let x=ps.triangulateShape(d,m);for(let p=0,g=m.length;p<g;p++){let y=m[p];d=d.concat(y)}for(let p=0,g=d.length;p<g;p++){let y=d[p];s.push(y.x,y.y,0),r.push(0,0,1),a.push(y.x,y.y)}for(let p=0,g=x.length;p<g;p++){let y=x[p],D=y[0]+u,E=y[1]+u,R=y[2]+u;i.push(D,E,R),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return W0(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];i.push(a)}return new n(i,e.curveSegments)}};function W0(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}var Zn=class n extends an{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new X,f=new X,d=[],m=[],x=[],p=[];for(let g=0;g<=i;g++){let y=[],D=g/i,E=a+D*o,R=e*Math.cos(E),v=Math.sqrt(e*e-R*R),_=0;g===0&&a===0?_=.5/t:g===i&&l===Math.PI&&(_=-.5/t);for(let S=0;S<=t;S++){let B=S/t,I=s+B*r;u.x=-v*Math.cos(I),u.y=R,u.z=v*Math.sin(I),m.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),p.push(B+_,1-D),y.push(c++)}h.push(y)}for(let g=0;g<i;g++)for(let y=0;y<t;y++){let D=h[g][y+1],E=h[g][y],R=h[g+1][y],v=h[g+1][y+1];(g!==0||a>0)&&d.push(D,E,v),(g!==i-1||l<Math.PI)&&d.push(E,R,v)}this.setIndex(d),this.setAttribute("position",new bt(m,3)),this.setAttribute("normal",new bt(x,3)),this.setAttribute("uv",new bt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var yi=class n extends an{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=new X,d=new X,m=new X;for(let x=0;x<=i;x++){let p=a+x/i*o;for(let g=0;g<=s;g++){let y=g/s*r;d.x=(e+t*Math.cos(p))*Math.cos(y),d.y=(e+t*Math.cos(p))*Math.sin(y),d.z=t*Math.sin(p),c.push(d.x,d.y,d.z),f.x=e*Math.cos(y),f.y=e*Math.sin(y),m.subVectors(d,f).normalize(),h.push(m.x,m.y,m.z),u.push(g/s),u.push(x/i)}}for(let x=1;x<=i;x++)for(let p=1;p<=s;p++){let g=(s+1)*x+p-1,y=(s+1)*(x-1)+p-1,D=(s+1)*(x-1)+p,E=(s+1)*x+p;l.push(g,y,E),l.push(y,D,E)}this.setIndex(l),this.setAttribute("position",new bt(c,3)),this.setAttribute("normal",new bt(h,3)),this.setAttribute("uv",new bt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var vi=class n extends an{constructor(e=new Mo(new X(-1,-1,0),new X(-1,1,0),new X(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new X,l=new X,c=new ge,h=new X,u=[],f=[],d=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new bt(u,3)),this.setAttribute("normal",new bt(f,3)),this.setAttribute("uv",new bt(d,2));function x(){for(let D=0;D<t;D++)p(D);p(r===!1?t:0),y(),g()}function p(D){h=e.getPointAt(D/t,h);let E=a.normals[D],R=a.binormals[D];for(let v=0;v<=s;v++){let _=v/s*Math.PI*2,S=Math.sin(_),B=-Math.cos(_);l.x=B*E.x+S*R.x,l.y=B*E.y+S*R.y,l.z=B*E.z+S*R.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,u.push(o.x,o.y,o.z)}}function g(){for(let D=1;D<=t;D++)for(let E=1;E<=s;E++){let R=(s+1)*(D-1)+(E-1),v=(s+1)*D+(E-1),_=(s+1)*D+E,S=(s+1)*(D-1)+E;m.push(R,v,S),m.push(v,_,S)}}function y(){for(let D=0;D<=t;D++)for(let E=0;E<=s;E++)c.x=D/t,c.y=E/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new yc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Nr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Pd(s))s.isRenderTargetTexture?(_t("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Pd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function ti(n){let e={};for(let t=0;t<n.length;t++){let i=Nr(n[t]);for(let s in i)e[s]=i[s]}return e}function Pd(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function X0(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function lf(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Bt.workingColorSpace}var Cp={clone:Nr,merge:ti},q0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Y0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Gi=class extends ji{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=q0,this.fragmentShader=Y0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Nr(e.uniforms),this.uniformsGroups=X0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new yt().setHex(s.value);break;case"v2":this.uniforms[i].value=new ge().fromArray(s.value);break;case"v3":this.uniforms[i].value=new X().fromArray(s.value);break;case"v4":this.uniforms[i].value=new rn().fromArray(s.value);break;case"m3":this.uniforms[i].value=new vt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Ot().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Mc=class extends Gi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},fi=class extends ji{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new yt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Go,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},vs=class extends fi{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ge(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new yt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new yt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new yt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return It(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Hi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Hi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var wo=class extends ji{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Go,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xs,this.combine=Fc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Sc=class extends ji{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},bc=class extends ji{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ca(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function $l(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var lr=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ec=class extends lr{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Eu,endingEnd:Eu}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Tu:r=e,o=2*t-i;break;case wu:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Tu:a=e,l=2*i-t;break;case wu:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(i-t)/(s-t),x=m*m,p=x*m,g=-f*p+2*f*x-f*m,y=(1+f)*p+(-1.5-2*f)*x+(-.5+f)*m+1,D=(-1-d)*p+(1.5+d)*x+.5*m,E=d*p-d*x;for(let R=0;R!==o;++R)r[R]=g*a[h+R]+y*a[c+R]+D*a[l+R]+E*a[u+R];return r}},Tc=class extends lr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(s-t),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},wc=class extends lr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ac=class extends lr{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(i-t)/(s-t),x=1-m;for(let p=0;p!==o;++p)r[p]=a[c+p]*x+a[l+p]*m;return r}let f=o*2,d=e-1;for(let m=0;m!==o;++m){let x=a[c+m],p=a[l+m],g=d*f+m*2,y=u[g],D=u[g+1],E=e*f+m*2,R=h[E],v=h[E+1],_=J0(i,t,y,R,s);r[m]=Pp(_,x,D,v,p)}return r}};function Pp(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function Z0(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function J0(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=Pp(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=Z0(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Pi=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ca(t,this.TimeBufferType),this.values=ca(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ca(e.times,Array),values:ca(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),$l(e.settings)&&(i.settings={inTangents:ca(e.settings.inTangents,Array),outTangents:ca(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new wc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Tc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ec(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ac(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case no:t=this.InterpolantFactoryMethodDiscrete;break;case hc:t=this.InterpolantFactoryMethodLinear;break;case ec:t=this.InterpolantFactoryMethodSmooth;break;case bu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return _t("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return no;case this.InterpolantFactoryMethodLinear:return hc;case this.InterpolantFactoryMethodSmooth:return ec;case this.InterpolantFactoryMethodBezier:return bu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;$l(this.settings)&&(Id(this.settings.inTangents,e),Id(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;$l(this.settings)&&(Ld(this.settings.inTangents,e),Ld(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ft("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(ft("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){ft("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){ft("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&$m(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){ft("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ec,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*i,f=u-i,d=u+i;for(let m=0;m!==i;++m){let x=t[u+m];if(x!==t[f+m]||x!==t[d+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*i,f=a*i;for(let d=0;d!==i;++d)t[f+d]=t[u+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,$l(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Id(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Ld(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Pi.prototype.ValueTypeName="";Pi.prototype.TimeBufferType=Float32Array;Pi.prototype.ValueBufferType=Float32Array;Pi.prototype.DefaultInterpolation=hc;var cr=class extends Pi{constructor(e,t,i){super(e,t,i)}};cr.prototype.ValueTypeName="bool";cr.prototype.ValueBufferType=Array;cr.prototype.DefaultInterpolation=no;cr.prototype.InterpolantFactoryMethodLinear=void 0;cr.prototype.InterpolantFactoryMethodSmooth=void 0;var Rc=class extends Pi{constructor(e,t,i,s){super(e,t,i,s)}};Rc.prototype.ValueTypeName="color";var Cc=class extends Pi{constructor(e,t,i,s){super(e,t,i,s)}};Cc.prototype.ValueTypeName="number";var Pc=class extends lr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)_s.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ao=class extends Pi{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Pc(this.times,this.values,this.getValueSize(),e)}};Ao.prototype.ValueTypeName="quaternion";Ao.prototype.InterpolantFactoryMethodSmooth=void 0;var hr=class extends Pi{constructor(e,t,i){super(e,t,i)}};hr.prototype.ValueTypeName="string";hr.prototype.ValueBufferType=Array;hr.prototype.DefaultInterpolation=no;hr.prototype.InterpolantFactoryMethodLinear=void 0;hr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ic=class extends Pi{constructor(e,t,i,s){super(e,t,i,s)}};Ic.prototype.ValueTypeName="vector";var Lc=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ip=new Lc,Dc=class{constructor(e){this.manager=e!==void 0?e:Ip,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Dc.DEFAULT_MATERIAL_NAME="__DEFAULT";var wa=class extends en{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new yt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Aa=class extends wa{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.groundColor=new yt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Su=new Ot,Dd=new X,Nd=new X,Ro=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ge(512,512),this.mapType=Mi,this.map=null,this.mapPass=null,this.matrix=new Ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new nr,this._frameExtents=new ge(1,1),this._viewportCount=1,this._viewports=[new rn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Dd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Dd),Nd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Nd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Su.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Su,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===pa||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Su)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Kl=new X,jl=new _s,fs=new X,Co=class extends en{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ot,this.projectionMatrix=new Ot,this.projectionMatrixInverse=new Ot,this.coordinateSystem=zi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Kl,jl,fs),fs.x===1&&fs.y===1&&fs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Kl,jl,fs.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Kl,jl,fs),fs.x===1&&fs.y===1&&fs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Kl,jl,fs.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},er=new X,Ud=new ge,Fd=new ge,qn=class extends Co{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=uc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Jh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return uc*2*Math.atan(Math.tan(Jh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){er.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(er.x,er.y).multiplyScalar(-e/er.z),er.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(er.x,er.y).multiplyScalar(-e/er.z)}getViewSize(e,t){return this.getViewBounds(e,Ud,Fd),t.subVectors(Fd,Ud)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Jh*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Iu=class extends Ro{constructor(){super(new qn(90,1,.5,500)),this.isPointLightShadow=!0}},zs=class extends wa{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Iu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Po=class extends Co{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Lu=class extends Ro{constructor(){super(new Po(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ra=class extends wa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.target=new en,this.shadow=new Lu}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ha=-90,ua=1,Ca=class extends en{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new qn(ha,ua,e,t);s.layers=this.layers,this.add(s);let r=new qn(ha,ua,e,t);r.layers=this.layers,this.add(r);let a=new qn(ha,ua,e,t);a.layers=this.layers,this.add(a);let o=new qn(ha,ua,e,t);o.layers=this.layers,this.add(o);let l=new qn(ha,ua,e,t);l.layers=this.layers,this.add(l);let c=new qn(ha,ua,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===zi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===pa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Nc=class extends qn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var cf="\\[\\]\\.:\\/",$0=new RegExp("["+cf+"]","g"),hf="[^"+cf+"]",K0="[^"+cf.replace("\\.","")+"]",j0=/((?:WC+[\/:])*)/.source.replace("WC",hf),Q0=/(WCOD+)?/.source.replace("WCOD",K0),eg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hf),tg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hf),ng=new RegExp("^"+j0+Q0+eg+tg+"$"),ig=["material","materials","bones","map"],Ql=["__proto__","constructor","prototype"],Du=class{constructor(e,t,i){let s=i||dn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},dn=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace($0,"")}static parseTrackName(e){let t=ng.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);ig.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){_t("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ql.includes(i)||Ql.includes(t.objectIndex)||Ql.includes(s)||Ql.includes(r)){ft("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ft("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ft("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ft("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){ft("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){ft("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;ft("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){ft("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};dn.Composite=Du;dn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};dn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};dn.prototype.GetterByBindingType=[dn.prototype._getValue_direct,dn.prototype._getValue_array,dn.prototype._getValue_arrayElement,dn.prototype._getValue_toArray];dn.prototype.SetterByBindingTypeAndVersioning=[[dn.prototype._setValue_direct,dn.prototype._setValue_direct_setNeedsUpdate,dn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[dn.prototype._setValue_array,dn.prototype._setValue_array_setNeedsUpdate,dn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[dn.prototype._setValue_arrayElement,dn.prototype._setValue_arrayElement_setNeedsUpdate,dn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[dn.prototype._setValue_fromArray,dn.prototype._setValue_fromArray_setNeedsUpdate,dn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ov=new Float32Array(1);var Od=new Ot,Io=class{constructor(e,t,i=0,s=1/0){this.ray=new Ma(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new _a,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ft("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Od.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Od),this}intersectObject(e,t=!0,i=[]){return Nu(e,this,i,t),i.sort(Bd),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Nu(e[s],this,i,t);return i.sort(Bd),i}};function Bd(n,e){return n.distance-e.distance}function Nu(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)Nu(r[a],e,t,!0)}}var gf=class gf{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};gf.prototype.isMatrix2=!0;var Uu=gf;function uf(n,e,t,i){let s=sg(i);switch(t){case Qu:return n*e;case Gc:return n*e/s.components*s.byteLength;case Vc:return n*e/s.components*s.byteLength;case pr:return n*e*2/s.components*s.byteLength;case kc:return n*e*2/s.components*s.byteLength;case ef:return n*e*3/s.components*s.byteLength;case is:return n*e*4/s.components*s.byteLength;case Wc:return n*e*4/s.components*s.byteLength;case Uo:case Fo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Oo:case Bo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case qc:case Zc:return Math.max(n,16)*Math.max(e,8)/4;case Xc:case Yc:return Math.max(n,8)*Math.max(e,8)/2;case Jc:case $c:case jc:case Qc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Kc:case zo:case eh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case th:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case nh:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case ih:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case sh:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case rh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case ah:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case oh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case lh:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case ch:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case hh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case uh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case fh:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case dh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case ph:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case mh:case gh:case _h:return Math.ceil(n/4)*Math.ceil(e/4)*16;case xh:case yh:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ho:case vh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function sg(n){switch(n){case Mi:case Ju:return{byteLength:1,components:1};case Ia:case $u:case ns:return{byteLength:2,components:1};case zc:case Hc:return{byteLength:2,components:4};case ts:case Bc:case Ii:return{byteLength:4,components:1};case Ku:case ju:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?_t("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Qp(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function ag(n){let e=new WeakMap;function t(l,c){let h=l.array,u=l.usage,f=h.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,h,u),l.onUploadCallback();let m;if(h instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=n.HALF_FLOAT;else if(h instanceof Uint16Array)m=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=n.SHORT;else if(h instanceof Uint32Array)m=n.UNSIGNED_INT;else if(h instanceof Int32Array)m=n.INT;else if(h instanceof Int8Array)m=n.BYTE;else if(h instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function i(l,c,h){let u=c.array,f=c.updateRanges;if(n.bindBuffer(h,l),f.length===0)n.bufferSubData(h,0,u);else{f.sort(s);let d=0;for(let m=1;m<f.length;m++){let x=f[d],p=f[m];p.start<=x.start+x.count+1?x.count=Math.max(x.count,p.start+p.count-x.start):(++d,f[d]=p)}f.length=d+1;for(let m=0,x=f.length;m<x;m++){let p=f[m];n.bufferSubData(h,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var og=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,lg=`#ifdef USE_ALPHAHASH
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
#endif`,cg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ug=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,fg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,dg=`#ifdef USE_AOMAP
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
#endif`,pg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,mg=`#ifdef USE_BATCHING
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
#endif`,gg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_g=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,yg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,vg=`#ifdef USE_IRIDESCENCE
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
#endif`,Mg=`#ifdef USE_BUMPMAP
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
#endif`,Sg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Eg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Tg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ag=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Rg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Cg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Pg=`#define PI 3.141592653589793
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
} // validated`,Ig=`vec3 transformedNormal = objectNormal;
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
#endif`,Lg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Dg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ng=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ug=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Fg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Og=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Bg=`#ifdef USE_ENVMAP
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
#endif`,zg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Hg=`#ifdef USE_ENVMAP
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
#endif`,Gg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vg=`#ifdef USE_ENVMAP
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
#endif`,kg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Wg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Xg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Yg=`#ifdef USE_GRADIENTMAP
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
}`,Zg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Jg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$g=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Kg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,jg=`#ifdef USE_ANISOTROPY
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
#endif`,Qg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,e_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,t_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,n_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,i_=`PhysicalMaterial material;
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
#endif`,s_=`uniform sampler2D dfgLUT;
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
}`,r_=`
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
#endif`,a_=`#if defined( RE_IndirectDiffuse )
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
#endif`,o_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,l_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,c_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,h_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,u_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,f_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,d_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,p_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,m_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,g_=`#if defined( USE_POINTS_UV )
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
#endif`,__=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,x_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,y_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,v_=`#if defined( USE_MORPHCOLORS )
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
#endif`,M_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,S_=`#ifdef USE_MORPHTARGETS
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
#endif`,b_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,E_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,T_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,w_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,A_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,R_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,C_=`#ifdef USE_NORMALMAP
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
#endif`,P_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,I_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,L_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,D_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,N_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,U_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,F_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,O_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,B_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,z_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,H_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,G_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,V_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,k_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,W_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,X_=`float getShadowMask() {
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
}`,q_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Y_=`#ifdef USE_SKINNING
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
#endif`,Z_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,J_=`#ifdef USE_SKINNING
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
#endif`,$_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,K_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,j_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Q_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ex=`#ifdef USE_TRANSMISSION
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
#endif`,tx=`#ifdef USE_TRANSMISSION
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
#endif`,nx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ix=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ax=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ox=`uniform sampler2D t2D;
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
}`,lx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cx=`uniform float backgroundBlurriness;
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
}`,hx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ux=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fx=`#include <common>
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
}`,dx=`#if DEPTH_PACKING == 3200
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
}`,px=`#define DISTANCE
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
}`,mx=`#define DISTANCE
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
}`,gx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_x=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xx=`uniform float scale;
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
}`,yx=`uniform vec3 diffuse;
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
}`,vx=`#include <common>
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
}`,Mx=`uniform vec3 diffuse;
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
}`,Sx=`#define LAMBERT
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
}`,bx=`#define LAMBERT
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
}`,Ex=`#define MATCAP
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
}`,Tx=`#define MATCAP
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
}`,wx=`#define NORMAL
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
}`,Ax=`#define NORMAL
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
}`,Rx=`#define PHONG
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
}`,Cx=`#define PHONG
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
}`,Px=`#define STANDARD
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
}`,Ix=`#define STANDARD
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
}`,Lx=`#define TOON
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
}`,Dx=`#define TOON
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
}`,Nx=`uniform float size;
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
}`,Ux=`uniform vec3 diffuse;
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
}`,Fx=`#include <common>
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
}`,Ox=`uniform vec3 color;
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
}`,Bx=`uniform float rotation;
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
}`,zx=`uniform vec3 diffuse;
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
}`,Lt={alphahash_fragment:og,alphahash_pars_fragment:lg,alphamap_fragment:cg,alphamap_pars_fragment:hg,alphatest_fragment:ug,alphatest_pars_fragment:fg,aomap_fragment:dg,aomap_pars_fragment:pg,batching_pars_vertex:mg,batching_vertex:gg,begin_vertex:_g,beginnormal_vertex:xg,bsdfs:yg,iridescence_fragment:vg,bumpmap_pars_fragment:Mg,clipping_planes_fragment:Sg,clipping_planes_pars_fragment:bg,clipping_planes_pars_vertex:Eg,clipping_planes_vertex:Tg,color_fragment:wg,color_pars_fragment:Ag,color_pars_vertex:Rg,color_vertex:Cg,common:Pg,defaultnormal_vertex:Ig,displacementmap_pars_vertex:Lg,displacementmap_vertex:Dg,emissivemap_fragment:Ng,emissivemap_pars_fragment:Ug,colorspace_fragment:Fg,colorspace_pars_fragment:Og,envmap_fragment:Bg,envmap_common_pars_fragment:zg,envmap_pars_fragment:Hg,envmap_pars_vertex:Gg,envmap_physical_pars_fragment:jg,envmap_vertex:Vg,fog_vertex:kg,fog_pars_vertex:Wg,fog_fragment:Xg,fog_pars_fragment:qg,gradientmap_pars_fragment:Yg,lightmap_pars_fragment:Zg,lights_lambert_fragment:Jg,lights_lambert_pars_fragment:$g,lights_pars_begin:Kg,lights_toon_fragment:Qg,lights_toon_pars_fragment:e_,lights_phong_fragment:t_,lights_phong_pars_fragment:n_,lights_physical_fragment:i_,lights_physical_pars_fragment:s_,lights_fragment_begin:r_,lights_fragment_maps:a_,lights_fragment_end:o_,lightprobes_pars_fragment:l_,logdepthbuf_fragment:c_,logdepthbuf_pars_fragment:h_,logdepthbuf_pars_vertex:u_,logdepthbuf_vertex:f_,map_fragment:d_,map_pars_fragment:p_,map_particle_fragment:m_,map_particle_pars_fragment:g_,metalnessmap_fragment:__,metalnessmap_pars_fragment:x_,morphinstance_vertex:y_,morphcolor_vertex:v_,morphnormal_vertex:M_,morphtarget_pars_vertex:S_,morphtarget_vertex:b_,normal_fragment_begin:E_,normal_fragment_maps:T_,normal_pars_fragment:w_,normal_pars_vertex:A_,normal_vertex:R_,normalmap_pars_fragment:C_,clearcoat_normal_fragment_begin:P_,clearcoat_normal_fragment_maps:I_,clearcoat_pars_fragment:L_,iridescence_pars_fragment:D_,opaque_fragment:N_,packing:U_,premultiplied_alpha_fragment:F_,project_vertex:O_,dithering_fragment:B_,dithering_pars_fragment:z_,roughnessmap_fragment:H_,roughnessmap_pars_fragment:G_,shadowmap_pars_fragment:V_,shadowmap_pars_vertex:k_,shadowmap_vertex:W_,shadowmask_pars_fragment:X_,skinbase_vertex:q_,skinning_pars_vertex:Y_,skinning_vertex:Z_,skinnormal_vertex:J_,specularmap_fragment:$_,specularmap_pars_fragment:K_,tonemapping_fragment:j_,tonemapping_pars_fragment:Q_,transmission_fragment:ex,transmission_pars_fragment:tx,uv_pars_fragment:nx,uv_pars_vertex:ix,uv_vertex:sx,worldpos_vertex:rx,background_vert:ax,background_frag:ox,backgroundCube_vert:lx,backgroundCube_frag:cx,cube_vert:hx,cube_frag:ux,depth_vert:fx,depth_frag:dx,distance_vert:px,distance_frag:mx,equirect_vert:gx,equirect_frag:_x,linedashed_vert:xx,linedashed_frag:yx,meshbasic_vert:vx,meshbasic_frag:Mx,meshlambert_vert:Sx,meshlambert_frag:bx,meshmatcap_vert:Ex,meshmatcap_frag:Tx,meshnormal_vert:wx,meshnormal_frag:Ax,meshphong_vert:Rx,meshphong_frag:Cx,meshphysical_vert:Px,meshphysical_frag:Ix,meshtoon_vert:Lx,meshtoon_frag:Dx,points_vert:Nx,points_frag:Ux,shadow_vert:Fx,shadow_frag:Ox,sprite_vert:Bx,sprite_frag:zx},Wo=class extends Ri{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new mo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Cn(5,5,5),r=new Gi({name:"CubemapFromEquirect",uniforms:Nr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Jn,blending:Cr});r.uniforms.tEquirect.value=t;let a=new pn(s,r),o=t.minFilter;return t.minFilter===Lr&&(t.minFilter=li),new Ca(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},Th=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Ca(1,10,null),this._boxMesh=new pn(new Cn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===Hs||e.mapping===dr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Dp(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Lp(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Dp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Lp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function wh(n,e,t){return new Wo(n,{minFilter:Lr,generateMipmaps:e,type:ns,colorSpace:io,depthBuffer:t})}function Na(n,e,t){return new Gi({name:n,uniforms:e,vertexShader:Lt.cube_vert,fragmentShader:t,side:Jn,blending:Cr,depthTest:!1,depthWrite:!1})}function Lp(n){return Na(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Dp(n){return Na(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Hx=256,Np=256,Gx=512,yf=class{constructor(e){this._cubeMapGenerator=new Th(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Mh(6/r),16),Hx),o=Math.min(2*a,Np),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=wh(a,!1,!1),i.texture.minFilter=li);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Vx());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Hs||e.mapping===dr?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Mh(s),Np),Gx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=wh(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Vx(){return Na("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var We={common:{diffuse:{value:new yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new vt}},envmap:{envMap:{value:null},envMapRotation:{value:new vt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new vt},normalScale:{value:new ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new yt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0},uvTransform:{value:new vt}},sprite:{diffuse:{value:new yt(16777215)},opacity:{value:1},center:{value:new ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}}},Es={basic:{uniforms:ti([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.fog]),vertexShader:Lt.meshbasic_vert,fragmentShader:Lt.meshbasic_frag},lambert:{uniforms:ti([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new yt(0)},envMapIntensity:{value:1}}]),vertexShader:Lt.meshlambert_vert,fragmentShader:Lt.meshlambert_frag},phong:{uniforms:ti([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new yt(0)},specular:{value:new yt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Lt.meshphong_vert,fragmentShader:Lt.meshphong_frag},standard:{uniforms:ti([We.common,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.roughnessmap,We.metalnessmap,We.fog,We.lights,{emissive:{value:new yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Lt.meshphysical_vert,fragmentShader:Lt.meshphysical_frag},toon:{uniforms:ti([We.common,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.gradientmap,We.fog,We.lights,{emissive:{value:new yt(0)}}]),vertexShader:Lt.meshtoon_vert,fragmentShader:Lt.meshtoon_frag},matcap:{uniforms:ti([We.common,We.bumpmap,We.normalmap,We.displacementmap,We.fog,{matcap:{value:null}}]),vertexShader:Lt.meshmatcap_vert,fragmentShader:Lt.meshmatcap_frag},points:{uniforms:ti([We.points,We.fog]),vertexShader:Lt.points_vert,fragmentShader:Lt.points_frag},dashed:{uniforms:ti([We.common,We.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Lt.linedashed_vert,fragmentShader:Lt.linedashed_frag},depth:{uniforms:ti([We.common,We.displacementmap]),vertexShader:Lt.depth_vert,fragmentShader:Lt.depth_frag},normal:{uniforms:ti([We.common,We.bumpmap,We.normalmap,We.displacementmap,{opacity:{value:1}}]),vertexShader:Lt.meshnormal_vert,fragmentShader:Lt.meshnormal_frag},sprite:{uniforms:ti([We.sprite,We.fog]),vertexShader:Lt.sprite_vert,fragmentShader:Lt.sprite_frag},background:{uniforms:{uvTransform:{value:new vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Lt.background_vert,fragmentShader:Lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new vt}},vertexShader:Lt.backgroundCube_vert,fragmentShader:Lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Lt.cube_vert,fragmentShader:Lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Lt.equirect_vert,fragmentShader:Lt.equirect_frag},distance:{uniforms:ti([We.common,We.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Lt.distance_vert,fragmentShader:Lt.distance_frag},shadow:{uniforms:ti([We.lights,We.fog,{color:{value:new yt(0)},opacity:{value:1}}]),vertexShader:Lt.shadow_vert,fragmentShader:Lt.shadow_frag}};Es.physical={uniforms:ti([Es.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new vt},clearcoatNormalScale:{value:new ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new vt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new vt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new vt},sheen:{value:0},sheenColor:{value:new yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new vt},transmissionSamplerSize:{value:new ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new vt},attenuationDistance:{value:0},attenuationColor:{value:new yt(0)},specularColor:{value:new yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new vt},anisotropyVector:{value:new ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new vt}}]),vertexShader:Lt.meshphysical_vert,fragmentShader:Lt.meshphysical_frag};var bh={r:0,b:0,g:0},kx=new Ot,em=new vt;em.set(-1,0,0,0,1,0,0,0,1);function Wx(n,e,t,i,s,r){let a=new yt(0),o=s===!0?0:1,l,c,h=null,u=0,f=null,d=new WeakMap,m=null;function x(R){let v=R.isScene===!0?R.background:null;if(v&&v.isTexture){let _=v.mapping;(_===Hs||_===dr||_===Do||_===No)&&R.backgroundBlurriness>0&&v.isPMREMTexture===!1?v=p(R):v=e.get(v)}return v}function p(R){let v=R.background,_=d.get(R);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},d.set(R,_));let S=R.backgroundBlurriness;if(_.texture!==v||_.version!==v.pmremVersion||_.blurriness!==S){let B=v.image;if(!(B&&(v.isCubeTexture===!0?B.length===6&&B.includes(void 0)===!1:B.height>0)))return null;m===null&&(m=new yf(n)),_.renderTarget=m.fromTexture(v,S,_.renderTarget),_.texture!==v&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),v.addEventListener("dispose",_.onTextureDispose),_.texture=v),_.version=v.pmremVersion,_.blurriness=S}return _.renderTarget.texture}function g(R){let v=!1,_=x(R);_===null?D(a,o):_&&_.isColor&&(D(_,1),v=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||v)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(R,v){let _=x(v);_&&_.isCubeTexture?(c===void 0&&(c=new pn(new Cn(1,1,1),new Gi({name:"BackgroundCubeMaterial",uniforms:Nr(Es.backgroundCube.uniforms),vertexShader:Es.backgroundCube.vertexShader,fragmentShader:Es.backgroundCube.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,B,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(kx.makeRotationFromEuler(v.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(em),c.material.toneMapped=Bt.getTransfer(_.colorSpace)!==Jt,(h!==_||u!==_.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,f=n.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new pn(new In(2,2),new Gi({name:"BackgroundMaterial",uniforms:Nr(Es.background.uniforms),vertexShader:Es.background.vertexShader,fragmentShader:Es.background.fragmentShader,side:ur,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=Bt.getTransfer(_.colorSpace)!==Jt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,f=n.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function D(R,v){R.getRGB(bh,lf(n)),t.buffers.color.setClear(bh.r,bh.g,bh.b,v,r)}function E(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(R,v=1){a.set(R),o=v,D(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,D(a,o)},render:g,addToRenderList:y,dispose:E}}function Xx(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(W,q,V,T,w){let N=!1,A=u(W,T,V,q);r!==A&&(r=A,c(r.object)),N=d(W,T,V,w),N&&m(W,T,V,w),w!==null&&e.update(w,n.ELEMENT_ARRAY_BUFFER),(N||a)&&(a=!1,E(W,q,V,T),w!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(w).buffer))}function l(){return n.createVertexArray()}function c(W){return n.bindVertexArray(W)}function h(W){return n.deleteVertexArray(W)}function u(W,q,V,T){let w=T.wireframe===!0,N=i[q.id];N===void 0&&(N={},i[q.id]=N);let A=W.isInstancedMesh===!0?W.id:0,L=N[A];L===void 0&&(L={},N[A]=L);let P=L[V.id];P===void 0&&(P={},L[V.id]=P);let F=P[w];return F===void 0&&(F=f(l()),P[w]=F),F}function f(W){let q=[],V=[],T=[];for(let w=0;w<t;w++)q[w]=0,V[w]=0,T[w]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:q,enabledAttributes:V,attributeDivisors:T,object:W,attributes:{},index:null}}function d(W,q,V,T){let w=r.attributes,N=q.attributes,A=0,L=V.getAttributes();for(let P in L)if(L[P].location>=0){let z=w[P],Q=N[P];if(Q===void 0&&(P==="instanceMatrix"&&W.instanceMatrix&&(Q=W.instanceMatrix),P==="instanceColor"&&W.instanceColor&&(Q=W.instanceColor)),z===void 0||z.attribute!==Q||Q&&z.data!==Q.data)return!0;A++}return r.attributesNum!==A||r.index!==T}function m(W,q,V,T){let w={},N=q.attributes,A=0,L=V.getAttributes();for(let P in L)if(L[P].location>=0){let z=N[P];z===void 0&&(P==="instanceMatrix"&&W.instanceMatrix&&(z=W.instanceMatrix),P==="instanceColor"&&W.instanceColor&&(z=W.instanceColor));let Q={};Q.attribute=z,z&&z.data&&(Q.data=z.data),w[P]=Q,A++}r.attributes=w,r.attributesNum=A,r.index=T}function x(){let W=r.newAttributes;for(let q=0,V=W.length;q<V;q++)W[q]=0}function p(W){g(W,0)}function g(W,q){let V=r.newAttributes,T=r.enabledAttributes,w=r.attributeDivisors;V[W]=1,T[W]===0&&(n.enableVertexAttribArray(W),T[W]=1),w[W]!==q&&(n.vertexAttribDivisor(W,q),w[W]=q)}function y(){let W=r.newAttributes,q=r.enabledAttributes;for(let V=0,T=q.length;V<T;V++)q[V]!==W[V]&&(n.disableVertexAttribArray(V),q[V]=0)}function D(W,q,V,T,w,N,A){A===!0?n.vertexAttribIPointer(W,q,V,w,N):n.vertexAttribPointer(W,q,V,T,w,N)}function E(W,q,V,T){x();let w=T.attributes,N=V.getAttributes(),A=q.defaultAttributeValues;for(let L in N){let P=N[L];if(P.location>=0){let F=w[L];if(F===void 0&&(L==="instanceMatrix"&&W.instanceMatrix&&(F=W.instanceMatrix),L==="instanceColor"&&W.instanceColor&&(F=W.instanceColor)),F!==void 0){let z=F.normalized,Q=F.itemSize,te=e.get(F);if(te===void 0)continue;let O=te.buffer,J=te.type,ae=te.bytesPerElement,ce=J===n.INT||J===n.UNSIGNED_INT||F.gpuType===Bc;if(F.isInterleavedBufferAttribute){let oe=F.data,Re=oe.isInterleavedBuffer===!0?oe.stride:oe.itemSize,Ve=F.offset;if(oe.isInstancedInterleavedBuffer||oe.isInstancedBufferAttribute){for(let Ee=0;Ee<P.locationSize;Ee++)g(P.location+Ee,oe.meshPerAttribute);W.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let Ee=0;Ee<P.locationSize;Ee++)p(P.location+Ee);n.bindBuffer(n.ARRAY_BUFFER,O);for(let Ee=0;Ee<P.locationSize;Ee++)D(P.location+Ee,Q/P.locationSize,J,z,Re*ae,(Ve+Q/P.locationSize*Ee)*ae,ce)}else{if(F.isInstancedBufferAttribute){for(let oe=0;oe<P.locationSize;oe++)g(P.location+oe,F.meshPerAttribute);W.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let oe=0;oe<P.locationSize;oe++)p(P.location+oe);n.bindBuffer(n.ARRAY_BUFFER,O);for(let oe=0;oe<P.locationSize;oe++)D(P.location+oe,Q/P.locationSize,J,z,Q*ae,Q/P.locationSize*oe*ae,ce)}}else if(A!==void 0){let z=A[L];if(z!==void 0)switch(z.length){case 2:n.vertexAttrib2fv(P.location,z);break;case 3:n.vertexAttrib3fv(P.location,z);break;case 4:n.vertexAttrib4fv(P.location,z);break;default:n.vertexAttrib1fv(P.location,z)}}}}y()}function R(){B();for(let W in i){let q=i[W];for(let V in q){let T=q[V];for(let w in T){let N=T[w];for(let A in N)h(N[A].object),delete N[A];delete T[w]}}delete i[W]}}function v(W){if(i[W.id]===void 0)return;let q=i[W.id];for(let V in q){let T=q[V];for(let w in T){let N=T[w];for(let A in N)h(N[A].object),delete N[A];delete T[w]}}delete i[W.id]}function _(W){for(let q in i){let V=i[q];for(let T in V){let w=V[T];if(w[W.id]===void 0)continue;let N=w[W.id];for(let A in N)h(N[A].object),delete N[A];delete w[W.id]}}}function S(W){for(let q in i){let V=i[q],T=W.isInstancedMesh===!0?W.id:0,w=V[T];if(w!==void 0){for(let N in w){let A=w[N];for(let L in A)h(A[L].object),delete A[L];delete w[N]}delete V[T],Object.keys(V).length===0&&delete i[q]}}}function B(){I(),a=!0,r!==s&&(r=s,c(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:B,resetDefaultState:I,dispose:R,releaseStatesOfGeometry:v,releaseStatesOfObject:S,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:p,disableUnusedAttributes:y}}function qx(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];t.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Yx(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==is&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let S=_===ns&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Mi&&_!==Ii&&!S&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(_t("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&_t("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&_t("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),D=n.getParameter(n.MAX_VARYING_VECTORS),E=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=n.getParameter(n.MAX_SAMPLES),v=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:y,maxVaryings:D,maxFragmentUniforms:E,maxSamples:R,samples:v}}function Zx(n){let e=this,t=null,i=0,s=!1,r=!1,a=new $i,o=new vt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,g=n.get(u);if(!s||m===null||m.length===0||r&&!p)r?h(null):c();else{let y=r?0:i,D=y*4,E=g.clippingState||null;l.value=E,E=h(m,f,D,d);for(let R=0;R!==D;++R)E[R]=t[R];g.clippingState=E,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,f,d,m){let x=u!==null?u.length:0,p=null;if(x!==0){if(p=l.value,m!==!0||p===null){let g=d+x*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(p===null||p.length<g)&&(p=new Float32Array(g));for(let D=0,E=d;D!==x;++D,E+=4)a.copy(u[D]).applyMatrix4(y,o),a.normal.toArray(p,E),p[E+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}var Up=256,Jx=3,$x=20,tm=256,nm=16,Kx=3,jx=new X,Qx=new yt,Da=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Th(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=jx}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(Qx));let p=new Ca(i,s,h);return p.position.copy(o),p.update(l,e),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=m,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Up,Mh(e))}_fromTexture(e,t){e.mapping===Hs||e.mapping===dr?this._setSize(e.image.length===0?Up:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=wh(e,!1,!1),i=Math.log2(e)-Jx;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=wh(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=e1(),this._integrationMaterial=t1());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/nm);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-Kx)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(tm*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=n1());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function e1(){return Na("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${tm}u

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
	`)}function t1(){return Na("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:nm}},`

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
	`)}function n1(){return Na("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${$x}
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
	`)}function i1(n){let e=new WeakMap,t=new WeakMap,i=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Do||d===No)if(e.has(f)){let m=e.get(f).texture;return o(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let x=new Wo(m.height);return x.fromEquirectangularTexture(n,f),e.set(f,x),f.addEventListener("dispose",c),o(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,m=d===Do||d===No,x=d===Hs||d===dr;if(m||x){let p=t.get(f),g=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return i===null&&(i=new Da(n)),p=m?i.fromEquirectangular(f,p):i.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),p.texture;if(p!==void 0)return p.texture;{let y=f.image;return m&&y&&y.height>0||x&&y&&l(y)?(i===null&&(i=new Da(n)),p=m?i.fromEquirectangular(f):i.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),f.addEventListener("dispose",h),p.texture):null}}}return f}function o(f,d){return d===Do?f.mapping=Hs:d===No&&(f.mapping=dr),f}function l(f){let d=0,m=6;for(let x=0;x<m;x++)f[x]!==void 0&&d++;return d===m}function c(f){let d=f.target;d.removeEventListener("dispose",c);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function s1(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Hi("WebGLRenderer: "+i+" extension not supported."),s}}}function r1(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let p in m.attributes)e.remove(m.attributes[p]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let x=r.get(m);x&&(e.remove(x),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function h(m){let x=m.attributes;for(let p in x)e.update(x[p],n.ARRAY_BUFFER)}function u(m){let x=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let y=x!==null?x.count:p.count-1,D=p.count>=65535?co:lo,E=new D(Math.ceil(y/3)*6,1),R=E.array;if(x!==null){let _=x.array;g=x.version;for(let S=0,B=0;S<y;S+=3){let I=_[S+0],W=_[S+1],q=_[S+2];R[B++]=I,R[B++]=W,R[B++]=W,R[B++]=q,R[B++]=q,R[B++]=I}}else{g=p.version;for(let _=0,S=0;_<y;_+=3){let B=_+0,I=_+1,W=_+2;R[S++]=B,R[S++]=I,R[S++]=I,R[S++]=W,R[S++]=W,R[S++]=B}}E.version=g;let v=r.get(m);v&&e.remove(v),r.set(m,E)}function f(m){let x=r.get(m);if(x){let p=m.index;p!==null&&x.version<p.version&&u(m)}else u(m);return r.get(m)}function d(){for(let m in s){let x=s[m].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function a1(n,e,t){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){n.drawElements(i,f,r,u*a),t.update(f,i,1)}function c(u,f,d){d!==0&&(n.drawElementsInstanced(i,f,r,u*a,d),t.update(f,i,d))}function h(u,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,d);let x=0;for(let p=0;p<d;p++)x+=f[p];t.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function o1(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:ft("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function l1(n,e,t){let i=new WeakMap,s=new rn;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(o);if(f===void 0||f.count!==u){let B=function(){_.dispose(),i.delete(o),o.removeEventListener("dispose",B)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],D=0;d===!0&&(D=1),m===!0&&(D=2),x===!0&&(D=3);let E=o.attributes.position.count*D,R=1;E>e.maxTextureSize&&(R=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let v=new Float32Array(E*R*4*u),_=new oo(v,E,R,u);_.type=Ii,_.needsUpdate=!0;let S=D*4;for(let I=0;I<u;I++){let W=p[I],q=g[I],V=y[I],T=E*R*4*I;for(let w=0;w<W.count;w++){let N=w*S;d===!0&&(s.fromBufferAttribute(W,w),v[T+N+0]=s.x,v[T+N+1]=s.y,v[T+N+2]=s.z,v[T+N+3]=0),m===!0&&(s.fromBufferAttribute(q,w),v[T+N+4]=s.x,v[T+N+5]=s.y,v[T+N+6]=s.z,v[T+N+7]=0),x===!0&&(s.fromBufferAttribute(V,w),v[T+N+8]=s.x,v[T+N+9]=s.y,v[T+N+10]=s.z,v[T+N+11]=V.itemSize===4?s.w:1)}}f={count:u,texture:_,size:new ge(E,R)},i.set(o,f),o.addEventListener("dispose",B)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let m=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function c1(n,e,t,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,f=e.get(c,u);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var h1={[Gu]:"LINEAR_TONE_MAPPING",[Vu]:"REINHARD_TONE_MAPPING",[ku]:"CINEON_TONE_MAPPING",[Wu]:"ACES_FILMIC_TONE_MAPPING",[qu]:"AGX_TONE_MAPPING",[Lo]:"NEUTRAL_TONE_MAPPING",[Xu]:"CUSTOM_TONE_MAPPING"};function u1(n,e,t,i,s,r){let a=new Ri(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new an;h.setAttribute("position",new bt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new bt([0,2,0,0,2,0],2));let u=new Mc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new pn(h,u),d=new Po(-1,1,1,-1,0,1),m=null,x=null,p=!1,g,y=null,D=[],E=!1,R=performance.now();this.setSize=function(v,_){a.setSize(v,_),o!==null&&o.setSize(v,_),l!==null&&l.setSize(v,_);for(let S=0;S<D.length;S++){let B=D[S];B.setSize&&B.setSize(v,_)}},this.setEffects=function(v){D=v,E=D.length>0&&D[0].isRenderPass===!0;let _=a.width,S=a.height;D.length>0&&o===null&&(o=new Ri(_,S,{type:ns,depthBuffer:!1,stencilBuffer:!1}),l=new Ri(_,S,{type:ns,depthBuffer:!1,stencilBuffer:!1}));let B=s===!0&&D.some(I=>I.needsDepthTexture===!0);B!==(a.depthTexture!==null)&&(B===!0&&c===null&&(c=new Bs(_,S),r===!0&&(c.format=Ss,c.type=Dr)),a.dispose(),a.depthTexture=B?c:null,a.resolveDepthBuffer=B,a.storeMultisampledDepthBuffer=B);for(let I=0;I<D.length;I++){let W=D[I];W.setSize&&W.setSize(_,S),B&&W.needsDepthTexture===!0&&W.setDepthTexture&&W.setDepthTexture(c)}},this.begin=function(v,_){if(p||v.toneMapping===Ms&&D.length===0)return!1;if(y=_,_!==null){let S=_.width,B=_.height;(a.width!==S||a.height!==B)&&this.setSize(S,B)}return E===!1&&v.setRenderTarget(a),g=v.toneMapping,v.toneMapping=Ms,!0},this.hasRenderPass=function(){return E},this.end=function(v){v.toneMapping=g,p=!0;let _=performance.now(),S=(_-R)/1e3;R=_;let B=a,I=o;for(let W=0;W<D.length;W++){let q=D[W];q.enabled!==!1&&(q.render(v,I,B,S),q.needsSwap!==!1&&(B=I,I=I===o?l:o))}if(m!==v.outputColorSpace||x!==v.toneMapping){m=v.outputColorSpace,x=v.toneMapping,u.defines={},Bt.getTransfer(m)===Jt&&(u.defines.SRGB_TRANSFER="");let W=h1[x];W&&(u.defines[W]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=B.texture,v.setRenderTarget(y),v.render(f,d),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var im=new ci,sm=new Bs(1,1),rm=new go(1),am=new oo,om=new pc,lm=new mo,Fp=[],Op=[],Bp=new Float32Array(16),zp=new Float32Array(9),Hp=new Float32Array(4);function Ua(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Fp[s];if(r===void 0&&(r=new Float32Array(s),Fp[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Ln(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Dn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Rh(n,e){let t=Op[e];t===void 0&&(t=new Int32Array(e),Op[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function f1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function d1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ln(t,e))return;n.uniform2fv(this.addr,e),Dn(t,e)}}function p1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ln(t,e))return;n.uniform3fv(this.addr,e),Dn(t,e)}}function m1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ln(t,e))return;n.uniform4fv(this.addr,e),Dn(t,e)}}function g1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ln(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Dn(t,e)}else{if(Ln(t,i))return;Hp.set(i),n.uniformMatrix2fv(this.addr,!1,Hp),Dn(t,i)}}function _1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ln(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Dn(t,e)}else{if(Ln(t,i))return;zp.set(i),n.uniformMatrix3fv(this.addr,!1,zp),Dn(t,i)}}function x1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ln(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Dn(t,e)}else{if(Ln(t,i))return;Bp.set(i),n.uniformMatrix4fv(this.addr,!1,Bp),Dn(t,i)}}function y1(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function v1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ln(t,e))return;n.uniform2iv(this.addr,e),Dn(t,e)}}function M1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ln(t,e))return;n.uniform3iv(this.addr,e),Dn(t,e)}}function S1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ln(t,e))return;n.uniform4iv(this.addr,e),Dn(t,e)}}function b1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function E1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ln(t,e))return;n.uniform2uiv(this.addr,e),Dn(t,e)}}function T1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ln(t,e))return;n.uniform3uiv(this.addr,e),Dn(t,e)}}function w1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ln(t,e))return;n.uniform4uiv(this.addr,e),Dn(t,e)}}function Ch(n){return n.version===0&&(n.compareFunction=sf,n.needsUpdate=!0),n}function A1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Ch(sm):r=im,t.setTexture2D(e||r,s)}function R1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||om,s)}function C1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Ch(rm):r=lm,t.setTextureCube(e||r,s)}function P1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||am,s)}function I1(n){switch(n){case 5126:return f1;case 35664:return d1;case 35665:return p1;case 35666:return m1;case 35674:return g1;case 35675:return _1;case 35676:return x1;case 5124:case 35670:return y1;case 35667:case 35671:return v1;case 35668:case 35672:return M1;case 35669:case 35673:return S1;case 5125:return b1;case 36294:return E1;case 36295:return T1;case 36296:return w1;case 35678:case 36198:case 36298:case 36306:case 35682:return A1;case 35679:case 36299:case 36307:return R1;case 35680:case 36300:case 36308:case 36293:return C1;case 36289:case 36303:case 36311:case 36292:return P1}}function L1(n,e){n.uniform1fv(this.addr,e)}function D1(n,e){let t=Ua(e,this.size,2);n.uniform2fv(this.addr,t)}function N1(n,e){let t=Ua(e,this.size,3);n.uniform3fv(this.addr,t)}function U1(n,e){let t=Ua(e,this.size,4);n.uniform4fv(this.addr,t)}function F1(n,e){let t=Ua(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function O1(n,e){let t=Ua(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function B1(n,e){let t=Ua(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function z1(n,e){n.uniform1iv(this.addr,e)}function H1(n,e){n.uniform2iv(this.addr,e)}function G1(n,e){n.uniform3iv(this.addr,e)}function V1(n,e){n.uniform4iv(this.addr,e)}function k1(n,e){n.uniform1uiv(this.addr,e)}function W1(n,e){n.uniform2uiv(this.addr,e)}function X1(n,e){n.uniform3uiv(this.addr,e)}function q1(n,e){n.uniform4uiv(this.addr,e)}function Y1(n,e,t){let i=this.cache,s=e.length,r=Rh(t,s);Ln(i,r)||(n.uniform1iv(this.addr,r),Dn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Ch(sm):a=im;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Z1(n,e,t){let i=this.cache,s=e.length,r=Rh(t,s);Ln(i,r)||(n.uniform1iv(this.addr,r),Dn(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||om,r[a])}function J1(n,e,t){let i=this.cache,s=e.length,r=Rh(t,s);Ln(i,r)||(n.uniform1iv(this.addr,r),Dn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Ch(rm):a=lm;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function $1(n,e,t){let i=this.cache,s=e.length,r=Rh(t,s);Ln(i,r)||(n.uniform1iv(this.addr,r),Dn(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||am,r[a])}function K1(n){switch(n){case 5126:return L1;case 35664:return D1;case 35665:return N1;case 35666:return U1;case 35674:return F1;case 35675:return O1;case 35676:return B1;case 5124:case 35670:return z1;case 35667:case 35671:return H1;case 35668:case 35672:return G1;case 35669:case 35673:return V1;case 5125:return k1;case 36294:return W1;case 36295:return X1;case 36296:return q1;case 35678:case 36198:case 36298:case 36306:case 35682:return Y1;case 35679:case 36299:case 36307:return Z1;case 35680:case 36300:case 36308:case 36293:return J1;case 36289:case 36303:case 36311:case 36292:return $1}}var vf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=I1(t.type)}},Mf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=K1(t.type)}},Sf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},_f=/(\w+)(\])?(\[|\.)?/g;function Gp(n,e){n.seq.push(e),n.map[e.id]=e}function j1(n,e,t){let i=n.name,s=i.length;for(_f.lastIndex=0;;){let r=_f.exec(i),a=_f.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Gp(t,c===void 0?new vf(o,n,e):new Mf(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new Sf(o),Gp(t,u)),t=u}}}var La=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);j1(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function Vp(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Q1=37297,ey=0;function ty(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var kp=new vt;function ny(n){Bt._getMatrix(kp,Bt.workingColorSpace,n);let e=`mat3( ${kp.elements.map(t=>t.toFixed(4))} )`;switch(Bt.getTransfer(n)){case so:return[e,"LinearTransferOETF"];case Jt:return[e,"sRGBTransferOETF"];default:return _t("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Wp(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+ty(n.getShaderSource(e),o)}else return r}function iy(n,e){let t=ny(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var sy={[Gu]:"Linear",[Vu]:"Reinhard",[ku]:"Cineon",[Wu]:"ACESFilmic",[qu]:"AgX",[Lo]:"Neutral",[Xu]:"Custom"};function ry(n,e){let t=sy[e];return t===void 0?(_t("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Eh=new X;function ay(){Bt.getLuminanceCoefficients(Eh);let n=Eh.x.toFixed(4),e=Eh.y.toFixed(4),t=Eh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function oy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ko).join(`
`)}function ly(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function cy(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function ko(n){return n!==""}function Xp(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function qp(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var hy=/^[ \t]*#include +<([\w\d./]+)>/gm;function bf(n){return n.replace(hy,uy)}function uy(n,e){let t=Lt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return bf(t)}var fy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yp(n){return n.replace(fy,dy)}function dy(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Zp(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var py={[Rr]:"SHADOWMAP_TYPE_PCF",[Pa]:"SHADOWMAP_TYPE_VSM"};function my(n){return py[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var gy={[dr]:"ENVMAP_MODE_REFRACTION"};function _y(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":gy[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var xy={[Fc]:"ENVMAP_BLENDING_MULTIPLY",[ap]:"ENVMAP_BLENDING_MIX",[op]:"ENVMAP_BLENDING_ADD"};function yy(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":xy[n.combine]||"ENVMAP_BLENDING_NONE"}function vy(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=my(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=_y(t),u=yy(t),f=oy(t),d=ly(r),m=s.createProgram(),x,p,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(ko).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(ko).join(`
`),p.length>0&&(p+=`
`)):(x=[Zp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ko).join(`
`),p=[Zp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ms?"#define TONE_MAPPING":"",t.toneMapping!==Ms?Lt.tonemapping_pars_fragment:"",t.toneMapping!==Ms?ry("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Lt.colorspace_pars_fragment,iy("linearToOutputTexel",t.outputColorSpace),ay(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ko).join(`
`)),a=bf(a),a=Xp(a,t),a=qp(a,t),o=bf(o),o=Xp(o,t),o=qp(o,t),a=Yp(a),o=Yp(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",t.glslVersion===af?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===af?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=g+x+a,D=g+p+o,E=Vp(s,s.VERTEX_SHADER,y),R=Vp(s,s.FRAGMENT_SHADER,D);s.attachShader(m,E),s.attachShader(m,R),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function v(I){if(n.debug.checkShaderErrors){let W=s.getProgramInfoLog(m)||"",q=s.getShaderInfoLog(E)||"",V=s.getShaderInfoLog(R)||"",T=W.trim(),w=q.trim(),N=V.trim(),A=!0,L=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(A=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,E,R);else{let P=Wp(s,E,"vertex"),F=Wp(s,R,"fragment");ft("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+T+`
`+P+`
`+F)}else T!==""?_t("WebGLProgram: Program Info Log:",T):(w===""||N==="")&&(L=!1);L&&(I.diagnostics={runnable:A,programLog:T,vertexShader:{log:w,prefix:x},fragmentShader:{log:N,prefix:p}})}s.deleteShader(E),s.deleteShader(R),_=new La(s,m),S=cy(s,m)}let _;this.getUniforms=function(){return _===void 0&&v(this),_};let S;this.getAttributes=function(){return S===void 0&&v(this),S};let B=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=s.getProgramParameter(m,Q1)),B},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ey++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=E,this.fragmentShader=R,this}var My=0,Ef=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Tf(e),t.set(e,i)),i}},Tf=class{constructor(e){this.id=My++,this.code=e,this.usedTimes=0}};function Sy(n){return n===pr||n===zo||n===Ho}function by(n,e,t,i,s,r){let a=new _a,o=new Ef,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,S,B,I,W,q){let V=I.fog,T=W.geometry,w=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?I.environment:null,N=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,A=e.get(_.envMap||w,N),L=f[_.type],P=i.precision;_.precision!==null&&(P=i.getMaxPrecision(_.precision),P!==_.precision&&_t("WebGLProgram.getParameters:",_.precision,"not supported, using",P,"instead."));let F=T.morphAttributes.position||T.morphAttributes.normal||T.morphAttributes.color,z=F!==void 0?F.length:0,Q=0;T.morphAttributes.position!==void 0&&(Q=1),T.morphAttributes.normal!==void 0&&(Q=2),T.morphAttributes.color!==void 0&&(Q=3);let te,O,J,ae;if(L){let He=Es[L];te=He.vertexShader,O=He.fragmentShader}else{te=_.vertexShader,O=_.fragmentShader;let He=o.getVertexShaderStage(_),wt=o.getFragmentShaderStage(_);o.update(_,He,wt),J=He.id,ae=wt.id}let ce=n.getRenderTarget(),oe=n.state.buffers.depth.getReversed(),Re=W.isInstancedMesh===!0,Ve=W.isBatchedMesh===!0,Ee=!!_.map,Ye=!!_.matcap,ye=!!A,j=ye&&A.isPMREMTexture===!0,me=!!_.aoMap,pe=!!_.lightMap,ze=!!_.bumpMap&&_.wireframe===!1,Ie=!!_.normalMap,pt=!!_.displacementMap,Je=!!_.emissiveMap,At=!!_.metalnessMap,Rt=!!_.roughnessMap,Gt=_.anisotropy>0,Z=_.clearcoat>0,yn=_.diffuseRoughness>0,Ct=_.dispersion>0,qt=_.retroreflectivity>0,Te=_.iridescence>0,cn=_.sheen>0,ot=_.transmission>0,mt=Gt&&!!_.anisotropyMap,U=Z&&!!_.clearcoatMap,M=Z&&!!_.clearcoatNormalMap,ne=Z&&!!_.clearcoatRoughnessMap,xe=yn&&!!_.diffuseRoughnessMap,de=Te&&!!_.iridescenceMap,Le=Te&&!!_.iridescenceThicknessMap,Ue=cn&&!!_.sheenColorMap,ue=cn&&!!_.sheenRoughnessMap,fe=!!_.specularMap,Ce=!!_.specularColorMap,Ze=!!_.specularIntensityMap,H=ot&&!!_.transmissionMap,he=ot&&!!_.thicknessMap,ve=!!_.gradientMap,Ae=!!_.alphaMap,Fe=_.alphaTest>0,Oe=!!_.alphaHash,st=!!_.extensions,_e=Ms;_.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(_e=n.toneMapping);let St=j?A.isCompressedCubeTexture?A.image[0].mipmaps:A.mipmaps:null,je={shaderID:L,shaderType:_.type,shaderName:_.name,vertexShader:te,fragmentShader:O,defines:_.defines,customVertexShaderID:J,customFragmentShaderID:ae,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:P,batching:Ve,batchingColor:Ve&&W._colorsTexture!==null,instancing:Re,instancingColor:Re&&W.instanceColor!==null,instancingMorph:Re&&W.morphTexture!==null,outputColorSpace:ce===null?n.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:Bt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ee,matcap:Ye,envMap:ye,envMapMode:ye&&A.mapping,envMapPMREM:j,envMapMaxLod:j?St.length-1:null,envMapSize:j?St[0].width:null,aoMap:me,lightMap:pe,bumpMap:ze,normalMap:Ie,displacementMap:pt,emissiveMap:Je,normalMapObjectSpace:Ie&&_.normalMapType===hp,normalMapTangentSpace:Ie&&_.normalMapType===Go,packedNormalMap:Ie&&_.normalMapType===Go&&Sy(_.normalMap.format),metalnessMap:At,roughnessMap:Rt,anisotropy:Gt,anisotropyMap:mt,clearcoat:Z,clearcoatMap:U,clearcoatNormalMap:M,clearcoatRoughnessMap:ne,diffuseRoughness:yn,diffuseRoughnessMap:xe,dispersion:Ct,retroreflection:qt,iridescence:Te,iridescenceMap:de,iridescenceThicknessMap:Le,sheen:cn,sheenColorMap:Ue,sheenRoughnessMap:ue,specularMap:fe,specularColorMap:Ce,specularIntensityMap:Ze,transmission:ot,transmissionMap:H,thicknessMap:he,gradientMap:ve,opaque:_.transparent===!1&&_.blending===fr&&_.alphaToCoverage===!1,alphaMap:Ae,alphaTest:Fe,alphaHash:Oe,combine:_.combine,mapUv:Ee&&d(_.map.channel),aoMapUv:me&&d(_.aoMap.channel),lightMapUv:pe&&d(_.lightMap.channel),bumpMapUv:ze&&d(_.bumpMap.channel),normalMapUv:Ie&&d(_.normalMap.channel),displacementMapUv:pt&&d(_.displacementMap.channel),emissiveMapUv:Je&&d(_.emissiveMap.channel),metalnessMapUv:At&&d(_.metalnessMap.channel),roughnessMapUv:Rt&&d(_.roughnessMap.channel),anisotropyMapUv:mt&&d(_.anisotropyMap.channel),clearcoatMapUv:U&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:M&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:xe&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:de&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:Le&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:Ue&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:ue&&d(_.sheenRoughnessMap.channel),specularMapUv:fe&&d(_.specularMap.channel),specularColorMapUv:Ce&&d(_.specularColorMap.channel),specularIntensityMapUv:Ze&&d(_.specularIntensityMap.channel),transmissionMapUv:H&&d(_.transmissionMap.channel),thicknessMapUv:he&&d(_.thicknessMap.channel),alphaMapUv:Ae&&d(_.alphaMap.channel),vertexTangents:!!T.attributes.tangent&&(Ie||Gt),vertexNormals:!!T.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!T.attributes.color&&T.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!T.attributes.uv&&(Ee||Ae),fog:!!V,useFog:_.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||T.attributes.normal===void 0&&Ie===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:oe,skinning:W.isSkinnedMesh===!0,hasPositionAttribute:T.attributes.position!==void 0,morphTargets:T.morphAttributes.position!==void 0,morphNormals:T.morphAttributes.normal!==void 0,morphColors:T.morphAttributes.color!==void 0,morphTargetsCount:z,morphTextureStride:Q,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:q.filter(He=>He.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&B.length>0,shadowMapType:n.shadowMap.type,toneMapping:_e,decodeVideoTexture:Ee&&_.map.isVideoTexture===!0&&Bt.getTransfer(_.map.colorSpace)===Jt,decodeVideoTextureEmissive:Je&&_.emissiveMap.isVideoTexture===!0&&Bt.getTransfer(_.emissiveMap.colorSpace)===Jt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===mn,flipSided:_.side===Jn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:st&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(st&&_.extensions.multiDraw===!0||Ve)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return je.vertexUv1s=l.has(1),je.vertexUv2s=l.has(2),je.vertexUv3s=l.has(3),l.clear(),je}function x(_){let S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(let B in _.defines)S.push(B),S.push(_.defines[B]);return _.isRawShaderMaterial===!1&&(p(S,_),g(S,_)),S.push(_.customProgramCacheKey),S.join()}function p(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapPMREM),_.push(S.envMapMaxLod),_.push(S.envMapSize),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.diffuseRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.numSunLights),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numSunLightShadows),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbeGrids),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function g(_,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function y(_){let S=f[_.type],B;if(S){let I=Es[S];B=Cp.clone(I.uniforms)}else B=_.uniforms;return B}function D(_,S){let B=h.get(S);return B!==void 0?++B.usedTimes:(B=new vy(n,S,_,s),c.push(B),h.set(S,B)),B}function E(_){if(--_.usedTimes===0){let S=c.indexOf(_);c[S]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function R(_){o.remove(_)}function v(){o.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:y,acquireProgram:D,releaseProgram:E,releaseShaderCache:R,programs:c,dispose:v}}function Ey(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Ty(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Jp(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function $p(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,m,x,p,g){let y=n[e];return y===void 0?(y={id:f.id,object:f,geometry:d,material:m,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:p,group:g},n[e]=y):(y.id=f.id,y.object=f,y.geometry=d,y.material=m,y.materialVariant=a(f),y.groupOrder=x,y.renderOrder=f.renderOrder,y.z=p,y.group=g),e++,y}function l(f,d,m,x,p,g,y){y.reversedDepth===!0&&(p=-p);let D=o(f,d,m,x,p,g);m.transmission>0?i.push(D):m.transparent===!0?s.push(D):t.push(D)}function c(f,d,m,x,p,g){let y=o(f,d,m,x,p,g);m.transmission>0?i.unshift(y):m.transparent===!0?s.unshift(y):t.unshift(y)}function h(f,d){t.length>1&&t.sort(f||Ty),i.length>1&&i.sort(d||Jp),s.length>1&&s.sort(d||Jp)}function u(){for(let f=e,d=n.length;f<d;f++){let m=n[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function wy(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new $p,n.set(i,[a])):s>=r.length?(a=new $p,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Ay(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new X,color:new yt};break;case"SpotLight":t={position:new X,direction:new X,color:new yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new X,color:new yt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new X,skyColor:new yt,groundColor:new yt};break;case"RectAreaLight":t={color:new yt,position:new X,halfWidth:new X,halfHeight:new X};break}return n[e.id]=t,t}}}function Ry(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Cy=0;function Py(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Iy(n){let e=new Ay,t=Ry(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new X,r=new Ot,a=new Ot;function o(c){let h=0,u=0,f=0,d=0,m=0,x=0,p=0,g=0,y=0,D=0,E=0,R=0,v=0,_=0,S=0,B=0;c.sort(Py);for(let W=0,q=c.length;W<q;W++){let V=c[W],T=V.color,w=V.intensity,N=V.distance,A=null;if(V.shadow&&V.shadow.map&&(V.shadow.map.texture.format===pr?A=V.shadow.map.texture:A=V.shadow.map.depthTexture||V.shadow.map.texture),V.isAmbientLight)h+=T.r*w,u+=T.g*w,f+=T.b*w;else if(V.isSunLight){let L=e.get(V);if(L.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){let P=V.shadow,F=t.get(V);F.shadowIntensity=P.intensity,F.shadowBias=P.bias,F.shadowNormalBias=P.normalBias,F.shadowRadius=P.radius,F.shadowMapSize.copy(P.mapSize).multiply(P.getFrameExtents()),i.sunShadow[m]=F,i.sunShadowMap[m]=A;let z=P.getViewportCount();for(let Q=0;Q<z;Q++)i.sunShadowMatrix[x+Q]=P.getMatrix(Q),i.sunShadowCascade[x+Q]=P._cascadeData[Q];x+=z,m++}i.sun[d]=L,d++}else if(V.isDirectionalLight){let L=e.get(V);if(L.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){let P=V.shadow,F=t.get(V);F.shadowIntensity=P.intensity,F.shadowBias=P.bias,F.shadowNormalBias=P.normalBias,F.shadowRadius=P.radius,F.shadowMapSize=P.mapSize,i.directionalShadow[p]=F,i.directionalShadowMap[p]=A,i.directionalShadowMatrix[p]=V.shadow.matrix,R++}i.directional[p]=L,p++}else if(V.isSpotLight){let L=e.get(V);L.position.setFromMatrixPosition(V.matrixWorld),L.color.copy(T).multiplyScalar(w),L.distance=N,L.coneCos=Math.cos(V.angle),L.penumbraCos=Math.cos(V.angle*(1-V.penumbra)),L.decay=V.decay,i.spot[y]=L;let P=V.shadow;if(V.map&&(i.spotLightMap[S]=V.map,S++,P.updateMatrices(V),V.castShadow&&B++),i.spotLightMatrix[y]=P.matrix,V.castShadow){let F=t.get(V);F.shadowIntensity=P.intensity,F.shadowBias=P.bias,F.shadowNormalBias=P.normalBias,F.shadowRadius=P.radius,F.shadowMapSize=P.mapSize,i.spotShadow[y]=F,i.spotShadowMap[y]=A,_++}y++}else if(V.isRectAreaLight){let L=e.get(V);L.color.copy(T).multiplyScalar(w),L.halfWidth.set(V.width*.5,0,0),L.halfHeight.set(0,V.height*.5,0),i.rectArea[D]=L,D++}else if(V.isPointLight){let L=e.get(V);if(L.color.copy(V.color).multiplyScalar(V.intensity),L.distance=V.distance,L.decay=V.decay,V.castShadow){let P=V.shadow,F=t.get(V);F.shadowIntensity=P.intensity,F.shadowBias=P.bias,F.shadowNormalBias=P.normalBias,F.shadowRadius=P.radius,F.shadowMapSize=P.mapSize,F.shadowCameraNear=P.camera.near,F.shadowCameraFar=P.camera.far,i.pointShadow[g]=F,i.pointShadowMap[g]=A,i.pointShadowMatrix[g]=V.shadow.matrix,v++}i.point[g]=L,g++}else if(V.isHemisphereLight){let L=e.get(V);L.skyColor.copy(V.color).multiplyScalar(w),L.groundColor.copy(V.groundColor).multiplyScalar(w),i.hemi[E]=L,E++}}D>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=We.LTC_FLOAT_1,i.rectAreaLTC2=We.LTC_FLOAT_2):(i.rectAreaLTC1=We.LTC_HALF_1,i.rectAreaLTC2=We.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let I=i.hash;(I.sunLength!==d||I.directionalLength!==p||I.pointLength!==g||I.spotLength!==y||I.rectAreaLength!==D||I.hemiLength!==E||I.numSunShadows!==m||I.numDirectionalShadows!==R||I.numPointShadows!==v||I.numSpotShadows!==_||I.numSpotMaps!==S)&&(i.sun.length=d,i.directional.length=p,i.spot.length=y,i.rectArea.length=D,i.point.length=g,i.hemi.length=E,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.directionalShadowMatrix.length=R,i.pointShadow.length=v,i.pointShadowMap.length=v,i.pointShadowMatrix.length=v,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+S-B,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=B,I.sunLength=d,I.directionalLength=p,I.pointLength=g,I.spotLength=y,I.rectAreaLength=D,I.hemiLength=E,I.numSunShadows=m,I.numDirectionalShadows=R,I.numPointShadows=v,I.numSpotShadows=_,I.numSpotMaps=S,i.version=Cy++)}function l(c,h){let u=0,f=0,d=0,m=0,x=0,p=0,g=h.matrixWorldInverse;for(let y=0,D=c.length;y<D;y++){let E=c[y];if(E.isSunLight){let R=i.sun[u];R.direction.setFromMatrixPosition(E.matrixWorld),R.direction.transformDirection(g),u++}else if(E.isDirectionalLight){let R=i.directional[f];R.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(g),f++}else if(E.isSpotLight){let R=i.spot[m];R.position.setFromMatrixPosition(E.matrixWorld),R.position.applyMatrix4(g),R.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(g),m++}else if(E.isRectAreaLight){let R=i.rectArea[x];R.position.setFromMatrixPosition(E.matrixWorld),R.position.applyMatrix4(g),a.identity(),r.copy(E.matrixWorld),r.premultiply(g),a.extractRotation(r),R.halfWidth.set(E.width*.5,0,0),R.halfHeight.set(0,E.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),x++}else if(E.isPointLight){let R=i.point[d];R.position.setFromMatrixPosition(E.matrixWorld),R.position.applyMatrix4(g),d++}else if(E.isHemisphereLight){let R=i.hemi[p];R.direction.setFromMatrixPosition(E.matrixWorld),R.direction.transformDirection(g),p++}}}return{setup:o,setupView:l,state:i}}function Kp(n){let e=new Iy(n),t=[],i=[],s=[];function r(u){h.camera=u,t.length=0,i.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){i.push(u)}function l(){e.setup(t),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Ly(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Kp(n),e.set(s,[o])):r>=a.length?(o=new Kp(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var Dy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ny=`uniform sampler2D shadow_pass;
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
}`,Uy=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],Fy=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],jp=new Ot,Vo=new X,xf=new X;function Oy(n,e,t){let i=new nr,s=new ge,r=new ge,a=new rn,o=new Sc,l=new bc,c={},h=t.maxTextureSize,u={[ur]:Jn,[Jn]:ur,[mn]:mn},f=new Gi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ge},radius:{value:4}},vertexShader:Dy,fragmentShader:Ny}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new an;m.setAttribute("position",new ei(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new pn(m,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rr;let g=this.type;this.render=function(v,_,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||v.length===0)return;this.type===Gd&&(_t("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Rr);let B=n.getRenderTarget(),I=n.getActiveCubeFace(),W=n.getActiveMipmapLevel(),q=n.state;q.setBlending(Cr),q.buffers.depth.getReversed()===!0?q.buffers.color.setClear(0,0,0,0):q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);let V=g!==this.type;V&&_.traverse(function(T){T.material&&(Array.isArray(T.material)?T.material.forEach(w=>w.needsUpdate=!0):T.material.needsUpdate=!0)});for(let T=0,w=v.length;T<w;T++){let N=v[T],A=N.shadow;if(A===void 0){_t("WebGLShadowMap:",N,"has no shadow.");continue}if(A.autoUpdate===!1&&A.needsUpdate===!1)continue;s.copy(A.mapSize);let L=A.getFrameExtents();s.multiply(L),r.copy(A.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/L.x),s.x=r.x*L.x,A.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/L.y),s.y=r.y*L.y,A.mapSize.y=r.y));let P=n.state.buffers.depth.getReversed();if(A.camera._reversedDepth=P,A.map===null||V===!0){if(A.map!==null&&(A.map.depthTexture!==null&&(A.map.depthTexture.dispose(),A.map.depthTexture=null),A.map.dispose()),this.type===Pa){if(N.isPointLight){_t("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}A.map=new Ri(s.x,s.y,{format:pr,type:ns,minFilter:li,magFilter:li,generateMipmaps:!1}),A.map.texture.name=N.name+".shadowMap",A.map.depthTexture=new Bs(s.x,s.y,Ii),A.map.depthTexture.name=N.name+".shadowMapDepth",A.map.depthTexture.format=ms,A.map.depthTexture.compareFunction=null,A.map.depthTexture.minFilter=xn,A.map.depthTexture.magFilter=xn}else N.isPointLight?(A.map=new Wo(s.x),A.map.depthTexture=new go(s.x,ts)):(A.map=new Ri(s.x,s.y),A.map.depthTexture=new Bs(s.x,s.y,ts)),A.map.depthTexture.name=N.name+".shadowMap",A.map.depthTexture.format=ms,this.type===Rr?(A.map.depthTexture.compareFunction=P?nf:tf,A.map.depthTexture.minFilter=li,A.map.depthTexture.magFilter=li):(A.map.depthTexture.compareFunction=null,A.map.depthTexture.minFilter=xn,A.map.depthTexture.magFilter=xn);A.camera.updateProjectionMatrix()}A.map.isWebGLCubeRenderTarget!==!0&&(A.map.width!==s.x||A.map.height!==s.y)&&A.map.setSize(s.x,s.y);let F=A.map.isWebGLCubeRenderTarget?6:A.getViewportCount();N.isPointLight!==!0&&A.updateMatrices(N,S);let z=(A.camera.layers.mask&4294967294)!==0?A.camera.layers:S.layers;for(let Q=0;Q<F;Q++){let te=A.getCamera(Q);if(N.isPointLight){let O=A.camera,J=A.matrix,ae=N.distance||O.far;ae!==O.far&&(O.far=ae,O.updateProjectionMatrix()),Vo.setFromMatrixPosition(N.matrixWorld),O.position.copy(Vo),xf.copy(O.position),xf.add(Uy[Q]),O.up.copy(Fy[Q]),O.lookAt(xf),O.updateMatrixWorld(),J.makeTranslation(-Vo.x,-Vo.y,-Vo.z),jp.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),A._frustum.setFromProjectionMatrix(jp,O.coordinateSystem,O.reversedDepth)}if(A.map.isWebGLCubeRenderTarget)n.setRenderTarget(A.map,Q),n.clear();else{Q===0&&(n.setRenderTarget(A.map),n.clear());let O=A.getViewport(Q);a.set(r.x*O.x,r.y*O.y,r.x*O.z,r.y*O.w),q.viewport(a)}i=A.getFrustum(Q),E(_,S,te,N,z,this.type)}A.isPointLightShadow!==!0&&this.type===Pa&&y(A,S),A.needsUpdate=!1}g=this.type,p.needsUpdate=!1,n.setRenderTarget(B,I,W)};function y(v,_){let S=e.update(x);f.defines.VSM_SAMPLES!==v.blurSamples&&(f.defines.VSM_SAMPLES=v.blurSamples,d.defines.VSM_SAMPLES=v.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),v.mapPass===null?v.mapPass=new Ri(s.x,s.y,{format:pr,type:ns}):(v.mapPass.width!==v.map.width||v.mapPass.height!==v.map.height)&&v.mapPass.setSize(v.map.width,v.map.height),f.uniforms.shadow_pass.value=v.map.depthTexture,f.uniforms.resolution.value.set(v.map.width,v.map.height),f.uniforms.radius.value=v.radius,n.setRenderTarget(v.mapPass),n.clear(),n.renderBufferDirect(_,null,S,f,x,null),d.uniforms.shadow_pass.value=v.mapPass.texture,d.uniforms.resolution.value.set(v.map.width,v.map.height),d.uniforms.radius.value=v.radius,n.setRenderTarget(v.map),n.clear(),n.renderBufferDirect(_,null,S,d,x,null)}function D(v,_,S,B){let I=null,W=S.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(W!==void 0)I=W;else if(I=S.isPointLight===!0?l:o,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let q=I.uuid,V=_.uuid,T=c[q];T===void 0&&(T={},c[q]=T);let w=T[V];w===void 0&&(w=I.clone(),T[V]=w,_.addEventListener("dispose",R)),I=w}if(I.visible=_.visible,I.wireframe=_.wireframe,B===Pa?I.side=_.shadowSide!==null?_.shadowSide:_.side:I.side=_.shadowSide!==null?_.shadowSide:u[_.side],I.alphaMap=_.alphaMap,I.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,I.map=_.map,I.clipShadows=_.clipShadows,I.clippingPlanes=_.clippingPlanes,I.clipIntersection=_.clipIntersection,I.displacementMap=_.displacementMap,I.displacementScale=_.displacementScale,I.displacementBias=_.displacementBias,I.wireframeLinewidth=_.wireframeLinewidth,I.linewidth=_.linewidth,S.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let q=n.properties.get(I);q.light=S}return I}function E(v,_,S,B,I,W){if(v.visible===!1)return;if(v.layers.test(I)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&W===Pa)&&(!v.frustumCulled||v.intersectsFrustum(i))){v.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,v.matrixWorld);let T=e.update(v),w=v.material;if(Array.isArray(w)){let N=T.groups;for(let A=0,L=N.length;A<L;A++){let P=N[A],F=w[P.materialIndex];if(F&&F.visible){let z=D(v,F,B,W);v.onBeforeShadow(n,v,_,S,T,z,P),n.renderBufferDirect(S,null,T,z,v,P),v.onAfterShadow(n,v,_,S,T,z,P)}}}else if(w.visible){let N=D(v,w,B,W);v.onBeforeShadow(n,v,_,S,T,N,null),n.renderBufferDirect(S,null,T,N,v,null),v.onAfterShadow(n,v,_,S,T,N,null)}}let V=v.children;for(let T=0,w=V.length;T<w;T++)E(V[T],_,S,B,I,W)}function R(v){v.target.removeEventListener("dispose",R);for(let S in c){let B=c[S],I=v.target.uuid;I in B&&(B[I].dispose(),delete B[I])}}}function By(n,e){function t(){let H=!1,he=new rn,ve=null,Ae=new rn(0,0,0,0);return{setMask:function(Fe){ve!==Fe&&!H&&(n.colorMask(Fe,Fe,Fe,Fe),ve=Fe)},setLocked:function(Fe){H=Fe},setClear:function(Fe,Oe,st,_e,St){St===!0&&(Fe*=_e,Oe*=_e,st*=_e),he.set(Fe,Oe,st,_e),Ae.equals(he)===!1&&(n.clearColor(Fe,Oe,st,_e),Ae.copy(he))},reset:function(){H=!1,ve=null,Ae.set(-1,0,0,0)}}}function i(){let H=!1,he=!1,ve=null,Ae=null,Fe=null;return{setReversed:function(Oe){if(he!==Oe){let st=e.get("EXT_clip_control");Oe?st.clipControlEXT(st.LOWER_LEFT_EXT,st.ZERO_TO_ONE_EXT):st.clipControlEXT(st.LOWER_LEFT_EXT,st.NEGATIVE_ONE_TO_ONE_EXT),he=Oe;let _e=Fe;Fe=null,this.setClear(_e)}},getReversed:function(){return he},setTest:function(Oe){Oe?oe(n.DEPTH_TEST):Re(n.DEPTH_TEST)},setMask:function(Oe){ve!==Oe&&!H&&(n.depthMask(Oe),ve=Oe)},setFunc:function(Oe){if(he&&(Oe=vp[Oe]),Ae!==Oe){switch(Oe){case nc:n.depthFunc(n.NEVER);break;case ic:n.depthFunc(n.ALWAYS);break;case sc:n.depthFunc(n.LESS);break;case da:n.depthFunc(n.LEQUAL);break;case rc:n.depthFunc(n.EQUAL);break;case ac:n.depthFunc(n.GEQUAL);break;case oc:n.depthFunc(n.GREATER);break;case lc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ae=Oe}},setLocked:function(Oe){H=Oe},setClear:function(Oe){Fe!==Oe&&(Fe=Oe,he&&(Oe=1-Oe),n.clearDepth(Oe))},reset:function(){H=!1,ve=null,Ae=null,Fe=null,he=!1}}}function s(){let H=!1,he=null,ve=null,Ae=null,Fe=null,Oe=null,st=null,_e=null,St=null;return{setTest:function(je){H||(je?oe(n.STENCIL_TEST):Re(n.STENCIL_TEST))},setMask:function(je){he!==je&&!H&&(n.stencilMask(je),he=je)},setFunc:function(je,He,wt){(ve!==je||Ae!==He||Fe!==wt)&&(n.stencilFunc(je,He,wt),ve=je,Ae=He,Fe=wt)},setOp:function(je,He,wt){(Oe!==je||st!==He||_e!==wt)&&(n.stencilOp(je,He,wt),Oe=je,st=He,_e=wt)},setLocked:function(je){H=je},setClear:function(je){St!==je&&(n.clearStencil(je),St=je)},reset:function(){H=!1,he=null,ve=null,Ae=null,Fe=null,Oe=null,st=null,_e=null,St=null}}}let r=new t,a=new i,o=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,m=[],x=null,p=!1,g=null,y=null,D=null,E=null,R=null,v=null,_=null,S=new yt(0,0,0),B=0,I=!1,W=null,q=null,V=null,T=null,w=null,N=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,L=0,P=n.getParameter(n.VERSION);P.indexOf("WebGL")!==-1?(L=parseFloat(/^WebGL (\d)/.exec(P)[1]),A=L>=1):P.indexOf("OpenGL ES")!==-1&&(L=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),A=L>=2);let F=null,z={},Q=n.getParameter(n.SCISSOR_BOX),te=n.getParameter(n.VIEWPORT),O=new rn().fromArray(Q),J=new rn().fromArray(te);function ae(H,he,ve,Ae){let Fe=new Uint8Array(4),Oe=n.createTexture();n.bindTexture(H,Oe),n.texParameteri(H,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(H,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let st=0;st<ve;st++)H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY?n.texImage3D(he,0,n.RGBA,1,1,Ae,0,n.RGBA,n.UNSIGNED_BYTE,Fe):n.texImage2D(he+st,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Fe);return Oe}let ce={};ce[n.TEXTURE_2D]=ae(n.TEXTURE_2D,n.TEXTURE_2D,1),ce[n.TEXTURE_CUBE_MAP]=ae(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[n.TEXTURE_2D_ARRAY]=ae(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ce[n.TEXTURE_3D]=ae(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),oe(n.DEPTH_TEST),a.setFunc(da),Ie(!1),pt(Fu),oe(n.CULL_FACE),pe(Cr);function oe(H){h[H]!==!0&&(n.enable(H),h[H]=!0)}function Re(H){h[H]!==!1&&(n.disable(H),h[H]=!1)}function Ve(H,he){return H===n.FRAMEBUFFER?f[n.DRAW_FRAMEBUFFER]===he&&f[n.READ_FRAMEBUFFER]===he?!1:(n.bindFramebuffer(n.FRAMEBUFFER,he),f[n.DRAW_FRAMEBUFFER]=he,f[n.READ_FRAMEBUFFER]=he,!0):f[H]===he?!1:(n.bindFramebuffer(H,he),f[H]=he,!0)}function Ee(H){return H===n.FRAMEBUFFER&&(H=n.DRAW_FRAMEBUFFER),f[H]||null}function Ye(H,he){let ve=m,Ae=!1;if(H){ve=d.get(he),ve===void 0&&(ve=[],d.set(he,ve));let Fe=H.textures;if(ve.length!==Fe.length||ve[0]!==n.COLOR_ATTACHMENT0){for(let Oe=0,st=Fe.length;Oe<st;Oe++)ve[Oe]=n.COLOR_ATTACHMENT0+Oe;ve.length=Fe.length,Ae=!0}}else ve[0]!==n.BACK&&(ve[0]=n.BACK,Ae=!0);Ae&&n.drawBuffers(ve)}function ye(H){return x!==H?(n.useProgram(H),x=H,!0):!1}let j={[Ir]:n.FUNC_ADD,[kd]:n.FUNC_SUBTRACT,[Wd]:n.FUNC_REVERSE_SUBTRACT};j[Xd]=n.MIN,j[qd]=n.MAX;let me={[Yd]:n.ZERO,[Zd]:n.ONE,[Jd]:n.SRC_COLOR,[zu]:n.SRC_ALPHA,[tp]:n.SRC_ALPHA_SATURATE,[Qd]:n.DST_COLOR,[Kd]:n.DST_ALPHA,[$d]:n.ONE_MINUS_SRC_COLOR,[Hu]:n.ONE_MINUS_SRC_ALPHA,[ep]:n.ONE_MINUS_DST_COLOR,[jd]:n.ONE_MINUS_DST_ALPHA,[np]:n.CONSTANT_COLOR,[ip]:n.ONE_MINUS_CONSTANT_COLOR,[sp]:n.CONSTANT_ALPHA,[rp]:n.ONE_MINUS_CONSTANT_ALPHA};function pe(H,he,ve,Ae,Fe,Oe,st,_e,St,je){if(H===Cr){p===!0&&(Re(n.BLEND),p=!1);return}if(p===!1&&(oe(n.BLEND),p=!0),H!==Vd){if(H!==g||je!==I){if((y!==Ir||R!==Ir)&&(n.blendEquation(n.FUNC_ADD),y=Ir,R=Ir),je)switch(H){case fr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Pr:n.blendFunc(n.ONE,n.ONE);break;case Ou:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Bu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ft("WebGLState: Invalid blending: ",H);break}else switch(H){case fr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Pr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Ou:ft("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Bu:ft("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ft("WebGLState: Invalid blending: ",H);break}D=null,E=null,v=null,_=null,S.set(0,0,0),B=0,g=H,I=je}return}Fe=Fe||he,Oe=Oe||ve,st=st||Ae,(he!==y||Fe!==R)&&(n.blendEquationSeparate(j[he],j[Fe]),y=he,R=Fe),(ve!==D||Ae!==E||Oe!==v||st!==_)&&(n.blendFuncSeparate(me[ve],me[Ae],me[Oe],me[st]),D=ve,E=Ae,v=Oe,_=st),(_e.equals(S)===!1||St!==B)&&(n.blendColor(_e.r,_e.g,_e.b,St),S.copy(_e),B=St),g=H,I=!1}function ze(H,he){H.side===mn?Re(n.CULL_FACE):oe(n.CULL_FACE);let ve=H.side===Jn;he&&(ve=!ve),Ie(ve),H.blending===fr&&H.transparent===!1?pe(Cr):pe(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),a.setFunc(H.depthFunc),a.setTest(H.depthTest),a.setMask(H.depthWrite),r.setMask(H.colorWrite);let Ae=H.stencilWrite;o.setTest(Ae),Ae&&(o.setMask(H.stencilWriteMask),o.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),o.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),At(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?oe(n.SAMPLE_ALPHA_TO_COVERAGE):Re(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ie(H){W!==H&&(H?n.frontFace(n.CW):n.frontFace(n.CCW),W=H)}function pt(H){H!==zd?(oe(n.CULL_FACE),H!==q&&(H===Fu?n.cullFace(n.BACK):H===Hd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Re(n.CULL_FACE),q=H}function Je(H){H!==V&&(A&&n.lineWidth(H),V=H)}function At(H,he,ve){H?(oe(n.POLYGON_OFFSET_FILL),(T!==he||w!==ve)&&(T=he,w=ve,a.getReversed()&&(he=-he,ve=-ve),n.polygonOffset(he,ve))):Re(n.POLYGON_OFFSET_FILL)}function Rt(H){H?oe(n.SCISSOR_TEST):Re(n.SCISSOR_TEST)}function Gt(H){H===void 0&&(H=n.TEXTURE0+N-1),F!==H&&(n.activeTexture(H),F=H)}function Z(H,he,ve){ve===void 0&&(F===null?ve=n.TEXTURE0+N-1:ve=F);let Ae=z[ve];Ae===void 0&&(Ae={type:void 0,texture:void 0},z[ve]=Ae),(Ae.type!==H||Ae.texture!==he)&&(F!==ve&&(n.activeTexture(ve),F=ve),n.bindTexture(H,he||ce[H]),Ae.type=H,Ae.texture=he)}function yn(){let H=z[F];H!==void 0&&H.type!==void 0&&(n.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function Ct(){try{n.compressedTexImage2D(...arguments)}catch(H){ft("WebGLState:",H)}}function qt(){try{n.compressedTexImage3D(...arguments)}catch(H){ft("WebGLState:",H)}}function Te(){try{n.texSubImage2D(...arguments)}catch(H){ft("WebGLState:",H)}}function cn(){try{n.texSubImage3D(...arguments)}catch(H){ft("WebGLState:",H)}}function ot(){try{n.compressedTexSubImage2D(...arguments)}catch(H){ft("WebGLState:",H)}}function mt(){try{n.compressedTexSubImage3D(...arguments)}catch(H){ft("WebGLState:",H)}}function U(){try{n.texStorage2D(...arguments)}catch(H){ft("WebGLState:",H)}}function M(){try{n.texStorage3D(...arguments)}catch(H){ft("WebGLState:",H)}}function ne(){try{n.texImage2D(...arguments)}catch(H){ft("WebGLState:",H)}}function xe(){try{n.texImage3D(...arguments)}catch(H){ft("WebGLState:",H)}}function de(H){return u[H]!==void 0?u[H]:n.getParameter(H)}function Le(H,he){u[H]!==he&&(n.pixelStorei(H,he),u[H]=he)}function Ue(H){O.equals(H)===!1&&(n.scissor(H.x,H.y,H.z,H.w),O.copy(H))}function ue(H){J.equals(H)===!1&&(n.viewport(H.x,H.y,H.z,H.w),J.copy(H))}function fe(H,he){let ve=c.get(he);ve===void 0&&(ve=new WeakMap,c.set(he,ve));let Ae=ve.get(H);Ae===void 0&&(Ae=n.getUniformBlockIndex(he,H.name),n.uniformBlockBinding(he,Ae,Ae),ve.set(H,Ae))}function Ce(H,he,ve){let Fe=c.get(he).get(H);l[Fe]!==ve&&(n.bindBufferBase(n.UNIFORM_BUFFER,Fe,ve),l[Fe]=ve)}function Ze(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},F=null,z={},f={},l={},d=new WeakMap,m=[],x=null,p=!1,g=null,y=null,D=null,E=null,R=null,v=null,_=null,S=new yt(0,0,0),B=0,I=!1,W=null,q=null,V=null,T=null,w=null,O.set(0,0,n.canvas.width,n.canvas.height),J.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:oe,disable:Re,bindFramebuffer:Ve,getBoundFramebuffer:Ee,drawBuffers:Ye,useProgram:ye,setBlending:pe,setMaterial:ze,setFlipSided:Ie,setCullFace:pt,setLineWidth:Je,setPolygonOffset:At,setScissorTest:Rt,activeTexture:Gt,bindTexture:Z,unbindTexture:yn,compressedTexImage2D:Ct,compressedTexImage3D:qt,texImage2D:ne,texImage3D:xe,pixelStorei:Le,getParameter:de,updateUBOMapping:fe,uniformBlockBinding:Ce,texStorage2D:U,texStorage3D:M,texSubImage2D:Te,texSubImage3D:cn,compressedTexSubImage2D:ot,compressedTexSubImage3D:mt,scissor:Ue,viewport:ue,reset:Ze}}function zy(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ge,h=new WeakMap,u=new Set,f,d=new WeakMap,m=new Set,x=new FinalizationRegistry(U=>m.delete(U)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(U,M){return p?new OffscreenCanvas(U,M):ro("canvas")}function y(U,M,ne){let xe=1,de=mt(U);if((de.width>ne||de.height>ne)&&(xe=ne/Math.max(de.width,de.height)),xe<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let Le=Math.floor(xe*de.width),Ue=Math.floor(xe*de.height);f===void 0&&(f=g(Le,Ue));let ue=M?g(Le,Ue):f;return ue.width=Le,ue.height=Ue,ue.getContext("2d").drawImage(U,0,0,Le,Ue),_t("WebGLRenderer: Texture has been resized from ("+de.width+"x"+de.height+") to ("+Le+"x"+Ue+")."),ue}else return"data"in U&&_t("WebGLRenderer: Image in DataTexture is too big ("+de.width+"x"+de.height+")."),U;return U}function D(U){return U.type===Ii&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:U.generateMipmaps}function E(U){n.generateMipmap(U)}function R(U){return U.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?n.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(U,M,ne,xe,de,Le=!1){if(U!==null){if(n[U]!==void 0)return n[U];_t("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let Ue;xe&&(Ue=e.get("EXT_texture_norm16"),Ue||_t("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ue=M;if(M===n.RED&&(ne===n.FLOAT&&(ue=n.R32F),ne===n.HALF_FLOAT&&(ue=n.R16F),ne===n.UNSIGNED_BYTE&&(ue=n.R8),ne===n.UNSIGNED_SHORT&&Ue&&(ue=Ue.R16_EXT),ne===n.SHORT&&Ue&&(ue=Ue.R16_SNORM_EXT)),M===n.RED_INTEGER&&(ne===n.UNSIGNED_BYTE&&(ue=n.R8UI),ne===n.UNSIGNED_SHORT&&(ue=n.R16UI),ne===n.UNSIGNED_INT&&(ue=n.R32UI),ne===n.BYTE&&(ue=n.R8I),ne===n.SHORT&&(ue=n.R16I),ne===n.INT&&(ue=n.R32I)),M===n.RG&&(ne===n.FLOAT&&(ue=n.RG32F),ne===n.HALF_FLOAT&&(ue=n.RG16F),ne===n.UNSIGNED_BYTE&&(ue=n.RG8),ne===n.UNSIGNED_SHORT&&Ue&&(ue=Ue.RG16_EXT),ne===n.SHORT&&Ue&&(ue=Ue.RG16_SNORM_EXT)),M===n.RG_INTEGER&&(ne===n.UNSIGNED_BYTE&&(ue=n.RG8UI),ne===n.UNSIGNED_SHORT&&(ue=n.RG16UI),ne===n.UNSIGNED_INT&&(ue=n.RG32UI),ne===n.BYTE&&(ue=n.RG8I),ne===n.SHORT&&(ue=n.RG16I),ne===n.INT&&(ue=n.RG32I)),M===n.RGB_INTEGER&&(ne===n.UNSIGNED_BYTE&&(ue=n.RGB8UI),ne===n.UNSIGNED_SHORT&&(ue=n.RGB16UI),ne===n.UNSIGNED_INT&&(ue=n.RGB32UI),ne===n.BYTE&&(ue=n.RGB8I),ne===n.SHORT&&(ue=n.RGB16I),ne===n.INT&&(ue=n.RGB32I)),M===n.RGBA_INTEGER&&(ne===n.UNSIGNED_BYTE&&(ue=n.RGBA8UI),ne===n.UNSIGNED_SHORT&&(ue=n.RGBA16UI),ne===n.UNSIGNED_INT&&(ue=n.RGBA32UI),ne===n.BYTE&&(ue=n.RGBA8I),ne===n.SHORT&&(ue=n.RGBA16I),ne===n.INT&&(ue=n.RGBA32I)),M===n.RGB&&(ne===n.UNSIGNED_SHORT&&Ue&&(ue=Ue.RGB16_EXT),ne===n.SHORT&&Ue&&(ue=Ue.RGB16_SNORM_EXT),ne===n.UNSIGNED_INT_5_9_9_9_REV&&(ue=n.RGB9_E5),ne===n.UNSIGNED_INT_10F_11F_11F_REV&&(ue=n.R11F_G11F_B10F)),M===n.RGBA){let fe=Le?so:Bt.getTransfer(de);ne===n.FLOAT&&(ue=n.RGBA32F),ne===n.HALF_FLOAT&&(ue=n.RGBA16F),ne===n.UNSIGNED_BYTE&&(ue=fe===Jt?n.SRGB8_ALPHA8:n.RGBA8),ne===n.UNSIGNED_SHORT&&Ue&&(ue=Ue.RGBA16_EXT),ne===n.SHORT&&Ue&&(ue=Ue.RGBA16_SNORM_EXT),ne===n.UNSIGNED_SHORT_4_4_4_4&&(ue=n.RGBA4),ne===n.UNSIGNED_SHORT_5_5_5_1&&(ue=n.RGB5_A1)}return(ue===n.R16F||ue===n.R32F||ue===n.RG16F||ue===n.RG32F||ue===n.RGBA16F||ue===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ue}function _(U,M){let ne;return U?M===null||M===ts||M===Dr?ne=n.DEPTH24_STENCIL8:M===Ii?ne=n.DEPTH32F_STENCIL8:M===Ia&&(ne=n.DEPTH24_STENCIL8,_t("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===ts||M===Dr?ne=n.DEPTH_COMPONENT24:M===Ii?ne=n.DEPTH_COMPONENT32F:M===Ia&&(ne=n.DEPTH_COMPONENT16),ne}function S(U,M){return D(U)===!0||U.isFramebufferTexture&&U.minFilter!==xn&&U.minFilter!==li?Math.log2(Math.max(M.width,M.height))+1:U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?M.mipmaps.length:1}function B(U){let M=new WeakRef(U);i.get(U).__ref=M,m.add(M),x.register(U,M,M)}function I(U){let M=i.get(U).__ref;M!==void 0&&(m.delete(M),x.unregister(M))}function W(U){V(U.target)}function q(U){T(U.target)}function V(U){U.removeEventListener("dispose",W),I(U),N(U),U.isVideoTexture&&h.delete(U),U.isHTMLTexture&&u.delete(U)}function T(U){U.removeEventListener("dispose",q),I(U),L(U)}function w(){for(let U of m){let M=U.deref();M!==void 0&&(M.isRenderTarget===!0?T(M):V(M))}m.clear(),u.clear()}function N(U){let M=i.get(U);if(M.__webglInit===void 0)return;let ne=U.source,xe=d.get(ne);if(xe){let de=xe[M.__cacheKey];de.usedTimes--,de.usedTimes===0&&A(U),Object.keys(xe).length===0&&d.delete(ne)}i.remove(U)}function A(U){let M=i.get(U);n.deleteTexture(M.__webglTexture);let ne=U.source,xe=d.get(ne);delete xe[M.__cacheKey],a.memory.textures--}function L(U){let M=i.get(U);M.__depthDisposeCallback&&M.__depthDisposeCallback();let ne=U.depthTexture;if(ne&&ne.renderTarget===U&&V(ne),U.isWebGLCubeRenderTarget)for(let de=0;de<6;de++){if(Array.isArray(M.__webglFramebuffer[de]))for(let Le=0;Le<M.__webglFramebuffer[de].length;Le++)n.deleteFramebuffer(M.__webglFramebuffer[de][Le]);else n.deleteFramebuffer(M.__webglFramebuffer[de]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[de])}else{if(Array.isArray(M.__webglFramebuffer))for(let de=0;de<M.__webglFramebuffer.length;de++)n.deleteFramebuffer(M.__webglFramebuffer[de]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let de=0;de<M.__webglColorRenderbuffer.length;de++)M.__webglColorRenderbuffer[de]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[de]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let xe=U.textures;for(let de=0,Le=xe.length;de<Le;de++){let Ue=i.get(xe[de]);Ue.__webglTexture&&(n.deleteTexture(Ue.__webglTexture),a.memory.textures--),i.remove(xe[de])}i.remove(U)}let P=0;function F(){P=0}function z(){return P}function Q(U){P=U}function te(){let U=P;return U>=s.maxTextures&&_t("WebGLTextures: Trying to use "+(U+1)+" texture units while this GPU supports only "+s.maxTextures),P+=1,U}function O(U){let M=[];return M.push(U.wrapS),M.push(U.wrapT),M.push(U.wrapR||0),M.push(U.magFilter),M.push(U.minFilter),M.push(U.anisotropy),M.push(U.internalFormat),M.push(U.format),M.push(U.type),M.push(U.generateMipmaps),M.push(U.mipmapsAutoUpdate),M.push(U.premultiplyAlpha),M.push(U.flipY),M.push(U.unpackAlignment),M.push(U.colorSpace),M.join()}function J(U,M){let ne=i.get(U);if(U.isVideoTexture&&cn(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&ne.__version!==U.version){let xe=U.image;if(xe===null)_t("WebGLRenderer: Texture marked for update but no image data found.");else if(xe.complete===!1)_t("WebGLRenderer: Texture marked for update but image is incomplete");else{pe(ne,U,M);return}}else U.isExternalTexture&&(ne.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,ne.__webglTexture,n.TEXTURE0+M)}function ae(U,M){let ne=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&ne.__version!==U.version){pe(ne,U,M);return}else U.isExternalTexture&&(ne.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,ne.__webglTexture,n.TEXTURE0+M)}function ce(U,M){let ne=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&ne.__version!==U.version){pe(ne,U,M);return}t.bindTexture(n.TEXTURE_3D,ne.__webglTexture,n.TEXTURE0+M)}function oe(U,M){let ne=i.get(U);if(U.version>0&&ne.__version!==U.version){ze(ne,U,M);return}t.bindTexture(n.TEXTURE_CUBE_MAP,ne.__webglTexture,n.TEXTURE0+M)}let Re={[Os]:n.REPEAT,[ds]:n.CLAMP_TO_EDGE,[cc]:n.MIRRORED_REPEAT},Ve={[xn]:n.NEAREST,[Oc]:n.NEAREST_MIPMAP_NEAREST,[Zu]:n.NEAREST_MIPMAP_LINEAR,[li]:n.LINEAR,[lp]:n.LINEAR_MIPMAP_NEAREST,[Lr]:n.LINEAR_MIPMAP_LINEAR},Ee={[fp]:n.NEVER,[sf]:n.ALWAYS,[dp]:n.LESS,[tf]:n.LEQUAL,[pp]:n.EQUAL,[nf]:n.GEQUAL,[mp]:n.GREATER,[gp]:n.NOTEQUAL};function Ye(U,M){let ne=M.magFilter,xe=M.minFilter;if(M.type===Ii&&M.format!==ms&&M.format!==Ss&&e.has("OES_texture_float_linear")===!1&&((ne!==xn||xe!==xn&&xe!==Oc)&&Hi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),ne=xn,xe=xe!==xn&&xe!==li&&M.mipmaps.length>0?Oc:xn),n.texParameteri(U,n.TEXTURE_WRAP_S,Re[M.wrapS]),n.texParameteri(U,n.TEXTURE_WRAP_T,Re[M.wrapT]),(U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY)&&n.texParameteri(U,n.TEXTURE_WRAP_R,Re[M.wrapR]),n.texParameteri(U,n.TEXTURE_MAG_FILTER,Ve[ne]),n.texParameteri(U,n.TEXTURE_MIN_FILTER,Ve[xe]),M.compareFunction&&(n.texParameteri(U,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(U,n.TEXTURE_COMPARE_FUNC,Ee[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===xn||M.minFilter!==Zu&&M.minFilter!==Lr||M.type===Ii&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let de=e.get("EXT_texture_filter_anisotropic");n.texParameterf(U,de.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function ye(U,M){let ne=!1;U.__webglInit===void 0&&(U.__webglInit=!0,M.addEventListener("dispose",W),B(M));let xe=M.source,de=d.get(xe);de===void 0&&(de={},d.set(xe,de));let Le=O(M);if(Le!==U.__cacheKey){de[Le]===void 0&&(de[Le]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,ne=!0),de[Le].usedTimes++;let Ue=de[U.__cacheKey];Ue!==void 0&&(de[U.__cacheKey].usedTimes--,Ue.usedTimes===0&&A(M)),U.__cacheKey=Le,U.__webglTexture=de[Le].texture}return ne}function j(U,M,ne){return Math.floor(Math.floor(U/ne)/M)}function me(U,M,ne,xe){let Le=U.updateRanges;if(Le.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,ne,xe,M.data);else{Le.sort((Ze,H)=>Ze.start-H.start);let Ue=0;for(let Ze=1;Ze<Le.length;Ze++){let H=Le[Ue],he=Le[Ze],ve=H.start+H.count,Ae=j(he.start,M.width,4),Fe=j(H.start,M.width,4);he.start<=ve+1&&Ae===Fe&&j(he.start+he.count-1,M.width,4)===Ae?H.count=Math.max(H.count,he.start+he.count-H.start):(++Ue,Le[Ue]=he)}Le.length=Ue+1;let ue=t.getParameter(n.UNPACK_ROW_LENGTH),fe=t.getParameter(n.UNPACK_SKIP_PIXELS),Ce=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let Ze=0,H=Le.length;Ze<H;Ze++){let he=Le[Ze],ve=Math.floor(he.start/4),Ae=Math.ceil(he.count/4),Fe=ve%M.width,Oe=Math.floor(ve/M.width),st=Ae,_e=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Fe),t.pixelStorei(n.UNPACK_SKIP_ROWS,Oe),t.texSubImage2D(n.TEXTURE_2D,0,Fe,Oe,st,_e,ne,xe,M.data)}U.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ue),t.pixelStorei(n.UNPACK_SKIP_PIXELS,fe),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ce)}}function pe(U,M,ne){let xe=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(xe=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(xe=n.TEXTURE_3D);let de=ye(U,M),Le=M.source;t.bindTexture(xe,U.__webglTexture,n.TEXTURE0+ne);let Ue=i.get(Le);if(Le.version!==Ue.__version||de===!0){if(t.activeTexture(n.TEXTURE0+ne),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let _e=Bt.getPrimaries(Bt.workingColorSpace),St=M.colorSpace===Gs?null:Bt.getPrimaries(M.colorSpace),je=M.colorSpace===Gs||_e===St?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,je)}t.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment);let fe=y(M.image,!1,s.maxTextureSize);fe=ot(M,fe);let Ce=r.convert(M.format,M.colorSpace),Ze=r.convert(M.type),H=v(M.internalFormat,Ce,Ze,M.normalized,M.colorSpace,M.isVideoTexture);Ye(xe,M);let he,ve=M.mipmaps,Ae=M.isVideoTexture!==!0,Fe=Ue.__version===void 0||de===!0,Oe=Le.dataReady,st=S(M,fe);if(M.isDepthTexture)H=_(M.format===Ss,M.type),Fe&&(Ae?t.texStorage2D(n.TEXTURE_2D,1,H,fe.width,fe.height):t.texImage2D(n.TEXTURE_2D,0,H,fe.width,fe.height,0,Ce,Ze,null));else if(M.isDataTexture)if(ve.length>0){Ae&&Fe&&t.texStorage2D(n.TEXTURE_2D,st,H,ve[0].width,ve[0].height);for(let _e=0,St=ve.length;_e<St;_e++)he=ve[_e],Ae?Oe&&t.texSubImage2D(n.TEXTURE_2D,_e,0,0,he.width,he.height,Ce,Ze,he.data):t.texImage2D(n.TEXTURE_2D,_e,H,he.width,he.height,0,Ce,Ze,he.data);M.generateMipmaps=!1}else Ae?(Fe&&t.texStorage2D(n.TEXTURE_2D,st,H,fe.width,fe.height),Oe&&me(M,fe,Ce,Ze)):t.texImage2D(n.TEXTURE_2D,0,H,fe.width,fe.height,0,Ce,Ze,fe.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Ae&&Fe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,st,H,ve[0].width,ve[0].height,fe.depth);for(let _e=0,St=ve.length;_e<St;_e++)if(he=ve[_e],M.format!==is)if(Ce!==null)if(Ae){if(Oe)if(M.layerUpdates.size>0){let je=uf(he.width,he.height,M.format,M.type);for(let He of M.layerUpdates){let wt=he.data.subarray(He*je/he.data.BYTES_PER_ELEMENT,(He+1)*je/he.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,_e,0,0,He,he.width,he.height,1,Ce,wt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,_e,0,0,0,he.width,he.height,fe.depth,Ce,he.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,_e,H,he.width,he.height,fe.depth,0,he.data,0,0);else _t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ae?Oe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,_e,0,0,0,he.width,he.height,fe.depth,Ce,Ze,he.data):t.texImage3D(n.TEXTURE_2D_ARRAY,_e,H,he.width,he.height,fe.depth,0,Ce,Ze,he.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{Ae&&Fe&&t.texStorage2D(n.TEXTURE_2D,st,H,ve[0].width,ve[0].height);for(let _e=0,St=ve.length;_e<St;_e++)he=ve[_e],M.format!==is?Ce!==null?Ae?Oe&&t.compressedTexSubImage2D(n.TEXTURE_2D,_e,0,0,he.width,he.height,Ce,he.data):t.compressedTexImage2D(n.TEXTURE_2D,_e,H,he.width,he.height,0,he.data):_t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ae?Oe&&t.texSubImage2D(n.TEXTURE_2D,_e,0,0,he.width,he.height,Ce,Ze,he.data):t.texImage2D(n.TEXTURE_2D,_e,H,he.width,he.height,0,Ce,Ze,he.data)}else if(M.isDataArrayTexture)if(Ae){if(Fe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,st,H,fe.width,fe.height,fe.depth),Oe)if(M.layerUpdates.size>0){let _e=uf(fe.width,fe.height,M.format,M.type);for(let St of M.layerUpdates){let je=fe.data.subarray(St*_e/fe.data.BYTES_PER_ELEMENT,(St+1)*_e/fe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,St,fe.width,fe.height,1,Ce,Ze,je)}M.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,fe.width,fe.height,fe.depth,Ce,Ze,fe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,H,fe.width,fe.height,fe.depth,0,Ce,Ze,fe.data);else if(M.isData3DTexture)Ae?(Fe&&t.texStorage3D(n.TEXTURE_3D,st,H,fe.width,fe.height,fe.depth),Oe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,fe.width,fe.height,fe.depth,Ce,Ze,fe.data)):t.texImage3D(n.TEXTURE_3D,0,H,fe.width,fe.height,fe.depth,0,Ce,Ze,fe.data);else if(M.isFramebufferTexture){if(Fe)if(Ae)t.texStorage2D(n.TEXTURE_2D,st,H,fe.width,fe.height);else{let _e=fe.width,St=fe.height;for(let je=0;je<st;je++)t.texImage2D(n.TEXTURE_2D,je,H,_e,St,0,Ce,Ze,null),_e>>=1,St>>=1}}else if(M.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let _e=n.canvas;if(_e.getAttribute("content")!=="drawable"&&_e.setAttribute("content","drawable"),fe.hasAttribute("drawable")||fe.setAttribute("drawable",""),fe.parentNode!==_e){_e.appendChild(fe),u.add(M),_e.onpaint=wt=>{let hn=wt.changedElements;for(let mi of u)hn.includes(mi.image)&&(mi.needsUpdate=!0)},_e.requestPaint();return}let St;try{St=_e.getElementImageDefaultSize(fe)}catch(wt){if(wt.name!=="InvalidStateError")throw wt;_e.requestPaint();return}let je=Math.ceil(St.width),He=Math.ceil(St.height);if(je===0||He===0)return;(Fe||U.__width!==je||U.__height!==He)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,je,He,0,n.RGBA,n.UNSIGNED_BYTE,null),U.__width=je,U.__height=He),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,fe,{width:je,height:He}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ve.length>0){if(Ae&&Fe){let _e=mt(ve[0]);t.texStorage2D(n.TEXTURE_2D,st,H,_e.width,_e.height)}for(let _e=0,St=ve.length;_e<St;_e++)he=ve[_e],Ae?Oe&&t.texSubImage2D(n.TEXTURE_2D,_e,0,0,Ce,Ze,he):t.texImage2D(n.TEXTURE_2D,_e,H,Ce,Ze,he);M.generateMipmaps=!1}else if(Ae){if(Fe){let _e=mt(fe);t.texStorage2D(n.TEXTURE_2D,st,H,_e.width,_e.height)}Oe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ce,Ze,fe)}else t.texImage2D(n.TEXTURE_2D,0,H,Ce,Ze,fe);D(M)&&M.mipmapsAutoUpdate===!0&&E(xe),Ue.__version=Le.version,M.onUpdate&&M.onUpdate(M)}U.__version=M.version}function ze(U,M,ne){if(M.image.length!==6)return;let xe=ye(U,M),de=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture,n.TEXTURE0+ne);let Le=i.get(de);if(de.version!==Le.__version||xe===!0){t.activeTexture(n.TEXTURE0+ne);let Ue=Bt.getPrimaries(Bt.workingColorSpace),ue=M.colorSpace===Gs?null:Bt.getPrimaries(M.colorSpace),fe=M.colorSpace===Gs||Ue===ue?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);let Ce=M.isCompressedTexture||M.image[0].isCompressedTexture,Ze=M.image[0]&&M.image[0].isDataTexture,H=[];for(let He=0;He<6;He++)!Ce&&!Ze?H[He]=y(M.image[He],!0,s.maxCubemapSize):H[He]=Ze?M.image[He].image:M.image[He],H[He]=ot(M,H[He]);let he=H[0],ve=r.convert(M.format,M.colorSpace),Ae=r.convert(M.type),Fe=v(M.internalFormat,ve,Ae,M.normalized,M.colorSpace),Oe=M.isVideoTexture!==!0,st=Le.__version===void 0||xe===!0,_e=de.dataReady,St=S(M,he);Ye(n.TEXTURE_CUBE_MAP,M);let je;if(M.isDepthTexture){if(Fe=_(M.format===Ss,M.type),st)if(Oe)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Fe,he.width,he.height);else for(let He=0;He<6;He++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+He,0,Fe,he.width,he.height,0,ve,Ae,null)}else if(Ce){Oe&&st&&t.texStorage2D(n.TEXTURE_CUBE_MAP,St,Fe,he.width,he.height);for(let He=0;He<6;He++){je=H[He].mipmaps;for(let wt=0;wt<je.length;wt++){let hn=je[wt];M.format!==is?ve!==null?Oe?_e&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+He,wt,0,0,hn.width,hn.height,ve,hn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+He,wt,Fe,hn.width,hn.height,0,hn.data):_t("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Oe?_e&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+He,wt,0,0,hn.width,hn.height,ve,Ae,hn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+He,wt,Fe,hn.width,hn.height,0,ve,Ae,hn.data)}}}else{if(je=M.mipmaps,Oe&&st){je.length>0&&St++;let He=mt(H[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,St,Fe,He.width,He.height)}for(let He=0;He<6;He++)if(Ze){Oe?_e&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+He,0,0,0,H[He].width,H[He].height,ve,Ae,H[He].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+He,0,Fe,H[He].width,H[He].height,0,ve,Ae,H[He].data);for(let wt=0;wt<je.length;wt++){let mi=je[wt].image[He].image;Oe?_e&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+He,wt+1,0,0,mi.width,mi.height,ve,Ae,mi.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+He,wt+1,Fe,mi.width,mi.height,0,ve,Ae,mi.data)}}else{Oe?_e&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+He,0,0,0,ve,Ae,H[He]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+He,0,Fe,ve,Ae,H[He]);for(let wt=0;wt<je.length;wt++){let hn=je[wt];Oe?_e&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+He,wt+1,0,0,ve,Ae,hn.image[He]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+He,wt+1,Fe,ve,Ae,hn.image[He])}}}D(M)&&M.mipmapsAutoUpdate===!0&&E(n.TEXTURE_CUBE_MAP),Le.__version=de.version,M.onUpdate&&M.onUpdate(M)}U.__version=M.version}function Ie(U,M,ne,xe,de,Le){let Ue=r.convert(ne.format,ne.colorSpace),ue=r.convert(ne.type),fe=v(ne.internalFormat,Ue,ue,ne.normalized,ne.colorSpace),Ce=i.get(M),Ze=i.get(ne);if(Ze.__renderTarget=M,!Ce.__hasExternalTextures){let H=Math.max(1,M.width>>Le),he=Math.max(1,M.height>>Le);de===n.TEXTURE_3D||de===n.TEXTURE_2D_ARRAY?t.texImage3D(de,Le,fe,H,he,M.depth,0,Ue,ue,null):t.texImage2D(de,Le,fe,H,he,0,Ue,ue,null)}t.bindFramebuffer(n.FRAMEBUFFER,U),Te(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,xe,de,Ze.__webglTexture,0,qt(M)):(de===n.TEXTURE_2D||de>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&de<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,xe,de,Ze.__webglTexture,Le),t.bindFramebuffer(n.FRAMEBUFFER,null)}function pt(U,M,ne){if(n.bindRenderbuffer(n.RENDERBUFFER,U),M.depthBuffer){let xe=M.depthTexture,de=xe&&xe.isDepthTexture?xe.type:null,Le=_(M.stencilBuffer,de),Ue=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Te(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,qt(M),Le,M.width,M.height):ne?n.renderbufferStorageMultisample(n.RENDERBUFFER,qt(M),Le,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,Le,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ue,n.RENDERBUFFER,U)}else{let xe=M.textures;for(let de=0;de<xe.length;de++){let Le=xe[de],Ue=r.convert(Le.format,Le.colorSpace),ue=r.convert(Le.type),fe=v(Le.internalFormat,Ue,ue,Le.normalized,Le.colorSpace);Te(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,qt(M),fe,M.width,M.height):ne?n.renderbufferStorageMultisample(n.RENDERBUFFER,qt(M),fe,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,fe,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Je(U,M,ne){let xe=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,U),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let de=i.get(M.depthTexture);de.__renderTarget=M;let Le=xe?M.depthTexture.image[0]:M.depthTexture.image;(!de.__webglTexture||Le.width!==M.width||Le.height!==M.height)&&(Le.width=M.width,Le.height=M.height,M.depthTexture.needsUpdate=!0),xe?oe(M.depthTexture,0):J(M.depthTexture,0);let Ue=de.__webglTexture,ue=qt(M),fe=xe?n.TEXTURE_CUBE_MAP_POSITIVE_X+ne:n.TEXTURE_2D,Ce=M.depthTexture.format===Ss?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(M.depthTexture.format===ms)Te(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ce,fe,Ue,0,ue):n.framebufferTexture2D(n.FRAMEBUFFER,Ce,fe,Ue,0);else if(M.depthTexture.format===Ss)Te(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ce,fe,Ue,0,ue):n.framebufferTexture2D(n.FRAMEBUFFER,Ce,fe,Ue,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function At(U){let M=i.get(U),ne=U.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==U.depthTexture){let xe=U.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),xe){let de=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,xe.removeEventListener("dispose",de)};xe.addEventListener("dispose",de),M.__depthDisposeCallback=de}M.__boundDepthTexture=xe}if(U.depthTexture&&!M.__autoAllocateDepthBuffer)if(ne)for(let xe=0;xe<6;xe++)Je(M.__webglFramebuffer[xe],U,xe);else U.texture.mipmaps.length>0?Je(M.__webglFramebuffer[0],U,0):Je(M.__webglFramebuffer,U,0);else if(ne){M.__webglDepthbuffer=[];for(let xe=0;xe<6;xe++)if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[xe]),M.__webglDepthbuffer[xe]===void 0)M.__webglDepthbuffer[xe]=n.createRenderbuffer(),pt(M.__webglDepthbuffer[xe],U,!1);else{let de=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Le=M.__webglDepthbuffer[xe];n.bindRenderbuffer(n.RENDERBUFFER,Le),n.framebufferRenderbuffer(n.FRAMEBUFFER,de,n.RENDERBUFFER,Le)}}else if(U.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),pt(M.__webglDepthbuffer,U,!1);else{let de=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Le=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Le),n.framebufferRenderbuffer(n.FRAMEBUFFER,de,n.RENDERBUFFER,Le)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Rt(U,M,ne){let xe=i.get(U);M!==void 0&&Ie(xe.__webglFramebuffer,U,U.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),ne!==void 0&&At(U)}function Gt(U){let M=U.texture,ne=i.get(U),xe=i.get(M);U.addEventListener("dispose",q),B(U);let de=U.textures,Le=U.isWebGLCubeRenderTarget===!0,Ue=de.length>1;if(Ue||(xe.__webglTexture===void 0&&(xe.__webglTexture=n.createTexture()),xe.__version=M.version,a.memory.textures++),Le){ne.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(M.mipmaps.length>0){ne.__webglFramebuffer[ue]=[];for(let fe=0;fe<M.mipmaps.length;fe++)ne.__webglFramebuffer[ue][fe]=n.createFramebuffer()}else ne.__webglFramebuffer[ue]=n.createFramebuffer()}else{if(M.mipmaps.length>0){ne.__webglFramebuffer=[];for(let ue=0;ue<M.mipmaps.length;ue++)ne.__webglFramebuffer[ue]=n.createFramebuffer()}else ne.__webglFramebuffer=n.createFramebuffer();if(Ue)for(let ue=0,fe=de.length;ue<fe;ue++){let Ce=i.get(de[ue]);Ce.__webglTexture===void 0&&(Ce.__webglTexture=n.createTexture(),a.memory.textures++)}if(U.samples>0&&Te(U)===!1){ne.__webglMultisampledFramebuffer=n.createFramebuffer(),ne.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,ne.__webglMultisampledFramebuffer);for(let ue=0;ue<de.length;ue++){let fe=de[ue];ne.__webglColorRenderbuffer[ue]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,ne.__webglColorRenderbuffer[ue]);let Ce=r.convert(fe.format,fe.colorSpace),Ze=r.convert(fe.type),H=v(fe.internalFormat,Ce,Ze,fe.normalized,fe.colorSpace,U.isXRRenderTarget===!0),he=qt(U);n.renderbufferStorageMultisample(n.RENDERBUFFER,he,H,U.width,U.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,ne.__webglColorRenderbuffer[ue])}n.bindRenderbuffer(n.RENDERBUFFER,null),U.depthBuffer&&(ne.__webglDepthRenderbuffer=n.createRenderbuffer(),pt(ne.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Le){t.bindTexture(n.TEXTURE_CUBE_MAP,xe.__webglTexture),Ye(n.TEXTURE_CUBE_MAP,M);for(let ue=0;ue<6;ue++)if(M.mipmaps.length>0)for(let fe=0;fe<M.mipmaps.length;fe++)Ie(ne.__webglFramebuffer[ue][fe],U,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,fe);else Ie(ne.__webglFramebuffer[ue],U,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);D(M)?E(n.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(Ue){for(let ue=0,fe=de.length;ue<fe;ue++){let Ce=de[ue],Ze=i.get(Ce),H=n.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(H=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(H,Ze.__webglTexture),Ye(H,Ce),Ie(ne.__webglFramebuffer,U,Ce,n.COLOR_ATTACHMENT0+ue,H,0),D(Ce)&&E(H)}t.unbindTexture()}else{let ue=n.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(ue=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ue,xe.__webglTexture),Ye(ue,M),M.mipmaps.length>0)for(let fe=0;fe<M.mipmaps.length;fe++)Ie(ne.__webglFramebuffer[fe],U,M,n.COLOR_ATTACHMENT0,ue,fe);else Ie(ne.__webglFramebuffer,U,M,n.COLOR_ATTACHMENT0,ue,0);D(M)?E(ue):M.mipmaps.length>0&&n.texParameteri(ue,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}U.depthBuffer&&At(U)}function Z(U){let M=U.textures;for(let ne=0,xe=M.length;ne<xe;ne++){let de=M[ne];if(D(de)&&de.mipmapsAutoUpdate===!0){let Le=R(U),Ue=i.get(de).__webglTexture;t.bindTexture(Le,Ue),E(Le),t.unbindTexture()}}}let yn=[];function Ct(U){if(U.samples>0){if(Te(U)===!1){let M=U.textures,ne=U.width,xe=U.height,de=n.COLOR_BUFFER_BIT,Le=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ue=i.get(U),ue=M.length>1;if(ue)for(let Ce=0;Ce<M.length;Ce++)t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),U.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let Ce=0;Ce<M.length;Ce++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(de|=n.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(de|=n.STENCIL_BUFFER_BIT)),ue){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ue.__webglColorRenderbuffer[Ce]);let Ze=i.get(M[Ce]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ze,0)}n.blitFramebuffer(0,0,ne,xe,0,0,ne,xe,de,n.NEAREST),l===!0&&(yn.length=0,yn.push(n.COLOR_ATTACHMENT0+Ce),U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&yn.push(Le),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,yn))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ue)for(let Ce=0;Ce<M.length;Ce++){t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.RENDERBUFFER,Ue.__webglColorRenderbuffer[Ce]);let Ze=i.get(M[Ce]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.TEXTURE_2D,Ze,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&l){let M=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function qt(U){return Math.min(s.maxSamples,U.samples)}function Te(U){let M=i.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function cn(U){let M=a.render.frame;h.get(U)!==M&&(h.set(U,M),U.update())}function ot(U,M){let ne=U.colorSpace,xe=U.format,de=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||ne!==io&&ne!==Gs&&(Bt.getTransfer(ne)===Jt?(xe!==is||de!==Mi)&&_t("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ft("WebGLTextures: Unsupported texture color space:",ne)),M}function mt(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(c.width=U.naturalWidth||U.width,c.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(c.width=U.displayWidth,c.height=U.displayHeight):(c.width=U.width,c.height=U.height),c}this.allocateTextureUnit=te,this.resetTextureUnits=F,this.getTextureUnits=z,this.setTextureUnits=Q,this.setTexture2D=J,this.setTexture2DArray=ae,this.setTexture3D=ce,this.setTextureCube=oe,this.rebindTextures=Rt,this.setupRenderTarget=Gt,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=Ct,this.setupDepthRenderbuffer=At,this.setupFrameBufferTexture=Ie,this.useMultisampledRTT=Te,this.dispose=w}function Hy(n,e){function t(i,s=Gs){let r,a=Bt.getTransfer(s);if(i===Mi)return n.UNSIGNED_BYTE;if(i===zc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Hc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ku)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===ju)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ju)return n.BYTE;if(i===$u)return n.SHORT;if(i===Ia)return n.UNSIGNED_SHORT;if(i===Bc)return n.INT;if(i===ts)return n.UNSIGNED_INT;if(i===Ii)return n.FLOAT;if(i===ns)return n.HALF_FLOAT;if(i===Qu)return n.ALPHA;if(i===ef)return n.RGB;if(i===is)return n.RGBA;if(i===ms)return n.DEPTH_COMPONENT;if(i===Ss)return n.DEPTH_STENCIL;if(i===Gc)return n.RED;if(i===Vc)return n.RED_INTEGER;if(i===pr)return n.RG;if(i===kc)return n.RG_INTEGER;if(i===Wc)return n.RGBA_INTEGER;if(i===Uo||i===Fo||i===Oo||i===Bo)if(a===Jt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Uo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Uo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Fo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Oo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Bo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Xc||i===qc||i===Yc||i===Zc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Xc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===qc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Yc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Zc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Jc||i===$c||i===Kc||i===jc||i===Qc||i===zo||i===eh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Jc||i===$c)return a===Jt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Kc)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===jc)return r.COMPRESSED_R11_EAC;if(i===Qc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===zo)return r.COMPRESSED_RG11_EAC;if(i===eh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===th||i===nh||i===ih||i===sh||i===rh||i===ah||i===oh||i===lh||i===ch||i===hh||i===uh||i===fh||i===dh||i===ph)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===th)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===nh)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ih)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===sh)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===rh)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ah)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===oh)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===lh)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ch)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===hh)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===uh)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===fh)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===dh)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ph)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===mh||i===gh||i===_h)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===mh)return a===Jt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===gh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===_h)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===xh||i===yh||i===Ho||i===vh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===xh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===yh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ho)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===vh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Dr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Gy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Vy=`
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

}`,wf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new _o(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Gi({vertexShader:Gy,fragmentShader:Vy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new pn(new In(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Af=class extends gs{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,m=null,x=typeof XRWebGLBinding<"u",p=new wf,g={},y=t.getContextAttributes(),D=null,E=null,R=[],v=[],_=new ge,S=null,B=null,I=new qn;I.viewport=new rn;let W=new qn;W.viewport=new rn;let q=[I,W],V=new Nc,T=null,w=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let J=R[O];return J===void 0&&(J=new xa,R[O]=J),J.getTargetRaySpace()},this.getControllerGrip=function(O){let J=R[O];return J===void 0&&(J=new xa,R[O]=J),J.getGripSpace()},this.getHand=function(O){let J=R[O];return J===void 0&&(J=new xa,R[O]=J),J.getHandSpace()};function N(O){let J=v.indexOf(O.inputSource);if(J===-1)return;let ae=R[J];ae!==void 0&&(ae.update(O.inputSource,O.frame,c||a),ae.dispatchEvent({type:O.type,data:O.inputSource}))}function A(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",A),s.removeEventListener("inputsourceschange",L);for(let O=0;O<R.length;O++){let J=v[O];J!==null&&(v[O]=null,R[O].disconnect(J))}T=null,w=null,p.reset();for(let O in g)delete g[O];if(e.setRenderTarget(D),d=null,f=null,u=null,s=null,E=null,te.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(_.width,_.height,!1),B!==null){let O=B.camera;O.fov=B.fov,O.zoom=B.zoom,O.updateProjectionMatrix(),B=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){r=O,i.isPresenting===!0&&_t("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){o=O,i.isPresenting===!0&&_t("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(O){c=O},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(O){if(s=O,s!==null){if(D=e.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",A),s.addEventListener("inputsourceschange",L),y.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ae=null,ce=null,oe=null;y.depth&&(oe=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=y.stencil?Ss:ms,ce=y.stencil?Dr:ts);let Re={colorFormat:t.RGBA8,depthFormat:oe,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Re),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),E=new Ri(f.textureWidth,f.textureHeight,{format:is,type:Mi,depthTexture:new Bs(f.textureWidth,f.textureHeight,ce,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let ae={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ae),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),E=new Ri(d.framebufferWidth,d.framebufferHeight,{format:is,type:Mi,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),te.setContext(s),te.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function L(O){for(let J=0;J<O.removed.length;J++){let ae=O.removed[J],ce=v.indexOf(ae);ce>=0&&(v[ce]=null,R[ce].disconnect(ae))}for(let J=0;J<O.added.length;J++){let ae=O.added[J],ce=v.indexOf(ae);if(ce===-1){for(let Re=0;Re<R.length;Re++)if(Re>=v.length){v.push(ae),ce=Re;break}else if(v[Re]===null){v[Re]=ae,ce=Re;break}if(ce===-1)break}let oe=R[ce];oe&&oe.connect(ae)}}function P(O,J){J===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(J.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(s===null)return;let J=O.near,ae=O.far;p.texture!==null&&(p.depthNear>0&&(J=p.depthNear),p.depthFar>0&&(ae=p.depthFar)),V.near=W.near=I.near=J,V.far=W.far=I.far=ae,(T!==V.near||w!==V.far)&&(s.updateRenderState({depthNear:V.near,depthFar:V.far}),T=V.near,w=V.far),V.layers.mask=O.layers.mask|6,I.layers.mask=V.layers.mask&-5,W.layers.mask=V.layers.mask&-3;let ce=O.parent,oe=V.cameras;P(V,ce);for(let Re=0;Re<oe.length;Re++)P(oe[Re],ce);V.projectionMatrix.copy(I.projectionMatrix),V.projectionMatrixInverse.copy(I.projectionMatrixInverse),B===null&&O.isPerspectiveCamera&&(B={camera:O,fov:O.fov,zoom:O.zoom}),F(O,V,ce)};function F(O,J,ae){ae===null?O.matrix.copy(J.matrixWorld):(O.matrix.copy(ae.matrixWorld),O.matrix.invert(),O.matrix.multiply(J.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(J.projectionMatrix),O.projectionMatrixInverse.copy(J.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=uc*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(O){l=O,f!==null&&(f.fixedFoveation=O),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=O)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(V)},this.getCameraTexture=function(O){return g[O]};let z=null;function Q(O,J){if(h=J.getViewerPose(c||a),m=J,h!==null){let ae=h.views;d!==null&&(e.setRenderTargetFramebuffer(E,d.framebuffer),e.setRenderTarget(E));let ce=!1;ae.length!==V.cameras.length&&(V.cameras.length=0,ce=!0);for(let Ee=0;Ee<ae.length;Ee++){let Ye=ae[Ee],ye=null;if(d!==null)ye=d.getViewport(Ye);else{let me=u.getViewSubImage(f,Ye);ye=me.viewport,Ee===0&&(e.setRenderTargetTextures(E,me.colorTexture,me.depthStencilTexture),e.setRenderTarget(E))}let j=q[Ee];j===void 0&&(j=new qn,j.layers.enable(Ee),j.viewport=new rn,q[Ee]=j),j.matrix.fromArray(Ye.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(Ye.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(ye.x,ye.y,ye.width,ye.height),Ee===0&&(V.matrix.copy(j.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),ce===!0&&V.cameras.push(j)}let oe=s.enabledFeatures;if(oe&&oe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let Ee=u.getDepthInformation(ae[0]);Ee&&Ee.isValid&&Ee.texture&&p.init(Ee,s.renderState)}if(oe&&oe.includes("camera-access")&&x){e.state.unbindTexture(),u=i.getBinding();for(let Ee=0;Ee<ae.length;Ee++){let Ye=ae[Ee].camera;if(Ye){let ye=g[Ye];ye||(ye=new _o,g[Ye]=ye);let j=u.getCameraImage(Ye);ye.sourceTexture=j}}}}for(let ae=0;ae<R.length;ae++){let ce=v[ae],oe=R[ae];ce!==null&&oe!==void 0&&oe.update(ce,J,c||a)}z&&z(O,J),J.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:J}),m=null}let te=new Qp;te.setAnimationLoop(Q),this.setAnimationLoop=function(O){z=O},this.dispose=function(){}}},ky=new Ot,cm=new vt;cm.set(-1,0,0,0,1,0,0,0,1);function Wy(n,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function i(p,g){g.color.getRGB(p.fogColor.value,lf(n)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,y,D,E){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),u(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),f(p,g),g.isMeshPhysicalMaterial&&d(p,g,E)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),x(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?l(p,g,y,D):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Jn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Jn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let y=e.get(g),D=y.envMap,E=y.envMapRotation;D&&(p.envMap.value=D,p.envMapRotation.value.setFromMatrix4(ky.makeRotationFromEuler(E)).transpose(),D.isCubeTexture&&D.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(cm),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,y,D){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*y,p.scale.value=D*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function u(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function f(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function d(p,g,y){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Jn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function x(p,g){let y=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Xy(n,e,t,i){let s={},r={};function a(y,D){let E=D.program;i.uniformBlockBinding(y,E,s[y.id])}function o(y,D){let E=s[y.id];E===void 0&&(m(y),E=l(y),s[y.id]=E,y.addEventListener("dispose",p));let R=D.program;i.updateUBOMapping(y,R);let v=e.render.frame;r[y.id]!==v&&(c(y),r[y.id]=v)}function l(y){let D=n.createBuffer(),E=y.__size,R=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,D),n.bufferData(n.UNIFORM_BUFFER,E,R),n.bindBuffer(n.UNIFORM_BUFFER,null),D}function c(y){let D=s[y.id],E=y.uniforms,R=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,D);for(let v=0,_=E.length;v<_;v++){let S=E[v];if(Array.isArray(S))for(let B=0,I=S.length;B<I;B++)h(S[B],v,B,R);else h(S,v,0,R)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(y,D,E,R){if(f(y,D,E,R)===!0){let v=y.__offset,_=y.value;if(Array.isArray(_)){let S=0;for(let B=0;B<_.length;B++){let I=_[B],W=x(I,!0);u(I,y.__data,S),S+=W.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,v,y.__data)}}function u(y,D,E){typeof y=="number"||typeof y=="boolean"?D[E]=y:y.isMatrix3?(D[E]=y.elements[0],D[E+1]=y.elements[1],D[E+2]=y.elements[2],D[E+3]=0,D[E+4]=y.elements[3],D[E+5]=y.elements[4],D[E+6]=y.elements[5],D[E+7]=0,D[E+8]=y.elements[6],D[E+9]=y.elements[7],D[E+10]=y.elements[8],D[E+11]=0):ArrayBuffer.isView(y)?D.set(y.subarray(0,D.length-E),E):y.toArray(D,E)}function f(y,D,E,R){let v=y.value,_=D+"_"+E;if(Array.isArray(v)){R[_]===void 0&&(R[_]=[]);let S=R[_],B=!1;for(let I=0;I<v.length;I++)d(v[I],S,I)===!0&&(B=!0);return B}return d(v,R,_)}function d(y,D,E){if(D[E]===void 0)return typeof y=="number"||typeof y=="boolean"?D[E]=y:ArrayBuffer.isView(y)?D[E]=y.slice():D[E]=y.clone(),!0;{let R=D[E];if(typeof y=="number"||typeof y=="boolean"){if(R!==y)return D[E]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(R.equals(y)===!1)return R.copy(y),!0}}return!1}function m(y){let D=y.uniforms,E=0,R=16;for(let _=0,S=D.length;_<S;_++){let B=Array.isArray(D[_])?D[_]:[D[_]];for(let I=0,W=B.length;I<W;I++){let q=B[I],V=Array.isArray(q.value)?q.value:[q.value],T=Array.isArray(D[_])||Array.isArray(q.value),w=E;for(let A=0,L=V.length;A<L;A++){let P=V[A],F=x(P,T),z=E%R,Q=z%F.boundary,te=z+Q;E+=Q,te!==0&&R-te<F.storage&&(E+=R-te),A===0&&(w=E),E+=F.storage}let N=q.type==="int"?Int32Array:q.type==="uint"?Uint32Array:Float32Array;q.__data=new N((E-w)/Float32Array.BYTES_PER_ELEMENT),q.__offset=w}}let v=E%R;return v>0&&(E+=R-v),y.__size=E,y.__cache={},this}function x(y,D){let E={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(E.boundary=4,E.storage=4):y.isVector2?(E.boundary=8,E.storage=8):y.isVector3||y.isColor?(E.boundary=16,E.storage=12):y.isVector4?(E.boundary=16,E.storage=16):y.isMatrix3?(E.boundary=16,E.storage=48):y.isMatrix4?(E.boundary=16,E.storage=64):y.isTexture?_t("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(E.boundary=16,E.storage=y.byteLength):_t("WebGLRenderer: Unsupported uniform value type.",y),D===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function p(y){let D=y.target;D.removeEventListener("dispose",p),n.deleteBuffer(s[D.id]),delete s[D.id],delete r[D.id]}function g(){for(let y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:g}}var qy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),bs=null;function Yy(){return bs===null&&(bs=new fo(qy,16,16,pr,ns),bs.name="DFG_LUT",bs.minFilter=li,bs.magFilter=li,bs.wrapS=ds,bs.wrapT=ds,bs.generateMipmaps=!1,bs.needsUpdate=!0),bs}var Ah=class{constructor(e={}){let{canvas:t=_p(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Mi}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;let x=d,p=new Set([Wc,kc,Vc]),g=new Set([Mi,ts,Ia,Dr,zc,Hc]),y=new Uint32Array(4),D=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,v=null,_=[],S=[],B=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ms,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,W=!1,q=null,V=null,T=null,w=null;this._outputColorSpace=Xn;let N=0,A=0,L=null,P=-1,F=null,z=new rn,Q=new rn,te=null,O=new yt(0),J=0,ae=t.width,ce=t.height,oe=1,Re=null,Ve=null,Ee=new rn(0,0,ae,ce),Ye=new rn(0,0,ae,ce),ye=!1,j=new nr,me=new gc,pe=!1,ze=!1,Ie=new Ot,pt=new X,Je=new rn,At={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Rt=!1;function Gt(){return L===null?oe:1}let Z=i;function yn(b,Y){return t.getContext(b,Y)}let Ct,qt,Te,cn,ot,mt,U,M,ne,xe,de,Le,Ue,ue,fe,Ce,Ze,H,he,ve,Ae,Fe,Oe;try{let b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",St,!1),t.addEventListener("webglcontextrestored",je,!1),t.addEventListener("webglcontextcreationerror",He,!1),Z===null){let Y="webgl2";if(Z=yn(Y,b),Z===null)throw yn(Y)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}st()}catch(b){throw t.removeEventListener("webglcontextlost",St,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",He,!1),ft("WebGLRenderer: "+b.message),b}function st(){Ct=new s1(Z),Ct.init(),Ae=new Hy(Z,Ct),qt=new Yx(Z,Ct,e,Ae),Te=new By(Z,Ct),qt.reversedDepthBuffer&&f&&Te.buffers.depth.setReversed(!0),V=Z.createFramebuffer(),T=Z.createFramebuffer(),w=Z.createFramebuffer(),cn=new o1(Z),ot=new Ey,mt=new zy(Z,Ct,Te,ot,qt,Ae,cn),U=new i1(I),M=new ag(Z),Fe=new Xx(Z,M),ne=new r1(Z,M,cn,Fe),xe=new c1(Z,ne,M,Fe,cn),H=new l1(Z,qt,mt),fe=new Zx(ot),de=new by(I,U,Ct,qt,Fe,fe),Le=new Wy(I,ot),Ue=new wy,ue=new Ly(Ct),Ze=new Wx(I,U,Te,xe,m,l),Ce=new Oy(I,xe,qt),Oe=new Xy(Z,cn,qt,Te),he=new qx(Z,Ct,cn),ve=new a1(Z,Ct,cn),cn.programs=de.programs,I.capabilities=qt,I.extensions=Ct,I.properties=ot,I.renderLists=Ue,I.shadowMap=Ce,I.state=Te,I.info=cn}x!==Mi&&(B=new u1(x,t.width,t.height,o,s,r));let _e=new Af(I,Z);this.xr=_e,this.getContext=function(){return Z},this.getContextAttributes=function(){return Z.getContextAttributes()},this.forceContextLoss=function(){let b=Ct.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=Ct.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return oe},this.setPixelRatio=function(b){b===void 0||b===oe||(oe=b,this.setSize(ae,ce,!1))},this.getSize=function(b){return b.set(ae,ce)},this.setSize=function(b,Y,re=!0){if(_e.isPresenting){_t("WebGLRenderer: Can't change size while VR device is presenting.");return}ae=b,ce=Y,t.width=Math.floor(b*oe),t.height=Math.floor(Y*oe),re===!0&&(t.style.width=b+"px",t.style.height=Y+"px"),B!==null&&B.setSize(t.width,t.height),this.setViewport(0,0,b,Y)},this.getDrawingBufferSize=function(b){return b.set(ae*oe,ce*oe).floor()},this.setDrawingBufferSize=function(b,Y,re){ae=b,ce=Y,oe=re,t.width=Math.floor(b*re),t.height=Math.floor(Y*re),B!==null&&B.setSize(t.width,t.height),this.setViewport(0,0,b,Y)},this.setEffects=function(b){if(x===Mi){ft("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let Y=0;Y<b.length;Y++)if(b[Y].isOutputPass===!0){_t("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}B.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(z)},this.getViewport=function(b){return b.copy(Ee)},this.setViewport=function(b,Y,re,ie){b.isVector4?Ee.set(b.x,b.y,b.z,b.w):Ee.set(b,Y,re,ie),Te.viewport(z.copy(Ee).multiplyScalar(Gt()).round())},this.getScissor=function(b){return b.copy(Ye)},this.setScissor=function(b,Y,re,ie){b.isVector4?Ye.set(b.x,b.y,b.z,b.w):Ye.set(b,Y,re,ie),Te.scissor(Q.copy(Ye).multiplyScalar(Gt()).round())},this.getScissorTest=function(){return ye},this.setScissorTest=function(b){Te.setScissorTest(ye=b)},this.setOpaqueSort=function(b){Re=b},this.setTransparentSort=function(b){Ve=b},this.getClearColor=function(b){return b.copy(Ze.getClearColor())},this.setClearColor=function(){Ze.setClearColor(...arguments)},this.getClearAlpha=function(){return Ze.getClearAlpha()},this.setClearAlpha=function(){Ze.setClearAlpha(...arguments)},this.clear=function(b=!0,Y=!0,re=!0){let ie=0;if(b){let K=!1;if(L!==null){let De=L.texture.format;K=p.has(De)}if(K){let De=L.texture.type,Xe=g.has(De),Pe=Ze.getClearColor(),ke=Ze.getClearAlpha(),rt=Pe.r,lt=Pe.g,Nt=Pe.b;Xe?(y[0]=rt,y[1]=lt,y[2]=Nt,y[3]=ke,Z.clearBufferuiv(Z.COLOR,0,y)):(D[0]=rt,D[1]=lt,D[2]=Nt,D[3]=ke,Z.clearBufferiv(Z.COLOR,0,D))}else ie|=Z.COLOR_BUFFER_BIT}Y&&(ie|=Z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),re&&(ie|=Z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ie!==0&&Z.clear(ie)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),q=b},this.dispose=function(){t.removeEventListener("webglcontextlost",St,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",He,!1),B!==null&&B.dispose(),Ze.dispose(),Ue.dispose(),ue.dispose(),mt.dispose(),ot.dispose(),U.dispose(),xe.dispose(),ne.dispose(),Fe.dispose(),Oe.dispose(),de.dispose(),_e.dispose(),_e.removeEventListener("sessionstart",el),_e.removeEventListener("sessionend",tl),Ts.stop()};function St(b){b.preventDefault(),ao("WebGLRenderer: Context Lost."),W=!0}function je(){ao("WebGLRenderer: Context Restored."),W=!1;let b=cn.autoReset,Y=Ce.enabled,re=Ce.autoUpdate,ie=Ce.needsUpdate,K=Ce.type;st(),cn.autoReset=b,Ce.enabled=Y,Ce.autoUpdate=re,Ce.needsUpdate=ie,Ce.type=K}function He(b){ft("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function wt(b){let Y=b.target;Y.removeEventListener("dispose",wt),hn(Y)}function hn(b){mi(b),ot.remove(b)}function mi(b){let Y=ot.get(b).programs;Y!==void 0&&(Y.forEach(function(re){de.releaseProgram(re)}),(b.isShaderMaterial||b.isNodeMaterial)&&de.releaseShaderCache(b))}this.renderBufferDirect=function(b,Y,re,ie,K,De){Y===null&&(Y=At);let Xe=K.isMesh&&K.matrixWorld.determinantAffine()<0,Pe=sl(b,Y,re,ie,K);Te.setMaterial(ie,Xe);let ke=re.index,rt=1;if(ie.wireframe===!0){if(ke=ne.getWireframeAttribute(re),ke===void 0)return;rt=2}let lt=re.drawRange,Nt=re.attributes.position,$e=lt.start*rt,Pt=(lt.start+lt.count)*rt;De!==null&&($e=Math.max($e,De.start*rt),Pt=Math.min(Pt,(De.start+De.count)*rt)),ke!==null?($e=Math.max($e,0),Pt=Math.min(Pt,ke.count)):Nt!=null&&($e=Math.max($e,0),Pt=Math.min(Pt,Nt.count));let un=Pt-$e;if(un<0||un===1/0)return;Fe.setup(K,ie,Pe,re,ke);let Qt,$t=he;if(ke!==null&&(Qt=M.get(ke),$t=ve,$t.setIndex(Qt)),K.isMesh)ie.wireframe===!0?(Te.setLineWidth(ie.wireframeLinewidth*Gt()),$t.setMode(Z.LINES)):$t.setMode(Z.TRIANGLES);else if(K.isLine){let On=ie.linewidth;On===void 0&&(On=1),Te.setLineWidth(On*Gt()),K.isLineSegments?$t.setMode(Z.LINES):K.isLineLoop?$t.setMode(Z.LINE_LOOP):$t.setMode(Z.LINE_STRIP)}else K.isPoints?$t.setMode(Z.POINTS):K.isSprite&&$t.setMode(Z.TRIANGLES);if(K.isBatchedMesh)if(Ct.get("WEBGL_multi_draw"))$t.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let On=K._multiDrawStarts,qe=K._multiDrawCounts,Gn=K._multiDrawCount,Vt=ke?M.get(ke).bytesPerElement:1,ws=ot.get(ie).currentProgram.getUniforms();for(let Sn=0;Sn<Gn;Sn++)ws.setValue(Z,"_gl_DrawID",Sn),$t.render(On[Sn]/Vt,qe[Sn])}else if(K.isInstancedMesh)$t.renderInstances($e,un,K.count);else if(re.isInstancedBufferGeometry){let On=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,qe=Math.min(re.instanceCount,On);$t.renderInstances($e,un,qe)}else $t.render($e,un)};function Qo(b,Y,re,ie){q!==null&&b.isNodeMaterial&&q.setObject(ie,b),pe===!0&&fe.setState(b,re,!1),b.transparent===!0&&b.side===mn&&b.forceSinglePass===!1?(b.side=Jn,b.needsUpdate=!0,rs(b,Y,ie),b.side=ur,b.needsUpdate=!0,rs(b,Y,ie),b.side=mn):rs(b,Y,ie)}this.compile=function(b,Y,re=null){re===null&&(re=b),q!==null&&q.renderStart(b,Y,re),v=ue.get(re),v.init(Y),S.push(v),re.traverseVisible(function(K){K.isLight&&K.layers.test(Y.layers)&&(v.pushLight(K),K.castShadow&&v.pushShadow(K))}),b!==re&&b.traverseVisible(function(K){K.isLight&&K.layers.test(Y.layers)&&(v.pushLight(K),K.castShadow&&v.pushShadow(K))}),v.setupLights(),q!==null&&q.updateLights(v.state.lightsArray),ze=this.localClippingEnabled,pe=fe.init(this.clippingPlanes,ze),pe===!0&&fe.setGlobalState(this.clippingPlanes,Y),q!==null&&Ce.render(v.state.shadowsArray,re,Y);let ie=new Set;return b.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let De=K.material;if(De)if(Array.isArray(De))for(let Xe=0;Xe<De.length;Xe++){let Pe=De[Xe];Qo(Pe,re,Y,K),ie.add(Pe)}else Qo(De,re,Y,K),ie.add(De)}),v=S.pop(),q!==null&&q.renderEnd(),ie},this.compileAsync=function(b,Y,re=null){let ie=this.compile(b,Y,re);return new Promise(K=>{function De(){if(ie.forEach(function(Xe){let ke=ot.get(Xe).currentProgram;(ke===void 0||ke.isReady())&&ie.delete(Xe)}),ie.size===0){K(b);return}setTimeout(De,10)}Ct.get("KHR_parallel_shader_compile")!==null?De():setTimeout(De,10)})};let za=null;function Bh(b){za&&za(b)}function el(){Ts.stop()}function tl(){Ts.start()}let Ts=new Qp;Ts.setAnimationLoop(Bh),typeof self<"u"&&Ts.setContext(self),this.setAnimationLoop=function(b){za=b,_e.setAnimationLoop(b),b===null?Ts.stop():Ts.start()},_e.addEventListener("sessionstart",el),_e.addEventListener("sessionend",tl),this.render=function(b,Y){if(Y!==void 0&&Y.isCamera!==!0){ft("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(W===!0)return;q!==null&&q.renderStart(b,Y);let re=_e.enabled===!0&&_e.isPresenting===!0,ie=B!==null&&(L===null||re)&&B.begin(I,L);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),_e.enabled===!0&&_e.isPresenting===!0&&(B===null||B.isCompositing()===!1)&&(_e.cameraAutoUpdate===!0&&_e.updateCamera(Y),Y=_e.getCamera()),b.isScene===!0&&b.onBeforeRender(I,b,Y,L),v=ue.get(b,S.length),v.init(Y),v.state.textureUnits=mt.getTextureUnits(),S.push(v),Ie.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Y.isArrayCamera?me.setFromArrayCamera(Y):j.setFromProjectionMatrix(Ie,zi,Y.reversedDepth),ze=this.localClippingEnabled,pe=fe.init(this.clippingPlanes,ze),R=Ue.get(b,_.length),R.init(),_.push(R),this.info.render.frame++,_e.enabled===!0&&_e.isPresenting===!0){let Xe=I.xr.getDepthSensingMesh();Xe!==null&&Hr(Xe,Y,-1/0,I.sortObjects)}Hr(b,Y,0,I.sortObjects),R.finish(),q!==null&&q.updateLights(v.state.lightsArray),I.sortObjects===!0&&R.sort(Re,Ve),Rt=_e.enabled===!1||_e.isPresenting===!1||_e.hasDepthSensing()===!1,Rt&&Ze.addToRenderList(R,b),this.info.autoReset===!0&&this.info.reset(),pe===!0&&fe.beginShadows();let K=v.state.shadowsArray;if(Ce.render(K,b,Y),pe===!0&&fe.endShadows(),(ie&&B.hasRenderPass())===!1){let Xe=R.opaque,Pe=R.transmissive;if(v.setupLights(),Y.isArrayCamera){let ke=Y.cameras;if(Pe.length>0)for(let rt=0,lt=ke.length;rt<lt;rt++){let Nt=ke[rt];nl(Xe,Pe,b,Nt)}Rt&&Ze.render(b);for(let rt=0,lt=ke.length;rt<lt;rt++){let Nt=ke[rt];Ha(R,b,Nt,Nt.viewport)}}else Pe.length>0&&nl(Xe,Pe,b,Y),Rt&&Ze.render(b),Ha(R,b,Y)}L!==null&&A===0&&(mt.updateMultisampleRenderTarget(L),mt.updateRenderTargetMipmap(L)),ie&&B.end(I),b.isScene===!0&&b.onAfterRender(I,b,Y),Fe.resetDefaultState(),P=-1,F=null,S.pop(),S.length>0?(v=S[S.length-1],mt.setTextureUnits(v.state.textureUnits),pe===!0&&fe.setGlobalState(I.clippingPlanes,v.state.camera)):v=null,_.pop(),_.length>0?R=_[_.length-1]:R=null,q!==null&&q.renderEnd()};function Hr(b,Y,re,ie){if(b.visible===!1)return;if(b.layers.test(Y.layers)){if(b.isGroup)re=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(Y);else if(b.isLight)v.pushLight(b),b.castShadow&&v.pushShadow(b);else if(b.isSprite){let Xe=Y.isArrayCamera?me:j;if(!b.frustumCulled||b.intersectsFrustum(Xe)){ie&&Je.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Ie);let Pe=xe.update(b),ke=b.material;ke.visible&&R.push(b,Pe,ke,re,Je.z,null,Y)}}else if(b.isMesh||b.isLine||b.isPoints){let Xe=Y.isArrayCamera?me:j;if(!b.frustumCulled||b.intersectsFrustum(Xe)){let Pe=xe.update(b),ke=b.material;if(ie&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Je.copy(b.boundingSphere.center)):(Pe.boundingSphere===null&&Pe.computeBoundingSphere(),Je.copy(Pe.boundingSphere.center)),Je.applyMatrix4(b.matrixWorld).applyMatrix4(Ie)),Array.isArray(ke)){let rt=Pe.groups;for(let lt=0,Nt=rt.length;lt<Nt;lt++){let $e=rt[lt],Pt=ke[$e.materialIndex];Pt&&Pt.visible&&R.push(b,Pe,Pt,re,Je.z,$e,Y)}}else ke.visible&&R.push(b,Pe,ke,re,Je.z,null,Y)}}}let De=b.children;for(let Xe=0,Pe=De.length;Xe<Pe;Xe++)Hr(De[Xe],Y,re,ie)}function Ha(b,Y,re,ie){let{opaque:K,transmissive:De,transparent:Xe}=b;v.setupLightsView(re),pe===!0&&fe.setGlobalState(I.clippingPlanes,re),ie&&Te.viewport(z.copy(ie)),K.length>0&&xr(K,Y,re),De.length>0&&xr(De,Y,re),Xe.length>0&&xr(Xe,Y,re),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function nl(b,Y,re,ie){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[ie.id]===void 0){let $e=Ct.has("EXT_color_buffer_half_float")||Ct.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[ie.id]=new Ri(1,1,{generateMipmaps:!0,type:$e?ns:Mi,minFilter:Lr,samples:Math.max(4,qt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Bt.workingColorSpace})}let De=v.state.transmissionRenderTarget[ie.id],Xe=ie.viewport||z;De.setSize(Xe.z*I.transmissionResolutionScale,Xe.w*I.transmissionResolutionScale);let Pe=I.getRenderTarget(),ke=I.getActiveCubeFace(),rt=I.getActiveMipmapLevel();I.setRenderTarget(De),I.getClearColor(O),J=I.getClearAlpha(),J<1&&I.setClearColor(16777215,.5),I.clear(),Rt&&Ze.render(re);let lt=I.toneMapping;I.toneMapping=Ms;let Nt=ie.viewport;if(ie.viewport!==void 0&&(ie.viewport=void 0),v.setupLightsView(ie),pe===!0&&fe.setGlobalState(I.clippingPlanes,ie),xr(b,re,ie),mt.updateMultisampleRenderTarget(De),mt.updateRenderTargetMipmap(De),Ct.has("WEBGL_multisampled_render_to_texture")===!1){let $e=!1;for(let Pt=0,un=Y.length;Pt<un;Pt++){let Qt=Y[Pt],{object:$t,geometry:On,material:qe,group:Gn}=Qt;if(qe.side===mn&&$t.layers.test(ie.layers)){let Vt=qe.side;qe.side=Jn,qe.needsUpdate=!0,Gr($t,re,ie,On,qe,Gn),qe.side=Vt,qe.needsUpdate=!0,$e=!0}}$e===!0&&(mt.updateMultisampleRenderTarget(De),mt.updateRenderTargetMipmap(De))}I.setRenderTarget(Pe,ke,rt),I.setClearColor(O,J),Nt!==void 0&&(ie.viewport=Nt),I.toneMapping=lt}function xr(b,Y,re){let ie=Y.isScene===!0?Y.overrideMaterial:null;for(let K=0,De=b.length;K<De;K++){let Xe=b[K],{object:Pe,geometry:ke,group:rt}=Xe,lt=Xe.material;lt.allowOverride===!0&&ie!==null&&(lt=ie),Pe.layers.test(re.layers)&&Gr(Pe,Y,re,ke,lt,rt)}}function Gr(b,Y,re,ie,K,De){q!==null&&K.isNodeMaterial&&q.setObject(b,K),b.onBeforeRender(I,Y,re,ie,K,De),b.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),K.onBeforeRender(I,Y,re,ie,b,De),K.transparent===!0&&K.side===mn&&K.forceSinglePass===!1?(K.side=Jn,K.needsUpdate=!0,I.renderBufferDirect(re,Y,ie,K,b,De),K.side=ur,K.needsUpdate=!0,I.renderBufferDirect(re,Y,ie,K,b,De),K.side=mn):I.renderBufferDirect(re,Y,ie,K,b,De),b.onAfterRender(I,Y,re,ie,K,De)}function qs(b){let Y=0;for(let re of b)re.texture!==null&&Y++;return Y}function rs(b,Y,re){Y.isScene!==!0&&(Y=At);let ie=ot.get(b),K=v.state.lights,De=v.state.shadowsArray,Xe=K.state.version,Pe=de.getParameters(b,K.state,De,Y,re,v.state.lightProbeGridArray),ke=de.getProgramCacheKey(Pe),rt=ie.programs;ie.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?Y.environment:null,ie.fog=Y.fog;let lt=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;ie.envMap=U.get(b.envMap||ie.environment,lt),ie.envMapRotation=ie.environment!==null&&b.envMap===null?Y.environmentRotation:b.envMapRotation,rt===void 0&&(b.addEventListener("dispose",wt),rt=new Map,ie.programs=rt,ie.programVariants=new Map);let Nt=rt.get(ke);if(Nt!==void 0){if(ie.currentProgram===Nt&&ie.lightsStateVersion===Xe)return il(b,Pe),Nt}else Pe.uniforms=de.getUniforms(b),q!==null&&b.isNodeMaterial&&q.build(b,re,Pe),b.onBeforeCompile(Pe,I),Nt=de.acquireProgram(Pe,ke),rt.set(ke,Nt),ie.uniforms=Pe.uniforms;let $e=ie.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&($e.clippingPlanes=fe.uniform),il(b,Pe),ie.needsLights=Hh(b),ie.lightsStateVersion=Xe,ie.needsLights&&($e.ambientLightColor.value=K.state.ambient,$e.sunLights.value=K.state.sun,$e.sunLightShadows.value=K.state.sunShadow,$e.directionalLights.value=K.state.directional,$e.directionalLightShadows.value=K.state.directionalShadow,$e.spotLights.value=K.state.spot,$e.spotLightShadows.value=K.state.spotShadow,$e.rectAreaLights.value=K.state.rectArea,$e.ltc_1.value=K.state.rectAreaLTC1,$e.ltc_2.value=K.state.rectAreaLTC2,$e.pointLights.value=K.state.point,$e.pointLightShadows.value=K.state.pointShadow,$e.hemisphereLights.value=K.state.hemi,$e.sunShadowMatrix.value=K.state.sunShadowMatrix,$e.sunShadowCascade.value=K.state.sunShadowCascade,$e.directionalShadowMatrix.value=K.state.directionalShadowMatrix,$e.spotLightMatrix.value=K.state.spotLightMatrix,$e.spotLightMap.value=K.state.spotLightMap,$e.pointShadowMatrix.value=K.state.pointShadowMatrix),ie.numLightProbeGrids=qs(v.state.lightProbeGridArray),ie.currentProgram=Nt,ie.uniformsList=null,Nt}function as(b,Y,re,ie,K){let De=ot.get(b),Xe=De.currentProgram.id+","+ie+","+K,Pe=De.programVariants.get(Xe);return Pe===void 0?(Pe=rs(b,Y,re),De.programVariants.set(Xe,Pe)):(De.currentProgram=Pe,De.uniformsList=null,De.outputColorSpace=ie,De.toneMapping=K),Pe}function os(b){if(b.uniformsList===null){let Y=b.currentProgram.getUniforms();b.uniformsList=La.seqWithValue(Y.seq,b.uniforms)}return b.uniformsList}function il(b,Y){let re=ot.get(b);re.outputColorSpace=Y.outputColorSpace,re.batching=Y.batching,re.batchingColor=Y.batchingColor,re.instancing=Y.instancing,re.instancingColor=Y.instancingColor,re.instancingMorph=Y.instancingMorph,re.skinning=Y.skinning,re.morphTargets=Y.morphTargets,re.morphNormals=Y.morphNormals,re.morphColors=Y.morphColors,re.morphTargetsCount=Y.morphTargetsCount,re.numClippingPlanes=Y.numClippingPlanes,re.numIntersection=Y.numClipIntersection,re.vertexAlphas=Y.vertexAlphas,re.vertexTangents=Y.vertexTangents,re.toneMapping=Y.toneMapping}function sl(b,Y,re,ie,K){Y.isScene!==!0&&(Y=At),mt.resetTextureUnits();let De=Y.fog,Xe=ie.isMeshStandardMaterial||ie.isMeshLambertMaterial||ie.isMeshPhongMaterial?Y.environment:null,Pe=L===null?I.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Bt.workingColorSpace,ke=ie.isMeshStandardMaterial||ie.isMeshLambertMaterial&&!ie.envMap||ie.isMeshPhongMaterial&&!ie.envMap,rt=U.get(ie.envMap||Xe,ke),lt=ie.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,Nt=!!re.attributes.tangent&&(!!ie.normalMap||ie.anisotropy>0),$e=!!re.morphAttributes.position,Pt=!!re.morphAttributes.normal,un=!!re.morphAttributes.color,Qt=Ms;ie.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Qt=I.toneMapping);let $t=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,On=$t!==void 0?$t.length:0,qe=ot.get(ie),Gn=v.state.lights;if(pe===!0&&(ze===!0||b!==F)){let Kt=b===F&&ie.id===P;fe.setState(ie,b,Kt)}let Vt=!1,ws=!1;ie.version===qe.__version?qe.needsLights&&qe.lightsStateVersion!==Gn.state.version||K.isBatchedMesh&&qe.batching===!1||!K.isBatchedMesh&&qe.batching===!0||K.isBatchedMesh&&qe.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&qe.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&qe.instancing===!1||!K.isInstancedMesh&&qe.instancing===!0||K.isSkinnedMesh&&qe.skinning===!1||!K.isSkinnedMesh&&qe.skinning===!0||K.isInstancedMesh&&qe.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&qe.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&qe.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&qe.instancingMorph===!1&&K.morphTexture!==null||qe.envMap!==rt||ie.fog===!0&&qe.fog!==De||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==fe.numPlanes||qe.numIntersection!==fe.numIntersection)||qe.vertexAlphas!==lt||qe.vertexTangents!==Nt||qe.morphTargets!==$e||qe.morphNormals!==Pt||qe.morphColors!==un||qe.morphTargetsCount!==On||qe.numLightProbeGrids!==qs(v.state.lightProbeGridArray)?Vt=!0:(qe.outputColorSpace!==Pe||qe.toneMapping!==Qt)&&(ws=!0):(Vt=!0,qe.__version=ie.version);let Sn=qe.currentProgram;(Vt===!0||ws===!0)&&(Sn=ws===!0?as(ie,Y,K,Pe,Qt):rs(ie,Y,K),q&&ie.isNodeMaterial&&q.onUpdateProgram(ie,Sn,qe));let ai=!1,ki=!1,Ei=!1,zt=Sn.getUniforms(),wn=qe.uniforms;if(Te.useProgram(Sn.program)&&(ai=!0,ki=!0,Ei=!0),ie.id!==P&&(P=ie.id,ki=!0),ai||F!==b){Te.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),zt.setValue(Z,"projectionMatrix",b.projectionMatrix),zt.setValue(Z,"viewMatrix",b.matrixWorldInverse);let vn=zt.map.cameraPosition;vn!==void 0&&vn.setValue(Z,pt.setFromMatrixPosition(b.matrixWorld)),qt.logarithmicDepthBuffer&&zt.setValue(Z,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(ie.isMeshPhongMaterial||ie.isMeshToonMaterial||ie.isMeshLambertMaterial||ie.isMeshBasicMaterial||ie.isMeshStandardMaterial||ie.isShaderMaterial)&&zt.setValue(Z,"isOrthographic",b.isOrthographicCamera===!0),F!==b&&(F=b,ki=!0,Ei=!0)}if(qe.needsLights&&(Gn.state.sunShadowMap.length>0&&zt.setValue(Z,"sunShadowMap",Gn.state.sunShadowMap,mt),Gn.state.directionalShadowMap.length>0&&zt.setValue(Z,"directionalShadowMap",Gn.state.directionalShadowMap,mt),Gn.state.spotShadowMap.length>0&&zt.setValue(Z,"spotShadowMap",Gn.state.spotShadowMap,mt),Gn.state.pointShadowMap.length>0&&zt.setValue(Z,"pointShadowMap",Gn.state.pointShadowMap,mt)),K.isSkinnedMesh){zt.setOptional(Z,K,"bindMatrix"),zt.setOptional(Z,K,"bindMatrixInverse");let Kt=K.skeleton;Kt&&(Kt.boneTexture===null&&Kt.computeBoneTexture(),zt.setValue(Z,"boneTexture",Kt.boneTexture,mt))}K.isBatchedMesh&&(zt.setOptional(Z,K,"batchingTexture"),zt.setValue(Z,"batchingTexture",K._matricesTexture,mt),zt.setOptional(Z,K,"batchingIdTexture"),zt.setValue(Z,"batchingIdTexture",K._indirectTexture,mt),zt.setOptional(Z,K,"batchingColorTexture"),K._colorsTexture!==null&&zt.setValue(Z,"batchingColorTexture",K._colorsTexture,mt));let gi=re.morphAttributes;if((gi.position!==void 0||gi.normal!==void 0||gi.color!==void 0)&&H.update(K,re,Sn),(ki||qe.receiveShadow!==K.receiveShadow)&&(qe.receiveShadow=K.receiveShadow,zt.setValue(Z,"receiveShadow",K.receiveShadow)),(ie.isMeshStandardMaterial||ie.isMeshLambertMaterial||ie.isMeshPhongMaterial)&&ie.envMap===null&&Y.environment!==null&&(wn.envMapIntensity.value=Y.environmentIntensity),wn.dfgLUT!==void 0&&(wn.dfgLUT.value=Yy()),ki){if(zt.setValue(Z,"toneMappingExposure",I.toneMappingExposure),qe.needsLights&&zh(wn,Ei),De&&ie.fog===!0&&Le.refreshFogUniforms(wn,De),Le.refreshMaterialUniforms(wn,ie,oe,ce,v.state.transmissionRenderTarget[b.id]),qe.needsLights&&qe.numLightProbeGrids>0){let Kt=E,vn=0;for(let Ni of v.state.lightProbeGridArray)Ni.texture!==null&&(Kt.textures[vn]=Ni.texture,Kt.min[vn]=Ni.boundingBox.min,Kt.max[vn]=Ni.boundingBox.max,Kt.resolution[vn]=Ni.resolution,Kt.intensity[vn]=Ni.intensity,vn++);for(let Ni in Kt)Kt[Ni].length=vn;wn.probesSH.value=Kt.textures,wn.probesMin.value=Kt.min,wn.probesMax.value=Kt.max,wn.probesResolution.value=Kt.resolution,wn.probesIntensity.value=Kt.intensity}La.upload(Z,os(qe),wn,mt)}if(ie.isShaderMaterial&&ie.uniformsNeedUpdate===!0&&(La.upload(Z,os(qe),wn,mt),ie.uniformsNeedUpdate=!1),ie.isSpriteMaterial&&zt.setValue(Z,"center",K.center),zt.setValue(Z,"modelViewMatrix",K.modelViewMatrix),zt.setValue(Z,"normalMatrix",K.normalMatrix),zt.setValue(Z,"modelMatrix",K.matrixWorld),ie.uniformsGroups!==void 0){let Kt=ie.uniformsGroups;for(let vn=0,Ni=Kt.length;vn<Ni;vn++){let rl=Kt[vn];Oe.update(rl,Sn),Oe.bind(rl,Sn)}}return Sn}function zh(b,Y){b.ambientLightColor.needsUpdate=Y,b.sunLights.needsUpdate=Y,b.sunLightShadows.needsUpdate=Y,b.directionalLights.needsUpdate=Y,b.directionalLightShadows.needsUpdate=Y,b.pointLights.needsUpdate=Y,b.pointLightShadows.needsUpdate=Y,b.spotLights.needsUpdate=Y,b.spotLightShadows.needsUpdate=Y,b.rectAreaLights.needsUpdate=Y,b.hemisphereLights.needsUpdate=Y}function Hh(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(b,Y,re){let ie=ot.get(b);ie.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,ie.__autoAllocateDepthBuffer===!1&&(ie.__useRenderToTexture=!1),ot.get(b.texture).__webglTexture=Y,ot.get(b.depthTexture).__webglTexture=ie.__autoAllocateDepthBuffer?void 0:re,ie.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,Y){let re=ot.get(b);re.__webglFramebuffer=Y,re.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(b,Y=0,re=0){L=b,N=Y,A=re;let ie=null,K=!1,De=!1;if(b){let Pe=ot.get(b);if(Pe.__useDefaultFramebuffer!==void 0){Te.bindFramebuffer(Z.FRAMEBUFFER,Pe.__webglFramebuffer),z.copy(b.viewport),Q.copy(b.scissor),te=b.scissorTest,Te.viewport(z),Te.scissor(Q),Te.setScissorTest(te),P=-1;return}else if(Pe.__webglFramebuffer===void 0)mt.setupRenderTarget(b);else if(Pe.__hasExternalTextures)mt.rebindTextures(b,ot.get(b.texture).__webglTexture,ot.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let lt=b.depthTexture;if(Pe.__boundDepthTexture!==lt){if(lt!==null&&ot.has(lt)&&(b.width!==lt.image.width||b.height!==lt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");mt.setupDepthRenderbuffer(b)}}let ke=b.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(De=!0);let rt=ot.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(rt[Y])?ie=rt[Y][re]:ie=rt[Y],K=!0):b.samples>0&&mt.useMultisampledRTT(b)===!1?ie=ot.get(b).__webglMultisampledFramebuffer:Array.isArray(rt)?ie=rt[re]:ie=rt,z.copy(b.viewport),Q.copy(b.scissor),te=b.scissorTest}else z.copy(Ee).multiplyScalar(oe).round(),Q.copy(Ye).multiplyScalar(oe).round(),te=ye;if(re!==0&&(ie=V),Te.bindFramebuffer(Z.FRAMEBUFFER,ie)&&Te.drawBuffers(b,ie),Te.viewport(z),Te.scissor(Q),Te.setScissorTest(te),K){let Pe=ot.get(b.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Pe.__webglTexture,re)}else if(De){let Pe=Y;for(let ke=0;ke<b.textures.length;ke++){let rt=ot.get(b.textures[ke]);Z.framebufferTextureLayer(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0+ke,rt.__webglTexture,re,Pe)}}else if(b!==null&&re!==0){let Pe=ot.get(b.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Pe.__webglTexture,re)}P=-1};function Ys(b){let Y=ot.get(b);return(Y.__readFormat!==b.format||Y.__readType!==b.type)&&(Y.__readFormat=b.format,Y.__readType=b.type,Y.__formatReadable=qt.textureFormatReadable(b.format),Y.__typeReadable=qt.textureTypeReadable(b.type)),Y}this.readRenderTargetPixels=function(b,Y,re,ie,K,De,Xe,Pe=0){if(!(b&&b.isWebGLRenderTarget)){ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ke=ot.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Xe!==void 0&&(ke=ke[Xe]),Array.isArray(ke)&&(ke=ke[0]),ke){let rt=Te.getBoundFramebuffer(Z.READ_FRAMEBUFFER);Te.bindFramebuffer(Z.READ_FRAMEBUFFER,ke);try{let lt=b.textures[Pe],Nt=lt.format,$e=lt.type;b.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+Pe);let Pt=Ys(lt);if(Pt.__formatReadable===!1){ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Pt.__typeReadable===!1){ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=b.width-ie&&re>=0&&re<=b.height-K&&Z.readPixels(Y,re,ie,K,Ae.convert(Nt),Ae.convert($e),De)}finally{Te.bindFramebuffer(Z.READ_FRAMEBUFFER,rt)}}},this.readRenderTargetPixelsAsync=async function(b,Y,re,ie,K,De,Xe,Pe=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=ot.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Xe!==void 0&&(ke=ke[Xe]),Array.isArray(ke)&&(ke=ke[0]),ke)if(Y>=0&&Y<=b.width-ie&&re>=0&&re<=b.height-K){let rt=Te.getBoundFramebuffer(Z.READ_FRAMEBUFFER);Te.bindFramebuffer(Z.READ_FRAMEBUFFER,ke);let lt=b.textures[Pe],Nt=lt.format,$e=lt.type;b.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+Pe);let Pt=Ys(lt);if(Pt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Pt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let un=Z.createBuffer();Z.bindBuffer(Z.PIXEL_PACK_BUFFER,un),Z.bufferData(Z.PIXEL_PACK_BUFFER,De.byteLength,Z.STREAM_READ),Z.readPixels(Y,re,ie,K,Ae.convert(Nt),Ae.convert($e),0),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null),Te.bindFramebuffer(Z.READ_FRAMEBUFFER,rt);let Qt=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);return Z.flush(),await yp(Z,Qt,4),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,un),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,De),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null),Z.deleteBuffer(un),Z.deleteSync(Qt),De}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,Y=null,re=0){let ie=Math.pow(2,-re),K=Math.floor(b.image.width*ie),De=Math.floor(b.image.height*ie),Xe=Y!==null?Y.x:0,Pe=Y!==null?Y.y:0;mt.setTexture2D(b,0),Te.activeTexture(Z.TEXTURE0),Z.copyTexSubImage2D(Z.TEXTURE_2D,re,0,0,Xe,Pe,K,De),Te.unbindTexture()},this.copyTextureToTexture=function(b,Y,re=null,ie=null,K=0,De=0){let Xe,Pe,ke,rt,lt,Nt,$e,Pt,un,Qt=b.isCompressedTexture?b.mipmaps[De]:b.image;if(re!==null)Xe=re.max.x-re.min.x,Pe=re.max.y-re.min.y,ke=re.isBox3?re.max.z-re.min.z:1,rt=re.min.x,lt=re.min.y,Nt=re.isBox3?re.min.z:0;else{let zt=Math.pow(2,-K);Xe=Math.floor(b.width*zt),Pe=Math.floor(b.height*zt),b.isDataArrayTexture?ke=Qt.depth:b.isData3DTexture?ke=Math.floor(Qt.depth*zt):ke=1,rt=0,lt=0,Nt=0}ie!==null?($e=ie.x,Pt=ie.y,un=ie.z):($e=0,Pt=0,un=0);let $t=Ae.convert(Y.format),On=Ae.convert(Y.type),qe;Y.isData3DTexture?(mt.setTexture3D(Y,0),qe=Z.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(mt.setTexture2DArray(Y,0),qe=Z.TEXTURE_2D_ARRAY):(mt.setTexture2D(Y,0),qe=Z.TEXTURE_2D),Te.activeTexture(Z.TEXTURE0),Te.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,Y.flipY),Te.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),Te.pixelStorei(Z.UNPACK_ALIGNMENT,Y.unpackAlignment);let Gn=Te.getParameter(Z.UNPACK_ROW_LENGTH),Vt=Te.getParameter(Z.UNPACK_IMAGE_HEIGHT),ws=Te.getParameter(Z.UNPACK_SKIP_PIXELS),Sn=Te.getParameter(Z.UNPACK_SKIP_ROWS),ai=Te.getParameter(Z.UNPACK_SKIP_IMAGES);Te.pixelStorei(Z.UNPACK_ROW_LENGTH,Qt.width),Te.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,Qt.height),Te.pixelStorei(Z.UNPACK_SKIP_PIXELS,rt),Te.pixelStorei(Z.UNPACK_SKIP_ROWS,lt),Te.pixelStorei(Z.UNPACK_SKIP_IMAGES,Nt);let ki=b.isDataArrayTexture||b.isData3DTexture,Ei=Y.isDataArrayTexture||Y.isData3DTexture;if(b.isDepthTexture){let zt=ot.get(b),wn=ot.get(Y),gi=ot.get(zt.__renderTarget),Kt=ot.get(wn.__renderTarget);Te.bindFramebuffer(Z.READ_FRAMEBUFFER,gi.__webglFramebuffer),Te.bindFramebuffer(Z.DRAW_FRAMEBUFFER,Kt.__webglFramebuffer);for(let vn=0;vn<ke;vn++)ki&&(Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,ot.get(b).__webglTexture,K,Nt+vn),Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,ot.get(Y).__webglTexture,De,un+vn)),Z.blitFramebuffer(rt,lt,rt+Xe,lt+Pe,$e,Pt,$e+Xe,Pt+Pe,Z.DEPTH_BUFFER_BIT,Z.NEAREST);Te.bindFramebuffer(Z.READ_FRAMEBUFFER,null),Te.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else if(K!==0||b.isRenderTargetTexture||ot.has(b)){let zt=ot.get(b),wn=ot.get(Y);Te.bindFramebuffer(Z.READ_FRAMEBUFFER,T),Te.bindFramebuffer(Z.DRAW_FRAMEBUFFER,w);for(let gi=0;gi<ke;gi++)ki?Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,zt.__webglTexture,K,Nt+gi):Z.framebufferTexture2D(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,zt.__webglTexture,K),Ei?Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,wn.__webglTexture,De,un+gi):Z.framebufferTexture2D(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,wn.__webglTexture,De),K!==0?Z.blitFramebuffer(rt,lt,rt+Xe,lt+Pe,$e,Pt,$e+Xe,Pt+Pe,Z.COLOR_BUFFER_BIT,Z.NEAREST):Ei?Z.copyTexSubImage3D(qe,De,$e,Pt,un+gi,rt,lt,Xe,Pe):Z.copyTexSubImage2D(qe,De,$e,Pt,rt,lt,Xe,Pe);Te.bindFramebuffer(Z.READ_FRAMEBUFFER,null),Te.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else Ei?b.isDataTexture||b.isData3DTexture?Z.texSubImage3D(qe,De,$e,Pt,un,Xe,Pe,ke,$t,On,Qt.data):Y.isCompressedArrayTexture?Z.compressedTexSubImage3D(qe,De,$e,Pt,un,Qt.width,Qt.height,ke,$t,Qt.data):Z.texSubImage3D(qe,De,$e,Pt,un,Xe,Pe,ke,$t,On,Qt):b.isDataTexture?Z.texSubImage2D(Z.TEXTURE_2D,De,$e,Pt,Xe,Pe,$t,On,Qt.data):b.isCompressedTexture?Z.compressedTexSubImage2D(Z.TEXTURE_2D,De,$e,Pt,Qt.width,Qt.height,$t,Qt.data):Z.texSubImage2D(Z.TEXTURE_2D,De,$e,Pt,Xe,Pe,$t,On,Qt);Te.pixelStorei(Z.UNPACK_ROW_LENGTH,Gn),Te.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,Vt),Te.pixelStorei(Z.UNPACK_SKIP_PIXELS,ws),Te.pixelStorei(Z.UNPACK_SKIP_ROWS,Sn),Te.pixelStorei(Z.UNPACK_SKIP_IMAGES,ai),De===0&&Y.generateMipmaps===!0&&Y.mipmapsAutoUpdate===!0&&Z.generateMipmap(qe),Te.unbindTexture()},this.initRenderTarget=function(b){ot.get(b).__webglFramebuffer===void 0&&mt.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?mt.setTextureCube(b,0):b.isData3DTexture?mt.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?mt.setTexture2DArray(b,0):mt.setTexture2D(b,0),Te.unbindTexture()},this.resetState=function(){N=0,A=0,L=null,Te.reset(),Fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Bt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Bt._getUnpackColorSpace()}};var{sin:hm,cos:Zy,PI:Bn,abs:ob,hypot:Jy,floor:lb}=Math,Si=2.3,Vs=.3,Ur=n=>{let e=new Qi;return n(e),e.getSpacedPoints(180).slice(0,-1)},$y=(n,e,t,i,s)=>{n.moveTo(0,t),n.lineTo(e-s,t),n.quadraticCurveTo(e,t,e,t+s),n.lineTo(e,i-s),n.quadraticCurveTo(e,i,e-s,i),n.lineTo(-e+s,i),n.quadraticCurveTo(-e,i,-e,i-s),n.lineTo(-e,t+s),n.quadraticCurveTo(-e,t,-e+s,t),n.lineTo(0,t)},qo={arch:{sill:Si,pts:()=>Ur(n=>{n.moveTo(0,Vs),n.lineTo(Si,Vs),n.lineTo(Si,2.75),n.absarc(0,2.75,Si,0,Bn,!1),n.lineTo(-Si,Vs),n.lineTo(0,Vs)})},rect:{sill:Si,bars:"cross",pts:()=>Ur(n=>$y(n,Si,Vs,4.85,.16))},circle:{pts:()=>Ur(n=>n.absarc(0,2.75,2.35,-Bn/2,Bn*1.5,!1))},gothic:{sill:Si,bars:"mid",pts:()=>Ur(n=>{n.moveTo(0,Vs),n.lineTo(Si,Vs),n.lineTo(Si,2.5),n.quadraticCurveTo(Si,4.3,0,5.35),n.quadraticCurveTo(-Si,4.3,-Si,2.5),n.lineTo(-Si,Vs),n.lineTo(0,Vs)})},hexwin:{pts:()=>Ur(n=>{let t=i=>[Zy(i*Bn/3-Bn/3)*2.55,2.7+hm(i*Bn/3-Bn/3)*2.55];n.moveTo(0,t(0)[1]);for(let i=0;i<6;i++)n.lineTo(...t(i));n.lineTo(0,t(0)[1])})},cloud:{pts:()=>Ur(n=>{n.moveTo(0,.55),n.lineTo(1.5,.55),n.absarc(1.5,1.6,1.05,-Bn/2,Bn*.32,!1),n.absarc(1.25,3.2,.98,-Bn*.12,Bn*.62,!1),n.absarc(-.15,3.85,1.12,Bn*.1,Bn*.95,!1),n.absarc(-1.4,2.95,.95,Bn*.42,Bn*1.12,!1),n.absarc(-1.5,1.6,1.05,Bn*.68,Bn*1.5,!1),n.lineTo(0,.55)})},heart:{pts:()=>Ur(n=>{n.moveTo(0,.3),n.bezierCurveTo(.9,1.15,2.6,2.1,2.6,3.55),n.bezierCurveTo(2.6,5.35,.55,5.5,0,4.2),n.bezierCurveTo(-.55,5.5,-2.6,5.35,-2.6,3.55),n.bezierCurveTo(-2.6,2.1,-.9,1.15,0,.3)})}};function Yo(n,e){let t=n.length;return n.map((i,s)=>{let r=n[(s+t-2)%t],a=n[(s+2)%t],o=a.x-r.x,l=a.y-r.y,c=Jy(o,l)||1;return new ge(i.x+l/c*e,i.y-o/c*e)})}function um(n,e){let t=Yo(n,.13).filter(s=>s.y>1.05),i=[0];for(let s=1;s<t.length;s++)i[s]=i[s-1]+t[s].distanceTo(t[s-1]);return Array.from({length:e},(s,r)=>{let a=r/(e-1)*i.at(-1),o=i.findIndex(l=>l>=a);return t[o<0?t.length-1:o]})}var Ph={"":{color:"#ffffff"},fwood:{color:"#b0743f",rough:.6},fmint:{color:"#8fdcc0"},fpink:{color:"#ffa9bf"},fblack:{color:"#39404a",rough:.35},fcandy:{candy:!0,color:"#ffffff"},fgold:{color:"#ffc94f",rough:.24,metal:.8}},fm={cwhite:["#ffffff"],cred:["#d8434a"],cgreen:["#4f9c74"],cdots:["#ffd1dc","dots"],csky:["#5b6fd0","stars"]};function dm(n){let e=new In(1,1,40,36),t=e.attributes.position;for(let i=0;i<t.count;i++){let s=t.getX(i)+.5,r=t.getY(i)+.5,a=Math.exp(-((r-.36)**2)/.022),o=1.15*(1-.5*a)*(.86+.14*r),l=s*o;t.setXYZ(i,n*(2.95-l),-.1+r*5.6,hm(s*Bn*9)*.075*(1-.4*a)+a*.06)}if(n>0){let i=e.index.array;for(let s=0;s<i.length;s+=3)[i[s],i[s+1]]=[i[s+1],i[s]]}return e.computeVertexNormals(),e}var{sin:Yt,cos:ks,PI:jt,min:Fr,max:Rf,exp:hb,abs:ub,random:Fa}=Math,gr=(n,e,t)=>new X(n,e,t);function pm({std:n,mesh:e,sph:t,canvasTex:i,glow:s,sprite:r,calm:a}){let o=n("#2a1c1a",{roughness:.25}),l=new En({color:"#fff"}),c=n("#f58ea0",{roughness:.5}),h=(R,v,_,S,B,I,W=I,q=I)=>{let V=e(t,R,v,_,S,B);return V.scale.set(I,W,q),V},u=(R,v,_,S,B=24)=>e(new vi(new ui(R.map(I=>gr(...I))),B,v,10),_,S),f=(R,v,_,S,B)=>{let I=u(R,1,S,B,40),W=I.geometry.attributes.position,q=new ui(R.map(T=>gr(...T))),V=gr();for(let T=0;T<=40;T++){let w=T/40,N=q.getPointAt(w),A=v+(_-v)*w;for(let L=0;L<=10;L++){let P=T*11+L;V.fromBufferAttribute(W,P).sub(N).setLength(A).add(N),W.setXYZ(P,V.x,V.y,V.z)}}return I.geometry.computeVertexNormals(),h(S,B,...R.at(-1),_),I},d=(R,v,_)=>i(512,256,(S,B,I)=>{if(S.fillStyle=R,S.fillRect(0,0,B,I),S.fillStyle=v,S.strokeStyle=v,S.lineCap="round",_==="stripe")for(let W=0;W<14;W++){S.lineWidth=11,S.beginPath();let q=(W+.5)*B/14;S.moveTo(q,6),S.quadraticCurveTo(q+13,70,q-3,118+W%3*16),S.stroke()}if(_==="patch")for(let[W,q,V,T]of[[90,50,62,"#ee9a4a"],[250,74,56,"#3f3531"],[400,40,66,"#ee9a4a"],[330,130,34,"#3f3531"]])S.fillStyle=T,S.beginPath(),S.ellipse(W,q,V,V*.72,W,0,7),S.fill();for(let W=0;W<500;W++){S.strokeStyle=W%2?"rgba(255,255,255,.09)":"rgba(60,25,5,.07)",S.lineWidth=2;let q=Fa()*B,V=Fa()*I;S.beginPath(),S.moveTo(q,V),S.lineTo(q+3,V+10),S.stroke()}});function m(R,v,_,S,B,I){let W=[],q=[];for(let V of[-1,1]){let T=e(new yi(B*.85,.013,8,18,jt),o,R,V*v,_,S,!1);T.rotation.set(0,V*.35,jt),W.push(T);let w=new we;w.position.set(V*v,_,S-.02),w.rotation.y=V*.35,R.add(w),q.push(w),I&&h(n(I,{roughness:.15}),w,0,0,0,B,B*1.08,.03),h(o,w,0,0,I?.018:0,I?B*.55:B,I?B*.9:B*1.05,.028),e(t,l,w,B*.3,B*.38,.045,!1).scale.setScalar(B*.24)}return(V,T)=>{W.forEach(w=>{w.visible=V<.5}),q.forEach(w=>{w.visible=V>=.5,w.scale.y=T?.12:1})}}function x({fur:R,belly:v,kind:_,mark:S,iris:B,dog:I,ear:W}){let q=new we,V=d(R,S||R,_),T=n("#fff",{map:V,roughness:.95}),w=n(R,{roughness:.95}),N=n(v,{roughness:.95}),A=n(W||R,{roughness:.95}),L=e(new Yn(.8,.84,.11,40),n(I?"#6fa8d6":"#e9788b",{roughness:1}),q,0,.055,0);L.scale.z=.72;let P=e(new yi(.78,.085,12,48),n(I?"#8fc1e8":"#f79aa8",{roughness:1}),q,0,.12,0);P.rotation.x=jt/2,P.scale.y=.72;let F=new we;F.position.y=.13,q.add(F);let z=h(T,F,-.06,.25,-.06,.56,.33,.4);z.rotation.y=.1,h(T,F,-.36,.2,.08,.31,.27,.32);let Q=h(w,F,.3,.2,.08,.25,.23,.25);for(let[ye,j]of[[.24,.4],[.5,.36]]){let me=h(N,F,ye,.055,j,.125,.07,.1);me.rotation.y=-.3}h(N,F,-.24,.06,.37,.15,.07,.095);let te=new we;F.add(te),I?f([[-.6,.2,-.05],[-.74,.27,.08],[-.7,.36,.2]],.075,.045,w,te):f([[-.6,.12,-.08],[-.76,.09,.16],[-.55,.08,.42],[-.2,.09,.5],[.04,.09,.47]],.075,.055,w,te);let O=new we;if(F.add(O),h(w,O,0,0,0,.29,.245,.245),_==="stripe")for(let ye of[-.07,0,.07])u([[ye,.225,.1],[ye*1.1,.17,.185]],.013,n(S),O,6);let J=[];if(I){for(let ye of[-1,1]){let j=new we;j.position.set(ye*.2,.15,0),O.add(j);let me=h(A,j,ye*.07,-.12,.03,.075,.17,.11);me.rotation.z=ye*.3,J.push(j)}h(N,O,0,-.075,.2,.13,.095,.12),h(o,O,0,-.025,.315,.045,.034,.03)}else{for(let ye of[-1,1]){let j=new we;j.position.set(ye*.165,.16,-.01),j.rotation.z=-ye*.3,O.add(j);let me=e(new Pn(.105,.2,20),w,j,0,.07,0);me.scale.z=.55;let pe=e(new Pn(.062,.13,16),c,j,0,.055,.035,!1);pe.scale.z=.45,J.push(j)}for(let ye of[-1,1])h(N,O,ye*.048,-.075,.212,.062,.05,.05);e(t,c,O,0,-.03,.252,!1).scale.set(.026,.019,.017);for(let ye of[-1,1])for(let j of[-.1,.08]){let me=u([[ye*.08,-.07,.24],[ye*.22,-.06+j*.5,.25],[ye*.34,-.07+j,.2]],.0045,l,O,8);me.castShadow=!1}}let ae=m(O,I?.105:.112,I?.035:.03,.222,I?.036:.05,B),ce=e(t,c,O,0,I?-.17:-.115,I?.26:.235,!1);ce.scale.set(I?.045:.026,I?.06:.024,.02);let oe=0,Re=0,Ve=0,Ee=1,Ye=9;return{g:q,r:.75,y:.35,word:I?"\u10F0\u10D0\u10D5!":"\u10DB\u10D8\u10D0\u10E3!",tap(){return Re=1,Ve=6,Ye=0,this.word},tick(ye,j){Ve>0&&(Ve-=j)<=0&&(Re=0),oe+=(Re-oe)*Fr(1,j*(Re?6:2.2)),Ye+=j;let me=a?0:1,pe=Yt(ye*1.7)*.018*me;z.scale.y=.33+pe,Q.scale.y=.23+oe*.09+pe*.5,Q.position.y=.2+oe*.08;let ze=oe>.5?Rf(0,Yt(Fr(jt,Ye*7)))*.05*me:0;return O.position.set(.4-oe*.05,.2+oe*.36+pe*.6+ze,.3-oe*.07),O.rotation.set(.2*(1-oe),-.1+Yt(ye*.9)*.22*oe*me,-.3*(1-oe)+Yt(ye*1.3)*.1*oe*me),ae(oe,oe>.8&&Yt(ye*1.1)>.985),ce.visible=oe>.5,J.forEach((Ie,pt)=>{let Je=pt?1:-1;I?Ie.rotation.z=Je*(.05+oe*.2+Yt(ye*9)*.12*oe*me):Ie.rotation.x=-.25*(1-oe)+(Yt(ye*2.3+pt)>.97?.25:0)*me}),I?te.rotation.y=Yt(ye*13)*.32*oe*me:te.rotation.y=Yt(ye*1.8)*.05*(.4+oe)*me,(!oe||oe<.1)&&(Ee-=j)<=0&&!a?(Ee=2.6,"z"):""},z:gr(.5,.75,.4)}}function p(){let R=new we,v=new we;R.add(v);let _=n("#8a6248",{roughness:1}),S=n("#f2d6b3",{roughness:.9});h(_,v,-.06,.33,0,.43,.34,.36);let B=new Pn(.036,.19,7);B.translate(0,.08,0);let I=190,W=new hi(B,n("#5f4030",{roughness:.8}),I),q=new en,V=gr(0,1,0),T=0;W.castShadow=!0;for(let O=0;T<I&&O<900;O++){let J=1-(O+.5)/260*2;if(J<-.45)break;let ae=O*2.39996,ce=Math.sqrt(1-J*J),oe=gr(ks(ae)*ce,J,Yt(ae)*ce);oe.x>.62||(q.position.set(-.06+oe.x*.42,.33+oe.y*.33,oe.z*.35),oe.x-=.35,oe.y+=.15,q.quaternion.setFromUnitVectors(V,oe.normalize()),q.updateMatrix(),W.setMatrixAt(T++,q.matrix))}W.count=T,v.add(W);let w=new we;v.add(w),h(S,w,0,0,0,.23,.21,.22);let N=e(new Pn(.115,.24,20),S,w,0,-.03,.24);N.rotation.x=jt/2,h(o,w,0,-.03,.365,.042);for(let O of[-1,1]){h(_,w,O*.17,.16,0,.065,.07,.03);let J=h(c,w,O*.13,-.06,.17,.04,.026,.02);J.castShadow=!1}let A=m(w,.09,.045,.192,.034),L=[[.2,.2],[.2,-.16],[-.26,.2],[-.26,-.16]].map(([O,J])=>h(S,v,O,.04,J,.09,.05,.07)),P=0,F=0,z=0,Q=9,te=2;return{g:R,r:.6,y:.35,word:"\u10E4\u10E8\u10E3\u10E2!",z:gr(.4,.75,.3),tap(){return F=1,z=6,Q=0,this.word},tick(O,J){z>0&&(z-=J)<=0&&(F=0),P+=(F-P)*Fr(1,J*(F?6:2.2)),Q+=J;let ae=a?0:1;return w.position.set(.2+P*.16,.2+P*.1,.1),w.rotation.set(.35*(1-P),.75+Yt(O*1.2)*.15*P*ae,0),w.scale.setScalar(.82+.18*P),A(P,Yt(O*1.3)>.985),v.position.y=Rf(0,Yt(Fr(jt*2,Q*9)))*.16*ae,v.scale.y=1+Yt(O*1.8)*.02*ae,v.rotation.y=-.3,L.forEach((ce,oe)=>{ce.position.x=[.2,.2,-.26,-.26][oe]+Yt(O*9+oe*jt/2)*.02*P*ae}),P<.1&&(te-=J)<=0&&!a?(te=2.8,"z"):""}}}let g=()=>new vs({color:"#dff4ff",transparent:!0,opacity:.22,roughness:.04,depthWrite:!1,side:mn});function y(){let R=new we,v=.52,_=2.45,S=e(new Zn(v,40,28,0,jt*2,.6,jt-.6),g(),R,0,.5,0,!1);S.renderOrder=4;let B=e(new yi(v*Yt(.6),.024,10,40),n("#e8f8ff",{roughness:.1}),R,0,.5+v*ks(.6),0);B.rotation.x=jt/2;let I=e(new Zn(v*.96,36,20,0,jt*2,1.05,jt-1.05),new vs({color:"#58bdf0",transparent:!0,opacity:.42,roughness:.1,depthWrite:!1}),R,0,.5,0,!1);I.renderOrder=2;let W=e(new Sa(v*.96*Yt(1.05),36),new fi({color:"#9fe0ff",transparent:!0,opacity:.6,roughness:.1,depthWrite:!1}),R,0,.5+v*.96*ks(1.05),0,!1);W.rotation.x=-jt/2,W.renderOrder=3,h(n("#f0d59a",{roughness:1}),R,0,.1,0,.33,.09,.33);let q=n("#35a865",{side:mn}),V=[[-.2,-.1,.42],[-.12,-.2,.3],[.24,-.12,.34]].map(([z,Q,te])=>{let O=new we;return O.position.set(z,.12,Q),R.add(O),f([[0,0,0],[.03,te*.35,0],[-.03,te*.7,0],[.02,te,0]],.03,.01,q,O),O}),T=new we,w=n("#ff8126",{roughness:.4});R.add(T),h(w,T,0,0,0,.125,.085,.055);let N=new we;N.position.x=-.11,T.add(N);let A=e(new Pn(.08,.13,4),w,N,-.05,0,0);A.rotation.z=-jt/2,A.scale.z=.25,h(l,T,.02,0,0,.022,.083,.054);let L=e(new Pn(.045,.09,4),w,T,-.01,.09,0);L.scale.z=.3;for(let z of[-1,1])h(l,T,.075,.022,z*.04,.022),h(o,T,.082,.024,z*.055,.013);let P=9,F=Array.from({length:5},(z,Q)=>e(t,new En({color:"#fff",transparent:!0,opacity:.7}),R,.1,.2,0,!1));return{g:R,r:.6,y:.5,word:"\u10ED\u10E7\u10E3\u10DB\u10DE!",tap(){return P=0,"splash"},tick(z,Q){P+=Q;let te=a?.3:1,O=z*.8*te;if(N.rotation.y=Yt(z*9)*.5,V.forEach((J,ae)=>{J.rotation.z=Yt(z*1.3+ae)*.1}),P<1.1){let J=P/1.1;T.position.set(-.3+J*.6,.55+Yt(J*jt)*.85,.05),T.rotation.set(0,0,ks(J*jt)*1.15)}else T.position.set(ks(O)*.25,.46+Yt(z*1.1)*.07,Yt(O)*.2),T.rotation.set(0,-O-jt/2,0),Yt(O)!==9&&(T.rotation.y=Math.atan2(-ks(O)*.2,-Yt(O)*.25));return F.forEach((J,ae)=>{let ce=(z*.35+ae*.2)%1;J.position.set(.24+Yt(z*3+ae*2)*.02,.16+ce*.56,-.08),J.scale.setScalar(.014+ae%3*.006)}),""}}}function D(){let R=new we,v=new we;R.add(v),e(new Yn(.4,.47,.2,40),n("#9b5b34",{roughness:.5}),v,0,.1,0);let _=e(new yi(.405,.03,10,40),n("#ffc94f",{roughness:.25,metalness:.7}),v,0,.2,0);_.rotation.x=jt/2;let S=e(new Zn(.47,40,28),g(),v,0,.58,0,!1);S.renderOrder=4,e(new Zn(.44,30,14,0,jt*2,jt*.68,jt*.32),n("#fff",{roughness:1}),v,0,.58,0,!1);let B=e(new Yn(.37,.37,.02,30),n("#fff",{roughness:1}),v,0,.345,0,!1),I=e(new Cn(.2,.16,.16),n("#e0574f"),v,.08,.43,.04,!1),W=e(new Pn(.17,.13,4),n("#fff",{roughness:1}),v,.08,.575,.04,!1);W.rotation.y=jt/4;let q=e(new In(.06,.07),new En({color:"#ffd45e"}),v,.08,.43,.122,!1);for(let[F,z,Q]of[[-.16,0,1],[-.05,-.17,.8]])for(let te=0;te<3;te++)e(new Pn((.1-te*.023)*Q,.13*Q,12),n(te===2?"#dff3ea":"#2f8f5b"),v,F,.4+te*.075*Q,z,!1);let V=70,T=new Float32Array(V*3),w=Array.from({length:V},()=>({a:Fa()*7,r:Fa()*.33,y:Fa(),v:.3+Fa()*.7})),N=new an;N.setAttribute("position",new ei(T,3));let A=new Tr(N,new ir({map:s,color:"#fff",size:.055,transparent:!0,depthWrite:!1}));A.frustumCulled=!1,v.add(A);let L=9,P=.25;return{g:R,r:.55,y:.5,word:"",tap(){return L=0,P=1.6,""},tick(F,z){L+=z,P+=(.22-P)*Fr(1,z*.35);let Q=L<1?Yt(L*26)*(1-L):0;return v.rotation.z=Q*.22,v.position.x=Q*.05,w.forEach((te,O)=>{te.y-=z*te.v*.22*(.6+P),te.a+=z*P*2.4*(a?.3:1),te.y<0&&(te.y=1);let J=-.2+te.y*.58,ae=Math.sqrt(Rf(.01,.42*.42-J*J)),ce=Fr(te.r,ae*.95);T[O*3]=ks(te.a)*ce,T[O*3+1]=.58+J,T[O*3+2]=Yt(te.a)*ce}),N.attributes.position.needsUpdate=!0,""}}}function E(){let R=new we,v=new fi({color:"#f0504a",emissive:"#ff5a3c",emissiveIntensity:0,roughness:.4}),_=new fi({color:"#fff7e6",emissive:"#ffe2a0",emissiveIntensity:0}),S=new fi({color:"#fff1d8",emissive:"#ffc873",emissiveIntensity:0,roughness:.8});e(new es([[0,0],[.3,0],[.27,.1],[.17,.28],[.15,.46],[.2,.56],[0,.56]].map(A=>new ge(...A)),36),S,R);let B=new we;B.position.y=.5,R.add(B),e(new Zn(.5,40,20,0,jt*2,0,jt/2),v,B).scale.y=.82;let I=e(new Sa(.5,40),S,B,0,0,0,!1);I.rotation.x=jt/2;for(let[A,L,P]of[[0,.25,.1],[.9,.9,.075],[-.85,.85,.085],[.15,1.15,.065],[2.4,.8,.09],[-2.3,.9,.08],[1.8,1.2,.06],[-1.6,1.25,.06]]){let F=gr(Yt(L)*Yt(A),ks(L),Yt(L)*ks(A)),z=e(t,_,B,F.x*.495,F.y*.41,F.z*.495,!1);z.scale.set(P,P,.022),z.lookAt(F.x*2,.5+F.y*2,F.z*2)}for(let A of[-1,1])e(t,o,R,A*.06,.32,.158,!1).scale.set(.018,.024,.012);let W=e(new yi(.03,.008,6,14,jt),o,R,0,.285,.168,!1);W.rotation.z=jt;let q=r(s,"#ffb45e",2.6,R);q.position.set(0,.55,.1);let V=new zs("#ffb765",0,6,1.7);V.position.set(0,.75,.75),R.add(V);let T=null,w=0,N=9;return{g:R,r:.6,y:.45,word:"",tap(){return T=!(w>.5),N=0,""},tick(A,L,P,F=1){return N+=L,w+=((T??P?1:0)-w)*Fr(1,L*7),v.emissiveIntensity=w*.75,_.emissiveIntensity=w*1.2,S.emissiveIntensity=w*.55,q.material.opacity=w*(P?.6:.3),q.visible=w>.01,V.intensity=w*(P?5:1.6),B.scale.y=1-(N<.5?Yt(N/.5*jt)*.18:0),B.scale.x=B.scale.z=1+(N<.5?Yt(N/.5*jt)*.07:0),""}}}return{catR:()=>x({fur:"#f0a050",belly:"#fff0dc",kind:"stripe",mark:"#d0752a",iris:"#8fcf5a"}),catB:()=>x({fur:"#3d3a42",belly:"#55525c",iris:"#ffd23f"}),catM:()=>x({fur:"#fff6ea",belly:"#ffffff",kind:"patch",iris:"#63bdf0"}),dog:()=>x({fur:"#d9a066",belly:"#fff2df",ear:"#8d5a34",dog:!0}),hedge:p,aqua:y,globe:D,mush:E}}var Or=8,Ih=512,Lh=160,{sin:Vi,cos:Dh,PI:Ky}=Math;function jy(n,e){let t=(a,o,...l)=>{n.strokeStyle=a,n.lineWidth=o,n.beginPath(),n.moveTo(l[0],l[1]);for(let c=2;c<l.length;c+=2)n.lineTo(l[c],l[c+1]);n.stroke()},i=(a,o,l,c,h,u=0)=>{n.fillStyle=a,n.beginPath(),n.ellipse(o,l,c,h,u,0,7),n.fill()},s=(a,o)=>{n.fillStyle=a,n.fill(new Path2D(o))};n.lineCap=n.lineJoin="round";for(let a=0;a<9;a++){let o=58-a*6.5,l=112+Vi(a*2.3+e)*12,c=(3.6-a*.28)*(.7+.3*Vi(e+a*1.7));n.globalAlpha=1-a*.095,s("#ffe58f",`M${o} ${l-c*1.8}L${o+c*.5} ${l-c*.5}L${o+c*1.8} ${l}L${o+c*.5} ${l+c*.5}L${o} ${l+c*1.8}L${o-c*.5} ${l+c*.5}L${o-c*1.8} ${l}L${o-c*.5} ${l-c*.5}Z`)}n.globalAlpha=1,t("#7b4a2a",2.5,172,84,262,74+Vi(e)*2,348,74+Vi(e+2)*2,436,74+Vi(e+4)*2);let r=(a,o,l)=>{let c=80+Vi(o)*3,h=(u,f,d)=>{let m=Vi(o+f)*.75,x=u+Vi(m)*17,p=c+10+Dh(m)*17,g=m-.5-.5*Dh(o+f);t(d,6,u,c+8,x,p,x+Vi(g)*17,p+Dh(g)*17),i("#3b2417",x+Vi(g)*18,p+Dh(g)*18,3.6,3)};h(a-19,.5,"#7f4e2b"),h(a+17,3.4,"#7f4e2b"),t("#5a3a22",3.2,a+38,c-40,a+32,c-56,a+36,c-68),t("#5a3a22",3.2,a+33,c-54,a+24,c-62),t("#5a3a22",3.2,a+42,c-40,a+45,c-55,a+53,c-65),t("#5a3a22",3.2,a+45,c-54,a+41,c-66),t("#a4683a",16,a+18,c-4,a+36,c-26),i("#a4683a",a,c,31,15.5,-.08),i("#e9cfae",a-30,c-7,6.5,5,-.5),i("#c98d5a",a-2,c+8,20,6),i("#7f4e2b",a+31,c-38,7.5,3.8,-.5),i("#a4683a",a+43,c-31,14.5,9.5,.28),i("#23180f",a+43,c-34,2.2,2.6),l&&(n.globalAlpha=.35,i("#ff5a4d",a+57,c-27,10,10),n.globalAlpha=1),i(l?"#ff3b30":"#3b2417",a+57,c-27,l?5.5:3.6,l?5.5:3.6),t("#d6382f",6,a+22,c-16,a+34,c-7),i("#ffd45e",a+31,c-5,3.4,3.4),t("#d6382f",5,a-4,c-15,a-3,c+14),h(a-13,0,"#a4683a"),h(a+22,2.9,"#a4683a")};r(258,e),r(344,e+2),r(430,e+4,!0),i("#8a5a34",88,62,25,27,-.2),i("#a87243",84,58,17,20,-.2),t("#ffd45e",4,76,38,94,36),s("#d6382f","M112 86C108 52 118 40 132 40C148 40 156 58 154 88Z"),t("#fff",6,131,58,133,86),t("#d6382f",12,140,62,158,74,170,76),i("#2c3a2f",173,80,6.5,6),i("#ffd9bd",135,34,14,14),s("#fff","M121 36C120 58 140 62 149 48C152 42 149 38 146 38C140 42 130 42 124 32Z"),i("#f2a184",149,35,4,3.5),i("#23180f",142,30,1.9,2.4),s("#d6382f","M120 27C120 10 132 4 141 10C147 14 149 20 149 26Z"),t("#d6382f",8,128,12,112,16+Vi(e)*2),i("#fff",107,18+Vi(e)*3,6,6),t("#fff",7.5,121,28,149,26),s("#b3261e","M52 52C60 50 64 58 67 68C72 78 84 78 100 78L166 78C176 78 178 64 188 62C196 61 198 72 190 74C186 92 176 110 156 112L84 112C62 112 54 84 52 52Z"),t("#ffd45e",4.5,53,53,62,60,68,74,84,80,164,80,174,74,184,65),s("#ffd45e","M120 88l3 6 6.500.8-4.800 4.500 1.200 6.500-5.900-3.200-5.900 3.200 1.200-6.500-4.800-4.500 6.500-.8Z"),t("#8a5a1c",4,86,112,82,126),t("#8a5a1c",4,152,112,156,126),n.strokeStyle="#e0a52f",n.lineWidth=5,n.stroke(new Path2D("M60 122C64 128 72 127 80 127L180 127C196 127 202 114 194 106"))}function mm(){let n=document.createElement("canvas");n.width=Ih*2,n.height=Lh*Or/2;let e=n.getContext("2d");for(let i=0;i<Or;i++)e.save(),e.beginPath(),e.rect(i%2*Ih,(i>>1)*Lh,Ih,Lh),e.clip(),e.translate(i%2*Ih,(i>>1)*Lh),jy(e,i/Or*Ky*2),e.restore();let t=new wr(n);return t.colorSpace=Xn,t.repeat.set(.5,2/Or),t.anisotropy=4,t}var Nh=class extends tr{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new Cn;e.deleteAttribute("uv");let t=new fi({side:Jn}),i=new fi,s=new zs(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new pn(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new hi(e,i,6),o=new en;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new pn(e,Oa(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new pn(e,Oa(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new pn(e,Oa(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new pn(e,Oa(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let f=new pn(e,Oa(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let d=new pn(e,Oa(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Oa(n){return new wo({color:0,emissive:16777215,emissiveIntensity:n})}var gm=Object.fromEntries(Object.entries({leafy:["\u10E4\u10DD\u10D7\u10DA\u10DD\u10D5\u10D0\u10DC\u10D8",0,30,"#c4704c"],monstera:["\u10DB\u10DD\u10DC\u10E1\u10E2\u10D4\u10E0\u10D0",0,30,"#ece4d6"],ficus:["\u10E4\u10D8\u10D9\u10E3\u10E1\u10D8",0,30,"#b9654f"],benjamin:["\u10E4\u10D8\u10D9\u10E3\u10E1\u10D8 \u10D1\u10D4\u10DC\u10EF\u10D0\u10DB\u10D8\u10DC\u10D0",0,30,"#5f7f9e"],dracaena:["\u10D3\u10E0\u10D0\u10EA\u10D4\u10DC\u10D0",0,25,"#d0a049"],yucca:["\u10D8\u10E3\u10D9\u10D0",0,15,"#9a90b5"],palm:["\u10DE\u10D0\u10DA\u10DB\u10D0",0,35,"#c79a68"],zamio:["\u10D6\u10D0\u10DB\u10D8\u10DD\u10D9\u10E3\u10DA\u10D9\u10D0\u10E1\u10D8",0,15,"#ece4d6"],pothos:["\u10E1\u10EA\u10D8\u10DC\u10D3\u10D0\u10DE\u10E1\u10E3\u10E1\u10D8",0,25,"#c48d90"],ivy:["\u10E1\u10E3\u10E0\u10DD",0,30,"#c4704c"],philo:["\u10E4\u10D8\u10DA\u10DD\u10D3\u10D4\u10DC\u10D3\u10E0\u10DD\u10DC\u10D8",0,30,"#5f7f9e"],dieff:["\u10D3\u10D8\u10E4\u10D4\u10DC\u10D1\u10D0\u10EE\u10D8\u10D0",0,30,"#7d9d82"],cala:["\u10D9\u10D0\u10DA\u10D0\u10D7\u10D4\u10D0",0,38,"#a4473d"],aglao:["\u10D0\u10D2\u10DA\u10D0\u10DD\u10DC\u10D4\u10DB\u10D0",0,30,"#ece4d6"],alocasia:["\u10D0\u10DA\u10DD\u10D9\u10D0\u10D6\u10D8\u10D0",0,35,"#d0a049"],aspi:["\u10D0\u10E1\u10DE\u10D8\u10D3\u10D8\u10E1\u10E2\u10E0\u10D0",0,20,"#9a90b5"],chloro:["\u10E5\u10DA\u10DD\u10E0\u10DD\u10E4\u10D8\u10E2\u10E3\u10DB\u10D8",0,30,"#c4704c"],fern:["\u10D2\u10D5\u10D8\u10DB\u10E0\u10D0",0,38,"#c79a68"],trades:["\u10E2\u10E0\u10D0\u10D3\u10D4\u10E1\u10D9\u10D0\u10DC\u10EA\u10D8\u10D0",0,30,"#ece4d6"],croton:["\u10D9\u10E0\u10DD\u10E2\u10DD\u10DC\u10D8",0,35,"#5f7f9e"],coleus:["\u10D9\u10DD\u10DA\u10D4\u10E3\u10E1\u10D8",0,35,"#d0a049"],pepe:["\u10DE\u10D4\u10DE\u10D4\u10E0\u10DD\u10DB\u10D8\u10D0",0,25,"#c48d90"],scheff:["\u10E8\u10D4\u10E4\u10DA\u10D4\u10E0\u10D0",0,30,"#b9654f"],pachira:["\u10DE\u10D0\u10EE\u10D8\u10E0\u10D0",0,20,"#7d9d82"],cyperus:["\u10EA\u10D8\u10DE\u10D4\u10E0\u10E3\u10E1\u10D8",0,39,"#5f7f9e"],bamboo:["\u10D1\u10D0\u10DB\u10D1\u10E3\u10D9\u10D8",0,39,"#a4473d"],bonsai:["\u10D1\u10DD\u10DC\u10E1\u10D0\u10D8",0,35,"#4a6fb5"],arauc:["\u10D0\u10E0\u10D0\u10E3\u10D9\u10D0\u10E0\u10D8\u10D0",0,35,"#a4473d"],flower:["\u10D2\u10D5\u10D8\u10E0\u10D8\u10DA\u10D0",1,30,"#5f7f9e"],orchid:["\u10DD\u10E0\u10E5\u10D8\u10D3\u10D4\u10D0",1,25,"#9a90b5"],rose:["\u10D5\u10D0\u10E0\u10D3\u10D8",1,35,"#ece4d6"],tulip:["\u10E2\u10D8\u10E2\u10D0",1,35,"#7d9d82"],spath:["\u10E1\u10DE\u10D0\u10D7\u10D8\u10E4\u10D8\u10DA\u10E3\u10DB\u10D8",1,38,"#9a90b5"],anth:["\u10D0\u10DC\u10D7\u10E3\u10E0\u10D8\u10E3\u10DB\u10D8",1,35,"#ece4d6"],viol:["\u10E1\u10D4\u10DC\u10DE\u10DD\u10DA\u10D8\u10D0",1,30,"#d0a049"],geran:["\u10D2\u10D4\u10E0\u10D0\u10DC\u10D8",1,25,"#c4704c"],hibis:["\u10F0\u10D8\u10D1\u10D8\u10E1\u10D9\u10E3\u10E1\u10D8",1,35,"#7d9d82"],cyc:["\u10EA\u10D8\u10D9\u10DA\u10D0\u10DB\u10D4\u10DC\u10D8",1,35,"#ece4d6"],hydra:["\u10F0\u10DD\u10E0\u10E2\u10D4\u10DC\u10D6\u10D8\u10D0",1,39,"#c48d90"],azal:["\u10D0\u10D6\u10D0\u10DA\u10D8\u10D0",1,39,"#5f7f9e"],lily:["\u10E8\u10E0\u10DD\u10E8\u10D0\u10DC\u10D8",1,35,"#7d9d82"],amar:["\u10D0\u10DB\u10D0\u10E0\u10D8\u10DA\u10D8\u10E1\u10D8",1,25,"#ece4d6"],hya:["\u10F0\u10D8\u10D0\u10EA\u10D8\u10DC\u10E2\u10D8",1,30,"#d0a049"],narc:["\u10DC\u10D0\u10E0\u10EA\u10D8\u10E1\u10D8",1,30,"#5f7f9e"],chrys:["\u10E5\u10E0\u10D8\u10D6\u10D0\u10DC\u10D7\u10D4\u10DB\u10D0",1,35,"#9a90b5"],gerb:["\u10D2\u10D4\u10E0\u10D1\u10D4\u10E0\u10D0",1,35,"#7d9d82"],lav:["\u10DA\u10D0\u10D5\u10D0\u10DC\u10D3\u10D0",1,20,"#ece4d6"],jas:["\u10DF\u10D0\u10E1\u10DB\u10D8\u10DC\u10D8",1,35,"#5f7f9e"],gard:["\u10D2\u10D0\u10E0\u10D3\u10D4\u10DC\u10D8\u10D0",1,38,"#b9654f"],fuch:["\u10E4\u10E3\u10E5\u10E1\u10D8\u10D0",1,35,"#ece4d6"],petu:["\u10DE\u10D4\u10E2\u10E3\u10DC\u10D8\u10D0",1,35,"#d0a049"],prim:["\u10E4\u10E3\u10E0\u10D8\u10E1\u10E3\u10DA\u10D0",1,35,"#5f7f9e"],carn:["\u10DB\u10D8\u10EE\u10D0\u10D9\u10D8",1,30,"#7d9d82"],calla:["\u10D9\u10D0\u10DA\u10D0",1,38,"#a4473d"],kalan:["\u10D9\u10D0\u10DA\u10D0\u10DC\u10E5\u10DD\u10D4",1,15,"#5f7f9e"],schl:["\u10D3\u10D4\u10D9\u10D4\u10DB\u10D1\u10E0\u10D8\u10E1\u10E2\u10D8",1,25,"#ece4d6"],poin:["\u10DE\u10E3\u10D0\u10DC\u10E1\u10D4\u10E2\u10D8\u10D0",1,30,"#d0a049"],guzm:["\u10D2\u10E3\u10D6\u10DB\u10D0\u10DC\u10D8\u10D0",1,30,"#9a90b5"],begon:["\u10D1\u10D4\u10D2\u10DD\u10DC\u10D8\u10D0",1,30,"#c79a68"],clivia:["\u10D9\u10DA\u10D8\u10D5\u10D8\u10D0",1,25,"#5f7f9e"],strel:["\u10E1\u10E2\u10E0\u10D4\u10DA\u10D8\u10EA\u10D8\u10D0",1,30,"#ece4d6"],hoya:["\u10F0\u10DD\u10D8\u10D0",1,20,"#7d9d82"],cactus:["\u10D9\u10D0\u10E5\u10E2\u10E3\u10E1\u10D8",2,12,"#d0a049"],snake:["\u10E1\u10D0\u10DC\u10E1\u10D4\u10D5\u10D8\u10D4\u10E0\u10D8\u10D0",2,15,"#ece4d6"],aloe:["\u10D0\u10DA\u10DD\u10D4",2,15,"#b9654f"],jade:["\u10D9\u10E0\u10D0\u10E1\u10E3\u10DA\u10D0 (\u10E4\u10E3\u10DA\u10D8\u10E1 \u10EE\u10D4)",2,15,"#5f7f9e"],eche:["\u10D4\u10E9\u10D4\u10D5\u10D4\u10E0\u10D8\u10D0",2,12,"#9a90b5"],hawo:["\u10F0\u10D0\u10D5\u10DD\u10E0\u10E2\u10D8\u10D0",2,15,"#c48d90"],opun:["\u10DD\u10DE\u10E3\u10DC\u10EA\u10D8\u10D0",2,12,"#b9654f"],agave:["\u10D0\u10D2\u10D0\u10D5\u10D0",2,12,"#d0a049"],sene:["\u10E1\u10D4\u10DC\u10D4\u10EA\u10D8\u10DD",2,15,"#ece4d6"],litho:["\u10DA\u10D8\u10D7\u10DD\u10DE\u10E1\u10D8",2,10,"#c79a68"],sedum:["\u10E1\u10D4\u10D3\u10E3\u10DB\u10D8",2,15,"#5f7f9e"],euph:["\u10D4\u10E3\u10E4\u10DD\u10E0\u10D1\u10D8\u10D0",2,12,"#7d9d82"],basil:["\u10E0\u10D4\u10F0\u10D0\u10DC\u10D8",3,39,"#c4704c"],mint:["\u10DE\u10D8\u10E2\u10DC\u10D0",3,39,"#ece4d6"],rosem:["\u10E0\u10DD\u10D6\u10DB\u10D0\u10E0\u10D8\u10DC\u10D8",3,20,"#b9654f"],pars:["\u10DD\u10EE\u10E0\u10D0\u10EE\u10E3\u10E8\u10D8",3,38,"#d0a049"],lemon:["\u10DA\u10D8\u10DB\u10DD\u10DC\u10D8",3,30,"#5f7f9e"],mandar:["\u10DB\u10D0\u10DC\u10D3\u10D0\u10E0\u10D8\u10DC\u10D8",3,30,"#7d9d82"],pomeg:["\u10D1\u10E0\u10DD\u10EC\u10D4\u10E3\u10DA\u10D8",3,25,"#ece4d6"],olive:["\u10D6\u10D4\u10D7\u10D8\u10E1\u10EE\u10D8\u10DA\u10D8",3,20,"#c79a68"],laurel:["\u10D3\u10D0\u10E4\u10DC\u10D0",3,25,"#9a90b5"],coffee:["\u10E7\u10D0\u10D5\u10D8\u10E1 \u10EE\u10D4",3,35,"#c48d90"],avoc:["\u10D0\u10D5\u10DD\u10D9\u10D0\u10D3\u10DD",3,35,"#d0a049"],chili:["\u10EC\u10D8\u10EC\u10D0\u10D9\u10D0",3,35,"#ece4d6"],tomato:["\u10DE\u10DD\u10DB\u10D8\u10D3\u10DD\u10E0\u10D8",3,38,"#5f7f9e"],straw:["\u10DB\u10D0\u10E0\u10EC\u10E7\u10D5\u10D8",3,38,"#ece4d6"],other:["\u10E1\u10EE\u10D5\u10D0 \u10DB\u10EA\u10D4\u10DC\u10D0\u10E0\u10D4",4,30,"#8f83aa"]}).map(([n,[e,t,i,s]])=>[n,{type:e,cat:t,dry:i,pot:s}]));var{sin:$n,cos:Un,PI:on,random:Qy,max:Zo,min:_m}=Math,ln=2.39996,Nn=on*2,zr=(n,e)=>n+Qy()*(e-n),ni=(n,e,t)=>n+(e-n)*t,ym=({canvasTex:n,leafTex:e,dot:t})=>{let i=(o,l,c,h,u=6,f=6)=>{o.strokeStyle=h,o.lineCap="round",o.lineWidth=u,o.beginPath(),o.moveTo(l/2,c),o.lineTo(l/2,10),o.stroke(),o.lineWidth=u*.5;for(let d=0;d<f;d++)for(let m of[-1,1]){let x=c*(.92-d*.82/f);o.beginPath(),o.moveTo(l/2,x),o.quadraticCurveTo(l/2+m*50,x-16,l/2+m*118,x-58),o.stroke()}},s=o=>n(256,256,(l,c,h)=>o(l,c,h)),r=(o,l,c,h,u)=>{let f=o.createLinearGradient(0,c,0,0);f.addColorStop(0,h),f.addColorStop(1,u),o.fillStyle=f,o.fillRect(0,0,l,c)},a=(o,l,c,h)=>{o.beginPath(),o.moveTo(l/2,c),o.bezierCurveTo(l*(.5-h),c*.75,l*(.5-h*.8),c*.3,l/2,c*.06),o.bezierCurveTo(l*(.5+h*.8),c*.3,l*(.5+h),c*.75,l/2,c),o.fill()};return{leaf:e,flat:(o,l=o)=>n(64,64,(c,h,u)=>r(c,h,u,o,l)),three:(o,l,c)=>n(64,64,(h,u,f)=>{let d=h.createLinearGradient(0,f,0,0);d.addColorStop(0,o),d.addColorStop(.45,l),d.addColorStop(1,c),h.fillStyle=d,h.fillRect(0,0,u,f)}),heart:(o,l,c,h=.34)=>s((u,f,d)=>{r(u,f,d,o,o),u.fillStyle=l,u.filter="blur(5px)",a(u,f,d,h),u.filter="none",i(u,f,d,c)}),spot:(o,l,c,h,u=46)=>s((f,d,m)=>{r(f,d,m,o,l),f.fillStyle=c;for(let x=0;x<u;x++)f.beginPath(),f.ellipse(zr(0,d),zr(0,m),zr(4,15),zr(3,9),zr(0,3),0,7),f.fill();i(f,d,m,h,5)}),brush:(o,l,c,h)=>s((u,f,d)=>{r(u,f,d,o,l),u.fillStyle=c;for(let m=0;m<6;m++)for(let x of[-1,1]){let p=d*(.86-m*.135);u.save(),u.translate(f/2+x*46,p-18),u.rotate(x*-.5),u.beginPath(),u.ellipse(0,0,38,m%2?8:13,0,0,7),u.fill(),u.restore()}i(u,f,d,h,5)}),bands:(o,l=1)=>n(128,128,(c,h,u)=>{let f=0,d=o.reduce((m,x)=>m+x[1],0);for(let[m,x]of o)c.fillStyle=m,c.fillRect(f,0,h*x/d+1,u),f+=h*x/d}),rungs:(o,l,c=12,h=.4)=>n(64,256,(u,f,d)=>{u.fillStyle=o,u.fillRect(0,0,f,d),u.fillStyle=l;for(let m=0;m<c;m++)u.fillRect(0,(m+.3)*d/c,f,d/c*h)}),veined:(o,l,c,h=13)=>s((u,f,d)=>{r(u,f,d,o,l),i(u,f,d,c,h)})}},zn=n=>n.leaf("#1f7f48","#3fb767","#8fdc95"),Hn=n=>n.leaf("#2f9a55","#6fd07a","#c4f2b4"),_r=n=>n.leaf("#145436","#23764a","#5fae7c"),Ws=n=>n.leaf("#1b6540","#2f8b57","#7cc592"),ev=n=>n.leaf("#4d9e3c","#86cf5a","#cdf0a0"),xm=n=>n.leaf("#66b548","#a5df74","#e2f7bd"),Br=(n,e)=>[zn(n),Hn(n),e||Hn(n)],Ba=(n,e)=>[_r(n),Ws(n),e||Ws(n)],Uh=(n,e)=>[ev(n),xm(n),e||xm(n)],Jo={monstera:[Ba,(n,e)=>e.stalks(n,{geo:e.monstera(1.25),n:8,len:[1.75,.6],tilt:[.04,.62],size:[1,.7]})],ficus:[n=>[n.leaf("#123f2c","#1f6a43","#a5c98a"),n.leaf("#1b5638","#2f8653","#c0dc9c"),n.flat("#c0392b")],(n,e)=>e.bush(n,{n:3,len:[2.3,1.5],tilt:[.04,.24],r:.055,wood:1,joints:7,per:1,geo:e.leaf(.98,.56,.45,.1,.85),lt:.95,s:[1,.7],from:1})],benjamin:[Br,(n,e)=>e.tree(n,{h:.95,r:.085,crown:t=>e.bush(t,{n:9,len:[1.15,.75],tilt:[.1,1.15],r:.025,wood:1,joints:6,per:5,geo:e.leaf(.34,.17,.5,.08,.75),lt:1.15,s:[1,.8]})})],dracaena:[n=>[n.bands([["#7c2f45",1],["#2f8a4f",3],["#c9e27e",1.2],["#2f8a4f",3],["#7c2f45",1]]),n.bands([["#8c3a50",1],["#46a563",3],["#dcef9a",1.2],["#46a563",3],["#8c3a50",1]]),n.flat("#fff")],(n,e)=>{for(let[t,i,s,r]of[[0,0,1.05,1],[.38,.12,.55,.8],[-.36,.1,.25,.7]])e.tree(n,{x:t,z:i,h:s,r:.07,crown:a=>e.rosette(a,e.leaf(1.15,.16,.9,.3,.4),[[7,1,.03,r],[6,.62,.02,r],[4,.2,0,r*.9]])})}],yucca:[n=>[n.leaf("#2b7a4e","#4fa86a","#6fbf85"),n.leaf("#3a8f5b","#6cc080","#8fd59c"),n.flat("#fff")],(n,e)=>{for(let[t,i,s,r]of[[-.2,0,1.2,.95],[.32,.1,.6,.8]])e.tree(n,{x:t,z:i,h:s,r:.13,crown:a=>e.rosette(a,e.leaf(1,.15,.12,.5,.35),[[8,1.25,.05,r,.3],[8,.8,.05,r,.3],[6,.35,.03,r,.3]])})}],palm:[Br,(n,e)=>e.fronds(n,{n:9,len:[2.3,1.5],tilt:[.08,.5],bend:.13,geo:e.leaf(.68,.12,.5,.2,.5),per:2,open:.95,s:[1,.55],from:2,joints:9})],zamio:[n=>[n.leaf("#0f4a30","#1f7a4b","#3f9a66"),n.leaf("#185c3b","#319a5f","#5bb981"),n.flat("#fff")],(n,e)=>e.fronds(n,{n:8,len:[1.95,1.2],tilt:[.05,.5],bend:.045,r:.06,geo:e.leaf(.46,.25,.3,.1,.75),per:2,open:.95,s:[1,.8],from:1,joints:8})],pothos:[n=>[n.spot("#2c9150","#58bd68","#e9ee9c","#bfe39a",30),n.spot("#3aa35c","#74cf7a","#f3f5b8","#d5efb0",24),n.flat("#fff")],(n,e)=>{e.stalks(n,{geo:e.leaf(.72,.66,.5,.12,.5),n:9,len:[.95,.4],tilt:[.05,.7],size:[1,.8]}),e.vines(n,{n:7,len:[1.75,1],geo:e.leaf(.42,.38,.4,.1,.5),per:1,s:[1,.7]})}],ivy:[n=>[n.veined("#1d6a42","#2f8a55","#d8efc8",9),n.veined("#2a7f4e","#48a869","#eaf7dc",9),n.flat("#fff")],(n,e)=>{e.bush(n,{n:7,len:[.8,.5],tilt:[.1,.8],r:.025,joints:4,per:2,geo:e.ivy(.42),lt:1,s:[1,.9]}),e.vines(n,{n:8,len:[1.8,1.1],geo:e.ivy(.36),per:2,s:[1,.65]})}],philo:[n=>[n.leaf("#1f7a45","#37a25c","#a9e0a5"),n.leaf("#c8a24a","#e6d06a","#f6eeb0"),n.flat("#fff")],(n,e)=>{e.stalks(n,{geo:e.leaf(1.05,.92,.5,.14,.48),n:9,len:[1.45,.45],tilt:[.04,.7],size:[1,.7]})}],dieff:[n=>[n.heart("#23774a","#f2f3c0","#fbfbe0",.3),n.heart("#2f8c57","#f8f7d2","#ffffff",.34),n.flat("#fff")],(n,e)=>e.stalks(n,{geo:e.leaf(1.25,.72,.75,.14,.7),n:9,len:[1.35,.4],tilt:[.03,.6],size:[1,.75],r:.055})],cala:[n=>[n.brush("#9fd98a","#c5eba6","#1d5a3a","#e8f7d0"),n.brush("#8bcf84","#b5e49c","#174f34","#e0f4c8"),n.flat("#8a2f5a")],(n,e)=>e.stalks(n,{geo:e.leaf(1.12,.76,.5,.14,.72),n:10,len:[1.35,.4],tilt:[.04,.66],size:[1,.75]})],aglao:[n=>[n.heart("#2a7c4e","#e8627f","#f8c3cc",.36),n.spot("#d95877","#f08aa0","#2f8a55","#ffd9de",26),n.flat("#fff")],(n,e)=>e.stalks(n,{geo:e.leaf(1.05,.5,.6,.14,.72),n:12,len:[1,.3],tilt:[.03,.75],size:[1,.75]})],alocasia:[n=>[n.veined("#0f3f2c","#1c5a3c","#e9f7e0",14),n.veined("#144a34","#236a48","#e9f7e0",14),n.flat("#fff")],(n,e)=>e.stalks(n,{geo:e.leaf(1.45,.85,.35,.12,.5),n:6,len:[1.7,.7],tilt:[.04,.5],size:[1,.75]})],aspi:[Ba,(n,e)=>e.rosette(n,e.leaf(1.95,.46,.45,.2,.62),[[5,.1,.12,1],[6,.34,.22,.92],[5,.6,.28,.72]])],chloro:[n=>[n.bands([["#3f9c4c",2],["#f6f7d8",1.7],["#3f9c4c",2]]),n.bands([["#5cb55e",2],["#fdfdea",1.7],["#5cb55e",2]]),n.flat("#fff")],(n,e)=>{e.rosette(n,e.leaf(1.65,.19,1.75,.3,.4),[[9,.75,.12,1],[8,.4,.08,1],[6,.12,.04,.9]]),e.vines(n,{n:2,yaws:[1.15,-1.25],len:[1.3,1.1],geo:e.leaf(.34,.09,.9,.2,.4),per:0,s:[1,1],end:t=>e.fan(t,e.leaf(.42,.1,.9,.2,.4),7,1.1)})}],fern:[Uh,(n,e)=>e.fronds(n,{n:16,len:[2,1.1],tilt:[.03,.7],bend:.15,r:.02,geo:e.leaf(.3,.11,.3,.05,.6),per:4,open:1.25,s:[1.15,.35],from:1,joints:9})],trades:[n=>[n.bands([["#6d2f8a",2],["#cfe3d4",1.4],["#7d3a9c",1.2],["#cfe3d4",1.4],["#6d2f8a",2]]),n.bands([["#8a46ad",2],["#e2f0e2",1.2],["#5b2a78",1.4],["#e2f0e2",1.2],["#8a46ad",2]]),n.flat("#e88fd0")],(n,e)=>{e.bush(n,{n:8,len:[.85,.5],tilt:[.1,.9],r:.035,joints:4,per:2,geo:e.leaf(.52,.22,.6,.22,.6),lt:1,s:[1,.8]}),e.vines(n,{n:7,len:[1.6,1],geo:e.leaf(.42,.19,.5,.2,.6),per:2,s:[1,.75]})}],croton:[n=>[n.veined("#2c7a3f","#e2492f","#ffd24a",20),n.veined("#e8a51f","#3b9048","#ffe88a",20),n.flat("#fff")],(n,e)=>e.bush(n,{n:7,len:[1.6,.8],tilt:[.04,.55],r:.045,wood:1,joints:6,per:3,geo:e.leaf(.82,.32,.5,.12,.75),lt:.9,s:[1,.75],from:1})],coleus:[n=>[n.heart("#7fc23c","#b01e4f","#ff7a9a",.42),n.heart("#a6d858","#8a1a5e","#ff94b8",.4),n.flat("#a78be8")],(n,e)=>e.bush(n,{n:9,len:[1.45,.7],tilt:[.04,.65],r:.035,joints:6,per:4,geo:e.leaf(.56,.42,.45,.1,.6),lt:1.05,s:[1.1,.8],from:1})],pepe:[n=>[n.bands([["#2f7a4c",1],["#d6e6d2",1],["#2f7a4c",1],["#d6e6d2",1],["#2f7a4c",1],["#d6e6d2",1],["#2f7a4c",1]]),n.bands([["#3d8f5b",1],["#e4f0de",1],["#3d8f5b",1],["#e4f0de",1],["#3d8f5b",1],["#e4f0de",1],["#3d8f5b",1]]),n.flat("#fff")],(n,e)=>e.stalks(n,{geo:e.leaf(.72,.68,.35,.16,.55),n:15,len:[.95,.3],tilt:[.03,.85],size:[1,.8],r:.03})],scheff:[Br,(n,e)=>e.stalks(n,{n:11,len:[2,.7],tilt:[.04,.62],size:[1,.75],head:t=>e.fan(t,e.leaf(.68,.25,.3,.08,.85),8,1.35)})],pachira:[Br,(n,e)=>{e.braid(n,1.1),e.stalks(n,{y:1.05,n:9,len:[.8,.45],tilt:[.08,1.05],size:[1,.85],head:t=>e.fan(t,e.leaf(.74,.27,.35,.08,.85),6,1.35)})}],cyperus:[Br,(n,e)=>e.stalks(n,{n:12,len:[2.1,.9],tilt:[.03,.42],size:[1,.75],r:.028,head:t=>e.fan(t,e.leaf(.78,.085,.75,.1,.45),15,1.3)})],bamboo:[Uh,(n,e)=>{for(let[t,i,s]of[[-.3,.05,1.75],[0,-.1,2.15],[.3,.08,1.45],[.1,.3,1.05]])e.cane(n,t,i,s)}],bonsai:[Ba,(n,e)=>e.bonsai(n)],arauc:[n=>[n.leaf("#1c6b45","#3a9a63","#4fae76"),n.leaf("#2a8155","#55b57b","#74cb93"),n.flat("#fff")],(n,e)=>e.conifer(n)],other:[Br,(n,e)=>e.bush(n,{n:11,len:[1.5,.6],tilt:[.03,.75],r:.035,joints:5,per:3,geo:e.leaf(.5,.32,.45,.1,.75),lt:1,s:[1,.85],from:1})],spath:[n=>[_r(n),Ws(n),n.three("#dfeccb","#ffffff","#ffffff")],(n,e)=>{e.stalks(n,{geo:e.leaf(1.2,.46,.7,.12,.72),n:11,len:[.95,.3],tilt:[.1,.75],size:[1,.8]}),e.blooms(n,[[.25,2,.05,1.1],[2.2,1.7,.2,.95],[-1.9,1.55,.22,.9]],t=>e.spathe(t,.78,.52,"#f3e7a0",.45))}],anth:[n=>[_r(n),Ws(n),n.three("#c4142c","#e8273c","#ff5a62")],(n,e)=>{e.stalks(n,{geo:e.leaf(1.05,.74,.55,.12,.5),n:10,len:[.95,.3],tilt:[.12,.75],size:[1,.8]}),e.blooms(n,[[.2,1.85,.05,1.05],[1.7,1.55,.22,.95],[-1.6,1.6,.2,.95],[3,1.75,.14,.9]],t=>e.spathe(t,.66,.72,"#ffd75e",.95))}],viol:[n=>[n.leaf("#2a7a4c","#4aa267","#8fd09a"),n.leaf("#3a8d5a","#62b97b","#a9dfb0"),n.three("#4b2fb0","#7a55e0","#a78bf5")],(n,e)=>{e.stalks(n,{geo:e.leaf(.68,.62,.35,.14,.6),n:12,len:[.5,.22],tilt:[.7,1.15],size:[1,.8],r:.035}),e.blooms(n,e.spread(9,.85,.55,.55),t=>e.open(t,{geo:e.leaf(.26,.25,.3,.1,.9),n:5,eye:"#ffd23f",er:.06}))}],geran:[n=>[n.heart("#3f9a4e","#6cc465","#cdeeb0",.3),n.heart("#4fab59","#86d277","#def5c4",.3),n.three("#c8203c","#f0364f","#ff6d7c")],(n,e)=>{e.stalks(n,{geo:e.round(.46),n:15,len:[1.1,.35],tilt:[.05,.85],size:[1,.8],r:.035}),e.blooms(n,[[.2,1.8,.05,1],[1.9,1.5,.26,.9],[-1.8,1.45,.28,.9],[3.1,1.65,.16,.85],[.9,1.15,.45,.75]],t=>e.ball(t,.3,26,.2))}],hibis:[n=>[_r(n),Ws(n),n.three("#8e1230","#ee3357","#ff7a8f")],(n,e)=>{e.bush(n,{n:9,len:[1.6,.8],tilt:[.05,.6],r:.04,wood:1,joints:6,per:3,geo:e.leaf(.52,.38,.4,.1,.65),lt:1,s:[1,.85],from:1}),e.blooms(n,[[.1,1.75,.06,1],[1.5,1.4,.36,.85],[-1.3,1.25,.38,.9],[2.9,1.6,.2,.8]],t=>{e.open(t,{geo:e.leaf(.52,.52,.55,.12,1.1),n:5,tilt:.4}),e.pistil(t,.5,"#ffd34d")})}],cyc:[n=>[n.heart("#2f7d4d","#b9d9b8","#e4f3dd",.3),n.heart("#3c8f5a","#c9e4c4","#eef8e6",.3),n.three("#b3185e","#f0609c","#ffb0cd")],(n,e)=>{e.stalks(n,{geo:e.leaf(.66,.68,.35,.12,.5),n:13,len:[.6,.25],tilt:[.35,1],size:[1,.8],r:.03}),e.blooms(n,e.spread(8,1.5,1.05,.45),t=>e.up(t,e.leaf(.52,.27,-.3,.1,.8),[[5,.28,.05,1]],"#8e1250"))}],hydra:[n=>[zn(n),Hn(n),n.three("#7f9bf5","#a9bcff","#e0e6ff")],(n,e)=>{e.stalks(n,{geo:e.leaf(.82,.56,.4,.1,.75),n:13,len:[.95,.3],tilt:[.15,.9],size:[1,.85]}),e.blooms(n,[[.1,1.35,.05,1.15],[1.6,1.1,.42,1],[-1.6,1.1,.42,1],[3.1,1.3,.3,.95]],t=>e.ball(t,.44,54,.19,4))}],azal:[n=>[_r(n),Ws(n),n.three("#d3246f","#ff6aa6","#ffc0d8")],(n,e)=>{e.bush(n,{n:11,len:[1.15,.6],tilt:[.05,.95],r:.035,wood:1,joints:5,per:4,geo:e.leaf(.32,.17,.35,.1,.75),lt:1,s:[1,.9]}),e.blooms(n,e.spread(13,1.25,.75,.85),t=>e.open(t,{geo:e.leaf(.3,.25,.4,.1,.85),n:6,tilt:.35,twice:1}),.9)}],lily:[n=>[zn(n),Hn(n),n.three("#ff9fc2","#ffe3ee","#ffffff")],(n,e)=>{e.blooms(n,[[.15,2.1,.04,1.1],[1.9,1.7,.24,1],[-1.8,1.75,.22,1]],t=>{e.open(t,{geo:e.leaf(.68,.28,.85,.16,.75),n:6,tilt:.45,z:-.05}),e.stamens(t,6,.34,"#b5471f")},1,e.leaf(.62,.13,.7,.12,.5))}],amar:[n=>[zn(n),Hn(n),n.three("#8e0f1f","#e32636","#ff5a55")],(n,e)=>{e.blooms(n,[[0,2,.03,1],[2.4,1.6,.14,.85]],t=>{for(let i of[-.95,.15,1.25]){let s=new we;s.rotation.y=i,s.position.set($n(i)*.18,0,Un(i)*.18),t.add(s),e.open(s,{geo:e.leaf(.56,.32,.7,.12,.75),n:6,tilt:.55}),e.stamens(s,5,.3,"#ffe27a")}}),e.rosette(n,e.leaf(1.6,.25,.85,.2,.45),[[4,.5,.14,1],[3,.25,.1,.9]])}],hya:[n=>[zn(n),Hn(n),n.three("#4a3fc4","#7a78f0","#b9b8ff")],(n,e)=>{e.rosette(n,e.leaf(1.15,.24,.35,.4,.5),[[7,.42,.3,1],[4,.2,.2,.9]]),e.spikes(n,[[0,1.65,.02,1.15],[1.9,1.3,.2,.95],[-1.9,1.35,.2,.95]],{geo:e.leaf(.2,.1,1.2,.1,.7),h:.85,r:.1,n:60,s:1.25})}],narc:[n=>[zn(n),Hn(n),n.three("#fff3b0","#ffffff","#ffffff")],(n,e)=>{e.rosette(n,e.leaf(1.5,.16,.35,.3,.4),[[7,.3,.22,1],[5,.1,.1,.95]]),e.blooms(n,[[.1,1.9,.03,1],[1.7,1.6,.2,.9],[-1.7,1.6,.22,.9],[2.9,1.75,.12,.85]],t=>{e.open(t,{geo:e.leaf(.42,.28,.12,.08,.75),n:6}),e.cup(t,"#ffa92e")})}],chrys:[n=>[zn(n),Hn(n),n.three("#d07a08","#ffc02e","#ffe98a")],(n,e)=>{e.bush(n,{n:11,len:[1.15,.6],tilt:[.05,.8],r:.035,joints:5,per:3,geo:e.leaf(.4,.26,.4,.1,.7),lt:1.05,s:[1,.85]}),e.blooms(n,e.spread(10,1.5,.95,.75),t=>e.pom(t,e.leaf(.36,.11,-.5,.2,.75),1))}],gerb:[n=>[zn(n),Hn(n),n.three("#e0531f","#ff7e3d","#ffb27a")],(n,e)=>{e.rosette(n,e.leaf(1.15,.42,.7,.15,.75),[[8,1,.12,.95],[5,.65,.08,.8]]),e.blooms(n,[[.05,1.95,.03,1.15],[1.7,1.6,.24,1],[-1.7,1.55,.25,1],[3,1.75,.14,.9]],t=>{e.open(t,{geo:e.leaf(.46,.13,.1,.1,.85),n:20,r:.1}),e.open(t,{geo:e.leaf(.3,.1,.1,.1,.85),n:16,r:.07,z:.05,tilt:.3}),e.disc(t,.13,"#5a2a1c")})}],lav:[n=>[n.leaf("#6d9c7c","#93bf9b","#b5d8b8"),n.leaf("#7fae8b","#a8cfab","#c8e5c8"),n.three("#6a49c8","#9474ee","#c3aeff")],(n,e)=>{e.bush(n,{n:12,len:[.75,.45],tilt:[.05,.85],r:.025,joints:4,per:5,geo:e.leaf(.46,.065,.3,.1,.5),lt:.75,s:[1,.9]}),e.spikes(n,e.spread(13,1.85,1.2,.5),{geo:e.leaf(.11,.08,.5,.1,.8),h:.52,r:.05,n:30,s:1.05})}],jas:[n=>[_r(n),Ws(n),n.three("#fff7dc","#ffffff","#ffffff")],(n,e)=>{e.bush(n,{n:12,len:[1.6,.7],tilt:[.03,.85],r:.025,joints:6,per:4,geo:e.leaf(.34,.17,.4,.1,.75),lt:1.1,s:[1,.85]}),e.blooms(n,e.spread(16,1.7,.8,.85),t=>e.open(t,{geo:e.leaf(.24,.13,.15,.08,.85),n:6,eye:"#ffe48a",er:.035}),.9)}],gard:[n=>[n.leaf("#0f4a2e","#1b6a42","#5aa677"),n.leaf("#175a39","#277e50","#74b98c"),n.three("#fbf3d8","#ffffff","#ffffff")],(n,e)=>{e.bush(n,{n:11,len:[1.35,.65],tilt:[.04,.8],r:.035,wood:1,joints:5,per:4,geo:e.leaf(.52,.28,.4,.1,.8),lt:1,s:[1,.85]}),e.blooms(n,e.spread(6,1.5,1,.65),t=>e.rosy(t,1),1)}],fuch:[n=>[zn(n),Hn(n),n.three("#c2185b","#ef3f86","#ff86b4")],(n,e)=>{e.bush(n,{n:11,len:[1.5,.8],tilt:[.05,.9],r:.03,joints:6,per:3,geo:e.leaf(.38,.22,.4,.1,.7),lt:1.05,s:[1,.85]}),e.drops(n,12,t=>{e.up(t,e.leaf(.36,.11,.9,.1,.7),[[4,1,.02,1]]);let i=e.std("#6b3fd0",{roughness:.5});e.mesh(e.sph,i,t,0,.12,0).scale.set(.09,.13,.09),e.mesh(e.sph,e.std("#ef3f86"),t,0,-.06,0).scale.set(.05,.09,.05)})}],petu:[n=>[zn(n),Hn(n),n.three("#ffffff","#8a3fd0","#a45bea")],(n,e)=>{e.bush(n,{n:10,len:[.9,.5],tilt:[.05,1],r:.03,joints:4,per:4,geo:e.leaf(.32,.2,.4,.1,.75),lt:1,s:[1,.9]}),e.vines(n,{n:6,len:[1.2,.8],geo:e.leaf(.28,.18,.3,.1,.75),per:2,s:[1,.8]}),e.blooms(n,e.spread(12,1.15,.6,1.05),t=>e.open(t,{geo:e.leaf(.33,.4,.5,.08,1.15),n:5,tilt:.3}))}],prim:[n=>[n.veined("#3f9a45","#78c65f","#c4eaa0",8),n.veined("#51aa52","#8fd672","#d6f2b6",8),n.three("#ffe23a","#f0508c","#ff8fb8")],(n,e)=>{e.rosette(n,e.leaf(.95,.42,.8,.14,.8),[[9,1.05,.14,1],[6,.7,.08,.85]]),e.blooms(n,e.spread(10,.85,.5,.55),t=>e.open(t,{geo:e.leaf(.27,.27,.1,.06,1),n:6,eye:"#ffd52e",er:.07}))}],carn:[n=>[n.leaf("#5f9c86","#8bc0a5","#a9d6bd"),n.leaf("#74ae97","#a0d0b7","#bfe3cd"),n.three("#d83a6a","#ff7f9f","#ffc9d5")],(n,e)=>{e.rosette(n,e.leaf(.9,.09,.7,.2,.4),[[10,.8,.15,1],[8,.4,.1,1]]),e.blooms(n,[[.1,1.95,.03,1],[1.5,1.6,.22,.95],[-1.5,1.65,.22,.95],[2.8,1.75,.14,.9],[.7,1.2,.36,.8]],t=>e.pom(t,e.leaf(.34,.24,.3,.2,1.1),.9))}],calla:[n=>[n.spot("#23804b","#49b069","#d5f0d0","#8fd49c",26),n.spot("#2f9257","#5dc07a","#e2f5dc","#a5dfae",22),n.three("#d9e8b0","#fffdf5","#ffffff")],(n,e)=>{e.stalks(n,{geo:e.leaf(1.15,.56,.5,.12,.55),n:8,len:[.95,.35],tilt:[.12,.7],size:[1,.8]}),e.blooms(n,[[.2,1.8,.03,1.1],[1.8,1.55,.2,1],[-1.7,1.5,.22,1],[3,1.65,.12,.9]],t=>e.funnel(t))}],kalan:[n=>[n.leaf("#2f8e54","#57b56e","#7fce8d"),n.leaf("#41a263","#74c985","#9add9f"),n.three("#e8481f","#ff7a35","#ffb35c")],(n,e)=>{e.stalks(n,{geo:e.leaf(.72,.52,.3,.2,.9),n:13,len:[.55,.2],tilt:[.25,.95],size:[1,.85],r:.05}),e.blooms(n,[[.1,1.35,.04,1],[1.4,1.15,.32,.9],[-1.4,1.15,.32,.9],[2.9,1.25,.22,.85],[.75,.95,.42,.75]],t=>e.ball(t,.3,26,.17,4))}],schl:[n=>[n.leaf("#2a8a50","#4fb36b","#8fd89a"),n.leaf("#3a9d60","#69c680","#a8e4ad"),n.three("#ffd0e2","#ff4f90","#e01f6c")],(n,e)=>{e.vines(n,{n:15,len:[1.45,.85],start:.25,bend:.3,geo:e.leaf(.3,.24,.1,.06,1),chainOnly:1,all:1}).forEach((i,s)=>{s%5!==4&&e.up(i,e.leaf(.34,.11,.8,.1,.7),[[8,.35,.02,1],[6,.9,.02,.9]])})}],poin:[n=>[_r(n),Ws(n),n.leaf("#c4162c","#ee3340","#ff8a86")],(n,e)=>{e.bush(n,{n:9,len:[1.35,.7],tilt:[.05,.7],r:.04,joints:5,per:3,geo:e.leaf(.6,.34,.4,.1,.7),lt:1.05,s:[1,.9]}),e.blooms(n,[[.1,1.75,.04,1.15],[1.6,1.4,.36,1],[-1.6,1.4,.36,1],[3.1,1.6,.25,.9]],t=>{e.open(t,{geo:e.leaf(.66,.32,.2,.1,.75),n:7,r:.03}),e.open(t,{geo:e.leaf(.42,.22,.2,.1,.75),n:6,z:.05,tilt:.3}),e.dots(t,7,.08,"#ffdc4a")})}],guzm:[n=>[n.leaf("#2a8a4e","#4db069","#6cc583"),n.leaf("#3b9d5d","#66c47d","#8bd798"),n.three("#ffb52e","#f2452f","#d6202f")],(n,e)=>{e.rosette(n,e.leaf(1.55,.27,1.35,.3,.45),[[9,.85,.15,1],[7,.5,.1,.9]]),e.blooms(n,[[0,1,.02,1.05]],t=>e.up(t,e.leaf(.85,.25,.8,.2,.6),[[8,.9,.05,1],[7,.55,.04,.95],[5,.2,.02,.85]]),0)}],begon:[n=>[n.spot("#1f5f45","#33805a","#f0f5ee","#8fbfa0",40),n.spot("#2a7253","#449a6d","#fff","#a5cfb2",34),n.three("#e84a6f","#ff8ba5","#ffd0da")],(n,e)=>{e.stalks(n,{geo:e.leaf(.86,.56,.5,.12,.55),n:13,len:[1.2,.35],tilt:[.05,.75],size:[1,.8]}),e.drops(n,8,t=>e.up(t,e.leaf(.24,.2,.3,.1,.9),[[4,.45,.02,1]]))}],clivia:[n=>[_r(n),Ws(n),n.three("#ffe27a","#ff8a2e","#ff5a1f")],(n,e)=>{e.fanFlat(n,e.leaf(1.65,.27,.95,.2,.5),7),e.blooms(n,[[.1,1.65,.03,1.1]],t=>{for(let i=0;i<9;i++){let s=new we,r=i*ln,a=Math.sqrt(i/9)*.95;s.rotation.set(-Un(r)*a,$n(r)*a,0),s.position.set($n(r)*a*.3,.1+Un(r)*a*.25,.12),t.add(s),e.open(s,{geo:e.leaf(.34,.16,.3,.1,.8),n:6,tilt:.75})}})}],strel:[n=>[n.leaf("#2b7a57","#4aa377","#a9dcc0"),n.leaf("#3a8f68","#62b98c","#c0e8d0"),n.three("#ff7a1f","#ffa02e","#ffc65a")],(n,e)=>{e.stalks(n,{geo:e.leaf(1.35,.56,.4,.16,.75),n:7,len:[1.4,.5],tilt:[.12,.55],size:[1,.8],r:.05}),e.blooms(n,[[.1,2.05,.04,1.1],[-1.7,1.75,.18,.95]],t=>e.crane(t),0)}],hoya:[n=>[n.leaf("#256e45","#439a62","#6fb985"),n.spot("#2f8052","#52ab70","#e6f2d2","#8fcb9d",20),n.three("#f7a8bf","#ffd7e1","#fff1f4")],(n,e)=>{e.bush(n,{n:7,len:[1,.5],tilt:[.08,.9],r:.03,joints:4,per:2,geo:e.leaf(.52,.26,.3,.12,.85),lt:1,s:[1,.9]}),e.vines(n,{n:6,len:[1.6,1],geo:e.leaf(.42,.22,.3,.1,.85),per:2,s:[1,.8]}),e.blooms(n,[[.35,1,.5,.75],[-1.2,1.15,.4,.75],[1.6,1,.6,.7]],t=>e.ball(t,.28,24,.15))}],jade:[n=>[n.leaf("#3a9a56","#74c877","#8fd88c"),n.leaf("#4fae66","#95d98b","#e58a6a"),n.flat("#fff")],(n,e)=>{e.trunk(n,0,0,.55,.14),e.bush(n,{y:.5,n:9,len:[1.05,.6],tilt:[.08,1],r:.06,wood:1,joints:5,per:3,geo:e.bean(.17,.23,.075),lt:.9,s:[1.15,.85],from:1,off:.12})}],eche:[n=>[n.leaf("#6fb0a0","#a5d8c8","#c0e6d8"),n.three("#7fbfae","#b3e0d0","#f29ab0"),n.three("#f0705a","#ff9a78","#ffc08a")],(n,e)=>{let t=e.bean(.21,.36,.075);e.rosette(n,t,[[10,1.25,.34,1.45,.2,.16],[9,.98,.26,1.3,.2,.22],[8,.7,.18,1.1,.2,.28],[6,.4,.1,.85,.2,.32],[3,.15,.04,.6,.2,.36]]),e.blooms(n,[[2.6,1.2,.3,.7],[-2.4,1.05,.34,.65]],i=>e.dots(i,6,.12,null,.075))}],hawo:[n=>[n.rungs("#236b45","#f4f8ee",13,.3),n.rungs("#2f7f54","#ffffff",13,.3),n.flat("#fff")],(n,e)=>e.rosette(n,e.leaf(1.05,.25,-.45,.7,.3),[[10,.98,.2,1],[9,.62,.14,1],[6,.28,.08,.95],[3,.08,.02,.8]])],opun:[n=>[zn(n),Hn(n),n.three("#ff8a2e","#ffd23f","#fff0a0")],(n,e)=>e.opuntia(n)],agave:[n=>[n.bands([["#f2edb8",1],["#5fa79a",5],["#f2edb8",1]]),n.bands([["#f7f3c8",1],["#7cbfb0",5],["#f7f3c8",1]]),n.flat("#fff")],(n,e)=>e.rosette(n,e.leaf(1.4,.42,.25,.5,.42),[[8,1.1,.16,1,.25],[8,.75,.14,1,.25],[5,.4,.08,.95,.25],[3,.1,.02,.85,.25]])],sene:[Br,(n,e)=>e.pearls(n)],litho:[n=>[zn(n),Hn(n),n.three("#ffd84a","#ffffff","#ffffff")],(n,e)=>e.stones(n)],sedum:[n=>[n.three("#4fa56a","#8fd07a","#f0876a"),n.three("#62b67a","#a8dd8a","#ff9f7f"),n.flat("#fff")],(n,e)=>{let t=e.bean(.095,.15,.07);e.bush(n,{n:15,len:[.95,.5],tilt:[.03,1],r:.045,joints:6,per:5,geo:t,lt:.8,s:[1.15,.85],off:.04}),e.vines(n,{n:5,len:[1.1,.8],geo:t,per:5,s:[1,.8]})}],euph:[n=>[zn(n),Hn(n),n.flat("#ff5a6a")],(n,e)=>e.candle(n)],basil:[Uh,(n,e)=>e.bush(n,{n:11,len:[1.35,.7],tilt:[.03,.65],r:.035,joints:5,per:4,geo:e.leaf(.52,.38,.8,.3,.75),lt:1,s:[1,.85],from:1})],mint:[n=>[n.veined("#2f9a5a","#57c07a","#b9ecc4",8),n.veined("#42ad6c","#76d392","#d0f4d6",8),n.flat("#b9a5f0")],(n,e)=>e.bush(n,{n:13,len:[1.6,.7],tilt:[.03,.75],r:.03,joints:7,per:4,geo:e.leaf(.36,.24,.4,.1,.7),lt:1.05,s:[1.1,.8]})],rosem:[n=>[n.leaf("#3f7a5c","#6aa684","#8fc2a2"),n.leaf("#528d6e","#80b897","#a5d0b4"),n.three("#6f8ce8","#9db2ff","#d0dbff")],(n,e)=>{e.bush(n,{n:13,len:[1.8,.8],tilt:[.03,.7],r:.03,wood:1,joints:9,per:9,geo:e.leaf(.27,.05,.2,.1,.7),lt:.8,s:[1,.8]}),e.blooms(n,e.spread(10,1.45,.8,.6),t=>e.open(t,{geo:e.leaf(.12,.09,.2,.1,.9),n:5}),.9)}],pars:[Uh,(n,e)=>e.stalks(n,{n:17,len:[1.35,.45],tilt:[.03,.8],size:[1,.8],r:.022,head:t=>e.fan(t,e.ivy(.4),5,1)})],lemon:[Ba,(n,e)=>e.tree(n,{h:.75,r:.08,crown:t=>{e.bush(t,{n:11,len:[1.15,.75],tilt:[.05,1.2],r:.03,wood:1,joints:5,per:4,geo:e.leaf(.46,.24,.4,.1,.75),lt:1,s:[1,.9]}),e.fruits(t,7,.16,"#ffd62e",[1,1.25,1],.8)}})],mandar:[Ba,(n,e)=>e.tree(n,{h:.75,r:.08,crown:t=>{e.bush(t,{n:11,len:[1.15,.75],tilt:[.05,1.2],r:.03,wood:1,joints:5,per:4,geo:e.leaf(.44,.22,.4,.1,.75),lt:1,s:[1,.9]}),e.fruits(t,9,.16,"#ff8a1f",[1,.88,1],.8)}})],pomeg:[n=>[zn(n),Hn(n),n.three("#e8371f","#ff5a35","#ff8a5a")],(n,e)=>e.tree(n,{h:.7,r:.08,crown:t=>{e.bush(t,{n:12,len:[1.2,.75],tilt:[.05,1.15],r:.03,wood:1,joints:6,per:4,geo:e.leaf(.38,.15,.3,.1,.75),lt:.95,s:[1,.9]}),e.fruits(t,5,.2,"#d92b3a",[1,1,1],.78,1)}})],olive:[n=>[n.leaf("#6b8f6a","#9dba8f","#c3d6b0"),n.leaf("#86a681","#b7cfa8","#d8e6c8"),n.flat("#fff")],(n,e)=>e.tree(n,{h:.9,r:.1,crown:t=>{e.bush(t,{n:13,len:[1.15,.8],tilt:[.05,1.2],r:.025,wood:1,joints:6,per:5,geo:e.leaf(.36,.1,.15,.1,.8),lt:.85,s:[1,.9]}),e.fruits(t,10,.075,"#4a3a5e",[1,1.3,1],.8)}})],laurel:[Ba,(n,e)=>e.tree(n,{h:.85,r:.07,crown:t=>e.bush(t,{n:14,len:[1.05,.75],tilt:[.03,1.35],r:.025,wood:1,joints:5,per:5,geo:e.leaf(.42,.18,.2,.1,.8),lt:.9,s:[1,.9]})})],coffee:[n=>[n.leaf("#0f4d2f","#1f7446","#66ad7c"),n.leaf("#195f3c","#2d8c56","#83c596"),n.flat("#fff")],(n,e)=>{e.bush(n,{n:7,len:[1.75,.9],tilt:[.03,.55],r:.04,wood:1,joints:7,per:2,geo:e.leaf(.72,.32,.55,.14,.75),lt:1.1,s:[1,.8],from:1}),e.fruits(n,14,.075,"#d4232f",[1,1.15,1],.55,0,.85)}],avoc:[n=>[zn(n),n.leaf("#3a9d5a","#7acb7f","#d0efb8"),n.flat("#fff")],(n,e)=>{e.mesh(e.sph,e.std("#a8713f",{roughness:.7}),n,0,.08,0).scale.set(.24,.28,.24),e.bush(n,{n:2,len:[1.9,1.3],tilt:[.02,.14],r:.045,joints:7,per:2,geo:e.leaf(.88,.38,.6,.12,.75),lt:1.15,s:[1,.75],from:3})}],chili:[n=>[zn(n),Hn(n),n.flat("#fff")],(n,e)=>{e.bush(n,{n:10,len:[1.45,.75],tilt:[.04,.75],r:.035,joints:6,per:3,geo:e.leaf(.42,.22,.4,.1,.7),lt:1.05,s:[1,.85],from:1}),e.peppers(n,13)}],tomato:[n=>[zn(n),Hn(n),n.flat("#fff")],(n,e)=>{e.fronds(n,{n:11,len:[1.75,.8],tilt:[.04,.75],bend:.06,r:.035,geo:e.leaf(.36,.22,.4,.1,.7),per:3,open:1.1,s:[1.1,.8],from:1,joints:6}),e.fruits(n,9,.15,"#ee3a2c",[1,.92,1],.62,0,.9)}],straw:[n=>[zn(n),Hn(n),n.three("#fff","#fff","#fff")],(n,e)=>{e.stalks(n,{n:13,len:[.9,.35],tilt:[.08,.85],size:[1,.85],r:.025,head:t=>e.fan(t,e.leaf(.46,.38,.3,.1,.95),3,.95)}),e.berries(n,6),e.blooms(n,e.spread(4,.95,.7,.45),t=>e.open(t,{geo:e.leaf(.18,.19,.1,.06,1.1),n:5,eye:"#ffd23f",er:.06}))}]};function vm({mesh:n,std:e,leafGeo:t,chain:i,blades:s,solids:r,A:a,B:o,P:l,stemM:c,cactM:h,sph:u,smallSph:f,geos:d,push:m}){let x=new we,p=new en;x.add(p);let g=([T,w,N,A,L,P,F=0])=>(x.rotation.set(0,0,0),T==="z"?(x.rotation.z=w,p.position.set(0,N,A)):(x.rotation.y=w,p.position.set(0,A,N)),p.rotation.set(L,0,F),p.scale.setScalar(P),x.updateMatrixWorld(!0),p.matrixWorld.clone()),y=(T,w,N,A)=>{A.length&&m(T,w,N,A.map(g))},D=(T,w,N,A)=>{let L=new hi(w,N,A.length);return L.castShadow=L.receiveShadow=!0,A.forEach((P,F)=>L.setMatrixAt(F,g(P))),L.frustumCulled=!1,T.add(L),L},E=(T,w)=>d[T]||=w(),R=(T,w,N,A,L=.8)=>E("l"+[T,w,N,A,L],()=>t(T,w,N,A,L,...T>.75?[6,12]:T>.3?[4,7]:[2,5])),v=e("#8c6242",{roughness:.9}),_=e("#6f8a4a",{roughness:.8}),S=(T,w,N)=>{let A=new xi(T.map(te=>new ge(...te))),L=new or(A),P=L.attributes.position,F=L.attributes.uv;L.computeBoundingBox();let{min:z,max:Q}=L.boundingBox;for(let te=0;te<P.count;te++){let O=P.getX(te),J=P.getY(te);F.setXY(te,(O-z.x)/(Q.x-z.x),(J-z.y)/(Q.y-z.y)),P.setXYZ(te,O*w,J*w,(N*Math.abs(O)+.16*J*J)*w)}return L.computeVertexNormals(),L},B=(T,w,N,A,L,P=v)=>n(new Yn(L*.8,L,A,12),P,T,w,A/2,N),I={mesh:n,std:e,sph:u,leaf:R,monstera:T=>E("mon"+T,()=>{let w=[];for(let A=0;A<=42;A++){let L=A/42,P=.52*Math.pow($n(on*Math.pow(L*.97+.02,.62)),.75),F=L*7%1,z=L>.16&&L<.9&&F>.62&&F<.92;w.push([z?P*.42:P,L-(z?.03:0)])}return S([[0,.06],...w,...w.slice().reverse().map(([A,L])=>[-A,L])],T,.16)}),ivy:T=>E("ivy"+T,()=>S([[0,0],[.12,-.1],[.46,-.02],[.3,.2],[.52,.52],[.2,.5],[0,1],[-.2,.5],[-.52,.52],[-.3,.2],[-.46,-.02],[-.12,-.1]],T,.14)),round:T=>E("rnd"+T,()=>S(Array.from({length:48},(w,N)=>{let A=-on/2+(N+.5)/48*Nn,L=.5+.035*Un(N*on/2.4),P=Math.abs(A+on/2)<.25||Math.abs(A-on*1.5)<.25?.35:1;return[Un(A)*L*P,.5+$n(A)*L*P]}),T*1.35,.3)),bean:(T,w,N)=>E("bean"+T+w,()=>{let A=new Zn(1,10,8),L=A.attributes.position;for(let F=0;F<L.count;F++){let z=L.getY(F),Q=.72+.28*z;L.setXYZ(F,L.getX(F)*T*Q,(z+1)*w,L.getZ(F)*N+.05*(z+1)*(z+1)*w)}let P=A.attributes.uv;for(let F=0;F<L.count;F++)P.setXY(F,.5+L.getX(F)/T*.5,L.getY(F)/w/2);return A.computeVertexNormals(),A}),rosette(T,w,N){N.forEach(([A,L,P,F,z=.4,Q=0],te)=>{for(let O of[0,1]){let J=[];for(let ce=O;ce<A;ce+=2)J.push(["y",ce/A*Nn+te*.7+.35+ce%3*.06,P,0,0,F*(1-ce%3*.05)]);if(!J.length)continue;let ae=D(T,w,O?a:o,J);ae.position.y=Q,s.push({I:ae,list:J,tilt:L,dr:z,ph:te*2+O})}})},fan(T,w,N,A,L=a){y(T,w,L,Array.from({length:N},(P,F)=>["y",F/N*Nn+.3,.02,0,A+F%2*.12,1-F%3*.06]))},fanFlat(T,w,N){for(let A=0;A<N;A++)for(let L of[-1,1]){let P=[["y",L*on/2+(A%2-.5)*.35,.04+A*.035,0,0,1-A*.035]];s.push({I:D(T,w,A%2?a:o,P),list:P,tilt:.1+A*.13,dr:.4,ph:A+L})}},stalks(T,{geo:w,n:N,len:A,tilt:L,size:P,r:F=.04,y:z=0,head:Q}){for(let te=0;te<N;te++){let O=N>1?te/(N-1):0,J=te*ln+.4,ae=ni(...A,O)*(1+(te%3-1)*.05),ce=i(T,{n:5,len:ae,r:F,yaw:J,tilt:ni(...L,Math.sqrt(O)),bend:.035,droop:Un(J)>.8?.07:.2,phase:te*1.7});ce.J[0].position.set(0,z,z?0:.06+O*.12);let oe=ni(...P,O);if(Q){let Ee=new we;Ee.scale.setScalar(oe),ce.tip.add(Ee),Q(Ee);continue}let Re=n(w,te%3===1?o:a,ce.tip);Re.scale.setScalar(oe),ce.leaf=Re,ce.leafDroop=.75,ce.lt=.25+O*.35;let Ve=Math.atan2($n(J),Un(J));Re.rotation.y=-(Ve>on/2?Ve-on:Ve<-on/2?Ve+on:Ve)*.75}},bush(T,{n:w,len:N,tilt:A,r:L,joints:P,per:F,geo:z,lt:Q,s:te,from:O=0,wood:J,y:ae=0,off:ce=0}){for(let oe=0;oe<w;oe++){let Re=w>1?oe/(w-1):0,Ve=i(T,{n:P,len:ni(...N,Re)*(1+(oe%3-1)*.06),r:L,yaw:oe*ln+.3,tilt:ni(...A,Math.sqrt(Re)),bend:.03,droop:Un(oe*ln+.3)>.8?.05:.13,phase:oe*1.3,mat:J?v:null});ae&&(Ve.J[0].position.y=ae);for(let Ee=O;Ee<P;Ee++){let Ye=ni(...te,Ee/P),ye=[],j=[];for(let pe=0;pe<F;pe++)(pe%2?j:ye).push(["y",pe/F*Nn+Ee*(F===2?on/2:ln),ce,N[0]/P*(pe/F),Q+pe%3*.1-Ee/P*.3,Ye]);let me=Ee%2?[a,o]:[o,a];y(Ve.J[Ee],z,me[0],ye),y(Ve.J[Ee],z,me[1],j)}y(Ve.tip,z,o,[0,1,2].map(Ee=>["y",Ee*2.1+oe,ce*.5,0,.35+Ee*.12,te[1]*.85]))}},fronds(T,{n:w,len:N,tilt:A,bend:L,r:P=.03,geo:F,per:z,open:Q,s:te,from:O,joints:J}){for(let ae=0;ae<w;ae++){let ce=ae/(w-1),oe=i(T,{n:J,len:ni(...N,ce),r:P,yaw:ae*ln+.5,tilt:ni(...A,Math.sqrt(ce)),bend:L*(1+ce*.3),droop:.09,phase:ae*1.6}),Re=ni(...N,ce)/J;oe.J[0].position.z=.05;for(let Ve=O;Ve<J;Ve++){let Ee=[],Ye=ni(...te,(Ve-O)/(J-O));for(let ye=0;ye<z/2;ye++)for(let j of[-1,1])Ee.push(["y",0,0,Re*ye/(z/2),0,Ye*(Ve===O?.8:1),-j*(Q-Ve/J*.3)]);z%2&&Ee.push(["y",0,0,0,.8,Ye]),y(oe.J[Ve],F,(ae+Ve)%2?a:o,Ee)}y(oe.tip,F,o,[["y",0,0,0,.1,te[1]]])}},vines(T,{n:w,len:N,geo:A,per:L,s:P,yaws:F,end:z,start:Q=.35,bend:te=.34,chainOnly:O,all:J}){let ae=[];for(let ce=0;ce<w;ce++){let oe=w>1?ce/(w-1):0,Re=F?F[ce]:J?ce*ln:.95+(Nn-1.9)*oe,Ve=ni(...N,ce*.618%1),Ee=8,Ye=i(T,{n:Ee,len:Ve,r:.022,yaw:Re,tilt:J?Q+ce%5*.13:1.15,bend:J?te*(.5+ce%3*.22):.42,droop:.02,phase:ce*1.4});J||(Ye.stop=4,Ye.J[0].position.set(0,.06,.74));for(let ye=0;ye<Ee;ye++){let j=ni(...P||[1,1],ye/Ee);O?y(Ye.J[ye],A,ye%2?a:o,[["y",0,0,0,0,.8]]):y(Ye.J[ye],A,(ce+ye)%2?a:o,Array.from({length:L},(me,pe)=>["y",pe*on+ye*1.9,.01,Ve/Ee*pe/Zo(1,L),L>3?.9:1.1,j]))}z?.(Ye.tip),ae.push(Ye.tip)}return ae},trunk:(T,w,N,A,L)=>B(T,w,N,A,L),tree(T,{x:w=0,z:N=0,h:A,r:L,crown:P}){let F=i(T,{n:3,len:A,r:L*1.15,yaw:0,tilt:0,bend:.01,droop:.02,phase:w*5,mat:v});F.J[0].position.set(w,0,N),P(F.tip)},braid(T,w){for(let N=0;N<3;N++){let A=Array.from({length:16},(L,P)=>{let F=P/15,z=F*Nn*1.6+N*Nn/3,Q=.13-F*.03;return new X(Un(z)*Q,F*w,$n(z)*Q)});n(new vi(new ui(A),40,.085,10),v,T)}},cane(T,w,N,A){let L=i(T,{n:6,len:A,r:.085,yaw:0,tilt:0,bend:.004,droop:.02,phase:w*9}),P=R(.75,.13,.7,.15,.5);L.J[0].position.set(w,0,N);let F=e("#d8c98a",{roughness:.7});L.J.forEach((z,Q)=>{Q&&(n(new yi(.08,.016,8,20),F,z,0,0,0).rotation.x=on/2),Q>2&&y(z,P,Q%2?a:o,[0,1].map(te=>["y",te*on+Q*1.4,.05,.1,.75,.8]))}),y(L.tip,P,a,[0,1,2,3,4].map(z=>["y",z*Nn/5,.02,0,.5+z%2*.3,1]))},bonsai(T){let w=new ui([[0,0,0],[.22,.35,.05],[-.1,.75,0],[.18,1.15,.02],[.05,1.5,0]].map(N=>new X(...N)));n(new vi(w,40,.12,12),v,T),n(u,v,T,0,.04,0).scale.set(.26,.12,.24);for(let[N,A,L,P]of[[.05,1.68,0,.52],[-.62,1,.1,.46],[.7,1.12,.05,.46],[-.3,1.4,-.25,.36]]){let F=w.getPoint(_m(1,A/1.7));n(new vi(new Ea(F,new X(N,A-.05,L)),6,.05,8),v,T);let z=new we;z.position.set(N,A,L),T.add(z);let Q=R(.2,.13,.3,.08,.8);for(let O of[a,o]){let J=[];for(let ae=O===a?0:1;ae<90;ae+=2){let ce=1-ae/90*1.15,oe=ae*ln,Re=Math.sqrt(Zo(0,1-ce*ce));J.push(["y",oe,Re*P,ce*P*.42,Zo(.15,1.45-ce*1.2),1])}y(z,Q,O,J)}n(u,c,z).scale.set(P*.92,P*.36,P*.92),s.push({sway:z,ph:N*4,tilt:0,dr:.2})}},conifer(T){B(T,0,0,2.2,.06);let w=R(.17,.04,.1,.1,.7);for(let N=0;N<6;N++){let A=.35+N*.34,L=1.05-N*.16;for(let P=0;P<6;P++){let F=i(T,{n:4,len:L,r:.028,yaw:P/6*Nn+N*.5,tilt:1.25,bend:.03,droop:.07,phase:P+N});F.J[0].position.y=A,F.J.forEach((z,Q)=>y(z,w,(P+Q)%2?a:o,Array.from({length:12},(te,O)=>["y",O*ln,.01,L/4*O/12,.85,1.15-Q*.1]))),y(F.tip,w,o,[0,1,2,3].map(z=>["y",z*1.6,0,0,.4,1]))}}y(T,w,o,Array.from({length:14},(N,A)=>["y",A*ln,.01,1.95+A*.025,.7,1.2]))},spread:(T,w,N,A)=>Array.from({length:T},(L,P)=>{let F=T>1?P/(T-1):0;return[P*ln,ni(w,N,F),A*Math.sqrt(F),1-P%3*.07]}),blooms(T,w,N,A=1,L){w.forEach(([P,F,z,Q],te)=>{let O=i(T,{n:6,len:F,r:.032,yaw:P,tilt:z,bend:.015,droop:.12,phase:te*1.9+1}),J=new we;if(J.scale.setScalar(Q),O.tip.add(J),A&&(O.head=J,O.headYaw=-P*1+V(P)*.55,O.hx=-.12),N(J),L)for(let ae=0;ae<5;ae++)y(O.J[ae],L,ae%2?a:o,[0,1,2].map(ce=>["y",ce*2.1+ae*.8,.02,ce*.08,.95,1]))})},open(T,{geo:w,n:N,r:A=.02,tilt:L=.12,z:P=0,eye:F,er:z,twice:Q}){y(T,w,l,Array.from({length:N},(te,O)=>["z",O/N*Nn+(P?on/N:0),A,P+O%2*.012,L,1])),Q&&y(T,w,l,Array.from({length:5},(te,O)=>["z",O/5*Nn+.4,.01,.05,L+.45,.72])),F&&n(u,q(F),T,0,0,P+.03).scale.set(z,z,z*.8)},up(T,w,N,A){for(let[L,P,F,z]of N)y(T,w,l,Array.from({length:L},(Q,te)=>["y",te/L*Nn+P*3,F,0,P,z]));A&&n(u,q(A),T,0,.03,0).scale.set(.09,.06,.09)},rosy(T,w){let N=new we;N.rotation.x=on/2-.25,N.scale.setScalar(w),T.add(N),I.up(N,R(.36,.36,-.7,.25,.95),[[6,1.25,.05,1],[5,.85,.05,.9],[4,.45,.03,.75],[3,.15,.02,.6]])},pom(T,w,N){let A=[];for(let L=0;L<46;L++){let P=L/46;A.push(["z",L*ln,.02+.05*P,.12*(1-P),ni(1.45,.05,P),N*ni(.55,1,P)])}y(T,w,l,A)},ball(T,w,N,A,L=5){let P=E("floret"+L,()=>{let te=[],O=[],J=[],ae=t(1,.85,.25,.05,1.05,2,4),ce=ae.attributes.position,oe=ae.attributes.uv;for(let Ve=0;Ve<L;Ve++){let Ee=Un(Ve/L*Nn),Ye=$n(Ve/L*Nn),ye=te.length/3;for(let j=0;j<ce.count;j++){let me=ce.getX(j)*.5,pe=ce.getY(j)*.5;te.push(me*Ee-pe*Ye,me*Ye+pe*Ee,ce.getZ(j)*.5),O.push(oe.getX(j),oe.getY(j))}for(let j of ae.index.array)J.push(j+ye)}let Re=new an;return Re.setAttribute("position",new bt(te,3)),Re.setAttribute("uv",new bt(O,2)),Re.setIndex(J),Re.computeVertexNormals(),Re}),F=[],z=new en,Q=new X;for(let te=0;te<N;te++){let O=1-(te+.5)/N*1.65,J=te*ln,ae=Math.sqrt(1-O*O);Q.set(Un(J)*ae,O,$n(J)*ae),z.position.copy(Q).multiplyScalar(w),z.position.y+=w*.5,z.lookAt(z.position.x+Q.x,z.position.y+Q.y,z.position.z+Q.z),z.rotateZ(te),z.scale.setScalar(A*1.5),z.updateMatrix(),F.push(z.matrix.clone())}m(T,P,l,F),n(u,c,T,0,w*.4,0).scale.setScalar(w*.8)},spathe(T,w,N,A,L){let P=R(w,N,.25,.22,.5),F=n(P,l,T,0,-.12,-.03);F.rotation.x=-.05;let z=n(u,q(A),T,0,.13,.09);z.scale.set(.05,.2,.05),z.rotation.x=L*.3},funnel(T){let w=E("funnel",()=>{let N=new In(1,1,28,10),A=N.attributes.position;for(let L=0;L<A.count;L++){let P=A.getX(L)+.5,F=A.getY(L)+.5,z=P*Nn*1.05,Q=(1+Un(z))/2,te=.06+.32*Math.pow(F,1.7),O=.62*F-Q*.28*F*F+(1-Q)*.24*F*F;A.setXYZ(L,$n(z)*te,O,Un(z)*te-(1-Q)*.12*F*F)}return N.computeVertexNormals(),N});n(w,l,T,0,-.1,0),n(u,q("#ffce3a"),T,0,.24,.02).scale.set(.045,.22,.045)},crane(T){let w=n(u,e("#4c8f6a",{roughness:.5}),T,.28,.02,.05);w.scale.set(.5,.075,.075),w.rotation.z=.12;let N=R(.68,.2,.1,.3,.7);y(T,N,l,[-1.05,-.55,-.1,.3].map((L,P)=>["z",L,.02,.03*P,.1,1-P%2*.1]));let A=e("#3456d8",{roughness:.4,side:mn});y(T,R(.52,.1,.1,.3,.7),A,[-.85,-.3].map(L=>["z",L,.02,.12,.1,1]))},pistil(T,w,N){n(u,q("#ffe9b0"),T,0,.02,w*.5).scale.set(.025,.025,w*.5),y(T,f,q(N),Array.from({length:12},(L,P)=>["z",P*ln,.045,w*.55+P*w*.035,0,.024]))},stamens(T,w,N,A){y(T,f,q(A),Array.from({length:w},(P,F)=>["z",F/w*Nn,.1,N,0,.035]));let L=E("stam"+N,()=>{let P=new Yn(.008,.008,N,5);return P.rotateX(on/2),P.translate(0,0,N/2),P});y(T,L,q("#e9f2c0"),Array.from({length:w},(P,F)=>["z",F/w*Nn,.07,0,0,1]))},cup(T,w){let N=E("cup",()=>{let A=new es([[.05,0],[.09,.08],[.12,.17],[.17,.23]].map(L=>new ge(...L)),24);return A.rotateX(on/2),A});n(N,e(w,{side:mn,roughness:.55}),T,0,0,.02)},disc:(T,w,N)=>{n(u,q(N),T,0,0,.07).scale.set(w,w,w*.5)},dots(T,w,N,A,L=.045){y(T,f,A?q(A):l,Array.from({length:w},(P,F)=>["z",F*ln,N*Math.sqrt(F/w),.08,0,L]))},spikes(T,w,{geo:N,h:A,r:L,n:P,s:F}){I.blooms(T,w,z=>{y(z,N,l,Array.from({length:P},(te,O)=>{let J=O/P;return["y",O*ln,L*(1-J*.5),-A*.55+J*A,ni(1.25,.35,J),F*(1-J*.35)]})),n(u,c,z,0,-A*.08,0,!1).scale.set(L*.9,A*.5,L*.9)},0)},drops(T,w,N){for(let A=0;A<w;A++){let L=A/(w-1),P=i(T,{n:6,len:1.55-L*.5,r:.02,yaw:A*ln+.2,tilt:.2+L*.45,bend:.32,droop:.03,phase:A}),F=new we;F.scale.setScalar(1.05),P.tip.add(F),N(F)}},fruits(T,w,N,A,L,P,F,z=0){let Q=e(A,{roughness:.42}),te=e("#4d7a35");for(let O=0;O<w;O++){let J=O*ln+.3,ae=(O+.5)/w,ce=z?.35+ae*1:.15+ae*.75,oe=$n(J)*P,Re=Un(J)*P*(z?.95:1),Ve=n(u,Q,T,oe*(1-ae*.25),ce,Re*(1-ae*.25));Ve.scale.set(N*L[0],N*L[1],N*L[2]),N>.1&&n(F?new Pn(.07,.1,6,1,!0):f,F?Q:te,T,Ve.position.x,ce+(F?-N*1.15:N*L[1]*.97),Ve.position.z).scale.setScalar(F?1:.035)}},peppers(T,w){let N=new sr(.055,.24,6,10),A=N.attributes.position;for(let F=0;F<A.count;F++){let z=(A.getY(F)+.175)/.35;A.setX(F,A.getX(F)*(.35+z*.75)+.05*(1-z)*(1-z)),A.setZ(F,A.getZ(F)*(.35+z*.75))}N.computeVertexNormals();let L=[e("#e8291f",{roughness:.3}),e("#ff9a1f",{roughness:.3})],P=e("#3f8a3c");for(let F=0;F<w;F++){let z=F*ln+.2,Q=(F+.5)/w,te=.78-Q*.3,O=.4+Q*.95;n(N,L[F%4===3?1:0],T,$n(z)*te,O,Un(z)*te),n(f,P,T,$n(z)*te,O+.18,Un(z)*te).scale.set(.05,.035,.05)}},berries(T,w){let N=new Zn(1,18,14),A=N.attributes.position;for(let z=0;z<A.count;z++){let Q=A.getY(z),te=.75+.35*Q-.1*Q*Q;A.setX(z,A.getX(z)*te),A.setZ(z,A.getZ(z)*te)}N.computeVertexNormals();let L=e("#ee2c3c",{roughness:.4}),P=e("#ffe08a"),F=R(.12,.07,.8,.1,.7);for(let z=0;z<w;z++){let Q=[.95,1.5,2.6,-.95,-1.6,3.6][z],te=i(T,{n:6,len:1.25,r:.018,yaw:Q,tilt:.55,bend:.34,droop:.01,phase:z}),O=new we;O.rotation.x=on-.55-.34*5,te.tip.add(O),n(N,L,O,0,-.16,0).scale.set(.15,.19,.15),y(O,f,P,Array.from({length:22},(ae,ce)=>{let oe=ce/22;return["y",ce*ln,.15*Math.sqrt(1-(oe*1.7-.85)**2)*(1.02-oe*.55),-.02-oe*.27,0,.011]})),y(O,F,a,Array.from({length:6},(ae,ce)=>["y",ce/6*Nn,.01,.02,1.35,1]))}},opuntia(T){let w=E("pad",()=>{let Q=new Zn(1,26,20),te=Q.attributes.position;for(let O=0;O<te.count;O++){let J=te.getY(O);te.setXYZ(O,te.getX(O)*.38*(1+J*.16),(J+1)*.5,te.getZ(O)*.13)}return Q.computeVertexNormals(),Q}),N=e("#fff3cf"),A=E("thorn",()=>new Pn(.01,.1,4));r.push(T);let L=(Q,te,O,J,ae,ce,oe,Re)=>{let Ve=new we;Ve.position.set(te,O,J),Ve.rotation.set(0,ce,ae),Ve.scale.setScalar(oe),Q.add(Ve),n(w,h,Ve);let Ee=[],Ye=new en;for(let ye=0;ye<44;ye++){let j=ye%2?1:-1,me=ye*.618%1*1.5-.75,pe=ye*.382%1*1.6-.8,ze=Zo(0,1-me*me-pe*pe);Ye.position.set(me*.38*(1+pe*.16),(pe+1)*.5,j*.13*Math.sqrt(ze)),Ye.rotation.set(j*on/2+zr(-.4,.4),0,zr(-.4,.4)),Ye.updateMatrix(),Ee.push(Ye.matrix.clone())}if(m(Ve,A,N,Ee),Re){let ye=new we;ye.position.y=.98,Ve.add(ye),I.up(ye,R(.24,.17,.4,.1,.9),[[7,.55,.02,1],[5,.2,.02,.8]],"#f0702e")}return Ve},P=L(T,0,-.02,0,0,.1,1.15),F=L(P,-.27,.72,0,.62,.3,.82),z=L(P,.25,.8,0,-.5,-.3,.8,1);L(P,0,.96,.02,.05,.5,.74,1),L(F,-.12,.9,0,.35,0,.72,1),L(z,.22,.7,0,-.75,.4,.62),L(T,.42,-.03,.15,-.35,-.4,.62)},pearls(T){let w=h;for(let N=0;N<17;N++){let A=1+(Nn-2)*N/16,L=1+N*.618%1*.65,P=i(T,{n:7,len:L,r:.012,yaw:A,tilt:1.25,bend:.5,droop:.02,phase:N});P.stop=3,P.J[0].position.set(0,.07,.76),P.J.forEach((F,z)=>y(F,f,w,[0,1,2].map(Q=>["y",(z*3+Q)*ln,.055,L/7*Q/3,0,.062])))}y(T,f,w,Array.from({length:170},(N,A)=>{let L=Math.sqrt(A/170)*.88;return["y",A*ln,L,.1+(1-L*L)*.12+A%3*.035,0,.075]})),r.push(null)},stones(T){let w=E("stone",()=>{let L=new Zn(1,26,18,0,on),P=L.attributes.position;for(let F=0;F<P.count;F++){let z=P.getY(F);P.setY(F,z>.35?.35+(z-.35)*.35:z)}return L.computeVertexNormals(),L}),N=[["#b9a07c","#7d5f48"],["#a7b08a","#66704f"],["#c79a86","#8a5648"],["#9fb0a0","#5c7466"]];[[0,.05,.42,0],[-.52,.22,.31,1],[.5,.28,.33,2],[-.3,-.45,.3,3],[.36,-.42,.32,1],[.03,.62,.25,3],[-.7,-.18,.2,2],[.76,-.08,.2,0]].forEach(([L,P,F,z],Q)=>{let te=new we;te.position.set(L,.1+F*.25,P),te.rotation.y=Q*1.1,T.add(te);let O=e(N[z][0],{roughness:.75}),J=e(N[z][1],{roughness:.8});for(let ae of[0,1]){let ce=new we;ce.rotation.y=ae*on,te.add(ce),n(w,O,ce,0,0,F*.05).scale.set(F,F*1.1,F*.85),y(ce,f,J,Array.from({length:12},(oe,Re)=>{let Ve=Re*ln,Ee=Math.sqrt(Re/12);return["y",0,F*(.42+Un(Ve)*Ee*.28),F*.575,0,F*.055,0].map((Ye,ye)=>ye===1?$n(Ve)*Ee*.9:Ye)}))}if(Q===0||Q===2){let ae=new we;ae.position.y=F*.6,ae.rotation.x=-on/2+.75,te.rotation.y=0,te.add(ae),I.open(ae,{geo:R(.36,.075,.2,.1,.8),n:22,eye:"#ffd23f",er:.08})}});let A=[e("#d8cbb5"),e("#a89c8c"),e("#efe6d6")];for(let L=0;L<40;L++){let P=.35+Math.sqrt(L/40)*.5;n(f,A[L%3],T,$n(L*ln)*P,.07,Un(L*ln)*P,!1).scale.set(.06,.04,.055)}},candle(T){r.push(T);let w=(L,P)=>{let F=new sr(L,P,10,48,1),z=F.attributes.position;for(let Q=0;Q<z.count;Q++){let te=Math.atan2(z.getZ(Q),z.getX(Q)),O=1-.34*Math.abs($n(te*2));z.setX(Q,z.getX(Q)*O),z.setZ(Q,z.getZ(Q)*O)}return F.computeVertexNormals(),F},N=e("#6d4630"),A=R(.24,.13,.4,.1,.85);for(let[L,P,F,z]of[[0,0,2.1,.23],[-.4,.1,1.5,.18],[.4,.05,1.25,.18],[.12,.42,.75,.15],[-.2,-.35,1.75,.17]]){n(w(z,F-z*2),h,T,L,F/2,P);let Q=[];for(let J=0;J<4;J++)for(let ae=.2;ae<F-.1;ae+=.17)Q.push(["y",J*on/2,z*.98,ae,on/2,.9]);D(T,E("thorn2",()=>new Pn(.014,.1,5)),N,Q).position.set(L,0,P),D(T,A,o,Array.from({length:8},(J,ae)=>["y",ae*ln,z*.55,F-.12-ae%3*.1,.75,1])).position.set(L,0,P)}}},W={},q=T=>W[T]||=e(T,{roughness:.7}),V=T=>{let w=Math.atan2($n(T),Un(T));return Zo(-1,_m(1,w))};return I}var{sin:Ge,cos:Ht,PI:et,min:bi,max:Di,random:Xs,sqrt:Fh,asin:tv,exp:ii}=Math,Tn=n=>new yt(n),Ne=(n,e)=>n+Xs()*(e-n),$o=n=>n*n*(3-2*n),Fn=(n,e=0,t=1)=>bi(t,Di(e,n)),nv={morning:{wall:"#e0c4aa",top:"#e8b698",bot:"#faeedb",hill:"#acbd97",wood:"#ab7f5a",hemi:"#fff1e2",gnd:"#d9a98a",key:"#ffd9a8",ki:2.5,hi:1.25,env:.4},day:{wall:"#a9bcae",top:"#8dbcd6",bot:"#edf3ee",hill:"#9dbb92",wood:"#a67c58",hemi:"#ffffff",gnd:"#b7c9b8",key:"#fff3da",ki:2.5,hi:1.15,env:.42},evening:{wall:"#c79a86",top:"#5b3f86",bot:"#ff9f6b",hill:"#7c6a78",wood:"#8d6248",hemi:"#ffd0c0",gnd:"#8a5a62",key:"#ffa877",ki:2.3,hi:1,env:.3},night:{wall:"#2f3d5e",top:"#0b1433",bot:"#3a4f92",hill:"#24365f",wood:"#4c4250",hemi:"#8fa4ea",gnd:"#2b2d55",key:"#b9c8ff",ki:1.25,hi:.85,env:.14}};function di(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"),n,e);let s=new wr(i);return s.colorSpace=Xn,s.anisotropy=4,s}var Li=(n,e,t)=>di(256,256,(i,s,r)=>{let a=i.createLinearGradient(0,r,0,0);a.addColorStop(0,n),a.addColorStop(1,e),i.fillStyle=a,i.fillRect(0,0,s,r),i.strokeStyle=t,i.lineCap="round",i.lineWidth=8,i.beginPath(),i.moveTo(s/2,r),i.lineTo(s/2,14),i.stroke(),i.lineWidth=4;for(let o=0;o<6;o++)for(let l of[-1,1]){let c=r*(.9-o*.14);i.beginPath(),i.moveTo(s/2,c),i.quadraticCurveTo(s/2+l*50,c-18,s/2+l*112,c-62),i.stroke()}}),iv=()=>di(512,256,(n,e,t)=>{n.fillStyle="#fff",n.fillRect(0,0,e,t);for(let i=0;i<60;i++){let s=Xs()*t;n.strokeStyle=`rgba(90,45,20,${Ne(.04,.16)})`,n.lineWidth=Ne(1,4),n.beginPath(),n.moveTo(0,s),n.bezierCurveTo(e*.3,s+Ne(-9,9),e*.6,s+Ne(-9,9),e,s),n.stroke()}}),sv=()=>di(128,128,(n,e)=>{let t=n.createRadialGradient(e/2,e/2,0,e/2,e/2,e/2);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.3,"rgba(255,255,255,.45)"),t.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=t,n.fillRect(0,0,e,e)}),jo=(n,e,t,i)=>{n.beginPath(),n.moveTo(e,t+i),n.bezierCurveTo(e-i*1.9,t-i*.1,e-i*.9,t-i*1.35,e,t-i*.4),n.bezierCurveTo(e+i*.9,t-i*1.35,e+i*1.9,t-i*.1,e,t+i),n.fill()},ss=(n,e,t,i)=>{n.beginPath();for(let s=0;s<10;s++){let r=s%2?i*.45:i,a=-et/2+s*et/5;n[s?"lineTo":"moveTo"](e+Ht(a)*r,t+Ge(a)*r)}n.fill()},Oh=(n,e,t,i,s)=>{n.save(),n.translate(e,t),n.rotate(s),n.beginPath(),n.moveTo(0,i),n.quadraticCurveTo(-i,0,0,-i),n.quadraticCurveTo(i,0,0,i),n.fill(),n.restore()},pi=(n,e,t,i)=>{n.beginPath(),n.arc(e,t,i,0,7),n.fill()},Rn=(n,e,t)=>()=>di(1024,288,(i,s,r)=>{i.fillStyle=n,i.fillRect(0,0,s,r),t(i,s,r),e&&(i.fillStyle=e,i.fillRect(0,0,s,72))}),Ko={dots:{tex:Rn("#f07f98","#fff3e2",(n,e)=>{n.fillStyle="#fff3e2";for(let t=0;t<4;t++)for(let i=0;i<16;i++)pi(n,(i+t%2/2)*e/16+1,100+t*52,12)})},stripes:{tex:Rn("#fff3e2","#2f9c8d",(n,e,t)=>{n.fillStyle="#5fc2b3";for(let i=0;i<16;i++)n.fillRect((i+.25)*e/16,0,e/32,t)})},melon:{tex:Rn("#8fd468","#ff6168",(n,e,t)=>{n.strokeStyle="#4c9f43",n.lineWidth=15,n.lineJoin="round";for(let i=0;i<12;i++){n.beginPath();for(let s=60,r=0;s<=t;s+=22,r++)n.lineTo((i+.5)*e/12+(r%2?9:-9),s);n.stroke()}n.fillStyle="#fff6e0",n.fillRect(0,70,e,14)})},rainbow:{tex:Rn("#fff",null,(n,e,t)=>["#ff6f6f","#ff9d4d","#ffd84f","#6fd08a","#5fb4f5","#a78bf0"].forEach((i,s)=>{n.fillStyle=i,n.fillRect(0,s*t/6,e,t/6+1)}))},orn:{tex:Rn("#cf6c42","#8f3b26",(n,e,t)=>{n.fillStyle="#f6dcae",n.fillRect(0,76,e,6),n.fillRect(0,226,e,6);for(let i=0;i<24;i++){let s=(i+.5)*e/24;for(let[r,a]of[[36,17],[256,17]])n.fillStyle="#f6dcae",n.beginPath(),n.moveTo(s,r-a),n.lineTo(s+a,r),n.lineTo(s,r+a),n.lineTo(s-a,r),n.fill(),n.fillStyle="#8f3b26",n.fillRect(s-2,r-9,4,18),n.fillRect(s-9,r-2,18,4)}})},marble:{rough:.18,tex:Rn("#f5f2ee","#e6bd62",(n,e,t)=>{for(let i=0;i<22;i++){n.strokeStyle=`rgba(120,122,140,${Ne(.18,.42)})`,n.lineWidth=Ne(1.5,7);let s=Ne(10,e-210),r=Ne(40,t-60);n.beginPath(),n.moveTo(s,r);for(let a=0;a<5;a++)s+=Ne(16,40),r+=Ne(4,26),n.lineTo(s,r);n.stroke()}})},stars:{tex:Rn("#8f7be0","#5f4bb8",(n,e)=>{n.fillStyle="#ffe27a";for(let t=0;t<34;t++)ss(n,16+t*(e-32)/33,100+[0,95,45,150,20,120,70][t%7],8+t%3*5)})},bee:{tex:Rn("#ffd254","#3a2a22",(n,e)=>{n.strokeStyle="#f2a51f",n.lineWidth=6;let t=26,i=e/24,s=39;for(let r=0;r<7;r++)for(let a=0;a<=24;a++){let o=(a+r%2/2)*i,l=78+r*s;n.beginPath();for(let c=0;c<6;c++){let h=et/6+c*et/3;n[c?"lineTo":"moveTo"](o+Ht(h)*t*.95,l+Ge(h)*t)}n.closePath(),n.stroke(),(a*5+r*3)%11===0&&(n.fillStyle="#f2a51f",n.fill())}for(let[r,a]of[[190,130],[330,220],[500,140],[690,210],[840,130]]){n.fillStyle="rgba(255,255,255,.95)";for(let o of[-7,8])n.beginPath(),n.ellipse(r+o,a-15,8,13,o*.04,0,7),n.fill();n.save(),n.beginPath(),n.ellipse(r,a,21,14,0,0,7),n.clip(),n.fillStyle="#ffb91f",n.fillRect(r-22,a-15,44,30),n.fillStyle="#33241d";for(let o of[-21,-7,6])n.fillRect(r+o,a-15,7,30);n.restore()}})},crystal:{rough:.07,glow:.32,tex:Rn("#8fe4ff",null,(n,e,t)=>{let i=["#c9f6ff","#8fe6ff","#6fc6ff","#a9b6ff","#d3bcff","#e9fbff","#7fd8f5"],r=e/16,a=t/4,o=0;for(let l=0;l<4;l++)for(let c=-1;c<=16;c++)for(let h of[0,1]){let u=(c+l%2/2)*r,f=l*a;n.fillStyle=i[((c+16)%16*3+l*5+h*2+o++%1)%i.length],n.beginPath(),h?(n.moveTo(u,f+a),n.lineTo(u+r,f+a),n.lineTo(u+r/2,f)):(n.moveTo(u+r/2,f),n.lineTo(u+r*1.5,f),n.lineTo(u+r,f+a)),n.fill(),n.strokeStyle="rgba(255,255,255,.75)",n.lineWidth=2.5,n.stroke()}})},gold:{rough:.24,metal:.8,color:"#ffc94f"},silver:{rough:.2,metal:.85,color:"#dfe6ee"},rgold:{rough:.24,metal:.75,color:"#f5a898"},hearts:{tex:Rn("#fff0f2","#f2607f",(n,e)=>{for(let t=0;t<4;t++)for(let i=0;i<14;i++)n.fillStyle=(i+t)%3?"#f2607f":"#ffb1c2",jo(n,(i+t%2/2)*e/14+18,98+t*54,15)})},check:{tex:Rn("#fff6e6","#3b4a5a",(n,e)=>{n.fillStyle="#3b4a5a";let t=e/32;for(let i=0;i<8;i++)for(let s=0;s<32;s++)(s+i)%2&&n.fillRect(s*t,72+i*t,t,t)})},waves:{tex:Rn("#dff4ff","#2f8fd1",(n,e,t)=>{["#8fd0f5","#4fb0ea","#2f8fd1","#1f6fb5"].forEach((i,s)=>{n.fillStyle=i,n.beginPath(),n.moveTo(0,t);for(let r=0;r<=e;r+=8)n.lineTo(r,112+s*52+Ge(r/e*et*2*12+s*1.6)*13);n.lineTo(e,t),n.fill()})})},straw:{tex:Rn("#f0465a","#4fae57",(n,e)=>{n.fillStyle="#ffe08a";for(let t=0;t<5;t++)for(let i=0;i<18;i++)n.beginPath(),n.ellipse((i+t%2/2)*e/18+6,98+t*44,5,9,0,0,7),n.fill()})},cow:{tex:Rn("#ffffff","#f7a8b8",(n,e)=>{n.fillStyle="#33302f";for(let[t,i,s,r,a]of[[70,130,52,36,.4],[210,220,60,34,-.3],[330,120,40,44,.2],[460,200,62,38,.5],[610,130,46,34,-.5],[720,236,58,32,.2],[850,140,56,40,-.2],[960,230,40,30,.6]])n.beginPath(),n.ellipse(t/1024*e,i,s,r,a,0,7),n.fill(),n.beginPath(),n.ellipse(t/1024*e+s*.6,i+r*.5,s*.5,r*.55,a,0,7),n.fill()})},daisy:{tex:Rn("#7cc3e8","#fff6dc",(n,e)=>{for(let t=0;t<3;t++)for(let i=0;i<11;i++){let s=(i+t%2/2)*e/11+24,r=108+t*70;n.fillStyle="#fff";for(let a=0;a<8;a++)n.beginPath(),n.ellipse(s+Ht(a*et/4)*16,r+Ge(a*et/4)*16,12,6.5,a*et/4,0,7),n.fill();n.fillStyle="#ffc93a",pi(n,s,r,9)}})},terra:{tex:Rn("#f7efe4","#e8dccb",(n,e)=>{let t=["#e0785a","#3f7f77","#f0b84f","#8a6fb0","#2f4858","#f09aa8"];for(let i=0;i<120;i++){n.fillStyle=t[i%6];let s=Ne(20,e-20),r=Ne(84,300),a=Ne(0,6),o=Ne(6,16);n.beginPath();for(let l=0;l<4;l++)n.lineTo(s+Ht(a+l*1.6)*o*Ne(.7,1.1),r+Ge(a+l*1.6)*o*Ne(.6,1));n.fill()}})},sky:{tex:Rn("#8fd0f7","#ffffff",(n,e)=>{n.fillStyle="#fff";for(let t=0;t<3;t++)for(let i=0;i<7;i++){let s=(i+t%2/2)*e/7+40,r=116+t*68;for(let[a,o,l]of[[-24,4,13],[-6,-5,19],[16,0,15],[30,6,9]])pi(n,s+a,r+o,l);n.fillRect(s-26,r+4,58,12)}})},leo:{tex:Rn("#eebc72","#3a2a22",(n,e)=>{for(let t=0;t<5;t++)for(let i=0;i<17;i++){let s=(i+t%2/2)*e/17+14+Ne(-6,6),r=98+t*45+Ne(-6,6);n.fillStyle="#c9843e",pi(n,s,r,10),n.strokeStyle="#3a2a22",n.lineWidth=7,n.lineCap="round";let a=Ne(0,6);n.beginPath(),n.arc(s,r,13,a,a+2),n.stroke(),n.beginPath(),n.arc(s,r,13,a+2.9,a+5),n.stroke()}})},frost:{tex:Rn("#4a7fc4","#eaf4ff",(n,e)=>{n.strokeStyle="#fff",n.lineCap="round";for(let t=0;t<3;t++)for(let i=0;i<12;i++){let s=(i+t%2/2)*e/12+20,r=110+t*70,a=17+(i+t)%2*7;n.lineWidth=4;for(let o=0;o<6;o++){let l=o*et/3,c=s+Ht(l)*a,h=r+Ge(l)*a;n.beginPath(),n.moveTo(s,r),n.lineTo(c,h);for(let u of[-.6,.6])n.moveTo(s+Ht(l)*a*.6,r+Ge(l)*a*.6),n.lineTo(s+Ht(l)*a*.6+Ht(l+u)*8,r+Ge(l)*a*.6+Ge(l+u)*8);n.stroke()}}})},dusk:{tex:Rn("#ff9a62","#5b3f86",(n,e,t)=>{let i=n.createLinearGradient(0,70,0,t);i.addColorStop(0,"#6a4a9c"),i.addColorStop(.5,"#f0708a"),i.addColorStop(1,"#ffc46b"),n.fillStyle=i,n.fillRect(0,70,e,t),n.fillStyle="#ffe9a8";for(let s=0;s<5;s++)pi(n,(s+.5)*e/5,236,26);n.fillStyle="#4a2f66";for(let s=0;s<20;s++)n.beginPath(),n.moveTo((s-.3)*e/20,t),n.lineTo((s+.5)*e/20,262-s%3*12),n.lineTo((s+1.3)*e/20,t),n.fill()})}},si=n=>()=>{let e=di(256,256,(t,i,s)=>{t.fillStyle="#e9e9e9",t.fillRect(0,0,i,s),n(t,i,s)});return e.wrapS=e.wrapT=Os,e.repeat.set(1.1,1.1),e},Cf={wflowers:si(n=>{for(let[e,t,i]of[[64,64,"#ffd3dc"],[192,192,"#fff"]]){n.fillStyle=i;for(let s=0;s<6;s++)pi(n,e+Ht(s*et/3)*22,t+Ge(s*et/3)*22,14);n.fillStyle="#ffcf5a",pi(n,e,t,12)}}),wstripes:si((n,e,t)=>{n.fillStyle="#fff",n.fillRect(0,0,64,t),n.fillRect(128,0,64,t)}),wleaves:si(n=>{n.fillStyle="#9fcfa2",Oh(n,64,70,40,.6),Oh(n,192,198,40,-.6),n.fillStyle="#fff",Oh(n,192,66,24,-.5),Oh(n,64,194,24,.5)}),wdots:si(n=>{n.fillStyle="#fff";for(let[e,t]of[[32,32],[160,32],[96,96],[224,96],[32,160],[160,160],[96,224],[224,224]])pi(n,e,t,14)}),whearts:si(n=>{n.fillStyle="#ffb9c8",jo(n,64,64,26),jo(n,192,192,26),n.fillStyle="#fff",jo(n,192,64,15),jo(n,64,192,15)}),wcheck:si((n,e,t)=>{n.fillStyle="rgba(255,255,255,.6)";for(let i of[0,128])n.fillRect(i,0,64,t),n.fillRect(0,i,e,64)}),wbrick:si((n,e)=>{n.fillStyle="#f7f3ee",n.fillRect(0,0,e,e);for(let t=0;t<4;t++)for(let i=-1;i<2;i++){n.fillStyle=["#e3b9a4","#d9a992","#e8c4b1"][(i+t+3)%3];let s=i*128+t%2*64;n.beginPath(),n.roundRect(s+4,t*64+4,120,56,6),n.fill(),s+124>e&&(n.beginPath(),n.roundRect(s+4-e,t*64+4,120,56,6),n.fill())}}),wplank:si((n,e,t)=>{for(let i=0;i<4;i++){n.fillStyle=["#f4efe7","#e9e2d6","#f0eadf","#e5ddd0"][i],n.fillRect(i*64,0,64,t),n.fillStyle="rgba(90,60,40,.28)",n.fillRect(i*64,0,4,t),n.strokeStyle="rgba(120,85,55,.13)",n.lineWidth=3;for(let s=0;s<3;s++)n.beginPath(),n.moveTo(i*64+16+s*16,0),n.lineTo(i*64+16+s*16,t),n.stroke()}}),wcloud:si(n=>{n.fillStyle="#fff";for(let[e,t,i]of[[70,72,1],[190,196,1.15]]){for(let[s,r,a]of[[-30,6,15],[-8,-5,22],[18,0,18],[36,8,11]])pi(n,e+s*i,t+r*i,a*i);n.fillRect(e-30*i,t+6*i,66*i,15*i)}}),wwave:si((n,e)=>{n.lineWidth=13,n.strokeStyle="#fff";for(let t=0;t<4;t++){n.beginPath();for(let i=-8;i<=e+8;i+=4)n.lineTo(i,32+t*64+Ge(i/e*et*4)*14);n.stroke()}}),wpaw:si(n=>{for(let[e,t,i]of[[64,70,"#fff"],[192,198,"#f7c9a8"]]){n.fillStyle=i,n.beginPath(),n.ellipse(e,t+10,21,17,0,0,7),n.fill();for(let[s,r]of[[-26,-8],[-10,-23],[10,-23],[26,-8]])pi(n,e+s,t+r,9)}}),wrain:si((n,e)=>["#ffb3b3","#ffd9a3","#fff1a6","#b9e8bd","#b3d9fb","#d6c4f7"].forEach((t,i)=>{n.fillStyle=t,n.fillRect(i*e/6,0,e/6+1,e)})),wlemon:si(n=>{for(let[e,t,i]of[[68,68,.5],[190,194,-.6]])n.save(),n.translate(e,t),n.rotate(i),n.fillStyle="#ffd83f",n.beginPath(),n.ellipse(0,0,36,25,0,0,7),n.fill(),n.beginPath(),n.ellipse(36,0,9,7,0,0,7),n.fill(),n.fillStyle="#6fbf73",n.beginPath(),n.ellipse(-40,-14,18,8,.6,0,7),n.fill(),n.restore();n.fillStyle="#fff",pi(n,192,64,9),pi(n,64,192,9)}),whex:si((n,e)=>{n.strokeStyle="#fff",n.lineWidth=9;let t=e/4;for(let i=-1;i<4;i++)for(let s=-1;s<3;s++){let r=s*128+(i&1)*64+64,a=i*85.333+42.667;n.beginPath();for(let o=0;o<=6;o++)n.lineTo(r+Ge(o*et/3)*64,a+Ht(o*et/3)*56.9);n.stroke()}}),wmoon:si(n=>{n.fillStyle="#fff3b8";for(let[e,t]of[[64,64],[192,192]])n.beginPath(),n.arc(e,t,30,.9,5.4),n.quadraticCurveTo(e-14,t,e+Ht(.9)*30,t+Ge(.9)*30),n.fill();n.fillStyle="#fff",ss(n,192,64,14),ss(n,64,192,14),ss(n,128,128,8),ss(n,250,120,6)}),wstars:si(n=>{n.fillStyle="#ffe58f",ss(n,64,64,30),ss(n,192,192,30),n.fillStyle="#fff",ss(n,192,64,15),ss(n,64,192,15)})},Pf=(n="z")=>di(128,128,e=>{e.fillStyle="#fff",e.font="900 104px system-ui,sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText(n,64,58)});function ri(n,e,t,i,s=.8,r=8,a=14){let o=new In(1,1,r,a),l=o.attributes.position;for(let c=0;c<l.count;c++){let h=l.getX(c)*2,u=l.getY(c)+.5,f=e*.5*Math.pow(Ge(et*Math.pow(u,s)),.8)+.004,d=t*u,m=t?n*Ge(d)/t:n*u,x=t?n*(1-Ht(d))/t:0;l.setXYZ(c,h*f,m,x+i*h*h*f-.03*(1-Math.abs(h)))}return o.computeVertexNormals(),o}function rv(){let n=new xi;return n.moveTo(0,-.5),n.bezierCurveTo(-.9,.05,-.5,.65,0,.25),n.bezierCurveTo(.5,.65,.9,.05,0,-.5),n}function av(){let n=new xi;for(let e=0;e<10;e++){let t=e%2?.24:.52,i=et/2+e*et/5;n[e?"lineTo":"moveTo"](Ht(i)*t,Ge(i)*t)}return n}function Eb(n,{calm:e=!1}={}){let t=new Ah({canvas:n,antialias:!0,alpha:!0,powerPreference:"low-power"});t.setPixelRatio(bi(devicePixelRatio||1,2)),t.shadowMap.enabled=!0,t.shadowMap.type=Rr,t.toneMapping=Lo;let i=e?0:1,s=new tr,r=new qn(30,1,.1,120),a=new Da(t);s.environment=a.fromScene(new Nh,.04).texture,a.dispose();let o=(C,G={})=>new fi({color:C,roughness:.6,...G}),l=(C,G,ee,k=0,$=0,se=0,le=!0)=>{let Be=new pn(C,G);return Be.position.set(k,$,se),Be.castShadow=le,Be.receiveShadow=le,ee?.add(Be),Be},c=new Zn(1,24,18),h=new Zn(1,10,8),u=sv(),f=(C,G,ee,k,$=!0)=>{let se=new uo(new va({map:C,color:G,transparent:!0,depthWrite:!1,blending:$?Pr:fr}));return se.scale.setScalar(ee),k?.add(se),se},d=new Aa("#fff","#ccc",1);s.add(d);let m=new Ra("#fff",2);m.position.set(-4,8,7),m.target.position.set(0,1.5,0),s.add(m,m.target),m.castShadow=!0,m.shadow.mapSize.set(1024,1024),m.shadow.radius=5,m.shadow.bias=-6e-4,m.shadow.normalBias=.03,Object.assign(m.shadow.camera,{left:-4,right:4,top:5,bottom:-3,near:1,far:22});let x=new zs("#ffc27a",0,9,1.6);x.position.set(2.2,3.2,2.6),s.add(x);let p=new we;s.add(p);let g=o("#fff",{roughness:.95}),y=o("#fff",{map:iv(),roughness:.55}),D=o("#ffffff",{roughness:.45}),E=new we,R=new we;p.add(E,R);let v=null,_=()=>{let C=di(128,128,(G,ee)=>{G.fillStyle="#fff",G.fillRect(0,0,ee,ee),G.strokeStyle="#ee4058",G.lineWidth=23;for(let k=-2;k<4;k++)G.beginPath(),G.moveTo(k*64-20,ee+20),G.lineTo(k*64+ee+20,-20),G.stroke()});return C.wrapS=C.wrapT=Os,C.repeat.set(1.5,1.5),C},S,B=2.55,I=5.3;function W(C){E.traverse(le=>le.geometry?.dispose()),E.clear();let G=qo[C]||qo.arch,ee=G.pts(),k=new xi([[-30,-25],[30,-25],[30,30],[-30,30]].map(le=>new ge(...le)));k.holes.push(new Qi(ee)),l(new or(k),g,E,0,0,-2).castShadow=!1;let $=new xi(Yo(ee,.19));$.holes.push(new Qi(Yo(ee,-.02)));let se=new ar($,{depth:.32,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:2});if(l(se,D,E,0,0,-2.12),G.sill&&l(new Cn(G.sill*2+.8,.16,.7),D,E,0,.24,-1.8),G.bars){let le=Math.max(...ee.map(Be=>Be.y));l(new Cn(.1,le-.3,.1),D,E,0,(le+.3)/2,-2),G.bars==="cross"&&l(new Cn(4.6,.1,.1),D,E,0,3.05,-2)}B=Math.max(...ee.map(le=>Math.abs(le.x)))+.25,I=Math.max(...ee.map(le=>le.y))+.25,v?.(ee)}function q(C){let G=Ph[C]||Ph[""];D.map=G.candy?S||=_():null,D.roughness=G.rough??.45,D.metalness=G.metal||0,D.needsUpdate=!0,V.set(G.color)}let V=Tn("#ffffff"),T=[],w={};function N(C,G=R){G.clear();let ee=fm[C];if(!ee)return;let k=o(ee[0],{roughness:.9,side:mn});ee[1]&&(k.color.set("#fff"),k.map=w[C]||=(()=>{let se=di(128,128,le=>{le.fillStyle=ee[0],le.fillRect(0,0,128,128),le.fillStyle=ee[1]==="dots"?"#fff":"#ffe27a";for(let[Be,Dt]of[[32,32],[96,96]])ee[1]==="dots"?pi(le,Be,Dt,13):ss(le,Be,Dt,17)});return se.wrapS=se.wrapT=Os,se.repeat.set(2.5,9),se})());for(let[se,le]of[[0,-1],[1,1]])l(T[se]||=dm(le),k,G,0,0,-1.42),l(c,o("#ffc94f",{roughness:.3,metalness:.5}),G,le*2.66,1.92,-1.3).scale.set(.36,.06,.13);let $=l(new Yn(.055,.055,6.4,12),o("#8c5a36",{roughness:.5}),G,0,5.52,-1.42);$.rotation.z=et/2;for(let se of[-1,1])l(c,$.material,G,se*3.2,5.52,-1.42).scale.setScalar(.12)}y.map.wrapS=y.map.wrapT=Os,y.map.repeat.set(5,1);let A=new we;s.add(A),l(new Cn(50,.3,5),y,A,0,-.15,.3);let L=o("#fff",{roughness:.8});l(new Cn(49.6,24,4.6),L,A,0,-12.3,.2);let P=new we;p.add(P);let F={a:{value:Tn("#fff")},b:{value:Tn("#fff")}};l(new In(40,22),new Gi({uniforms:F,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform vec3 a,b;varying vec2 v;void main(){gl_FragColor=vec4(mix(b,a,smoothstep(.36,.66,v.y)),1.);
#include <colorspace_fragment>
}`}),P,0,3,-14,!1);let z=o("#fff",{roughness:1}),Q=o("#fff",{roughness:1});l(c,Q,P,-3.4,-3.6,-11.5,!1).scale.set(6,4.6,1.5),l(c,z,P,3.2,-4.2,-10,!1).scale.set(6,4.7,1.5);let te=new we;s.add(te);{l(new Cn(12,.2,2.5),y,te,0,-.1,0);let C=o("#e9d5ad",{roughness:.9});for(let G of[-1,1])for(let ee of[-.9,.9]){let k=l(new Yn(.035,.035,12,8),C,te,G,5.8,ee);k.name="rope",k.userData.x=G}}te.visible=!1;let O=o("#fff",{roughness:1});for(let[C,G,ee,k]of[[1.2,.1,-9,.55],[2.1,.35,-9.2,.75],[-2.3,.55,-10.5,.6]])for(let $=0;$<3;$++)l(new Pn((.62-$*.14)*k,.8*k,12),O,P,C,G+$*.42*k,ee,!1);let J=new we;P.add(J),l(c,new En({color:"#ffd45e",toneMapped:!1}),J,0,0,0,!1).scale.setScalar(.62);let ae=f(u,"#ffcf70",4.2,J);ae.material.opacity=.65;let ce=new we;P.add(ce);let oe=new En({color:"#fff0c2",toneMapped:!1});l(c,oe,ce,0,0,0,!1).scale.setScalar(.52);for(let[C,G,ee]of[[-.16,.12,.12],[.14,-.1,.16],[.16,.24,.08]])l(c,new En({color:"#e6d39c",toneMapped:!1}),ce,C,G,.45,!1).scale.set(ee,ee,.04);f(u,"#aebfff",3.4,ce).material.opacity=.5;let Re=o("#fff",{roughness:1,transparent:!0}),Ve=[];for(let[C,G,ee,k]of[[-1.4,4.6,-8,.8],[2.2,3.7,-9,1],[-3.6,3.2,-10,1.1]]){let $=new we;for(let[se,le,Be]of[[-.7,0,.42],[-.2,.2,.58],[.42,.1,.48],[.85,-.04,.32]])l(c,Re,$,se,le,0,!1).scale.set(Be,Be*.85,Be*.7);$.position.set(C,G,ee),$.scale.setScalar(k),$.userData.x=C,Ve.push($),P.add($)}let Ee=(C,G,ee,k)=>{let $=new Float32Array(C*3);for(let Be=0;Be<C;Be++)$.set(G(),Be*3);let se=new an;se.setAttribute("position",new ei($,3));let le=new Tr(se,new ir({map:u,color:"#fff",size:ee,transparent:!0,opacity:k,depthWrite:!1}));return le.frustumCulled=!1,P.add(le),le},Ye=[Ee(45,()=>[Ne(-5,5),Ne(1.6,8),-13],.26,1),Ee(45,()=>[Ne(-5,5),Ne(1.6,8),-13],.2,1)],ye=new pn(new In(3.4,1.0625),new En({transparent:!0,depthWrite:!1,side:mn,toneMapped:!1}));ye.visible=!1,P.add(ye);let j={wait:7,t:-1,dir:1,y:3};function me(C,G){if(!fn.festive||!i||al){ye.visible=!1,j.t=-1,j.wait=Di(j.wait,5);return}if(j.t<0){if((j.wait-=C)>0)return;ye.material.map||(ye.material.map=mm(),ye.material.needsUpdate=!0),j.t=0,j.dir*=-1,j.y=Ne(2.7,3.3),ye.visible=!0}j.t+=C;let ee=j.t/13,k=j.dir,$=5.6;if(ee>=1){ye.visible=!1,j.t=-1,j.wait=Ne(30,60);return}ye.position.set(k*$*(ee*2-1),j.y+Ge(ee*et)*.75+Ge(j.t*2.2)*.05,-10.6),ye.scale.x=k,ye.rotation.z=k*(Ht(ee*et)*.16+Ge(j.t*2.2)*.02);let se=Math.floor(j.t*13)%Or,le=ye.material;le.map.offset.set(se%2/2,1-(Math.floor(se/2)+1)/(Or/2)),le.color.set(G?"#b9c4ee":"#ffffff")}let pe=Ee(190,()=>[Ne(-4.6,4.6),Ne(0,6),Ne(-7,-3)],.15,.95),ze=new we;p.add(ze);let Ie=["#ff4d4d","#ffc928","#3fd07f","#4aa3ff"].map(C=>new fi({color:C,emissive:C,emissiveIntensity:1,roughness:.3})),pt=new In(1,1),Je=["#ff3b3b","#ffb81c","#2fe07a","#3d9bff"].map(C=>new En({map:u,color:C,transparent:!0,depthWrite:!1,toneMapped:!1,blending:Pr})),At=Je.map(()=>new En({map:u,color:"#fff3d8",transparent:!0,depthWrite:!1,toneMapped:!1,blending:Pr})),Rt=[[],[],[],[]],Gt=o("#2b5a40");v=C=>{ze.traverse(k=>{k.geometry&&k.geometry!==h&&k.geometry!==pt&&k.geometry.dispose(),k.dispose?.()}),ze.clear(),Rt.forEach(k=>{k.length=0});let G=um(C,21).map(k=>new X(k.x,k.y,-1.68));G.forEach(({x:k,y:$},se)=>{l(h,Ie[se%4],ze,k,$-.1,-1.62,!1).scale.set(.085,.118,.085),Rt[se%4].push([k,$-.1])}),l(new vi(new ui(G),110,.014,6),Gt,ze,0,0,0,!1);let ee=new en;Rt.forEach((k,$)=>[[Je[$],1.15,-1.5],[At[$],.2,-1.46]].forEach(([se,le,Be])=>{let Dt=new hi(pt,se,k.length);k.forEach(([tn,ht],nn)=>{ee.position.set(tn,ht,Be),ee.scale.setScalar(le),ee.updateMatrix(),Dt.setMatrixAt(nn,ee.matrix)}),Dt.renderOrder=1,ze.add(Dt)}))},W("arch");let Z=ym({canvasTex:di,leafTex:Li,dot:pi}),yn={},Ct=[[0,0],[.58,0],[.66,.04],[.7,.12],[.92,1.12],[1.02,1.14],[1.07,1.2],[1.08,1.42],[1.04,1.5],[.96,1.5],[.92,1.44],[.9,1.3]].map(C=>new ge(...C)),qt=new es(new rr(Ct).getPoints(70),56);{let C=qt.attributes.position,G=qt.attributes.uv;for(let ee=0;ee<C.count;ee++)G.setY(ee,Fn(C.getY(ee)/1.5))}let Te=(C,G)=>{let ee=new es(new rr(C.map(se=>new ge(...se))).getPoints(70),72);G&&cn(ee,G);let k=ee.attributes.position,$=ee.attributes.uv;for(let se=0;se<k.count;se++)$.setY(se,Fn(k.getY(se)/1.5));ee.computeVertexNormals();{let se=ee.attributes.normal,le=71;for(let Be=0;Be<le;Be++){let Dt=72*le+Be,tn=se.getX(Be)+se.getX(Dt),ht=se.getY(Be)+se.getY(Dt),nn=se.getZ(Be)+se.getZ(Dt),Zt=Math.hypot(tn,ht,nn)||1;se.setXYZ(Be,tn/Zt,ht/Zt,nn/Zt),se.setXYZ(Dt,tn/Zt,ht/Zt,nn/Zt)}}return ee},cn=(C,G)=>{let ee=C.attributes.position;for(let k=0;k<ee.count;k++){let $=ee.getX(k),se=ee.getZ(k),le=G(Math.atan2($,se));ee.setX(k,$*le),ee.setZ(k,se*le)}return C},ot=C=>1/Math.pow(Math.pow(Math.abs(Ht(C)),7)+Math.pow(Math.abs(Ge(C)),7),1/7),mt=C=>{let G=((C+et/6)%(et/3)+et/3)%(et/3)-et/6;return .93/Ht(G)},U=(C,G=.06)=>[[C+G*.6,1.2],[C+G,1.42],[C+G*.5,1.5],[C-.06,1.5],[C-.1,1.44],[C-.12,1.3]],M={classic:()=>({g:qt,face:[.64,.835,.2,.82]}),round:()=>({g:Te([[0,0],[.45,0],[.62,.03],[.98,.32],[1.13,.72],[1.04,1.1],[.95,1.25],[1,1.4],[1,1.5],[.92,1.5],[.88,1.42],[.86,1.3]]),face:[.7,1.13,0,1.12],soil:.9}),square:()=>({g:Te([[0,0],[.7,0],[.78,.03],[.8,.12],[.9,1.08],[.92,1.16],[.98,1.2],[1,1.42],[.97,1.5],[.88,1.5],[.85,1.42],[.84,1.3]],ot),face:[.62,.86,.1,30],soil:.86,map:ot}),cup:()=>({g:Te([[0,0],[.72,0],[.84,.04],[.9,.16],[.94,.6],[.96,1.1],[.97,1.4],[.96,1.5],[.9,1.5],[.88,1.42],[.87,1.3]]),face:[.72,.945,.03,.94],soil:.89,add:(C,G)=>{let ee=l(new yi(.33,.09,14,36),C,G,1.12,.78,0);ee.scale.y=1.12}}),tall:()=>({g:Te([[0,0],[.56,0],[.64,.03],[.67,.12],[.75,1.1],[.76,1.18],[.81,1.22],[.83,1.42],[.81,1.5],[.74,1.5],[.71,1.42],[.7,1.3]]),face:[.68,.7,.08,.7],soil:.72}),hex:()=>({g:Te([[0,0],[.62,0],[.72,.03],[.76,.12],[.98,1.06],[1.02,1.14],[1.08,1.2],[1.1,1.42],[1.06,1.5],[.97,1.5],[.94,1.42],[.92,1.3]],mt),face:[.62,.84,.22,6],soil:.93,map:mt}),qvevri:()=>({g:Te([[0,0],[.28,0],[.42,.05],[.8,.42],[1.07,.85],[1.08,1.05],[.95,1.24],[.94,1.32],[1.04,1.4],[1.03,1.5],[.92,1.5],[.88,1.42],[.86,1.3]]),face:[.83,1.075,.12,1.06],soil:.9}),legs:()=>({g:Te([[0,.4],[.4,.4],[.68,.44],[.93,.66],[1,.95],[1,1.2],[1.01,1.42],[.98,1.5],[.91,1.5],[.88,1.42],[.87,1.3]]),face:[.93,1.01,.03,1],soil:.9,add:(C,G)=>{let ee=o("#c08a55",{roughness:.6});for(let k=0;k<4;k++){let $=et/4+k*et/2;l(new Yn(.085,.05,.62,14),ee,G,Ge($)*.68,.29,Ht($)*.68).rotation.set(Ht($)*-.16,0,Ge($)*.16)}}})},ne={},xe=C=>ne[C]||=M[M[C]?C:"classic"](),de={},Le=C=>{let G=xe(C);return G.map?de[C]||=cn(c.clone(),G.map):c},Ue={},ue=(C,G)=>Ue[G]||=C[G].tex?C[G].tex():C[G]();function fe(C,G){let ee=Ko[G];return C.map=ee?.tex?ue(Ko,G):null,C.roughness=ee?.rough??.38,C.metalness=ee?.metal??0,C.emissiveMap=ee?.glow?C.map:null,C.emissive.set(ee?.glow?"#ffffff":"#000000"),C.emissiveIntensity=ee?.glow||0,C.needsUpdate=!0,ee?ee.color||"#ffffff":G}let Ce=.82,Ze=C=>Ce-Fh(Di(.01,Ce*Ce-C*C)),H=o("#2a1c1a",{roughness:.22}),he=new En({color:"#fff"}),ve=new En({color:"#ff8f8f",transparent:!0,opacity:.55,depthWrite:!1}),Ae=o("#ff7d7d",{roughness:.5}),Fe=(C,G,ee,k=0)=>(C.position.set(G,ee,-Ze(G)+k),C.rotation.y=tv(G/Ce),C),Oe=(C,G=.03)=>l(new vi(new ui(C.map(([ee,k])=>new X(ee,k,-Ze(ee)+.02))),20,G,8),H,null,0,0,0,!1),st=(C,G,ee,k)=>Oe([[C-ee,G],[C-ee*.55,G+k*.75],[C,G+k],[C+ee*.55,G+k*.75],[C+ee,G]]),_e=(C,G,ee)=>di(64,64,(k,$,se)=>{let le=k.createLinearGradient(0,se,0,0);le.addColorStop(0,C),le.addColorStop(.5,G),le.addColorStop(1,ee),k.fillStyle=le,k.fillRect(0,0,$,se)}),St=(C,G,ee)=>di(128,512,(k,$,se)=>{k.fillStyle=C,k.fillRect(0,0,$,se);for(let le=0;le<se;le+=26){k.strokeStyle=G,k.lineWidth=Ne(5,13),k.beginPath(),k.moveTo(0,le+Ne(-6,6));for(let Be=0;Be<=$;Be+=16)k.lineTo(Be,le+Ne(-9,9));k.stroke()}k.fillStyle=ee,k.fillRect(0,0,17,se),k.fillRect($-17,0,17,se)}),je=(C,G)=>di(128,256,(ee,k,$)=>{let se=ee.createLinearGradient(0,$,0,0);se.addColorStop(0,G),se.addColorStop(1,C),ee.fillStyle=se,ee.fillRect(0,0,k,$),ee.fillStyle="rgba(255,255,255,.55)";for(let le=0;le<40;le++)ee.beginPath(),ee.ellipse(Ne(8,k-8),Ne(0,$),2.5,6,0,0,7),ee.fill()}),He={leafy:()=>[Li("#1f7f48","#3fb767","#8fdc95"),Li("#2f9a55","#6fd07a","#c4f2b4"),_e("#ff7fa6","#ffc2d3","#fff0f4")],snake:()=>[St("#2f8f57","#1c5f3c","#e8dc7a"),St("#3da867","#237247","#f2e78c"),hn("leafy")[2]],aloe:()=>[je("#4fb58d","#a5e0bd"),je("#6cc9a0","#c1edd0"),hn("leafy")[2]],orchid:()=>[Li("#1f7a48","#3da863","#6fc98a"),Li("#2a8d53","#55bb74","#8fdc9f"),_e("#c02f93","#ee8fd2","#fff2fb")],rose:()=>[Li("#1c6b40","#2f9455","#74c58b"),Li("#247a49","#3fa964","#8bd49d"),_e("#a80f2f","#e02a4b","#ff6f84")],tulip:()=>[Li("#2c8f5c","#5dbb7c","#9adbb0"),Li("#3a9d68","#74c98e","#b0e6c0"),_e("#ffc93f","#ff6a3d","#f0353f")]},wt={},hn=C=>wt[C]||=Jo[C]?Jo[C][0](Z):He[He[C]?C:"leafy"](),mi=(C,G,ee)=>di(256,256,(k,$,se)=>{let le=k.createLinearGradient(0,se,0,0);le.addColorStop(0,C),le.addColorStop(.5,G),le.addColorStop(1,ee),k.fillStyle=le,k.fillRect(0,0,$,se),k.strokeStyle="rgba(255,255,255,.6)",k.lineWidth=5,k.beginPath(),k.moveTo($/2,se),k.lineTo($/2,14),k.stroke(),k.lineWidth=2.5;for(let Be=0;Be<6;Be++)for(let Dt of[-1,1]){let tn=se*(.9-Be*.14);k.beginPath(),k.moveTo($/2,tn),k.quadraticCurveTo($/2+Dt*50,tn-18,$/2+Dt*112,tn-62),k.stroke()}k.fillStyle="#fff";for(let Be=0;Be<46;Be++)Be%5?pi(k,Ne(0,$),Ne(0,se),Ne(1,3)):ss(k,Ne(20,$-20),Ne(10,se-10),Ne(6,11))}),Qo={sakura:{a:()=>Li("#dc4f86","#ff9dc0","#ffd9e6"),b:()=>Li("#f27fa9","#ffc4d8","#ffffff"),petal:"#ffc0da",cact:"#f58bb2",stem:"#a8607a",glow:.16},golden:{a:()=>Li("#d18c0c","#ffd75a","#fff6c8"),b:()=>Li("#e8a823","#ffe88f","#ffffff"),petal:"#ffdb70",cact:"#f5b930",stem:"#c98f1d",metal:.35,rough:.26,glow:.3},galaxy:{a:()=>mi("#3a1b9c","#5b45f0","#2fc8f5"),b:()=>mi("#7a1fb0","#d048e8","#ff8fd0"),petal:"#c9a6ff",cact:"#7657f0",stem:"#6a4fe0",rough:.3,glow:.55,hue:1}},za={},Bh=new In(3.6,3),el=new To(.86,1.02,48),tl=new En({color:"#fff3c4",transparent:!0,opacity:.9,depthWrite:!1}),Ts=()=>fn.sel,Hr=new Ot,Ha=new Ot,nl=new Ot,xr=new Yn(.92,1,1.05,9);xr.translate(0,.5,0);let Gr=new we,qs=new en;Gr.add(qs);function rs(){let C=new we,G=new we;C.add(G);let ee=new vs({color:"#ee7b48",roughness:.38,clearcoat:.5,clearcoatRoughness:.3}),k=new we;G.add(k);let $=o("#4a2c1d",{roughness:1}),se=l(c,$,G,0,1.3,0);se.scale.set(.93,.14,.93);for(let Me=0;Me<16;Me++){let nt=Ne(0,7),Ke=Ne(.35,.82),dt=Ne(.03,.07);l(h,$,G,Ht(nt)*Ke,1.41-Ke*Ke*.06,Ge(nt)*Ke,!1).scale.set(dt,dt*.7,dt)}let le,Be={},Dt=[],tn=[],ht="";function nn(Me){ht=Me;let nt=xe(Me),[Ke,dt,ut,ct]=nt.face;k.clear(),l(nt.g,ee,k),nt.add?.(ee,k),se.geometry=Le(Me);let gt=nt.soil||.93;se.scale.set(gt,.14,gt),le&&G.remove(le),le=new we,le.position.set(0,Ke,dt),le.rotation.x=ut,G.add(le),Dt=[],tn=[],Ce=ct;let it=(tt,Qe,Mt,Et,Ft)=>{let Tt=new we;Fe(Tt,Qe,Mt),Ft&&l(c,o("#fff",{roughness:.25}),Tt,0,0,0,!1).scale.set(Et*1.55,Et*1.55,.05);let Xt=new we;Tt.add(Xt),l(c,H,Xt,0,0,Ft?.04:0,!1).scale.set(Et,Et*1.12,.06),l(c,he,Xt,Et*.32,Et*.42,.055+(Ft?.04:0),!1).scale.set(Et*.3,Et*.3,.02),l(c,he,Xt,-Et*.3,-Et*.35,.055+(Ft?.04:0),!1).scale.set(Et*.14,Et*.14,.015),Dt.push(Xt),tn.push(Tt),tt.add(Tt)},Wt=tt=>{let Qe=new we;return tt(Qe),Qe.visible=!1,le.add(Qe),Qe};Be={ok:Wt(tt=>{it(tt,-.29,.06,.088),it(tt,.29,.06,.088),tt.add(st(0,-.09,.12,-.09))}),happy:Wt(tt=>{tt.add(st(-.29,.02,.1,.11),st(.29,.02,.1,.11)),tt.add(st(0,-.08,.17,-.13))}),thirsty:Wt(tt=>{it(tt,-.29,.03,.08),it(tt,.29,.03,.08),tt.add(st(0,-.22,.13,.09),Oe([[-.4,.16],[-.3,.22],[-.2,.25]],.024),Oe([[.4,.16],[.3,.22],[.2,.25]],.024))}),wet:Wt(tt=>{it(tt,-.29,.06,.07,1),it(tt,.29,.06,.07,1),tt.add(Oe([[-.17,-.17],[-.1,-.12],[-.03,-.18],[.04,-.12],[.11,-.18],[.17,-.13]]))}),sleep:Wt(tt=>{tt.add(st(-.29,.06,.1,-.07),st(.29,.06,.1,-.07)),l(c,H,tt,0,-.13,.02,!1).scale.set(.045,.055,.03)})}}let Zt=l(c,o("#8fdcff",{roughness:.1,transparent:!0,opacity:.9}),G,.72,.98,.72,!1);Zt.scale.set(.05,.075,.05);let be=o("#3c8f4e"),xt=Tn("#a78b45"),sn=Tn("#3c8f4e"),Wi=()=>{let Me=o("#fff",{map:hn("leafy")[0],side:mn,roughness:.48});return Me.userData.base=Tn("#ffffff"),Me},Mn=Wi(),bn=Wi(),Xi=Wi(),Xh=[],Js=o("#49b06a",{roughness:.65});Js.userData.base=Tn("#49b06a");let Wf=[],Xf=[],dl=[],Bm=Me=>{let nt=new Map,Ke=Me.userData.batch=[];for(let[dt,ut,ct,gt]of dl){let it=ut.uuid+ct.uuid;nt.has(it)||nt.set(it,{geo:ut,m:ct,n:0,parts:[]});let Wt=nt.get(it);Wt.parts.push([dt,gt]),Wt.n+=gt.length}for(let{geo:dt,m:ut,n:ct,parts:gt}of nt.values()){let it=new hi(dt,ut,ct);it.castShadow=it.receiveShadow=!0,it.frustumCulled=!1,Me.add(it),Ke.push([it,gt])}dl=[]},zm=Me=>{Me.updateWorldMatrix(!0,!0),Hr.copy(Me.matrixWorld).invert();for(let[nt,Ke]of Me.userData.batch){let dt=0,ut=nt.instanceMatrix.array;for(let[ct,gt]of Ke){Ha.multiplyMatrices(Hr,ct.matrixWorld);for(let it of gt)nl.multiplyMatrices(Ha,it).toArray(ut,16*dt++)}nt.instanceMatrix.needsUpdate=!0}};function Yr(Me,{n:nt=6,len:Ke=1.2,r:dt=.045,yaw:ut=0,tilt:ct=.1,bend:gt=.06,droop:it=.2,phase:Wt=0,mat:tt=null}){let Qe=new we;Qe.rotation.y=ut,Me.add(Qe);let Mt=Qe,Et=[],Ft=Ke/nt;for(let Se=0;Se<nt;Se++){let Ut=new we;Se&&(Ut.position.y=Ft),Mt.add(Ut);let Wn=dt*(1-Se/nt*.45);dl.push([Ut,xr,tt||be,[new Ot().makeScale(Wn,Ft,Wn)]]),Et.push(Ut),Mt=Ut}let Tt=new we;Tt.position.y=Ft,Mt.add(Tt);let Xt={J:Et,tip:Tt,tilt:ct,bend:gt,droop:it,phase:Wt};return Wf.push(Xt),Xt}let Cs={},Ps={};Cs.leafy=Me=>{let nt=ri(1.25,1.12,.55,.16),Ke=ri(1.1,.98,.6,.16);[[0,.02,1.55,1],[2.2,.1,1.4,0],[4.1,.1,1.42,1],[1.15,.32,1.12,0],[5.15,.32,1.1,0],[3.2,.3,1.2,1],[.25,.55,.78,1],[2.9,.55,.8,0],[1.75,.6,.72,1],[4.6,.58,.74,0]].forEach(([ut,ct,gt,it],Wt)=>{let tt=Yr(Me,{len:gt,yaw:ut,tilt:ct,bend:.035,droop:Ht(ut)>.8?.07:.2,phase:Wt*1.7});tt.J[0].position.set(0,0,.12);let Qe=l(gt>1.2?nt:Ke,it?Mn:bn,tt.tip);Qe.rotation.x=.25,Qe.scale.setScalar(gt<.85?.82:1),tt.leaf=Qe,tt.leafDroop=.75;let Mt=Math.atan2(Ge(ut),Ht(ut));Qe.rotation.y=-(Mt>et/2?Mt-et:Mt<-et/2?Mt+et:Mt)*.8})},Cs.flower=Me=>{let nt=ri(.56,.3,-.5,.12,.62),Ke=ri(.8,.4,.7,.18),dt=o("#f7b52c",{roughness:.8}),ut=o("#d98a17",{roughness:.9}),ct=(gt,it,Wt,tt,Qe,Mt)=>{let Et=Yr(Me,{n:8,len:it,r:.05,yaw:gt,tilt:tt,bend:.015,droop:.13,phase:Qe}),Ft=new we;Ft.scale.setScalar(Wt),Et.tip.add(Ft),Et.head=Ft,Et.headYaw=-gt;for(let Tt=0;Tt<2;Tt++)for(let Xt=0;Xt<12;Xt++){let Se=new we;Se.rotation.z=(Xt+Tt*.5)/12*et*2;let Ut=l(nt,Xi,Se,0,.17,Tt*-.05);Ut.rotation.x=.12+Tt*-.12,Ft.add(Se)}l(c,dt,Ft,0,0,.05).scale.set(.25,.25,.13);for(let Tt=0;Tt<26;Tt++){let Xt=.21*Fh(Tt/26),Se=Tt*2.4;l(h,ut,Ft,Ht(Se)*Xt,Ge(Se)*Xt,.05+.13*Fh(Di(0,1-Xt*Xt/.0625)),!1).scale.setScalar(.02)}Mt.forEach(([Tt,Xt])=>{let Se=new we;Se.rotation.y=Xt,Et.J[Tt].add(Se);let Ut=l(Ke,bn,Se);Ut.rotation.x=.85,(Et.side||=[]).push(Ut)})};ct(0,2.05,1.15,.02,0,[[1,1.6],[2,-1.6],[4,1.2]]),ct(2,1.35,.72,.3,2,[[1,0]]),ct(-2,1.1,.62,.36,4,[[1,0]])},Cs.cactus=Me=>{let ut=l(((Qe,Mt,Et)=>{let Ft=new sr(Qe,Mt,14,72,1),Tt=Ft.attributes.position;for(let Xt=0;Xt<Tt.count;Xt++){let Se=Tt.getX(Xt),Ut=Tt.getZ(Xt),Wn=Math.atan2(Ut,Se),vl=1+.075*Ht(Wn*Et);Tt.setX(Xt,Se*vl),Tt.setZ(Xt,Ut*vl)}return Ft.computeVertexNormals(),Ft})(.56,1.166,10),Js,Me,0,.995,0);ut.name="b";let ct=o("#fff6da",{roughness:.5}),gt=new hi(new Pn(.016,.19,5),ct,210),it=new en,Wt=0;for(let Qe=0;Qe<10;Qe++)for(let Mt=0;Mt<7;Mt++)for(let Et of[-.35,0,.35]){let Ft=Qe/10*et*2,Tt=.2+Mt*.25,Xt=1.95-.56*.7+.02,Se=(Tt>Xt?Fh(Di(.02,.56*.56-(Tt-Xt)**2)):.56)*1.07;it.position.set(Ht(Ft)*Se,Tt,Ge(Ft)*Se),it.lookAt(Ht(Ft+Et)*9,Tt+(Tt>Xt?6:.8),Ge(Ft+Et)*9),it.rotateX(et/2),it.updateMatrix(),gt.setMatrixAt(Wt++,it.matrix)}Me.add(gt);for(let[Qe,Mt,Et]of[[-1,.72,.62],[1,1.02,.5]]){let Ft=new ui([[Qe*.35,Mt,0],[Qe*.8,Mt,.02],[Qe*.98,Mt+.2,.03],[Qe*.99,Mt+Et,.03]].map(Tt=>new X(...Tt)));l(new vi(Ft,24,.19,16),Js,Me),l(c,Js,Me,Qe*.99,Mt+Et,.03).scale.setScalar(.19)}let tt=ri(.34,.2,.7,.1,.7);for(let Qe=0;Qe<2;Qe++)for(let Mt=0;Mt<9;Mt++){let Et=new we;Et.position.set(.1,1.95+.16,.1),Et.rotation.set(.12,(Mt+Qe/2)/9*et*2,0);let Ft=l(tt,Xi,Et);Ft.rotation.x=Qe?.35:.85,Me.add(Et)}l(c,o("#ffd34d"),Me,.1,1.95+.2,.1).scale.setScalar(.075)};let pl=(Me,nt,Ke,dt,ut,ct,gt,it)=>{let Wt=new we;Wt.rotation.y=dt,Wt.position.set(Ge(dt)*ct,0,Ht(dt)*ct),Me.add(Wt);let tt=l(nt,Ke,Wt);tt.scale.set(gt,gt,gt),Xh.push({l:tt,tilt:ut,dr:it,ph:dt*3})};Cs.snake=Me=>{let nt=ri(2.15,.46,.1,.42,.42);[[0,.02,.06,1],[1.9,.1,.22,.86],[4.2,.1,.22,.9],[.7,.16,.34,.7],[5.5,.16,.34,.74],[3.1,.12,.26,.95],[2.6,.24,.44,.52],[.1,.2,.46,.55],[4.8,.22,.44,.6]].forEach(([Ke,dt,ut,ct],gt)=>pl(Me,nt,gt%3?Mn:bn,Ke,dt,ut,ct,.42))},Cs.aloe=Me=>{let nt=ri(1.55,.42,-.35,.75,.34);for(let Ke=0;Ke<3;Ke++)for(let dt=0;dt<[8,6,4][Ke];dt++)pl(Me,nt,(dt+Ke)%2?Mn:bn,dt/[8,6,4][Ke]*et*2+Ke*.5+.2,[.95,.58,.22][Ke],[.2,.12,.05][Ke],[.9,1,.95][Ke],[.35,.4,.4][Ke])},Cs.orchid=Me=>{let nt=ri(1.15,.5,.9,.2,.6),Ke=ri(.36,.34,.25,.12,.8),dt=o("#ffcf4a",{roughness:.5});[.5,1.9,4.4,5.8,3.1].forEach((ct,gt)=>pl(Me,nt,gt%2?Mn:bn,ct,.75,.12,.95,.5));let ut=(ct,gt,it,Wt)=>{let tt=new we;tt.rotation.set(-it,-gt,0,"YXZ"),tt.position.set(0,.1,.12),tt.scale.setScalar(Wt),ct.add(tt);for(let Qe=0;Qe<5;Qe++){let Mt=new we;Mt.rotation.z=Qe/5*et*2,l(Ke,Xi,Mt,0,.03,Qe%2?.03:0).scale.setScalar(Qe===1||Qe===4?1.15:.95),tt.add(Mt)}l(c,dt,tt,0,-.05,.08).scale.set(.07,.09,.07),(Me.userData.heads||=[]).push(tt)};for(let[ct,gt,it,Wt]of[[.9,2.35,.06,0],[-1.1,1.95,.1,2]]){let tt=Yr(Me,{n:9,len:gt,r:.035,yaw:ct,tilt:it,bend:.085,droop:.09,phase:Wt});for(let Qe of[4,5,6,7,8])ut(tt.J[Qe],ct,it+.085*Qe,.8-Qe*.035)}},Cs.rose=Me=>{let nt=ri(.4,.44,-1.1,.34,.85),Ke=ri(.52,.36,.6,.16,.8);[[0,1.75,.02,1.1],[1.9,1.35,.3,.9],[-1.9,1.25,.32,.9],[.5,.95,.42,.72],[3.3,1.5,.24,.85]].forEach(([ut,ct,gt,it],Wt)=>{let tt=Yr(Me,{n:6,len:ct,r:.042,yaw:ut,tilt:gt,bend:.02,droop:.17,phase:Wt*1.3}),Qe=new we;Qe.scale.setScalar(it),Qe.rotation.x=.3,tt.tip.add(Qe);for(let[Mt,Et,Ft,Tt,Xt]of[[5,1,.08,1,0],[5,.68,.07,.95,.6],[4,.36,.05,.85,.2],[3,.08,.03,.72,.8]])for(let Se=0;Se<Mt;Se++){let Ut=new we;Ut.rotation.y=Se/Mt*et*2+Xt;let Wn=l(nt,Xi,Ut,0,0,Ft);Wn.rotation.x=Et,Wn.scale.setScalar(Tt),Qe.add(Ut)}for(let[Mt,Et]of[[1,1.4],[2,-1.5],[3,1.1],[4,-1]]){let Ft=new we;Ft.rotation.y=Et,tt.J[Mt].add(Ft);let Tt=l(Ke,Mt%2?Mn:bn,Ft);Tt.rotation.x=1,(tt.side||=[]).push(Tt)}})},Cs.tulip=Me=>{let nt=ri(.62,.46,-.95,.34,.72),Ke=ri(1.35,.36,.5,.4,.5);[[0,1.85,.02,1.1],[1.6,1.5,.22,.95],[-1.6,1.55,.22,.95],[2.7,1.7,.16,.95],[.5,1.15,.3,.85]].forEach(([dt,ut,ct,gt],it)=>{let Wt=Yr(Me,{n:6,len:ut,r:.045,yaw:dt,tilt:ct,bend:.02,droop:.2,phase:it*1.6}),tt=new we;tt.scale.setScalar(gt),Wt.tip.add(tt);for(let Qe=0;Qe<6;Qe++){let Mt=new we;Mt.rotation.y=Qe*et/3;let Et=l(nt,Xi,Mt,0,0,Qe%2?.05:.03);Et.rotation.x=Qe%2?.52:.44,tt.add(Mt)}}),[.7,2.3,3.9,5.3].forEach((dt,ut)=>pl(Me,Ke,ut%2?Mn:bn,dt,.3,.2,.95,.5))};let Hm,Gm=Me=>{if(!Ps[Me]){let nt=Ps[Me]=new we;Jo[Me]?Jo[Me][1](nt,Hm||=vm({mesh:l,std:o,leafGeo:ri,chain:Yr,blades:Xh,solids:Xf,A:Mn,B:bn,P:Xi,stemM:be,cactM:Js,sph:c,smallSph:h,geos:yn,push:(...Ke)=>dl.push(Ke)})):Cs[Me](nt),Bm(nt),nt.position.y=1.36,nt.visible=!1,G.add(nt)}return Ps[Me]},gn={kind:"leafy",mood:"ok",droop:0},at={droop:0,yaw:0,yawV:0,yawG:0,vel:0,lag:0,lagV:0,sq:0,sqV:0,hop:0},cs=new X,qf=new X,Vm=Ne(0,9),qh="",ml="",Yf=0,_i=null,gl=0,Zf=0,Jf=4+Ne(0,4),Yh=0,hs=!0,$s=null,kn=null,Zh="";function km(Me){[Mn,bn,Xi].forEach((Ke,dt)=>{Ke.userData.map=hn(gn.kind)[dt]}),Zh=Me,kn=Qo[Me]||null;let nt=kn&&(za[Me]||=[kn.a(),kn.b()]);[Mn,bn,Xi,Js].forEach((Ke,dt)=>{dt<3&&(Ke.map=nt&&dt<2?nt[dt]:Ke.userData.map),Ke.userData.base.set(dt===3?kn?.cact||"#49b06a":dt===2&&kn?kn.petal:"#ffffff"),Ke.metalness=kn?.metal||0,Ke.roughness=kn?.rough??(dt===3?.65:.48),Ke.emissiveMap=kn?.glow&&Ke.map?Ke.map:null,Ke.emissive.set(kn?.glow?dt===3?kn.cact:"#ffffff":"#000000"),Ke.emissiveIntensity=kn?.glow||0,Ke.color.copy(Ke.userData.base),Ke.needsUpdate=!0}),sn.set(kn?.stem||"#3c8f4e"),be.color.copy(sn)}let $f=new En({map:u,color:"#000",transparent:!0,opacity:.38,depthWrite:!1}),_l=l(Bh,$f,C,0,.006,.1,!1);_l.rotation.x=-et/2;let xl=l(el,tl,C,0,.012,0,!1);xl.rotation.x=-et/2;let Wm=Me=>{for(let nt in Be)Be[nt].visible=nt===Me;Yh=1},yl=(Me,nt)=>{i&&(_i={name:Me,dur:nt,t:0})},Kf={empty(){for(let Me in Ps)Ps[Me].visible=!1;xl.visible=_l.visible=!1},root:C,go:yl,at:cs,droop:()=>at.droop,hold(){gl=1.5},pick(){at.sqV=-5*(i||.3),yl("hop",.7)},goal(Me,nt){qf.set(Me,nt,0)},grab(){at.yawG=at.yaw},turn(Me){at.yawG+=Me*.012},drop(){(at.yaw>et||at.yaw<-et)&&(at.yaw=Math.atan2(Ge(at.yaw),Ht(at.yaw)))},poke(){at.sqV=-7*(i||.3),gn.mood!=="sleep"&&gn.mood!=="thirsty"&&(ai("heart",5,cs),yl(Xs()<.5?"hop":"wiggle",.8))},set(Me,nt){let Ke=Me.kind!==gn.kind||hs;if(Ke){gn.kind=Me.kind,Gm(Me.kind);for(let it in Ps)Ps[it].visible=it===Me.kind;hs||(at.sqV=5,ai("star",6,cs))}let dt=Me.shape||"classic",ut=dt!==ht;ut&&(nn(dt),hs||(at.sqV=6,ai("star",6,cs)));let ct=Me.pot||gm[Me.kind].pot;if(ct!==ml){let it=!Ko[ct]&&!Ko[ml];ml=ct,qh=fe(ee,ct),(hs||!it)&&ee.color.set(qh),hs||(at.sqV=4)}let gt=Me.skin||"";if(gt!==Zh||Ke){let it=gt!==Zh;km(gt),it&&($s&&C.remove($s),$s=Ys[gt]?Ys[gt]():null,$s&&C.add($s),hs||(at.sqV=5,ai("conf",26,cs)))}(Me.mood!==gn.mood||hs||ut)&&Wm(Me.mood),Me.droop<gn.droop&&nt&&(gl=1.5),hs&&(at.droop=Me.droop),gn.mood=Me.mood,gn.droop=Me.droop},frame(Me,nt,Ke,dt){let ut=nt+Vm;gl>0?gl-=Me:at.droop+=(gn.droop-at.droop)*(ls?1:1-ii(-Me*1.7));let ct=at.droop;be.color.copy(sn).lerp(xt,ct*.8);for(let Se of[Mn,bn,Xi,Js])Se.color.copy(Se.userData.base).lerp(Dm,ct*.85);if(kn?.hue)for(let Se of[Mn,bn,Xi])Se.userData.base.setHSL(ut*.05*(i||0)%1,.75,.84);if(kn?.glow)for(let Se of[Mn,bn,Xi,Js])Se.emissiveIntensity=kn.glow*(Ke?1.25:1)*(1-ct*.85);ee.emissiveMap&&(ee.emissiveIntensity=Ko[ml].glow*(Ke?1.6:1)*(1-Ui*.7)),$.color.set("#4a2c1d").lerp(Tn("#b98f66"),ct*.85);let gt=Ga&&gn.mood!=="sleep"?2.4:gn.mood==="happy"?1.7:gn.mood==="sleep"?.5:1;for(let Se of Wf)Se.J.forEach((Ut,Wn)=>{Ut.rotation.x=(Wn?Wn>Se.stop?.03:Se.bend:Se.tilt)+ct*Se.droop*(Wn?1:.6)+Ge(ut*1.3*gt+Se.phase+Wn*.45)*.012*gt*i,Ut.rotation.z=Ht(ut*1.05*gt+Se.phase+Wn*.4)*.014*gt*i+at.lag}),Se.leaf&&(Se.leaf.rotation.x=(Se.lt??.1)+ct*Se.leafDroop+Ge(ut*1.6+Se.phase)*.05*i),Se.head&&(Se.head.rotation.set((Se.hx??-.1)+ct*1.25+Ge(ut*1.1+Se.phase)*.05*i,Se.headYaw,Ge(ut*.9+Se.phase)*.06*i,"YXZ"),Se.side?.forEach((Ut,Wn)=>{Ut.rotation.x=.85+ct*1.05+Ge(ut*1.5+Wn)*.05*i}));for(let Se of Xh){let Ut=Se.tilt+ct*Se.dr+Ge(ut*1.4*gt+Se.ph)*.03*i+at.lag*.3;Se.l?Se.l.rotation.x=Ut:Se.sway?Se.sway.rotation.z=Ge(ut*1.2*gt+Se.ph)*.03*i+ct*.12+at.lag:Math.abs(Ut-(Se.was??9))>.002&&(Se.was=Ut,Se.list.forEach(([,Wn,vl,Xm,,qm],Ym)=>{Gr.rotation.y=Wn,qs.position.set(0,Xm,vl),qs.rotation.x=Ut,qs.scale.setScalar(qm),Gr.updateMatrixWorld(!0),Se.I.setMatrixAt(Ym,qs.matrixWorld)}),Se.I.instanceMatrix.needsUpdate=!0)}for(let Se of[Ps.cactus,...Xf])Se&&(Se.scale.set(1-ct*.16+Ge(ut*1.7)*.008*i,1-ct*.1,1-ct*.16),Se.rotation.z=ct*.16+Ge(ut*1.1)*.018*i);zm(Ps[gn.kind]),ee.color.lerp(Rs(qh),1-ii(-Me*5)),!_i&&!Ga&&i&&gn.mood!=="sleep"&&ut>Jf&&(Jf=ut+Ne(5,10),yl(gn.mood==="thirsty"?"sigh":["wiggle","hop","peek","peek"][Xs()*4|0],gn.mood==="thirsty"?1.6:1.1));let it=0,Wt=0,tt=0;if(_i){_i.t+=Me;let Se=_i.t/_i.dur;if(Se>=1)_i=null;else{let Ut=Ge(Se*et);_i.name==="hop"&&(it=Math.abs(Ge(Se*et*2))*.28*(1-Se*.4)),_i.name==="wiggle"&&(Wt=Ge(Se*et*4)*.09*Ut),_i.name==="spin"&&(tt=$o(Se)*et*2,it=Ut*.5),_i.name==="no"&&(tt=Ge(Se*et*5)*.3*Ut),_i.name==="peek"&&(tt=Ge(Se*et*2)*.35,Wt=Ge(Se*et*2)*.04),_i.name==="sigh"&&(at.sqV-=Me*3*Ut)}}if(Ga&&!_i){let Se=Ga()*et,Ut=gn.mood==="sleep"?.3:1;it=Math.abs(Ge(Se))*.17*Ut*Ut*i,Wt=Ge(Se)*.1*Ut*i,tt=Ge(Se/4)*.45*Ut*i,(Yf-=Me)<0&&(Yf=.55/Ut*kt.length,ai("note",1,cs))}at.hop>.03&&it<=.03&&(at.sqV-=2.4),at.hop=it,at.sqV+=(-at.sq*190-at.sqV*11)*Me,at.sq=Fn(at.sq+at.sqV*Me,-.25,.25);let Qe=Ge(ut*(gn.mood==="sleep"?1.3:2))*(gn.mood==="sleep"?.018:.009)*i,Mt=1+at.sq+Qe;G.scale.set(1-(at.sq+Qe)*.55,Mt,1-(at.sq+Qe)*.55);let Et=at.yaw;Vn?.p===Kf?(at.yaw+=(at.yawG-at.yaw)*(1-ii(-Me*16)),at.yawV=at.vel):(at.yawV+=-at.yaw*14*Me,at.yawV*=ii(-Me*4.5),at.yaw+=at.yawV*Me),Me&&(at.vel+=((at.yaw-Et)/Me-at.vel)*(1-ii(-Me*9))),at.lagV+=((Fn(at.vel*-.011,-.07,.07)-at.lag)*60-at.lagV*13)*Me,at.lag+=at.lagV*Me,cs.lerp(qf,ls||hs?1:1-ii(-Me*5)),hs=!1,C.position.set(cs.x,cs.y+it,0),C.rotation.set(0,at.yaw+tt,Wt),_l.position.y=.006-it,$f.opacity=(Ke?.5:.36)*(1-it),_l.scale.setScalar(1+it*.3);let Ft=ut%4.2,Tt=Ft<.16?Di(.08,Math.abs(Ft-.08)/.08):1;if(tn.forEach(Se=>{Se.scale.y=Tt}),Dt.forEach(Se=>{Se.position.set(Fn(As.x)*.03-Fn(-As.x)*.03,As.y*.03,0)}),Yh*=ii(-Me*9),le.scale.setScalar(.88+Yh*.1),Zt.visible=gn.mood==="thirsty",Zt.visible){let Se=ut*.55%1;Zt.position.y=1.02-Se*.55,Zt.position.z=.72-Se*.1,Zt.scale.set(.05*bi(1,Se*5),.075*bi(1,Se*5),.05),Zt.material.opacity=.9*(1-Se*Se)}$s&&($s.visible=gn.mood!=="thirsty",$s.userData.tick(ut));let Xt=kt.length>1;xl.visible=Xt&&dt===Ts(),xl.scale.setScalar(1+Ge(nt*2.4)*.03*i),gn.mood==="sleep"&&(Zf-=Me)<0&&(Zf=1.25*kt.length,ai("z",1,cs))}};return Kf}let as=new we;s.add(as);let os=new we;as.add(os);let il=o("#ff9a3d",{side:mn,roughness:.6}),sl=ri(.3,.26,.2,0,.6),zh=[-1,1].map(C=>{let G=new we;os.add(G);for(let[ee,k]of[[.7,1],[1.9,.72]]){let $=l(sl,il,G);$.rotation.z=-C*ee,$.scale.setScalar(k)}return G.userData.s=C,G});l(c,H,os).scale.set(.022,.1,.022);let Hh=C=>{let G=new we,ee=o(C,{side:mn,roughness:.5,emissive:C,emissiveIntensity:.35});return G.userData.w=[-1,1].map(k=>{let $=new we;G.add($);for(let[se,le]of[[.7,1],[1.9,.72]]){let Be=l(sl,ee,$);Be.rotation.z=-k*se,Be.scale.setScalar(le)}return $.userData.s=k,$}),l(c,H,G).scale.set(.022,.1,.022),G},Ys={flies:()=>{let C=new we,G=["#ff5f8f","#5aa9ff","#ffd23f","#a77bff","#4fd6a0","#ff8a4c"].map(ee=>{let k=Hh(ee);return C.add(k),k});return C.userData.tick=ee=>{C.visible=!al,G.forEach((k,$)=>{let se=ee*(.34+$*.035)*i+$*1.05;k.position.set(Ht(se)*(1.25+$%2*.25),2.1+$*.3+Ge(se*2.1+$)*.35,.55+Ge(se)*.95),k.rotation.set(.5,-se,Ge(se*2)*.2),k.scale.setScalar(.85+$%3*.12),k.userData.w.forEach(le=>{le.rotation.y=le.userData.s*(.15+Math.abs(Ge(ee*12*i+$))*1.05)})})},C},sakura:()=>{let C=new we,G=ri(.17,.13,.5,.1,.7),ee=o("#ffb3cf",{side:mn,roughness:.6,emissive:"#ff8fb8",emissiveIntensity:.2}),k=Array.from({length:26},()=>{let $=l(G,ee,C,0,0,0,!1);return $.userData={x:Ne(-1.7,1.7),z:Ne(-1,1.5),p:Xs(),v:Ne(.06,.11),s:Ne(1,3)},$});return C.userData.tick=$=>k.forEach(se=>{let le=se.userData,Be=($*le.v*(i||0)+le.p)%1;se.position.set(le.x+Ge($*.8+le.p*9)*.3,4.7*(1-Be)+.03,le.z),se.rotation.set($*le.s*i,$*le.s*.7*i+le.p*6,le.p*5),se.scale.setScalar(bi(1,Be*8,(1-Be)*8))}),C},golden:()=>{let C=new we,G=di(64,64,$=>{$.fillStyle="#fff",$.beginPath();for(let se=0;se<8;se++){let le=se*et/4,Be=se%2?5:31;$[se?"lineTo":"moveTo"](32+Ht(le)*Be,32+Ge(le)*Be)}$.fill()}),ee=Array.from({length:18},($,se)=>{let le=f(G,se%3?"#ffe9a0":"#ffffff",.2,C);return le.userData={a:Ne(0,7),r:Ne(.5,1.35),y:Ne(1.5,4),p:Xs()*6,s:Ne(.16,.34)},le}),k=f(u,"#ffc94a",4.6,C);return k.position.set(0,2.6,-1),k.material.opacity=.3,C.userData.tick=$=>ee.forEach(se=>{let le=se.userData,Be=Di(0,Ge($*1.5+le.p));se.position.set(Ht(le.a+$*.12)*le.r,le.y,Ge(le.a+$*.12)*le.r*.5+.75),se.scale.setScalar(.001+le.s*Be),se.material.rotation=$*.5+le.p}),C},galaxy:()=>{let C=new we,G=new we;C.add(G),G.position.set(0,2.7,0),G.rotation.set(.32,0,.22);let ee=Array.from({length:34},(se,le)=>{let Be=le%5===0,Dt=Be?l(un,Vt,G,0,0,0,!1):f(u,["#8fd8ff","#ff9be8","#fff3b0","#b9a0ff"][le%4],Ne(.1,.24),G);return Dt.userData={a:le/34*et*2,r:Ne(1.32,1.62),y:Ne(-.09,.09),big:Be},Be&&Dt.scale.setScalar(.15),Dt}),k=f(u,"#7a5cff",5.6,C),$=f(u,"#ff5fc8",3.6,C);return k.position.set(-.2,2.9,-1.2),$.position.set(.5,2.2,-1.1),C.userData.tick=se=>{ee.forEach(le=>{let Be=le.userData,Dt=Be.a+se*.42*(i||.05);le.position.set(Ht(Dt)*Be.r,Be.y+Ge(Dt*3)*.05,Ge(Dt)*Be.r),Be.big&&le.rotation.set(0,se*1.6+Be.a,0)}),k.material.opacity=.42+Ge(se*1.1)*.1,$.material.opacity=.3+Ge(se*1.4+2)*.1},C}},b={id:"",g:null},Y=C=>{b.g&&as.remove(b.g),b.id=C,b.g=Ys[C]?Ys[C]():null,b.g&&as.add(b.g)},re=new we;as.add(re);{l(c,o("#e8352e",{roughness:.25}),re,0,.05,0).scale.set(.13,.1,.105),l(c,H,re,.12,.045,0).scale.set(.055,.05,.06);for(let[C,G]of[[.02,.06],[-.06,.045],[.02,-.06],[-.06,-.045]])l(h,H,re,C,.125,G,!1).scale.set(.022,.014,.02)}let ie=Array.from({length:9},()=>{let C=f(u,"#ffe58a",.22,as);return C.userData={x:Ne(-1.9,1.9),y:Ne(.6,4),z:Ne(-1,1.6),p:Ne(0,9)},C}),K=new we;K.visible=!1;let De=new we;s.add(De),De.add(K);{let C=new vs({color:"#ff6b5e",roughness:.3,clearcoat:.7}),G=o("#ffd35a",{roughness:.4});l(new es([[0,0],[.46,0],[.5,.05],[.44,.72],[.4,.78],[.34,.78]].map($=>new ge(...$)),36),C,K,0,-.4,0),l(new vi(new ui([[-.38,-.22,0],[-.7,0,0],[-.98,.42,0]].map($=>new X(...$))),16,.075,12),C,K);let ee=l(new Yn(.17,.08,.14,20),G,K,-1.03,.48,0);ee.rotation.z=.75;let k=l(new yi(.36,.05,10,30,et*1.05),G,K,.36,.02,0);k.rotation.z=-et/2}let Xe=70,Pe=new hi(h,o("#7fd4ff",{roughness:.08,transparent:!0,opacity:.85}),Xe),ke=Array.from({length:Xe},()=>({life:0,p:new X,v:new X,s:0}));Pe.frustumCulled=!1,De.add(Pe);let rt=0,lt=[];function Nt(C){for(;lt.length<C;){let G=new we,ee=K.clone(),k=new hi(h,Pe.material,Xe);k.instanceMatrix=Pe.instanceMatrix,k.frustumCulled=!1,G.add(ee,k),G.userData.c=ee,s.add(G),lt.push(G)}lt.forEach((G,ee)=>{G.visible=ee<C})}let $e={depth:.14,bevelEnabled:!0,bevelSize:.05,bevelThickness:.05,bevelSegments:3},Pt=new ar(rv(),$e),un=new ar(av(),$e),Qt=new In(.5,.8),$t=Pf(),On=[Pf("\u266A"),Pf("\u266B")],qe=C=>C==="z"||C==="note",Gn=o("#ff4f74",{roughness:.3}),Vt=o("#ffcf3a",{roughness:.3,emissive:"#7a4d00",emissiveIntensity:.5}),ws=["#ff5c7a","#ffc93a","#45cf8a","#52a8ff","#b98bff"].map(C=>o(C,{side:mn})),Sn=[];function ai(C,G,ee){e&&(G=bi(G,3));for(let k=0;k<G;k++){let $=qe(C)?f(C==="z"?$t:On[Xs()*2|0],C==="z"?"#fff":["#ff5c8a","#7a5cff","#1f9d6b","#ff8a1f"][Xs()*4|0],.3,s,!1):l(C==="heart"?Pt:C==="star"?un:Qt,C==="heart"?Gn:C==="star"?Vt:ws[k%5],s,0,0,0,!1),se={o:$,type:C,t:0,life:qe(C)?3.2:C==="conf"?2.6:Ne(1.3,2),size:C==="note"?.5:C==="z"?.36:C==="conf"?.17:Ne(.18,.3),spin:Ne(-4,4),v:new X(Ne(-1.2,1.2),Ne(1,2.2),Ne(.2,.9))};if(C==="note"){let le=Xs()<.5?-1:1;$.position.set(le*Ne(.9,1.3),Ne(1,1.8),1),se.v.set(le*.12,.75,0)}else C==="z"?($.position.set(.75,1.25,1),se.v.set(.28,.62,0)):C==="conf"?($.position.set(Ne(-.4,.4),2.4,1),se.v.set(Ne(-2.6,2.6),Ne(2.5,5),Ne(0,1.6))):$.position.set(Ne(-.9,.9),Ne(1.4,2.6),Ne(.8,1.2));ee&&$.position.add(ee),$.scale.setScalar(.001),Sn.push(se)}}let ki=pm({std:o,mesh:l,sph:c,canvasTex:di,glow:u,sprite:f,calm:e}),Ei={pet:{id:"",p:null},decor:{id:"",p:null}};function zt(C,G){let ee=Ei[C];ee.p&&(s.remove(ee.p.g),ee.p.g.traverse(k=>{k.dispose?.(),k.geometry&&k.geometry!==c&&k.geometry.dispose()})),ee.id=G,ee.p=ki[G]?.()||null,ee.p&&s.add(ee.p.g)}function wn(C,G,ee){let k=kt.length,$=k<=3?k:Math.ceil(k/2),se=$===1?{pet:1.02,decor:-1.16}:$===2?{pet:.1,decor:-2.05}:{pet:1.25,decor:-1.25},le=$===1?.92:$===2?1.1:1.35;for(let Be in Ei){let Dt=Ei[Be].p;if(Dt&&(Dt.g.position.set(se[Be],0,$===1?1.5:1.75),Dt.g.scale.setScalar(le),Dt.tick(G,C,ee)==="z")){ai("z",1,null);let tn=Sn.at(-1);tn.o.position.copy(Dt.z).multiplyScalar(le).add(Dt.g.position),tn.size=.24*le,tn.v.set(.12,.4,0)}}}let gi=new Io,Kt=new Ki;function vn(C){let G=n.getBoundingClientRect();gi.setFromCamera({x:(C.clientX-G.left)/G.width*2-1,y:1-(C.clientY-G.top)/G.height*2},r);for(let ee in Ei){let k=Ei[ee].p;if(!k)continue;let $=k.g.scale.x;if(Kt.center.copy(k.g.position).y+=k.y*$,Kt.radius=k.r*$*.92,gi.ray.intersectsSphere(Kt))return k}return null}function Ni(C){let G=vn(C);if(!G)return null;let ee=G.tap(),k=G.g.position;return G.z&&ai("heart",4,rl.copy(k).add(Mm)),{word:ee==="splash"?G.word:ee}}let rl=new X,Mm=new X(0,-1,0),fn={time:"day",festive:!1,sel:0,wall:void 0,fx:void 0,win:void 0,frame:void 0,curtain:void 0,pet:void 0,decor:void 0},Kn={bot:220,top:170,w:3.45,h:4.75,rs:1},Ui=0,al=!1,Ga=null,Ti=-1,ls=!0,Vr=1,Fi=1,If=220,Lf=170,As={x:0,y:0},kr={x:0,y:0},Vn=null,ol=null,Sm=Tn("#fff"),ll={morning:[.9,1,1.12],day:[.85,.85,.85],evening:[.8,1.25,1.35],night:[.07,.1,.28]};for(let C in ll)ll[C]=new yt(...ll[C]);let Va={wall:Tn("#fff"),wood:Tn("#fff"),hill:Tn("#fff")},Df=4.5,kt=[],Nf=0,Uf=-1,Ff=0;function Of(C,G){let ee=G<=3?G:Math.ceil(G/2),k=C>=ee,$=k?G-ee:ee;return[((k?C-ee:C)-($-1)/2)*2.5,k?Df:0]}let bm=C=>C===1?[3.45,4.75]:[(C===2||C===4?2:3)*2.5+(C>6?.75:.25),C>3?9.3:4.9],Oi=0,Zs=0,yr=0,Gh=.02,Wr=()=>kt.length>6?(Math.ceil(kt.length/2)-3)*1.25+.1:0,Em=C=>{Zs=Fn(C,-Wr(),Wr()),yr=0};function Tm(C){for(;kt.length>C.plants.length;)s.remove(kt.pop().root);for(;kt.length<C.plants.length;){let k=rs();s.add(k.root),kt.push(k)}C.fx!==fn.fx&&Y(C.fx);for(let[k,$]of[["win",W],["frame",q],["curtain",N]])C[k]!==fn[k]&&($(C[k]),fn[k]=C[k]);for(let k of["pet","decor"])C[k]!==fn[k]&&(zt(k,C[k]),fn[k]=C[k]);C.wallc!==fn.wallc&&(fn.wallc=C.wallc,ol=C.wallc?Tn(C.wallc):null),C.wall!==fn.wall&&(g.map=Cf[C.wall]?ue(Cf,C.wall):null,g.needsUpdate=!0),C.sel!==fn.sel&&!ls&&kt[C.sel]?.pick(),C.plants.forEach((k,$)=>{kt[$].set(k,Ti>=0);let[se,le]=Of($,kt.length);kt[$].goal(se,le)}),fn.time=C.time,fn.festive=C.festive,fn.sel=C.sel,fn.wall=C.wall,fn.fx=C.fx,al=C.plants.some(k=>k.droop>0),Nf!==kt.length&&(Nf=kt.length,hl()),te.visible=kt.length>3,te.position.y=Df;let G=Math.max(kt.length===4?2:3,Math.ceil(kt.length/2)),ee=G*1.25-.02;te.children[0].scale.x=Math.max(1,(G*2.5+8)/12),(C.sel!==Uf||G!==Ff)&&(Uf=C.sel,Ff=G,Em(Of(C.sel,kt.length)[0]),ls&&(Oi=Zs)),te.children.forEach(k=>{k.name==="rope"&&(k.position.x=k.userData.x*ee)})}let Xr=()=>kt[fn.sel]||kt[0],wm=()=>Xr()?.poke(),cl=()=>{De.position.copy(Xr().at),Ti=0;let C=kt.filter(G=>G!==Xr());Nt(C.length),C.forEach((G,ee)=>lt[ee].position.copy(G.at)),kt.forEach(G=>G.hold()),K.visible=!0},Am=C=>{Xr().go("spin",1.1),ai(C?"conf":"star",C?40:9,Xr().at)},Rm=()=>Xr().go("no",.7);function hl(){t.setPixelRatio(bi(devicePixelRatio||1,kt.length>3?1.6:2)),Vr=n.clientWidth||1,Fi=n.clientHeight||1,t.setSize(Vr,Fi,!1)}let Vh=new X;function Cm(){let C=Di(120,Fi-Kn.top-Kn.bot),G=2*Math.tan(r.fov*et/360),ee=(ht,nn)=>Di(nn*Fi/C,ht*Fi/Vr)/G,k=ee(Kn.w,Kn.h),$=Kn.rs=k/ee(3.45,4.75);p.scale.setScalar($),A.scale.setScalar($),as.scale.setScalar($),p.position.x=Oi*.87,as.position.x=Oi,Gh=G*k/Fi,r.far=120*$,m.position.set(-4,8,7).multiplyScalar($),m.position.x+=Oi,m.target.position.set(Oi,1.5*$,0);let se=m.shadow.camera;Math.abs(se.right-4*$)>.01&&(Object.assign(se,{left:-4*$,right:4*$,top:5*$,bottom:-3*$,near:1,far:22*$}),se.updateProjectionMatrix()),x.position.set(2.2,3.2,2.6).multiplyScalar($),x.position.x+=Oi,x.distance=9*$,r.aspect=Vr/Fi;let le=Fn((Zs-Oi)*.9,-1.6,1.6);r.position.set(Oi+As.x*.7*$-le,(2.45+As.y*.35)*$+k*.045,k),r.lookAt(Oi+le*.5,1.95*$,0),r.setViewOffset(Vr,Fi,0,Fi/2-(Kn.top+C/2),Vr,Fi),r.updateProjectionMatrix(),r.updateMatrixWorld();let Be=ht=>(Vh.set(0,ht,.5).unproject(r).sub(r.position),r.position.y+Vh.y*(-2*$-r.position.z)/Vh.z),Dt=G/2*(k+2*$)*r.aspect/$,tn=Di(1,bi(Dt*.97/B,Be(1-2*bi(64,Fi*.09)/Fi)/$/I));for(let ht of[E,R,ze,P])ht.scale.set(tn,tn,1)}let Pm=Tn("#fff"),Im=Tn("#8c9ad6"),Lm=Tn("#ffffff"),ul={},Rs=C=>{let G=Tn(C);return Ui>.001&&(G.getHSL(ul),G.setHSL(ul.h,ul.s*(1-.82*Ui),ul.l*(1-.3*Ui))),G},Bf=new X,zf=new Ot,Dm=Tn("#e8bd62"),Nm=Tn("#f4f8ff"),Um=0,Hf=0;function fl(C,G){let ee=kt.length>2;t.shadowMap.autoUpdate=!ee,ee&&!(Um++%3)&&(t.shadowMap.needsUpdate=!0);let k=ls?1:1-ii(-C*2.2),$=nv[fn.time],se=fn.time==="night";Ui=Fn(Di(0,...kt.map(be=>be.droop()))*1.8),Va.wall.lerp(Rs(ol?Sm.copy(ol).multiply(ll[fn.time]):$.wall),ol?bi(1,k*2.5):k),g.color.copy(Va.wall),Va.wood.lerp(Rs($.wood),k),y.color.copy(Va.wood),L.color.copy(Va.wood).multiplyScalar(.72),F.a.value.lerp(Rs($.top),k),F.b.value.lerp(Rs($.bot),k);let le=Rs($.hill);fn.festive&&le.lerp(Nm,se?.3:.85),z.color.lerp(le,k),Q.color.copy(z.color).multiplyScalar(.9),O.color.copy(Tn("#3f8f62")).lerp(z.color,se?.75:.25),d.color.lerp(Rs($.hemi),k),d.groundColor.lerp(Rs($.gnd),k),d.intensity+=($.hi*(1-.15*Ui)-d.intensity)*k,m.color.lerp(Rs($.key),k),m.intensity+=($.ki*(1-.55*Ui)-m.intensity)*k,s.environmentIntensity+=($.env-s.environmentIntensity)*k,x.intensity+=((se?11*Kn.rs**1.6:0)-x.intensity)*k,D.color.lerp(Pm.copy(V).multiply(se?Im:Lm),k);let Be={morning:[-1.5,2.2],day:[1.5,4.7],evening:[1.6,1.4],night:[2,-4]}[fn.time];if(J.position.x+=(Be[0]-J.position.x)*k,J.position.y+=(Be[1]-J.position.y)*k,J.position.z=-12.4,ae.scale.setScalar(4.2+Ge(G*1.4)*.25*i),J.scale.setScalar(Di(.001,1-Ui)),ce.position.set(1.35,ce.position.y+((se?4.9:11)-ce.position.y)*k,-12.4),Ve.forEach((be,xt)=>{be.position.x=be.userData.x+Ge(G*.07+xt*2)*1.3*i}),Re.opacity+=((se?.22+.4*Ui:.95)-Re.opacity)*k,Re.color.set("#ffffff").lerp(Tn("#6d7780"),Ui),Ve.forEach((be,xt)=>be.scale.setScalar([.8,1,1.1][xt]*(1+.55*Ui))),Ye.forEach((be,xt)=>{be.visible=se,be.material.opacity=.7+.3*Ge(G*1.6+xt*et)}),me(C,se),pe.visible=fn.festive,fn.festive&&i){let be=pe.geometry.attributes.position;for(let xt=0;xt<be.count;xt++){let sn=be.getY(xt)-C*(.45+xt%5*.09);sn<0&&(sn=6),be.setY(xt,sn),be.setX(xt,be.getX(xt)+Ge(G+xt)*C*.12)}be.needsUpdate=!0}ze.visible=fn.festive,Ie.forEach((be,xt)=>{let sn=(.5+.5*Ge(G*1.5+xt*et/2)**2)*(1-.35*Ui);be.emissiveIntensity=(se?2.6:1.7)*sn,Je[xt].opacity=(se?.55:.2)*sn,At[xt].opacity=sn});let[Dt,tn]=bm(kt.length),ht=ls?1:1-ii(-C*4);Kn.w+=(Dt-Kn.w)*ht,Kn.h+=(tn-Kn.h)*ht,As.x+=(kr.x-As.x)*bi(1,C*5),As.y+=(kr.y-As.y)*bi(1,C*5),Vn||(kr.x*=ii(-C*.5),kr.y*=ii(-C*.5)),Vn||(Zs=Fn(Zs+yr*C,-Wr(),Wr()),yr*=ii(-C*3.2)),Oi+=(Zs-Oi)*(ls?1:1-ii(-C*9));let nn=Kn.w/2+2;if(Hf++,kt.forEach((be,xt)=>{let sn=Math.abs(be.at.x-Oi)<nn||kt.length<7;be.root.visible=sn,(sn||ls||Hf%12===xt%12)&&be.frame(sn?C:C*12,G,se,xt)}),b.g?.userData.tick(G),wn(C,G,se),re.visible=!1,os.visible=!se&&!al,os.visible){let be=G*.42*(i||0)+1;os.position.set(Ge(be)*1.45,3.3+Ge(be*2.3)*.75,.9+Ht(be)*.9),os.rotation.set(.5,Ht(be)*1.1,0),zh.forEach(xt=>{xt.rotation.y=xt.userData.s*(.15+Math.abs(Ge(G*13*i+.6))*1.05)})}{let xt=G*.16*(i||1)%10.4,sn=xt<5.2?xt:5.2*2-xt;re.position.set(sn-5.2/2,0,1.9),re.rotation.y=xt<5.2?0:et,re.position.y=Math.abs(Ge(G*9))*.008}if(ie.forEach(be=>{be.visible=se;let xt=be.userData;be.position.set(xt.x+Ge(G*.5+xt.p)*.5*i,xt.y+Ht(G*.4+xt.p*2)*.4*i,xt.z),be.material.opacity=Fn(.55+.6*Ge(G*1.8+xt.p*3))}),Ti>=0){Ti+=C;let be=$o(Fn(Ti/.7)),xt=$o(Fn((Ti-2.9)/.7)),sn=be-xt,Wi=$o(Fn((Ti-.5)/.45))-$o(Fn((Ti-2.5)/.4));if(K.position.set(1.62+(1-sn)*3,4.45+(1-sn)*1.6+Ge(G*5)*.03,.75),K.rotation.z=Wi*.78,K.rotation.y=-.15,Ti>.95&&Ti<2.55)for(let Mn=0;Mn<2;Mn++){let bn=ke[rt++%Xe];K.updateMatrix(),bn.p.set(-1.1,.55,0).applyMatrix4(K.matrix),bn.p.x+=Ne(-.12,.12),bn.p.z+=Ne(-.14,.14),bn.v.set(Ne(-.9,-.1),Ne(-1.2,-.4),Ne(-.25,.1)),bn.life=1.4,bn.s=Ne(.03,.055),bn.b=0}Ti>2&&!cl.h&&(cl.h=1,kt.forEach(Mn=>{ai("heart",kt.length>1?4:9,Mn.at),Mn.go("hop",1.2)})),Ti>3.8&&(Ti=-1,K.visible=!1,cl.h=0);for(let{userData:{c:Mn}}of lt)Mn.position.copy(K.position),Mn.rotation.copy(K.rotation),Mn.visible=K.visible}ke.forEach((be,xt)=>{if(be.life>0){be.life-=C,be.v.y-=9*C,be.p.addScaledVector(be.v,C);let Wi=Bf.set(be.p.x,0,be.p.z).length()<.95?1.45:.03;be.p.y<Wi&&be.v.y<0&&(be.b++&&(be.life=0),be.p.y=Wi,be.v.set(Ne(-1,1),Ne(1,2),Ne(-.6,1)),be.s*=.6)}let sn=be.life>0?be.s:0;zf.makeScale(sn,sn*1.4,sn).setPosition(be.p),Pe.setMatrixAt(xt,zf)}),Pe.instanceMatrix.needsUpdate=!0,Sn=Sn.filter(be=>{be.t+=C;let xt=be.t/be.life;return xt>=1?(s.remove(be.o),qe(be.type)&&be.o.material.dispose(),!1):(be.type==="conf"?(be.v.y-=5.5*C,be.v.x*=ii(-C),be.o.rotation.set(be.t*be.spin*2,be.t*3,be.t*be.spin)):qe(be.type)?(be.o.material.opacity=Ge(xt*et),be.o.position.x+=Ge(be.t*3)*C*.15):(be.v.multiplyScalar(ii(-C*.9)),be.o.rotation.set(0,Ge(be.t*3)*.5,Ge(be.t*be.spin)*.3)),be.o.position.addScaledVector(be.v,C),be.o.scale.setScalar(Di(.001,be.size*bi(1,xt*7,(1-xt)*4))),!0)});let Zt=ls?1:1-ii(-C*6);Kn.bot+=(If-Kn.bot)*Zt,Kn.top+=(Lf-Kn.top)*Zt,Cm(),t.render(s,r),ls=!1}let Gf=C=>{let G=n.getBoundingClientRect();kr.x=Fn((C.clientX-G.left)/G.width*2-1,-1,1),kr.y=Fn(1-(C.clientY-G.top)/G.height*2,-1,1)};function Vf(C){let G=n.getBoundingClientRect(),ee=0,k=1e9;return kt.forEach(($,se)=>{let le=Bf.set($.at.x,$.at.y+1.7,0).project(r),Be=Math.hypot(((le.x+1)/2*G.width+G.left-C.clientX)*1.5,(1-le.y)/2*G.height+G.top-C.clientY);Be<k&&(k=Be,ee=se)}),ee}function Fm(C){let G=0;C.addEventListener("pointerdown",k=>{if(vn(k)){G=0;return}let $=kt[Vf(k)];if($){Vn={x:k.clientX,p:Wr()?null:$,t:k.timeStamp},yr=0,G=0,Vn.p?.grab(),Gf(k);try{C.setPointerCapture(k.pointerId)}catch{}}}),C.addEventListener("pointermove",k=>{if(Gf(k),!Vn)return;let $=k.clientX-Vn.x;if(Vn.x=k.clientX,G+=Math.abs($),G>8)if(Vn.p)Vn.p.turn($);else{let se=Wr(),le=Math.max(1,k.timeStamp-Vn.t)/1e3;Zs=Fn(Zs-$*Gh,-se-.5,se+.5),yr+=(Fn(-$*Gh/le,-26,26)-yr)*.4}Vn.t=k.timeStamp});let ee=k=>{Vn&&(Vn.p?.drop(),!Vn.p&&k.timeStamp-Vn.t>90&&(yr=0)),Vn=null};C.addEventListener("pointerup",ee),C.addEventListener("pointercancel",ee),C.addEventListener("click",k=>{G>8&&(k.stopImmediatePropagation(),G=0)},!0)}let ka=0,kh=0,qr=0,Wh=null;function Om(C,G,ee,k=220){if(!Wh){let ht=new tr;ht.environment=s.environment,ht.environmentIntensity=.5,ht.add(new Aa("#fff","#d8c8b8",1.3));let nn=new Ra("#fff3da",2.4);nn.position.set(-3,5,6),ht.add(nn),Wh={s:ht,cam:new qn(26,1,.1,50)}}let{s:$,cam:se}=Wh,le;if(C==="pot"){let ht=new vs({roughness:.38,clearcoat:.5,clearcoatRoughness:.3});ht.color.set(fe(ht,G)),le=new pn(qt,ht),se.position.set(0,2.2,5.4),se.lookAt(0,.74,0)}else if(C==="shape"){let ht=rs();ht.set({kind:"leafy",mood:"ok",droop:0,pot:"#ee7b48",shape:G}),ht.empty(),le=ht.root;let nn=G==="cup"?.2:0;se.position.set(nn,2.1,G==="cup"?6.6:5.7),se.lookAt(nn,.74,0)}else if(C==="kind"){let ht=rs();ht.set({kind:G,mood:"happy",droop:0,...ee}),ht.frame(0,2,!1,-1),le=ht.root,se.position.set(0,3.1,10.6),se.lookAt(0,1.98,0)}else if(C==="skin"){let ht=rs();ht.set({kind:ee||"leafy",mood:"happy",droop:0,pot:"#fff1de",skin:G}),ht.frame(0,2,!1,-1),le=ht.root,se.position.set(0,3.1,10.6),se.lookAt(0,2.15,0)}else if(C==="fx")le=Ys[G](),le.userData.tick(1),le.visible=!0,se.position.set(0,2.9,7.6),se.lookAt(0,2.85,0);else if(C==="pet"||C==="decor"){let ht=ki[G]();if(C==="pet"){ht.tap();for(let Zt=0;Zt<20;Zt++)ht.tick(Zt*.1,.1,!1)}else{G==="mush"&&ht.tap();for(let Zt=0;Zt<24;Zt++)ht.tick(4+Zt*.1,.1,!1)}le=ht.g;let nn=C==="pet"?4.3:3.3;se.position.set(.25,1.2,nn),se.lookAt(0,C==="pet"?.42:.5,0)}else if(C==="win"||C==="frame"){le=new we;let ht=qo[C==="win"?G:"arch"].pts(),nn=Ph[C==="frame"?G:""],Zt=new xi(Yo(ht,.3));Zt.holes.push(new Qi(ht));let be=o(nn.color,{roughness:nn.rough??.45,metalness:nn.metal||0,map:nn.candy?S||=_():null});l(new ar(Zt,{depth:.3,bevelSize:.04,bevelThickness:.04,bevelSegments:2}),be,le);let xt=l(new or(new xi(ht)),new En({color:"#8fd3f5"}),le),sn=l(c,new En({color:"#8ccf7e"}),le,0,0,0);sn.visible=!1;let Wi=qo[C==="win"?G:"arch"];Wi.bars&&(l(new Cn(.12,4.6,.1),be,le,0,2.7,.1),Wi.bars==="cross"&&l(new Cn(4.6,.12,.1),be,le,0,3,.1)),se.position.set(0,2.75,13.5),se.lookAt(0,2.75,0)}else if(C==="curtain")le=new we,N(G,le),se.position.set(0,2.75,14.5),se.lookAt(0,2.75,0);else{let ht=new In(3,3);ht.attributes.uv.array.forEach((nn,Zt,be)=>{be[Zt]=nn*1.7}),le=new pn(ht,o("#e2c3a6",{map:ue(Cf,G),roughness:.95})),se.position.set(0,0,4),se.lookAt(0,0,0)}$.add(le);let Be=t.getPixelRatio(),Dt=t.getClearAlpha();t.setPixelRatio(1),t.setSize(k,k,!1),t.setClearAlpha(0),t.render($,se);let tn=document.createElement("canvas");return tn.width=tn.height=k,tn.getContext("2d").drawImage(n,0,0),$.remove(le),t.shadowMap.needsUpdate=!0,t.setClearAlpha(Dt),t.setPixelRatio(Be),hl(),fl(0,qr),tn}let kf=C=>{ka=requestAnimationFrame(kf);let G=bi(.05,(C-kh)/1e3||.016);kh=C,qr+=G,fl(G,qr)};return hl(),new ResizeObserver(hl).observe(n),{dance(C){Ga=C},photo:()=>new Promise(C=>{fl(0,qr),n.toBlob(C,"image/png")}),set:Tm,thumb:Om,near:Vf,touch:Ni,poke:wm,water:cl,cheer:Am,nope:Rm,bind:Fm,info:t.info,inset(C,G){Lf=C,If=G},start(){ka||(kh=performance.now(),ka=requestAnimationFrame(kf))},stop(){cancelAnimationFrame(ka),ka=0},step(C){for(let G=0;G<C*30;G++)qr+=1/30,fl(1/30,qr)}}}export{Eb as createScene};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
