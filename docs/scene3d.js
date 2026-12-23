var Zf=0,jh=1,Jf=2;var hr=1,$f=2,aa=3,ks=0,Fn=1,bn=2,ur=0,Ws=1,fr=2,Qh=3,eu=4,Kf=5;var dr=100,jf=101,Qf=102,ed=103,td=104,nd=200,id=201,sd=202,rd=203,tu=204,nu=205,ad=206,od=207,ld=208,cd=209,hd=210,ud=211,fd=212,dd=213,pd=214,El=0,wl=1,Tl=2,Xr=3,Al=4,Rl=5,Cl=6,Il=7,sc=0,md=1,gd=2,ts=0,iu=1,su=2,ru=3,au=4,ou=5,lu=6,ho=7;var cu=300,vs=301,Xs=302,uo=303,fo=304,sr=1e3,qi=1001,Pl=1002,gn=1003,rc=1004;var hu=1005;var Yn=1006,_d=1007;var pr=1008;var ti=1009,uu=1010,fu=1011,oa=1012,ac=1013,Fi=1014,pi=1015,Oi=1016,oc=1017,lc=1018,mr=1020,du=35902,pu=35899,mu=1021,gu=1022,Bi=1023,Zi=1026,ns=1027,cc=1028,hc=1029,qs=1030,uc=1031;var fc=1033,po=33776,mo=33777,go=33778,_o=33779,dc=35840,pc=35841,mc=35842,gc=35843,_c=36196,xc=37492,vc=37496,yc=37488,Mc=37489,xo=37490,Sc=37491,bc=37808,Ec=37809,wc=37810,Tc=37811,Ac=37812,Rc=37813,Cc=37814,Ic=37815,Pc=37816,Lc=37817,Dc=37818,Nc=37819,Uc=37820,Fc=37821,Oc=36492,Bc=36494,zc=36495,Gc=36283,Hc=36284,vo=36285,Vc=36286;var La=2300,Ll=2301,Sl=2302,Gh=2303,Hh=2400,Vh=2401,kh=2402;var xd=3200;var yo=0,vd=1,ys="",Nn="srgb",Da="srgb-linear",Na="linear",Zt="srgb";var bl=7680;var yd=519,Md=512,Sd=513,bd=514,_u=515,Ed=516,wd=517,xu=518,vu=519,yu=35044;var Mu="300 es",_i=2e3,qr=2001;function Yp(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var Zp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Zp.Float16Array=Float16Array);function Jp(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ua(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Td(){let n=Ua("canvas");return n.style.display="block",n}var cf={},Yr=null;function Fa(...n){let e="THREE."+n.shift();Yr?Yr("log",e,...n):console.log(e,...n)}function Ad(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function gt(...n){n=Ad(n);let e="THREE."+n.shift();if(Yr)Yr("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function dt(...n){n=Ad(n);let e="THREE."+n.shift();if(Yr)Yr("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function xi(...n){let e=n.join(" ");e in cf||(cf[e]=!0,gt(...n))}function Rd(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Cd={[El]:El,[Tl]:Cl,[Al]:Al,[Xr]:Rl,[wl]:wl,[Cl]:Tl,[Il]:Il,[Rl]:Xr},Ji=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var fh=Math.PI/180,Dl=180/Math.PI;function Ys(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Bn[n&255]+Bn[n>>8&255]+Bn[n>>16&255]+Bn[n>>24&255]+"-"+Bn[e&255]+Bn[e>>8&255]+"-"+Bn[e>>16&15|64]+Bn[e>>24&255]+"-"+Bn[t&63|128]+Bn[t>>8&255]+"-"+Bn[t>>16&255]+Bn[t>>24&255]+Bn[i&255]+Bn[i>>8&255]+Bn[i>>16&255]+Bn[i>>24&255]).toLowerCase()}function Nt(n,e,t){return Math.max(e,Math.min(t,n))}function $p(n,e){return(n%e+e)%e}function dh(n,e,t){return(1-t)*n+t*e}function kc(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Wc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Id(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Wc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Pd(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Wc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Au=class Au{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Nt(this.x,e.x,t.x),this.y=Nt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Nt(this.x,e,t),this.y=Nt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Nt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Nt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Au.prototype.isVector2=!0;var me=Au,$i=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],u=r[a+0],d=r[a+1],m=r[a+2],y=r[a+3];if(f!==y||l!==u||c!==d||h!==m){let p=l*u+c*d+h*m+f*y;p<0&&(u=-u,d=-d,m=-m,y=-y,p=-p);let g=1-o;if(p<.9995){let v=Math.acos(p),A=Math.sin(v);g=Math.sin(g*v)/A,o=Math.sin(o*v)/A,l=l*g+u*o,c=c*g+d*o,h=h*g+m*o,f=f*g+y*o}else{l=l*g+u*o,c=c*g+d*o,h=h*g+m*o,f=f*g+y*o;let v=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=v,c*=v,h*=v,f*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=r[a],u=r[a+1],d=r[a+2],m=r[a+3];return e[t]=o*m+h*f+l*d-c*u,e[t+1]=l*m+h*u+c*f-o*d,e[t+2]=c*m+h*d+o*u-l*f,e[t+3]=h*m-o*f-l*u-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),f=o(r/2),u=l(i/2),d=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f-u*d*m;break;case"YXZ":this._x=u*h*f+c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f+u*d*m;break;case"ZXY":this._x=u*h*f-c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f-u*d*m;break;case"ZYX":this._x=u*h*f-c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f+u*d*m;break;case"YZX":this._x=u*h*f+c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f-u*d*m;break;case"XZY":this._x=u*h*f-c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f+u*d*m;break;default:gt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],f=t[10],u=i+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(i>o&&i>f){let d=2*Math.sqrt(1+i-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-i-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-i-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Nt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ru=class Ru{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(hf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(hf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*t-r*s),f=2*(r*i-a*t);return this.x=t+l*c+a*f-o*h,this.y=i+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Nt(this.x,e.x,t.x),this.y=Nt(this.y,e.y,t.y),this.z=Nt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Nt(this.x,e,t),this.y=Nt(this.y,e,t),this.z=Nt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Nt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ph.copy(this).projectOnVector(e),this.sub(ph)}reflect(e){return this.sub(ph.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Nt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ru.prototype.isVector3=!0;var z=Ru,ph=new z,hf=new $i,Cu=class Cu{constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],f=i[7],u=i[2],d=i[5],m=i[8],y=s[0],p=s[3],g=s[6],v=s[1],A=s[4],S=s[7],P=s[2],b=s[5],_=s[8];return r[0]=a*y+o*v+l*P,r[3]=a*p+o*A+l*b,r[6]=a*g+o*S+l*_,r[1]=c*y+h*v+f*P,r[4]=c*p+h*A+f*b,r[7]=c*g+h*S+f*_,r[2]=u*y+d*v+m*P,r[5]=u*p+d*A+m*b,r[8]=u*g+d*S+m*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=h*a-o*c,u=o*l-h*r,d=c*r-a*l,m=t*f+i*u+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return e[0]=f*y,e[1]=(s*c-h*i)*y,e[2]=(o*i-s*a)*y,e[3]=u*y,e[4]=(h*t-s*l)*y,e[5]=(s*r-o*t)*y,e[6]=d*y,e[7]=(i*l-c*t)*y,e[8]=(a*t-i*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return xi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(mh.makeScale(e,t)),this}rotate(e){return xi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(mh.makeRotation(-e)),this}translate(e,t){return xi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(mh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Cu.prototype.isMatrix3=!0;var yt=Cu,mh=new yt,uf=new yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ff=new yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Kp(){let n={enabled:!0,workingColorSpace:Da,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Zt&&(s.r=ps(s.r),s.g=ps(s.g),s.b=ps(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Zt&&(s.r=Wr(s.r),s.g=Wr(s.g),s.b=Wr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ys?Na:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Da]:{primaries:e,whitePoint:i,transfer:Na,toXYZ:uf,fromXYZ:ff,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Nn},outputColorSpaceConfig:{drawingBufferColorSpace:Nn}},[Nn]:{primaries:e,whitePoint:i,transfer:Zt,toXYZ:uf,fromXYZ:ff,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Nn}}}),n}var zt=Kp();function ps(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Wr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Tr,Nl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Tr===void 0&&(Tr=Ua("canvas")),Tr.width=e.width,Tr.height=e.height;let s=Tr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Tr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ua("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ps(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ps(t[i]/255)*255):t[i]=ps(t[i]);return{data:t,width:e.width,height:e.height}}else return gt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},jp=0,Zr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:jp++}),this.uuid=Ys(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(gh(s[a].image)):r.push(gh(s[a]))}else r=gh(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function gh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Nl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(gt("Texture: Unable to serialize Texture."),{})}var Qp=0,_h=new z,Zn=class n extends Ji{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=qi,s=qi,r=Yn,a=pr,o=Bi,l=ti,c=n.DEFAULT_ANISOTROPY,h=ys){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qp++}),this.uuid=Ys(),this.name="",this.source=new Zr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new me(0,0),this.repeat=new me(1,1),this.center=new me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new yt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(_h).x}get height(){return this.source.getSize(_h).y}get depth(){return this.source.getSize(_h).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){gt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){gt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==cu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case sr:e.x=e.x-Math.floor(e.x);break;case qi:e.x=e.x<0?0:1;break;case Pl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case sr:e.y=e.y-Math.floor(e.y);break;case qi:e.y=e.y<0?0:1;break;case Pl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Zn.DEFAULT_IMAGE=null;Zn.DEFAULT_MAPPING=cu;Zn.DEFAULT_ANISOTROPY=1;var Iu=class Iu{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Nt(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],m=l[9],y=l[2],p=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-y)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+y)<.1&&Math.abs(m+p)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(c+1)/2,S=(d+1)/2,P=(g+1)/2,b=(h+u)/4,_=(f+y)/4,E=(m+p)/4;return A>S&&A>P?A<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(A),s=b/i,r=_/i):S>P?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=b/s,r=E/s):P<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),i=_/r,s=E/r),this.set(i,s,r,t),this}let v=Math.sqrt((p-m)*(p-m)+(f-y)*(f-y)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(p-m)/v,this.y=(f-y)/v,this.z=(u-h)/v,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Nt(this.x,e.x,t.x),this.y=Nt(this.y,e.y,t.y),this.z=Nt(this.z,e.z,t.z),this.w=Nt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Nt(this.x,e,t),this.y=Nt(this.y,e,t),this.z=Nt(this.z,e,t),this.w=Nt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Nt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Iu.prototype.isVector4=!0;var en=Iu,Ul=class extends Ji{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new en(0,0,e,t),this.scissorTest=!1,this.viewport=new en(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Zn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Yn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Zr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ci=class extends Ul{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Oa=class extends Zn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Fl=class extends Zn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ic=class ic{constructor(e,t,i,s,r,a,o,l,c,h,f,u,d,m,y,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,h,f,u,d,m,y,p)}set(e,t,i,s,r,a,o,l,c,h,f,u,d,m,y,p){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=u,g[3]=d,g[7]=m,g[11]=y,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ic().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Ar.setFromMatrixColumn(e,0).length(),r=1/Ar.setFromMatrixColumn(e,1).length(),a=1/Ar.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=a*h,d=a*f,m=o*h,y=o*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=d+m*c,t[5]=u-y*c,t[9]=-o*l,t[2]=y-u*c,t[6]=m+d*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,d=l*f,m=c*h,y=c*f;t[0]=u+y*o,t[4]=m*o-d,t[8]=a*c,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=d*o-m,t[6]=y+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,d=l*f,m=c*h,y=c*f;t[0]=u-y*o,t[4]=-a*f,t[8]=m+d*o,t[1]=d+m*o,t[5]=a*h,t[9]=y-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,d=a*f,m=o*h,y=o*f;t[0]=l*h,t[4]=m*c-d,t[8]=u*c+y,t[1]=l*f,t[5]=y*c+u,t[9]=d*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,d=a*c,m=o*l,y=o*c;t[0]=l*h,t[4]=y-u*f,t[8]=m*f+d,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*f+m,t[10]=u-y*f}else if(e.order==="XZY"){let u=a*l,d=a*c,m=o*l,y=o*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=u*f+y,t[5]=a*h,t[9]=d*f-m,t[2]=m*f-d,t[6]=o*h,t[10]=y*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(em,e,tm)}lookAt(e,t,i){let s=this.elements;return oi.subVectors(e,t),oi.lengthSq()===0&&(oi.z=1),oi.normalize(),Is.crossVectors(i,oi),Is.lengthSq()===0&&(Math.abs(i.z)===1?oi.x+=1e-4:oi.z+=1e-4,oi.normalize(),Is.crossVectors(i,oi)),Is.normalize(),ko.crossVectors(oi,Is),s[0]=Is.x,s[4]=ko.x,s[8]=oi.x,s[1]=Is.y,s[5]=ko.y,s[9]=oi.y,s[2]=Is.z,s[6]=ko.z,s[10]=oi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],f=i[5],u=i[9],d=i[13],m=i[2],y=i[6],p=i[10],g=i[14],v=i[3],A=i[7],S=i[11],P=i[15],b=s[0],_=s[4],E=s[8],G=s[12],N=s[1],X=s[5],Y=s[9],W=s[13],w=s[2],C=s[6],L=s[10],T=s[14],I=s[3],U=s[7],F=s[11],V=s[15];return r[0]=a*b+o*N+l*w+c*I,r[4]=a*_+o*X+l*C+c*U,r[8]=a*E+o*Y+l*L+c*F,r[12]=a*G+o*W+l*T+c*V,r[1]=h*b+f*N+u*w+d*I,r[5]=h*_+f*X+u*C+d*U,r[9]=h*E+f*Y+u*L+d*F,r[13]=h*G+f*W+u*T+d*V,r[2]=m*b+y*N+p*w+g*I,r[6]=m*_+y*X+p*C+g*U,r[10]=m*E+y*Y+p*L+g*F,r[14]=m*G+y*W+p*T+g*V,r[3]=v*b+A*N+S*w+P*I,r[7]=v*_+A*X+S*C+P*U,r[11]=v*E+A*Y+S*L+P*F,r[15]=v*G+A*W+S*T+P*V,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],f=e[6],u=e[10],d=e[14],m=e[3],y=e[7],p=e[11],g=e[15],v=l*d-c*u,A=o*d-c*f,S=o*u-l*f,P=a*d-c*h,b=a*u-l*h,_=a*f-o*h;return t*(y*v-p*A+g*S)-i*(m*v-p*P+g*b)+s*(m*A-y*P+g*_)-r*(m*S-y*b+p*_)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=e[9],u=e[10],d=e[11],m=e[12],y=e[13],p=e[14],g=e[15],v=t*o-i*a,A=t*l-s*a,S=t*c-r*a,P=i*l-s*o,b=i*c-r*o,_=s*c-r*l,E=h*y-f*m,G=h*p-u*m,N=h*g-d*m,X=f*p-u*y,Y=f*g-d*y,W=u*g-d*p,w=v*W-A*Y+S*X+P*N-b*G+_*E;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/w;return e[0]=(o*W-l*Y+c*X)*C,e[1]=(s*Y-i*W-r*X)*C,e[2]=(y*_-p*b+g*P)*C,e[3]=(u*b-f*_-d*P)*C,e[4]=(l*N-a*W-c*G)*C,e[5]=(t*W-s*N+r*G)*C,e[6]=(p*S-m*_-g*A)*C,e[7]=(h*_-u*S+d*A)*C,e[8]=(a*Y-o*N+c*E)*C,e[9]=(i*N-t*Y-r*E)*C,e[10]=(m*b-y*S+g*v)*C,e[11]=(f*S-h*b-d*v)*C,e[12]=(o*G-a*X-l*E)*C,e[13]=(t*X-i*G+s*E)*C,e[14]=(y*A-m*P-p*v)*C,e[15]=(h*P-f*A+u*v)*C,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,f=o+o,u=r*c,d=r*h,m=r*f,y=a*h,p=a*f,g=o*f,v=l*c,A=l*h,S=l*f,P=i.x,b=i.y,_=i.z;return s[0]=(1-(y+g))*P,s[1]=(d+S)*P,s[2]=(m-A)*P,s[3]=0,s[4]=(d-S)*b,s[5]=(1-(u+g))*b,s[6]=(p+v)*b,s[7]=0,s[8]=(m+A)*_,s[9]=(p-v)*_,s[10]=(1-(u+y))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Ar.set(s[0],s[1],s[2]).length(),o=Ar.set(s[4],s[5],s[6]).length(),l=Ar.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ci.copy(this);let c=1/a,h=1/o,f=1/l;return Ci.elements[0]*=c,Ci.elements[1]*=c,Ci.elements[2]*=c,Ci.elements[4]*=h,Ci.elements[5]*=h,Ci.elements[6]*=h,Ci.elements[8]*=f,Ci.elements[9]*=f,Ci.elements[10]*=f,t.setFromRotationMatrix(Ci),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=_i,l=!1){let c=this.elements,h=2*r/(t-e),f=2*r/(i-s),u=(t+e)/(t-e),d=(i+s)/(i-s),m,y;if(l)m=r/(a-r),y=a*r/(a-r);else if(o===_i)m=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===qr)m=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=_i,l=!1){let c=this.elements,h=2/(t-e),f=2/(i-s),u=-(t+e)/(t-e),d=-(i+s)/(i-s),m,y;if(l)m=1/(a-r),y=a/(a-r);else if(o===_i)m=-2/(a-r),y=-(a+r)/(a-r);else if(o===qr)m=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};ic.prototype.isMatrix4=!0;var Gt=ic,Ar=new z,Ci=new Gt,em=new z(0,0,0),tm=new z(1,1,1),Is=new z,ko=new z,oi=new z,df=new Gt,pf=new $i,Ki=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Nt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Nt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Nt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Nt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:gt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return df.makeRotationFromQuaternion(e),this.setFromRotationMatrix(df,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return pf.setFromEuler(this),this.setFromQuaternion(pf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ki.DEFAULT_ORDER="XYZ";var Ba=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},nm=0,mf=new z,Rr=new $i,cs=new Gt,Wo=new z,ya=new z,im=new z,sm=new $i,gf=new z(1,0,0),_f=new z(0,1,0),xf=new z(0,0,1),vf={type:"added"},rm={type:"removed"},Cr={type:"childadded",child:null},xh={type:"childremoved",child:null},vh=!0,yh=!0,tn=class n extends Ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:nm++}),this.uuid=Ys(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new z,t=new Ki,i=new $i,s=new z(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Gt},normalMatrix:{value:new yt}}),this.matrix=new Gt,this.matrixWorld=new Gt,this.matrixAutoUpdate=vh,this.matrixWorldAutoUpdate=yh,this.matrixWorldNeedsUpdate=!1,this.layers=new Ba,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Rr.setFromAxisAngle(e,t),this.quaternion.multiply(Rr),this}rotateOnWorldAxis(e,t){return Rr.setFromAxisAngle(e,t),this.quaternion.premultiply(Rr),this}rotateX(e){return this.rotateOnAxis(gf,e)}rotateY(e){return this.rotateOnAxis(_f,e)}rotateZ(e){return this.rotateOnAxis(xf,e)}translateOnAxis(e,t){return mf.copy(e).applyQuaternion(this.quaternion),this.position.add(mf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(gf,e)}translateY(e){return this.translateOnAxis(_f,e)}translateZ(e){return this.translateOnAxis(xf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(cs.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Wo.copy(e):Wo.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ya.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?cs.lookAt(ya,Wo,this.up):cs.lookAt(Wo,ya,this.up),this.quaternion.setFromRotationMatrix(cs),s&&(cs.extractRotation(s.matrixWorld),Rr.setFromRotationMatrix(cs),this.quaternion.premultiply(Rr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(dt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(vf),Cr.child=e,this.dispatchEvent(Cr),Cr.child=null):dt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(rm),xh.child=e,this.dispatchEvent(xh),xh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),cs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),cs.multiply(e.parent.matrixWorld)),e.applyMatrix4(cs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(vf),Cr.child=e,this.dispatchEvent(Cr),Cr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ya,e,im),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ya,sm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),f=a(e.shapes),u=a(e.skeletons),d=a(e.animations),m=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return xi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),vh}static set DEFAULT_MATRIX_AUTO_UPDATE(e){xi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),vh=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return xi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),yh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){xi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),yh=e}};tn.DEFAULT_UP=new z(0,1,0);var We=class extends tn{constructor(){super(),this.isGroup=!0,this.type="Group"}},am={type:"move"},Jr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new We,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new We,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new We,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let y of e.hand.values()){let p=t.getJointPose(y,i),g=this._getHandJoint(c,y);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,m=.005;c.inputState.pinching&&u>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(am)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new We;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Ld={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ii={h:0,s:0,l:0},Qs={h:0,s:0,l:0};function Mh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var vt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Nn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,zt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=zt.workingColorSpace){return this.r=e,this.g=t,this.b=i,zt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=zt.workingColorSpace){if(e=$p(e,1),t=Nt(t,0,1),i=Nt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Mh(a,r,e+1/3),this.g=Mh(a,r,e),this.b=Mh(a,r,e-1/3)}return zt.colorSpaceToWorking(this,s),this}setStyle(e,t=Nn){function i(r){r!==void 0&&parseFloat(r)<1&&gt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:gt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);gt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Nn){let i=Ld[e.toLowerCase()];return i!==void 0?this.setHex(i,t):gt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ps(e.r),this.g=ps(e.g),this.b=ps(e.b),this}copyLinearToSRGB(e){return this.r=Wr(e.r),this.g=Wr(e.g),this.b=Wr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Nn){return zt.workingToColorSpace(zn.copy(this),e),Math.round(Nt(zn.r*255,0,255))*65536+Math.round(Nt(zn.g*255,0,255))*256+Math.round(Nt(zn.b*255,0,255))}getHexString(e=Nn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=zt.workingColorSpace){zt.workingToColorSpace(zn.copy(this),t);let i=zn.r,s=zn.g,r=zn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=zt.workingColorSpace){return zt.workingToColorSpace(zn.copy(this),t),e.r=zn.r,e.g=zn.g,e.b=zn.b,e}getStyle(e=Nn){zt.workingToColorSpace(zn.copy(this),e);let t=zn.r,i=zn.g,s=zn.b;return e!==Nn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Ii),this.setHSL(Ii.h+e,Ii.s+t,Ii.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ii),e.getHSL(Qs),Ii.s===0&&(Ii.h=Qs.h),Qs.s===0&&(Qs.h=Ii.h);let i=dh(Ii.h,Qs.h,t),s=dh(Ii.s,Qs.s,t),r=dh(Ii.l,Qs.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},zn=new vt;vt.NAMES=Ld;var Ns=class extends tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ki,this.environmentIntensity=1,this.environmentRotation=new Ki,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Pi=new z,hs=new z,Sh=new z,us=new z,Ir=new z,Pr=new z,yf=new z,bh=new z,Eh=new z,wh=new z,Th=new en,Ah=new en,Rh=new en,$r=class n{constructor(e=new z,t=new z,i=new z){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Pi.subVectors(e,t),s.cross(Pi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Pi.subVectors(s,t),hs.subVectors(i,t),Sh.subVectors(e,t);let a=Pi.dot(Pi),o=Pi.dot(hs),l=Pi.dot(Sh),c=hs.dot(hs),h=hs.dot(Sh),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-o*h)*u,m=(a*h-o*l)*u;return r.set(1-d-m,m,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,us)===null?!1:us.x>=0&&us.y>=0&&us.x+us.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,us)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,us.x),l.addScaledVector(a,us.y),l.addScaledVector(o,us.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return Th.setScalar(0),Ah.setScalar(0),Rh.setScalar(0),Th.fromBufferAttribute(e,t),Ah.fromBufferAttribute(e,i),Rh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Th,r.x),a.addScaledVector(Ah,r.y),a.addScaledVector(Rh,r.z),a}static isFrontFacing(e,t,i,s){return Pi.subVectors(i,t),hs.subVectors(e,t),Pi.cross(hs).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Pi.subVectors(this.c,this.b),hs.subVectors(this.a,this.b),Pi.cross(hs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Ir.subVectors(s,i),Pr.subVectors(r,i),bh.subVectors(e,i);let l=Ir.dot(bh),c=Pr.dot(bh);if(l<=0&&c<=0)return t.copy(i);Eh.subVectors(e,s);let h=Ir.dot(Eh),f=Pr.dot(Eh);if(h>=0&&f<=h)return t.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(i).addScaledVector(Ir,a);wh.subVectors(e,r);let d=Ir.dot(wh),m=Pr.dot(wh);if(m>=0&&d<=m)return t.copy(r);let y=d*c-l*m;if(y<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(i).addScaledVector(Pr,o);let p=h*m-d*f;if(p<=0&&f-h>=0&&d-m>=0)return yf.subVectors(r,s),o=(f-h)/(f-h+(d-m)),t.copy(s).addScaledVector(yf,o);let g=1/(p+y+u);return a=y*g,o=u*g,t.copy(i).addScaledVector(Ir,a).addScaledVector(Pr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ji=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Li.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Li.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Li.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Li):Li.fromBufferAttribute(r,a),Li.applyMatrix4(e.matrixWorld),this.expandByPoint(Li);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Xo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Xo.copy(i.boundingBox)),Xo.applyMatrix4(e.matrixWorld),this.union(Xo)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Li),Li.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ma),qo.subVectors(this.max,Ma),Lr.subVectors(e.a,Ma),Dr.subVectors(e.b,Ma),Nr.subVectors(e.c,Ma),!Ch(om,Lr,Dr,Nr,qo)))return!1;Ps.subVectors(Dr,Lr),Ls.subVectors(Nr,Dr),er.subVectors(Lr,Nr);let t=[0,-Ps.z,Ps.y,0,-Ls.z,Ls.y,0,-er.z,er.y,Ps.z,0,-Ps.x,Ls.z,0,-Ls.x,er.z,0,-er.x,-Ps.y,Ps.x,0,-Ls.y,Ls.x,0,-er.y,er.x,0];return Ch(t,Lr,Dr,Nr,qo)?(Yo.crossVectors(Ps,Ls),t=[Yo.x,Yo.y,Yo.z],Ch(t,Lr,Dr,Nr,qo)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Li).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Li).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(fs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),fs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),fs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),fs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),fs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),fs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),fs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),fs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(fs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},fs=[new z,new z,new z,new z,new z,new z,new z,new z],Li=new z,Xo=new ji,Lr=new z,Dr=new z,Nr=new z,Ps=new z,Ls=new z,er=new z,Ma=new z,qo=new z,Yo=new z,tr=new z,om=[1,0,0,0,1,0,0,0,1];function Ch(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){tr.fromArray(n,r);let o=s.x*Math.abs(tr.x)+s.y*Math.abs(tr.y)+s.z*Math.abs(tr.z),l=e.dot(tr),c=t.dot(tr),h=i.dot(tr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Sn=new z,Zo=new me,lm=0,Qn=class extends Ji{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:lm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=yu,this.updateRanges=[],this.gpuType=pi,this.version=0,this._normalizationScale=e!==void 0?Wc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Zo.fromBufferAttribute(this,t),Zo.applyMatrix3(e),this.setXY(t,Zo.x,Zo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Sn.fromBufferAttribute(this,t),Sn.applyMatrix3(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Sn.fromBufferAttribute(this,t),Sn.applyMatrix4(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Sn.fromBufferAttribute(this,t),Sn.applyNormalMatrix(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Sn.fromBufferAttribute(this,t),Sn.transformDirection(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Id(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Pd(e,this.array)}};var za=class extends Qn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Ga=class extends Qn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var bt=class extends Qn{constructor(e,t,i){super(new Float32Array(e),t,i)}},cm=new ji,Sa=new z,Ih=new z,ms=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):cm.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Sa.subVectors(e,this.center);let t=Sa.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Sa,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ih.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Sa.copy(e.center).add(Ih)),this.expandByPoint(Sa.copy(e.center).sub(Ih))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},hm=0,gi=new Gt,Ph=new tn,Ur=new z,li=new ji,ba=new ji,Wi=new z,Jo=new z,$o=new z,hn=class n extends Ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hm++}),this.uuid=Ys(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Yp(e)?Ga:za)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new yt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return gi.makeRotationFromQuaternion(e),this.applyMatrix4(gi),this}rotateX(e){return gi.makeRotationX(e),this.applyMatrix4(gi),this}rotateY(e){return gi.makeRotationY(e),this.applyMatrix4(gi),this}rotateZ(e){return gi.makeRotationZ(e),this.applyMatrix4(gi),this}translate(e,t,i){return gi.makeTranslation(e,t,i),this.applyMatrix4(gi),this}scale(e,t,i){return gi.makeScale(e,t,i),this.applyMatrix4(gi),this}lookAt(e){return Ph.lookAt(e),Ph.updateMatrix(),this.applyMatrix4(Ph.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ur).negate(),this.translate(Ur.x,Ur.y,Ur.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new bt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&gt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ji);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){dt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];li.setFromBufferAttribute(r),this.morphTargetsRelative?(Jo.addVectors(this.boundingBox.min,li.min),$o.addVectors(this.boundingBox.max,li.max),this.boundingBox.expandByPoint(Jo),this.boundingBox.expandByPoint($o)):(this.boundingBox.expandByPoint(li.min),this.boundingBox.expandByPoint(li.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&dt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ms);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){dt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let i=this.boundingSphere.center;if(li.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];ba.setFromBufferAttribute(o),this.morphTargetsRelative?(Jo.addVectors(li.min,ba.min),$o.addVectors(li.max,ba.max),li.expandByPoint(Jo),li.expandByPoint($o)):(li.expandByPoint(ba.min),li.expandByPoint(ba.max))}li.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Wi.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Wi));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Wi.fromBufferAttribute(o,c),l&&(Ur.fromBufferAttribute(e,c),Wi.add(Ur)),s=Math.max(s,i.distanceToSquared(Wi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&dt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){dt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Qn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let G=0;G<i.count;G++)o[G]=new z,l[G]=new z;let h=new z,f=new z,u=new z,d=new me,m=new me,y=new me,p=new z,g=new z;function v(G,N,X){c[G]=c[N]=c[X]=1,h.fromBufferAttribute(i,G),f.fromBufferAttribute(i,N),u.fromBufferAttribute(i,X),d.fromBufferAttribute(r,G),m.fromBufferAttribute(r,N),y.fromBufferAttribute(r,X),f.sub(h),u.sub(h),m.sub(d),y.sub(d);let Y=1/(m.x*y.y-y.x*m.y);isFinite(Y)&&(p.copy(f).multiplyScalar(y.y).addScaledVector(u,-m.y).multiplyScalar(Y),g.copy(u).multiplyScalar(m.x).addScaledVector(f,-y.x).multiplyScalar(Y),o[G].add(p),o[N].add(p),o[X].add(p),l[G].add(g),l[N].add(g),l[X].add(g))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let G=0,N=A.length;G<N;++G){let X=A[G],Y=X.start,W=X.count;for(let w=Y,C=Math.min(e.count,Y+W);w<C;w+=3)v(e.getX(w+0),e.getX(w+1),e.getX(w+2))}let S=new z,P=new z,b=new z,_=new z;function E(G){b.fromBufferAttribute(s,G),_.copy(b);let N=o[G];S.copy(N),S.sub(b.multiplyScalar(b.dot(N))).normalize(),S.lengthSq()===0&&(Math.abs(_.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(_,S).normalize()),P.crossVectors(_,N);let Y=P.dot(l[G])<0?-1:1;a.setXYZW(G,S.x,S.y,S.z,Y)}for(let G=0,N=i.count;G<N;++G)c[G]&&E(G);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Qn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let s=new z,r=new z,a=new z,o=new z,l=new z,c=new z,h=new z,f=new z;if(e)for(let u=0,d=e.count;u<d;u+=3){let m=e.getX(u+0),y=e.getX(u+1),p=e.getX(u+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,p),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,p),o.add(h),l.add(h),c.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,d=t.count;u<d;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Wi.fromBufferAttribute(e,t),Wi.normalize(),e.setXYZ(t,Wi.x,Wi.y,Wi.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),d=0,m=0;for(let y=0,p=l.length;y<p;y++){o.isInterleavedBufferAttribute?d=l[y]*o.data.stride+o.offset:d=l[y]*h;for(let g=0;g<h;g++)u[m++]=c[d++]}return new Qn(u,h,f)}if(this.index===null)return gt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=e(u,i);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ol=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=yu,this.updateRanges=[],this.version=0,this.uuid=Ys()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Mf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Mf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Mf(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Ys()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var qn=new z,Ha=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?Wc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)qn.fromBufferAttribute(this,t),qn.applyMatrix4(e),this.setXYZ(t,qn.x,qn.y,qn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)qn.fromBufferAttribute(this,t),qn.applyNormalMatrix(e),this.setXYZ(t,qn.x,qn.y,qn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)qn.fromBufferAttribute(this,t),qn.transformDirection(e),this.setXYZ(t,qn.x,qn.y,qn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Fa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Qn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Fa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Id(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Pd(e,this.data.array)}},Lh=new z,um=new z,fm=new yt,Di=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Lh.subVectors(i,t).cross(um.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Lh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||fm.getNormalMatrix(e),s=this.coplanarPoint(Lh).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},dm=0,Ni=class extends Ji{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:dm++}),this.uuid=Ys(),this.name="",this.type="Material",this.blending=Ws,this.side=ks,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=tu,this.blendDst=nu,this.blendEquation=dr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new vt(0,0,0),this.blendAlpha=0,this.depthFunc=Xr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bl,this.stencilZFail=bl,this.stencilZPass=bl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){gt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){gt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new vt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Di().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new me().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new me().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Kr=class extends Ni{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new vt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Fr,Ea=new z,Or=new z,Br=new z,zr=new me,wa=new me,Dd=new Gt,Ko=new z,Ta=new z,jo=new z,Sf=new me,Dh=new me,bf=new me,Va=class extends tn{constructor(e=new Kr){if(super(),this.isSprite=!0,this.type="Sprite",Fr===void 0){Fr=new hn;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Ol(t,5);Fr.setIndex([0,1,2,0,2,3]),Fr.setAttribute("position",new Ha(i,3,0,!1)),Fr.setAttribute("uv",new Ha(i,2,3,!1))}this.geometry=Fr,this.material=e,this.center=new me(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&dt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Or.setFromMatrixScale(this.matrixWorld),Dd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Br.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Or.multiplyScalar(-Br.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;Qo(Ko.set(-.5,-.5,0),Br,a,Or,s,r),Qo(Ta.set(.5,-.5,0),Br,a,Or,s,r),Qo(jo.set(.5,.5,0),Br,a,Or,s,r),Sf.set(0,0),Dh.set(1,0),bf.set(1,1);let o=e.ray.intersectTriangle(Ko,Ta,jo,!1,Ea);if(o===null&&(Qo(Ta.set(-.5,.5,0),Br,a,Or,s,r),Dh.set(0,1),o=e.ray.intersectTriangle(Ko,jo,Ta,!1,Ea),o===null))return;let l=e.ray.origin.distanceTo(Ea);l<e.near||l>e.far||t.push({distance:l,point:Ea.clone(),uv:$r.getInterpolation(Ea,Ko,Ta,jo,Sf,Dh,bf,new me),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function Qo(n,e,t,i,s,r){zr.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(wa.x=r*zr.x-s*zr.y,wa.y=s*zr.x+r*zr.y):wa.copy(zr),n.copy(e),n.x+=wa.x,n.y+=wa.y,n.applyMatrix4(Dd)}var ds=new z,Nh=new z,el=new z,tl=new z,ka=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ds)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ds.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ds.copy(this.origin).addScaledVector(this.direction,t),ds.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Nh.copy(e).add(t).multiplyScalar(.5),el.copy(t).sub(e).normalize(),tl.copy(this.origin).sub(Nh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(el),o=tl.dot(this.direction),l=-tl.dot(el),c=tl.lengthSq(),h=Math.abs(1-a*a),f,u,d,m;if(h>0)if(f=a*l-o,u=a*o-l,m=r*h,f>=0)if(u>=-m)if(u<=m){let y=1/h;f*=y,u*=y,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-m?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=m?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Nh).addScaledVector(el,u),d}intersectSphere(e,t){if(e.radius<0)return null;ds.subVectors(e.center,this.origin);let i=ds.dot(this.direction),s=ds.dot(ds)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(o=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,ds)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=e.x-a.x,u=e.y-a.y,d=e.z-a.z,m=t.x-a.x,y=t.y-a.y,p=t.z-a.z,g=i.x-a.x,v=i.y-a.y,A=i.z-a.z,S=Math.abs(l),P=Math.abs(c),b=Math.abs(h),_,E,G,N,X,Y,W,w,C,L,T,I;if(S>=P&&S>=b?(G=l,Y=f,C=m,I=g,l>=0?(_=c,E=h,N=u,X=d,W=y,w=p,L=v,T=A):(_=h,E=c,N=d,X=u,W=p,w=y,L=A,T=v)):P>=b?(G=c,Y=u,C=y,I=v,c>=0?(_=h,E=l,N=d,X=f,W=p,w=m,L=A,T=g):(_=l,E=h,N=f,X=d,W=m,w=p,L=g,T=A)):(G=h,Y=d,C=p,I=A,h>=0?(_=l,E=c,N=f,X=u,W=m,w=y,L=g,T=v):(_=c,E=l,N=u,X=f,W=y,w=m,L=v,T=g)),G===0)return null;let U=_/G,F=E/G,V=1/G,Q=N-U*Y,oe=X-F*Y,B=W-U*C,j=w-F*C,ce=L-U*I,ue=T-F*I,fe=ce*j-ue*B,Le=Q*ue-oe*ce,Ve=B*oe-j*Q;if(s){if(fe<0||Le<0||Ve<0)return null}else if((fe<0||Le<0||Ve<0)&&(fe>0||Le>0||Ve>0))return null;let Ee=fe+Le+Ve;if(Ee===0)return null;let Je=V*(fe*Y+Le*C+Ve*I);return(Ee>0?Je<0:Je>0)?null:this.at(Je/Ee,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Jn=class extends Ni{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ki,this.combine=sc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ef=new Gt,nr=new ka,nl=new ms,wf=new z,il=new z,sl=new z,rl=new z,Tf=new z,Af=new z,Rf=new z,al=new me,ol=new me,ll=new me,Uh=new en,cl=new en,Cf=new z,hl=new z,cn=class extends tn{constructor(e=new hn,t=new Jn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){cl.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=l[c];f!==0&&(Uh.fromBufferAttribute(a[c],t),o?cl.addScaledVector(Uh,f):cl.addScaledVector(Uh.sub(i),f))}i.add(cl)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),nl.copy(i.boundingSphere),nl.applyMatrix4(r),nr.copy(e.ray).recast(e.near),!(nl.containsPoint(nr.origin)===!1&&(nr.intersectSphere(nl,wf)===null||nr.origin.distanceToSquared(wf)>(e.far-e.near)**2))&&(Ef.copy(r).invert(),nr.copy(e.ray).applyMatrix4(Ef),!(i.boundingBox!==null&&nr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,nr)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,y=u.length;m<y;m++){let p=u[m],g=a[p.materialIndex],v=Math.max(p.start,d.start),A=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let S=v,P=A;S<P;S+=3){let b=o.getX(S),_=o.getX(S+1),E=o.getX(S+2);s=ul(this,g,e,i,c,h,f,b,_,E),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),y=Math.min(o.count,d.start+d.count);for(let p=m,g=y;p<g;p+=3){let v=o.getX(p),A=o.getX(p+1),S=o.getX(p+2);s=ul(this,a,e,i,c,h,f,v,A,S),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,y=u.length;m<y;m++){let p=u[m],g=a[p.materialIndex],v=Math.max(p.start,d.start),A=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let S=v,P=A;S<P;S+=3){let b=S,_=S+1,E=S+2;s=ul(this,g,e,i,c,h,f,b,_,E),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let p=m,g=y;p<g;p+=3){let v=p,A=p+1,S=p+2;s=ul(this,a,e,i,c,h,f,v,A,S),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function pm(n,e,t,i,s,r,a,o){let l;if(e.side===Fn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===ks,o),l===null)return null;hl.copy(o),hl.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(hl);return c<t.near||c>t.far?null:{distance:c,point:hl.clone(),object:n}}function ul(n,e,t,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,il),n.getVertexAttribute("position",l,sl),n.getVertexAttribute("position",c,rl);let h=pm(n,e,t,i,il,sl,rl,Cf);if(h){let f=new z;$r.getBarycoord(Cf,il,sl,rl,f),s&&(n.getVertexAttribute("uv",o,al),n.getVertexAttribute("uv",l,ol),n.getVertexAttribute("uv",c,ll),h.uv=new me().addScaledVector(al,f.x).addScaledVector(ol,f.y).addScaledVector(ll,f.z)),r&&(n.getVertexAttribute("uv1",o,al),n.getVertexAttribute("uv1",l,ol),n.getVertexAttribute("uv1",c,ll),h.uv1=new me().addScaledVector(al,f.x).addScaledVector(ol,f.y).addScaledVector(ll,f.z)),a&&(n.getVertexAttribute("normal",o,Tf),n.getVertexAttribute("normal",l,Af),n.getVertexAttribute("normal",c,Rf),h.normal=new z().addScaledVector(Tf,f.x).addScaledVector(Af,f.y).addScaledVector(Rf,f.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new z,materialIndex:0};$r.getNormal(il,sl,rl,u.normal),h.face=u,h.barycoord=f}return h}var Wa=class extends Zn{constructor(e=null,t=1,i=1,s,r,a,o,l,c=gn,h=gn,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xa=class extends Qn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Gr=new Gt,If=new Gt,fl=[],Pf=new ji,mm=new Gt,Aa=new cn,Ra=new ms,hi=class extends cn{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Xa(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,mm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ji),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Gr),Pf.copy(e.boundingBox).applyMatrix4(Gr),this.boundingBox.union(Pf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ms),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Gr),Ra.copy(e.boundingSphere).applyMatrix4(Gr),this.boundingSphere.union(Ra)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Aa.geometry=this.geometry,Aa.material=this.material,Aa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ra.copy(this.boundingSphere),Ra.applyMatrix4(i),e.ray.intersectsSphere(Ra)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Gr),If.multiplyMatrices(i,Gr),Aa.matrixWorld=If,Aa.raycast(e,fl);for(let a=0,o=fl.length;a<o;a++){let l=fl[a];l.instanceId=r,l.object=this,t.push(l)}fl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Xa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Wa(new Float32Array(s*this.count),s,this.count,cc,pi));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ir=new ms,gm=new me(.5,.5),dl=new z,Us=class{constructor(e=new Di,t=new Di,i=new Di,s=new Di,r=new Di,a=new Di){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=_i,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],m=r[8],y=r[9],p=r[10],g=r[11],v=r[12],A=r[13],S=r[14],P=r[15];if(s[0].setComponents(c-a,d-h,g-m,P-v).normalize(),s[1].setComponents(c+a,d+h,g+m,P+v).normalize(),s[2].setComponents(c+o,d+f,g+y,P+A).normalize(),s[3].setComponents(c-o,d-f,g-y,P-A).normalize(),i)s[4].setComponents(l,u,p,S).normalize(),s[5].setComponents(c-l,d-u,g-p,P-S).normalize();else if(s[4].setComponents(c-l,d-u,g-p,P-S).normalize(),t===_i)s[5].setComponents(c+l,d+u,g+p,P+S).normalize();else if(t===qr)s[5].setComponents(l,u,p,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ir.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ir.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ir)}intersectsSprite(e){ir.center.set(0,0,0);let t=gm.distanceTo(e.center);return ir.radius=.7071067811865476+t,ir.applyMatrix4(e.matrixWorld),this.intersectsSphere(ir)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(dl.x=s.normal.x>0?e.max.x:e.min.x,dl.y=s.normal.y>0?e.max.y:e.min.y,dl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(dl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Lf=new Gt,Bl=class n{constructor(){this.coordinateSystem=_i,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Lf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Us),i[s].setFromProjectionMatrix(Lf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Us),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var jr=class extends Ni{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new vt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Df=new Gt,Wh=new ka,pl=new ms,ml=new z,qa=class extends tn{constructor(e=new hn,t=new jr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),pl.copy(i.boundingSphere),pl.applyMatrix4(s),pl.radius+=r,e.ray.intersectsSphere(pl)===!1)return;Df.copy(s).invert(),Wh.copy(e.ray).applyMatrix4(Df);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=i.index,f=i.attributes.position;if(c!==null){let u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let m=u,y=d;m<y;m++){let p=c.getX(m);ml.fromBufferAttribute(f,p),Nf(ml,p,l,s,e,t,this)}}else{let u=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let m=u,y=d;m<y;m++)ml.fromBufferAttribute(f,m),Nf(ml,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Nf(n,e,t,i,s,r,a){let o=Wh.distanceSqToPoint(n);if(o<t){let l=new z;Wh.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Ya=class extends Zn{constructor(e=[],t=vs,i,s,r,a,o,l,c,h){super(e,t,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},rr=class extends Zn{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var gs=class extends Zn{constructor(e,t,i=Fi,s,r,a,o=gn,l=gn,c,h=Zi,f=1){if(h!==Zi&&h!==ns)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Zr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Za=class extends gs{constructor(e,t=Fi,i=vs,s,r,a=gn,o=gn,l,c=Zi){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,i,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ja=class extends Zn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ui=class n extends hn{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,d=0;m("z","y","x",-1,-1,i,t,e,a,r,0),m("z","y","x",1,-1,i,t,-e,a,r,1),m("x","z","y",1,1,e,i,t,s,a,2),m("x","z","y",1,-1,e,i,-t,s,a,3),m("x","y","z",1,-1,e,t,i,s,r,4),m("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new bt(c,3)),this.setAttribute("normal",new bt(h,3)),this.setAttribute("uv",new bt(f,2));function m(y,p,g,v,A,S,P,b,_,E,G){let N=S/_,X=P/E,Y=S/2,W=P/2,w=b/2,C=_+1,L=E+1,T=0,I=0,U=new z;for(let F=0;F<L;F++){let V=F*X-W;for(let Q=0;Q<C;Q++){let oe=Q*N-Y;U[y]=oe*v,U[p]=V*A,U[g]=w,c.push(U.x,U.y,U.z),U[y]=0,U[p]=0,U[g]=b>0?1:-1,h.push(U.x,U.y,U.z),f.push(Q/_),f.push(1-F/E),T+=1}}for(let F=0;F<E;F++)for(let V=0;V<_;V++){let Q=u+V+C*F,oe=u+V+C*(F+1),B=u+(V+1)+C*(F+1),j=u+(V+1)+C*F;l.push(Q,oe,j),l.push(oe,B,j),I+=6}o.addGroup(d,I,G),d+=I,u+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Fs=class n extends hn{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=t/2,f=Math.PI/2*e,u=t,d=2*f+u,m=i*2+r,y=s+1,p=new z,g=new z;for(let v=0;v<=m;v++){let A=0,S=0,P=0,b=0;if(v<=i){let G=v/i,N=G*Math.PI/2;S=-h-e*Math.cos(N),P=e*Math.sin(N),b=-e*Math.cos(N),A=G*f}else if(v<=i+r){let G=(v-i)/r;S=-h+G*t,P=e,b=0,A=f+G*u}else{let G=(v-i-r)/i,N=G*Math.PI/2;S=h+e*Math.sin(N),P=e*Math.cos(N),b=e*Math.sin(N),A=f+u+G*f}let _=Math.max(0,Math.min(1,A/d)),E=0;v===0?E=-.5/s:v===m&&(E=.5/s);for(let G=0;G<=s;G++){let N=G/s,X=N*Math.PI*2,Y=Math.sin(X),W=Math.cos(X);g.x=-P*W,g.y=S,g.z=P*Y,o.push(g.x,g.y,g.z),p.set(-P*W,b,P*Y),p.normalize(),l.push(p.x,p.y,p.z),c.push(N+E,_)}if(v>0){let G=(v-1)*y;for(let N=0;N<s;N++){let X=G+N,Y=G+N+1,W=v*y+N,w=v*y+N+1;a.push(X,Y,W),a.push(Y,w,W)}}}this.setIndex(a),this.setAttribute("position",new bt(o,3)),this.setAttribute("normal",new bt(l,3)),this.setAttribute("uv",new bt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},$a=class n extends hn{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new z,h=new me;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=t;f++,u+=3){let d=i+f/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,l.push(h.x,h.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new bt(a,3)),this.setAttribute("normal",new bt(o,3)),this.setAttribute("uv",new bt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},vi=class n extends hn{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],m=0,y=[],p=i/2,g=0;v(),a===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new bt(f,3)),this.setAttribute("normal",new bt(u,3)),this.setAttribute("uv",new bt(d,2));function v(){let S=new z,P=new z,b=0,_=(t-e)/i;for(let E=0;E<=r;E++){let G=[],N=E/r,X=N*(t-e)+e;for(let Y=0;Y<=s;Y++){let W=Y/s,w=W*l+o,C=Math.sin(w),L=Math.cos(w);P.x=X*C,P.y=-N*i+p,P.z=X*L,f.push(P.x,P.y,P.z),S.set(C,_,L).normalize(),u.push(S.x,S.y,S.z),d.push(W,1-N),G.push(m++)}y.push(G)}for(let E=0;E<s;E++)for(let G=0;G<r;G++){let N=y[G][E],X=y[G+1][E],Y=y[G+1][E+1],W=y[G][E+1];(e>0||G!==0)&&(h.push(N,X,W),b+=3),(t>0||G!==r-1)&&(h.push(X,Y,W),b+=3)}c.addGroup(g,b,0),g+=b}function A(S){let P=m,b=new me,_=new z,E=0,G=S===!0?e:t,N=S===!0?1:-1;for(let Y=1;Y<=s;Y++)f.push(0,p*N,0),u.push(0,N,0),d.push(.5,.5),m++;let X=m;for(let Y=0;Y<=s;Y++){let w=Y/s*l+o,C=Math.cos(w),L=Math.sin(w);_.x=G*L,_.y=p*N,_.z=G*C,f.push(_.x,_.y,_.z),u.push(0,N,0),b.x=C*.5+.5,b.y=L*.5*N+.5,d.push(b.x,b.y),m++}for(let Y=0;Y<s;Y++){let W=P+Y,w=X+Y;S===!0?h.push(w,w+1,W):h.push(w+1,w,W),E+=3}c.addGroup(g,E,S===!0?1:2),g+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Qi=class n extends vi{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var fi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){gt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],u=i[s+1]-h,d=(a-h)/u;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new me:new z);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new z,s=[],r=[],a=[],o=new z,l=new Gt;for(let d=0;d<=e;d++){let m=d/e;s[d]=this.getTangentAt(m,new z)}r[0]=new z,a[0]=new z;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),u<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(Nt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,m))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Nt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Qr=class extends fi{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new me){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},zl=class extends Qr{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Su(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+f)+(l-o)/f;u*=h,d*=h,s(a,o,u,d)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var Uf=new z,Ff=new z,Fh=new Su,Oh=new Su,Bh=new Su,yi=class extends fi{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new z){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Ff.subVectors(s[0],s[1]).add(s[0]),c=Ff);let f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Uf.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Uf),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(f),d),y=Math.pow(f.distanceToSquared(u),d),p=Math.pow(u.distanceToSquared(h),d);y<1e-4&&(y=1),m<1e-4&&(m=y),p<1e-4&&(p=y),Fh.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,m,y,p),Oh.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,m,y,p),Bh.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,m,y,p)}else this.curveType==="catmullrom"&&(Fh.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),Oh.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Bh.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return i.set(Fh.calc(l),Oh.calc(l),Bh.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new z().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Of(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function _m(n,e){let t=1-n;return t*t*e}function xm(n,e){return 2*(1-n)*n*e}function vm(n,e){return n*n*e}function Ia(n,e,t,i){return _m(n,e)+xm(n,t)+vm(n,i)}function ym(n,e){let t=1-n;return t*t*t*e}function Mm(n,e){let t=1-n;return 3*t*t*n*e}function Sm(n,e){return 3*(1-n)*n*n*e}function bm(n,e){return n*n*n*e}function Pa(n,e,t,i,s){return ym(n,e)+Mm(n,t)+Sm(n,i)+bm(n,s)}var Ka=class extends fi{constructor(e=new me,t=new me,i=new me,s=new me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new me){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Pa(e,s.x,r.x,a.x,o.x),Pa(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Gl=class extends fi{constructor(e=new z,t=new z,i=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new z){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Pa(e,s.x,r.x,a.x,o.x),Pa(e,s.y,r.y,a.y,o.y),Pa(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ja=class extends fi{constructor(e=new me,t=new me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new me){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ea=class extends fi{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new z){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qa=class extends fi{constructor(e=new me,t=new me,i=new me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new me){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Ia(e,s.x,r.x,a.x),Ia(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},eo=class extends fi{constructor(e=new z,t=new z,i=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new z){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Ia(e,s.x,r.x,a.x),Ia(e,s.y,r.y,a.y),Ia(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Os=class extends fi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new me){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return i.set(Of(o,l.x,c.x,h.x,f.x),Of(o,l.y,c.y,h.y,f.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new me().fromArray(s))}return this}},Hl=Object.freeze({__proto__:null,ArcCurve:zl,CatmullRomCurve3:yi,CubicBezierCurve:Ka,CubicBezierCurve3:Gl,EllipseCurve:Qr,LineCurve:ja,LineCurve3:ea,QuadraticBezierCurve:Qa,QuadraticBezierCurve3:eo,SplineCurve:Os}),Vl=class extends fi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Hl[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Hl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Bs=class extends Vl{constructor(e){super(),this.type="Path",this.currentPoint=new me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new ja(this.currentPoint.clone(),new me(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Qa(this.currentPoint.clone(),new me(e,t),new me(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new Ka(this.currentPoint.clone(),new me(e,t),new me(i,s),new me(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Os(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let c=new Qr(e,t,i,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ei=class extends Bs{constructor(e){super(e),this.uuid=Ys(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Bs().fromJSON(s))}return this}};function Em(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=Nd(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=Cm(n,e,r,t)),n.length>80*t){o=n[0],l=n[1];let h=o,f=l;for(let u=t;u<s;u+=t){let d=n[u],m=n[u+1];d<o&&(o=d),m<l&&(l=m),d>h&&(h=d),m>f&&(f=m)}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}return to(r,a,t,o,l,c,0),a}function Nd(n,e,t,i,s){let r;if(s===Gm(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=Bf(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=Bf(a/i|0,n[a],n[a+1],r);return r&&ta(r,r.next)&&(io(r),r=r.next),r}function ar(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(ta(t,t.next)||mn(t.prev,t,t.next)===0)){if(io(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function to(n,e,t,i,s,r,a){if(!n)return;!a&&r&&Nm(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?Tm(n,i,s,r):wm(n)){e.push(l.i,n.i,c.i),io(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=Am(ar(n),e),to(n,e,t,i,s,r,2)):a===2&&Rm(n,e,t,i,s,r):to(ar(n),e,t,i,s,r,1);break}}}function wm(n){let e=n.prev,t=n,i=n.next;if(mn(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,h=Math.min(s,r,a),f=Math.min(o,l,c),u=Math.max(s,r,a),d=Math.max(o,l,c),m=i.next;for(;m!==e;){if(m.x>=h&&m.x<=u&&m.y>=f&&m.y<=d&&Ca(s,o,r,l,a,c,m.x,m.y)&&mn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Tm(n,e,t,i){let s=n.prev,r=n,a=n.next;if(mn(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,f=r.y,u=a.y,d=Math.min(o,l,c),m=Math.min(h,f,u),y=Math.max(o,l,c),p=Math.max(h,f,u),g=Xh(d,m,e,t,i),v=Xh(y,p,e,t,i),A=n.prevZ,S=n.nextZ;for(;A&&A.z>=g&&S&&S.z<=v;){if(A.x>=d&&A.x<=y&&A.y>=m&&A.y<=p&&A!==s&&A!==a&&Ca(o,h,l,f,c,u,A.x,A.y)&&mn(A.prev,A,A.next)>=0||(A=A.prevZ,S.x>=d&&S.x<=y&&S.y>=m&&S.y<=p&&S!==s&&S!==a&&Ca(o,h,l,f,c,u,S.x,S.y)&&mn(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;A&&A.z>=g;){if(A.x>=d&&A.x<=y&&A.y>=m&&A.y<=p&&A!==s&&A!==a&&Ca(o,h,l,f,c,u,A.x,A.y)&&mn(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;S&&S.z<=v;){if(S.x>=d&&S.x<=y&&S.y>=m&&S.y<=p&&S!==s&&S!==a&&Ca(o,h,l,f,c,u,S.x,S.y)&&mn(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Am(n,e){let t=n;do{let i=t.prev,s=t.next.next;!ta(i,s)&&Fd(i,t,t.next,s)&&no(i,s)&&no(s,i)&&(e.push(i.i,t.i,s.i),io(t),io(t.next),t=n=s),t=t.next}while(t!==n);return ar(t)}function Rm(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Om(a,o)){let l=Od(a,o);a=ar(a,a.next),l=ar(l,l.next),to(a,e,t,i,s,r,0),to(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function Cm(n,e,t,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,c=Nd(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Fm(c))}s.sort(Im);for(let r=0;r<s.length;r++)t=Pm(s[r],t);return t}function Im(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function Pm(n,e){let t=Lm(n,e);if(!t)return e;let i=Od(t,n);return ar(i,i.next),ar(t,t.next)}function Lm(n,e){let t=e,i=n.x,s=n.y,r=-1/0,a;if(ta(n,t))return t;do{if(ta(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=i&&f>r&&(r=f,a=t.x<t.next.x?t:t.next,f===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&Ud(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){let f=Math.abs(s-t.y)/(i-t.x);no(t,n)&&(f<h||f===h&&(t.x>a.x||t.x===a.x&&Dm(a,t)))&&(a=t,h=f)}t=t.next}while(t!==o);return a}function Dm(n,e){return mn(n.prev,n,e.prev)<0&&mn(e.next,n,n.next)<0}function Nm(n,e,t,i){let s=n;do s.z===0&&(s.z=Xh(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Um(s)}function Um(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function Xh(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Fm(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Ud(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function Ca(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&Ud(n,e,t,i,s,r,a,o)}function Om(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Bm(n,e)&&(no(n,e)&&no(e,n)&&zm(n,e)&&(mn(n.prev,n,e.prev)||mn(n,e.prev,e))||ta(n,e)&&mn(n.prev,n,n.next)>0&&mn(e.prev,e,e.next)>0)}function mn(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function ta(n,e){return n.x===e.x&&n.y===e.y}function Fd(n,e,t,i){let s=_l(mn(n,e,t)),r=_l(mn(n,e,i)),a=_l(mn(t,i,n)),o=_l(mn(t,i,e));return!!(s!==r&&a!==o||s===0&&gl(n,t,e)||r===0&&gl(n,i,e)||a===0&&gl(t,n,i)||o===0&&gl(t,e,i))}function gl(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function _l(n){return n>0?1:n<0?-1:0}function Bm(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Fd(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function no(n,e){return mn(n.prev,n,n.next)<0?mn(n,e,n.next)>=0&&mn(n,n.prev,e)>=0:mn(n,e,n.prev)<0||mn(n,n.next,e)<0}function zm(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Od(n,e){let t=qh(n.i,n.x,n.y),i=qh(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Bf(n,e,t,i){let s=qh(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function io(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function qh(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Gm(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Yh=class{static triangulate(e,t,i=2){return Em(e,t,i)}},Yi=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];zf(e),Gf(i,e);let a=e.length;t.forEach(zf);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Gf(i,t[l]);let o=Yh.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function zf(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Gf(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var or=class n extends hn{constructor(e=new ei([new me(.5,.5),new me(-.5,.5),new me(-.5,-.5),new me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new bt(s,3)),this.setAttribute("uv",new bt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:Hm,A,S=!1,P,b,_,E;if(g){A=g.getSpacedPoints(h),S=!0,u=!1;let se=g.isCatmullRomCurve3?g.closed:!1;P=g.computeFrenetFrames(h,se),b=new z,_=new z,E=new z}u||(p=0,d=0,m=0,y=0);let G=o.extractPoints(c),N=G.shape,X=G.holes;!Yi.isClockWise(N)&&(N=N.reverse());for(let se=0,Se=X.length;se<Se;se++){let pe=X[se];Yi.isClockWise(pe)&&(X[se]=pe.reverse())}function W(se){let pe=10000000000000001e-36,He=se[0];for(let we=1;we<=se.length;we++){let xt=we%se.length,Qe=se[xt],Lt=Qe.x-He.x,Bt=Qe.y-He.y,Ht=Lt*Lt+Bt*Bt,k=Math.max(Math.abs(Qe.x),Math.abs(Qe.y),Math.abs(He.x),Math.abs(He.y)),un=pe*k*k;if(Ht<=un){se.splice(xt,1),we--;continue}He=Qe}}W(N),X.forEach(W);let w=X.length,C=N;for(let se=0;se<w;se++){let Se=X[se];N=N.concat(Se)}function L(se,Se,pe){return Se||dt("ExtrudeGeometry: vec does not exist"),se.clone().addScaledVector(Se,pe)}let T=N.length;function I(se,Se,pe){let He,we,xt,Qe=se.x-Se.x,Lt=se.y-Se.y,Bt=pe.x-se.x,Ht=pe.y-se.y,k=Qe*Qe+Lt*Lt,un=Qe*Ht-Lt*Bt;if(Math.abs(un)>Number.EPSILON){let Dt=Math.sqrt(k),Jt=Math.sqrt(Bt*Bt+Ht*Ht),Re=Se.x-Lt/Dt,Qt=Se.y+Qe/Dt,rt=pe.x-Ht/Jt,lt=pe.y+Bt/Jt,R=((rt-Re)*Ht-(lt-Qt)*Bt)/(Qe*Ht-Lt*Bt);He=Re+Qe*R-se.x,we=Qt+Lt*R-se.y;let x=He*He+we*we;if(x<=2)return new me(He,we);xt=Math.sqrt(x/2)}else{let Dt=!1;Qe>Number.EPSILON?Bt>Number.EPSILON&&(Dt=!0):Qe<-Number.EPSILON?Bt<-Number.EPSILON&&(Dt=!0):Math.sign(Lt)===Math.sign(Ht)&&(Dt=!0),Dt?(He=-Lt,we=Qe,xt=Math.sqrt(k)):(He=Qe,we=Lt,xt=Math.sqrt(k/2))}return new me(He/xt,we/xt)}let U=[];for(let se=0,Se=C.length,pe=Se-1,He=se+1;se<Se;se++,pe++,He++)pe===Se&&(pe=0),He===Se&&(He=0),U[se]=I(C[se],C[pe],C[He]);let F=[],V,Q=U.concat();for(let se=0,Se=w;se<Se;se++){let pe=X[se];V=[];for(let He=0,we=pe.length,xt=we-1,Qe=He+1;He<we;He++,xt++,Qe++)xt===we&&(xt=0),Qe===we&&(Qe=0),V[He]=I(pe[He],pe[xt],pe[Qe]);F.push(V),Q=Q.concat(V)}let oe;if(p===0)oe=Yi.triangulateShape(C,X);else{let se=[],Se=[];for(let pe=0;pe<p;pe++){let He=pe/p,we=d*Math.cos(He*Math.PI/2),xt=m*Math.sin(He*Math.PI/2)+y;for(let Qe=0,Lt=C.length;Qe<Lt;Qe++){let Bt=L(C[Qe],U[Qe],xt);Le(Bt.x,Bt.y,-we),He===0&&se.push(Bt)}for(let Qe=0,Lt=w;Qe<Lt;Qe++){let Bt=X[Qe];V=F[Qe];let Ht=[];for(let k=0,un=Bt.length;k<un;k++){let Dt=L(Bt[k],V[k],xt);Le(Dt.x,Dt.y,-we),He===0&&Ht.push(Dt)}He===0&&Se.push(Ht)}}oe=Yi.triangulateShape(se,Se)}let B=oe.length,j=m+y;for(let se=0;se<T;se++){let Se=u?L(N[se],Q[se],j):N[se];S?(_.copy(P.normals[0]).multiplyScalar(Se.x),b.copy(P.binormals[0]).multiplyScalar(Se.y),E.copy(A[0]).add(_).add(b),Le(E.x,E.y,E.z)):Le(Se.x,Se.y,0)}for(let se=1;se<=h;se++)for(let Se=0;Se<T;Se++){let pe=u?L(N[Se],Q[Se],j):N[Se];S?(_.copy(P.normals[se]).multiplyScalar(pe.x),b.copy(P.binormals[se]).multiplyScalar(pe.y),E.copy(A[se]).add(_).add(b),Le(E.x,E.y,E.z)):Le(pe.x,pe.y,f/h*se)}for(let se=p-1;se>=0;se--){let Se=se/p,pe=d*Math.cos(Se*Math.PI/2),He=m*Math.sin(Se*Math.PI/2)+y;for(let we=0,xt=C.length;we<xt;we++){let Qe=L(C[we],U[we],He);Le(Qe.x,Qe.y,f+pe)}for(let we=0,xt=X.length;we<xt;we++){let Qe=X[we];V=F[we];for(let Lt=0,Bt=Qe.length;Lt<Bt;Lt++){let Ht=L(Qe[Lt],V[Lt],He);S?Le(Ht.x,Ht.y+A[h-1].y,A[h-1].x+pe):Le(Ht.x,Ht.y,f+pe)}}}ce(),ue();function ce(){let se=s.length/3;if(u){let Se=0,pe=T*Se;for(let He=0;He<B;He++){let we=oe[He];Ve(we[2]+pe,we[1]+pe,we[0]+pe)}Se=h+p*2,pe=T*Se;for(let He=0;He<B;He++){let we=oe[He];Ve(we[0]+pe,we[1]+pe,we[2]+pe)}}else{for(let Se=0;Se<B;Se++){let pe=oe[Se];Ve(pe[2],pe[1],pe[0])}for(let Se=0;Se<B;Se++){let pe=oe[Se];Ve(pe[0]+T*h,pe[1]+T*h,pe[2]+T*h)}}i.addGroup(se,s.length/3-se,0)}function ue(){let se=s.length/3,Se=0;fe(C,Se),Se+=C.length;for(let pe=0,He=X.length;pe<He;pe++){let we=X[pe];fe(we,Se),Se+=we.length}i.addGroup(se,s.length/3-se,1)}function fe(se,Se){let pe=se.length;for(;--pe>=0;){let He=pe,we=pe-1;we<0&&(we=se.length-1);for(let xt=0,Qe=h+p*2;xt<Qe;xt++){let Lt=T*xt,Bt=T*(xt+1),Ht=Se+He+Lt,k=Se+we+Lt,un=Se+we+Bt,Dt=Se+He+Bt;Ee(Ht,k,un,Dt)}}}function Le(se,Se,pe){l.push(se),l.push(Se),l.push(pe)}function Ve(se,Se,pe){Je(se),Je(Se),Je(pe);let He=s.length/3,we=v.generateTopUV(i,s,He-3,He-2,He-1);qe(we[0]),qe(we[1]),qe(we[2])}function Ee(se,Se,pe,He){Je(se),Je(Se),Je(He),Je(Se),Je(pe),Je(He);let we=s.length/3,xt=v.generateSideWallUV(i,s,we-6,we-3,we-2,we-1);qe(xt[0]),qe(xt[1]),qe(xt[3]),qe(xt[1]),qe(xt[2]),qe(xt[3])}function Je(se){s.push(l[se*3+0]),s.push(l[se*3+1]),s.push(l[se*3+2])}function qe(se){r.push(se.x),r.push(se.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Vm(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Hl[s.type]().fromJSON(s)),new n(i,e.options)}},Hm={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new me(r,a),new me(o,l),new me(c,h)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],h=e[i*3+1],f=e[i*3+2],u=e[s*3],d=e[s*3+1],m=e[s*3+2],y=e[r*3],p=e[r*3+1],g=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new me(a,1-l),new me(c,1-f),new me(u,1-m),new me(y,1-g)]:[new me(o,1-l),new me(h,1-f),new me(d,1-m),new me(p,1-g)]}};function Vm(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var _s=class n extends hn{constructor(e=[new me(0,-.5),new me(.5,0),new me(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Nt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,f=new z,u=new me,d=new z,m=new z,y=new z,p=0,g=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:p=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,d.x=g*1,d.y=-p,d.z=g*0,y.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:p=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,d.x=g*1,d.y=-p,d.z=g*0,m.copy(d),d.x+=y.x,d.y+=y.y,d.z+=y.z,d.normalize(),l.push(d.x,d.y,d.z),y.copy(m)}for(let v=0;v<=t;v++){let A=i+v*h*s,S=Math.sin(A),P=Math.cos(A);for(let b=0;b<=e.length-1;b++){f.x=e[b].x*S,f.y=e[b].y,f.z=e[b].x*P,a.push(f.x,f.y,f.z),u.x=v/t,u.y=b/(e.length-1),o.push(u.x,u.y);let _=l[3*b+0]*S,E=l[3*b+1],G=l[3*b+0]*P;c.push(_,E,G)}}for(let v=0;v<t;v++)for(let A=0;A<e.length-1;A++){let S=A+v*e.length,P=S,b=S+e.length,_=S+e.length+1,E=S+1;r.push(P,b,E),r.push(_,E,b)}this.setIndex(r),this.setAttribute("position",new bt(a,3)),this.setAttribute("uv",new bt(o,2)),this.setAttribute("normal",new bt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var $n=class n extends hn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,f=e/o,u=t/l,d=[],m=[],y=[],p=[];for(let g=0;g<h;g++){let v=g*u-a;for(let A=0;A<c;A++){let S=A*f-r;m.push(S,-v,0),y.push(0,0,1),p.push(A/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<o;v++){let A=v+c*g,S=v+c*(g+1),P=v+1+c*(g+1),b=v+1+c*g;d.push(A,S,b),d.push(S,P,b)}this.setIndex(d),this.setAttribute("position",new bt(m,3)),this.setAttribute("normal",new bt(y,3)),this.setAttribute("uv",new bt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},so=class n extends hn{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],h=[],f=e,u=(t-e)/s,d=new z,m=new me;for(let y=0;y<=s;y++){for(let p=0;p<=i;p++){let g=r+p/i*a;d.x=f*Math.cos(g),d.y=f*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/t+1)/2,m.y=(d.y/t+1)/2,h.push(m.x,m.y)}f+=u}for(let y=0;y<s;y++){let p=y*(i+1);for(let g=0;g<i;g++){let v=g+p,A=v,S=v+i+1,P=v+i+2,b=v+1;o.push(A,S,b),o.push(S,P,b)}}this.setIndex(o),this.setAttribute("position",new bt(l,3)),this.setAttribute("normal",new bt(c,3)),this.setAttribute("uv",new bt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},xs=class n extends hn{constructor(e=new ei([new me(0,.5),new me(-.5,-.5),new me(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new bt(s,3)),this.setAttribute("normal",new bt(r,3)),this.setAttribute("uv",new bt(a,2));function c(h){let f=s.length/3,u=h.extractPoints(t),d=u.shape,m=u.holes;Yi.isClockWise(d)===!1&&(d=d.reverse());for(let p=0,g=m.length;p<g;p++){let v=m[p];Yi.isClockWise(v)===!0&&(m[p]=v.reverse())}let y=Yi.triangulateShape(d,m);for(let p=0,g=m.length;p<g;p++){let v=m[p];d=d.concat(v)}for(let p=0,g=d.length;p<g;p++){let v=d[p];s.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let p=0,g=y.length;p<g;p++){let v=y[p],A=v[0]+f,S=v[1]+f,P=v[2]+f;i.push(A,S,P),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return km(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];i.push(a)}return new n(i,e.curveSegments)}};function km(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}var Ui=class n extends hn{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new z,u=new z,d=[],m=[],y=[],p=[];for(let g=0;g<=i;g++){let v=[],A=g/i,S=a+A*o,P=e*Math.cos(S),b=Math.sqrt(e*e-P*P),_=0;g===0&&a===0?_=.5/t:g===i&&l===Math.PI&&(_=-.5/t);for(let E=0;E<=t;E++){let G=E/t,N=s+G*r;f.x=-b*Math.cos(N),f.y=P,f.z=b*Math.sin(N),m.push(f.x,f.y,f.z),u.copy(f).normalize(),y.push(u.x,u.y,u.z),p.push(G+_,1-A),v.push(c++)}h.push(v)}for(let g=0;g<i;g++)for(let v=0;v<t;v++){let A=h[g][v+1],S=h[g][v],P=h[g+1][v],b=h[g+1][v+1];(g!==0||a>0)&&d.push(A,S,b),(g!==i-1||l<Math.PI)&&d.push(S,P,b)}this.setIndex(d),this.setAttribute("position",new bt(m,3)),this.setAttribute("normal",new bt(y,3)),this.setAttribute("uv",new bt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var zs=class n extends hn{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],f=[],u=new z,d=new z,m=new z;for(let y=0;y<=i;y++){let p=a+y/i*o;for(let g=0;g<=s;g++){let v=g/s*r;d.x=(e+t*Math.cos(p))*Math.cos(v),d.y=(e+t*Math.cos(p))*Math.sin(v),d.z=t*Math.sin(p),c.push(d.x,d.y,d.z),u.x=e*Math.cos(v),u.y=e*Math.sin(v),m.subVectors(d,u).normalize(),h.push(m.x,m.y,m.z),f.push(g/s),f.push(y/i)}}for(let y=1;y<=i;y++)for(let p=1;p<=s;p++){let g=(s+1)*y+p-1,v=(s+1)*(y-1)+p-1,A=(s+1)*(y-1)+p,S=(s+1)*y+p;l.push(g,v,S),l.push(v,A,S)}this.setIndex(l),this.setAttribute("position",new bt(c,3)),this.setAttribute("normal",new bt(h,3)),this.setAttribute("uv",new bt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Mi=class n extends hn{constructor(e=new eo(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new z,l=new z,c=new me,h=new z,f=[],u=[],d=[],m=[];y(),this.setIndex(m),this.setAttribute("position",new bt(f,3)),this.setAttribute("normal",new bt(u,3)),this.setAttribute("uv",new bt(d,2));function y(){for(let A=0;A<t;A++)p(A);p(r===!1?t:0),v(),g()}function p(A){h=e.getPointAt(A/t,h);let S=a.normals[A],P=a.binormals[A];for(let b=0;b<=s;b++){let _=b/s*Math.PI*2,E=Math.sin(_),G=-Math.cos(_);l.x=G*S.x+E*P.x,l.y=G*S.y+E*P.y,l.z=G*S.z+E*P.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,f.push(o.x,o.y,o.z)}}function g(){for(let A=1;A<=t;A++)for(let S=1;S<=s;S++){let P=(s+1)*(A-1)+(S-1),b=(s+1)*A+(S-1),_=(s+1)*A+S,E=(s+1)*(A-1)+S;m.push(P,b,E),m.push(b,_,E)}}function v(){for(let A=0;A<=t;A++)for(let S=0;S<=s;S++)c.x=A/t,c.y=S/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Hl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function gr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Hf(s))s.isRenderTargetTexture?(gt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Hf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Gn(n){let e={};for(let t=0;t<n.length;t++){let i=gr(n[t]);for(let s in i)e[s]=i[s]}return e}function Hf(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Wm(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function bu(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:zt.workingColorSpace}var Bd={clone:gr,merge:Gn},Xm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Si=class extends Ni{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xm,this.fragmentShader=qm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=gr(e.uniforms),this.uniformsGroups=Wm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new vt().setHex(s.value);break;case"v2":this.uniforms[i].value=new me().fromArray(s.value);break;case"v3":this.uniforms[i].value=new z().fromArray(s.value);break;case"v4":this.uniforms[i].value=new en().fromArray(s.value);break;case"m3":this.uniforms[i].value=new yt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Gt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},kl=class extends Si{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},es=class extends Ni{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yo,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ki,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},lr=class extends es{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new me(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new vt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new vt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new vt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return Nt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return xi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){xi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var ro=class extends Ni{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yo,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ki,this.combine=sc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Wl=class extends Ni{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Xl=class extends Ni{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Hr(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function xl(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Gs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ql=class extends Gs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Hh,endingEnd:Hh}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Vh:r=e,o=2*t-i;break;case kh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Vh:a=e,l=2*i-t;break;case kh:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,m=(i-t)/(s-t),y=m*m,p=y*m,g=-u*p+2*u*y-u*m,v=(1+u)*p+(-1.5-2*u)*y+(-.5+u)*m+1,A=(-1-d)*p+(1.5+d)*y+.5*m,S=d*p-d*y;for(let P=0;P!==o;++P)r[P]=g*a[h+P]+v*a[c+P]+A*a[l+P]+S*a[f+P];return r}},Yl=class extends Gs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(s-t),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},Zl=class extends Gs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Jl=class extends Gs{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let m=(i-t)/(s-t),y=1-m;for(let p=0;p!==o;++p)r[p]=a[c+p]*y+a[l+p]*m;return r}let u=o*2,d=e-1;for(let m=0;m!==o;++m){let y=a[c+m],p=a[l+m],g=d*u+m*2,v=f[g],A=f[g+1],S=e*u+m*2,P=h[S],b=h[S+1],_=Zm(i,t,v,P,s);r[m]=zd(_,y,A,b,p)}return r}};function zd(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function Ym(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function Zm(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=zd(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=Ym(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var di=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Hr(t,this.TimeBufferType),this.values=Hr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Hr(e.times,Array),values:Hr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),xl(e.settings)&&(i.settings={inTangents:Hr(e.settings.inTangents,Array),outTangents:Hr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Zl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Yl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ql(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Jl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case La:t=this.InterpolantFactoryMethodDiscrete;break;case Ll:t=this.InterpolantFactoryMethodLinear;break;case Sl:t=this.InterpolantFactoryMethodSmooth;break;case Gh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return gt("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return La;case this.InterpolantFactoryMethodLinear:return Ll;case this.InterpolantFactoryMethodSmooth:return Sl;case this.InterpolantFactoryMethodBezier:return Gh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;xl(this.settings)&&(Vf(this.settings.inTangents,e),Vf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;xl(this.settings)&&(kf(this.settings.inTangents,e),kf(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(dt("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(dt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){dt("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){dt("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Jp(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){dt("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Sl,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let f=o*i,u=f-i,d=f+i;for(let m=0;m!==i;++m){let y=t[f+m];if(y!==t[u+m]||y!==t[d+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*i,u=a*i;for(let d=0;d!==i;++d)t[u+d]=t[f+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,xl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Vf(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function kf(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}di.prototype.ValueTypeName="";di.prototype.TimeBufferType=Float32Array;di.prototype.ValueBufferType=Float32Array;di.prototype.DefaultInterpolation=Ll;var Hs=class extends di{constructor(e,t,i){super(e,t,i)}};Hs.prototype.ValueTypeName="bool";Hs.prototype.ValueBufferType=Array;Hs.prototype.DefaultInterpolation=La;Hs.prototype.InterpolantFactoryMethodLinear=void 0;Hs.prototype.InterpolantFactoryMethodSmooth=void 0;var $l=class extends di{constructor(e,t,i,s){super(e,t,i,s)}};$l.prototype.ValueTypeName="color";var Kl=class extends di{constructor(e,t,i,s){super(e,t,i,s)}};Kl.prototype.ValueTypeName="number";var jl=class extends Gs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)$i.slerpFlat(r,0,a,c-o,a,c,l);return r}},ao=class extends di{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new jl(this.times,this.values,this.getValueSize(),e)}};ao.prototype.ValueTypeName="quaternion";ao.prototype.InterpolantFactoryMethodSmooth=void 0;var Vs=class extends di{constructor(e,t,i){super(e,t,i)}};Vs.prototype.ValueTypeName="string";Vs.prototype.ValueBufferType=Array;Vs.prototype.DefaultInterpolation=La;Vs.prototype.InterpolantFactoryMethodLinear=void 0;Vs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ql=class extends di{constructor(e,t,i,s){super(e,t,i,s)}};Ql.prototype.ValueTypeName="vector";var ec=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],m=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Gd=new ec,tc=class{constructor(e){this.manager=e!==void 0?e:Gd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};tc.DEFAULT_MATERIAL_NAME="__DEFAULT";var na=class extends tn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new vt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ia=class extends na{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new vt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},zh=new Gt,Wf=new z,Xf=new z,oo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new me(512,512),this.mapType=ti,this.map=null,this.mapPass=null,this.matrix=new Gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Us,this._frameExtents=new me(1,1),this._viewportCount=1,this._viewports=[new en(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Wf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Wf),Xf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Xf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){zh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(zh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===qr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(zh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},vl=new z,yl=new $i,Xi=new z,lo=class extends tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Gt,this.projectionMatrix=new Gt,this.projectionMatrixInverse=new Gt,this.coordinateSystem=_i,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(vl,yl,Xi),Xi.x===1&&Xi.y===1&&Xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vl,yl,Xi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(vl,yl,Xi),Xi.x===1&&Xi.y===1&&Xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vl,yl,Xi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ds=new z,qf=new me,Yf=new me,Un=class extends lo{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Dl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(fh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Dl*2*Math.atan(Math.tan(fh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ds.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ds.x,Ds.y).multiplyScalar(-e/Ds.z),Ds.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ds.x,Ds.y).multiplyScalar(-e/Ds.z)}getViewSize(e,t){return this.getViewBounds(e,qf,Yf),t.subVectors(Yf,qf)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(fh*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Zh=class extends oo{constructor(){super(new Un(90,1,.5,500)),this.isPointLightShadow=!0}},cr=class extends na{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Zh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},co=class extends lo{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Jh=class extends oo{constructor(){super(new co(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},sa=class extends na{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.target=new tn,this.shadow=new Jh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Vr=-90,kr=1,ra=class extends tn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Un(Vr,kr,e,t);s.layers=this.layers,this.add(s);let r=new Un(Vr,kr,e,t);r.layers=this.layers,this.add(r);let a=new Un(Vr,kr,e,t);a.layers=this.layers,this.add(a);let o=new Un(Vr,kr,e,t);o.layers=this.layers,this.add(o);let l=new Un(Vr,kr,e,t);l.layers=this.layers,this.add(l);let c=new Un(Vr,kr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===_i)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===qr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=y,e.setRenderTarget(i,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,u,d),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},nc=class extends Un{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Eu="\\[\\]\\.:\\/",Jm=new RegExp("["+Eu+"]","g"),wu="[^"+Eu+"]",$m="[^"+Eu.replace("\\.","")+"]",Km=/((?:WC+[\/:])*)/.source.replace("WC",wu),jm=/(WCOD+)?/.source.replace("WCOD",$m),Qm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wu),e0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wu),t0=new RegExp("^"+Km+jm+Qm+e0+"$"),n0=["material","materials","bones","map"],Ml=["__proto__","constructor","prototype"],$h=class{constructor(e,t,i){let s=i||ln.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},ln=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Jm,"")}static parseTrackName(e){let t=t0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);n0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){gt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ml.includes(i)||Ml.includes(t.objectIndex)||Ml.includes(s)||Ml.includes(r)){dt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){dt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){dt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){dt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){dt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){dt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;dt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){dt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ln.Composite=$h;ln.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ln.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ln.prototype.GetterByBindingType=[ln.prototype._getValue_direct,ln.prototype._getValue_array,ln.prototype._getValue_arrayElement,ln.prototype._getValue_toArray];ln.prototype.SetterByBindingTypeAndVersioning=[[ln.prototype._setValue_direct,ln.prototype._setValue_direct_setNeedsUpdate,ln.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ln.prototype._setValue_array,ln.prototype._setValue_array_setNeedsUpdate,ln.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ln.prototype._setValue_arrayElement,ln.prototype._setValue_arrayElement_setNeedsUpdate,ln.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ln.prototype._setValue_fromArray,ln.prototype._setValue_fromArray_setNeedsUpdate,ln.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var iy=new Float32Array(1);var Pu=class Pu{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};Pu.prototype.isMatrix2=!0;var Kh=Pu;function Tu(n,e,t,i){let s=i0(i);switch(t){case mu:return n*e;case cc:return n*e/s.components*s.byteLength;case hc:return n*e/s.components*s.byteLength;case qs:return n*e*2/s.components*s.byteLength;case uc:return n*e*2/s.components*s.byteLength;case gu:return n*e*3/s.components*s.byteLength;case Bi:return n*e*4/s.components*s.byteLength;case fc:return n*e*4/s.components*s.byteLength;case po:case mo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case go:case _o:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case pc:case gc:return Math.max(n,16)*Math.max(e,8)/4;case dc:case mc:return Math.max(n,8)*Math.max(e,8)/2;case _c:case xc:case yc:case Mc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case vc:case xo:case Sc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case bc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ec:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case wc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Tc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Ac:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Rc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Cc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Ic:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Pc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Lc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Dc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Nc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Uc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Fc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Oc:case Bc:case zc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Gc:case Hc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case vo:case Vc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function i0(n){switch(n){case ti:case uu:return{byteLength:1,components:1};case oa:case fu:case Oi:return{byteLength:2,components:1};case oc:case lc:return{byteLength:2,components:4};case Fi:case ac:case pi:return{byteLength:4,components:1};case du:case pu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?gt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function lp(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function r0(n){let e=new WeakMap;function t(l,c){let h=l.array,f=l.usage,u=h.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,h,f),l.onUploadCallback();let m;if(h instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=n.HALF_FLOAT;else if(h instanceof Uint16Array)m=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=n.SHORT;else if(h instanceof Uint32Array)m=n.UNSIGNED_INT;else if(h instanceof Int32Array)m=n.INT;else if(h instanceof Int8Array)m=n.BYTE;else if(h instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let f=c.array,u=c.updateRanges;if(n.bindBuffer(h,l),u.length===0)n.bufferSubData(h,0,f);else{u.sort(s);let d=0;for(let m=1;m<u.length;m++){let y=u[d],p=u[m];p.start<=y.start+y.count+1?y.count=Math.max(y.count,p.start+p.count-y.start):(++d,u[d]=p)}u.length=d+1;for(let m=0,y=u.length;m<y;m++){let p=u[m];n.bufferSubData(h,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var a0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,o0=`#ifdef USE_ALPHAHASH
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
#endif`,l0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,c0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,h0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,u0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,f0=`#ifdef USE_AOMAP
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
#endif`,d0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,p0=`#ifdef USE_BATCHING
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
#endif`,m0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,g0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,x0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,v0=`#ifdef USE_IRIDESCENCE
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
#endif`,y0=`#ifdef USE_BUMPMAP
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
#endif`,M0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,S0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,b0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,E0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,w0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,T0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,A0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,R0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,C0=`#define PI 3.141592653589793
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
} // validated`,I0=`vec3 transformedNormal = objectNormal;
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
#endif`,P0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,L0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,D0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,N0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,U0="gl_FragColor = linearToOutputTexel( gl_FragColor );",F0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,O0=`#ifdef USE_ENVMAP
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
#endif`,B0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,z0=`#ifdef USE_ENVMAP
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
#endif`,G0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,H0=`#ifdef USE_ENVMAP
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
#endif`,V0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,k0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,W0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,X0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,q0=`#ifdef USE_GRADIENTMAP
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
}`,Y0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Z0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,J0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,K0=`#ifdef USE_ANISOTROPY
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
#endif`,j0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Q0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,eg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,tg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ng=`PhysicalMaterial material;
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
#endif`,ig=`uniform sampler2D dfgLUT;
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
}`,sg=`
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
#endif`,rg=`#if defined( RE_IndirectDiffuse )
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
#endif`,ag=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,og=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,lg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ug=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,fg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,dg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,pg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,mg=`#if defined( USE_POINTS_UV )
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
#endif`,gg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_g=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,vg=`#if defined( USE_MORPHCOLORS )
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
#endif`,yg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mg=`#ifdef USE_MORPHTARGETS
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
#endif`,Sg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Eg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,wg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ag=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Rg=`#ifdef USE_NORMALMAP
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
#endif`,Cg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ig=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Pg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Lg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Dg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ng=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ug=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Fg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Og=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Bg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Gg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Wg=`float getShadowMask() {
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
}`,Xg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qg=`#ifdef USE_SKINNING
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
#endif`,Yg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Zg=`#ifdef USE_SKINNING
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
#endif`,Jg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$g=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Kg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,jg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Qg=`#ifdef USE_TRANSMISSION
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
#endif`,e_=`#ifdef USE_TRANSMISSION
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
#endif`,t_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,n_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
}`,a_=`uniform sampler2D t2D;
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
}`,o_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,l_=`uniform float backgroundBlurriness;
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
}`,__=`uniform float scale;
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
}`,x_=`uniform vec3 diffuse;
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
}`,v_=`#include <common>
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
}`,y_=`uniform vec3 diffuse;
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
}`,M_=`#define LAMBERT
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
}`,S_=`#define LAMBERT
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
}`,b_=`#define MATCAP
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
}`,E_=`#define MATCAP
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
}`,w_=`#define NORMAL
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
}`,T_=`#define NORMAL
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
}`,A_=`#define PHONG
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
}`,R_=`#define PHONG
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
}`,C_=`#define STANDARD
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
}`,L_=`#define TOON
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
}`,D_=`uniform float size;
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
}`,N_=`uniform vec3 diffuse;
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
}`,F_=`uniform vec3 color;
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
}`,O_=`uniform float rotation;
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
}`,B_=`uniform vec3 diffuse;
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
}`,Ut={alphahash_fragment:a0,alphahash_pars_fragment:o0,alphamap_fragment:l0,alphamap_pars_fragment:c0,alphatest_fragment:h0,alphatest_pars_fragment:u0,aomap_fragment:f0,aomap_pars_fragment:d0,batching_pars_vertex:p0,batching_vertex:m0,begin_vertex:g0,beginnormal_vertex:_0,bsdfs:x0,iridescence_fragment:v0,bumpmap_pars_fragment:y0,clipping_planes_fragment:M0,clipping_planes_pars_fragment:S0,clipping_planes_pars_vertex:b0,clipping_planes_vertex:E0,color_fragment:w0,color_pars_fragment:T0,color_pars_vertex:A0,color_vertex:R0,common:C0,defaultnormal_vertex:I0,displacementmap_pars_vertex:P0,displacementmap_vertex:L0,emissivemap_fragment:D0,emissivemap_pars_fragment:N0,colorspace_fragment:U0,colorspace_pars_fragment:F0,envmap_fragment:O0,envmap_common_pars_fragment:B0,envmap_pars_fragment:z0,envmap_pars_vertex:G0,envmap_physical_pars_fragment:K0,envmap_vertex:H0,fog_vertex:V0,fog_pars_vertex:k0,fog_fragment:W0,fog_pars_fragment:X0,gradientmap_pars_fragment:q0,lightmap_pars_fragment:Y0,lights_lambert_fragment:Z0,lights_lambert_pars_fragment:J0,lights_pars_begin:$0,lights_toon_fragment:j0,lights_toon_pars_fragment:Q0,lights_phong_fragment:eg,lights_phong_pars_fragment:tg,lights_physical_fragment:ng,lights_physical_pars_fragment:ig,lights_fragment_begin:sg,lights_fragment_maps:rg,lights_fragment_end:ag,lightprobes_pars_fragment:og,logdepthbuf_fragment:lg,logdepthbuf_pars_fragment:cg,logdepthbuf_pars_vertex:hg,logdepthbuf_vertex:ug,map_fragment:fg,map_pars_fragment:dg,map_particle_fragment:pg,map_particle_pars_fragment:mg,metalnessmap_fragment:gg,metalnessmap_pars_fragment:_g,morphinstance_vertex:xg,morphcolor_vertex:vg,morphnormal_vertex:yg,morphtarget_pars_vertex:Mg,morphtarget_vertex:Sg,normal_fragment_begin:bg,normal_fragment_maps:Eg,normal_pars_fragment:wg,normal_pars_vertex:Tg,normal_vertex:Ag,normalmap_pars_fragment:Rg,clearcoat_normal_fragment_begin:Cg,clearcoat_normal_fragment_maps:Ig,clearcoat_pars_fragment:Pg,iridescence_pars_fragment:Lg,opaque_fragment:Dg,packing:Ng,premultiplied_alpha_fragment:Ug,project_vertex:Fg,dithering_fragment:Og,dithering_pars_fragment:Bg,roughnessmap_fragment:zg,roughnessmap_pars_fragment:Gg,shadowmap_pars_fragment:Hg,shadowmap_pars_vertex:Vg,shadowmap_vertex:kg,shadowmask_pars_fragment:Wg,skinbase_vertex:Xg,skinning_pars_vertex:qg,skinning_vertex:Yg,skinnormal_vertex:Zg,specularmap_fragment:Jg,specularmap_pars_fragment:$g,tonemapping_fragment:Kg,tonemapping_pars_fragment:jg,transmission_fragment:Qg,transmission_pars_fragment:e_,uv_pars_fragment:t_,uv_pars_vertex:n_,uv_vertex:i_,worldpos_vertex:s_,background_vert:r_,background_frag:a_,backgroundCube_vert:o_,backgroundCube_frag:l_,cube_vert:c_,cube_frag:h_,depth_vert:u_,depth_frag:f_,distance_vert:d_,distance_frag:p_,equirect_vert:m_,equirect_frag:g_,linedashed_vert:__,linedashed_frag:x_,meshbasic_vert:v_,meshbasic_frag:y_,meshlambert_vert:M_,meshlambert_frag:S_,meshmatcap_vert:b_,meshmatcap_frag:E_,meshnormal_vert:w_,meshnormal_frag:T_,meshphong_vert:A_,meshphong_frag:R_,meshphysical_vert:C_,meshphysical_frag:I_,meshtoon_vert:P_,meshtoon_frag:L_,points_vert:D_,points_frag:N_,shadow_vert:U_,shadow_frag:F_,sprite_vert:O_,sprite_frag:B_},bo=class extends ci{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Ya(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ui(5,5,5),r=new Si({name:"CubemapFromEquirect",uniforms:gr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Fn,blending:ur});r.uniforms.tEquirect.value=t;let a=new cn(s,r),o=t.minFilter;return t.minFilter===pr&&(t.minFilter=Yn),new ra(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},Yc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ra(1,10,null),this._boxMesh=new cn(new ui(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===vs||e.mapping===Xs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vd(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Hd(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Zc(n,e,t){return new bo(n,{minFilter:pr,generateMipmaps:e,type:Oi,colorSpace:Da,depthBuffer:t})}function ha(n,e,t){return new Si({name:n,uniforms:e,vertexShader:Ut.cube_vert,fragmentShader:t,side:Fn,blending:ur,depthTest:!1,depthWrite:!1})}function Hd(n){return ha(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Vd(n){return ha(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var z_=256,kd=256,G_=512,Nu=class{constructor(e){this._cubeMapGenerator=new Yc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(kc(6/r),16),z_),o=Math.min(2*a,kd),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Zc(a,!1,!1),i.texture.minFilter=Yn);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=H_());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===vs||e.mapping===Xs?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(kc(s),kd),G_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Zc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function H_(){return ha("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Be={common:{diffuse:{value:new vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new yt},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new yt}},envmap:{envMap:{value:null},envMapRotation:{value:new yt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new yt},normalScale:{value:new me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new vt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0},uvTransform:{value:new yt}},sprite:{diffuse:{value:new vt(16777215)},opacity:{value:1},center:{value:new me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new yt},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0}}},ss={basic:{uniforms:Gn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.fog]),vertexShader:Ut.meshbasic_vert,fragmentShader:Ut.meshbasic_frag},lambert:{uniforms:Gn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new vt(0)},envMapIntensity:{value:1}}]),vertexShader:Ut.meshlambert_vert,fragmentShader:Ut.meshlambert_frag},phong:{uniforms:Gn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new vt(0)},specular:{value:new vt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ut.meshphong_vert,fragmentShader:Ut.meshphong_frag},standard:{uniforms:Gn([Be.common,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.roughnessmap,Be.metalnessmap,Be.fog,Be.lights,{emissive:{value:new vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ut.meshphysical_vert,fragmentShader:Ut.meshphysical_frag},toon:{uniforms:Gn([Be.common,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.gradientmap,Be.fog,Be.lights,{emissive:{value:new vt(0)}}]),vertexShader:Ut.meshtoon_vert,fragmentShader:Ut.meshtoon_frag},matcap:{uniforms:Gn([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,{matcap:{value:null}}]),vertexShader:Ut.meshmatcap_vert,fragmentShader:Ut.meshmatcap_frag},points:{uniforms:Gn([Be.points,Be.fog]),vertexShader:Ut.points_vert,fragmentShader:Ut.points_frag},dashed:{uniforms:Gn([Be.common,Be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ut.linedashed_vert,fragmentShader:Ut.linedashed_frag},depth:{uniforms:Gn([Be.common,Be.displacementmap]),vertexShader:Ut.depth_vert,fragmentShader:Ut.depth_frag},normal:{uniforms:Gn([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,{opacity:{value:1}}]),vertexShader:Ut.meshnormal_vert,fragmentShader:Ut.meshnormal_frag},sprite:{uniforms:Gn([Be.sprite,Be.fog]),vertexShader:Ut.sprite_vert,fragmentShader:Ut.sprite_frag},background:{uniforms:{uvTransform:{value:new yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ut.background_vert,fragmentShader:Ut.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new yt}},vertexShader:Ut.backgroundCube_vert,fragmentShader:Ut.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ut.cube_vert,fragmentShader:Ut.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ut.equirect_vert,fragmentShader:Ut.equirect_frag},distance:{uniforms:Gn([Be.common,Be.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ut.distance_vert,fragmentShader:Ut.distance_frag},shadow:{uniforms:Gn([Be.lights,Be.fog,{color:{value:new vt(0)},opacity:{value:1}}]),vertexShader:Ut.shadow_vert,fragmentShader:Ut.shadow_frag}};ss.physical={uniforms:Gn([ss.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new yt},clearcoatNormalScale:{value:new me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new yt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new yt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new yt},sheen:{value:0},sheenColor:{value:new vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new yt},transmissionSamplerSize:{value:new me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new yt},attenuationDistance:{value:0},attenuationColor:{value:new vt(0)},specularColor:{value:new vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new yt},anisotropyVector:{value:new me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new yt}}]),vertexShader:Ut.meshphysical_vert,fragmentShader:Ut.meshphysical_frag};var Xc={r:0,b:0,g:0},V_=new Gt,cp=new yt;cp.set(-1,0,0,0,1,0,0,0,1);function k_(n,e,t,i,s,r){let a=new vt(0),o=s===!0?0:1,l,c,h=null,f=0,u=null,d=new WeakMap,m=null;function y(P){let b=P.isScene===!0?P.background:null;if(b&&b.isTexture){let _=b.mapping;(_===vs||_===Xs||_===uo||_===fo)&&P.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=p(P):b=e.get(b)}return b}function p(P){let b=P.background,_=d.get(P);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},d.set(P,_));let E=P.backgroundBlurriness;if(_.texture!==b||_.version!==b.pmremVersion||_.blurriness!==E){let G=b.image;if(!(G&&(b.isCubeTexture===!0?G.length===6&&G.includes(void 0)===!1:G.height>0)))return null;m===null&&(m=new Nu(n)),_.renderTarget=m.fromTexture(b,E,_.renderTarget),_.texture!==b&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),b.addEventListener("dispose",_.onTextureDispose),_.texture=b),_.version=b.pmremVersion,_.blurriness=E}return _.renderTarget.texture}function g(P){let b=!1,_=y(P);_===null?A(a,o):_&&_.isColor&&(A(_,1),b=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(P,b){let _=y(b);_&&_.isCubeTexture?(c===void 0&&(c=new cn(new ui(1,1,1),new Si({name:"BackgroundCubeMaterial",uniforms:gr(ss.backgroundCube.uniforms),vertexShader:ss.backgroundCube.vertexShader,fragmentShader:ss.backgroundCube.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,G,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(V_.makeRotationFromEuler(b.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(cp),c.material.toneMapped=zt.getTransfer(_.colorSpace)!==Zt,(h!==_||f!==_.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=_,f=_.version,u=n.toneMapping),c.layers.enableAll(),P.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new cn(new $n(2,2),new Si({name:"BackgroundMaterial",uniforms:gr(ss.background.uniforms),vertexShader:ss.background.vertexShader,fragmentShader:ss.background.fragmentShader,side:ks,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=zt.getTransfer(_.colorSpace)!==Zt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||f!==_.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=_,f=_.version,u=n.toneMapping),l.layers.enableAll(),P.unshift(l,l.geometry,l.material,0,0,null))}function A(P,b){P.getRGB(Xc,bu(n)),t.buffers.color.setClear(Xc.r,Xc.g,Xc.b,b,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(P,b=1){a.set(P),o=b,A(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(P){o=P,A(a,o)},render:g,addToRenderList:v,dispose:S}}function W_(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(X,Y,W,w,C){let L=!1,T=f(X,w,W,Y);r!==T&&(r=T,c(r.object)),L=d(X,w,W,C),L&&m(X,w,W,C),C!==null&&e.update(C,n.ELEMENT_ARRAY_BUFFER),(L||a)&&(a=!1,S(X,Y,W,w),C!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(C).buffer))}function l(){return n.createVertexArray()}function c(X){return n.bindVertexArray(X)}function h(X){return n.deleteVertexArray(X)}function f(X,Y,W,w){let C=w.wireframe===!0,L=i[Y.id];L===void 0&&(L={},i[Y.id]=L);let T=X.isInstancedMesh===!0?X.id:0,I=L[T];I===void 0&&(I={},L[T]=I);let U=I[W.id];U===void 0&&(U={},I[W.id]=U);let F=U[C];return F===void 0&&(F=u(l()),U[C]=F),F}function u(X){let Y=[],W=[],w=[];for(let C=0;C<t;C++)Y[C]=0,W[C]=0,w[C]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Y,enabledAttributes:W,attributeDivisors:w,object:X,attributes:{},index:null}}function d(X,Y,W,w){let C=r.attributes,L=Y.attributes,T=0,I=W.getAttributes();for(let U in I)if(I[U].location>=0){let V=C[U],Q=L[U];if(Q===void 0&&(U==="instanceMatrix"&&X.instanceMatrix&&(Q=X.instanceMatrix),U==="instanceColor"&&X.instanceColor&&(Q=X.instanceColor)),V===void 0||V.attribute!==Q||Q&&V.data!==Q.data)return!0;T++}return r.attributesNum!==T||r.index!==w}function m(X,Y,W,w){let C={},L=Y.attributes,T=0,I=W.getAttributes();for(let U in I)if(I[U].location>=0){let V=L[U];V===void 0&&(U==="instanceMatrix"&&X.instanceMatrix&&(V=X.instanceMatrix),U==="instanceColor"&&X.instanceColor&&(V=X.instanceColor));let Q={};Q.attribute=V,V&&V.data&&(Q.data=V.data),C[U]=Q,T++}r.attributes=C,r.attributesNum=T,r.index=w}function y(){let X=r.newAttributes;for(let Y=0,W=X.length;Y<W;Y++)X[Y]=0}function p(X){g(X,0)}function g(X,Y){let W=r.newAttributes,w=r.enabledAttributes,C=r.attributeDivisors;W[X]=1,w[X]===0&&(n.enableVertexAttribArray(X),w[X]=1),C[X]!==Y&&(n.vertexAttribDivisor(X,Y),C[X]=Y)}function v(){let X=r.newAttributes,Y=r.enabledAttributes;for(let W=0,w=Y.length;W<w;W++)Y[W]!==X[W]&&(n.disableVertexAttribArray(W),Y[W]=0)}function A(X,Y,W,w,C,L,T){T===!0?n.vertexAttribIPointer(X,Y,W,C,L):n.vertexAttribPointer(X,Y,W,w,C,L)}function S(X,Y,W,w){y();let C=w.attributes,L=W.getAttributes(),T=Y.defaultAttributeValues;for(let I in L){let U=L[I];if(U.location>=0){let F=C[I];if(F===void 0&&(I==="instanceMatrix"&&X.instanceMatrix&&(F=X.instanceMatrix),I==="instanceColor"&&X.instanceColor&&(F=X.instanceColor)),F!==void 0){let V=F.normalized,Q=F.itemSize,oe=e.get(F);if(oe===void 0)continue;let B=oe.buffer,j=oe.type,ce=oe.bytesPerElement,ue=j===n.INT||j===n.UNSIGNED_INT||F.gpuType===ac;if(F.isInterleavedBufferAttribute){let fe=F.data,Le=fe.isInterleavedBuffer===!0?fe.stride:fe.itemSize,Ve=F.offset;if(fe.isInstancedInterleavedBuffer||fe.isInstancedBufferAttribute){for(let Ee=0;Ee<U.locationSize;Ee++)g(U.location+Ee,fe.meshPerAttribute);X.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let Ee=0;Ee<U.locationSize;Ee++)p(U.location+Ee);n.bindBuffer(n.ARRAY_BUFFER,B);for(let Ee=0;Ee<U.locationSize;Ee++)A(U.location+Ee,Q/U.locationSize,j,V,Le*ce,(Ve+Q/U.locationSize*Ee)*ce,ue)}else{if(F.isInstancedBufferAttribute){for(let fe=0;fe<U.locationSize;fe++)g(U.location+fe,F.meshPerAttribute);X.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let fe=0;fe<U.locationSize;fe++)p(U.location+fe);n.bindBuffer(n.ARRAY_BUFFER,B);for(let fe=0;fe<U.locationSize;fe++)A(U.location+fe,Q/U.locationSize,j,V,Q*ce,Q/U.locationSize*fe*ce,ue)}}else if(T!==void 0){let V=T[I];if(V!==void 0)switch(V.length){case 2:n.vertexAttrib2fv(U.location,V);break;case 3:n.vertexAttrib3fv(U.location,V);break;case 4:n.vertexAttrib4fv(U.location,V);break;default:n.vertexAttrib1fv(U.location,V)}}}}v()}function P(){G();for(let X in i){let Y=i[X];for(let W in Y){let w=Y[W];for(let C in w){let L=w[C];for(let T in L)h(L[T].object),delete L[T];delete w[C]}}delete i[X]}}function b(X){if(i[X.id]===void 0)return;let Y=i[X.id];for(let W in Y){let w=Y[W];for(let C in w){let L=w[C];for(let T in L)h(L[T].object),delete L[T];delete w[C]}}delete i[X.id]}function _(X){for(let Y in i){let W=i[Y];for(let w in W){let C=W[w];if(C[X.id]===void 0)continue;let L=C[X.id];for(let T in L)h(L[T].object),delete L[T];delete C[X.id]}}}function E(X){for(let Y in i){let W=i[Y],w=X.isInstancedMesh===!0?X.id:0,C=W[w];if(C!==void 0){for(let L in C){let T=C[L];for(let I in T)h(T[I].object),delete T[I];delete C[L]}delete W[w],Object.keys(W).length===0&&delete i[Y]}}}function G(){N(),a=!0,r!==s&&(r=s,c(r.object))}function N(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:G,resetDefaultState:N,dispose:P,releaseStatesOfGeometry:b,releaseStatesOfObject:E,releaseStatesOfProgram:_,initAttributes:y,enableAttribute:p,disableUnusedAttributes:v}}function X_(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];t.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function q_(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==Bi&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let E=_===Oi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==ti&&_!==pi&&!E&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(gt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&gt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&gt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),A=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),P=n.getParameter(n.MAX_SAMPLES),b=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:v,maxVaryings:A,maxFragmentUniforms:S,maxSamples:P,samples:b}}function Y_(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Di,o=new yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||i!==0||s;return s=u,i=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,d){let m=f.clippingPlanes,y=f.clipIntersection,p=f.clipShadows,g=n.get(f);if(!s||m===null||m.length===0||r&&!p)r?h(null):c();else{let v=r?0:i,A=v*4,S=g.clippingState||null;l.value=S,S=h(m,u,A,d);for(let P=0;P!==A;++P)S[P]=t[P];g.clippingState=S,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(f,u,d,m){let y=f!==null?f.length:0,p=null;if(y!==0){if(p=l.value,m!==!0||p===null){let g=d+y*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<g)&&(p=new Float32Array(g));for(let A=0,S=d;A!==y;++A,S+=4)a.copy(f[A]).applyMatrix4(v,o),a.normal.toArray(p,S),p[S+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,p}}var Wd=256,Z_=3,J_=20,hp=256,up=16,$_=3,K_=new z,j_=new vt,ca=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Yc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=K_}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(j_));let p=new ra(i,s,h);return p.position.copy(o),p.update(l,e),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=m,e.background=y,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Wd,kc(e))}_fromTexture(e,t){e.mapping===vs||e.mapping===Xs?this._setSize(e.image.length===0?Wd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Zc(e,!1,!1),i=Math.log2(e)-Z_;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Zc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Q_(),this._integrationMaterial=ex());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/up);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-$_)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(hp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=tx());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function Q_(){return ha("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${hp}u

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
	`)}function ex(){return ha("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:up}},`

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
	`)}function tx(){return ha("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${J_}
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
	`)}function nx(n){let e=new WeakMap,t=new WeakMap,i=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===uo||d===fo)if(e.has(u)){let m=e.get(u).texture;return o(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let y=new bo(m.height);return y.fromEquirectangularTexture(n,u),e.set(u,y),u.addEventListener("dispose",c),o(y.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,m=d===uo||d===fo,y=d===vs||d===Xs;if(m||y){let p=t.get(u),g=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return i===null&&(i=new ca(n)),p=m?i.fromEquirectangular(u,p):i.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),p.texture;if(p!==void 0)return p.texture;{let v=u.image;return m&&v&&v.height>0||y&&v&&l(v)?(i===null&&(i=new ca(n)),p=m?i.fromEquirectangular(u):i.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function o(u,d){return d===uo?u.mapping=vs:d===fo&&(u.mapping=Xs),u}function l(u){let d=0,m=6;for(let y=0;y<m;y++)u[y]!==void 0&&d++;return d===m}function c(u){let d=u.target;d.removeEventListener("dispose",c);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function f(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function ix(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&xi("WebGLRenderer: "+i+" extension not supported."),s}}}function sx(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let p in m.attributes)e.remove(m.attributes[p]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let y=r.get(m);y&&(e.remove(y),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function h(m){let y=m.attributes;for(let p in y)e.update(y[p],n.ARRAY_BUFFER)}function f(m){let y=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let v=y!==null?y.count:p.count-1,A=p.count>=65535?Ga:za,S=new A(Math.ceil(v/3)*6,1),P=S.array;if(y!==null){let _=y.array;g=y.version;for(let E=0,G=0;E<v;E+=3){let N=_[E+0],X=_[E+1],Y=_[E+2];P[G++]=N,P[G++]=X,P[G++]=X,P[G++]=Y,P[G++]=Y,P[G++]=N}}else{g=p.version;for(let _=0,E=0;_<v;_+=3){let G=_+0,N=_+1,X=_+2;P[E++]=G,P[E++]=N,P[E++]=N,P[E++]=X,P[E++]=X,P[E++]=G}}S.version=g;let b=r.get(m);b&&e.remove(b),r.set(m,S)}function u(m){let y=r.get(m);if(y){let p=m.index;p!==null&&y.version<p.version&&f(m)}else f(m);return r.get(m)}function d(){for(let m in s){let y=s[m].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function rx(n,e,t){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){n.drawElements(i,u,r,f*a),t.update(u,i,1)}function c(f,u,d){d!==0&&(n.drawElementsInstanced(i,u,r,f*a,d),t.update(u,i,d))}function h(f,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,f,0,d);let y=0;for(let p=0;p<d;p++)y+=u[p];t.update(y,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function ax(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:dt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function ox(n,e,t){let i=new WeakMap,s=new en;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==f){let G=function(){_.dispose(),i.delete(o),o.removeEventListener("dispose",G)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],A=0;d===!0&&(A=1),m===!0&&(A=2),y===!0&&(A=3);let S=o.attributes.position.count*A,P=1;S>e.maxTextureSize&&(P=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let b=new Float32Array(S*P*4*f),_=new Oa(b,S,P,f);_.type=pi,_.needsUpdate=!0;let E=A*4;for(let N=0;N<f;N++){let X=p[N],Y=g[N],W=v[N],w=S*P*4*N;for(let C=0;C<X.count;C++){let L=C*E;d===!0&&(s.fromBufferAttribute(X,C),b[w+L+0]=s.x,b[w+L+1]=s.y,b[w+L+2]=s.z,b[w+L+3]=0),m===!0&&(s.fromBufferAttribute(Y,C),b[w+L+4]=s.x,b[w+L+5]=s.y,b[w+L+6]=s.z,b[w+L+7]=0),y===!0&&(s.fromBufferAttribute(W,C),b[w+L+8]=s.x,b[w+L+9]=s.y,b[w+L+10]=s.z,b[w+L+11]=W.itemSize===4?s.w:1)}}u={count:f,texture:_,size:new me(S,P)},i.set(o,u),o.addEventListener("dispose",G)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let d=0;for(let y=0;y<c.length;y++)d+=c[y];let m=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function lx(n,e,t,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,u=e.get(c,f);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var cx={[iu]:"LINEAR_TONE_MAPPING",[su]:"REINHARD_TONE_MAPPING",[ru]:"CINEON_TONE_MAPPING",[au]:"ACES_FILMIC_TONE_MAPPING",[lu]:"AGX_TONE_MAPPING",[ho]:"NEUTRAL_TONE_MAPPING",[ou]:"CUSTOM_TONE_MAPPING"};function hx(n,e,t,i,s,r){let a=new ci(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new hn;h.setAttribute("position",new bt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new bt([0,2,0,0,2,0],2));let f=new kl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new cn(h,f),d=new co(-1,1,1,-1,0,1),m=null,y=null,p=!1,g,v=null,A=[],S=!1,P=performance.now();this.setSize=function(b,_){a.setSize(b,_),o!==null&&o.setSize(b,_),l!==null&&l.setSize(b,_);for(let E=0;E<A.length;E++){let G=A[E];G.setSize&&G.setSize(b,_)}},this.setEffects=function(b){A=b,S=A.length>0&&A[0].isRenderPass===!0;let _=a.width,E=a.height;A.length>0&&o===null&&(o=new ci(_,E,{type:Oi,depthBuffer:!1,stencilBuffer:!1}),l=new ci(_,E,{type:Oi,depthBuffer:!1,stencilBuffer:!1}));let G=s===!0&&A.some(N=>N.needsDepthTexture===!0);G!==(a.depthTexture!==null)&&(G===!0&&c===null&&(c=new gs(_,E),r===!0&&(c.format=ns,c.type=mr)),a.dispose(),a.depthTexture=G?c:null,a.resolveDepthBuffer=G,a.storeMultisampledDepthBuffer=G);for(let N=0;N<A.length;N++){let X=A[N];X.setSize&&X.setSize(_,E),G&&X.needsDepthTexture===!0&&X.setDepthTexture&&X.setDepthTexture(c)}},this.begin=function(b,_){if(p||b.toneMapping===ts&&A.length===0)return!1;if(v=_,_!==null){let E=_.width,G=_.height;(a.width!==E||a.height!==G)&&this.setSize(E,G)}return S===!1&&b.setRenderTarget(a),g=b.toneMapping,b.toneMapping=ts,!0},this.hasRenderPass=function(){return S},this.end=function(b){b.toneMapping=g,p=!0;let _=performance.now(),E=(_-P)/1e3;P=_;let G=a,N=o;for(let X=0;X<A.length;X++){let Y=A[X];Y.enabled!==!1&&(Y.render(b,N,G,E),Y.needsSwap!==!1&&(G=N,N=N===o?l:o))}if(m!==b.outputColorSpace||y!==b.toneMapping){m=b.outputColorSpace,y=b.toneMapping,f.defines={},zt.getTransfer(m)===Zt&&(f.defines.SRGB_TRANSFER="");let X=cx[y];X&&(f.defines[X]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=G.texture,b.setRenderTarget(v),b.render(u,d),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var fp=new Zn,dp=new gs(1,1),pp=new Za(1),mp=new Oa,gp=new Fl,_p=new Ya,Xd=[],qd=[],Yd=new Float32Array(16),Zd=new Float32Array(9),Jd=new Float32Array(4);function ua(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Xd[s];if(r===void 0&&(r=new Float32Array(s),Xd[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function En(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function wn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function $c(n,e){let t=qd[e];t===void 0&&(t=new Int32Array(e),qd[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function ux(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function fx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(En(t,e))return;n.uniform2fv(this.addr,e),wn(t,e)}}function dx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(En(t,e))return;n.uniform3fv(this.addr,e),wn(t,e)}}function px(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(En(t,e))return;n.uniform4fv(this.addr,e),wn(t,e)}}function mx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(En(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),wn(t,e)}else{if(En(t,i))return;Jd.set(i),n.uniformMatrix2fv(this.addr,!1,Jd),wn(t,i)}}function gx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(En(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),wn(t,e)}else{if(En(t,i))return;Zd.set(i),n.uniformMatrix3fv(this.addr,!1,Zd),wn(t,i)}}function _x(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(En(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),wn(t,e)}else{if(En(t,i))return;Yd.set(i),n.uniformMatrix4fv(this.addr,!1,Yd),wn(t,i)}}function xx(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function vx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(En(t,e))return;n.uniform2iv(this.addr,e),wn(t,e)}}function yx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(En(t,e))return;n.uniform3iv(this.addr,e),wn(t,e)}}function Mx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(En(t,e))return;n.uniform4iv(this.addr,e),wn(t,e)}}function Sx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function bx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(En(t,e))return;n.uniform2uiv(this.addr,e),wn(t,e)}}function Ex(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(En(t,e))return;n.uniform3uiv(this.addr,e),wn(t,e)}}function wx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(En(t,e))return;n.uniform4uiv(this.addr,e),wn(t,e)}}function Kc(n){return n.version===0&&(n.compareFunction=vu,n.needsUpdate=!0),n}function Tx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Kc(dp):r=fp,t.setTexture2D(e||r,s)}function Ax(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||gp,s)}function Rx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Kc(pp):r=_p,t.setTextureCube(e||r,s)}function Cx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||mp,s)}function Ix(n){switch(n){case 5126:return ux;case 35664:return fx;case 35665:return dx;case 35666:return px;case 35674:return mx;case 35675:return gx;case 35676:return _x;case 5124:case 35670:return xx;case 35667:case 35671:return vx;case 35668:case 35672:return yx;case 35669:case 35673:return Mx;case 5125:return Sx;case 36294:return bx;case 36295:return Ex;case 36296:return wx;case 35678:case 36198:case 36298:case 36306:case 35682:return Tx;case 35679:case 36299:case 36307:return Ax;case 35680:case 36300:case 36308:case 36293:return Rx;case 36289:case 36303:case 36311:case 36292:return Cx}}function Px(n,e){n.uniform1fv(this.addr,e)}function Lx(n,e){let t=ua(e,this.size,2);n.uniform2fv(this.addr,t)}function Dx(n,e){let t=ua(e,this.size,3);n.uniform3fv(this.addr,t)}function Nx(n,e){let t=ua(e,this.size,4);n.uniform4fv(this.addr,t)}function Ux(n,e){let t=ua(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Fx(n,e){let t=ua(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Ox(n,e){let t=ua(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Bx(n,e){n.uniform1iv(this.addr,e)}function zx(n,e){n.uniform2iv(this.addr,e)}function Gx(n,e){n.uniform3iv(this.addr,e)}function Hx(n,e){n.uniform4iv(this.addr,e)}function Vx(n,e){n.uniform1uiv(this.addr,e)}function kx(n,e){n.uniform2uiv(this.addr,e)}function Wx(n,e){n.uniform3uiv(this.addr,e)}function Xx(n,e){n.uniform4uiv(this.addr,e)}function qx(n,e,t){let i=this.cache,s=e.length,r=$c(t,s);En(i,r)||(n.uniform1iv(this.addr,r),wn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Kc(dp):a=fp;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Yx(n,e,t){let i=this.cache,s=e.length,r=$c(t,s);En(i,r)||(n.uniform1iv(this.addr,r),wn(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||gp,r[a])}function Zx(n,e,t){let i=this.cache,s=e.length,r=$c(t,s);En(i,r)||(n.uniform1iv(this.addr,r),wn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Kc(pp):a=_p;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Jx(n,e,t){let i=this.cache,s=e.length,r=$c(t,s);En(i,r)||(n.uniform1iv(this.addr,r),wn(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||mp,r[a])}function $x(n){switch(n){case 5126:return Px;case 35664:return Lx;case 35665:return Dx;case 35666:return Nx;case 35674:return Ux;case 35675:return Fx;case 35676:return Ox;case 5124:case 35670:return Bx;case 35667:case 35671:return zx;case 35668:case 35672:return Gx;case 35669:case 35673:return Hx;case 5125:return Vx;case 36294:return kx;case 36295:return Wx;case 36296:return Xx;case 35678:case 36198:case 36298:case 36306:case 35682:return qx;case 35679:case 36299:case 36307:return Yx;case 35680:case 36300:case 36308:case 36293:return Zx;case 36289:case 36303:case 36311:case 36292:return Jx}}var Uu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Ix(t.type)}},Fu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=$x(t.type)}},Ou=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Lu=/(\w+)(\])?(\[|\.)?/g;function $d(n,e){n.seq.push(e),n.map[e.id]=e}function Kx(n,e,t){let i=n.name,s=i.length;for(Lu.lastIndex=0;;){let r=Lu.exec(i),a=Lu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){$d(t,c===void 0?new Uu(o,n,e):new Fu(o,n,e));break}else{let f=t.map[o];f===void 0&&(f=new Ou(o),$d(t,f)),t=f}}}var la=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Kx(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function Kd(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var jx=37297,Qx=0;function ev(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var jd=new yt;function tv(n){zt._getMatrix(jd,zt.workingColorSpace,n);let e=`mat3( ${jd.elements.map(t=>t.toFixed(4))} )`;switch(zt.getTransfer(n)){case Na:return[e,"LinearTransferOETF"];case Zt:return[e,"sRGBTransferOETF"];default:return gt("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Qd(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+ev(n.getShaderSource(e),o)}else return r}function nv(n,e){let t=tv(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var iv={[iu]:"Linear",[su]:"Reinhard",[ru]:"Cineon",[au]:"ACESFilmic",[lu]:"AgX",[ho]:"Neutral",[ou]:"Custom"};function sv(n,e){let t=iv[e];return t===void 0?(gt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var qc=new z;function rv(){zt.getLuminanceCoefficients(qc);let n=qc.x.toFixed(4),e=qc.y.toFixed(4),t=qc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function av(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(So).join(`
`)}function ov(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function lv(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function So(n){return n!==""}function ep(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function tp(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var cv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bu(n){return n.replace(cv,hv)}function hv(n,e){let t=Ut[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Bu(t)}var uv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function np(n){return n.replace(uv,fv)}function fv(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ip(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var dv={[hr]:"SHADOWMAP_TYPE_PCF",[aa]:"SHADOWMAP_TYPE_VSM"};function pv(n){return dv[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var mv={[Xs]:"ENVMAP_MODE_REFRACTION"};function gv(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":mv[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var _v={[sc]:"ENVMAP_BLENDING_MULTIPLY",[md]:"ENVMAP_BLENDING_MIX",[gd]:"ENVMAP_BLENDING_ADD"};function xv(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":_v[n.combine]||"ENVMAP_BLENDING_NONE"}function vv(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=pv(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=gv(t),f=xv(t),u=av(t),d=ov(r),m=s.createProgram(),y,p,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(So).join(`
`),y.length>0&&(y+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(So).join(`
`),p.length>0&&(p+=`
`)):(y=[ip(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(So).join(`
`),p=[ip(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ts?"#define TONE_MAPPING":"",t.toneMapping!==ts?Ut.tonemapping_pars_fragment:"",t.toneMapping!==ts?sv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ut.colorspace_pars_fragment,nv("linearToOutputTexel",t.outputColorSpace),rv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(So).join(`
`)),a=Bu(a),a=ep(a,t),a=tp(a,t),o=Bu(o),o=ep(o,t),o=tp(o,t),a=np(a),o=np(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,p=["#define varying in",t.glslVersion===Mu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Mu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=g+y+a,A=g+p+o,S=Kd(s,s.VERTEX_SHADER,v),P=Kd(s,s.FRAGMENT_SHADER,A);s.attachShader(m,S),s.attachShader(m,P),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function b(N){if(n.debug.checkShaderErrors){let X=s.getProgramInfoLog(m)||"",Y=s.getShaderInfoLog(S)||"",W=s.getShaderInfoLog(P)||"",w=X.trim(),C=Y.trim(),L=W.trim(),T=!0,I=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(T=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,S,P);else{let U=Qd(s,S,"vertex"),F=Qd(s,P,"fragment");dt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+w+`
`+U+`
`+F)}else w!==""?gt("WebGLProgram: Program Info Log:",w):(C===""||L==="")&&(I=!1);I&&(N.diagnostics={runnable:T,programLog:w,vertexShader:{log:C,prefix:y},fragmentShader:{log:L,prefix:p}})}s.deleteShader(S),s.deleteShader(P),_=new la(s,m),E=lv(s,m)}let _;this.getUniforms=function(){return _===void 0&&b(this),_};let E;this.getAttributes=function(){return E===void 0&&b(this),E};let G=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return G===!1&&(G=s.getProgramParameter(m,jx)),G},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Qx++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=S,this.fragmentShader=P,this}var yv=0,zu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Gu(e),t.set(e,i)),i}},Gu=class{constructor(e){this.id=yv++,this.code=e,this.usedTimes=0}};function Mv(n){return n===qs||n===xo||n===vo}function Sv(n,e,t,i,s,r){let a=new Ba,o=new zu,l=new Set,c=[],h=new Map,f=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,E,G,N,X,Y){let W=N.fog,w=X.geometry,C=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?N.environment:null,L=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,T=e.get(_.envMap||C,L),I=u[_.type],U=i.precision;_.precision!==null&&(U=i.getMaxPrecision(_.precision),U!==_.precision&&gt("WebGLProgram.getParameters:",_.precision,"not supported, using",U,"instead."));let F=w.morphAttributes.position||w.morphAttributes.normal||w.morphAttributes.color,V=F!==void 0?F.length:0,Q=0;w.morphAttributes.position!==void 0&&(Q=1),w.morphAttributes.normal!==void 0&&(Q=2),w.morphAttributes.color!==void 0&&(Q=3);let oe,B,j,ce;if(I){let Fe=ss[I];oe=Fe.vertexShader,B=Fe.fragmentShader}else{oe=_.vertexShader,B=_.fragmentShader;let Fe=o.getVertexShaderStage(_),wt=o.getFragmentShaderStage(_);o.update(_,Fe,wt),j=Fe.id,ce=wt.id}let ue=n.getRenderTarget(),fe=n.state.buffers.depth.getReversed(),Le=X.isInstancedMesh===!0,Ve=X.isBatchedMesh===!0,Ee=!!_.map,Je=!!_.matcap,qe=!!T,se=qe&&T.isPMREMTexture===!0,Se=!!_.aoMap,pe=!!_.lightMap,He=!!_.bumpMap&&_.wireframe===!1,we=!!_.normalMap,xt=!!_.displacementMap,Qe=!!_.emissiveMap,Lt=!!_.metalnessMap,Bt=!!_.roughnessMap,Ht=_.anisotropy>0,k=_.clearcoat>0,un=_.diffuseRoughness>0,Dt=_.dispersion>0,Jt=_.retroreflectivity>0,Re=_.iridescence>0,Qt=_.sheen>0,rt=_.transmission>0,lt=Ht&&!!_.anisotropyMap,R=k&&!!_.clearcoatMap,x=k&&!!_.clearcoatNormalMap,J=k&&!!_.clearcoatRoughnessMap,ge=un&&!!_.diffuseRoughnessMap,he=Re&&!!_.iridescenceMap,Ae=Re&&!!_.iridescenceThicknessMap,Ce=Qt&&!!_.sheenColorMap,re=Qt&&!!_.sheenRoughnessMap,le=!!_.specularMap,Te=!!_.specularColorMap,Ye=!!_.specularIntensityMap,O=rt&&!!_.transmissionMap,ae=rt&&!!_.thicknessMap,_e=!!_.gradientMap,be=!!_.alphaMap,De=_.alphaTest>0,Ue=!!_.alphaHash,ut=!!_.extensions,xe=ts;_.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(xe=n.toneMapping);let Et=se?T.isCompressedCubeTexture?T.image[0].mipmaps:T.mipmaps:null,je={shaderID:I,shaderType:_.type,shaderName:_.name,vertexShader:oe,fragmentShader:B,defines:_.defines,customVertexShaderID:j,customFragmentShaderID:ce,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:U,batching:Ve,batchingColor:Ve&&X._colorsTexture!==null,instancing:Le,instancingColor:Le&&X.instanceColor!==null,instancingMorph:Le&&X.morphTexture!==null,outputColorSpace:ue===null?n.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:zt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ee,matcap:Je,envMap:qe,envMapMode:qe&&T.mapping,envMapPMREM:se,envMapMaxLod:se?Et.length-1:null,envMapSize:se?Et[0].width:null,aoMap:Se,lightMap:pe,bumpMap:He,normalMap:we,displacementMap:xt,emissiveMap:Qe,normalMapObjectSpace:we&&_.normalMapType===vd,normalMapTangentSpace:we&&_.normalMapType===yo,packedNormalMap:we&&_.normalMapType===yo&&Mv(_.normalMap.format),metalnessMap:Lt,roughnessMap:Bt,anisotropy:Ht,anisotropyMap:lt,clearcoat:k,clearcoatMap:R,clearcoatNormalMap:x,clearcoatRoughnessMap:J,diffuseRoughness:un,diffuseRoughnessMap:ge,dispersion:Dt,retroreflection:Jt,iridescence:Re,iridescenceMap:he,iridescenceThicknessMap:Ae,sheen:Qt,sheenColorMap:Ce,sheenRoughnessMap:re,specularMap:le,specularColorMap:Te,specularIntensityMap:Ye,transmission:rt,transmissionMap:O,thicknessMap:ae,gradientMap:_e,opaque:_.transparent===!1&&_.blending===Ws&&_.alphaToCoverage===!1,alphaMap:be,alphaTest:De,alphaHash:Ue,combine:_.combine,mapUv:Ee&&d(_.map.channel),aoMapUv:Se&&d(_.aoMap.channel),lightMapUv:pe&&d(_.lightMap.channel),bumpMapUv:He&&d(_.bumpMap.channel),normalMapUv:we&&d(_.normalMap.channel),displacementMapUv:xt&&d(_.displacementMap.channel),emissiveMapUv:Qe&&d(_.emissiveMap.channel),metalnessMapUv:Lt&&d(_.metalnessMap.channel),roughnessMapUv:Bt&&d(_.roughnessMap.channel),anisotropyMapUv:lt&&d(_.anisotropyMap.channel),clearcoatMapUv:R&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:x&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ge&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:he&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:Ae&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:re&&d(_.sheenRoughnessMap.channel),specularMapUv:le&&d(_.specularMap.channel),specularColorMapUv:Te&&d(_.specularColorMap.channel),specularIntensityMapUv:Ye&&d(_.specularIntensityMap.channel),transmissionMapUv:O&&d(_.transmissionMap.channel),thicknessMapUv:ae&&d(_.thicknessMap.channel),alphaMapUv:be&&d(_.alphaMap.channel),vertexTangents:!!w.attributes.tangent&&(we||Ht),vertexNormals:!!w.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!w.attributes.color&&w.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!w.attributes.uv&&(Ee||be),fog:!!W,useFog:_.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||w.attributes.normal===void 0&&we===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:fe,skinning:X.isSkinnedMesh===!0,hasPositionAttribute:w.attributes.position!==void 0,morphTargets:w.morphAttributes.position!==void 0,morphNormals:w.morphAttributes.normal!==void 0,morphColors:w.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:Q,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:Y.filter(Fe=>Fe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&G.length>0,shadowMapType:n.shadowMap.type,toneMapping:xe,decodeVideoTexture:Ee&&_.map.isVideoTexture===!0&&zt.getTransfer(_.map.colorSpace)===Zt,decodeVideoTextureEmissive:Qe&&_.emissiveMap.isVideoTexture===!0&&zt.getTransfer(_.emissiveMap.colorSpace)===Zt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===bn,flipSided:_.side===Fn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ut&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ut&&_.extensions.multiDraw===!0||Ve)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return je.vertexUv1s=l.has(1),je.vertexUv2s=l.has(2),je.vertexUv3s=l.has(3),l.clear(),je}function y(_){let E=[];if(_.shaderID?E.push(_.shaderID):(E.push(_.customVertexShaderID),E.push(_.customFragmentShaderID)),_.defines!==void 0)for(let G in _.defines)E.push(G),E.push(_.defines[G]);return _.isRawShaderMaterial===!1&&(p(E,_),g(E,_)),E.push(_.customProgramCacheKey),E.join()}function p(_,E){_.push(E.precision),_.push(E.outputColorSpace),_.push(E.envMapMode),_.push(E.envMapPMREM),_.push(E.envMapMaxLod),_.push(E.envMapSize),_.push(E.mapUv),_.push(E.alphaMapUv),_.push(E.lightMapUv),_.push(E.aoMapUv),_.push(E.bumpMapUv),_.push(E.normalMapUv),_.push(E.displacementMapUv),_.push(E.emissiveMapUv),_.push(E.metalnessMapUv),_.push(E.roughnessMapUv),_.push(E.anisotropyMapUv),_.push(E.clearcoatMapUv),_.push(E.clearcoatNormalMapUv),_.push(E.clearcoatRoughnessMapUv),_.push(E.diffuseRoughnessMapUv),_.push(E.iridescenceMapUv),_.push(E.iridescenceThicknessMapUv),_.push(E.sheenColorMapUv),_.push(E.sheenRoughnessMapUv),_.push(E.specularMapUv),_.push(E.specularColorMapUv),_.push(E.specularIntensityMapUv),_.push(E.transmissionMapUv),_.push(E.thicknessMapUv),_.push(E.combine),_.push(E.fogExp2),_.push(E.sizeAttenuation),_.push(E.morphTargetsCount),_.push(E.numSunLights),_.push(E.numDirLights),_.push(E.numPointLights),_.push(E.numSpotLights),_.push(E.numSpotLightMaps),_.push(E.numHemiLights),_.push(E.numRectAreaLights),_.push(E.numSunLightShadows),_.push(E.numDirLightShadows),_.push(E.numPointLightShadows),_.push(E.numSpotLightShadows),_.push(E.numSpotLightShadowsWithMaps),_.push(E.numLightProbeGrids),_.push(E.shadowMapType),_.push(E.toneMapping),_.push(E.numClippingPlanes),_.push(E.numClipIntersection),_.push(E.depthPacking)}function g(_,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function v(_){let E=u[_.type],G;if(E){let N=ss[E];G=Bd.clone(N.uniforms)}else G=_.uniforms;return G}function A(_,E){let G=h.get(E);return G!==void 0?++G.usedTimes:(G=new vv(n,E,_,s),c.push(G),h.set(E,G)),G}function S(_){if(--_.usedTimes===0){let E=c.indexOf(_);c[E]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function P(_){o.remove(_)}function b(){o.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:v,acquireProgram:A,releaseProgram:S,releaseShaderCache:P,programs:c,dispose:b}}function bv(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Ev(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function sp(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function rp(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,m,y,p,g){let v=n[e];return v===void 0?(v={id:u.id,object:u,geometry:d,material:m,materialVariant:a(u),groupOrder:y,renderOrder:u.renderOrder,z:p,group:g},n[e]=v):(v.id=u.id,v.object=u,v.geometry=d,v.material=m,v.materialVariant=a(u),v.groupOrder=y,v.renderOrder=u.renderOrder,v.z=p,v.group=g),e++,v}function l(u,d,m,y,p,g,v){v.reversedDepth===!0&&(p=-p);let A=o(u,d,m,y,p,g);m.transmission>0?i.push(A):m.transparent===!0?s.push(A):t.push(A)}function c(u,d,m,y,p,g){let v=o(u,d,m,y,p,g);m.transmission>0?i.unshift(v):m.transparent===!0?s.unshift(v):t.unshift(v)}function h(u,d){t.length>1&&t.sort(u||Ev),i.length>1&&i.sort(d||sp),s.length>1&&s.sort(d||sp)}function f(){for(let u=e,d=n.length;u<d;u++){let m=n[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function wv(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new rp,n.set(i,[a])):s>=r.length?(a=new rp,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Tv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new z,color:new vt};break;case"SpotLight":t={position:new z,direction:new z,color:new vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new vt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new vt,groundColor:new vt};break;case"RectAreaLight":t={color:new vt,position:new z,halfWidth:new z,halfHeight:new z};break}return n[e.id]=t,t}}}function Av(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Rv=0;function Cv(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Iv(n){let e=new Tv,t=Av(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new z,r=new Gt,a=new Gt;function o(c){let h=0,f=0,u=0,d=0,m=0,y=0,p=0,g=0,v=0,A=0,S=0,P=0,b=0,_=0,E=0,G=0;c.sort(Cv);for(let X=0,Y=c.length;X<Y;X++){let W=c[X],w=W.color,C=W.intensity,L=W.distance,T=null;if(W.shadow&&W.shadow.map&&(W.shadow.map.texture.format===qs?T=W.shadow.map.texture:T=W.shadow.map.depthTexture||W.shadow.map.texture),W.isAmbientLight)h+=w.r*C,f+=w.g*C,u+=w.b*C;else if(W.isSunLight){let I=e.get(W);if(I.color.copy(W.color).multiplyScalar(W.intensity),W.castShadow){let U=W.shadow,F=t.get(W);F.shadowIntensity=U.intensity,F.shadowBias=U.bias,F.shadowNormalBias=U.normalBias,F.shadowRadius=U.radius,F.shadowMapSize.copy(U.mapSize).multiply(U.getFrameExtents()),i.sunShadow[m]=F,i.sunShadowMap[m]=T;let V=U.getViewportCount();for(let Q=0;Q<V;Q++)i.sunShadowMatrix[y+Q]=U.getMatrix(Q),i.sunShadowCascade[y+Q]=U._cascadeData[Q];y+=V,m++}i.sun[d]=I,d++}else if(W.isDirectionalLight){let I=e.get(W);if(I.color.copy(W.color).multiplyScalar(W.intensity),W.castShadow){let U=W.shadow,F=t.get(W);F.shadowIntensity=U.intensity,F.shadowBias=U.bias,F.shadowNormalBias=U.normalBias,F.shadowRadius=U.radius,F.shadowMapSize=U.mapSize,i.directionalShadow[p]=F,i.directionalShadowMap[p]=T,i.directionalShadowMatrix[p]=W.shadow.matrix,P++}i.directional[p]=I,p++}else if(W.isSpotLight){let I=e.get(W);I.position.setFromMatrixPosition(W.matrixWorld),I.color.copy(w).multiplyScalar(C),I.distance=L,I.coneCos=Math.cos(W.angle),I.penumbraCos=Math.cos(W.angle*(1-W.penumbra)),I.decay=W.decay,i.spot[v]=I;let U=W.shadow;if(W.map&&(i.spotLightMap[E]=W.map,E++,U.updateMatrices(W),W.castShadow&&G++),i.spotLightMatrix[v]=U.matrix,W.castShadow){let F=t.get(W);F.shadowIntensity=U.intensity,F.shadowBias=U.bias,F.shadowNormalBias=U.normalBias,F.shadowRadius=U.radius,F.shadowMapSize=U.mapSize,i.spotShadow[v]=F,i.spotShadowMap[v]=T,_++}v++}else if(W.isRectAreaLight){let I=e.get(W);I.color.copy(w).multiplyScalar(C),I.halfWidth.set(W.width*.5,0,0),I.halfHeight.set(0,W.height*.5,0),i.rectArea[A]=I,A++}else if(W.isPointLight){let I=e.get(W);if(I.color.copy(W.color).multiplyScalar(W.intensity),I.distance=W.distance,I.decay=W.decay,W.castShadow){let U=W.shadow,F=t.get(W);F.shadowIntensity=U.intensity,F.shadowBias=U.bias,F.shadowNormalBias=U.normalBias,F.shadowRadius=U.radius,F.shadowMapSize=U.mapSize,F.shadowCameraNear=U.camera.near,F.shadowCameraFar=U.camera.far,i.pointShadow[g]=F,i.pointShadowMap[g]=T,i.pointShadowMatrix[g]=W.shadow.matrix,b++}i.point[g]=I,g++}else if(W.isHemisphereLight){let I=e.get(W);I.skyColor.copy(W.color).multiplyScalar(C),I.groundColor.copy(W.groundColor).multiplyScalar(C),i.hemi[S]=I,S++}}A>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Be.LTC_FLOAT_1,i.rectAreaLTC2=Be.LTC_FLOAT_2):(i.rectAreaLTC1=Be.LTC_HALF_1,i.rectAreaLTC2=Be.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let N=i.hash;(N.sunLength!==d||N.directionalLength!==p||N.pointLength!==g||N.spotLength!==v||N.rectAreaLength!==A||N.hemiLength!==S||N.numSunShadows!==m||N.numDirectionalShadows!==P||N.numPointShadows!==b||N.numSpotShadows!==_||N.numSpotMaps!==E)&&(i.sun.length=d,i.directional.length=p,i.spot.length=v,i.rectArea.length=A,i.point.length=g,i.hemi.length=S,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=P,i.directionalShadowMap.length=P,i.directionalShadowMatrix.length=P,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+E-G,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=G,N.sunLength=d,N.directionalLength=p,N.pointLength=g,N.spotLength=v,N.rectAreaLength=A,N.hemiLength=S,N.numSunShadows=m,N.numDirectionalShadows=P,N.numPointShadows=b,N.numSpotShadows=_,N.numSpotMaps=E,i.version=Rv++)}function l(c,h){let f=0,u=0,d=0,m=0,y=0,p=0,g=h.matrixWorldInverse;for(let v=0,A=c.length;v<A;v++){let S=c[v];if(S.isSunLight){let P=i.sun[f];P.direction.setFromMatrixPosition(S.matrixWorld),P.direction.transformDirection(g),f++}else if(S.isDirectionalLight){let P=i.directional[u];P.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(g),u++}else if(S.isSpotLight){let P=i.spot[m];P.position.setFromMatrixPosition(S.matrixWorld),P.position.applyMatrix4(g),P.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(g),m++}else if(S.isRectAreaLight){let P=i.rectArea[y];P.position.setFromMatrixPosition(S.matrixWorld),P.position.applyMatrix4(g),a.identity(),r.copy(S.matrixWorld),r.premultiply(g),a.extractRotation(r),P.halfWidth.set(S.width*.5,0,0),P.halfHeight.set(0,S.height*.5,0),P.halfWidth.applyMatrix4(a),P.halfHeight.applyMatrix4(a),y++}else if(S.isPointLight){let P=i.point[d];P.position.setFromMatrixPosition(S.matrixWorld),P.position.applyMatrix4(g),d++}else if(S.isHemisphereLight){let P=i.hemi[p];P.direction.setFromMatrixPosition(S.matrixWorld),P.direction.transformDirection(g),p++}}}return{setup:o,setupView:l,state:i}}function ap(n){let e=new Iv(n),t=[],i=[],s=[];function r(f){h.camera=f,t.length=0,i.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function o(f){i.push(f)}function l(){e.setup(t),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Pv(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new ap(n),e.set(s,[o])):r>=a.length?(o=new ap(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var Lv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Dv=`uniform sampler2D shadow_pass;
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
}`,Nv=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],Uv=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],op=new Gt,Mo=new z,Du=new z;function Fv(n,e,t){let i=new Us,s=new me,r=new me,a=new en,o=new Wl,l=new Xl,c={},h=t.maxTextureSize,f={[ks]:Fn,[Fn]:ks,[bn]:bn},u=new Si({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new me},radius:{value:4}},vertexShader:Lv,fragmentShader:Dv}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let m=new hn;m.setAttribute("position",new Qn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new cn(m,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=hr;let g=this.type;this.render=function(b,_,E){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;this.type===$f&&(gt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=hr);let G=n.getRenderTarget(),N=n.getActiveCubeFace(),X=n.getActiveMipmapLevel(),Y=n.state;Y.setBlending(ur),Y.buffers.depth.getReversed()===!0?Y.buffers.color.setClear(0,0,0,0):Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let W=g!==this.type;W&&_.traverse(function(w){w.material&&(Array.isArray(w.material)?w.material.forEach(C=>C.needsUpdate=!0):w.material.needsUpdate=!0)});for(let w=0,C=b.length;w<C;w++){let L=b[w],T=L.shadow;if(T===void 0){gt("WebGLShadowMap:",L,"has no shadow.");continue}if(T.autoUpdate===!1&&T.needsUpdate===!1)continue;s.copy(T.mapSize);let I=T.getFrameExtents();s.multiply(I),r.copy(T.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/I.x),s.x=r.x*I.x,T.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/I.y),s.y=r.y*I.y,T.mapSize.y=r.y));let U=n.state.buffers.depth.getReversed();if(T.camera._reversedDepth=U,T.map===null||W===!0){if(T.map!==null&&(T.map.depthTexture!==null&&(T.map.depthTexture.dispose(),T.map.depthTexture=null),T.map.dispose()),this.type===aa){if(L.isPointLight){gt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}T.map=new ci(s.x,s.y,{format:qs,type:Oi,minFilter:Yn,magFilter:Yn,generateMipmaps:!1}),T.map.texture.name=L.name+".shadowMap",T.map.depthTexture=new gs(s.x,s.y,pi),T.map.depthTexture.name=L.name+".shadowMapDepth",T.map.depthTexture.format=Zi,T.map.depthTexture.compareFunction=null,T.map.depthTexture.minFilter=gn,T.map.depthTexture.magFilter=gn}else L.isPointLight?(T.map=new bo(s.x),T.map.depthTexture=new Za(s.x,Fi)):(T.map=new ci(s.x,s.y),T.map.depthTexture=new gs(s.x,s.y,Fi)),T.map.depthTexture.name=L.name+".shadowMap",T.map.depthTexture.format=Zi,this.type===hr?(T.map.depthTexture.compareFunction=U?xu:_u,T.map.depthTexture.minFilter=Yn,T.map.depthTexture.magFilter=Yn):(T.map.depthTexture.compareFunction=null,T.map.depthTexture.minFilter=gn,T.map.depthTexture.magFilter=gn);T.camera.updateProjectionMatrix()}T.map.isWebGLCubeRenderTarget!==!0&&(T.map.width!==s.x||T.map.height!==s.y)&&T.map.setSize(s.x,s.y);let F=T.map.isWebGLCubeRenderTarget?6:T.getViewportCount();L.isPointLight!==!0&&T.updateMatrices(L,E);let V=(T.camera.layers.mask&4294967294)!==0?T.camera.layers:E.layers;for(let Q=0;Q<F;Q++){let oe=T.getCamera(Q);if(L.isPointLight){let B=T.camera,j=T.matrix,ce=L.distance||B.far;ce!==B.far&&(B.far=ce,B.updateProjectionMatrix()),Mo.setFromMatrixPosition(L.matrixWorld),B.position.copy(Mo),Du.copy(B.position),Du.add(Nv[Q]),B.up.copy(Uv[Q]),B.lookAt(Du),B.updateMatrixWorld(),j.makeTranslation(-Mo.x,-Mo.y,-Mo.z),op.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),T._frustum.setFromProjectionMatrix(op,B.coordinateSystem,B.reversedDepth)}if(T.map.isWebGLCubeRenderTarget)n.setRenderTarget(T.map,Q),n.clear();else{Q===0&&(n.setRenderTarget(T.map),n.clear());let B=T.getViewport(Q);a.set(r.x*B.x,r.y*B.y,r.x*B.z,r.y*B.w),Y.viewport(a)}i=T.getFrustum(Q),S(_,E,oe,L,V,this.type)}T.isPointLightShadow!==!0&&this.type===aa&&v(T,E),T.needsUpdate=!1}g=this.type,p.needsUpdate=!1,n.setRenderTarget(G,N,X)};function v(b,_){let E=e.update(y);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null?b.mapPass=new ci(s.x,s.y,{format:qs,type:Oi}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(_,null,E,u,y,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(_,null,E,d,y,null)}function A(b,_,E,G){let N=null,X=E.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(X!==void 0)N=X;else if(N=E.isPointLight===!0?l:o,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let Y=N.uuid,W=_.uuid,w=c[Y];w===void 0&&(w={},c[Y]=w);let C=w[W];C===void 0&&(C=N.clone(),w[W]=C,_.addEventListener("dispose",P)),N=C}if(N.visible=_.visible,N.wireframe=_.wireframe,G===aa?N.side=_.shadowSide!==null?_.shadowSide:_.side:N.side=_.shadowSide!==null?_.shadowSide:f[_.side],N.alphaMap=_.alphaMap,N.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,N.map=_.map,N.clipShadows=_.clipShadows,N.clippingPlanes=_.clippingPlanes,N.clipIntersection=_.clipIntersection,N.displacementMap=_.displacementMap,N.displacementScale=_.displacementScale,N.displacementBias=_.displacementBias,N.wireframeLinewidth=_.wireframeLinewidth,N.linewidth=_.linewidth,E.isPointLight===!0&&N.isMeshDistanceMaterial===!0){let Y=n.properties.get(N);Y.light=E}return N}function S(b,_,E,G,N,X){if(b.visible===!1)return;if(b.layers.test(N)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&X===aa)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,b.matrixWorld);let w=e.update(b),C=b.material;if(Array.isArray(C)){let L=w.groups;for(let T=0,I=L.length;T<I;T++){let U=L[T],F=C[U.materialIndex];if(F&&F.visible){let V=A(b,F,G,X);b.onBeforeShadow(n,b,_,E,w,V,U),n.renderBufferDirect(E,null,w,V,b,U),b.onAfterShadow(n,b,_,E,w,V,U)}}}else if(C.visible){let L=A(b,C,G,X);b.onBeforeShadow(n,b,_,E,w,L,null),n.renderBufferDirect(E,null,w,L,b,null),b.onAfterShadow(n,b,_,E,w,L,null)}}let W=b.children;for(let w=0,C=W.length;w<C;w++)S(W[w],_,E,G,N,X)}function P(b){b.target.removeEventListener("dispose",P);for(let E in c){let G=c[E],N=b.target.uuid;N in G&&(G[N].dispose(),delete G[N])}}}function Ov(n,e){function t(){let O=!1,ae=new en,_e=null,be=new en(0,0,0,0);return{setMask:function(De){_e!==De&&!O&&(n.colorMask(De,De,De,De),_e=De)},setLocked:function(De){O=De},setClear:function(De,Ue,ut,xe,Et){Et===!0&&(De*=xe,Ue*=xe,ut*=xe),ae.set(De,Ue,ut,xe),be.equals(ae)===!1&&(n.clearColor(De,Ue,ut,xe),be.copy(ae))},reset:function(){O=!1,_e=null,be.set(-1,0,0,0)}}}function i(){let O=!1,ae=!1,_e=null,be=null,De=null;return{setReversed:function(Ue){if(ae!==Ue){let ut=e.get("EXT_clip_control");Ue?ut.clipControlEXT(ut.LOWER_LEFT_EXT,ut.ZERO_TO_ONE_EXT):ut.clipControlEXT(ut.LOWER_LEFT_EXT,ut.NEGATIVE_ONE_TO_ONE_EXT),ae=Ue;let xe=De;De=null,this.setClear(xe)}},getReversed:function(){return ae},setTest:function(Ue){Ue?fe(n.DEPTH_TEST):Le(n.DEPTH_TEST)},setMask:function(Ue){_e!==Ue&&!O&&(n.depthMask(Ue),_e=Ue)},setFunc:function(Ue){if(ae&&(Ue=Cd[Ue]),be!==Ue){switch(Ue){case El:n.depthFunc(n.NEVER);break;case wl:n.depthFunc(n.ALWAYS);break;case Tl:n.depthFunc(n.LESS);break;case Xr:n.depthFunc(n.LEQUAL);break;case Al:n.depthFunc(n.EQUAL);break;case Rl:n.depthFunc(n.GEQUAL);break;case Cl:n.depthFunc(n.GREATER);break;case Il:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}be=Ue}},setLocked:function(Ue){O=Ue},setClear:function(Ue){De!==Ue&&(De=Ue,ae&&(Ue=1-Ue),n.clearDepth(Ue))},reset:function(){O=!1,_e=null,be=null,De=null,ae=!1}}}function s(){let O=!1,ae=null,_e=null,be=null,De=null,Ue=null,ut=null,xe=null,Et=null;return{setTest:function(je){O||(je?fe(n.STENCIL_TEST):Le(n.STENCIL_TEST))},setMask:function(je){ae!==je&&!O&&(n.stencilMask(je),ae=je)},setFunc:function(je,Fe,wt){(_e!==je||be!==Fe||De!==wt)&&(n.stencilFunc(je,Fe,wt),_e=je,be=Fe,De=wt)},setOp:function(je,Fe,wt){(Ue!==je||ut!==Fe||xe!==wt)&&(n.stencilOp(je,Fe,wt),Ue=je,ut=Fe,xe=wt)},setLocked:function(je){O=je},setClear:function(je){Et!==je&&(n.clearStencil(je),Et=je)},reset:function(){O=!1,ae=null,_e=null,be=null,De=null,Ue=null,ut=null,xe=null,Et=null}}}let r=new t,a=new i,o=new s,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,m=[],y=null,p=!1,g=null,v=null,A=null,S=null,P=null,b=null,_=null,E=new vt(0,0,0),G=0,N=!1,X=null,Y=null,W=null,w=null,C=null,L=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),T=!1,I=0,U=n.getParameter(n.VERSION);U.indexOf("WebGL")!==-1?(I=parseFloat(/^WebGL (\d)/.exec(U)[1]),T=I>=1):U.indexOf("OpenGL ES")!==-1&&(I=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),T=I>=2);let F=null,V={},Q=n.getParameter(n.SCISSOR_BOX),oe=n.getParameter(n.VIEWPORT),B=new en().fromArray(Q),j=new en().fromArray(oe);function ce(O,ae,_e,be){let De=new Uint8Array(4),Ue=n.createTexture();n.bindTexture(O,Ue),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ut=0;ut<_e;ut++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(ae,0,n.RGBA,1,1,be,0,n.RGBA,n.UNSIGNED_BYTE,De):n.texImage2D(ae+ut,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,De);return Ue}let ue={};ue[n.TEXTURE_2D]=ce(n.TEXTURE_2D,n.TEXTURE_2D,1),ue[n.TEXTURE_CUBE_MAP]=ce(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[n.TEXTURE_2D_ARRAY]=ce(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ue[n.TEXTURE_3D]=ce(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),fe(n.DEPTH_TEST),a.setFunc(Xr),we(!1),xt(jh),fe(n.CULL_FACE),pe(ur);function fe(O){h[O]!==!0&&(n.enable(O),h[O]=!0)}function Le(O){h[O]!==!1&&(n.disable(O),h[O]=!1)}function Ve(O,ae){return O===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===ae&&u[n.READ_FRAMEBUFFER]===ae?!1:(n.bindFramebuffer(n.FRAMEBUFFER,ae),u[n.DRAW_FRAMEBUFFER]=ae,u[n.READ_FRAMEBUFFER]=ae,!0):u[O]===ae?!1:(n.bindFramebuffer(O,ae),u[O]=ae,!0)}function Ee(O){return O===n.FRAMEBUFFER&&(O=n.DRAW_FRAMEBUFFER),u[O]||null}function Je(O,ae){let _e=m,be=!1;if(O){_e=d.get(ae),_e===void 0&&(_e=[],d.set(ae,_e));let De=O.textures;if(_e.length!==De.length||_e[0]!==n.COLOR_ATTACHMENT0){for(let Ue=0,ut=De.length;Ue<ut;Ue++)_e[Ue]=n.COLOR_ATTACHMENT0+Ue;_e.length=De.length,be=!0}}else _e[0]!==n.BACK&&(_e[0]=n.BACK,be=!0);be&&n.drawBuffers(_e)}function qe(O){return y!==O?(n.useProgram(O),y=O,!0):!1}let se={[dr]:n.FUNC_ADD,[jf]:n.FUNC_SUBTRACT,[Qf]:n.FUNC_REVERSE_SUBTRACT};se[ed]=n.MIN,se[td]=n.MAX;let Se={[nd]:n.ZERO,[id]:n.ONE,[sd]:n.SRC_COLOR,[tu]:n.SRC_ALPHA,[hd]:n.SRC_ALPHA_SATURATE,[ld]:n.DST_COLOR,[ad]:n.DST_ALPHA,[rd]:n.ONE_MINUS_SRC_COLOR,[nu]:n.ONE_MINUS_SRC_ALPHA,[cd]:n.ONE_MINUS_DST_COLOR,[od]:n.ONE_MINUS_DST_ALPHA,[ud]:n.CONSTANT_COLOR,[fd]:n.ONE_MINUS_CONSTANT_COLOR,[dd]:n.CONSTANT_ALPHA,[pd]:n.ONE_MINUS_CONSTANT_ALPHA};function pe(O,ae,_e,be,De,Ue,ut,xe,Et,je){if(O===ur){p===!0&&(Le(n.BLEND),p=!1);return}if(p===!1&&(fe(n.BLEND),p=!0),O!==Kf){if(O!==g||je!==N){if((v!==dr||P!==dr)&&(n.blendEquation(n.FUNC_ADD),v=dr,P=dr),je)switch(O){case Ws:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case fr:n.blendFunc(n.ONE,n.ONE);break;case Qh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case eu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:dt("WebGLState: Invalid blending: ",O);break}else switch(O){case Ws:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case fr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Qh:dt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case eu:dt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:dt("WebGLState: Invalid blending: ",O);break}A=null,S=null,b=null,_=null,E.set(0,0,0),G=0,g=O,N=je}return}De=De||ae,Ue=Ue||_e,ut=ut||be,(ae!==v||De!==P)&&(n.blendEquationSeparate(se[ae],se[De]),v=ae,P=De),(_e!==A||be!==S||Ue!==b||ut!==_)&&(n.blendFuncSeparate(Se[_e],Se[be],Se[Ue],Se[ut]),A=_e,S=be,b=Ue,_=ut),(xe.equals(E)===!1||Et!==G)&&(n.blendColor(xe.r,xe.g,xe.b,Et),E.copy(xe),G=Et),g=O,N=!1}function He(O,ae){O.side===bn?Le(n.CULL_FACE):fe(n.CULL_FACE);let _e=O.side===Fn;ae&&(_e=!_e),we(_e),O.blending===Ws&&O.transparent===!1?pe(ur):pe(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let be=O.stencilWrite;o.setTest(be),be&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Lt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?fe(n.SAMPLE_ALPHA_TO_COVERAGE):Le(n.SAMPLE_ALPHA_TO_COVERAGE)}function we(O){X!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),X=O)}function xt(O){O!==Zf?(fe(n.CULL_FACE),O!==Y&&(O===jh?n.cullFace(n.BACK):O===Jf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Le(n.CULL_FACE),Y=O}function Qe(O){O!==W&&(T&&n.lineWidth(O),W=O)}function Lt(O,ae,_e){O?(fe(n.POLYGON_OFFSET_FILL),(w!==ae||C!==_e)&&(w=ae,C=_e,a.getReversed()&&(ae=-ae,_e=-_e),n.polygonOffset(ae,_e))):Le(n.POLYGON_OFFSET_FILL)}function Bt(O){O?fe(n.SCISSOR_TEST):Le(n.SCISSOR_TEST)}function Ht(O){O===void 0&&(O=n.TEXTURE0+L-1),F!==O&&(n.activeTexture(O),F=O)}function k(O,ae,_e){_e===void 0&&(F===null?_e=n.TEXTURE0+L-1:_e=F);let be=V[_e];be===void 0&&(be={type:void 0,texture:void 0},V[_e]=be),(be.type!==O||be.texture!==ae)&&(F!==_e&&(n.activeTexture(_e),F=_e),n.bindTexture(O,ae||ue[O]),be.type=O,be.texture=ae)}function un(){let O=V[F];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Dt(){try{n.compressedTexImage2D(...arguments)}catch(O){dt("WebGLState:",O)}}function Jt(){try{n.compressedTexImage3D(...arguments)}catch(O){dt("WebGLState:",O)}}function Re(){try{n.texSubImage2D(...arguments)}catch(O){dt("WebGLState:",O)}}function Qt(){try{n.texSubImage3D(...arguments)}catch(O){dt("WebGLState:",O)}}function rt(){try{n.compressedTexSubImage2D(...arguments)}catch(O){dt("WebGLState:",O)}}function lt(){try{n.compressedTexSubImage3D(...arguments)}catch(O){dt("WebGLState:",O)}}function R(){try{n.texStorage2D(...arguments)}catch(O){dt("WebGLState:",O)}}function x(){try{n.texStorage3D(...arguments)}catch(O){dt("WebGLState:",O)}}function J(){try{n.texImage2D(...arguments)}catch(O){dt("WebGLState:",O)}}function ge(){try{n.texImage3D(...arguments)}catch(O){dt("WebGLState:",O)}}function he(O){return f[O]!==void 0?f[O]:n.getParameter(O)}function Ae(O,ae){f[O]!==ae&&(n.pixelStorei(O,ae),f[O]=ae)}function Ce(O){B.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),B.copy(O))}function re(O){j.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),j.copy(O))}function le(O,ae){let _e=c.get(ae);_e===void 0&&(_e=new WeakMap,c.set(ae,_e));let be=_e.get(O);be===void 0&&(be=n.getUniformBlockIndex(ae,O.name),n.uniformBlockBinding(ae,be,be),_e.set(O,be))}function Te(O,ae,_e){let De=c.get(ae).get(O);l[De]!==_e&&(n.bindBufferBase(n.UNIFORM_BUFFER,De,_e),l[De]=_e)}function Ye(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},f={},F=null,V={},u={},l={},d=new WeakMap,m=[],y=null,p=!1,g=null,v=null,A=null,S=null,P=null,b=null,_=null,E=new vt(0,0,0),G=0,N=!1,X=null,Y=null,W=null,w=null,C=null,B.set(0,0,n.canvas.width,n.canvas.height),j.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:fe,disable:Le,bindFramebuffer:Ve,getBoundFramebuffer:Ee,drawBuffers:Je,useProgram:qe,setBlending:pe,setMaterial:He,setFlipSided:we,setCullFace:xt,setLineWidth:Qe,setPolygonOffset:Lt,setScissorTest:Bt,activeTexture:Ht,bindTexture:k,unbindTexture:un,compressedTexImage2D:Dt,compressedTexImage3D:Jt,texImage2D:J,texImage3D:ge,pixelStorei:Ae,getParameter:he,updateUBOMapping:le,uniformBlockBinding:Te,texStorage2D:R,texStorage3D:x,texSubImage2D:Re,texSubImage3D:Qt,compressedTexSubImage2D:rt,compressedTexSubImage3D:lt,scissor:Ce,viewport:re,reset:Ye}}function Bv(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new me,h=new WeakMap,f=new Set,u,d=new WeakMap,m=new Set,y=new FinalizationRegistry(R=>m.delete(R)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,x){return p?new OffscreenCanvas(R,x):Ua("canvas")}function v(R,x,J){let ge=1,he=lt(R);if((he.width>J||he.height>J)&&(ge=J/Math.max(he.width,he.height)),ge<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let Ae=Math.floor(ge*he.width),Ce=Math.floor(ge*he.height);u===void 0&&(u=g(Ae,Ce));let re=x?g(Ae,Ce):u;return re.width=Ae,re.height=Ce,re.getContext("2d").drawImage(R,0,0,Ae,Ce),gt("WebGLRenderer: Texture has been resized from ("+he.width+"x"+he.height+") to ("+Ae+"x"+Ce+")."),re}else return"data"in R&&gt("WebGLRenderer: Image in DataTexture is too big ("+he.width+"x"+he.height+")."),R;return R}function A(R){return R.type===pi&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function S(R){n.generateMipmap(R)}function P(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(R,x,J,ge,he,Ae=!1){if(R!==null){if(n[R]!==void 0)return n[R];gt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Ce;ge&&(Ce=e.get("EXT_texture_norm16"),Ce||gt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let re=x;if(x===n.RED&&(J===n.FLOAT&&(re=n.R32F),J===n.HALF_FLOAT&&(re=n.R16F),J===n.UNSIGNED_BYTE&&(re=n.R8),J===n.UNSIGNED_SHORT&&Ce&&(re=Ce.R16_EXT),J===n.SHORT&&Ce&&(re=Ce.R16_SNORM_EXT)),x===n.RED_INTEGER&&(J===n.UNSIGNED_BYTE&&(re=n.R8UI),J===n.UNSIGNED_SHORT&&(re=n.R16UI),J===n.UNSIGNED_INT&&(re=n.R32UI),J===n.BYTE&&(re=n.R8I),J===n.SHORT&&(re=n.R16I),J===n.INT&&(re=n.R32I)),x===n.RG&&(J===n.FLOAT&&(re=n.RG32F),J===n.HALF_FLOAT&&(re=n.RG16F),J===n.UNSIGNED_BYTE&&(re=n.RG8),J===n.UNSIGNED_SHORT&&Ce&&(re=Ce.RG16_EXT),J===n.SHORT&&Ce&&(re=Ce.RG16_SNORM_EXT)),x===n.RG_INTEGER&&(J===n.UNSIGNED_BYTE&&(re=n.RG8UI),J===n.UNSIGNED_SHORT&&(re=n.RG16UI),J===n.UNSIGNED_INT&&(re=n.RG32UI),J===n.BYTE&&(re=n.RG8I),J===n.SHORT&&(re=n.RG16I),J===n.INT&&(re=n.RG32I)),x===n.RGB_INTEGER&&(J===n.UNSIGNED_BYTE&&(re=n.RGB8UI),J===n.UNSIGNED_SHORT&&(re=n.RGB16UI),J===n.UNSIGNED_INT&&(re=n.RGB32UI),J===n.BYTE&&(re=n.RGB8I),J===n.SHORT&&(re=n.RGB16I),J===n.INT&&(re=n.RGB32I)),x===n.RGBA_INTEGER&&(J===n.UNSIGNED_BYTE&&(re=n.RGBA8UI),J===n.UNSIGNED_SHORT&&(re=n.RGBA16UI),J===n.UNSIGNED_INT&&(re=n.RGBA32UI),J===n.BYTE&&(re=n.RGBA8I),J===n.SHORT&&(re=n.RGBA16I),J===n.INT&&(re=n.RGBA32I)),x===n.RGB&&(J===n.UNSIGNED_SHORT&&Ce&&(re=Ce.RGB16_EXT),J===n.SHORT&&Ce&&(re=Ce.RGB16_SNORM_EXT),J===n.UNSIGNED_INT_5_9_9_9_REV&&(re=n.RGB9_E5),J===n.UNSIGNED_INT_10F_11F_11F_REV&&(re=n.R11F_G11F_B10F)),x===n.RGBA){let le=Ae?Na:zt.getTransfer(he);J===n.FLOAT&&(re=n.RGBA32F),J===n.HALF_FLOAT&&(re=n.RGBA16F),J===n.UNSIGNED_BYTE&&(re=le===Zt?n.SRGB8_ALPHA8:n.RGBA8),J===n.UNSIGNED_SHORT&&Ce&&(re=Ce.RGBA16_EXT),J===n.SHORT&&Ce&&(re=Ce.RGBA16_SNORM_EXT),J===n.UNSIGNED_SHORT_4_4_4_4&&(re=n.RGBA4),J===n.UNSIGNED_SHORT_5_5_5_1&&(re=n.RGB5_A1)}return(re===n.R16F||re===n.R32F||re===n.RG16F||re===n.RG32F||re===n.RGBA16F||re===n.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function _(R,x){let J;return R?x===null||x===Fi||x===mr?J=n.DEPTH24_STENCIL8:x===pi?J=n.DEPTH32F_STENCIL8:x===oa&&(J=n.DEPTH24_STENCIL8,gt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Fi||x===mr?J=n.DEPTH_COMPONENT24:x===pi?J=n.DEPTH_COMPONENT32F:x===oa&&(J=n.DEPTH_COMPONENT16),J}function E(R,x){return A(R)===!0||R.isFramebufferTexture&&R.minFilter!==gn&&R.minFilter!==Yn?Math.log2(Math.max(x.width,x.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?x.mipmaps.length:1}function G(R){let x=new WeakRef(R);i.get(R).__ref=x,m.add(x),y.register(R,x,x)}function N(R){let x=i.get(R).__ref;x!==void 0&&(m.delete(x),y.unregister(x))}function X(R){W(R.target)}function Y(R){w(R.target)}function W(R){R.removeEventListener("dispose",X),N(R),L(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&f.delete(R)}function w(R){R.removeEventListener("dispose",Y),N(R),I(R)}function C(){for(let R of m){let x=R.deref();x!==void 0&&(x.isRenderTarget===!0?w(x):W(x))}m.clear(),f.clear()}function L(R){let x=i.get(R);if(x.__webglInit===void 0)return;let J=R.source,ge=d.get(J);if(ge){let he=ge[x.__cacheKey];he.usedTimes--,he.usedTimes===0&&T(R),Object.keys(ge).length===0&&d.delete(J)}i.remove(R)}function T(R){let x=i.get(R);n.deleteTexture(x.__webglTexture);let J=R.source,ge=d.get(J);delete ge[x.__cacheKey],a.memory.textures--}function I(R){let x=i.get(R);x.__depthDisposeCallback&&x.__depthDisposeCallback();let J=R.depthTexture;if(J&&J.renderTarget===R&&W(J),R.isWebGLCubeRenderTarget)for(let he=0;he<6;he++){if(Array.isArray(x.__webglFramebuffer[he]))for(let Ae=0;Ae<x.__webglFramebuffer[he].length;Ae++)n.deleteFramebuffer(x.__webglFramebuffer[he][Ae]);else n.deleteFramebuffer(x.__webglFramebuffer[he]);x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer[he])}else{if(Array.isArray(x.__webglFramebuffer))for(let he=0;he<x.__webglFramebuffer.length;he++)n.deleteFramebuffer(x.__webglFramebuffer[he]);else n.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&n.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let he=0;he<x.__webglColorRenderbuffer.length;he++)x.__webglColorRenderbuffer[he]&&n.deleteRenderbuffer(x.__webglColorRenderbuffer[he]);x.__webglDepthRenderbuffer&&n.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let ge=R.textures;for(let he=0,Ae=ge.length;he<Ae;he++){let Ce=i.get(ge[he]);Ce.__webglTexture&&(n.deleteTexture(Ce.__webglTexture),a.memory.textures--),i.remove(ge[he])}i.remove(R)}let U=0;function F(){U=0}function V(){return U}function Q(R){U=R}function oe(){let R=U;return R>=s.maxTextures&&gt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),U+=1,R}function B(R){let x=[];return x.push(R.wrapS),x.push(R.wrapT),x.push(R.wrapR||0),x.push(R.magFilter),x.push(R.minFilter),x.push(R.anisotropy),x.push(R.internalFormat),x.push(R.format),x.push(R.type),x.push(R.generateMipmaps),x.push(R.mipmapsAutoUpdate),x.push(R.premultiplyAlpha),x.push(R.flipY),x.push(R.unpackAlignment),x.push(R.colorSpace),x.join()}function j(R,x){let J=i.get(R);if(R.isVideoTexture&&Qt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&J.__version!==R.version){let ge=R.image;if(ge===null)gt("WebGLRenderer: Texture marked for update but no image data found.");else if(ge.complete===!1)gt("WebGLRenderer: Texture marked for update but image is incomplete");else{pe(J,R,x);return}}else R.isExternalTexture&&(J.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,J.__webglTexture,n.TEXTURE0+x)}function ce(R,x){let J=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&J.__version!==R.version){pe(J,R,x);return}else R.isExternalTexture&&(J.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,J.__webglTexture,n.TEXTURE0+x)}function ue(R,x){let J=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&J.__version!==R.version){pe(J,R,x);return}t.bindTexture(n.TEXTURE_3D,J.__webglTexture,n.TEXTURE0+x)}function fe(R,x){let J=i.get(R);if(R.version>0&&J.__version!==R.version){He(J,R,x);return}t.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture,n.TEXTURE0+x)}let Le={[sr]:n.REPEAT,[qi]:n.CLAMP_TO_EDGE,[Pl]:n.MIRRORED_REPEAT},Ve={[gn]:n.NEAREST,[rc]:n.NEAREST_MIPMAP_NEAREST,[hu]:n.NEAREST_MIPMAP_LINEAR,[Yn]:n.LINEAR,[_d]:n.LINEAR_MIPMAP_NEAREST,[pr]:n.LINEAR_MIPMAP_LINEAR},Ee={[Md]:n.NEVER,[vu]:n.ALWAYS,[Sd]:n.LESS,[_u]:n.LEQUAL,[bd]:n.EQUAL,[xu]:n.GEQUAL,[Ed]:n.GREATER,[wd]:n.NOTEQUAL};function Je(R,x){let J=x.magFilter,ge=x.minFilter;if(x.type===pi&&x.format!==Zi&&x.format!==ns&&e.has("OES_texture_float_linear")===!1&&((J!==gn||ge!==gn&&ge!==rc)&&xi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),J=gn,ge=ge!==gn&&ge!==Yn&&x.mipmaps.length>0?rc:gn),n.texParameteri(R,n.TEXTURE_WRAP_S,Le[x.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,Le[x.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,Le[x.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,Ve[J]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,Ve[ge]),x.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,Ee[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===gn||x.minFilter!==hu&&x.minFilter!==pr||x.type===pi&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){let he=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,he.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function qe(R,x){let J=!1;R.__webglInit===void 0&&(R.__webglInit=!0,x.addEventListener("dispose",X),G(x));let ge=x.source,he=d.get(ge);he===void 0&&(he={},d.set(ge,he));let Ae=B(x);if(Ae!==R.__cacheKey){he[Ae]===void 0&&(he[Ae]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,J=!0),he[Ae].usedTimes++;let Ce=he[R.__cacheKey];Ce!==void 0&&(he[R.__cacheKey].usedTimes--,Ce.usedTimes===0&&T(x)),R.__cacheKey=Ae,R.__webglTexture=he[Ae].texture}return J}function se(R,x,J){return Math.floor(Math.floor(R/J)/x)}function Se(R,x,J,ge){let Ae=R.updateRanges;if(Ae.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,x.width,x.height,J,ge,x.data);else{Ae.sort((Ye,O)=>Ye.start-O.start);let Ce=0;for(let Ye=1;Ye<Ae.length;Ye++){let O=Ae[Ce],ae=Ae[Ye],_e=O.start+O.count,be=se(ae.start,x.width,4),De=se(O.start,x.width,4);ae.start<=_e+1&&be===De&&se(ae.start+ae.count-1,x.width,4)===be?O.count=Math.max(O.count,ae.start+ae.count-O.start):(++Ce,Ae[Ce]=ae)}Ae.length=Ce+1;let re=t.getParameter(n.UNPACK_ROW_LENGTH),le=t.getParameter(n.UNPACK_SKIP_PIXELS),Te=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,x.width);for(let Ye=0,O=Ae.length;Ye<O;Ye++){let ae=Ae[Ye],_e=Math.floor(ae.start/4),be=Math.ceil(ae.count/4),De=_e%x.width,Ue=Math.floor(_e/x.width),ut=be,xe=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,De),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ue),t.texSubImage2D(n.TEXTURE_2D,0,De,Ue,ut,xe,J,ge,x.data)}R.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,re),t.pixelStorei(n.UNPACK_SKIP_PIXELS,le),t.pixelStorei(n.UNPACK_SKIP_ROWS,Te)}}function pe(R,x,J){let ge=n.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(ge=n.TEXTURE_2D_ARRAY),x.isData3DTexture&&(ge=n.TEXTURE_3D);let he=qe(R,x),Ae=x.source;t.bindTexture(ge,R.__webglTexture,n.TEXTURE0+J);let Ce=i.get(Ae);if(Ae.version!==Ce.__version||he===!0){if(t.activeTexture(n.TEXTURE0+J),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let xe=zt.getPrimaries(zt.workingColorSpace),Et=x.colorSpace===ys?null:zt.getPrimaries(x.colorSpace),je=x.colorSpace===ys||xe===Et?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,je)}t.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment);let le=v(x.image,!1,s.maxTextureSize);le=rt(x,le);let Te=r.convert(x.format,x.colorSpace),Ye=r.convert(x.type),O=b(x.internalFormat,Te,Ye,x.normalized,x.colorSpace,x.isVideoTexture);Je(ge,x);let ae,_e=x.mipmaps,be=x.isVideoTexture!==!0,De=Ce.__version===void 0||he===!0,Ue=Ae.dataReady,ut=E(x,le);if(x.isDepthTexture)O=_(x.format===ns,x.type),De&&(be?t.texStorage2D(n.TEXTURE_2D,1,O,le.width,le.height):t.texImage2D(n.TEXTURE_2D,0,O,le.width,le.height,0,Te,Ye,null));else if(x.isDataTexture)if(_e.length>0){be&&De&&t.texStorage2D(n.TEXTURE_2D,ut,O,_e[0].width,_e[0].height);for(let xe=0,Et=_e.length;xe<Et;xe++)ae=_e[xe],be?Ue&&t.texSubImage2D(n.TEXTURE_2D,xe,0,0,ae.width,ae.height,Te,Ye,ae.data):t.texImage2D(n.TEXTURE_2D,xe,O,ae.width,ae.height,0,Te,Ye,ae.data);x.generateMipmaps=!1}else be?(De&&t.texStorage2D(n.TEXTURE_2D,ut,O,le.width,le.height),Ue&&Se(x,le,Te,Ye)):t.texImage2D(n.TEXTURE_2D,0,O,le.width,le.height,0,Te,Ye,le.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){be&&De&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ut,O,_e[0].width,_e[0].height,le.depth);for(let xe=0,Et=_e.length;xe<Et;xe++)if(ae=_e[xe],x.format!==Bi)if(Te!==null)if(be){if(Ue)if(x.layerUpdates.size>0){let je=Tu(ae.width,ae.height,x.format,x.type);for(let Fe of x.layerUpdates){let wt=ae.data.subarray(Fe*je/ae.data.BYTES_PER_ELEMENT,(Fe+1)*je/ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,xe,0,0,Fe,ae.width,ae.height,1,Te,wt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,xe,0,0,0,ae.width,ae.height,le.depth,Te,ae.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,xe,O,ae.width,ae.height,le.depth,0,ae.data,0,0);else gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else be?Ue&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,xe,0,0,0,ae.width,ae.height,le.depth,Te,Ye,ae.data):t.texImage3D(n.TEXTURE_2D_ARRAY,xe,O,ae.width,ae.height,le.depth,0,Te,Ye,ae.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{be&&De&&t.texStorage2D(n.TEXTURE_2D,ut,O,_e[0].width,_e[0].height);for(let xe=0,Et=_e.length;xe<Et;xe++)ae=_e[xe],x.format!==Bi?Te!==null?be?Ue&&t.compressedTexSubImage2D(n.TEXTURE_2D,xe,0,0,ae.width,ae.height,Te,ae.data):t.compressedTexImage2D(n.TEXTURE_2D,xe,O,ae.width,ae.height,0,ae.data):gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):be?Ue&&t.texSubImage2D(n.TEXTURE_2D,xe,0,0,ae.width,ae.height,Te,Ye,ae.data):t.texImage2D(n.TEXTURE_2D,xe,O,ae.width,ae.height,0,Te,Ye,ae.data)}else if(x.isDataArrayTexture)if(be){if(De&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ut,O,le.width,le.height,le.depth),Ue)if(x.layerUpdates.size>0){let xe=Tu(le.width,le.height,x.format,x.type);for(let Et of x.layerUpdates){let je=le.data.subarray(Et*xe/le.data.BYTES_PER_ELEMENT,(Et+1)*xe/le.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Et,le.width,le.height,1,Te,Ye,je)}x.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,Te,Ye,le.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,O,le.width,le.height,le.depth,0,Te,Ye,le.data);else if(x.isData3DTexture)be?(De&&t.texStorage3D(n.TEXTURE_3D,ut,O,le.width,le.height,le.depth),Ue&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,Te,Ye,le.data)):t.texImage3D(n.TEXTURE_3D,0,O,le.width,le.height,le.depth,0,Te,Ye,le.data);else if(x.isFramebufferTexture){if(De)if(be)t.texStorage2D(n.TEXTURE_2D,ut,O,le.width,le.height);else{let xe=le.width,Et=le.height;for(let je=0;je<ut;je++)t.texImage2D(n.TEXTURE_2D,je,O,xe,Et,0,Te,Ye,null),xe>>=1,Et>>=1}}else if(x.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let xe=n.canvas;if(xe.getAttribute("content")!=="drawable"&&xe.setAttribute("content","drawable"),le.hasAttribute("drawable")||le.setAttribute("drawable",""),le.parentNode!==xe){xe.appendChild(le),f.add(x),xe.onpaint=wt=>{let fn=wt.changedElements;for(let si of f)fn.includes(si.image)&&(si.needsUpdate=!0)},xe.requestPaint();return}let Et;try{Et=xe.getElementImageDefaultSize(le)}catch(wt){if(wt.name!=="InvalidStateError")throw wt;xe.requestPaint();return}let je=Math.ceil(Et.width),Fe=Math.ceil(Et.height);if(je===0||Fe===0)return;(De||R.__width!==je||R.__height!==Fe)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,je,Fe,0,n.RGBA,n.UNSIGNED_BYTE,null),R.__width=je,R.__height=Fe),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,le,{width:je,height:Fe}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(_e.length>0){if(be&&De){let xe=lt(_e[0]);t.texStorage2D(n.TEXTURE_2D,ut,O,xe.width,xe.height)}for(let xe=0,Et=_e.length;xe<Et;xe++)ae=_e[xe],be?Ue&&t.texSubImage2D(n.TEXTURE_2D,xe,0,0,Te,Ye,ae):t.texImage2D(n.TEXTURE_2D,xe,O,Te,Ye,ae);x.generateMipmaps=!1}else if(be){if(De){let xe=lt(le);t.texStorage2D(n.TEXTURE_2D,ut,O,xe.width,xe.height)}Ue&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Te,Ye,le)}else t.texImage2D(n.TEXTURE_2D,0,O,Te,Ye,le);A(x)&&x.mipmapsAutoUpdate===!0&&S(ge),Ce.__version=Ae.version,x.onUpdate&&x.onUpdate(x)}R.__version=x.version}function He(R,x,J){if(x.image.length!==6)return;let ge=qe(R,x),he=x.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+J);let Ae=i.get(he);if(he.version!==Ae.__version||ge===!0){t.activeTexture(n.TEXTURE0+J);let Ce=zt.getPrimaries(zt.workingColorSpace),re=x.colorSpace===ys?null:zt.getPrimaries(x.colorSpace),le=x.colorSpace===ys||Ce===re?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,le);let Te=x.isCompressedTexture||x.image[0].isCompressedTexture,Ye=x.image[0]&&x.image[0].isDataTexture,O=[];for(let Fe=0;Fe<6;Fe++)!Te&&!Ye?O[Fe]=v(x.image[Fe],!0,s.maxCubemapSize):O[Fe]=Ye?x.image[Fe].image:x.image[Fe],O[Fe]=rt(x,O[Fe]);let ae=O[0],_e=r.convert(x.format,x.colorSpace),be=r.convert(x.type),De=b(x.internalFormat,_e,be,x.normalized,x.colorSpace),Ue=x.isVideoTexture!==!0,ut=Ae.__version===void 0||ge===!0,xe=he.dataReady,Et=E(x,ae);Je(n.TEXTURE_CUBE_MAP,x);let je;if(x.isDepthTexture){if(De=_(x.format===ns,x.type),ut)if(Ue)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,De,ae.width,ae.height);else for(let Fe=0;Fe<6;Fe++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,De,ae.width,ae.height,0,_e,be,null)}else if(Te){Ue&&ut&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Et,De,ae.width,ae.height);for(let Fe=0;Fe<6;Fe++){je=O[Fe].mipmaps;for(let wt=0;wt<je.length;wt++){let fn=je[wt];x.format!==Bi?_e!==null?Ue?xe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,wt,0,0,fn.width,fn.height,_e,fn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,wt,De,fn.width,fn.height,0,fn.data):gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ue?xe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,wt,0,0,fn.width,fn.height,_e,be,fn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,wt,De,fn.width,fn.height,0,_e,be,fn.data)}}}else{if(je=x.mipmaps,Ue&&ut){je.length>0&&Et++;let Fe=lt(O[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Et,De,Fe.width,Fe.height)}for(let Fe=0;Fe<6;Fe++)if(Ye){Ue?xe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,0,0,O[Fe].width,O[Fe].height,_e,be,O[Fe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,De,O[Fe].width,O[Fe].height,0,_e,be,O[Fe].data);for(let wt=0;wt<je.length;wt++){let si=je[wt].image[Fe].image;Ue?xe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,wt+1,0,0,si.width,si.height,_e,be,si.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,wt+1,De,si.width,si.height,0,_e,be,si.data)}}else{Ue?xe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,0,0,_e,be,O[Fe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,De,_e,be,O[Fe]);for(let wt=0;wt<je.length;wt++){let fn=je[wt];Ue?xe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,wt+1,0,0,_e,be,fn.image[Fe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,wt+1,De,_e,be,fn.image[Fe])}}}A(x)&&x.mipmapsAutoUpdate===!0&&S(n.TEXTURE_CUBE_MAP),Ae.__version=he.version,x.onUpdate&&x.onUpdate(x)}R.__version=x.version}function we(R,x,J,ge,he,Ae){let Ce=r.convert(J.format,J.colorSpace),re=r.convert(J.type),le=b(J.internalFormat,Ce,re,J.normalized,J.colorSpace),Te=i.get(x),Ye=i.get(J);if(Ye.__renderTarget=x,!Te.__hasExternalTextures){let O=Math.max(1,x.width>>Ae),ae=Math.max(1,x.height>>Ae);he===n.TEXTURE_3D||he===n.TEXTURE_2D_ARRAY?t.texImage3D(he,Ae,le,O,ae,x.depth,0,Ce,re,null):t.texImage2D(he,Ae,le,O,ae,0,Ce,re,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),Re(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ge,he,Ye.__webglTexture,0,Jt(x)):(he===n.TEXTURE_2D||he>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ge,he,Ye.__webglTexture,Ae),t.bindFramebuffer(n.FRAMEBUFFER,null)}function xt(R,x,J){if(n.bindRenderbuffer(n.RENDERBUFFER,R),x.depthBuffer){let ge=x.depthTexture,he=ge&&ge.isDepthTexture?ge.type:null,Ae=_(x.stencilBuffer,he),Ce=x.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Re(x)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Jt(x),Ae,x.width,x.height):J?n.renderbufferStorageMultisample(n.RENDERBUFFER,Jt(x),Ae,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,Ae,x.width,x.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ce,n.RENDERBUFFER,R)}else{let ge=x.textures;for(let he=0;he<ge.length;he++){let Ae=ge[he],Ce=r.convert(Ae.format,Ae.colorSpace),re=r.convert(Ae.type),le=b(Ae.internalFormat,Ce,re,Ae.normalized,Ae.colorSpace);Re(x)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Jt(x),le,x.width,x.height):J?n.renderbufferStorageMultisample(n.RENDERBUFFER,Jt(x),le,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,le,x.width,x.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Qe(R,x,J){let ge=x.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let he=i.get(x.depthTexture);he.__renderTarget=x;let Ae=ge?x.depthTexture.image[0]:x.depthTexture.image;(!he.__webglTexture||Ae.width!==x.width||Ae.height!==x.height)&&(Ae.width=x.width,Ae.height=x.height,x.depthTexture.needsUpdate=!0),ge?fe(x.depthTexture,0):j(x.depthTexture,0);let Ce=he.__webglTexture,re=Jt(x),le=ge?n.TEXTURE_CUBE_MAP_POSITIVE_X+J:n.TEXTURE_2D,Te=x.depthTexture.format===ns?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(x.depthTexture.format===Zi)Re(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Te,le,Ce,0,re):n.framebufferTexture2D(n.FRAMEBUFFER,Te,le,Ce,0);else if(x.depthTexture.format===ns)Re(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Te,le,Ce,0,re):n.framebufferTexture2D(n.FRAMEBUFFER,Te,le,Ce,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Lt(R){let x=i.get(R),J=R.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==R.depthTexture){let ge=R.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),ge){let he=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,ge.removeEventListener("dispose",he)};ge.addEventListener("dispose",he),x.__depthDisposeCallback=he}x.__boundDepthTexture=ge}if(R.depthTexture&&!x.__autoAllocateDepthBuffer)if(J)for(let ge=0;ge<6;ge++)Qe(x.__webglFramebuffer[ge],R,ge);else R.texture.mipmaps.length>0?Qe(x.__webglFramebuffer[0],R,0):Qe(x.__webglFramebuffer,R,0);else if(J){x.__webglDepthbuffer=[];for(let ge=0;ge<6;ge++)if(t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[ge]),x.__webglDepthbuffer[ge]===void 0)x.__webglDepthbuffer[ge]=n.createRenderbuffer(),xt(x.__webglDepthbuffer[ge],R,!1);else{let he=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ae=x.__webglDepthbuffer[ge];n.bindRenderbuffer(n.RENDERBUFFER,Ae),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,Ae)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=n.createRenderbuffer(),xt(x.__webglDepthbuffer,R,!1);else{let he=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ae=x.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Ae),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,Ae)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Bt(R,x,J){let ge=i.get(R);x!==void 0&&we(ge.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),J!==void 0&&Lt(R)}function Ht(R){let x=R.texture,J=i.get(R),ge=i.get(x);R.addEventListener("dispose",Y),G(R);let he=R.textures,Ae=R.isWebGLCubeRenderTarget===!0,Ce=he.length>1;if(Ce||(ge.__webglTexture===void 0&&(ge.__webglTexture=n.createTexture()),ge.__version=x.version,a.memory.textures++),Ae){J.__webglFramebuffer=[];for(let re=0;re<6;re++)if(x.mipmaps.length>0){J.__webglFramebuffer[re]=[];for(let le=0;le<x.mipmaps.length;le++)J.__webglFramebuffer[re][le]=n.createFramebuffer()}else J.__webglFramebuffer[re]=n.createFramebuffer()}else{if(x.mipmaps.length>0){J.__webglFramebuffer=[];for(let re=0;re<x.mipmaps.length;re++)J.__webglFramebuffer[re]=n.createFramebuffer()}else J.__webglFramebuffer=n.createFramebuffer();if(Ce)for(let re=0,le=he.length;re<le;re++){let Te=i.get(he[re]);Te.__webglTexture===void 0&&(Te.__webglTexture=n.createTexture(),a.memory.textures++)}if(R.samples>0&&Re(R)===!1){J.__webglMultisampledFramebuffer=n.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let re=0;re<he.length;re++){let le=he[re];J.__webglColorRenderbuffer[re]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,J.__webglColorRenderbuffer[re]);let Te=r.convert(le.format,le.colorSpace),Ye=r.convert(le.type),O=b(le.internalFormat,Te,Ye,le.normalized,le.colorSpace,R.isXRRenderTarget===!0),ae=Jt(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,ae,O,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+re,n.RENDERBUFFER,J.__webglColorRenderbuffer[re])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(J.__webglDepthRenderbuffer=n.createRenderbuffer(),xt(J.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Ae){t.bindTexture(n.TEXTURE_CUBE_MAP,ge.__webglTexture),Je(n.TEXTURE_CUBE_MAP,x);for(let re=0;re<6;re++)if(x.mipmaps.length>0)for(let le=0;le<x.mipmaps.length;le++)we(J.__webglFramebuffer[re][le],R,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+re,le);else we(J.__webglFramebuffer[re],R,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);A(x)?S(n.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}else if(Ce){for(let re=0,le=he.length;re<le;re++){let Te=he[re],Ye=i.get(Te),O=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(O=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(O,Ye.__webglTexture),Je(O,Te),we(J.__webglFramebuffer,R,Te,n.COLOR_ATTACHMENT0+re,O,0),A(Te)&&S(O)}t.unbindTexture()}else{let re=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(re=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(re,ge.__webglTexture),Je(re,x),x.mipmaps.length>0)for(let le=0;le<x.mipmaps.length;le++)we(J.__webglFramebuffer[le],R,x,n.COLOR_ATTACHMENT0,re,le);else we(J.__webglFramebuffer,R,x,n.COLOR_ATTACHMENT0,re,0);A(x)?S(re):x.mipmaps.length>0&&n.texParameteri(re,n.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&Lt(R)}function k(R){let x=R.textures;for(let J=0,ge=x.length;J<ge;J++){let he=x[J];if(A(he)&&he.mipmapsAutoUpdate===!0){let Ae=P(R),Ce=i.get(he).__webglTexture;t.bindTexture(Ae,Ce),S(Ae),t.unbindTexture()}}}let un=[];function Dt(R){if(R.samples>0){if(Re(R)===!1){let x=R.textures,J=R.width,ge=R.height,he=n.COLOR_BUFFER_BIT,Ae=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ce=i.get(R),re=x.length>1;if(re)for(let Te=0;Te<x.length;Te++)t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Te=0;Te<x.length;Te++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(he|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(he|=n.STENCIL_BUFFER_BIT)),re){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ce.__webglColorRenderbuffer[Te]);let Ye=i.get(x[Te]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ye,0)}n.blitFramebuffer(0,0,J,ge,0,0,J,ge,he,n.NEAREST),l===!0&&(un.length=0,un.push(n.COLOR_ATTACHMENT0+Te),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&un.push(Ae),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,un))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),re)for(let Te=0;Te<x.length;Te++){t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.RENDERBUFFER,Ce.__webglColorRenderbuffer[Te]);let Ye=i.get(x[Te]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.TEXTURE_2D,Ye,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let x=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[x])}}}function Jt(R){return Math.min(s.maxSamples,R.samples)}function Re(R){let x=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Qt(R){let x=a.render.frame;h.get(R)!==x&&(h.set(R,x),R.update())}function rt(R,x){let J=R.colorSpace,ge=R.format,he=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||J!==Da&&J!==ys&&(zt.getTransfer(J)===Zt?(ge!==Bi||he!==ti)&&gt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):dt("WebGLTextures: Unsupported texture color space:",J)),x}function lt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=oe,this.resetTextureUnits=F,this.getTextureUnits=V,this.setTextureUnits=Q,this.setTexture2D=j,this.setTexture2DArray=ce,this.setTexture3D=ue,this.setTextureCube=fe,this.rebindTextures=Bt,this.setupRenderTarget=Ht,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=Dt,this.setupDepthRenderbuffer=Lt,this.setupFrameBufferTexture=we,this.useMultisampledRTT=Re,this.dispose=C}function zv(n,e){function t(i,s=ys){let r,a=zt.getTransfer(s);if(i===ti)return n.UNSIGNED_BYTE;if(i===oc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===lc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===du)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===pu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===uu)return n.BYTE;if(i===fu)return n.SHORT;if(i===oa)return n.UNSIGNED_SHORT;if(i===ac)return n.INT;if(i===Fi)return n.UNSIGNED_INT;if(i===pi)return n.FLOAT;if(i===Oi)return n.HALF_FLOAT;if(i===mu)return n.ALPHA;if(i===gu)return n.RGB;if(i===Bi)return n.RGBA;if(i===Zi)return n.DEPTH_COMPONENT;if(i===ns)return n.DEPTH_STENCIL;if(i===cc)return n.RED;if(i===hc)return n.RED_INTEGER;if(i===qs)return n.RG;if(i===uc)return n.RG_INTEGER;if(i===fc)return n.RGBA_INTEGER;if(i===po||i===mo||i===go||i===_o)if(a===Zt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===po)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===_o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===po)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===mo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===go)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===_o)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===dc||i===pc||i===mc||i===gc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===dc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===pc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===mc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===gc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===_c||i===xc||i===vc||i===yc||i===Mc||i===xo||i===Sc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===_c||i===xc)return a===Zt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===vc)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===yc)return r.COMPRESSED_R11_EAC;if(i===Mc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===xo)return r.COMPRESSED_RG11_EAC;if(i===Sc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===bc||i===Ec||i===wc||i===Tc||i===Ac||i===Rc||i===Cc||i===Ic||i===Pc||i===Lc||i===Dc||i===Nc||i===Uc||i===Fc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===bc)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ec)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===wc)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Tc)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ac)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Rc)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Cc)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ic)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Pc)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Lc)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Dc)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Nc)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Uc)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Fc)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Oc||i===Bc||i===zc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Oc)return a===Zt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Bc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===zc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Gc||i===Hc||i===vo||i===Vc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Gc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Hc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===vo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Vc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===mr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Gv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Hv=`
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

}`,Hu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Ja(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Si({vertexShader:Gv,fragmentShader:Hv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new cn(new $n(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Vu=class extends Ji{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,m=null,y=typeof XRWebGLBinding<"u",p=new Hu,g={},v=t.getContextAttributes(),A=null,S=null,P=[],b=[],_=new me,E=null,G=null,N=new Un;N.viewport=new en;let X=new Un;X.viewport=new en;let Y=[N,X],W=new nc,w=null,C=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let j=P[B];return j===void 0&&(j=new Jr,P[B]=j),j.getTargetRaySpace()},this.getControllerGrip=function(B){let j=P[B];return j===void 0&&(j=new Jr,P[B]=j),j.getGripSpace()},this.getHand=function(B){let j=P[B];return j===void 0&&(j=new Jr,P[B]=j),j.getHandSpace()};function L(B){let j=b.indexOf(B.inputSource);if(j===-1)return;let ce=P[j];ce!==void 0&&(ce.update(B.inputSource,B.frame,c||a),ce.dispatchEvent({type:B.type,data:B.inputSource}))}function T(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",T),s.removeEventListener("inputsourceschange",I);for(let B=0;B<P.length;B++){let j=b[B];j!==null&&(b[B]=null,P[B].disconnect(j))}w=null,C=null,p.reset();for(let B in g)delete g[B];if(e.setRenderTarget(A),d=null,u=null,f=null,s=null,S=null,oe.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(_.width,_.height,!1),G!==null){let B=G.camera;B.fov=G.fov,B.zoom=G.zoom,B.updateProjectionMatrix(),G=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,i.isPresenting===!0&&gt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){o=B,i.isPresenting===!0&&gt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(B){c=B},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&y&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(B){if(s=B,s!==null){if(A=e.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",T),s.addEventListener("inputsourceschange",I),v.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(_),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let ce=null,ue=null,fe=null;v.depth&&(fe=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ce=v.stencil?ns:Zi,ue=v.stencil?mr:Fi);let Le={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Le),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),S=new ci(u.textureWidth,u.textureHeight,{format:Bi,type:ti,depthTexture:new gs(u.textureWidth,u.textureHeight,ue,void 0,void 0,void 0,void 0,void 0,void 0,ce),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let ce={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ce),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new ci(d.framebufferWidth,d.framebufferHeight,{format:Bi,type:ti,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),oe.setContext(s),oe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function I(B){for(let j=0;j<B.removed.length;j++){let ce=B.removed[j],ue=b.indexOf(ce);ue>=0&&(b[ue]=null,P[ue].disconnect(ce))}for(let j=0;j<B.added.length;j++){let ce=B.added[j],ue=b.indexOf(ce);if(ue===-1){for(let Le=0;Le<P.length;Le++)if(Le>=b.length){b.push(ce),ue=Le;break}else if(b[Le]===null){b[Le]=ce,ue=Le;break}if(ue===-1)break}let fe=P[ue];fe&&fe.connect(ce)}}function U(B,j){j===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(j.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(s===null)return;let j=B.near,ce=B.far;p.texture!==null&&(p.depthNear>0&&(j=p.depthNear),p.depthFar>0&&(ce=p.depthFar)),W.near=X.near=N.near=j,W.far=X.far=N.far=ce,(w!==W.near||C!==W.far)&&(s.updateRenderState({depthNear:W.near,depthFar:W.far}),w=W.near,C=W.far),W.layers.mask=B.layers.mask|6,N.layers.mask=W.layers.mask&-5,X.layers.mask=W.layers.mask&-3;let ue=B.parent,fe=W.cameras;U(W,ue);for(let Le=0;Le<fe.length;Le++)U(fe[Le],ue);W.projectionMatrix.copy(N.projectionMatrix),W.projectionMatrixInverse.copy(N.projectionMatrixInverse),G===null&&B.isPerspectiveCamera&&(G={camera:B,fov:B.fov,zoom:B.zoom}),F(B,W,ue)};function F(B,j,ce){ce===null?B.matrix.copy(j.matrixWorld):(B.matrix.copy(ce.matrixWorld),B.matrix.invert(),B.matrix.multiply(j.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(j.projectionMatrix),B.projectionMatrixInverse.copy(j.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=Dl*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return W},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(B){l=B,u!==null&&(u.fixedFoveation=B),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=B)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(W)},this.getCameraTexture=function(B){return g[B]};let V=null;function Q(B,j){if(h=j.getViewerPose(c||a),m=j,h!==null){let ce=h.views;d!==null&&(e.setRenderTargetFramebuffer(S,d.framebuffer),e.setRenderTarget(S));let ue=!1;ce.length!==W.cameras.length&&(W.cameras.length=0,ue=!0);for(let Ee=0;Ee<ce.length;Ee++){let Je=ce[Ee],qe=null;if(d!==null)qe=d.getViewport(Je);else{let Se=f.getViewSubImage(u,Je);qe=Se.viewport,Ee===0&&(e.setRenderTargetTextures(S,Se.colorTexture,Se.depthStencilTexture),e.setRenderTarget(S))}let se=Y[Ee];se===void 0&&(se=new Un,se.layers.enable(Ee),se.viewport=new en,Y[Ee]=se),se.matrix.fromArray(Je.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray(Je.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set(qe.x,qe.y,qe.width,qe.height),Ee===0&&(W.matrix.copy(se.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale)),ue===!0&&W.cameras.push(se)}let fe=s.enabledFeatures;if(fe&&fe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){f=i.getBinding();let Ee=f.getDepthInformation(ce[0]);Ee&&Ee.isValid&&Ee.texture&&p.init(Ee,s.renderState)}if(fe&&fe.includes("camera-access")&&y){e.state.unbindTexture(),f=i.getBinding();for(let Ee=0;Ee<ce.length;Ee++){let Je=ce[Ee].camera;if(Je){let qe=g[Je];qe||(qe=new Ja,g[Je]=qe);let se=f.getCameraImage(Je);qe.sourceTexture=se}}}}for(let ce=0;ce<P.length;ce++){let ue=b[ce],fe=P[ce];ue!==null&&fe!==void 0&&fe.update(ue,j,c||a)}V&&V(B,j),j.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:j}),m=null}let oe=new lp;oe.setAnimationLoop(Q),this.setAnimationLoop=function(B){V=B},this.dispose=function(){}}},Vv=new Gt,xp=new yt;xp.set(-1,0,0,0,1,0,0,0,1);function kv(n,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function i(p,g){g.color.getRGB(p.fogColor.value,bu(n)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,v,A,S){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),f(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),u(p,g),g.isMeshPhysicalMaterial&&d(p,g,S)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),y(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?l(p,g,v,A):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Fn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Fn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let v=e.get(g),A=v.envMap,S=v.envMapRotation;A&&(p.envMap.value=A,p.envMapRotation.value.setFromMatrix4(Vv.makeRotationFromEuler(S)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(xp),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,v,A){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*v,p.scale.value=A*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function f(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function u(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function d(p,g,v){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Fn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function y(p,g){let v=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Wv(n,e,t,i){let s={},r={};function a(v,A){let S=A.program;i.uniformBlockBinding(v,S,s[v.id])}function o(v,A){let S=s[v.id];S===void 0&&(m(v),S=l(v),s[v.id]=S,v.addEventListener("dispose",p));let P=A.program;i.updateUBOMapping(v,P);let b=e.render.frame;r[v.id]!==b&&(c(v),r[v.id]=b)}function l(v){let A=n.createBuffer(),S=v.__size,P=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,A),n.bufferData(n.UNIFORM_BUFFER,S,P),n.bindBuffer(n.UNIFORM_BUFFER,null),A}function c(v){let A=s[v.id],S=v.uniforms,P=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,A);for(let b=0,_=S.length;b<_;b++){let E=S[b];if(Array.isArray(E))for(let G=0,N=E.length;G<N;G++)h(E[G],b,G,P);else h(E,b,0,P)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(v,A,S,P){if(u(v,A,S,P)===!0){let b=v.__offset,_=v.value;if(Array.isArray(_)){let E=0;for(let G=0;G<_.length;G++){let N=_[G],X=y(N,!0);f(N,v.__data,E),E+=X.storage/Float32Array.BYTES_PER_ELEMENT}}else f(_,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,b,v.__data)}}function f(v,A,S){typeof v=="number"||typeof v=="boolean"?A[S]=v:v.isMatrix3?(A[S]=v.elements[0],A[S+1]=v.elements[1],A[S+2]=v.elements[2],A[S+3]=0,A[S+4]=v.elements[3],A[S+5]=v.elements[4],A[S+6]=v.elements[5],A[S+7]=0,A[S+8]=v.elements[6],A[S+9]=v.elements[7],A[S+10]=v.elements[8],A[S+11]=0):ArrayBuffer.isView(v)?A.set(v.subarray(0,A.length-S),S):v.toArray(A,S)}function u(v,A,S,P){let b=v.value,_=A+"_"+S;if(Array.isArray(b)){P[_]===void 0&&(P[_]=[]);let E=P[_],G=!1;for(let N=0;N<b.length;N++)d(b[N],E,N)===!0&&(G=!0);return G}return d(b,P,_)}function d(v,A,S){if(A[S]===void 0)return typeof v=="number"||typeof v=="boolean"?A[S]=v:ArrayBuffer.isView(v)?A[S]=v.slice():A[S]=v.clone(),!0;{let P=A[S];if(typeof v=="number"||typeof v=="boolean"){if(P!==v)return A[S]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(P.equals(v)===!1)return P.copy(v),!0}}return!1}function m(v){let A=v.uniforms,S=0,P=16;for(let _=0,E=A.length;_<E;_++){let G=Array.isArray(A[_])?A[_]:[A[_]];for(let N=0,X=G.length;N<X;N++){let Y=G[N],W=Array.isArray(Y.value)?Y.value:[Y.value],w=Array.isArray(A[_])||Array.isArray(Y.value),C=S;for(let T=0,I=W.length;T<I;T++){let U=W[T],F=y(U,w),V=S%P,Q=V%F.boundary,oe=V+Q;S+=Q,oe!==0&&P-oe<F.storage&&(S+=P-oe),T===0&&(C=S),S+=F.storage}let L=Y.type==="int"?Int32Array:Y.type==="uint"?Uint32Array:Float32Array;Y.__data=new L((S-C)/Float32Array.BYTES_PER_ELEMENT),Y.__offset=C}}let b=S%P;return b>0&&(S+=P-b),v.__size=S,v.__cache={},this}function y(v,A){let S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=16,S.storage=48):v.isMatrix4?(S.boundary=16,S.storage=64):v.isTexture?gt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(S.boundary=16,S.storage=v.byteLength):gt("WebGLRenderer: Unsupported uniform value type.",v),A===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function p(v){let A=v.target;A.removeEventListener("dispose",p),n.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function g(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:g}}var Xv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),is=null;function qv(){return is===null&&(is=new Wa(Xv,16,16,qs,Oi),is.name="DFG_LUT",is.minFilter=Yn,is.magFilter=Yn,is.wrapS=qi,is.wrapT=qi,is.generateMipmaps=!1,is.needsUpdate=!0),is}var Jc=class{constructor(e={}){let{canvas:t=Td(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=ti}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;let y=d,p=new Set([fc,uc,hc]),g=new Set([ti,Fi,oa,mr,oc,lc]),v=new Uint32Array(4),A=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},P=null,b=null,_=[],E=[],G=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ts,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,X=!1,Y=null,W=null,w=null,C=null;this._outputColorSpace=Nn;let L=0,T=0,I=null,U=-1,F=null,V=new en,Q=new en,oe=null,B=new vt(0),j=0,ce=t.width,ue=t.height,fe=1,Le=null,Ve=null,Ee=new en(0,0,ce,ue),Je=new en(0,0,ce,ue),qe=!1,se=new Us,Se=new Bl,pe=!1,He=!1,we=new Gt,xt=new z,Qe=new en,Lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Bt=!1;function Ht(){return I===null?fe:1}let k=i;function un(M,H){return t.getContext(M,H)}let Dt,Jt,Re,Qt,rt,lt,R,x,J,ge,he,Ae,Ce,re,le,Te,Ye,O,ae,_e,be,De,Ue;try{let M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Et,!1),t.addEventListener("webglcontextrestored",je,!1),t.addEventListener("webglcontextcreationerror",Fe,!1),k===null){let H="webgl2";if(k=un(H,M),k===null)throw un(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ut()}catch(M){throw t.removeEventListener("webglcontextlost",Et,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",Fe,!1),dt("WebGLRenderer: "+M.message),M}function ut(){Dt=new ix(k),Dt.init(),be=new zv(k,Dt),Jt=new q_(k,Dt,e,be),Re=new Ov(k,Dt),Jt.reversedDepthBuffer&&u&&Re.buffers.depth.setReversed(!0),W=k.createFramebuffer(),w=k.createFramebuffer(),C=k.createFramebuffer(),Qt=new ax(k),rt=new bv,lt=new Bv(k,Dt,Re,rt,Jt,be,Qt),R=new nx(N),x=new r0(k),De=new W_(k,x),J=new sx(k,x,Qt,De),ge=new lx(k,J,x,De,Qt),O=new ox(k,Jt,lt),le=new Y_(rt),he=new Sv(N,R,Dt,Jt,De,le),Ae=new kv(N,rt),Ce=new wv,re=new Pv(Dt),Ye=new k_(N,R,Re,ge,m,l),Te=new Fv(N,ge,Jt),Ue=new Wv(k,Qt,Jt,Re),ae=new X_(k,Dt,Qt),_e=new rx(k,Dt,Qt),Qt.programs=he.programs,N.capabilities=Jt,N.extensions=Dt,N.properties=rt,N.renderLists=Ce,N.shadowMap=Te,N.state=Re,N.info=Qt}y!==ti&&(G=new hx(y,t.width,t.height,o,s,r));let xe=new Vu(N,k);this.xr=xe,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let M=Dt.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=Dt.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return fe},this.setPixelRatio=function(M){M===void 0||M===fe||(fe=M,this.setSize(ce,ue,!1))},this.getSize=function(M){return M.set(ce,ue)},this.setSize=function(M,H,ne=!0){if(xe.isPresenting){gt("WebGLRenderer: Can't change size while VR device is presenting.");return}ce=M,ue=H,t.width=Math.floor(M*fe),t.height=Math.floor(H*fe),ne===!0&&(t.style.width=M+"px",t.style.height=H+"px"),G!==null&&G.setSize(t.width,t.height),this.setViewport(0,0,M,H)},this.getDrawingBufferSize=function(M){return M.set(ce*fe,ue*fe).floor()},this.setDrawingBufferSize=function(M,H,ne){ce=M,ue=H,fe=ne,t.width=Math.floor(M*ne),t.height=Math.floor(H*ne),G!==null&&G.setSize(t.width,t.height),this.setViewport(0,0,M,H)},this.setEffects=function(M){if(y===ti){dt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let H=0;H<M.length;H++)if(M[H].isOutputPass===!0){gt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}G.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(V)},this.getViewport=function(M){return M.copy(Ee)},this.setViewport=function(M,H,ne,$){M.isVector4?Ee.set(M.x,M.y,M.z,M.w):Ee.set(M,H,ne,$),Re.viewport(V.copy(Ee).multiplyScalar(Ht()).round())},this.getScissor=function(M){return M.copy(Je)},this.setScissor=function(M,H,ne,$){M.isVector4?Je.set(M.x,M.y,M.z,M.w):Je.set(M,H,ne,$),Re.scissor(Q.copy(Je).multiplyScalar(Ht()).round())},this.getScissorTest=function(){return qe},this.setScissorTest=function(M){Re.setScissorTest(qe=M)},this.setOpaqueSort=function(M){Le=M},this.setTransparentSort=function(M){Ve=M},this.getClearColor=function(M){return M.copy(Ye.getClearColor())},this.setClearColor=function(){Ye.setClearColor(...arguments)},this.getClearAlpha=function(){return Ye.getClearAlpha()},this.setClearAlpha=function(){Ye.setClearAlpha(...arguments)},this.clear=function(M=!0,H=!0,ne=!0){let $=0;if(M){let K=!1;if(I!==null){let Ie=I.texture.format;K=p.has(Ie)}if(K){let Ie=I.texture.type,Ze=g.has(Ie),Pe=Ye.getClearColor(),Oe=Ye.getClearAlpha(),et=Pe.r,pt=Pe.g,Ft=Pe.b;Ze?(v[0]=et,v[1]=pt,v[2]=Ft,v[3]=Oe,k.clearBufferuiv(k.COLOR,0,v)):(A[0]=et,A[1]=pt,A[2]=Ft,A[3]=Oe,k.clearBufferiv(k.COLOR,0,A))}else $|=k.COLOR_BUFFER_BIT}H&&($|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ne&&($|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&k.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),Y=M},this.dispose=function(){t.removeEventListener("webglcontextlost",Et,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",Fe,!1),G!==null&&G.dispose(),Ye.dispose(),Ce.dispose(),re.dispose(),lt.dispose(),rt.dispose(),R.dispose(),ge.dispose(),J.dispose(),De.dispose(),Ue.dispose(),he.dispose(),xe.dispose(),xe.removeEventListener("sessionstart",Ks),xe.removeEventListener("sessionend",zi),kn.stop()};function Et(M){M.preventDefault(),Fa("WebGLRenderer: Context Lost."),X=!0}function je(){Fa("WebGLRenderer: Context Restored."),X=!1;let M=Qt.autoReset,H=Te.enabled,ne=Te.autoUpdate,$=Te.needsUpdate,K=Te.type;ut(),Qt.autoReset=M,Te.enabled=H,Te.autoUpdate=ne,Te.needsUpdate=$,Te.type=K}function Fe(M){dt("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function wt(M){let H=M.target;H.removeEventListener("dispose",wt),fn(H)}function fn(M){si(M),rt.remove(M)}function si(M){let H=rt.get(M).programs;H!==void 0&&(H.forEach(function(ne){he.releaseProgram(ne)}),(M.isShaderMaterial||M.isNodeMaterial)&&he.releaseShaderCache(M))}this.renderBufferDirect=function(M,H,ne,$,K,Ie){H===null&&(H=Lt);let Ze=K.isMesh&&K.matrixWorld.determinantAffine()<0,Pe=Mr(M,H,ne,$,K);Re.setMaterial($,Ze);let Oe=ne.index,et=1;if($.wireframe===!0){if(Oe=J.getWireframeAttribute(ne),Oe===void 0)return;et=2}let pt=ne.drawRange,Ft=ne.attributes.position,Ke=pt.start*et,It=(pt.start+pt.count)*et;Ie!==null&&(Ke=Math.max(Ke,Ie.start*et),It=Math.min(It,(Ie.start+Ie.count)*et)),Oe!==null?(Ke=Math.max(Ke,0),It=Math.min(It,Oe.count)):Ft!=null&&(Ke=Math.max(Ke,0),It=Math.min(It,Ft.count));let qt=It-Ke;if(qt<0||qt===1/0)return;De.setup(K,$,Pe,ne,Oe);let _t,Tt=ae;if(Oe!==null&&(_t=x.get(Oe),Tt=_e,Tt.setIndex(_t)),K.isMesh)$.wireframe===!0?(Re.setLineWidth($.wireframeLinewidth*Ht()),Tt.setMode(k.LINES)):Tt.setMode(k.TRIANGLES);else if(K.isLine){let $t=$.linewidth;$t===void 0&&($t=1),Re.setLineWidth($t*Ht()),K.isLineSegments?Tt.setMode(k.LINES):K.isLineLoop?Tt.setMode(k.LINE_LOOP):Tt.setMode(k.LINE_STRIP)}else K.isPoints?Tt.setMode(k.POINTS):K.isSprite&&Tt.setMode(k.TRIANGLES);if(K.isBatchedMesh)if(Dt.get("WEBGL_multi_draw"))Tt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let $t=K._multiDrawStarts,ke=K._multiDrawCounts,_n=K._multiDrawCount,Mt=Oe?x.get(Oe).bytesPerElement:1,Wn=rt.get($).currentProgram.getUniforms();for(let dn=0;dn<_n;dn++)Wn.setValue(k,"_gl_DrawID",dn),Tt.render($t[dn]/Mt,ke[dn])}else if(K.isInstancedMesh)Tt.renderInstances(Ke,qt,K.count);else if(ne.isInstancedBufferGeometry){let $t=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,ke=Math.min(ne.instanceCount,$t);Tt.renderInstances(Ke,qt,ke)}else Tt.render(Ke,qt)};function ma(M,H,ne,$){Y!==null&&M.isNodeMaterial&&Y.setObject($,M),pe===!0&&le.setState(M,ne,!1),M.transparent===!0&&M.side===bn&&M.forceSinglePass===!1?(M.side=Fn,M.needsUpdate=!0,js(M,H,$),M.side=ks,M.needsUpdate=!0,js(M,H,$),M.side=bn):js(M,H,$)}this.compile=function(M,H,ne=null){ne===null&&(ne=M),Y!==null&&Y.renderStart(M,H,ne),b=re.get(ne),b.init(H),E.push(b),ne.traverseVisible(function(K){K.isLight&&K.layers.test(H.layers)&&(b.pushLight(K),K.castShadow&&b.pushShadow(K))}),M!==ne&&M.traverseVisible(function(K){K.isLight&&K.layers.test(H.layers)&&(b.pushLight(K),K.castShadow&&b.pushShadow(K))}),b.setupLights(),Y!==null&&Y.updateLights(b.state.lightsArray),He=this.localClippingEnabled,pe=le.init(this.clippingPlanes,He),pe===!0&&le.setGlobalState(this.clippingPlanes,H),Y!==null&&Te.render(b.state.shadowsArray,ne,H);let $=new Set;return M.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let Ie=K.material;if(Ie)if(Array.isArray(Ie))for(let Ze=0;Ze<Ie.length;Ze++){let Pe=Ie[Ze];ma(Pe,ne,H,K),$.add(Pe)}else ma(Ie,ne,H,K),$.add(Ie)}),b=E.pop(),Y!==null&&Y.renderEnd(),$},this.compileAsync=function(M,H,ne=null){let $=this.compile(M,H,ne);return new Promise(K=>{function Ie(){if($.forEach(function(Ze){let Oe=rt.get(Ze).currentProgram;(Oe===void 0||Oe.isReady())&&$.delete(Ze)}),$.size===0){K(M);return}setTimeout(Ie,10)}Dt.get("KHR_parallel_shader_compile")!==null?Ie():setTimeout(Ie,10)})};let Js=null;function $s(M){Js&&Js(M)}function Ks(){kn.stop()}function zi(){kn.start()}let kn=new lp;kn.setAnimationLoop($s),typeof self<"u"&&kn.setContext(self),this.setAnimationLoop=function(M){Js=M,xe.setAnimationLoop(M),M===null?kn.stop():kn.start()},xe.addEventListener("sessionstart",Ks),xe.addEventListener("sessionend",zi),this.render=function(M,H){if(H!==void 0&&H.isCamera!==!0){dt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(X===!0)return;Y!==null&&Y.renderStart(M,H);let ne=xe.enabled===!0&&xe.isPresenting===!0,$=G!==null&&(I===null||ne)&&G.begin(N,I);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),xe.enabled===!0&&xe.isPresenting===!0&&(G===null||G.isCompositing()===!1)&&(xe.cameraAutoUpdate===!0&&xe.updateCamera(H),H=xe.getCamera()),M.isScene===!0&&M.onBeforeRender(N,M,H,I),b=re.get(M,E.length),b.init(H),b.state.textureUnits=lt.getTextureUnits(),E.push(b),we.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?Se.setFromArrayCamera(H):se.setFromProjectionMatrix(we,_i,H.reversedDepth),He=this.localClippingEnabled,pe=le.init(this.clippingPlanes,He),P=Ce.get(M,_.length),P.init(),_.push(P),this.info.render.frame++,xe.enabled===!0&&xe.isPresenting===!0){let Ze=N.xr.getDepthSensingMesh();Ze!==null&&ga(Ze,H,-1/0,N.sortObjects)}ga(M,H,0,N.sortObjects),P.finish(),Y!==null&&Y.updateLights(b.state.lightsArray),N.sortObjects===!0&&P.sort(Le,Ve),Bt=xe.enabled===!1||xe.isPresenting===!1||xe.hasDepthSensing()===!1,Bt&&Ye.addToRenderList(P,M),this.info.autoReset===!0&&this.info.reset(),pe===!0&&le.beginShadows();let K=b.state.shadowsArray;if(Te.render(K,M,H),pe===!0&&le.endShadows(),($&&G.hasRenderPass())===!1){let Ze=P.opaque,Pe=P.transmissive;if(b.setupLights(),H.isArrayCamera){let Oe=H.cameras;if(Pe.length>0)for(let et=0,pt=Oe.length;et<pt;et++){let Ft=Oe[et];Co(Ze,Pe,M,Ft)}Bt&&Ye.render(M);for(let et=0,pt=Oe.length;et<pt;et++){let Ft=Oe[et];_a(P,M,Ft,Ft.viewport)}}else Pe.length>0&&Co(Ze,Pe,M,H),Bt&&Ye.render(M),_a(P,M,H)}I!==null&&T===0&&(lt.updateMultisampleRenderTarget(I),lt.updateRenderTargetMipmap(I)),$&&G.end(N),M.isScene===!0&&M.onAfterRender(N,M,H),De.resetDefaultState(),U=-1,F=null,E.pop(),E.length>0?(b=E[E.length-1],lt.setTextureUnits(b.state.textureUnits),pe===!0&&le.setGlobalState(N.clippingPlanes,b.state.camera)):b=null,_.pop(),_.length>0?P=_[_.length-1]:P=null,Y!==null&&Y.renderEnd()};function ga(M,H,ne,$){if(M.visible===!1)return;if(M.layers.test(H.layers)){if(M.isGroup)ne=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(H);else if(M.isLight)b.pushLight(M),M.castShadow&&b.pushShadow(M);else if(M.isSprite){let Ze=H.isArrayCamera?Se:se;if(!M.frustumCulled||M.intersectsFrustum(Ze)){$&&Qe.setFromMatrixPosition(M.matrixWorld).applyMatrix4(we);let Pe=ge.update(M),Oe=M.material;Oe.visible&&P.push(M,Pe,Oe,ne,Qe.z,null,H)}}else if(M.isMesh||M.isLine||M.isPoints){let Ze=H.isArrayCamera?Se:se;if(!M.frustumCulled||M.intersectsFrustum(Ze)){let Pe=ge.update(M),Oe=M.material;if($&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Qe.copy(M.boundingSphere.center)):(Pe.boundingSphere===null&&Pe.computeBoundingSphere(),Qe.copy(Pe.boundingSphere.center)),Qe.applyMatrix4(M.matrixWorld).applyMatrix4(we)),Array.isArray(Oe)){let et=Pe.groups;for(let pt=0,Ft=et.length;pt<Ft;pt++){let Ke=et[pt],It=Oe[Ke.materialIndex];It&&It.visible&&P.push(M,Pe,It,ne,Qe.z,Ke,H)}}else Oe.visible&&P.push(M,Pe,Oe,ne,Qe.z,null,H)}}}let Ie=M.children;for(let Ze=0,Pe=Ie.length;Ze<Pe;Ze++)ga(Ie[Ze],H,ne,$)}function _a(M,H,ne,$){let{opaque:K,transmissive:Ie,transparent:Ze}=M;b.setupLightsView(ne),pe===!0&&le.setGlobalState(N.clippingPlanes,ne),$&&Re.viewport(V.copy($)),K.length>0&&yr(K,H,ne),Ie.length>0&&yr(Ie,H,ne),Ze.length>0&&yr(Ze,H,ne),Re.buffers.depth.setTest(!0),Re.buffers.depth.setMask(!0),Re.buffers.color.setMask(!0),Re.setPolygonOffset(!1)}function Co(M,H,ne,$){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[$.id]===void 0){let Ke=Dt.has("EXT_color_buffer_half_float")||Dt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[$.id]=new ci(1,1,{generateMipmaps:!0,type:Ke?Oi:ti,minFilter:pr,samples:Math.max(4,Jt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:zt.workingColorSpace})}let Ie=b.state.transmissionRenderTarget[$.id],Ze=$.viewport||V;Ie.setSize(Ze.z*N.transmissionResolutionScale,Ze.w*N.transmissionResolutionScale);let Pe=N.getRenderTarget(),Oe=N.getActiveCubeFace(),et=N.getActiveMipmapLevel();N.setRenderTarget(Ie),N.getClearColor(B),j=N.getClearAlpha(),j<1&&N.setClearColor(16777215,.5),N.clear(),Bt&&Ye.render(ne);let pt=N.toneMapping;N.toneMapping=ts;let Ft=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),b.setupLightsView($),pe===!0&&le.setGlobalState(N.clippingPlanes,$),yr(M,ne,$),lt.updateMultisampleRenderTarget(Ie),lt.updateRenderTargetMipmap(Ie),Dt.has("WEBGL_multisampled_render_to_texture")===!1){let Ke=!1;for(let It=0,qt=H.length;It<qt;It++){let _t=H[It],{object:Tt,geometry:$t,material:ke,group:_n}=_t;if(ke.side===bn&&Tt.layers.test($.layers)){let Mt=ke.side;ke.side=Fn,ke.needsUpdate=!0,Es(Tt,ne,$,$t,ke,_n),ke.side=Mt,ke.needsUpdate=!0,Ke=!0}}Ke===!0&&(lt.updateMultisampleRenderTarget(Ie),lt.updateRenderTargetMipmap(Ie))}N.setRenderTarget(Pe,Oe,et),N.setClearColor(B,j),Ft!==void 0&&($.viewport=Ft),N.toneMapping=pt}function yr(M,H,ne){let $=H.isScene===!0?H.overrideMaterial:null;for(let K=0,Ie=M.length;K<Ie;K++){let Ze=M[K],{object:Pe,geometry:Oe,group:et}=Ze,pt=Ze.material;pt.allowOverride===!0&&$!==null&&(pt=$),Pe.layers.test(ne.layers)&&Es(Pe,H,ne,Oe,pt,et)}}function Es(M,H,ne,$,K,Ie){Y!==null&&K.isNodeMaterial&&Y.setObject(M,K),M.onBeforeRender(N,H,ne,$,K,Ie),M.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),K.onBeforeRender(N,H,ne,$,M,Ie),K.transparent===!0&&K.side===bn&&K.forceSinglePass===!1?(K.side=Fn,K.needsUpdate=!0,N.renderBufferDirect(ne,H,$,K,M,Ie),K.side=ks,K.needsUpdate=!0,N.renderBufferDirect(ne,H,$,K,M,Ie),K.side=bn):N.renderBufferDirect(ne,H,$,K,M,Ie),M.onAfterRender(N,H,ne,$,K,Ie)}function Gi(M){let H=0;for(let ne of M)ne.texture!==null&&H++;return H}function js(M,H,ne){H.isScene!==!0&&(H=Lt);let $=rt.get(M),K=b.state.lights,Ie=b.state.shadowsArray,Ze=K.state.version,Pe=he.getParameters(M,K.state,Ie,H,ne,b.state.lightProbeGridArray),Oe=he.getProgramCacheKey(Pe),et=$.programs;$.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?H.environment:null,$.fog=H.fog;let pt=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;$.envMap=R.get(M.envMap||$.environment,pt),$.envMapRotation=$.environment!==null&&M.envMap===null?H.environmentRotation:M.envMapRotation,et===void 0&&(M.addEventListener("dispose",wt),et=new Map,$.programs=et,$.programVariants=new Map);let Ft=et.get(Oe);if(Ft!==void 0){if($.currentProgram===Ft&&$.lightsStateVersion===Ze)return yn(M,Pe),Ft}else Pe.uniforms=he.getUniforms(M),Y!==null&&M.isNodeMaterial&&Y.build(M,ne,Pe),M.onBeforeCompile(Pe,N),Ft=he.acquireProgram(Pe,Oe),et.set(Oe,Ft),$.uniforms=Pe.uniforms;let Ke=$.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Ke.clippingPlanes=le.uniform),yn(M,Pe),$.needsLights=ws(M),$.lightsStateVersion=Ze,$.needsLights&&(Ke.ambientLightColor.value=K.state.ambient,Ke.sunLights.value=K.state.sun,Ke.sunLightShadows.value=K.state.sunShadow,Ke.directionalLights.value=K.state.directional,Ke.directionalLightShadows.value=K.state.directionalShadow,Ke.spotLights.value=K.state.spot,Ke.spotLightShadows.value=K.state.spotShadow,Ke.rectAreaLights.value=K.state.rectArea,Ke.ltc_1.value=K.state.rectAreaLTC1,Ke.ltc_2.value=K.state.rectAreaLTC2,Ke.pointLights.value=K.state.point,Ke.pointLightShadows.value=K.state.pointShadow,Ke.hemisphereLights.value=K.state.hemi,Ke.sunShadowMatrix.value=K.state.sunShadowMatrix,Ke.sunShadowCascade.value=K.state.sunShadowCascade,Ke.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Ke.spotLightMatrix.value=K.state.spotLightMatrix,Ke.spotLightMap.value=K.state.spotLightMap,Ke.pointShadowMatrix.value=K.state.pointShadowMatrix),$.numLightProbeGrids=Gi(b.state.lightProbeGridArray),$.currentProgram=Ft,$.uniformsList=null,Ft}function rs(M,H,ne,$,K){let Ie=rt.get(M),Ze=Ie.currentProgram.id+","+$+","+K,Pe=Ie.programVariants.get(Ze);return Pe===void 0?(Pe=js(M,H,ne),Ie.programVariants.set(Ze,Pe)):(Ie.currentProgram=Pe,Ie.uniformsList=null,Ie.outputColorSpace=$,Ie.toneMapping=K),Pe}function Io(M){if(M.uniformsList===null){let H=M.currentProgram.getUniforms();M.uniformsList=la.seqWithValue(H.seq,M.uniforms)}return M.uniformsList}function yn(M,H){let ne=rt.get(M);ne.outputColorSpace=H.outputColorSpace,ne.batching=H.batching,ne.batchingColor=H.batchingColor,ne.instancing=H.instancing,ne.instancingColor=H.instancingColor,ne.instancingMorph=H.instancingMorph,ne.skinning=H.skinning,ne.morphTargets=H.morphTargets,ne.morphNormals=H.morphNormals,ne.morphColors=H.morphColors,ne.morphTargetsCount=H.morphTargetsCount,ne.numClippingPlanes=H.numClippingPlanes,ne.numIntersection=H.numClipIntersection,ne.vertexAlphas=H.vertexAlphas,ne.vertexTangents=H.vertexTangents,ne.toneMapping=H.toneMapping}function Mr(M,H,ne,$,K){H.isScene!==!0&&(H=Lt),lt.resetTextureUnits();let Ie=H.fog,Ze=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?H.environment:null,Pe=I===null?N.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:zt.workingColorSpace,Oe=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,et=R.get($.envMap||Ze,Oe),pt=$.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,Ft=!!ne.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ke=!!ne.morphAttributes.position,It=!!ne.morphAttributes.normal,qt=!!ne.morphAttributes.color,_t=ts;$.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(_t=N.toneMapping);let Tt=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,$t=Tt!==void 0?Tt.length:0,ke=rt.get($),_n=b.state.lights;if(pe===!0&&(He===!0||M!==F)){let Yt=M===F&&$.id===U;le.setState($,M,Yt)}let Mt=!1,Wn=!1;$.version===ke.__version?ke.needsLights&&ke.lightsStateVersion!==_n.state.version||K.isBatchedMesh&&ke.batching===!1||!K.isBatchedMesh&&ke.batching===!0||K.isBatchedMesh&&ke.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&ke.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&ke.instancing===!1||!K.isInstancedMesh&&ke.instancing===!0||K.isSkinnedMesh&&ke.skinning===!1||!K.isSkinnedMesh&&ke.skinning===!0||K.isInstancedMesh&&ke.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&ke.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&ke.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&ke.instancingMorph===!1&&K.morphTexture!==null||ke.envMap!==et||$.fog===!0&&ke.fog!==Ie||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==le.numPlanes||ke.numIntersection!==le.numIntersection)||ke.vertexAlphas!==pt||ke.vertexTangents!==Ft||ke.morphTargets!==Ke||ke.morphNormals!==It||ke.morphColors!==qt||ke.morphTargetsCount!==$t||ke.numLightProbeGrids!==Gi(b.state.lightProbeGridArray)?Mt=!0:(ke.outputColorSpace!==Pe||ke.toneMapping!==_t)&&(Wn=!0):(Mt=!0,ke.__version=$.version);let dn=ke.currentProgram;(Mt===!0||Wn===!0)&&(dn=Wn===!0?rs($,H,K,Pe,_t):js($,H,K),Y&&$.isNodeMaterial&&Y.onUpdateProgram($,dn,ke));let Kn=!1,Ai=!1,Hi=!1,At=dn.getUniforms(),rn=ke.uniforms;if(Re.useProgram(dn.program)&&(Kn=!0,Ai=!0,Hi=!0),$.id!==U&&(U=$.id,Ai=!0),Kn||F!==M){Re.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),At.setValue(k,"projectionMatrix",M.projectionMatrix),At.setValue(k,"viewMatrix",M.matrixWorldInverse);let vn=At.map.cameraPosition;vn!==void 0&&vn.setValue(k,xt.setFromMatrixPosition(M.matrixWorld)),Jt.logarithmicDepthBuffer&&At.setValue(k,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&At.setValue(k,"isOrthographic",M.isOrthographicCamera===!0),F!==M&&(F=M,Ai=!0,Hi=!0)}if(ke.needsLights&&(_n.state.sunShadowMap.length>0&&At.setValue(k,"sunShadowMap",_n.state.sunShadowMap,lt),_n.state.directionalShadowMap.length>0&&At.setValue(k,"directionalShadowMap",_n.state.directionalShadowMap,lt),_n.state.spotShadowMap.length>0&&At.setValue(k,"spotShadowMap",_n.state.spotShadowMap,lt),_n.state.pointShadowMap.length>0&&At.setValue(k,"pointShadowMap",_n.state.pointShadowMap,lt)),K.isSkinnedMesh){At.setOptional(k,K,"bindMatrix"),At.setOptional(k,K,"bindMatrixInverse");let Yt=K.skeleton;Yt&&(Yt.boneTexture===null&&Yt.computeBoneTexture(),At.setValue(k,"boneTexture",Yt.boneTexture,lt))}K.isBatchedMesh&&(At.setOptional(k,K,"batchingTexture"),At.setValue(k,"batchingTexture",K._matricesTexture,lt),At.setOptional(k,K,"batchingIdTexture"),At.setValue(k,"batchingIdTexture",K._indirectTexture,lt),At.setOptional(k,K,"batchingColorTexture"),K._colorsTexture!==null&&At.setValue(k,"batchingColorTexture",K._colorsTexture,lt));let xn=ne.morphAttributes;if((xn.position!==void 0||xn.normal!==void 0||xn.color!==void 0)&&O.update(K,ne,dn),(Ai||ke.receiveShadow!==K.receiveShadow)&&(ke.receiveShadow=K.receiveShadow,At.setValue(k,"receiveShadow",K.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&H.environment!==null&&(rn.envMapIntensity.value=H.environmentIntensity),rn.dfgLUT!==void 0&&(rn.dfgLUT.value=qv()),Ai){if(At.setValue(k,"toneMappingExposure",N.toneMappingExposure),ke.needsLights&&Sr(rn,Hi),Ie&&$.fog===!0&&Ae.refreshFogUniforms(rn,Ie),Ae.refreshMaterialUniforms(rn,$,fe,ue,b.state.transmissionRenderTarget[M.id]),ke.needsLights&&ke.numLightProbeGrids>0){let Yt=S,vn=0;for(let Xn of b.state.lightProbeGridArray)Xn.texture!==null&&(Yt.textures[vn]=Xn.texture,Yt.min[vn]=Xn.boundingBox.min,Yt.max[vn]=Xn.boundingBox.max,Yt.resolution[vn]=Xn.resolution,Yt.intensity[vn]=Xn.intensity,vn++);for(let Xn in Yt)Yt[Xn].length=vn;rn.probesSH.value=Yt.textures,rn.probesMin.value=Yt.min,rn.probesMax.value=Yt.max,rn.probesResolution.value=Yt.resolution,rn.probesIntensity.value=Yt.intensity}la.upload(k,Io(ke),rn,lt)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(la.upload(k,Io(ke),rn,lt),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&At.setValue(k,"center",K.center),At.setValue(k,"modelViewMatrix",K.modelViewMatrix),At.setValue(k,"normalMatrix",K.normalMatrix),At.setValue(k,"modelMatrix",K.matrixWorld),$.uniformsGroups!==void 0){let Yt=$.uniformsGroups;for(let vn=0,Xn=Yt.length;vn<Xn;vn++){let Ts=Yt[vn];Ue.update(Ts,dn),Ue.bind(Ts,dn)}}return dn}function Sr(M,H){M.ambientLightColor.needsUpdate=H,M.sunLights.needsUpdate=H,M.sunLightShadows.needsUpdate=H,M.directionalLights.needsUpdate=H,M.directionalLightShadows.needsUpdate=H,M.pointLights.needsUpdate=H,M.pointLightShadows.needsUpdate=H,M.spotLights.needsUpdate=H,M.spotLightShadows.needsUpdate=H,M.rectAreaLights.needsUpdate=H,M.hemisphereLights.needsUpdate=H}function ws(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(M,H,ne){let $=rt.get(M);$.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),rt.get(M.texture).__webglTexture=H,rt.get(M.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:ne,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,H){let ne=rt.get(M);ne.__webglFramebuffer=H,ne.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(M,H=0,ne=0){I=M,L=H,T=ne;let $=null,K=!1,Ie=!1;if(M){let Pe=rt.get(M);if(Pe.__useDefaultFramebuffer!==void 0){Re.bindFramebuffer(k.FRAMEBUFFER,Pe.__webglFramebuffer),V.copy(M.viewport),Q.copy(M.scissor),oe=M.scissorTest,Re.viewport(V),Re.scissor(Q),Re.setScissorTest(oe),U=-1;return}else if(Pe.__webglFramebuffer===void 0)lt.setupRenderTarget(M);else if(Pe.__hasExternalTextures)lt.rebindTextures(M,rt.get(M.texture).__webglTexture,rt.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let pt=M.depthTexture;if(Pe.__boundDepthTexture!==pt){if(pt!==null&&rt.has(pt)&&(M.width!==pt.image.width||M.height!==pt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");lt.setupDepthRenderbuffer(M)}}let Oe=M.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(Ie=!0);let et=rt.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(et[H])?$=et[H][ne]:$=et[H],K=!0):M.samples>0&&lt.useMultisampledRTT(M)===!1?$=rt.get(M).__webglMultisampledFramebuffer:Array.isArray(et)?$=et[ne]:$=et,V.copy(M.viewport),Q.copy(M.scissor),oe=M.scissorTest}else V.copy(Ee).multiplyScalar(fe).round(),Q.copy(Je).multiplyScalar(fe).round(),oe=qe;if(ne!==0&&($=W),Re.bindFramebuffer(k.FRAMEBUFFER,$)&&Re.drawBuffers(M,$),Re.viewport(V),Re.scissor(Q),Re.setScissorTest(oe),K){let Pe=rt.get(M.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+H,Pe.__webglTexture,ne)}else if(Ie){let Pe=H;for(let Oe=0;Oe<M.textures.length;Oe++){let et=rt.get(M.textures[Oe]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Oe,et.__webglTexture,ne,Pe)}}else if(M!==null&&ne!==0){let Pe=rt.get(M.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Pe.__webglTexture,ne)}U=-1};function xa(M){let H=rt.get(M);return(H.__readFormat!==M.format||H.__readType!==M.type)&&(H.__readFormat=M.format,H.__readType=M.type,H.__formatReadable=Jt.textureFormatReadable(M.format),H.__typeReadable=Jt.textureTypeReadable(M.type)),H}this.readRenderTargetPixels=function(M,H,ne,$,K,Ie,Ze,Pe=0){if(!(M&&M.isWebGLRenderTarget)){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=rt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ze!==void 0&&(Oe=Oe[Ze]),Array.isArray(Oe)&&(Oe=Oe[0]),Oe){let et=Re.getBoundFramebuffer(k.READ_FRAMEBUFFER);Re.bindFramebuffer(k.READ_FRAMEBUFFER,Oe);try{let pt=M.textures[Pe],Ft=pt.format,Ke=pt.type;M.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Pe);let It=xa(pt);if(It.__formatReadable===!1){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(It.__typeReadable===!1){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=M.width-$&&ne>=0&&ne<=M.height-K&&k.readPixels(H,ne,$,K,be.convert(Ft),be.convert(Ke),Ie)}finally{Re.bindFramebuffer(k.READ_FRAMEBUFFER,et)}}},this.readRenderTargetPixelsAsync=async function(M,H,ne,$,K,Ie,Ze,Pe=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=rt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ze!==void 0&&(Oe=Oe[Ze]),Array.isArray(Oe)&&(Oe=Oe[0]),Oe)if(H>=0&&H<=M.width-$&&ne>=0&&ne<=M.height-K){let et=Re.getBoundFramebuffer(k.READ_FRAMEBUFFER);Re.bindFramebuffer(k.READ_FRAMEBUFFER,Oe);let pt=M.textures[Pe],Ft=pt.format,Ke=pt.type;M.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Pe);let It=xa(pt);if(It.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(It.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let qt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,qt),k.bufferData(k.PIXEL_PACK_BUFFER,Ie.byteLength,k.STREAM_READ),k.readPixels(H,ne,$,K,be.convert(Ft),be.convert(Ke),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),Re.bindFramebuffer(k.READ_FRAMEBUFFER,et);let _t=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Rd(k,_t,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,qt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Ie),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(qt),k.deleteSync(_t),Ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,H=null,ne=0){let $=Math.pow(2,-ne),K=Math.floor(M.image.width*$),Ie=Math.floor(M.image.height*$),Ze=H!==null?H.x:0,Pe=H!==null?H.y:0;lt.setTexture2D(M,0),Re.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,ne,0,0,Ze,Pe,K,Ie),Re.unbindTexture()},this.copyTextureToTexture=function(M,H,ne=null,$=null,K=0,Ie=0){let Ze,Pe,Oe,et,pt,Ft,Ke,It,qt,_t=M.isCompressedTexture?M.mipmaps[Ie]:M.image;if(ne!==null)Ze=ne.max.x-ne.min.x,Pe=ne.max.y-ne.min.y,Oe=ne.isBox3?ne.max.z-ne.min.z:1,et=ne.min.x,pt=ne.min.y,Ft=ne.isBox3?ne.min.z:0;else{let At=Math.pow(2,-K);Ze=Math.floor(M.width*At),Pe=Math.floor(M.height*At),M.isDataArrayTexture?Oe=_t.depth:M.isData3DTexture?Oe=Math.floor(_t.depth*At):Oe=1,et=0,pt=0,Ft=0}$!==null?(Ke=$.x,It=$.y,qt=$.z):(Ke=0,It=0,qt=0);let Tt=be.convert(H.format),$t=be.convert(H.type),ke;H.isData3DTexture?(lt.setTexture3D(H,0),ke=k.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(lt.setTexture2DArray(H,0),ke=k.TEXTURE_2D_ARRAY):(lt.setTexture2D(H,0),ke=k.TEXTURE_2D),Re.activeTexture(k.TEXTURE0),Re.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,H.flipY),Re.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),Re.pixelStorei(k.UNPACK_ALIGNMENT,H.unpackAlignment);let _n=Re.getParameter(k.UNPACK_ROW_LENGTH),Mt=Re.getParameter(k.UNPACK_IMAGE_HEIGHT),Wn=Re.getParameter(k.UNPACK_SKIP_PIXELS),dn=Re.getParameter(k.UNPACK_SKIP_ROWS),Kn=Re.getParameter(k.UNPACK_SKIP_IMAGES);Re.pixelStorei(k.UNPACK_ROW_LENGTH,_t.width),Re.pixelStorei(k.UNPACK_IMAGE_HEIGHT,_t.height),Re.pixelStorei(k.UNPACK_SKIP_PIXELS,et),Re.pixelStorei(k.UNPACK_SKIP_ROWS,pt),Re.pixelStorei(k.UNPACK_SKIP_IMAGES,Ft);let Ai=M.isDataArrayTexture||M.isData3DTexture,Hi=H.isDataArrayTexture||H.isData3DTexture;if(M.isDepthTexture){let At=rt.get(M),rn=rt.get(H),xn=rt.get(At.__renderTarget),Yt=rt.get(rn.__renderTarget);Re.bindFramebuffer(k.READ_FRAMEBUFFER,xn.__webglFramebuffer),Re.bindFramebuffer(k.DRAW_FRAMEBUFFER,Yt.__webglFramebuffer);for(let vn=0;vn<Oe;vn++)Ai&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,rt.get(M).__webglTexture,K,Ft+vn),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,rt.get(H).__webglTexture,Ie,qt+vn)),k.blitFramebuffer(et,pt,et+Ze,pt+Pe,Ke,It,Ke+Ze,It+Pe,k.DEPTH_BUFFER_BIT,k.NEAREST);Re.bindFramebuffer(k.READ_FRAMEBUFFER,null),Re.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(K!==0||M.isRenderTargetTexture||rt.has(M)){let At=rt.get(M),rn=rt.get(H);Re.bindFramebuffer(k.READ_FRAMEBUFFER,w),Re.bindFramebuffer(k.DRAW_FRAMEBUFFER,C);for(let xn=0;xn<Oe;xn++)Ai?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,At.__webglTexture,K,Ft+xn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,At.__webglTexture,K),Hi?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,rn.__webglTexture,Ie,qt+xn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,rn.__webglTexture,Ie),K!==0?k.blitFramebuffer(et,pt,et+Ze,pt+Pe,Ke,It,Ke+Ze,It+Pe,k.COLOR_BUFFER_BIT,k.NEAREST):Hi?k.copyTexSubImage3D(ke,Ie,Ke,It,qt+xn,et,pt,Ze,Pe):k.copyTexSubImage2D(ke,Ie,Ke,It,et,pt,Ze,Pe);Re.bindFramebuffer(k.READ_FRAMEBUFFER,null),Re.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Hi?M.isDataTexture||M.isData3DTexture?k.texSubImage3D(ke,Ie,Ke,It,qt,Ze,Pe,Oe,Tt,$t,_t.data):H.isCompressedArrayTexture?k.compressedTexSubImage3D(ke,Ie,Ke,It,qt,_t.width,_t.height,Oe,Tt,_t.data):k.texSubImage3D(ke,Ie,Ke,It,qt,Ze,Pe,Oe,Tt,$t,_t):M.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Ie,Ke,It,Ze,Pe,Tt,$t,_t.data):M.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Ie,Ke,It,_t.width,_t.height,Tt,_t.data):k.texSubImage2D(k.TEXTURE_2D,Ie,Ke,It,Ze,Pe,Tt,$t,_t);Re.pixelStorei(k.UNPACK_ROW_LENGTH,_n),Re.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Mt),Re.pixelStorei(k.UNPACK_SKIP_PIXELS,Wn),Re.pixelStorei(k.UNPACK_SKIP_ROWS,dn),Re.pixelStorei(k.UNPACK_SKIP_IMAGES,Kn),Ie===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&k.generateMipmap(ke),Re.unbindTexture()},this.initRenderTarget=function(M){rt.get(M).__webglFramebuffer===void 0&&lt.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?lt.setTextureCube(M,0):M.isData3DTexture?lt.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?lt.setTexture2DArray(M,0):lt.setTexture2D(M,0),Re.unbindTexture()},this.resetState=function(){L=0,T=0,I=null,Re.reset(),De.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=zt._getDrawingBufferColorSpace(e),t.unpackColorSpace=zt._getUnpackColorSpace()}};var _r=8,jc=512,Qc=160,{sin:bi,cos:eh,PI:Yv}=Math;function Zv(n,e){let t=(a,o,...l)=>{n.strokeStyle=a,n.lineWidth=o,n.beginPath(),n.moveTo(l[0],l[1]);for(let c=2;c<l.length;c+=2)n.lineTo(l[c],l[c+1]);n.stroke()},i=(a,o,l,c,h,f=0)=>{n.fillStyle=a,n.beginPath(),n.ellipse(o,l,c,h,f,0,7),n.fill()},s=(a,o)=>{n.fillStyle=a,n.fill(new Path2D(o))};n.lineCap=n.lineJoin="round";for(let a=0;a<9;a++){let o=58-a*6.5,l=112+bi(a*2.3+e)*12,c=(3.6-a*.28)*(.7+.3*bi(e+a*1.7));n.globalAlpha=1-a*.095,s("#ffe58f",`M${o} ${l-c*1.8}L${o+c*.5} ${l-c*.5}L${o+c*1.8} ${l}L${o+c*.5} ${l+c*.5}L${o} ${l+c*1.8}L${o-c*.5} ${l+c*.5}L${o-c*1.8} ${l}L${o-c*.5} ${l-c*.5}Z`)}n.globalAlpha=1,t("#7b4a2a",2.5,172,84,262,74+bi(e)*2,348,74+bi(e+2)*2,436,74+bi(e+4)*2);let r=(a,o,l)=>{let c=80+bi(o)*3,h=(f,u,d)=>{let m=bi(o+u)*.75,y=f+bi(m)*17,p=c+10+eh(m)*17,g=m-.5-.5*eh(o+u);t(d,6,f,c+8,y,p,y+bi(g)*17,p+eh(g)*17),i("#3b2417",y+bi(g)*18,p+eh(g)*18,3.6,3)};h(a-19,.5,"#7f4e2b"),h(a+17,3.4,"#7f4e2b"),t("#5a3a22",3.2,a+38,c-40,a+32,c-56,a+36,c-68),t("#5a3a22",3.2,a+33,c-54,a+24,c-62),t("#5a3a22",3.2,a+42,c-40,a+45,c-55,a+53,c-65),t("#5a3a22",3.2,a+45,c-54,a+41,c-66),t("#a4683a",16,a+18,c-4,a+36,c-26),i("#a4683a",a,c,31,15.5,-.08),i("#e9cfae",a-30,c-7,6.5,5,-.5),i("#c98d5a",a-2,c+8,20,6),i("#7f4e2b",a+31,c-38,7.5,3.8,-.5),i("#a4683a",a+43,c-31,14.5,9.5,.28),i("#23180f",a+43,c-34,2.2,2.6),l&&(n.globalAlpha=.35,i("#ff5a4d",a+57,c-27,10,10),n.globalAlpha=1),i(l?"#ff3b30":"#3b2417",a+57,c-27,l?5.5:3.6,l?5.5:3.6),t("#d6382f",6,a+22,c-16,a+34,c-7),i("#ffd45e",a+31,c-5,3.4,3.4),t("#d6382f",5,a-4,c-15,a-3,c+14),h(a-13,0,"#a4683a"),h(a+22,2.9,"#a4683a")};r(258,e),r(344,e+2),r(430,e+4,!0),i("#8a5a34",88,62,25,27,-.2),i("#a87243",84,58,17,20,-.2),t("#ffd45e",4,76,38,94,36),s("#d6382f","M112 86C108 52 118 40 132 40C148 40 156 58 154 88Z"),t("#fff",6,131,58,133,86),t("#d6382f",12,140,62,158,74,170,76),i("#2c3a2f",173,80,6.5,6),i("#ffd9bd",135,34,14,14),s("#fff","M121 36C120 58 140 62 149 48C152 42 149 38 146 38C140 42 130 42 124 32Z"),i("#f2a184",149,35,4,3.5),i("#23180f",142,30,1.9,2.4),s("#d6382f","M120 27C120 10 132 4 141 10C147 14 149 20 149 26Z"),t("#d6382f",8,128,12,112,16+bi(e)*2),i("#fff",107,18+bi(e)*3,6,6),t("#fff",7.5,121,28,149,26),s("#b3261e","M52 52C60 50 64 58 67 68C72 78 84 78 100 78L166 78C176 78 178 64 188 62C196 61 198 72 190 74C186 92 176 110 156 112L84 112C62 112 54 84 52 52Z"),t("#ffd45e",4.5,53,53,62,60,68,74,84,80,164,80,174,74,184,65),s("#ffd45e","M120 88l3 6 6.500.8-4.800 4.500 1.200 6.500-5.900-3.200-5.900 3.200 1.200-6.500-4.800-4.500 6.500-.8Z"),t("#8a5a1c",4,86,112,82,126),t("#8a5a1c",4,152,112,156,126),n.strokeStyle="#e0a52f",n.lineWidth=5,n.stroke(new Path2D("M60 122C64 128 72 127 80 127L180 127C196 127 202 114 194 106"))}function vp(){let n=document.createElement("canvas");n.width=jc*2,n.height=Qc*_r/2;let e=n.getContext("2d");for(let i=0;i<_r;i++)e.save(),e.beginPath(),e.rect(i%2*jc,(i>>1)*Qc,jc,Qc),e.clip(),e.translate(i%2*jc,(i>>1)*Qc),Zv(e,i/_r*Yv*2),e.restore();let t=new rr(n);return t.colorSpace=Nn,t.repeat.set(.5,2/_r),t.anisotropy=4,t}var th=class extends Ns{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new ui;e.deleteAttribute("uv");let t=new es({side:Fn}),i=new es,s=new cr(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new cn(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new hi(e,i,6),o=new tn;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new cn(e,fa(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new cn(e,fa(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new cn(e,fa(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let f=new cn(e,fa(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);let u=new cn(e,fa(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);let d=new cn(e,fa(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function fa(n){return new ro({color:0,emissive:16777215,emissiveIntensity:n})}var yp=Object.fromEntries(Object.entries({leafy:["\u10E4\u10DD\u10D7\u10DA\u10DD\u10D5\u10D0\u10DC\u10D8",0,30,"#ee7b48"],monstera:["\u10DB\u10DD\u10DC\u10E1\u10E2\u10D4\u10E0\u10D0",0,30,"#f3ece0"],ficus:["\u10E4\u10D8\u10D9\u10E3\u10E1\u10D8",0,30,"#e9785f"],benjamin:["\u10E4\u10D8\u10D9\u10E3\u10E1\u10D8 \u10D1\u10D4\u10DC\u10EF\u10D0\u10DB\u10D8\u10DC\u10D0",0,30,"#5a93e6"],dracaena:["\u10D3\u10E0\u10D0\u10EA\u10D4\u10DC\u10D0",0,25,"#f6b52e"],yucca:["\u10D8\u10E3\u10D9\u10D0",0,15,"#a88be8"],palm:["\u10DE\u10D0\u10DA\u10DB\u10D0",0,35,"#e0a35c"],zamio:["\u10D6\u10D0\u10DB\u10D8\u10DD\u10D9\u10E3\u10DA\u10D9\u10D0\u10E1\u10D8",0,15,"#f3ece0"],pothos:["\u10E1\u10EA\u10D8\u10DC\u10D3\u10D0\u10DE\u10E1\u10E3\u10E1\u10D8",0,25,"#f07fa8"],ivy:["\u10E1\u10E3\u10E0\u10DD",0,30,"#ee7b48"],philo:["\u10E4\u10D8\u10DA\u10DD\u10D3\u10D4\u10DC\u10D3\u10E0\u10DD\u10DC\u10D8",0,30,"#5a93e6"],dieff:["\u10D3\u10D8\u10E4\u10D4\u10DC\u10D1\u10D0\u10EE\u10D8\u10D0",0,30,"#45b58b"],cala:["\u10D9\u10D0\u10DA\u10D0\u10D7\u10D4\u10D0",0,38,"#dc4a45"],aglao:["\u10D0\u10D2\u10DA\u10D0\u10DD\u10DC\u10D4\u10DB\u10D0",0,30,"#f3ece0"],alocasia:["\u10D0\u10DA\u10DD\u10D9\u10D0\u10D6\u10D8\u10D0",0,35,"#f6b52e"],aspi:["\u10D0\u10E1\u10DE\u10D8\u10D3\u10D8\u10E1\u10E2\u10E0\u10D0",0,20,"#a88be8"],chloro:["\u10E5\u10DA\u10DD\u10E0\u10DD\u10E4\u10D8\u10E2\u10E3\u10DB\u10D8",0,30,"#ee7b48"],fern:["\u10D2\u10D5\u10D8\u10DB\u10E0\u10D0",0,38,"#e0a35c"],trades:["\u10E2\u10E0\u10D0\u10D3\u10D4\u10E1\u10D9\u10D0\u10DC\u10EA\u10D8\u10D0",0,30,"#f3ece0"],croton:["\u10D9\u10E0\u10DD\u10E2\u10DD\u10DC\u10D8",0,35,"#5a93e6"],coleus:["\u10D9\u10DD\u10DA\u10D4\u10E3\u10E1\u10D8",0,35,"#f6b52e"],pepe:["\u10DE\u10D4\u10DE\u10D4\u10E0\u10DD\u10DB\u10D8\u10D0",0,25,"#f07fa8"],scheff:["\u10E8\u10D4\u10E4\u10DA\u10D4\u10E0\u10D0",0,30,"#e9785f"],pachira:["\u10DE\u10D0\u10EE\u10D8\u10E0\u10D0",0,20,"#45b58b"],cyperus:["\u10EA\u10D8\u10DE\u10D4\u10E0\u10E3\u10E1\u10D8",0,39,"#5a93e6"],bamboo:["\u10D1\u10D0\u10DB\u10D1\u10E3\u10D9\u10D8",0,39,"#dc4a45"],bonsai:["\u10D1\u10DD\u10DC\u10E1\u10D0\u10D8",0,35,"#4a6fb5"],arauc:["\u10D0\u10E0\u10D0\u10E3\u10D9\u10D0\u10E0\u10D8\u10D0",0,35,"#dc4a45"],flower:["\u10D2\u10D5\u10D8\u10E0\u10D8\u10DA\u10D0",1,30,"#5a93e6"],orchid:["\u10DD\u10E0\u10E5\u10D8\u10D3\u10D4\u10D0",1,25,"#a88be8"],rose:["\u10D5\u10D0\u10E0\u10D3\u10D8",1,35,"#f3ece0"],tulip:["\u10E2\u10D8\u10E2\u10D0",1,35,"#45b58b"],spath:["\u10E1\u10DE\u10D0\u10D7\u10D8\u10E4\u10D8\u10DA\u10E3\u10DB\u10D8",1,38,"#a88be8"],anth:["\u10D0\u10DC\u10D7\u10E3\u10E0\u10D8\u10E3\u10DB\u10D8",1,35,"#f3ece0"],viol:["\u10E1\u10D4\u10DC\u10DE\u10DD\u10DA\u10D8\u10D0",1,30,"#f6b52e"],geran:["\u10D2\u10D4\u10E0\u10D0\u10DC\u10D8",1,25,"#ee7b48"],hibis:["\u10F0\u10D8\u10D1\u10D8\u10E1\u10D9\u10E3\u10E1\u10D8",1,35,"#45b58b"],cyc:["\u10EA\u10D8\u10D9\u10DA\u10D0\u10DB\u10D4\u10DC\u10D8",1,35,"#f3ece0"],hydra:["\u10F0\u10DD\u10E0\u10E2\u10D4\u10DC\u10D6\u10D8\u10D0",1,39,"#f07fa8"],azal:["\u10D0\u10D6\u10D0\u10DA\u10D8\u10D0",1,39,"#5a93e6"],lily:["\u10E8\u10E0\u10DD\u10E8\u10D0\u10DC\u10D8",1,35,"#45b58b"],amar:["\u10D0\u10DB\u10D0\u10E0\u10D8\u10DA\u10D8\u10E1\u10D8",1,25,"#f3ece0"],hya:["\u10F0\u10D8\u10D0\u10EA\u10D8\u10DC\u10E2\u10D8",1,30,"#f6b52e"],narc:["\u10DC\u10D0\u10E0\u10EA\u10D8\u10E1\u10D8",1,30,"#5a93e6"],chrys:["\u10E5\u10E0\u10D8\u10D6\u10D0\u10DC\u10D7\u10D4\u10DB\u10D0",1,35,"#a88be8"],gerb:["\u10D2\u10D4\u10E0\u10D1\u10D4\u10E0\u10D0",1,35,"#45b58b"],lav:["\u10DA\u10D0\u10D5\u10D0\u10DC\u10D3\u10D0",1,20,"#f3ece0"],jas:["\u10DF\u10D0\u10E1\u10DB\u10D8\u10DC\u10D8",1,35,"#5a93e6"],gard:["\u10D2\u10D0\u10E0\u10D3\u10D4\u10DC\u10D8\u10D0",1,38,"#e9785f"],fuch:["\u10E4\u10E3\u10E5\u10E1\u10D8\u10D0",1,35,"#f3ece0"],petu:["\u10DE\u10D4\u10E2\u10E3\u10DC\u10D8\u10D0",1,35,"#f6b52e"],prim:["\u10E4\u10E3\u10E0\u10D8\u10E1\u10E3\u10DA\u10D0",1,35,"#5a93e6"],carn:["\u10DB\u10D8\u10EE\u10D0\u10D9\u10D8",1,30,"#45b58b"],calla:["\u10D9\u10D0\u10DA\u10D0",1,38,"#dc4a45"],kalan:["\u10D9\u10D0\u10DA\u10D0\u10DC\u10E5\u10DD\u10D4",1,15,"#5a93e6"],schl:["\u10D3\u10D4\u10D9\u10D4\u10DB\u10D1\u10E0\u10D8\u10E1\u10E2\u10D8",1,25,"#f3ece0"],poin:["\u10DE\u10E3\u10D0\u10DC\u10E1\u10D4\u10E2\u10D8\u10D0",1,30,"#f6b52e"],guzm:["\u10D2\u10E3\u10D6\u10DB\u10D0\u10DC\u10D8\u10D0",1,30,"#a88be8"],begon:["\u10D1\u10D4\u10D2\u10DD\u10DC\u10D8\u10D0",1,30,"#e0a35c"],clivia:["\u10D9\u10DA\u10D8\u10D5\u10D8\u10D0",1,25,"#5a93e6"],strel:["\u10E1\u10E2\u10E0\u10D4\u10DA\u10D8\u10EA\u10D8\u10D0",1,30,"#f3ece0"],hoya:["\u10F0\u10DD\u10D8\u10D0",1,20,"#45b58b"],cactus:["\u10D9\u10D0\u10E5\u10E2\u10E3\u10E1\u10D8",2,12,"#f6b52e"],snake:["\u10E1\u10D0\u10DC\u10E1\u10D4\u10D5\u10D8\u10D4\u10E0\u10D8\u10D0",2,15,"#f3ece0"],aloe:["\u10D0\u10DA\u10DD\u10D4",2,15,"#e9785f"],jade:["\u10D9\u10E0\u10D0\u10E1\u10E3\u10DA\u10D0 (\u10E4\u10E3\u10DA\u10D8\u10E1 \u10EE\u10D4)",2,15,"#5a93e6"],eche:["\u10D4\u10E9\u10D4\u10D5\u10D4\u10E0\u10D8\u10D0",2,12,"#a88be8"],hawo:["\u10F0\u10D0\u10D5\u10DD\u10E0\u10E2\u10D8\u10D0",2,15,"#f07fa8"],opun:["\u10DD\u10DE\u10E3\u10DC\u10EA\u10D8\u10D0",2,12,"#e9785f"],agave:["\u10D0\u10D2\u10D0\u10D5\u10D0",2,12,"#f6b52e"],sene:["\u10E1\u10D4\u10DC\u10D4\u10EA\u10D8\u10DD",2,15,"#f3ece0"],litho:["\u10DA\u10D8\u10D7\u10DD\u10DE\u10E1\u10D8",2,10,"#e0a35c"],sedum:["\u10E1\u10D4\u10D3\u10E3\u10DB\u10D8",2,15,"#5a93e6"],euph:["\u10D4\u10E3\u10E4\u10DD\u10E0\u10D1\u10D8\u10D0",2,12,"#45b58b"],basil:["\u10E0\u10D4\u10F0\u10D0\u10DC\u10D8",3,39,"#ee7b48"],mint:["\u10DE\u10D8\u10E2\u10DC\u10D0",3,39,"#f3ece0"],rosem:["\u10E0\u10DD\u10D6\u10DB\u10D0\u10E0\u10D8\u10DC\u10D8",3,20,"#e9785f"],pars:["\u10DD\u10EE\u10E0\u10D0\u10EE\u10E3\u10E8\u10D8",3,38,"#f6b52e"],lemon:["\u10DA\u10D8\u10DB\u10DD\u10DC\u10D8",3,30,"#5a93e6"],mandar:["\u10DB\u10D0\u10DC\u10D3\u10D0\u10E0\u10D8\u10DC\u10D8",3,30,"#45b58b"],pomeg:["\u10D1\u10E0\u10DD\u10EC\u10D4\u10E3\u10DA\u10D8",3,25,"#f3ece0"],olive:["\u10D6\u10D4\u10D7\u10D8\u10E1\u10EE\u10D8\u10DA\u10D8",3,20,"#e0a35c"],laurel:["\u10D3\u10D0\u10E4\u10DC\u10D0",3,25,"#a88be8"],coffee:["\u10E7\u10D0\u10D5\u10D8\u10E1 \u10EE\u10D4",3,35,"#f07fa8"],avoc:["\u10D0\u10D5\u10DD\u10D9\u10D0\u10D3\u10DD",3,35,"#f6b52e"],chili:["\u10EC\u10D8\u10EC\u10D0\u10D9\u10D0",3,35,"#f3ece0"],tomato:["\u10DE\u10DD\u10DB\u10D8\u10D3\u10DD\u10E0\u10D8",3,38,"#5a93e6"],straw:["\u10DB\u10D0\u10E0\u10EC\u10E7\u10D5\u10D8",3,38,"#f3ece0"],other:["\u10E1\u10EE\u10D5\u10D0 \u10DB\u10EA\u10D4\u10DC\u10D0\u10E0\u10D4",4,30,"#9a7be0"]}).map(([n,[e,t,i,s]])=>[n,{type:e,cat:t,dry:i,pot:s}]));var{sin:On,cos:An,PI:nn,random:Jv,max:Eo,min:Mp}=Math,sn=2.39996,Tn=nn*2,vr=(n,e)=>n+Jv()*(e-n),Hn=(n,e,t)=>n+(e-n)*t,bp=({canvasTex:n,leafTex:e,dot:t})=>{let i=(o,l,c,h,f=6,u=6)=>{o.strokeStyle=h,o.lineCap="round",o.lineWidth=f,o.beginPath(),o.moveTo(l/2,c),o.lineTo(l/2,10),o.stroke(),o.lineWidth=f*.5;for(let d=0;d<u;d++)for(let m of[-1,1]){let y=c*(.92-d*.82/u);o.beginPath(),o.moveTo(l/2,y),o.quadraticCurveTo(l/2+m*50,y-16,l/2+m*118,y-58),o.stroke()}},s=o=>n(256,256,(l,c,h)=>o(l,c,h)),r=(o,l,c,h,f)=>{let u=o.createLinearGradient(0,c,0,0);u.addColorStop(0,h),u.addColorStop(1,f),o.fillStyle=u,o.fillRect(0,0,l,c)},a=(o,l,c,h)=>{o.beginPath(),o.moveTo(l/2,c),o.bezierCurveTo(l*(.5-h),c*.75,l*(.5-h*.8),c*.3,l/2,c*.06),o.bezierCurveTo(l*(.5+h*.8),c*.3,l*(.5+h),c*.75,l/2,c),o.fill()};return{leaf:e,flat:(o,l=o)=>n(64,64,(c,h,f)=>r(c,h,f,o,l)),three:(o,l,c)=>n(64,64,(h,f,u)=>{let d=h.createLinearGradient(0,u,0,0);d.addColorStop(0,o),d.addColorStop(.45,l),d.addColorStop(1,c),h.fillStyle=d,h.fillRect(0,0,f,u)}),heart:(o,l,c,h=.34)=>s((f,u,d)=>{r(f,u,d,o,o),f.fillStyle=l,f.filter="blur(5px)",a(f,u,d,h),f.filter="none",i(f,u,d,c)}),spot:(o,l,c,h,f=46)=>s((u,d,m)=>{r(u,d,m,o,l),u.fillStyle=c;for(let y=0;y<f;y++)u.beginPath(),u.ellipse(vr(0,d),vr(0,m),vr(4,15),vr(3,9),vr(0,3),0,7),u.fill();i(u,d,m,h,5)}),brush:(o,l,c,h)=>s((f,u,d)=>{r(f,u,d,o,l),f.fillStyle=c;for(let m=0;m<6;m++)for(let y of[-1,1]){let p=d*(.86-m*.135);f.save(),f.translate(u/2+y*46,p-18),f.rotate(y*-.5),f.beginPath(),f.ellipse(0,0,38,m%2?8:13,0,0,7),f.fill(),f.restore()}i(f,u,d,h,5)}),bands:(o,l=1)=>n(128,128,(c,h,f)=>{let u=0,d=o.reduce((m,y)=>m+y[1],0);for(let[m,y]of o)c.fillStyle=m,c.fillRect(u,0,h*y/d+1,f),u+=h*y/d}),rungs:(o,l,c=12,h=.4)=>n(64,256,(f,u,d)=>{f.fillStyle=o,f.fillRect(0,0,u,d),f.fillStyle=l;for(let m=0;m<c;m++)f.fillRect(0,(m+.3)*d/c,u,d/c*h)}),veined:(o,l,c,h=13)=>s((f,u,d)=>{r(f,u,d,o,l),i(f,u,d,c,h)})}},Cn=n=>n.leaf("#1f7f48","#3fb767","#8fdc95"),In=n=>n.leaf("#2f9a55","#6fd07a","#c4f2b4"),Zs=n=>n.leaf("#145436","#23764a","#5fae7c"),Ms=n=>n.leaf("#1b6540","#2f8b57","#7cc592"),$v=n=>n.leaf("#4d9e3c","#86cf5a","#cdf0a0"),Sp=n=>n.leaf("#66b548","#a5df74","#e2f7bd"),xr=(n,e)=>[Cn(n),In(n),e||In(n)],da=(n,e)=>[Zs(n),Ms(n),e||Ms(n)],nh=(n,e)=>[$v(n),Sp(n),e||Sp(n)],wo={monstera:[da,(n,e)=>e.stalks(n,{geo:e.monstera(1.25),n:8,len:[1.75,.6],tilt:[.04,.62],size:[1,.7]})],ficus:[n=>[n.leaf("#123f2c","#1f6a43","#a5c98a"),n.leaf("#1b5638","#2f8653","#c0dc9c"),n.flat("#c0392b")],(n,e)=>e.bush(n,{n:3,len:[2.3,1.5],tilt:[.04,.24],r:.055,wood:1,joints:7,per:1,geo:e.leaf(.98,.56,.45,.1,.85),lt:.95,s:[1,.7],from:1})],benjamin:[xr,(n,e)=>e.tree(n,{h:.95,r:.085,crown:t=>e.bush(t,{n:9,len:[1.15,.75],tilt:[.1,1.15],r:.025,wood:1,joints:6,per:5,geo:e.leaf(.34,.17,.5,.08,.75),lt:1.15,s:[1,.8]})})],dracaena:[n=>[n.bands([["#7c2f45",1],["#2f8a4f",3],["#c9e27e",1.2],["#2f8a4f",3],["#7c2f45",1]]),n.bands([["#8c3a50",1],["#46a563",3],["#dcef9a",1.2],["#46a563",3],["#8c3a50",1]]),n.flat("#fff")],(n,e)=>{for(let[t,i,s,r]of[[0,0,1.05,1],[.38,.12,.55,.8],[-.36,.1,.25,.7]])e.tree(n,{x:t,z:i,h:s,r:.07,crown:a=>e.rosette(a,e.leaf(1.15,.16,.9,.3,.4),[[7,1,.03,r],[6,.62,.02,r],[4,.2,0,r*.9]])})}],yucca:[n=>[n.leaf("#2b7a4e","#4fa86a","#6fbf85"),n.leaf("#3a8f5b","#6cc080","#8fd59c"),n.flat("#fff")],(n,e)=>{for(let[t,i,s,r]of[[-.2,0,1.2,.95],[.32,.1,.6,.8]])e.tree(n,{x:t,z:i,h:s,r:.13,crown:a=>e.rosette(a,e.leaf(1,.15,.12,.5,.35),[[8,1.25,.05,r,.3],[8,.8,.05,r,.3],[6,.35,.03,r,.3]])})}],palm:[xr,(n,e)=>e.fronds(n,{n:9,len:[2.3,1.5],tilt:[.08,.5],bend:.13,geo:e.leaf(.68,.12,.5,.2,.5),per:2,open:.95,s:[1,.55],from:2,joints:9})],zamio:[n=>[n.leaf("#0f4a30","#1f7a4b","#3f9a66"),n.leaf("#185c3b","#319a5f","#5bb981"),n.flat("#fff")],(n,e)=>e.fronds(n,{n:8,len:[1.95,1.2],tilt:[.05,.5],bend:.045,r:.06,geo:e.leaf(.46,.25,.3,.1,.75),per:2,open:.95,s:[1,.8],from:1,joints:8})],pothos:[n=>[n.spot("#2c9150","#58bd68","#e9ee9c","#bfe39a",30),n.spot("#3aa35c","#74cf7a","#f3f5b8","#d5efb0",24),n.flat("#fff")],(n,e)=>{e.stalks(n,{geo:e.leaf(.72,.66,.5,.12,.5),n:9,len:[.95,.4],tilt:[.05,.7],size:[1,.8]}),e.vines(n,{n:7,len:[1.75,1],geo:e.leaf(.42,.38,.4,.1,.5),per:1,s:[1,.7]})}],ivy:[n=>[n.veined("#1d6a42","#2f8a55","#d8efc8",9),n.veined("#2a7f4e","#48a869","#eaf7dc",9),n.flat("#fff")],(n,e)=>{e.bush(n,{n:7,len:[.8,.5],tilt:[.1,.8],r:.025,joints:4,per:2,geo:e.ivy(.42),lt:1,s:[1,.9]}),e.vines(n,{n:8,len:[1.8,1.1],geo:e.ivy(.36),per:2,s:[1,.65]})}],philo:[n=>[n.leaf("#1f7a45","#37a25c","#a9e0a5"),n.leaf("#c8a24a","#e6d06a","#f6eeb0"),n.flat("#fff")],(n,e)=>{e.stalks(n,{geo:e.leaf(1.05,.92,.5,.14,.48),n:9,len:[1.45,.45],tilt:[.04,.7],size:[1,.7]})}],dieff:[n=>[n.heart("#23774a","#f2f3c0","#fbfbe0",.3),n.heart("#2f8c57","#f8f7d2","#ffffff",.34),n.flat("#fff")],(n,e)=>e.stalks(n,{geo:e.leaf(1.25,.72,.75,.14,.7),n:9,len:[1.35,.4],tilt:[.03,.6],size:[1,.75],r:.055})],cala:[n=>[n.brush("#9fd98a","#c5eba6","#1d5a3a","#e8f7d0"),n.brush("#8bcf84","#b5e49c","#174f34","#e0f4c8"),n.flat("#8a2f5a")],(n,e)=>e.stalks(n,{geo:e.leaf(1.12,.76,.5,.14,.72),n:10,len:[1.35,.4],tilt:[.04,.66],size:[1,.75]})],aglao:[n=>[n.heart("#2a7c4e","#e8627f","#f8c3cc",.36),n.spot("#d95877","#f08aa0","#2f8a55","#ffd9de",26),n.flat("#fff")],(n,e)=>e.stalks(n,{geo:e.leaf(1.05,.5,.6,.14,.72),n:12,len:[1,.3],tilt:[.03,.75],size:[1,.75]})],alocasia:[n=>[n.veined("#0f3f2c","#1c5a3c","#e9f7e0",14),n.veined("#144a34","#236a48","#e9f7e0",14),n.flat("#fff")],(n,e)=>e.stalks(n,{geo:e.leaf(1.45,.85,.35,.12,.5),n:6,len:[1.7,.7],tilt:[.04,.5],size:[1,.75]})],aspi:[da,(n,e)=>e.rosette(n,e.leaf(1.95,.46,.45,.2,.62),[[5,.1,.12,1],[6,.34,.22,.92],[5,.6,.28,.72]])],chloro:[n=>[n.bands([["#3f9c4c",2],["#f6f7d8",1.7],["#3f9c4c",2]]),n.bands([["#5cb55e",2],["#fdfdea",1.7],["#5cb55e",2]]),n.flat("#fff")],(n,e)=>{e.rosette(n,e.leaf(1.65,.19,1.75,.3,.4),[[9,.75,.12,1],[8,.4,.08,1],[6,.12,.04,.9]]),e.vines(n,{n:2,yaws:[1.15,-1.25],len:[1.3,1.1],geo:e.leaf(.34,.09,.9,.2,.4),per:0,s:[1,1],end:t=>e.fan(t,e.leaf(.42,.1,.9,.2,.4),7,1.1)})}],fern:[nh,(n,e)=>e.fronds(n,{n:16,len:[2,1.1],tilt:[.03,.7],bend:.15,r:.02,geo:e.leaf(.3,.11,.3,.05,.6),per:4,open:1.25,s:[1.15,.35],from:1,joints:9})],trades:[n=>[n.bands([["#6d2f8a",2],["#cfe3d4",1.4],["#7d3a9c",1.2],["#cfe3d4",1.4],["#6d2f8a",2]]),n.bands([["#8a46ad",2],["#e2f0e2",1.2],["#5b2a78",1.4],["#e2f0e2",1.2],["#8a46ad",2]]),n.flat("#e88fd0")],(n,e)=>{e.bush(n,{n:8,len:[.85,.5],tilt:[.1,.9],r:.035,joints:4,per:2,geo:e.leaf(.52,.22,.6,.22,.6),lt:1,s:[1,.8]}),e.vines(n,{n:7,len:[1.6,1],geo:e.leaf(.42,.19,.5,.2,.6),per:2,s:[1,.75]})}],croton:[n=>[n.veined("#2c7a3f","#e2492f","#ffd24a",20),n.veined("#e8a51f","#3b9048","#ffe88a",20),n.flat("#fff")],(n,e)=>e.bush(n,{n:7,len:[1.6,.8],tilt:[.04,.55],r:.045,wood:1,joints:6,per:3,geo:e.leaf(.82,.32,.5,.12,.75),lt:.9,s:[1,.75],from:1})],coleus:[n=>[n.heart("#7fc23c","#b01e4f","#ff7a9a",.42),n.heart("#a6d858","#8a1a5e","#ff94b8",.4),n.flat("#a78be8")],(n,e)=>e.bush(n,{n:9,len:[1.45,.7],tilt:[.04,.65],r:.035,joints:6,per:4,geo:e.leaf(.56,.42,.45,.1,.6),lt:1.05,s:[1.1,.8],from:1})],pepe:[n=>[n.bands([["#2f7a4c",1],["#d6e6d2",1],["#2f7a4c",1],["#d6e6d2",1],["#2f7a4c",1],["#d6e6d2",1],["#2f7a4c",1]]),n.bands([["#3d8f5b",1],["#e4f0de",1],["#3d8f5b",1],["#e4f0de",1],["#3d8f5b",1],["#e4f0de",1],["#3d8f5b",1]]),n.flat("#fff")],(n,e)=>e.stalks(n,{geo:e.leaf(.72,.68,.35,.16,.55),n:15,len:[.95,.3],tilt:[.03,.85],size:[1,.8],r:.03})],scheff:[xr,(n,e)=>e.stalks(n,{n:11,len:[2,.7],tilt:[.04,.62],size:[1,.75],head:t=>e.fan(t,e.leaf(.68,.25,.3,.08,.85),8,1.35)})],pachira:[xr,(n,e)=>{e.braid(n,1.1),e.stalks(n,{y:1.05,n:9,len:[.8,.45],tilt:[.08,1.05],size:[1,.85],head:t=>e.fan(t,e.leaf(.74,.27,.35,.08,.85),6,1.35)})}],cyperus:[xr,(n,e)=>e.stalks(n,{n:12,len:[2.1,.9],tilt:[.03,.42],size:[1,.75],r:.028,head:t=>e.fan(t,e.leaf(.78,.085,.75,.1,.45),15,1.3)})],bamboo:[nh,(n,e)=>{for(let[t,i,s]of[[-.3,.05,1.75],[0,-.1,2.15],[.3,.08,1.45],[.1,.3,1.05]])e.cane(n,t,i,s)}],bonsai:[da,(n,e)=>e.bonsai(n)],arauc:[n=>[n.leaf("#1c6b45","#3a9a63","#4fae76"),n.leaf("#2a8155","#55b57b","#74cb93"),n.flat("#fff")],(n,e)=>e.conifer(n)],other:[xr,(n,e)=>e.bush(n,{n:11,len:[1.5,.6],tilt:[.03,.75],r:.035,joints:5,per:3,geo:e.leaf(.5,.32,.45,.1,.75),lt:1,s:[1,.85],from:1})],spath:[n=>[Zs(n),Ms(n),n.three("#dfeccb","#ffffff","#ffffff")],(n,e)=>{e.stalks(n,{geo:e.leaf(1.2,.46,.7,.12,.72),n:11,len:[.95,.3],tilt:[.1,.75],size:[1,.8]}),e.blooms(n,[[.25,2,.05,1.1],[2.2,1.7,.2,.95],[-1.9,1.55,.22,.9]],t=>e.spathe(t,.78,.52,"#f3e7a0",.45))}],anth:[n=>[Zs(n),Ms(n),n.three("#c4142c","#e8273c","#ff5a62")],(n,e)=>{e.stalks(n,{geo:e.leaf(1.05,.74,.55,.12,.5),n:10,len:[.95,.3],tilt:[.12,.75],size:[1,.8]}),e.blooms(n,[[.2,1.85,.05,1.05],[1.7,1.55,.22,.95],[-1.6,1.6,.2,.95],[3,1.75,.14,.9]],t=>e.spathe(t,.66,.72,"#ffd75e",.95))}],viol:[n=>[n.leaf("#2a7a4c","#4aa267","#8fd09a"),n.leaf("#3a8d5a","#62b97b","#a9dfb0"),n.three("#4b2fb0","#7a55e0","#a78bf5")],(n,e)=>{e.stalks(n,{geo:e.leaf(.68,.62,.35,.14,.6),n:12,len:[.5,.22],tilt:[.7,1.15],size:[1,.8],r:.035}),e.blooms(n,e.spread(9,.85,.55,.55),t=>e.open(t,{geo:e.leaf(.26,.25,.3,.1,.9),n:5,eye:"#ffd23f",er:.06}))}],geran:[n=>[n.heart("#3f9a4e","#6cc465","#cdeeb0",.3),n.heart("#4fab59","#86d277","#def5c4",.3),n.three("#c8203c","#f0364f","#ff6d7c")],(n,e)=>{e.stalks(n,{geo:e.round(.46),n:15,len:[1.1,.35],tilt:[.05,.85],size:[1,.8],r:.035}),e.blooms(n,[[.2,1.8,.05,1],[1.9,1.5,.26,.9],[-1.8,1.45,.28,.9],[3.1,1.65,.16,.85],[.9,1.15,.45,.75]],t=>e.ball(t,.3,26,.2))}],hibis:[n=>[Zs(n),Ms(n),n.three("#8e1230","#ee3357","#ff7a8f")],(n,e)=>{e.bush(n,{n:9,len:[1.6,.8],tilt:[.05,.6],r:.04,wood:1,joints:6,per:3,geo:e.leaf(.52,.38,.4,.1,.65),lt:1,s:[1,.85],from:1}),e.blooms(n,[[.1,1.75,.06,1],[1.5,1.4,.36,.85],[-1.3,1.25,.38,.9],[2.9,1.6,.2,.8]],t=>{e.open(t,{geo:e.leaf(.52,.52,.55,.12,1.1),n:5,tilt:.4}),e.pistil(t,.5,"#ffd34d")})}],cyc:[n=>[n.heart("#2f7d4d","#b9d9b8","#e4f3dd",.3),n.heart("#3c8f5a","#c9e4c4","#eef8e6",.3),n.three("#b3185e","#f0609c","#ffb0cd")],(n,e)=>{e.stalks(n,{geo:e.leaf(.66,.68,.35,.12,.5),n:13,len:[.6,.25],tilt:[.35,1],size:[1,.8],r:.03}),e.blooms(n,e.spread(8,1.5,1.05,.45),t=>e.up(t,e.leaf(.52,.27,-.3,.1,.8),[[5,.28,.05,1]],"#8e1250"))}],hydra:[n=>[Cn(n),In(n),n.three("#7f9bf5","#a9bcff","#e0e6ff")],(n,e)=>{e.stalks(n,{geo:e.leaf(.82,.56,.4,.1,.75),n:13,len:[.95,.3],tilt:[.15,.9],size:[1,.85]}),e.blooms(n,[[.1,1.35,.05,1.15],[1.6,1.1,.42,1],[-1.6,1.1,.42,1],[3.1,1.3,.3,.95]],t=>e.ball(t,.44,54,.19,4))}],azal:[n=>[Zs(n),Ms(n),n.three("#d3246f","#ff6aa6","#ffc0d8")],(n,e)=>{e.bush(n,{n:11,len:[1.15,.6],tilt:[.05,.95],r:.035,wood:1,joints:5,per:4,geo:e.leaf(.32,.17,.35,.1,.75),lt:1,s:[1,.9]}),e.blooms(n,e.spread(13,1.25,.75,.85),t=>e.open(t,{geo:e.leaf(.3,.25,.4,.1,.85),n:6,tilt:.35,twice:1}),.9)}],lily:[n=>[Cn(n),In(n),n.three("#ff9fc2","#ffe3ee","#ffffff")],(n,e)=>{e.blooms(n,[[.15,2.1,.04,1.1],[1.9,1.7,.24,1],[-1.8,1.75,.22,1]],t=>{e.open(t,{geo:e.leaf(.68,.28,.85,.16,.75),n:6,tilt:.45,z:-.05}),e.stamens(t,6,.34,"#b5471f")},1,e.leaf(.62,.13,.7,.12,.5))}],amar:[n=>[Cn(n),In(n),n.three("#8e0f1f","#e32636","#ff5a55")],(n,e)=>{e.blooms(n,[[0,2,.03,1],[2.4,1.6,.14,.85]],t=>{for(let i of[-.95,.15,1.25]){let s=new We;s.rotation.y=i,s.position.set(On(i)*.18,0,An(i)*.18),t.add(s),e.open(s,{geo:e.leaf(.56,.32,.7,.12,.75),n:6,tilt:.55}),e.stamens(s,5,.3,"#ffe27a")}}),e.rosette(n,e.leaf(1.6,.25,.85,.2,.45),[[4,.5,.14,1],[3,.25,.1,.9]])}],hya:[n=>[Cn(n),In(n),n.three("#4a3fc4","#7a78f0","#b9b8ff")],(n,e)=>{e.rosette(n,e.leaf(1.15,.24,.35,.4,.5),[[7,.42,.3,1],[4,.2,.2,.9]]),e.spikes(n,[[0,1.65,.02,1.15],[1.9,1.3,.2,.95],[-1.9,1.35,.2,.95]],{geo:e.leaf(.2,.1,1.2,.1,.7),h:.85,r:.1,n:60,s:1.25})}],narc:[n=>[Cn(n),In(n),n.three("#fff3b0","#ffffff","#ffffff")],(n,e)=>{e.rosette(n,e.leaf(1.5,.16,.35,.3,.4),[[7,.3,.22,1],[5,.1,.1,.95]]),e.blooms(n,[[.1,1.9,.03,1],[1.7,1.6,.2,.9],[-1.7,1.6,.22,.9],[2.9,1.75,.12,.85]],t=>{e.open(t,{geo:e.leaf(.42,.28,.12,.08,.75),n:6}),e.cup(t,"#ffa92e")})}],chrys:[n=>[Cn(n),In(n),n.three("#d07a08","#ffc02e","#ffe98a")],(n,e)=>{e.bush(n,{n:11,len:[1.15,.6],tilt:[.05,.8],r:.035,joints:5,per:3,geo:e.leaf(.4,.26,.4,.1,.7),lt:1.05,s:[1,.85]}),e.blooms(n,e.spread(10,1.5,.95,.75),t=>e.pom(t,e.leaf(.36,.11,-.5,.2,.75),1))}],gerb:[n=>[Cn(n),In(n),n.three("#e0531f","#ff7e3d","#ffb27a")],(n,e)=>{e.rosette(n,e.leaf(1.15,.42,.7,.15,.75),[[8,1,.12,.95],[5,.65,.08,.8]]),e.blooms(n,[[.05,1.95,.03,1.15],[1.7,1.6,.24,1],[-1.7,1.55,.25,1],[3,1.75,.14,.9]],t=>{e.open(t,{geo:e.leaf(.46,.13,.1,.1,.85),n:20,r:.1}),e.open(t,{geo:e.leaf(.3,.1,.1,.1,.85),n:16,r:.07,z:.05,tilt:.3}),e.disc(t,.13,"#5a2a1c")})}],lav:[n=>[n.leaf("#6d9c7c","#93bf9b","#b5d8b8"),n.leaf("#7fae8b","#a8cfab","#c8e5c8"),n.three("#6a49c8","#9474ee","#c3aeff")],(n,e)=>{e.bush(n,{n:12,len:[.75,.45],tilt:[.05,.85],r:.025,joints:4,per:5,geo:e.leaf(.46,.065,.3,.1,.5),lt:.75,s:[1,.9]}),e.spikes(n,e.spread(13,1.85,1.2,.5),{geo:e.leaf(.11,.08,.5,.1,.8),h:.52,r:.05,n:30,s:1.05})}],jas:[n=>[Zs(n),Ms(n),n.three("#fff7dc","#ffffff","#ffffff")],(n,e)=>{e.bush(n,{n:12,len:[1.6,.7],tilt:[.03,.85],r:.025,joints:6,per:4,geo:e.leaf(.34,.17,.4,.1,.75),lt:1.1,s:[1,.85]}),e.blooms(n,e.spread(16,1.7,.8,.85),t=>e.open(t,{geo:e.leaf(.24,.13,.15,.08,.85),n:6,eye:"#ffe48a",er:.035}),.9)}],gard:[n=>[n.leaf("#0f4a2e","#1b6a42","#5aa677"),n.leaf("#175a39","#277e50","#74b98c"),n.three("#fbf3d8","#ffffff","#ffffff")],(n,e)=>{e.bush(n,{n:11,len:[1.35,.65],tilt:[.04,.8],r:.035,wood:1,joints:5,per:4,geo:e.leaf(.52,.28,.4,.1,.8),lt:1,s:[1,.85]}),e.blooms(n,e.spread(6,1.5,1,.65),t=>e.rosy(t,1),1)}],fuch:[n=>[Cn(n),In(n),n.three("#c2185b","#ef3f86","#ff86b4")],(n,e)=>{e.bush(n,{n:11,len:[1.5,.8],tilt:[.05,.9],r:.03,joints:6,per:3,geo:e.leaf(.38,.22,.4,.1,.7),lt:1.05,s:[1,.85]}),e.drops(n,12,t=>{e.up(t,e.leaf(.36,.11,.9,.1,.7),[[4,1,.02,1]]);let i=e.std("#6b3fd0",{roughness:.5});e.mesh(e.sph,i,t,0,.12,0).scale.set(.09,.13,.09),e.mesh(e.sph,e.std("#ef3f86"),t,0,-.06,0).scale.set(.05,.09,.05)})}],petu:[n=>[Cn(n),In(n),n.three("#ffffff","#8a3fd0","#a45bea")],(n,e)=>{e.bush(n,{n:10,len:[.9,.5],tilt:[.05,1],r:.03,joints:4,per:4,geo:e.leaf(.32,.2,.4,.1,.75),lt:1,s:[1,.9]}),e.vines(n,{n:6,len:[1.2,.8],geo:e.leaf(.28,.18,.3,.1,.75),per:2,s:[1,.8]}),e.blooms(n,e.spread(12,1.15,.6,1.05),t=>e.open(t,{geo:e.leaf(.33,.4,.5,.08,1.15),n:5,tilt:.3}))}],prim:[n=>[n.veined("#3f9a45","#78c65f","#c4eaa0",8),n.veined("#51aa52","#8fd672","#d6f2b6",8),n.three("#ffe23a","#f0508c","#ff8fb8")],(n,e)=>{e.rosette(n,e.leaf(.95,.42,.8,.14,.8),[[9,1.05,.14,1],[6,.7,.08,.85]]),e.blooms(n,e.spread(10,.85,.5,.55),t=>e.open(t,{geo:e.leaf(.27,.27,.1,.06,1),n:6,eye:"#ffd52e",er:.07}))}],carn:[n=>[n.leaf("#5f9c86","#8bc0a5","#a9d6bd"),n.leaf("#74ae97","#a0d0b7","#bfe3cd"),n.three("#d83a6a","#ff7f9f","#ffc9d5")],(n,e)=>{e.rosette(n,e.leaf(.9,.09,.7,.2,.4),[[10,.8,.15,1],[8,.4,.1,1]]),e.blooms(n,[[.1,1.95,.03,1],[1.5,1.6,.22,.95],[-1.5,1.65,.22,.95],[2.8,1.75,.14,.9],[.7,1.2,.36,.8]],t=>e.pom(t,e.leaf(.34,.24,.3,.2,1.1),.9))}],calla:[n=>[n.spot("#23804b","#49b069","#d5f0d0","#8fd49c",26),n.spot("#2f9257","#5dc07a","#e2f5dc","#a5dfae",22),n.three("#d9e8b0","#fffdf5","#ffffff")],(n,e)=>{e.stalks(n,{geo:e.leaf(1.15,.56,.5,.12,.55),n:8,len:[.95,.35],tilt:[.12,.7],size:[1,.8]}),e.blooms(n,[[.2,1.8,.03,1.1],[1.8,1.55,.2,1],[-1.7,1.5,.22,1],[3,1.65,.12,.9]],t=>e.funnel(t))}],kalan:[n=>[n.leaf("#2f8e54","#57b56e","#7fce8d"),n.leaf("#41a263","#74c985","#9add9f"),n.three("#e8481f","#ff7a35","#ffb35c")],(n,e)=>{e.stalks(n,{geo:e.leaf(.72,.52,.3,.2,.9),n:13,len:[.55,.2],tilt:[.25,.95],size:[1,.85],r:.05}),e.blooms(n,[[.1,1.35,.04,1],[1.4,1.15,.32,.9],[-1.4,1.15,.32,.9],[2.9,1.25,.22,.85],[.75,.95,.42,.75]],t=>e.ball(t,.3,26,.17,4))}],schl:[n=>[n.leaf("#2a8a50","#4fb36b","#8fd89a"),n.leaf("#3a9d60","#69c680","#a8e4ad"),n.three("#ffd0e2","#ff4f90","#e01f6c")],(n,e)=>{e.vines(n,{n:15,len:[1.45,.85],start:.25,bend:.3,geo:e.leaf(.3,.24,.1,.06,1),chainOnly:1,all:1}).forEach((i,s)=>{s%5!==4&&e.up(i,e.leaf(.34,.11,.8,.1,.7),[[8,.35,.02,1],[6,.9,.02,.9]])})}],poin:[n=>[Zs(n),Ms(n),n.leaf("#c4162c","#ee3340","#ff8a86")],(n,e)=>{e.bush(n,{n:9,len:[1.35,.7],tilt:[.05,.7],r:.04,joints:5,per:3,geo:e.leaf(.6,.34,.4,.1,.7),lt:1.05,s:[1,.9]}),e.blooms(n,[[.1,1.75,.04,1.15],[1.6,1.4,.36,1],[-1.6,1.4,.36,1],[3.1,1.6,.25,.9]],t=>{e.open(t,{geo:e.leaf(.66,.32,.2,.1,.75),n:7,r:.03}),e.open(t,{geo:e.leaf(.42,.22,.2,.1,.75),n:6,z:.05,tilt:.3}),e.dots(t,7,.08,"#ffdc4a")})}],guzm:[n=>[n.leaf("#2a8a4e","#4db069","#6cc583"),n.leaf("#3b9d5d","#66c47d","#8bd798"),n.three("#ffb52e","#f2452f","#d6202f")],(n,e)=>{e.rosette(n,e.leaf(1.55,.27,1.35,.3,.45),[[9,.85,.15,1],[7,.5,.1,.9]]),e.blooms(n,[[0,1,.02,1.05]],t=>e.up(t,e.leaf(.85,.25,.8,.2,.6),[[8,.9,.05,1],[7,.55,.04,.95],[5,.2,.02,.85]]),0)}],begon:[n=>[n.spot("#1f5f45","#33805a","#f0f5ee","#8fbfa0",40),n.spot("#2a7253","#449a6d","#fff","#a5cfb2",34),n.three("#e84a6f","#ff8ba5","#ffd0da")],(n,e)=>{e.stalks(n,{geo:e.leaf(.86,.56,.5,.12,.55),n:13,len:[1.2,.35],tilt:[.05,.75],size:[1,.8]}),e.drops(n,8,t=>e.up(t,e.leaf(.24,.2,.3,.1,.9),[[4,.45,.02,1]]))}],clivia:[n=>[Zs(n),Ms(n),n.three("#ffe27a","#ff8a2e","#ff5a1f")],(n,e)=>{e.fanFlat(n,e.leaf(1.65,.27,.95,.2,.5),7),e.blooms(n,[[.1,1.65,.03,1.1]],t=>{for(let i=0;i<9;i++){let s=new We,r=i*sn,a=Math.sqrt(i/9)*.95;s.rotation.set(-An(r)*a,On(r)*a,0),s.position.set(On(r)*a*.3,.1+An(r)*a*.25,.12),t.add(s),e.open(s,{geo:e.leaf(.34,.16,.3,.1,.8),n:6,tilt:.75})}})}],strel:[n=>[n.leaf("#2b7a57","#4aa377","#a9dcc0"),n.leaf("#3a8f68","#62b98c","#c0e8d0"),n.three("#ff7a1f","#ffa02e","#ffc65a")],(n,e)=>{e.stalks(n,{geo:e.leaf(1.35,.56,.4,.16,.75),n:7,len:[1.4,.5],tilt:[.12,.55],size:[1,.8],r:.05}),e.blooms(n,[[.1,2.05,.04,1.1],[-1.7,1.75,.18,.95]],t=>e.crane(t),0)}],hoya:[n=>[n.leaf("#256e45","#439a62","#6fb985"),n.spot("#2f8052","#52ab70","#e6f2d2","#8fcb9d",20),n.three("#f7a8bf","#ffd7e1","#fff1f4")],(n,e)=>{e.bush(n,{n:7,len:[1,.5],tilt:[.08,.9],r:.03,joints:4,per:2,geo:e.leaf(.52,.26,.3,.12,.85),lt:1,s:[1,.9]}),e.vines(n,{n:6,len:[1.6,1],geo:e.leaf(.42,.22,.3,.1,.85),per:2,s:[1,.8]}),e.blooms(n,[[.35,1,.5,.75],[-1.2,1.15,.4,.75],[1.6,1,.6,.7]],t=>e.ball(t,.28,24,.15))}],jade:[n=>[n.leaf("#3a9a56","#74c877","#8fd88c"),n.leaf("#4fae66","#95d98b","#e58a6a"),n.flat("#fff")],(n,e)=>{e.trunk(n,0,0,.55,.14),e.bush(n,{y:.5,n:9,len:[1.05,.6],tilt:[.08,1],r:.06,wood:1,joints:5,per:3,geo:e.bean(.17,.23,.075),lt:.9,s:[1.15,.85],from:1,off:.12})}],eche:[n=>[n.leaf("#6fb0a0","#a5d8c8","#c0e6d8"),n.three("#7fbfae","#b3e0d0","#f29ab0"),n.three("#f0705a","#ff9a78","#ffc08a")],(n,e)=>{let t=e.bean(.21,.36,.075);e.rosette(n,t,[[10,1.25,.34,1.45,.2,.16],[9,.98,.26,1.3,.2,.22],[8,.7,.18,1.1,.2,.28],[6,.4,.1,.85,.2,.32],[3,.15,.04,.6,.2,.36]]),e.blooms(n,[[2.6,1.2,.3,.7],[-2.4,1.05,.34,.65]],i=>e.dots(i,6,.12,null,.075))}],hawo:[n=>[n.rungs("#236b45","#f4f8ee",13,.3),n.rungs("#2f7f54","#ffffff",13,.3),n.flat("#fff")],(n,e)=>e.rosette(n,e.leaf(1.05,.25,-.45,.7,.3),[[10,.98,.2,1],[9,.62,.14,1],[6,.28,.08,.95],[3,.08,.02,.8]])],opun:[n=>[Cn(n),In(n),n.three("#ff8a2e","#ffd23f","#fff0a0")],(n,e)=>e.opuntia(n)],agave:[n=>[n.bands([["#f2edb8",1],["#5fa79a",5],["#f2edb8",1]]),n.bands([["#f7f3c8",1],["#7cbfb0",5],["#f7f3c8",1]]),n.flat("#fff")],(n,e)=>e.rosette(n,e.leaf(1.4,.42,.25,.5,.42),[[8,1.1,.16,1,.25],[8,.75,.14,1,.25],[5,.4,.08,.95,.25],[3,.1,.02,.85,.25]])],sene:[xr,(n,e)=>e.pearls(n)],litho:[n=>[Cn(n),In(n),n.three("#ffd84a","#ffffff","#ffffff")],(n,e)=>e.stones(n)],sedum:[n=>[n.three("#4fa56a","#8fd07a","#f0876a"),n.three("#62b67a","#a8dd8a","#ff9f7f"),n.flat("#fff")],(n,e)=>{let t=e.bean(.095,.15,.07);e.bush(n,{n:15,len:[.95,.5],tilt:[.03,1],r:.045,joints:6,per:5,geo:t,lt:.8,s:[1.15,.85],off:.04}),e.vines(n,{n:5,len:[1.1,.8],geo:t,per:5,s:[1,.8]})}],euph:[n=>[Cn(n),In(n),n.flat("#ff5a6a")],(n,e)=>e.candle(n)],basil:[nh,(n,e)=>e.bush(n,{n:11,len:[1.35,.7],tilt:[.03,.65],r:.035,joints:5,per:4,geo:e.leaf(.52,.38,.8,.3,.75),lt:1,s:[1,.85],from:1})],mint:[n=>[n.veined("#2f9a5a","#57c07a","#b9ecc4",8),n.veined("#42ad6c","#76d392","#d0f4d6",8),n.flat("#b9a5f0")],(n,e)=>e.bush(n,{n:13,len:[1.6,.7],tilt:[.03,.75],r:.03,joints:7,per:4,geo:e.leaf(.36,.24,.4,.1,.7),lt:1.05,s:[1.1,.8]})],rosem:[n=>[n.leaf("#3f7a5c","#6aa684","#8fc2a2"),n.leaf("#528d6e","#80b897","#a5d0b4"),n.three("#6f8ce8","#9db2ff","#d0dbff")],(n,e)=>{e.bush(n,{n:13,len:[1.8,.8],tilt:[.03,.7],r:.03,wood:1,joints:9,per:9,geo:e.leaf(.27,.05,.2,.1,.7),lt:.8,s:[1,.8]}),e.blooms(n,e.spread(10,1.45,.8,.6),t=>e.open(t,{geo:e.leaf(.12,.09,.2,.1,.9),n:5}),.9)}],pars:[nh,(n,e)=>e.stalks(n,{n:17,len:[1.35,.45],tilt:[.03,.8],size:[1,.8],r:.022,head:t=>e.fan(t,e.ivy(.4),5,1)})],lemon:[da,(n,e)=>e.tree(n,{h:.75,r:.08,crown:t=>{e.bush(t,{n:11,len:[1.15,.75],tilt:[.05,1.2],r:.03,wood:1,joints:5,per:4,geo:e.leaf(.46,.24,.4,.1,.75),lt:1,s:[1,.9]}),e.fruits(t,7,.16,"#ffd62e",[1,1.25,1],.8)}})],mandar:[da,(n,e)=>e.tree(n,{h:.75,r:.08,crown:t=>{e.bush(t,{n:11,len:[1.15,.75],tilt:[.05,1.2],r:.03,wood:1,joints:5,per:4,geo:e.leaf(.44,.22,.4,.1,.75),lt:1,s:[1,.9]}),e.fruits(t,9,.16,"#ff8a1f",[1,.88,1],.8)}})],pomeg:[n=>[Cn(n),In(n),n.three("#e8371f","#ff5a35","#ff8a5a")],(n,e)=>e.tree(n,{h:.7,r:.08,crown:t=>{e.bush(t,{n:12,len:[1.2,.75],tilt:[.05,1.15],r:.03,wood:1,joints:6,per:4,geo:e.leaf(.38,.15,.3,.1,.75),lt:.95,s:[1,.9]}),e.fruits(t,5,.2,"#d92b3a",[1,1,1],.78,1)}})],olive:[n=>[n.leaf("#6b8f6a","#9dba8f","#c3d6b0"),n.leaf("#86a681","#b7cfa8","#d8e6c8"),n.flat("#fff")],(n,e)=>e.tree(n,{h:.9,r:.1,crown:t=>{e.bush(t,{n:13,len:[1.15,.8],tilt:[.05,1.2],r:.025,wood:1,joints:6,per:5,geo:e.leaf(.36,.1,.15,.1,.8),lt:.85,s:[1,.9]}),e.fruits(t,10,.075,"#4a3a5e",[1,1.3,1],.8)}})],laurel:[da,(n,e)=>e.tree(n,{h:.85,r:.07,crown:t=>e.bush(t,{n:14,len:[1.05,.75],tilt:[.03,1.35],r:.025,wood:1,joints:5,per:5,geo:e.leaf(.42,.18,.2,.1,.8),lt:.9,s:[1,.9]})})],coffee:[n=>[n.leaf("#0f4d2f","#1f7446","#66ad7c"),n.leaf("#195f3c","#2d8c56","#83c596"),n.flat("#fff")],(n,e)=>{e.bush(n,{n:7,len:[1.75,.9],tilt:[.03,.55],r:.04,wood:1,joints:7,per:2,geo:e.leaf(.72,.32,.55,.14,.75),lt:1.1,s:[1,.8],from:1}),e.fruits(n,14,.075,"#d4232f",[1,1.15,1],.55,0,.85)}],avoc:[n=>[Cn(n),n.leaf("#3a9d5a","#7acb7f","#d0efb8"),n.flat("#fff")],(n,e)=>{e.mesh(e.sph,e.std("#a8713f",{roughness:.7}),n,0,.08,0).scale.set(.24,.28,.24),e.bush(n,{n:2,len:[1.9,1.3],tilt:[.02,.14],r:.045,joints:7,per:2,geo:e.leaf(.88,.38,.6,.12,.75),lt:1.15,s:[1,.75],from:3})}],chili:[n=>[Cn(n),In(n),n.flat("#fff")],(n,e)=>{e.bush(n,{n:10,len:[1.45,.75],tilt:[.04,.75],r:.035,joints:6,per:3,geo:e.leaf(.42,.22,.4,.1,.7),lt:1.05,s:[1,.85],from:1}),e.peppers(n,13)}],tomato:[n=>[Cn(n),In(n),n.flat("#fff")],(n,e)=>{e.fronds(n,{n:11,len:[1.75,.8],tilt:[.04,.75],bend:.06,r:.035,geo:e.leaf(.36,.22,.4,.1,.7),per:3,open:1.1,s:[1.1,.8],from:1,joints:6}),e.fruits(n,9,.15,"#ee3a2c",[1,.92,1],.62,0,.9)}],straw:[n=>[Cn(n),In(n),n.three("#fff","#fff","#fff")],(n,e)=>{e.stalks(n,{n:13,len:[.9,.35],tilt:[.08,.85],size:[1,.85],r:.025,head:t=>e.fan(t,e.leaf(.46,.38,.3,.1,.95),3,.95)}),e.berries(n,6),e.blooms(n,e.spread(4,.95,.7,.45),t=>e.open(t,{geo:e.leaf(.18,.19,.1,.06,1.1),n:5,eye:"#ffd23f",er:.06}))}]};function Ep({mesh:n,std:e,leafGeo:t,chain:i,blades:s,solids:r,A:a,B:o,P:l,stemM:c,cactM:h,sph:f,smallSph:u,geos:d,push:m}){let y=new We,p=new tn;y.add(p);let g=([w,C,L,T,I,U,F=0])=>(y.rotation.set(0,0,0),w==="z"?(y.rotation.z=C,p.position.set(0,L,T)):(y.rotation.y=C,p.position.set(0,T,L)),p.rotation.set(I,0,F),p.scale.setScalar(U),y.updateMatrixWorld(!0),p.matrixWorld.clone()),v=(w,C,L,T)=>{T.length&&m(w,C,L,T.map(g))},A=(w,C,L,T)=>{let I=new hi(C,L,T.length);return I.castShadow=I.receiveShadow=!0,T.forEach((U,F)=>I.setMatrixAt(F,g(U))),I.frustumCulled=!1,w.add(I),I},S=(w,C)=>d[w]||=C(),P=(w,C,L,T,I=.8)=>S("l"+[w,C,L,T,I],()=>t(w,C,L,T,I,...w>.75?[6,12]:w>.3?[4,7]:[2,5])),b=e("#8c6242",{roughness:.9}),_=e("#6f8a4a",{roughness:.8}),E=(w,C,L)=>{let T=new ei(w.map(oe=>new me(...oe))),I=new xs(T),U=I.attributes.position,F=I.attributes.uv;I.computeBoundingBox();let{min:V,max:Q}=I.boundingBox;for(let oe=0;oe<U.count;oe++){let B=U.getX(oe),j=U.getY(oe);F.setXY(oe,(B-V.x)/(Q.x-V.x),(j-V.y)/(Q.y-V.y)),U.setXYZ(oe,B*C,j*C,(L*Math.abs(B)+.16*j*j)*C)}return I.computeVertexNormals(),I},G=(w,C,L,T,I,U=b)=>n(new vi(I*.8,I,T,12),U,w,C,T/2,L),N={mesh:n,std:e,sph:f,leaf:P,monstera:w=>S("mon"+w,()=>{let C=[];for(let T=0;T<=42;T++){let I=T/42,U=.52*Math.pow(On(nn*Math.pow(I*.97+.02,.62)),.75),F=I*7%1,V=I>.16&&I<.9&&F>.62&&F<.92;C.push([V?U*.42:U,I-(V?.03:0)])}return E([[0,.06],...C,...C.slice().reverse().map(([T,I])=>[-T,I])],w,.16)}),ivy:w=>S("ivy"+w,()=>E([[0,0],[.12,-.1],[.46,-.02],[.3,.2],[.52,.52],[.2,.5],[0,1],[-.2,.5],[-.52,.52],[-.3,.2],[-.46,-.02],[-.12,-.1]],w,.14)),round:w=>S("rnd"+w,()=>E(Array.from({length:48},(C,L)=>{let T=-nn/2+(L+.5)/48*Tn,I=.5+.035*An(L*nn/2.4),U=Math.abs(T+nn/2)<.25||Math.abs(T-nn*1.5)<.25?.35:1;return[An(T)*I*U,.5+On(T)*I*U]}),w*1.35,.3)),bean:(w,C,L)=>S("bean"+w+C,()=>{let T=new Ui(1,10,8),I=T.attributes.position;for(let F=0;F<I.count;F++){let V=I.getY(F),Q=.72+.28*V;I.setXYZ(F,I.getX(F)*w*Q,(V+1)*C,I.getZ(F)*L+.05*(V+1)*(V+1)*C)}let U=T.attributes.uv;for(let F=0;F<I.count;F++)U.setXY(F,.5+I.getX(F)/w*.5,I.getY(F)/C/2);return T.computeVertexNormals(),T}),rosette(w,C,L){L.forEach(([T,I,U,F,V=.4,Q=0],oe)=>{for(let B of[0,1]){let j=[];for(let ue=B;ue<T;ue+=2)j.push(["y",ue/T*Tn+oe*.7+.35+ue%3*.06,U,0,0,F*(1-ue%3*.05)]);if(!j.length)continue;let ce=A(w,C,B?a:o,j);ce.position.y=Q,s.push({I:ce,list:j,tilt:I,dr:V,ph:oe*2+B})}})},fan(w,C,L,T,I=a){v(w,C,I,Array.from({length:L},(U,F)=>["y",F/L*Tn+.3,.02,0,T+F%2*.12,1-F%3*.06]))},fanFlat(w,C,L){for(let T=0;T<L;T++)for(let I of[-1,1]){let U=[["y",I*nn/2+(T%2-.5)*.35,.04+T*.035,0,0,1-T*.035]];s.push({I:A(w,C,T%2?a:o,U),list:U,tilt:.1+T*.13,dr:.4,ph:T+I})}},stalks(w,{geo:C,n:L,len:T,tilt:I,size:U,r:F=.04,y:V=0,head:Q}){for(let oe=0;oe<L;oe++){let B=L>1?oe/(L-1):0,j=oe*sn+.4,ce=Hn(...T,B)*(1+(oe%3-1)*.05),ue=i(w,{n:5,len:ce,r:F,yaw:j,tilt:Hn(...I,Math.sqrt(B)),bend:.035,droop:An(j)>.8?.07:.2,phase:oe*1.7});ue.J[0].position.set(0,V,V?0:.06+B*.12);let fe=Hn(...U,B);if(Q){let Ee=new We;Ee.scale.setScalar(fe),ue.tip.add(Ee),Q(Ee);continue}let Le=n(C,oe%3===1?o:a,ue.tip);Le.scale.setScalar(fe),ue.leaf=Le,ue.leafDroop=.75,ue.lt=.25+B*.35;let Ve=Math.atan2(On(j),An(j));Le.rotation.y=-(Ve>nn/2?Ve-nn:Ve<-nn/2?Ve+nn:Ve)*.75}},bush(w,{n:C,len:L,tilt:T,r:I,joints:U,per:F,geo:V,lt:Q,s:oe,from:B=0,wood:j,y:ce=0,off:ue=0}){for(let fe=0;fe<C;fe++){let Le=C>1?fe/(C-1):0,Ve=i(w,{n:U,len:Hn(...L,Le)*(1+(fe%3-1)*.06),r:I,yaw:fe*sn+.3,tilt:Hn(...T,Math.sqrt(Le)),bend:.03,droop:An(fe*sn+.3)>.8?.05:.13,phase:fe*1.3,mat:j?b:null});ce&&(Ve.J[0].position.y=ce);for(let Ee=B;Ee<U;Ee++){let Je=Hn(...oe,Ee/U),qe=[],se=[];for(let pe=0;pe<F;pe++)(pe%2?se:qe).push(["y",pe/F*Tn+Ee*(F===2?nn/2:sn),ue,L[0]/U*(pe/F),Q+pe%3*.1-Ee/U*.3,Je]);let Se=Ee%2?[a,o]:[o,a];v(Ve.J[Ee],V,Se[0],qe),v(Ve.J[Ee],V,Se[1],se)}v(Ve.tip,V,o,[0,1,2].map(Ee=>["y",Ee*2.1+fe,ue*.5,0,.35+Ee*.12,oe[1]*.85]))}},fronds(w,{n:C,len:L,tilt:T,bend:I,r:U=.03,geo:F,per:V,open:Q,s:oe,from:B,joints:j}){for(let ce=0;ce<C;ce++){let ue=ce/(C-1),fe=i(w,{n:j,len:Hn(...L,ue),r:U,yaw:ce*sn+.5,tilt:Hn(...T,Math.sqrt(ue)),bend:I*(1+ue*.3),droop:.09,phase:ce*1.6}),Le=Hn(...L,ue)/j;fe.J[0].position.z=.05;for(let Ve=B;Ve<j;Ve++){let Ee=[],Je=Hn(...oe,(Ve-B)/(j-B));for(let qe=0;qe<V/2;qe++)for(let se of[-1,1])Ee.push(["y",0,0,Le*qe/(V/2),0,Je*(Ve===B?.8:1),-se*(Q-Ve/j*.3)]);V%2&&Ee.push(["y",0,0,0,.8,Je]),v(fe.J[Ve],F,(ce+Ve)%2?a:o,Ee)}v(fe.tip,F,o,[["y",0,0,0,.1,oe[1]]])}},vines(w,{n:C,len:L,geo:T,per:I,s:U,yaws:F,end:V,start:Q=.35,bend:oe=.34,chainOnly:B,all:j}){let ce=[];for(let ue=0;ue<C;ue++){let fe=C>1?ue/(C-1):0,Le=F?F[ue]:j?ue*sn:.95+(Tn-1.9)*fe,Ve=Hn(...L,ue*.618%1),Ee=8,Je=i(w,{n:Ee,len:Ve,r:.022,yaw:Le,tilt:j?Q+ue%5*.13:1.15,bend:j?oe*(.5+ue%3*.22):.42,droop:.02,phase:ue*1.4});j||(Je.stop=4,Je.J[0].position.set(0,.06,.74));for(let qe=0;qe<Ee;qe++){let se=Hn(...U||[1,1],qe/Ee);B?v(Je.J[qe],T,qe%2?a:o,[["y",0,0,0,0,.8]]):v(Je.J[qe],T,(ue+qe)%2?a:o,Array.from({length:I},(Se,pe)=>["y",pe*nn+qe*1.9,.01,Ve/Ee*pe/Eo(1,I),I>3?.9:1.1,se]))}V?.(Je.tip),ce.push(Je.tip)}return ce},trunk:(w,C,L,T,I)=>G(w,C,L,T,I),tree(w,{x:C=0,z:L=0,h:T,r:I,crown:U}){let F=i(w,{n:3,len:T,r:I*1.15,yaw:0,tilt:0,bend:.01,droop:.02,phase:C*5,mat:b});F.J[0].position.set(C,0,L),U(F.tip)},braid(w,C){for(let L=0;L<3;L++){let T=Array.from({length:16},(I,U)=>{let F=U/15,V=F*Tn*1.6+L*Tn/3,Q=.13-F*.03;return new z(An(V)*Q,F*C,On(V)*Q)});n(new Mi(new yi(T),40,.085,10),b,w)}},cane(w,C,L,T){let I=i(w,{n:6,len:T,r:.085,yaw:0,tilt:0,bend:.004,droop:.02,phase:C*9}),U=P(.75,.13,.7,.15,.5);I.J[0].position.set(C,0,L);let F=e("#d8c98a",{roughness:.7});I.J.forEach((V,Q)=>{Q&&(n(new zs(.08,.016,8,20),F,V,0,0,0).rotation.x=nn/2),Q>2&&v(V,U,Q%2?a:o,[0,1].map(oe=>["y",oe*nn+Q*1.4,.05,.1,.75,.8]))}),v(I.tip,U,a,[0,1,2,3,4].map(V=>["y",V*Tn/5,.02,0,.5+V%2*.3,1]))},bonsai(w){let C=new yi([[0,0,0],[.22,.35,.05],[-.1,.75,0],[.18,1.15,.02],[.05,1.5,0]].map(L=>new z(...L)));n(new Mi(C,40,.12,12),b,w),n(f,b,w,0,.04,0).scale.set(.26,.12,.24);for(let[L,T,I,U]of[[.05,1.68,0,.52],[-.62,1,.1,.46],[.7,1.12,.05,.46],[-.3,1.4,-.25,.36]]){let F=C.getPoint(Mp(1,T/1.7));n(new Mi(new ea(F,new z(L,T-.05,I)),6,.05,8),b,w);let V=new We;V.position.set(L,T,I),w.add(V);let Q=P(.2,.13,.3,.08,.8);for(let B of[a,o]){let j=[];for(let ce=B===a?0:1;ce<90;ce+=2){let ue=1-ce/90*1.15,fe=ce*sn,Le=Math.sqrt(Eo(0,1-ue*ue));j.push(["y",fe,Le*U,ue*U*.42,Eo(.15,1.45-ue*1.2),1])}v(V,Q,B,j)}n(f,c,V).scale.set(U*.92,U*.36,U*.92),s.push({sway:V,ph:L*4,tilt:0,dr:.2})}},conifer(w){G(w,0,0,2.2,.06);let C=P(.17,.04,.1,.1,.7);for(let L=0;L<6;L++){let T=.35+L*.34,I=1.05-L*.16;for(let U=0;U<6;U++){let F=i(w,{n:4,len:I,r:.028,yaw:U/6*Tn+L*.5,tilt:1.25,bend:.03,droop:.07,phase:U+L});F.J[0].position.y=T,F.J.forEach((V,Q)=>v(V,C,(U+Q)%2?a:o,Array.from({length:12},(oe,B)=>["y",B*sn,.01,I/4*B/12,.85,1.15-Q*.1]))),v(F.tip,C,o,[0,1,2,3].map(V=>["y",V*1.6,0,0,.4,1]))}}v(w,C,o,Array.from({length:14},(L,T)=>["y",T*sn,.01,1.95+T*.025,.7,1.2]))},spread:(w,C,L,T)=>Array.from({length:w},(I,U)=>{let F=w>1?U/(w-1):0;return[U*sn,Hn(C,L,F),T*Math.sqrt(F),1-U%3*.07]}),blooms(w,C,L,T=1,I){C.forEach(([U,F,V,Q],oe)=>{let B=i(w,{n:6,len:F,r:.032,yaw:U,tilt:V,bend:.015,droop:.12,phase:oe*1.9+1}),j=new We;if(j.scale.setScalar(Q),B.tip.add(j),T&&(B.head=j,B.headYaw=-U*1+W(U)*.55,B.hx=-.12),L(j),I)for(let ce=0;ce<5;ce++)v(B.J[ce],I,ce%2?a:o,[0,1,2].map(ue=>["y",ue*2.1+ce*.8,.02,ue*.08,.95,1]))})},open(w,{geo:C,n:L,r:T=.02,tilt:I=.12,z:U=0,eye:F,er:V,twice:Q}){v(w,C,l,Array.from({length:L},(oe,B)=>["z",B/L*Tn+(U?nn/L:0),T,U+B%2*.012,I,1])),Q&&v(w,C,l,Array.from({length:5},(oe,B)=>["z",B/5*Tn+.4,.01,.05,I+.45,.72])),F&&n(f,Y(F),w,0,0,U+.03).scale.set(V,V,V*.8)},up(w,C,L,T){for(let[I,U,F,V]of L)v(w,C,l,Array.from({length:I},(Q,oe)=>["y",oe/I*Tn+U*3,F,0,U,V]));T&&n(f,Y(T),w,0,.03,0).scale.set(.09,.06,.09)},rosy(w,C){let L=new We;L.rotation.x=nn/2-.25,L.scale.setScalar(C),w.add(L),N.up(L,P(.36,.36,-.7,.25,.95),[[6,1.25,.05,1],[5,.85,.05,.9],[4,.45,.03,.75],[3,.15,.02,.6]])},pom(w,C,L){let T=[];for(let I=0;I<46;I++){let U=I/46;T.push(["z",I*sn,.02+.05*U,.12*(1-U),Hn(1.45,.05,U),L*Hn(.55,1,U)])}v(w,C,l,T)},ball(w,C,L,T,I=5){let U=S("floret"+I,()=>{let oe=[],B=[],j=[],ce=t(1,.85,.25,.05,1.05,2,4),ue=ce.attributes.position,fe=ce.attributes.uv;for(let Ve=0;Ve<I;Ve++){let Ee=An(Ve/I*Tn),Je=On(Ve/I*Tn),qe=oe.length/3;for(let se=0;se<ue.count;se++){let Se=ue.getX(se)*.5,pe=ue.getY(se)*.5;oe.push(Se*Ee-pe*Je,Se*Je+pe*Ee,ue.getZ(se)*.5),B.push(fe.getX(se),fe.getY(se))}for(let se of ce.index.array)j.push(se+qe)}let Le=new hn;return Le.setAttribute("position",new bt(oe,3)),Le.setAttribute("uv",new bt(B,2)),Le.setIndex(j),Le.computeVertexNormals(),Le}),F=[],V=new tn,Q=new z;for(let oe=0;oe<L;oe++){let B=1-(oe+.5)/L*1.65,j=oe*sn,ce=Math.sqrt(1-B*B);Q.set(An(j)*ce,B,On(j)*ce),V.position.copy(Q).multiplyScalar(C),V.position.y+=C*.5,V.lookAt(V.position.x+Q.x,V.position.y+Q.y,V.position.z+Q.z),V.rotateZ(oe),V.scale.setScalar(T*1.5),V.updateMatrix(),F.push(V.matrix.clone())}m(w,U,l,F),n(f,c,w,0,C*.4,0).scale.setScalar(C*.8)},spathe(w,C,L,T,I){let U=P(C,L,.25,.22,.5),F=n(U,l,w,0,-.12,-.03);F.rotation.x=-.05;let V=n(f,Y(T),w,0,.13,.09);V.scale.set(.05,.2,.05),V.rotation.x=I*.3},funnel(w){let C=S("funnel",()=>{let L=new $n(1,1,28,10),T=L.attributes.position;for(let I=0;I<T.count;I++){let U=T.getX(I)+.5,F=T.getY(I)+.5,V=U*Tn*1.05,Q=(1+An(V))/2,oe=.06+.32*Math.pow(F,1.7),B=.62*F-Q*.28*F*F+(1-Q)*.24*F*F;T.setXYZ(I,On(V)*oe,B,An(V)*oe-(1-Q)*.12*F*F)}return L.computeVertexNormals(),L});n(C,l,w,0,-.1,0),n(f,Y("#ffce3a"),w,0,.24,.02).scale.set(.045,.22,.045)},crane(w){let C=n(f,e("#4c8f6a",{roughness:.5}),w,.28,.02,.05);C.scale.set(.5,.075,.075),C.rotation.z=.12;let L=P(.68,.2,.1,.3,.7);v(w,L,l,[-1.05,-.55,-.1,.3].map((I,U)=>["z",I,.02,.03*U,.1,1-U%2*.1]));let T=e("#3456d8",{roughness:.4,side:bn});v(w,P(.52,.1,.1,.3,.7),T,[-.85,-.3].map(I=>["z",I,.02,.12,.1,1]))},pistil(w,C,L){n(f,Y("#ffe9b0"),w,0,.02,C*.5).scale.set(.025,.025,C*.5),v(w,u,Y(L),Array.from({length:12},(I,U)=>["z",U*sn,.045,C*.55+U*C*.035,0,.024]))},stamens(w,C,L,T){v(w,u,Y(T),Array.from({length:C},(U,F)=>["z",F/C*Tn,.1,L,0,.035]));let I=S("stam"+L,()=>{let U=new vi(.008,.008,L,5);return U.rotateX(nn/2),U.translate(0,0,L/2),U});v(w,I,Y("#e9f2c0"),Array.from({length:C},(U,F)=>["z",F/C*Tn,.07,0,0,1]))},cup(w,C){let L=S("cup",()=>{let T=new _s([[.05,0],[.09,.08],[.12,.17],[.17,.23]].map(I=>new me(...I)),24);return T.rotateX(nn/2),T});n(L,e(C,{side:bn,roughness:.55}),w,0,0,.02)},disc:(w,C,L)=>{n(f,Y(L),w,0,0,.07).scale.set(C,C,C*.5)},dots(w,C,L,T,I=.045){v(w,u,T?Y(T):l,Array.from({length:C},(U,F)=>["z",F*sn,L*Math.sqrt(F/C),.08,0,I]))},spikes(w,C,{geo:L,h:T,r:I,n:U,s:F}){N.blooms(w,C,V=>{v(V,L,l,Array.from({length:U},(oe,B)=>{let j=B/U;return["y",B*sn,I*(1-j*.5),-T*.55+j*T,Hn(1.25,.35,j),F*(1-j*.35)]})),n(f,c,V,0,-T*.08,0,!1).scale.set(I*.9,T*.5,I*.9)},0)},drops(w,C,L){for(let T=0;T<C;T++){let I=T/(C-1),U=i(w,{n:6,len:1.55-I*.5,r:.02,yaw:T*sn+.2,tilt:.2+I*.45,bend:.32,droop:.03,phase:T}),F=new We;F.scale.setScalar(1.05),U.tip.add(F),L(F)}},fruits(w,C,L,T,I,U,F,V=0){let Q=e(T,{roughness:.42}),oe=e("#4d7a35");for(let B=0;B<C;B++){let j=B*sn+.3,ce=(B+.5)/C,ue=V?.35+ce*1:.15+ce*.75,fe=On(j)*U,Le=An(j)*U*(V?.95:1),Ve=n(f,Q,w,fe*(1-ce*.25),ue,Le*(1-ce*.25));Ve.scale.set(L*I[0],L*I[1],L*I[2]),L>.1&&n(F?new Qi(.07,.1,6,1,!0):u,F?Q:oe,w,Ve.position.x,ue+(F?-L*1.15:L*I[1]*.97),Ve.position.z).scale.setScalar(F?1:.035)}},peppers(w,C){let L=new Fs(.055,.24,6,10),T=L.attributes.position;for(let F=0;F<T.count;F++){let V=(T.getY(F)+.175)/.35;T.setX(F,T.getX(F)*(.35+V*.75)+.05*(1-V)*(1-V)),T.setZ(F,T.getZ(F)*(.35+V*.75))}L.computeVertexNormals();let I=[e("#e8291f",{roughness:.3}),e("#ff9a1f",{roughness:.3})],U=e("#3f8a3c");for(let F=0;F<C;F++){let V=F*sn+.2,Q=(F+.5)/C,oe=.78-Q*.3,B=.4+Q*.95;n(L,I[F%4===3?1:0],w,On(V)*oe,B,An(V)*oe),n(u,U,w,On(V)*oe,B+.18,An(V)*oe).scale.set(.05,.035,.05)}},berries(w,C){let L=new Ui(1,18,14),T=L.attributes.position;for(let V=0;V<T.count;V++){let Q=T.getY(V),oe=.75+.35*Q-.1*Q*Q;T.setX(V,T.getX(V)*oe),T.setZ(V,T.getZ(V)*oe)}L.computeVertexNormals();let I=e("#ee2c3c",{roughness:.4}),U=e("#ffe08a"),F=P(.12,.07,.8,.1,.7);for(let V=0;V<C;V++){let Q=[.95,1.5,2.6,-.95,-1.6,3.6][V],oe=i(w,{n:6,len:1.25,r:.018,yaw:Q,tilt:.55,bend:.34,droop:.01,phase:V}),B=new We;B.rotation.x=nn-.55-.34*5,oe.tip.add(B),n(L,I,B,0,-.16,0).scale.set(.15,.19,.15),v(B,u,U,Array.from({length:22},(ce,ue)=>{let fe=ue/22;return["y",ue*sn,.15*Math.sqrt(1-(fe*1.7-.85)**2)*(1.02-fe*.55),-.02-fe*.27,0,.011]})),v(B,F,a,Array.from({length:6},(ce,ue)=>["y",ue/6*Tn,.01,.02,1.35,1]))}},opuntia(w){let C=S("pad",()=>{let Q=new Ui(1,26,20),oe=Q.attributes.position;for(let B=0;B<oe.count;B++){let j=oe.getY(B);oe.setXYZ(B,oe.getX(B)*.38*(1+j*.16),(j+1)*.5,oe.getZ(B)*.13)}return Q.computeVertexNormals(),Q}),L=e("#fff3cf"),T=S("thorn",()=>new Qi(.01,.1,4));r.push(w);let I=(Q,oe,B,j,ce,ue,fe,Le)=>{let Ve=new We;Ve.position.set(oe,B,j),Ve.rotation.set(0,ue,ce),Ve.scale.setScalar(fe),Q.add(Ve),n(C,h,Ve);let Ee=[],Je=new tn;for(let qe=0;qe<44;qe++){let se=qe%2?1:-1,Se=qe*.618%1*1.5-.75,pe=qe*.382%1*1.6-.8,He=Eo(0,1-Se*Se-pe*pe);Je.position.set(Se*.38*(1+pe*.16),(pe+1)*.5,se*.13*Math.sqrt(He)),Je.rotation.set(se*nn/2+vr(-.4,.4),0,vr(-.4,.4)),Je.updateMatrix(),Ee.push(Je.matrix.clone())}if(m(Ve,T,L,Ee),Le){let qe=new We;qe.position.y=.98,Ve.add(qe),N.up(qe,P(.24,.17,.4,.1,.9),[[7,.55,.02,1],[5,.2,.02,.8]],"#f0702e")}return Ve},U=I(w,0,-.02,0,0,.1,1.15),F=I(U,-.27,.72,0,.62,.3,.82),V=I(U,.25,.8,0,-.5,-.3,.8,1);I(U,0,.96,.02,.05,.5,.74,1),I(F,-.12,.9,0,.35,0,.72,1),I(V,.22,.7,0,-.75,.4,.62),I(w,.42,-.03,.15,-.35,-.4,.62)},pearls(w){let C=h;for(let L=0;L<17;L++){let T=1+(Tn-2)*L/16,I=1+L*.618%1*.65,U=i(w,{n:7,len:I,r:.012,yaw:T,tilt:1.25,bend:.5,droop:.02,phase:L});U.stop=3,U.J[0].position.set(0,.07,.76),U.J.forEach((F,V)=>v(F,u,C,[0,1,2].map(Q=>["y",(V*3+Q)*sn,.055,I/7*Q/3,0,.062])))}v(w,u,C,Array.from({length:170},(L,T)=>{let I=Math.sqrt(T/170)*.88;return["y",T*sn,I,.1+(1-I*I)*.12+T%3*.035,0,.075]})),r.push(null)},stones(w){let C=S("stone",()=>{let I=new Ui(1,26,18,0,nn),U=I.attributes.position;for(let F=0;F<U.count;F++){let V=U.getY(F);U.setY(F,V>.35?.35+(V-.35)*.35:V)}return I.computeVertexNormals(),I}),L=[["#b9a07c","#7d5f48"],["#a7b08a","#66704f"],["#c79a86","#8a5648"],["#9fb0a0","#5c7466"]];[[0,.05,.42,0],[-.52,.22,.31,1],[.5,.28,.33,2],[-.3,-.45,.3,3],[.36,-.42,.32,1],[.03,.62,.25,3],[-.7,-.18,.2,2],[.76,-.08,.2,0]].forEach(([I,U,F,V],Q)=>{let oe=new We;oe.position.set(I,.1+F*.25,U),oe.rotation.y=Q*1.1,w.add(oe);let B=e(L[V][0],{roughness:.75}),j=e(L[V][1],{roughness:.8});for(let ce of[0,1]){let ue=new We;ue.rotation.y=ce*nn,oe.add(ue),n(C,B,ue,0,0,F*.05).scale.set(F,F*1.1,F*.85),v(ue,u,j,Array.from({length:12},(fe,Le)=>{let Ve=Le*sn,Ee=Math.sqrt(Le/12);return["y",0,F*(.42+An(Ve)*Ee*.28),F*.575,0,F*.055,0].map((Je,qe)=>qe===1?On(Ve)*Ee*.9:Je)}))}if(Q===0||Q===2){let ce=new We;ce.position.y=F*.6,ce.rotation.x=-nn/2+.75,oe.rotation.y=0,oe.add(ce),N.open(ce,{geo:P(.36,.075,.2,.1,.8),n:22,eye:"#ffd23f",er:.08})}});let T=[e("#d8cbb5"),e("#a89c8c"),e("#efe6d6")];for(let I=0;I<40;I++){let U=.35+Math.sqrt(I/40)*.5;n(u,T[I%3],w,On(I*sn)*U,.07,An(I*sn)*U,!1).scale.set(.06,.04,.055)}},candle(w){r.push(w);let C=(I,U)=>{let F=new Fs(I,U,10,48,1),V=F.attributes.position;for(let Q=0;Q<V.count;Q++){let oe=Math.atan2(V.getZ(Q),V.getX(Q)),B=1-.34*Math.abs(On(oe*2));V.setX(Q,V.getX(Q)*B),V.setZ(Q,V.getZ(Q)*B)}return F.computeVertexNormals(),F},L=e("#6d4630"),T=P(.24,.13,.4,.1,.85);for(let[I,U,F,V]of[[0,0,2.1,.23],[-.4,.1,1.5,.18],[.4,.05,1.25,.18],[.12,.42,.75,.15],[-.2,-.35,1.75,.17]]){n(C(V,F-V*2),h,w,I,F/2,U);let Q=[];for(let j=0;j<4;j++)for(let ce=.2;ce<F-.1;ce+=.17)Q.push(["y",j*nn/2,V*.98,ce,nn/2,.9]);A(w,S("thorn2",()=>new Qi(.014,.1,5)),L,Q).position.set(I,0,U),A(w,T,o,Array.from({length:8},(j,ce)=>["y",ce*sn,V*.55,F-.12-ce%3*.1,.75,1])).position.set(I,0,U)}}},X={},Y=w=>X[w]||=e(w,{roughness:.7}),W=w=>{let C=Math.atan2(On(w),An(w));return Eo(-1,Mp(1,C))};return N}var{sin:Xe,cos:jt,PI:st,min:Ei,max:wi,random:bs,sqrt:ih,asin:Kv,exp:ni}=Math,Pn=n=>new vt(n),ze=(n,e)=>n+bs()*(e-n),To=n=>n*n*(3-2*n),ii=(n,e=0,t=1)=>Ei(t,wi(e,n)),jv={morning:{wall:"#f0bd9c",top:"#f7a884",bot:"#fff0cf",hill:"#a9c98a",wood:"#c98552",hemi:"#fff1e2",gnd:"#d9a98a",key:"#ffd9a8",ki:2.5,hi:1.25,env:.4},day:{wall:"#86bfcb",top:"#49b2ea",bot:"#dff5fb",hill:"#8ccf7e",wood:"#c07c4b",hemi:"#ffffff",gnd:"#b7c9b8",key:"#fff3da",ki:2.5,hi:1.15,env:.42},evening:{wall:"#e79a8d",top:"#5b3f86",bot:"#ff9f6b",hill:"#7c6a78",wood:"#a05f40",hemi:"#ffd0c0",gnd:"#8a5a62",key:"#ffa877",ki:2.3,hi:1,env:.3},night:{wall:"#34447c",top:"#0b1433",bot:"#3a4f92",hill:"#24365f",wood:"#5c4560",hemi:"#8fa4ea",gnd:"#2b2d55",key:"#b9c8ff",ki:1.25,hi:.85,env:.14}};function Ti(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"),n,e);let s=new rr(i);return s.colorSpace=Nn,s.anisotropy=4,s}var mi=(n,e,t)=>Ti(256,256,(i,s,r)=>{let a=i.createLinearGradient(0,r,0,0);a.addColorStop(0,n),a.addColorStop(1,e),i.fillStyle=a,i.fillRect(0,0,s,r),i.strokeStyle=t,i.lineCap="round",i.lineWidth=8,i.beginPath(),i.moveTo(s/2,r),i.lineTo(s/2,14),i.stroke(),i.lineWidth=4;for(let o=0;o<6;o++)for(let l of[-1,1]){let c=r*(.9-o*.14);i.beginPath(),i.moveTo(s/2,c),i.quadraticCurveTo(s/2+l*50,c-18,s/2+l*112,c-62),i.stroke()}}),Qv=()=>Ti(512,256,(n,e,t)=>{n.fillStyle="#fff",n.fillRect(0,0,e,t);for(let i=0;i<60;i++){let s=bs()*t;n.strokeStyle=`rgba(90,45,20,${ze(.04,.16)})`,n.lineWidth=ze(1,4),n.beginPath(),n.moveTo(0,s),n.bezierCurveTo(e*.3,s+ze(-9,9),e*.6,s+ze(-9,9),e,s),n.stroke()}}),ey=()=>Ti(128,128,(n,e)=>{let t=n.createRadialGradient(e/2,e/2,0,e/2,e/2,e/2);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.3,"rgba(255,255,255,.45)"),t.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=t,n.fillRect(0,0,e,e)}),pa=(n,e,t,i)=>{n.beginPath();for(let s=0;s<10;s++){let r=s%2?i*.45:i,a=-st/2+s*st/5;n[s?"lineTo":"moveTo"](e+jt(a)*r,t+Xe(a)*r)}n.fill()},sh=(n,e,t,i,s)=>{n.save(),n.translate(e,t),n.rotate(s),n.beginPath(),n.moveTo(0,i),n.quadraticCurveTo(-i,0,0,-i),n.quadraticCurveTo(i,0,0,i),n.fill(),n.restore()},Ro=(n,e,t,i)=>{n.beginPath(),n.arc(e,t,i,0,7),n.fill()},Ss=(n,e,t)=>()=>Ti(1024,288,(i,s,r)=>{i.fillStyle=n,i.fillRect(0,0,s,r),t(i,s,r),e&&(i.fillStyle=e,i.fillRect(0,0,s,72))}),Ao={dots:{tex:Ss("#f07f98","#fff3e2",(n,e)=>{n.fillStyle="#fff3e2";for(let t=0;t<4;t++)for(let i=0;i<16;i++)Ro(n,(i+t%2/2)*e/16+1,100+t*52,12)})},stripes:{tex:Ss("#fff3e2","#2f9c8d",(n,e,t)=>{n.fillStyle="#5fc2b3";for(let i=0;i<16;i++)n.fillRect((i+.25)*e/16,0,e/32,t)})},melon:{tex:Ss("#8fd468","#ff6168",(n,e,t)=>{n.strokeStyle="#4c9f43",n.lineWidth=15,n.lineJoin="round";for(let i=0;i<12;i++){n.beginPath();for(let s=60,r=0;s<=t;s+=22,r++)n.lineTo((i+.5)*e/12+(r%2?9:-9),s);n.stroke()}n.fillStyle="#fff6e0",n.fillRect(0,70,e,14)})},rainbow:{tex:Ss("#fff",null,(n,e,t)=>["#ff6f6f","#ff9d4d","#ffd84f","#6fd08a","#5fb4f5","#a78bf0"].forEach((i,s)=>{n.fillStyle=i,n.fillRect(0,s*t/6,e,t/6+1)}))},orn:{tex:Ss("#cf6c42","#8f3b26",(n,e,t)=>{n.fillStyle="#f6dcae",n.fillRect(0,76,e,6),n.fillRect(0,226,e,6);for(let i=0;i<24;i++){let s=(i+.5)*e/24;for(let[r,a]of[[36,17],[256,17]])n.fillStyle="#f6dcae",n.beginPath(),n.moveTo(s,r-a),n.lineTo(s+a,r),n.lineTo(s,r+a),n.lineTo(s-a,r),n.fill(),n.fillStyle="#8f3b26",n.fillRect(s-2,r-9,4,18),n.fillRect(s-9,r-2,18,4)}})},marble:{rough:.18,tex:Ss("#f5f2ee","#e6bd62",(n,e,t)=>{for(let i=0;i<22;i++){n.strokeStyle=`rgba(120,122,140,${ze(.18,.42)})`,n.lineWidth=ze(1.5,7);let s=ze(10,e-210),r=ze(40,t-60);n.beginPath(),n.moveTo(s,r);for(let a=0;a<5;a++)s+=ze(16,40),r+=ze(4,26),n.lineTo(s,r);n.stroke()}})},stars:{tex:Ss("#8f7be0","#5f4bb8",(n,e)=>{n.fillStyle="#ffe27a";for(let t=0;t<34;t++)pa(n,16+t*(e-32)/33,100+[0,95,45,150,20,120,70][t%7],8+t%3*5)})},bee:{tex:Ss("#ffd254","#3a2a22",(n,e)=>{n.strokeStyle="#f2a51f",n.lineWidth=6;let t=26,i=e/24,s=39;for(let r=0;r<7;r++)for(let a=0;a<=24;a++){let o=(a+r%2/2)*i,l=78+r*s;n.beginPath();for(let c=0;c<6;c++){let h=st/6+c*st/3;n[c?"lineTo":"moveTo"](o+jt(h)*t*.95,l+Xe(h)*t)}n.closePath(),n.stroke(),(a*5+r*3)%11===0&&(n.fillStyle="#f2a51f",n.fill())}for(let[r,a]of[[190,130],[330,220],[500,140],[690,210],[840,130]]){n.fillStyle="rgba(255,255,255,.95)";for(let o of[-7,8])n.beginPath(),n.ellipse(r+o,a-15,8,13,o*.04,0,7),n.fill();n.save(),n.beginPath(),n.ellipse(r,a,21,14,0,0,7),n.clip(),n.fillStyle="#ffb91f",n.fillRect(r-22,a-15,44,30),n.fillStyle="#33241d";for(let o of[-21,-7,6])n.fillRect(r+o,a-15,7,30);n.restore()}})},crystal:{rough:.07,glow:.32,tex:Ss("#8fe4ff",null,(n,e,t)=>{let i=["#c9f6ff","#8fe6ff","#6fc6ff","#a9b6ff","#d3bcff","#e9fbff","#7fd8f5"],r=e/16,a=t/4,o=0;for(let l=0;l<4;l++)for(let c=-1;c<=16;c++)for(let h of[0,1]){let f=(c+l%2/2)*r,u=l*a;n.fillStyle=i[((c+16)%16*3+l*5+h*2+o++%1)%i.length],n.beginPath(),h?(n.moveTo(f,u+a),n.lineTo(f+r,u+a),n.lineTo(f+r/2,u)):(n.moveTo(f+r/2,u),n.lineTo(f+r*1.5,u),n.lineTo(f+r,u+a)),n.fill(),n.strokeStyle="rgba(255,255,255,.75)",n.lineWidth=2.5,n.stroke()}})},gold:{rough:.24,metal:.8,color:"#ffc94f"}},rh=n=>()=>{let e=Ti(256,256,(t,i,s)=>{t.fillStyle="#e9e9e9",t.fillRect(0,0,i,s),n(t,i,s)});return e.wrapS=e.wrapT=sr,e.repeat.set(1.1,1.1),e},Wu={wflowers:rh(n=>{for(let[e,t,i]of[[64,64,"#ffd3dc"],[192,192,"#fff"]]){n.fillStyle=i;for(let s=0;s<6;s++)Ro(n,e+jt(s*st/3)*22,t+Xe(s*st/3)*22,14);n.fillStyle="#ffcf5a",Ro(n,e,t,12)}}),wstripes:rh((n,e,t)=>{n.fillStyle="#fff",n.fillRect(0,0,64,t),n.fillRect(128,0,64,t)}),wleaves:rh(n=>{n.fillStyle="#9fcfa2",sh(n,64,70,40,.6),sh(n,192,198,40,-.6),n.fillStyle="#fff",sh(n,192,66,24,-.5),sh(n,64,194,24,.5)}),wstars:rh(n=>{n.fillStyle="#ffe58f",pa(n,64,64,30),pa(n,192,192,30),n.fillStyle="#fff",pa(n,192,64,15),pa(n,64,192,15)})},Xu=(n="z")=>Ti(128,128,e=>{e.fillStyle="#fff",e.font="900 104px system-ui,sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText(n,64,58)});function Vn(n,e,t,i,s=.8,r=8,a=14){let o=new $n(1,1,r,a),l=o.attributes.position;for(let c=0;c<l.count;c++){let h=l.getX(c)*2,f=l.getY(c)+.5,u=e*.5*Math.pow(Xe(st*Math.pow(f,s)),.8)+.004,d=t*f,m=t?n*Xe(d)/t:n*f,y=t?n*(1-jt(d))/t:0;l.setXYZ(c,h*u,m,y+i*h*h*u-.03*(1-Math.abs(h)))}return o.computeVertexNormals(),o}function ty(){let n=new ei;return n.moveTo(0,-.5),n.bezierCurveTo(-.9,.05,-.5,.65,0,.25),n.bezierCurveTo(.5,.65,.9,.05,0,-.5),n}function ny(){let n=new ei;for(let e=0;e<10;e++){let t=e%2?.24:.52,i=st/2+e*st/5;n[e?"lineTo":"moveTo"](jt(i)*t,Xe(i)*t)}return n}var qu=(n,e,t,i)=>(n.moveTo(-e,t),n.lineTo(-e,i),n.absarc(0,i,e,st,0,!0),n.lineTo(e,t),n.lineTo(-e,t),n);function dS(n,{calm:e=!1}={}){let t=new Jc({canvas:n,antialias:!0,alpha:!0,powerPreference:"low-power"});t.setPixelRatio(Ei(devicePixelRatio||1,2)),t.shadowMap.enabled=!0,t.shadowMap.type=hr,t.toneMapping=ho;let i=e?0:1,s=new Ns,r=new Un(30,1,.1,120),a=new ca(t);s.environment=a.fromScene(new th,.04).texture,a.dispose();let o=(D,q={})=>new es({color:D,roughness:.6,...q}),l=(D,q,te,Z=0,ee=0,ie=0,de=!0)=>{let Ge=new cn(D,q);return Ge.position.set(Z,ee,ie),Ge.castShadow=de,Ge.receiveShadow=de,te?.add(Ge),Ge},c=new Ui(1,24,18),h=new Ui(1,10,8),f=ey(),u=(D,q,te,Z,ee=!0)=>{let ie=new Va(new Kr({map:D,color:q,transparent:!0,depthWrite:!1,blending:ee?fr:Ws}));return ie.scale.setScalar(te),Z?.add(ie),ie},d=new ia("#fff","#ccc",1);s.add(d);let m=new sa("#fff",2);m.position.set(-4,8,7),m.target.position.set(0,1.5,0),s.add(m,m.target),m.castShadow=!0,m.shadow.mapSize.set(1024,1024),m.shadow.radius=5,m.shadow.bias=-6e-4,m.shadow.normalBias=.03,Object.assign(m.shadow.camera,{left:-4,right:4,top:5,bottom:-3,near:1,far:22});let y=new cr("#ffc27a",0,9,1.6);y.position.set(2.2,3.2,2.6),s.add(y);let p=new We;s.add(p);let g=o("#fff",{roughness:.95}),v=o("#fff",{map:Qv(),roughness:.55}),A=o("#ffffff",{roughness:.45}),S=new ei;S.moveTo(-30,-25),S.lineTo(30,-25),S.lineTo(30,30),S.lineTo(-30,30),S.lineTo(-30,-25);let P=1.72,b=.3,_=3.15;S.holes.push(qu(new Bs,P,b,_)),l(new xs(S,40),g,p,0,0,-2).castShadow=!1;let E=qu(new ei,P+.17,b-.02,_);E.holes.push(qu(new Bs,P,b+.02,_)),l(new or(E,{depth:.32,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:2,curveSegments:40}),A,p,0,0,-2.12),l(new ui(P*2+.8,.16,.7),A,p,0,b-.06,-1.8),v.map.wrapS=v.map.wrapT=sr,v.map.repeat.set(5,1),l(new ui(50,.3,5),v,p,0,-.15,.3);let G=o("#fff",{roughness:.8});l(new ui(49.6,24,4.6),G,p,0,-12.3,.2);let N=new We;p.add(N);let X={a:{value:Pn("#fff")},b:{value:Pn("#fff")}};l(new $n(40,22),new Si({uniforms:X,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform vec3 a,b;varying vec2 v;void main(){gl_FragColor=vec4(mix(b,a,smoothstep(.36,.66,v.y)),1.);
#include <colorspace_fragment>
}`}),N,0,3,-14,!1);let Y=o("#fff",{roughness:1}),W=o("#fff",{roughness:1});l(c,W,N,-3.4,-3.6,-11.5,!1).scale.set(6,4.6,1.5),l(c,Y,N,3.2,-4.2,-10,!1).scale.set(6,4.7,1.5);let w=new We;s.add(w);{l(new ui(12,.2,2.5),v,w,0,-.1,0);let D=o("#e9d5ad",{roughness:.9});for(let q of[-1,1])for(let te of[-.9,.9]){let Z=l(new vi(.035,.035,12,8),D,w,q,5.8,te);Z.name="rope",Z.userData.x=q}}w.visible=!1;let C=o("#fff",{roughness:1});for(let[D,q,te,Z]of[[1.2,.1,-9,.55],[2.1,.35,-9.2,.75],[-2.3,.55,-10.5,.6]])for(let ee=0;ee<3;ee++)l(new Qi((.62-ee*.14)*Z,.8*Z,12),C,N,D,q+ee*.42*Z,te,!1);let L=new We;N.add(L),l(c,new Jn({color:"#ffd45e",toneMapped:!1}),L,0,0,0,!1).scale.setScalar(.62);let T=u(f,"#ffcf70",4.2,L);T.material.opacity=.65;let I=new We;N.add(I);let U=new Jn({color:"#fff0c2",toneMapped:!1});l(c,U,I,0,0,0,!1).scale.setScalar(.52);for(let[D,q,te]of[[-.16,.12,.12],[.14,-.1,.16],[.16,.24,.08]])l(c,new Jn({color:"#e6d39c",toneMapped:!1}),I,D,q,.45,!1).scale.set(te,te,.04);u(f,"#aebfff",3.4,I).material.opacity=.5;let F=o("#fff",{roughness:1,transparent:!0}),V=[];for(let[D,q,te,Z]of[[-1.4,4.6,-8,.8],[2.2,3.7,-9,1],[-3.6,3.2,-10,1.1]]){let ee=new We;for(let[ie,de,Ge]of[[-.7,0,.42],[-.2,.2,.58],[.42,.1,.48],[.85,-.04,.32]])l(c,F,ee,ie,de,0,!1).scale.set(Ge,Ge*.85,Ge*.7);ee.position.set(D,q,te),ee.scale.setScalar(Z),ee.userData.x=D,V.push(ee),N.add(ee)}let Q=(D,q,te,Z)=>{let ee=new Float32Array(D*3);for(let Ge=0;Ge<D;Ge++)ee.set(q(),Ge*3);let ie=new hn;ie.setAttribute("position",new Qn(ee,3));let de=new qa(ie,new jr({map:f,color:"#fff",size:te,transparent:!0,opacity:Z,depthWrite:!1}));return de.frustumCulled=!1,N.add(de),de},oe=[Q(45,()=>[ze(-5,5),ze(1.6,8),-13],.26,1),Q(45,()=>[ze(-5,5),ze(1.6,8),-13],.2,1)],B=new cn(new $n(3.4,1.0625),new Jn({transparent:!0,depthWrite:!1,side:bn,toneMapped:!1}));B.visible=!1,N.add(B);let j={wait:7,t:-1,dir:1,y:3};function ce(D,q){if(!_t.festive||!i||ke){B.visible=!1,j.t=-1,j.wait=wi(j.wait,5);return}if(j.t<0){if((j.wait-=D)>0)return;B.material.map||(B.material.map=vp(),B.material.needsUpdate=!0),j.t=0,j.dir*=-1,j.y=ze(2.7,3.3),B.visible=!0}j.t+=D;let te=j.t/13,Z=j.dir,ee=5.6;if(te>=1){B.visible=!1,j.t=-1,j.wait=ze(30,60);return}B.position.set(Z*ee*(te*2-1),j.y+Xe(te*st)*.75+Xe(j.t*2.2)*.05,-10.6),B.scale.x=Z,B.rotation.z=Z*(jt(te*st)*.16+Xe(j.t*2.2)*.02);let ie=Math.floor(j.t*13)%_r,de=B.material;de.map.offset.set(ie%2/2,1-(Math.floor(ie/2)+1)/(_r/2)),de.color.set(q?"#b9c4ee":"#ffffff")}let ue=Q(150,()=>[ze(-3.5,3.5),ze(0,6),ze(-7,-3)],.15,.95),fe=new We;p.add(fe);let Le=["#ff4d4d","#ffc928","#3fd07f","#4aa3ff"].map(D=>new es({color:D,emissive:D,emissiveIntensity:1,roughness:.3})),Ve=new $n(1,1),Ee=["#ff3b3b","#ffb81c","#2fe07a","#3d9bff"].map(D=>new Jn({map:f,color:D,transparent:!0,depthWrite:!1,toneMapped:!1,blending:fr})),Je=Ee.map(()=>new Jn({map:f,color:"#fff3d8",transparent:!0,depthWrite:!1,toneMapped:!1,blending:fr})),qe=[[],[],[],[]];{let D=[];for(let Z=0;Z<17;Z++){let ee=Z/16,ie=_-1.1,de=st*P,Ge=2*ie+de,Wt=ee*Ge,an=P+.13,Rt,on;if(Wt<ie)Rt=-an,on=1.1+Wt;else if(Wt<ie+de){let at=st-(Wt-ie)/de*st;Rt=jt(at)*an,on=_+Xe(at)*an}else Rt=an,on=_-(Wt-ie-de);D.push(new z(Rt,on,-1.68)),l(h,Le[Z%4],fe,Rt,on-.1,-1.62,!1).scale.set(.08,.112,.08),qe[Z%4].push([Rt,on-.1])}l(new Mi(new yi(D),90,.014,6),o("#2b5a40"),fe,0,0,0,!1);let te=new tn;qe.forEach((Z,ee)=>[[Ee[ee],1.15,-1.5],[Je[ee],.2,-1.46]].forEach(([ie,de,Ge])=>{let Wt=new hi(Ve,ie,Z.length);Z.forEach(([an,Rt],on)=>{te.position.set(an,Rt,Ge),te.scale.setScalar(de),te.updateMatrix(),Wt.setMatrixAt(on,te.matrix)}),Wt.renderOrder=1,fe.add(Wt)}))}let se=bp({canvasTex:Ti,leafTex:mi,dot:Ro}),Se={},pe=[[0,0],[.58,0],[.66,.04],[.7,.12],[.92,1.12],[1.02,1.14],[1.07,1.2],[1.08,1.42],[1.04,1.5],[.96,1.5],[.92,1.44],[.9,1.3]].map(D=>new me(...D)),He=new _s(new Os(pe).getPoints(70),56);{let D=He.attributes.position,q=He.attributes.uv;for(let te=0;te<D.count;te++)q.setY(te,ii(D.getY(te)/1.5))}let we=(D,q)=>{let te=new _s(new Os(D.map(ie=>new me(...ie))).getPoints(70),72);q&&xt(te,q);let Z=te.attributes.position,ee=te.attributes.uv;for(let ie=0;ie<Z.count;ie++)ee.setY(ie,ii(Z.getY(ie)/1.5));te.computeVertexNormals();{let ie=te.attributes.normal,de=71;for(let Ge=0;Ge<de;Ge++){let Wt=72*de+Ge,an=ie.getX(Ge)+ie.getX(Wt),Rt=ie.getY(Ge)+ie.getY(Wt),on=ie.getZ(Ge)+ie.getZ(Wt),Me=Math.hypot(an,Rt,on)||1;ie.setXYZ(Ge,an/Me,Rt/Me,on/Me),ie.setXYZ(Wt,an/Me,Rt/Me,on/Me)}}return te},xt=(D,q)=>{let te=D.attributes.position;for(let Z=0;Z<te.count;Z++){let ee=te.getX(Z),ie=te.getZ(Z),de=q(Math.atan2(ee,ie));te.setX(Z,ee*de),te.setZ(Z,ie*de)}return D},Qe=D=>1/Math.pow(Math.pow(Math.abs(jt(D)),7)+Math.pow(Math.abs(Xe(D)),7),1/7),Lt=D=>{let q=((D+st/6)%(st/3)+st/3)%(st/3)-st/6;return .93/jt(q)},Bt=(D,q=.06)=>[[D+q*.6,1.2],[D+q,1.42],[D+q*.5,1.5],[D-.06,1.5],[D-.1,1.44],[D-.12,1.3]],Ht={classic:()=>({g:He,face:[.64,.835,.2,.82]}),round:()=>({g:we([[0,0],[.45,0],[.62,.03],[.98,.32],[1.13,.72],[1.04,1.1],[.95,1.25],[1,1.4],[1,1.5],[.92,1.5],[.88,1.42],[.86,1.3]]),face:[.7,1.13,0,1.12],soil:.9}),square:()=>({g:we([[0,0],[.7,0],[.78,.03],[.8,.12],[.9,1.08],[.92,1.16],[.98,1.2],[1,1.42],[.97,1.5],[.88,1.5],[.85,1.42],[.84,1.3]],Qe),face:[.62,.86,.1,30],soil:.86,map:Qe}),cup:()=>({g:we([[0,0],[.72,0],[.84,.04],[.9,.16],[.94,.6],[.96,1.1],[.97,1.4],[.96,1.5],[.9,1.5],[.88,1.42],[.87,1.3]]),face:[.72,.945,.03,.94],soil:.89,add:(D,q)=>{let te=l(new zs(.33,.09,14,36),D,q,1.12,.78,0);te.scale.y=1.12}}),tall:()=>({g:we([[0,0],[.56,0],[.64,.03],[.67,.12],[.75,1.1],[.76,1.18],[.81,1.22],[.83,1.42],[.81,1.5],[.74,1.5],[.71,1.42],[.7,1.3]]),face:[.68,.7,.08,.7],soil:.72}),hex:()=>({g:we([[0,0],[.62,0],[.72,.03],[.76,.12],[.98,1.06],[1.02,1.14],[1.08,1.2],[1.1,1.42],[1.06,1.5],[.97,1.5],[.94,1.42],[.92,1.3]],Lt),face:[.62,.84,.22,6],soil:.93,map:Lt}),qvevri:()=>({g:we([[0,0],[.28,0],[.42,.05],[.8,.42],[1.07,.85],[1.08,1.05],[.95,1.24],[.94,1.32],[1.04,1.4],[1.03,1.5],[.92,1.5],[.88,1.42],[.86,1.3]]),face:[.83,1.075,.12,1.06],soil:.9}),legs:()=>({g:we([[0,.4],[.4,.4],[.68,.44],[.93,.66],[1,.95],[1,1.2],[1.01,1.42],[.98,1.5],[.91,1.5],[.88,1.42],[.87,1.3]]),face:[.93,1.01,.03,1],soil:.9,add:(D,q)=>{let te=o("#c08a55",{roughness:.6});for(let Z=0;Z<4;Z++){let ee=st/4+Z*st/2;l(new vi(.085,.05,.62,14),te,q,Xe(ee)*.68,.29,jt(ee)*.68).rotation.set(jt(ee)*-.16,0,Xe(ee)*.16)}}})},k={},un=D=>k[D]||=Ht[Ht[D]?D:"classic"](),Dt={},Jt=D=>{let q=un(D);return q.map?Dt[D]||=xt(c.clone(),q.map):c},Re={},Qt=(D,q)=>Re[q]||=D[q].tex?D[q].tex():D[q]();function rt(D,q){let te=Ao[q];return D.map=te?.tex?Qt(Ao,q):null,D.roughness=te?.rough??.38,D.metalness=te?.metal??0,D.emissiveMap=te?.glow?D.map:null,D.emissive.set(te?.glow?"#ffffff":"#000000"),D.emissiveIntensity=te?.glow||0,D.needsUpdate=!0,te?te.color||"#ffffff":q}let lt=.82,R=D=>lt-ih(wi(.01,lt*lt-D*D)),x=o("#2a1c1a",{roughness:.22}),J=new Jn({color:"#fff"}),ge=new Jn({color:"#ff8f8f",transparent:!0,opacity:.55,depthWrite:!1}),he=o("#ff7d7d",{roughness:.5}),Ae=(D,q,te,Z=0)=>(D.position.set(q,te,-R(q)+Z),D.rotation.y=Kv(q/lt),D),Ce=(D,q=.03)=>l(new Mi(new yi(D.map(([te,Z])=>new z(te,Z,-R(te)+.02))),20,q,8),x,null,0,0,0,!1),re=(D,q,te,Z)=>Ce([[D-te,q],[D-te*.55,q+Z*.75],[D,q+Z],[D+te*.55,q+Z*.75],[D+te,q]]),le=D=>{let q=new ei;q.moveTo(-.17,0),q.quadraticCurveTo(0,.035,.17,0),q.bezierCurveTo(.16,-.25,-.16,-.25,-.17,0),l(new xs(q,20),x,D,0,-.07,.035,!1);let te=new ei;te.absellipse(0,-.145,.085,.045,0,st*2),l(new xs(te,20),he,D,0,-.07,.04,!1)},Te=(D,q,te)=>Ti(64,64,(Z,ee,ie)=>{let de=Z.createLinearGradient(0,ie,0,0);de.addColorStop(0,D),de.addColorStop(.5,q),de.addColorStop(1,te),Z.fillStyle=de,Z.fillRect(0,0,ee,ie)}),Ye=(D,q,te)=>Ti(128,512,(Z,ee,ie)=>{Z.fillStyle=D,Z.fillRect(0,0,ee,ie);for(let de=0;de<ie;de+=26){Z.strokeStyle=q,Z.lineWidth=ze(5,13),Z.beginPath(),Z.moveTo(0,de+ze(-6,6));for(let Ge=0;Ge<=ee;Ge+=16)Z.lineTo(Ge,de+ze(-9,9));Z.stroke()}Z.fillStyle=te,Z.fillRect(0,0,17,ie),Z.fillRect(ee-17,0,17,ie)}),O=(D,q)=>Ti(128,256,(te,Z,ee)=>{let ie=te.createLinearGradient(0,ee,0,0);ie.addColorStop(0,q),ie.addColorStop(1,D),te.fillStyle=ie,te.fillRect(0,0,Z,ee),te.fillStyle="rgba(255,255,255,.55)";for(let de=0;de<40;de++)te.beginPath(),te.ellipse(ze(8,Z-8),ze(0,ee),2.5,6,0,0,7),te.fill()}),ae={leafy:()=>[mi("#1f7f48","#3fb767","#8fdc95"),mi("#2f9a55","#6fd07a","#c4f2b4"),Te("#ff7fa6","#ffc2d3","#fff0f4")],snake:()=>[Ye("#2f8f57","#1c5f3c","#e8dc7a"),Ye("#3da867","#237247","#f2e78c"),be("leafy")[2]],aloe:()=>[O("#4fb58d","#a5e0bd"),O("#6cc9a0","#c1edd0"),be("leafy")[2]],orchid:()=>[mi("#1f7a48","#3da863","#6fc98a"),mi("#2a8d53","#55bb74","#8fdc9f"),Te("#c02f93","#ee8fd2","#fff2fb")],rose:()=>[mi("#1c6b40","#2f9455","#74c58b"),mi("#247a49","#3fa964","#8bd49d"),Te("#a80f2f","#e02a4b","#ff6f84")],tulip:()=>[mi("#2c8f5c","#5dbb7c","#9adbb0"),mi("#3a9d68","#74c98e","#b0e6c0"),Te("#ffc93f","#ff6a3d","#f0353f")]},_e={},be=D=>_e[D]||=wo[D]?wo[D][0](se):ae[ae[D]?D:"leafy"](),De=(D,q,te)=>Ti(256,256,(Z,ee,ie)=>{let de=Z.createLinearGradient(0,ie,0,0);de.addColorStop(0,D),de.addColorStop(.5,q),de.addColorStop(1,te),Z.fillStyle=de,Z.fillRect(0,0,ee,ie),Z.strokeStyle="rgba(255,255,255,.6)",Z.lineWidth=5,Z.beginPath(),Z.moveTo(ee/2,ie),Z.lineTo(ee/2,14),Z.stroke(),Z.lineWidth=2.5;for(let Ge=0;Ge<6;Ge++)for(let Wt of[-1,1]){let an=ie*(.9-Ge*.14);Z.beginPath(),Z.moveTo(ee/2,an),Z.quadraticCurveTo(ee/2+Wt*50,an-18,ee/2+Wt*112,an-62),Z.stroke()}Z.fillStyle="#fff";for(let Ge=0;Ge<46;Ge++)Ge%5?Ro(Z,ze(0,ee),ze(0,ie),ze(1,3)):pa(Z,ze(20,ee-20),ze(10,ie-10),ze(6,11))}),Ue={sakura:{a:()=>mi("#dc4f86","#ff9dc0","#ffd9e6"),b:()=>mi("#f27fa9","#ffc4d8","#ffffff"),petal:"#ffc0da",cact:"#f58bb2",stem:"#a8607a",glow:.16},golden:{a:()=>mi("#d18c0c","#ffd75a","#fff6c8"),b:()=>mi("#e8a823","#ffe88f","#ffffff"),petal:"#ffdb70",cact:"#f5b930",stem:"#c98f1d",metal:.35,rough:.26,glow:.3},galaxy:{a:()=>De("#3a1b9c","#5b45f0","#2fc8f5"),b:()=>De("#7a1fb0","#d048e8","#ff8fd0"),petal:"#c9a6ff",cact:"#7657f0",stem:"#6a4fe0",rough:.3,glow:.55,hue:1}},ut={},xe=new $n(3.6,3),Et=new so(.86,1.02,48),je=new Jn({color:"#fff3c4",transparent:!0,opacity:.9,depthWrite:!1}),Fe=()=>_t.sel,wt=new Gt,fn=new Gt,si=new Gt,ma=new vi(.92,1,1.05,9);ma.translate(0,.5,0);let Js=new We,$s=new tn;Js.add($s);function Ks(){let D=new We,q=new We;D.add(q);let te=new lr({color:"#ee7b48",roughness:.38,clearcoat:.5,clearcoatRoughness:.3}),Z=new We;q.add(Z);let ee=o("#4a2c1d",{roughness:1}),ie=l(c,ee,q,0,1.3,0);ie.scale.set(.93,.14,.93);for(let ve=0;ve<16;ve++){let tt=ze(0,7),$e=ze(.35,.82),ft=ze(.03,.07);l(h,ee,q,jt(tt)*$e,1.41-$e*$e*.06,Xe(tt)*$e,!1).scale.set(ft,ft*.7,ft)}let de,Ge={},Wt=[],an=[],Rt="";function on(ve){Rt=ve;let tt=un(ve),[$e,ft,ct,ot]=tt.face;Z.clear(),l(tt.g,te,Z),tt.add?.(te,Z),ie.geometry=Jt(ve);let mt=tt.soil||.93;ie.scale.set(mt,.14,mt),de&&q.remove(de),de=new We,de.position.set(0,$e,ft),de.rotation.x=ct,q.add(de),Wt=[],an=[],lt=ot;let nt=(Ne,ht,Vt,St,Pt)=>{let kt=new We;Ae(kt,ht,Vt),Pt&&l(c,o("#fff",{roughness:.25}),kt,0,0,0,!1).scale.set(St*1.55,St*1.55,.05);let ye=new We;kt.add(ye),l(c,x,ye,0,0,Pt?.04:0,!1).scale.set(St,St*1.12,.06),l(c,J,ye,St*.32,St*.42,.055+(Pt?.04:0),!1).scale.set(St*.3,St*.3,.02),l(c,J,ye,-St*.3,-St*.35,.055+(Pt?.04:0),!1).scale.set(St*.14,St*.14,.015),Wt.push(ye),an.push(kt),Ne.add(kt)},Xt=Ne=>{for(let ht of[-1,1]){let Vt=l(new $a(.1,24),ge,null,0,0,0,!1);Vt.scale.set(1.25,.8,1),Ne.add(Ae(Vt,ht*.5,-.13,.02))}},Ct=Ne=>{let ht=new We;return Ne(ht),ht.visible=!1,de.add(ht),ht};Ge={ok:Ct(Ne=>{nt(Ne,-.29,.06,.088),nt(Ne,.29,.06,.088),Ne.add(re(0,-.09,.12,-.09)),Xt(Ne)}),happy:Ct(Ne=>{Ne.add(re(-.29,.02,.1,.11),re(.29,.02,.1,.11)),le(Ne),Xt(Ne)}),thirsty:Ct(Ne=>{nt(Ne,-.29,.03,.08),nt(Ne,.29,.03,.08),Ne.add(re(0,-.22,.13,.09),Ce([[-.4,.16],[-.3,.22],[-.2,.25]],.024),Ce([[.4,.16],[.3,.22],[.2,.25]],.024))}),wet:Ct(Ne=>{nt(Ne,-.29,.06,.07,1),nt(Ne,.29,.06,.07,1),Ne.add(Ce([[-.17,-.17],[-.1,-.12],[-.03,-.18],[.04,-.12],[.11,-.18],[.17,-.13]]))}),sleep:Ct(Ne=>{Ne.add(re(-.29,.06,.1,-.07),re(.29,.06,.1,-.07)),l(c,x,Ne,0,-.13,.02,!1).scale.set(.045,.055,.03),Xt(Ne)})}}let Me=l(c,o("#8fdcff",{roughness:.1,transparent:!0,opacity:.9}),q,.72,.98,.72,!1);Me.scale.set(.05,.075,.05);let at=o("#3c8f4e"),Rn=Pn("#a78b45"),As=Pn("#3c8f4e"),ri=()=>{let ve=o("#fff",{map:be("leafy")[0],side:bn,roughness:.48});return ve.userData.base=Pn("#ffffff"),ve},Mn=ri(),ai=ri(),Ri=ri(),lh=[],Rs=o("#49b06a",{roughness:.65});Rs.userData.base=Pn("#49b06a");let ef=[],tf=[],Uo=[],Op=ve=>{let tt=new Map,$e=ve.userData.batch=[];for(let[ft,ct,ot,mt]of Uo){let nt=ct.uuid+ot.uuid;tt.has(nt)||tt.set(nt,{geo:ct,m:ot,n:0,parts:[]});let Xt=tt.get(nt);Xt.parts.push([ft,mt]),Xt.n+=mt.length}for(let{geo:ft,m:ct,n:ot,parts:mt}of tt.values()){let nt=new hi(ft,ct,ot);nt.castShadow=nt.receiveShadow=!0,nt.frustumCulled=!1,ve.add(nt),$e.push([nt,mt])}Uo=[]},Bp=ve=>{ve.updateWorldMatrix(!0,!0),wt.copy(ve.matrixWorld).invert();for(let[tt,$e]of ve.userData.batch){let ft=0,ct=tt.instanceMatrix.array;for(let[ot,mt]of $e){fn.multiplyMatrices(wt,ot.matrixWorld);for(let nt of mt)si.multiplyMatrices(fn,nt).toArray(ct,16*ft++)}tt.instanceMatrix.needsUpdate=!0}};function wr(ve,{n:tt=6,len:$e=1.2,r:ft=.045,yaw:ct=0,tilt:ot=.1,bend:mt=.06,droop:nt=.2,phase:Xt=0,mat:Ct=null}){let Ne=new We;Ne.rotation.y=ct,ve.add(Ne);let ht=Ne,Vt=[],St=$e/tt;for(let ye=0;ye<tt;ye++){let Ot=new We;ye&&(Ot.position.y=St),ht.add(Ot);let Dn=ft*(1-ye/tt*.45);Uo.push([Ot,ma,Ct||at,[new Gt().makeScale(Dn,St,Dn)]]),Vt.push(Ot),ht=Ot}let Pt=new We;Pt.position.y=St,ht.add(Pt);let kt={J:Vt,tip:Pt,tilt:ot,bend:mt,droop:nt,phase:Xt};return ef.push(kt),kt}let os={},ls={};os.leafy=ve=>{let tt=Vn(1.25,1.12,.55,.16),$e=Vn(1.1,.98,.6,.16);[[0,.02,1.55,1],[2.2,.1,1.4,0],[4.1,.1,1.42,1],[1.15,.32,1.12,0],[5.15,.32,1.1,0],[3.2,.3,1.2,1],[.25,.55,.78,1],[2.9,.55,.8,0],[1.75,.6,.72,1],[4.6,.58,.74,0]].forEach(([ct,ot,mt,nt],Xt)=>{let Ct=wr(ve,{len:mt,yaw:ct,tilt:ot,bend:.035,droop:jt(ct)>.8?.07:.2,phase:Xt*1.7});Ct.J[0].position.set(0,0,.12);let Ne=l(mt>1.2?tt:$e,nt?Mn:ai,Ct.tip);Ne.rotation.x=.25,Ne.scale.setScalar(mt<.85?.82:1),Ct.leaf=Ne,Ct.leafDroop=.75;let ht=Math.atan2(Xe(ct),jt(ct));Ne.rotation.y=-(ht>st/2?ht-st:ht<-st/2?ht+st:ht)*.8})},os.flower=ve=>{let tt=Vn(.56,.3,-.5,.12,.62),$e=Vn(.8,.4,.7,.18),ft=o("#f7b52c",{roughness:.8}),ct=o("#d98a17",{roughness:.9}),ot=(mt,nt,Xt,Ct,Ne,ht)=>{let Vt=wr(ve,{n:8,len:nt,r:.05,yaw:mt,tilt:Ct,bend:.015,droop:.13,phase:Ne}),St=new We;St.scale.setScalar(Xt),Vt.tip.add(St),Vt.head=St,Vt.headYaw=-mt;for(let Pt=0;Pt<2;Pt++)for(let kt=0;kt<12;kt++){let ye=new We;ye.rotation.z=(kt+Pt*.5)/12*st*2;let Ot=l(tt,Ri,ye,0,.17,Pt*-.05);Ot.rotation.x=.12+Pt*-.12,St.add(ye)}l(c,ft,St,0,0,.05).scale.set(.25,.25,.13);for(let Pt=0;Pt<26;Pt++){let kt=.21*ih(Pt/26),ye=Pt*2.4;l(h,ct,St,jt(ye)*kt,Xe(ye)*kt,.05+.13*ih(wi(0,1-kt*kt/.0625)),!1).scale.setScalar(.02)}ht.forEach(([Pt,kt])=>{let ye=new We;ye.rotation.y=kt,Vt.J[Pt].add(ye);let Ot=l($e,ai,ye);Ot.rotation.x=.85,(Vt.side||=[]).push(Ot)})};ot(0,2.05,1.15,.02,0,[[1,1.6],[2,-1.6],[4,1.2]]),ot(2,1.35,.72,.3,2,[[1,0]]),ot(-2,1.1,.62,.36,4,[[1,0]])},os.cactus=ve=>{let ct=l(((Ne,ht,Vt)=>{let St=new Fs(Ne,ht,14,72,1),Pt=St.attributes.position;for(let kt=0;kt<Pt.count;kt++){let ye=Pt.getX(kt),Ot=Pt.getZ(kt),Dn=Math.atan2(Ot,ye),Vo=1+.075*jt(Dn*Vt);Pt.setX(kt,ye*Vo),Pt.setZ(kt,Ot*Vo)}return St.computeVertexNormals(),St})(.56,1.166,10),Rs,ve,0,.995,0);ct.name="b";let ot=o("#fff6da",{roughness:.5}),mt=new hi(new Qi(.016,.19,5),ot,210),nt=new tn,Xt=0;for(let Ne=0;Ne<10;Ne++)for(let ht=0;ht<7;ht++)for(let Vt of[-.35,0,.35]){let St=Ne/10*st*2,Pt=.2+ht*.25,kt=1.95-.56*.7+.02,ye=(Pt>kt?ih(wi(.02,.56*.56-(Pt-kt)**2)):.56)*1.07;nt.position.set(jt(St)*ye,Pt,Xe(St)*ye),nt.lookAt(jt(St+Vt)*9,Pt+(Pt>kt?6:.8),Xe(St+Vt)*9),nt.rotateX(st/2),nt.updateMatrix(),mt.setMatrixAt(Xt++,nt.matrix)}ve.add(mt);for(let[Ne,ht,Vt]of[[-1,.72,.62],[1,1.02,.5]]){let St=new yi([[Ne*.35,ht,0],[Ne*.8,ht,.02],[Ne*.98,ht+.2,.03],[Ne*.99,ht+Vt,.03]].map(Pt=>new z(...Pt)));l(new Mi(St,24,.19,16),Rs,ve),l(c,Rs,ve,Ne*.99,ht+Vt,.03).scale.setScalar(.19)}let Ct=Vn(.34,.2,.7,.1,.7);for(let Ne=0;Ne<2;Ne++)for(let ht=0;ht<9;ht++){let Vt=new We;Vt.position.set(.1,1.95+.16,.1),Vt.rotation.set(.12,(ht+Ne/2)/9*st*2,0);let St=l(Ct,Ri,Vt);St.rotation.x=Ne?.35:.85,ve.add(Vt)}l(c,o("#ffd34d"),ve,.1,1.95+.2,.1).scale.setScalar(.075)};let Fo=(ve,tt,$e,ft,ct,ot,mt,nt)=>{let Xt=new We;Xt.rotation.y=ft,Xt.position.set(Xe(ft)*ot,0,jt(ft)*ot),ve.add(Xt);let Ct=l(tt,$e,Xt);Ct.scale.set(mt,mt,mt),lh.push({l:Ct,tilt:ct,dr:nt,ph:ft*3})};os.snake=ve=>{let tt=Vn(2.15,.46,.1,.42,.42);[[0,.02,.06,1],[1.9,.1,.22,.86],[4.2,.1,.22,.9],[.7,.16,.34,.7],[5.5,.16,.34,.74],[3.1,.12,.26,.95],[2.6,.24,.44,.52],[.1,.2,.46,.55],[4.8,.22,.44,.6]].forEach(([$e,ft,ct,ot],mt)=>Fo(ve,tt,mt%3?Mn:ai,$e,ft,ct,ot,.42))},os.aloe=ve=>{let tt=Vn(1.55,.42,-.35,.75,.34);for(let $e=0;$e<3;$e++)for(let ft=0;ft<[8,6,4][$e];ft++)Fo(ve,tt,(ft+$e)%2?Mn:ai,ft/[8,6,4][$e]*st*2+$e*.5+.2,[.95,.58,.22][$e],[.2,.12,.05][$e],[.9,1,.95][$e],[.35,.4,.4][$e])},os.orchid=ve=>{let tt=Vn(1.15,.5,.9,.2,.6),$e=Vn(.36,.34,.25,.12,.8),ft=o("#ffcf4a",{roughness:.5});[.5,1.9,4.4,5.8,3.1].forEach((ot,mt)=>Fo(ve,tt,mt%2?Mn:ai,ot,.75,.12,.95,.5));let ct=(ot,mt,nt,Xt)=>{let Ct=new We;Ct.rotation.set(-nt,-mt,0,"YXZ"),Ct.position.set(0,.1,.12),Ct.scale.setScalar(Xt),ot.add(Ct);for(let Ne=0;Ne<5;Ne++){let ht=new We;ht.rotation.z=Ne/5*st*2,l($e,Ri,ht,0,.03,Ne%2?.03:0).scale.setScalar(Ne===1||Ne===4?1.15:.95),Ct.add(ht)}l(c,ft,Ct,0,-.05,.08).scale.set(.07,.09,.07),(ve.userData.heads||=[]).push(Ct)};for(let[ot,mt,nt,Xt]of[[.9,2.35,.06,0],[-1.1,1.95,.1,2]]){let Ct=wr(ve,{n:9,len:mt,r:.035,yaw:ot,tilt:nt,bend:.085,droop:.09,phase:Xt});for(let Ne of[4,5,6,7,8])ct(Ct.J[Ne],ot,nt+.085*Ne,.8-Ne*.035)}},os.rose=ve=>{let tt=Vn(.4,.44,-1.1,.34,.85),$e=Vn(.52,.36,.6,.16,.8);[[0,1.75,.02,1.1],[1.9,1.35,.3,.9],[-1.9,1.25,.32,.9],[.5,.95,.42,.72],[3.3,1.5,.24,.85]].forEach(([ct,ot,mt,nt],Xt)=>{let Ct=wr(ve,{n:6,len:ot,r:.042,yaw:ct,tilt:mt,bend:.02,droop:.17,phase:Xt*1.3}),Ne=new We;Ne.scale.setScalar(nt),Ne.rotation.x=.3,Ct.tip.add(Ne);for(let[ht,Vt,St,Pt,kt]of[[5,1,.08,1,0],[5,.68,.07,.95,.6],[4,.36,.05,.85,.2],[3,.08,.03,.72,.8]])for(let ye=0;ye<ht;ye++){let Ot=new We;Ot.rotation.y=ye/ht*st*2+kt;let Dn=l(tt,Ri,Ot,0,0,St);Dn.rotation.x=Vt,Dn.scale.setScalar(Pt),Ne.add(Ot)}for(let[ht,Vt]of[[1,1.4],[2,-1.5],[3,1.1],[4,-1]]){let St=new We;St.rotation.y=Vt,Ct.J[ht].add(St);let Pt=l($e,ht%2?Mn:ai,St);Pt.rotation.x=1,(Ct.side||=[]).push(Pt)}})},os.tulip=ve=>{let tt=Vn(.62,.46,-.95,.34,.72),$e=Vn(1.35,.36,.5,.4,.5);[[0,1.85,.02,1.1],[1.6,1.5,.22,.95],[-1.6,1.55,.22,.95],[2.7,1.7,.16,.95],[.5,1.15,.3,.85]].forEach(([ft,ct,ot,mt],nt)=>{let Xt=wr(ve,{n:6,len:ct,r:.045,yaw:ft,tilt:ot,bend:.02,droop:.2,phase:nt*1.6}),Ct=new We;Ct.scale.setScalar(mt),Xt.tip.add(Ct);for(let Ne=0;Ne<6;Ne++){let ht=new We;ht.rotation.y=Ne*st/3;let Vt=l(tt,Ri,ht,0,0,Ne%2?.05:.03);Vt.rotation.x=Ne%2?.52:.44,Ct.add(ht)}}),[.7,2.3,3.9,5.3].forEach((ft,ct)=>Fo(ve,$e,ct%2?Mn:ai,ft,.3,.2,.95,.5))};let zp,Gp=ve=>{if(!ls[ve]){let tt=ls[ve]=new We;wo[ve]?wo[ve][1](tt,zp||=Ep({mesh:l,std:o,leafGeo:Vn,chain:wr,blades:lh,solids:tf,A:Mn,B:ai,P:Ri,stemM:at,cactM:Rs,sph:c,smallSph:h,geos:Se,push:(...$e)=>Uo.push($e)})):os[ve](tt),Op(tt),tt.position.y=1.36,tt.visible=!1,q.add(tt)}return ls[ve]},pn={kind:"leafy",mood:"ok",droop:0},it={droop:0,yaw:0,yawV:0,yawG:0,vel:0,lag:0,lagV:0,sq:0,sqV:0,hop:0},Vi=new z,nf=new z,Hp=ze(0,9),ch="",Oo="",sf=0,jn=null,Bo=0,rf=0,af=4+ze(0,4),hh=0,ki=!0,Cs=null,Ln=null,uh="";function Vp(ve){[Mn,ai,Ri].forEach(($e,ft)=>{$e.userData.map=be(pn.kind)[ft]}),uh=ve,Ln=Ue[ve]||null;let tt=Ln&&(ut[ve]||=[Ln.a(),Ln.b()]);[Mn,ai,Ri,Rs].forEach(($e,ft)=>{ft<3&&($e.map=tt&&ft<2?tt[ft]:$e.userData.map),$e.userData.base.set(ft===3?Ln?.cact||"#49b06a":ft===2&&Ln?Ln.petal:"#ffffff"),$e.metalness=Ln?.metal||0,$e.roughness=Ln?.rough??(ft===3?.65:.48),$e.emissiveMap=Ln?.glow&&$e.map?$e.map:null,$e.emissive.set(Ln?.glow?ft===3?Ln.cact:"#ffffff":"#000000"),$e.emissiveIntensity=Ln?.glow||0,$e.color.copy($e.userData.base),$e.needsUpdate=!0}),As.set(Ln?.stem||"#3c8f4e"),at.color.copy(As)}let of=new Jn({map:f,color:"#000",transparent:!0,opacity:.38,depthWrite:!1}),zo=l(xe,of,D,0,.006,.1,!1);zo.rotation.x=-st/2;let Go=l(Et,je,D,0,.012,0,!1);Go.rotation.x=-st/2;let kp=ve=>{for(let tt in Ge)Ge[tt].visible=tt===ve;hh=1},Ho=(ve,tt)=>{i&&(jn={name:ve,dur:tt,t:0})},lf={empty(){for(let ve in ls)ls[ve].visible=!1;Go.visible=zo.visible=!1},root:D,go:Ho,at:Vi,droop:()=>it.droop,hold(){Bo=1.5},pick(){it.sqV=-5*(i||.3),Ho("hop",.7)},goal(ve,tt){nf.set(ve,tt,0)},grab(){it.yawG=it.yaw},turn(ve){it.yawG+=ve*.012},drop(){(it.yaw>st||it.yaw<-st)&&(it.yaw=Math.atan2(Xe(it.yaw),jt(it.yaw)))},poke(){it.sqV=-7*(i||.3),pn.mood!=="sleep"&&pn.mood!=="thirsty"&&(qt("heart",5,Vi),Ho(bs()<.5?"hop":"wiggle",.8))},set(ve,tt){let $e=ve.kind!==pn.kind||ki;if($e){pn.kind=ve.kind,Gp(ve.kind);for(let nt in ls)ls[nt].visible=nt===ve.kind;ki||(it.sqV=5,qt("star",6,Vi))}let ft=ve.shape||"classic",ct=ft!==Rt;ct&&(on(ft),ki||(it.sqV=6,qt("star",6,Vi)));let ot=ve.pot||yp[ve.kind].pot;if(ot!==Oo){let nt=!Ao[ot]&&!Ao[Oo];Oo=ot,ch=rt(te,ot),(ki||!nt)&&te.color.set(ch),ki||(it.sqV=4)}let mt=ve.skin||"";if(mt!==uh||$e){let nt=mt!==uh;Vp(mt),nt&&(Cs&&D.remove(Cs),Cs=Es[mt]?Es[mt]():null,Cs&&D.add(Cs),ki||(it.sqV=5,qt("conf",26,Vi)))}(ve.mood!==pn.mood||ki||ct)&&kp(ve.mood),ve.droop<pn.droop&&tt&&(Bo=1.5),ki&&(it.droop=ve.droop),pn.mood=ve.mood,pn.droop=ve.droop},frame(ve,tt,$e,ft){let ct=tt+Hp;Bo>0?Bo-=ve:it.droop+=(pn.droop-it.droop)*(Wn?1:1-ni(-ve*1.7));let ot=it.droop;at.color.copy(As).lerp(Rn,ot*.8);for(let ye of[Mn,ai,Ri,Rs])ye.color.copy(ye.userData.base).lerp(Lp,ot*.85);if(Ln?.hue)for(let ye of[Mn,ai,Ri])ye.userData.base.setHSL(ct*.05*(i||0)%1,.75,.84);if(Ln?.glow)for(let ye of[Mn,ai,Ri,Rs])ye.emissiveIntensity=Ln.glow*($e?1.25:1)*(1-ot*.85);te.emissiveMap&&(te.emissiveIntensity=Ao[Oo].glow*($e?1.6:1)*(1-$t*.7)),ee.color.set("#4a2c1d").lerp(Pn("#b98f66"),ot*.85);let mt=_n&&pn.mood!=="sleep"?2.4:pn.mood==="happy"?1.7:pn.mood==="sleep"?.5:1;for(let ye of ef)ye.J.forEach((Ot,Dn)=>{Ot.rotation.x=(Dn?Dn>ye.stop?.03:ye.bend:ye.tilt)+ot*ye.droop*(Dn?1:.6)+Xe(ct*1.3*mt+ye.phase+Dn*.45)*.012*mt*i,Ot.rotation.z=jt(ct*1.05*mt+ye.phase+Dn*.4)*.014*mt*i+it.lag}),ye.leaf&&(ye.leaf.rotation.x=(ye.lt??.1)+ot*ye.leafDroop+Xe(ct*1.6+ye.phase)*.05*i),ye.head&&(ye.head.rotation.set((ye.hx??-.1)+ot*1.25+Xe(ct*1.1+ye.phase)*.05*i,ye.headYaw,Xe(ct*.9+ye.phase)*.06*i,"YXZ"),ye.side?.forEach((Ot,Dn)=>{Ot.rotation.x=.85+ot*1.05+Xe(ct*1.5+Dn)*.05*i}));for(let ye of lh){let Ot=ye.tilt+ot*ye.dr+Xe(ct*1.4*mt+ye.ph)*.03*i+it.lag*.3;ye.l?ye.l.rotation.x=Ot:ye.sway?ye.sway.rotation.z=Xe(ct*1.2*mt+ye.ph)*.03*i+ot*.12+it.lag:Math.abs(Ot-(ye.was??9))>.002&&(ye.was=Ot,ye.list.forEach(([,Dn,Vo,Wp,,Xp],qp)=>{Js.rotation.y=Dn,$s.position.set(0,Wp,Vo),$s.rotation.x=Ot,$s.scale.setScalar(Xp),Js.updateMatrixWorld(!0),ye.I.setMatrixAt(qp,$s.matrixWorld)}),ye.I.instanceMatrix.needsUpdate=!0)}for(let ye of[ls.cactus,...tf])ye&&(ye.scale.set(1-ot*.16+Xe(ct*1.7)*.008*i,1-ot*.1,1-ot*.16),ye.rotation.z=ot*.16+Xe(ct*1.1)*.018*i);Bp(ls[pn.kind]),te.color.lerp(as(ch),1-ni(-ve*5)),!jn&&!_n&&i&&pn.mood!=="sleep"&&ct>af&&(af=ct+ze(5,10),Ho(pn.mood==="thirsty"?"sigh":["wiggle","hop","peek","peek"][bs()*4|0],pn.mood==="thirsty"?1.6:1.1));let nt=0,Xt=0,Ct=0;if(jn){jn.t+=ve;let ye=jn.t/jn.dur;if(ye>=1)jn=null;else{let Ot=Xe(ye*st);jn.name==="hop"&&(nt=Math.abs(Xe(ye*st*2))*.28*(1-ye*.4)),jn.name==="wiggle"&&(Xt=Xe(ye*st*4)*.09*Ot),jn.name==="spin"&&(Ct=To(ye)*st*2,nt=Ot*.5),jn.name==="no"&&(Ct=Xe(ye*st*5)*.3*Ot),jn.name==="peek"&&(Ct=Xe(ye*st*2)*.35,Xt=Xe(ye*st*2)*.04),jn.name==="sigh"&&(it.sqV-=ve*3*Ot)}}if(_n&&!jn){let ye=_n()*st,Ot=pn.mood==="sleep"?.3:1;nt=Math.abs(Xe(ye))*.17*Ot*Ot*i,Xt=Xe(ye)*.1*Ot*i,Ct=Xe(ye/4)*.45*Ot*i,(sf-=ve)<0&&(sf=.55/Ot*Kt.length,qt("note",1,Vi))}it.hop>.03&&nt<=.03&&(it.sqV-=2.4),it.hop=nt,it.sqV+=(-it.sq*190-it.sqV*11)*ve,it.sq=ii(it.sq+it.sqV*ve,-.25,.25);let Ne=Xe(ct*(pn.mood==="sleep"?1.3:2))*(pn.mood==="sleep"?.018:.009)*i,ht=1+it.sq+Ne;q.scale.set(1-(it.sq+Ne)*.55,ht,1-(it.sq+Ne)*.55);let Vt=it.yaw;xn?.p===lf?(it.yaw+=(it.yawG-it.yaw)*(1-ni(-ve*16)),it.yawV=it.vel):(it.yawV+=-it.yaw*14*ve,it.yawV*=ni(-ve*4.5),it.yaw+=it.yawV*ve),ve&&(it.vel+=((it.yaw-Vt)/ve-it.vel)*(1-ni(-ve*9))),it.lagV+=((ii(it.vel*-.011,-.07,.07)-it.lag)*60-it.lagV*13)*ve,it.lag+=it.lagV*ve,Vi.lerp(nf,Wn||ki?1:1-ni(-ve*5)),ki=!1,D.position.set(Vi.x,Vi.y+nt,0),D.rotation.set(0,it.yaw+Ct,Xt),zo.position.y=.006-nt,of.opacity=($e?.5:.36)*(1-nt),zo.scale.setScalar(1+nt*.3);let St=ct%4.2,Pt=St<.16?wi(.08,Math.abs(St-.08)/.08):1;if(an.forEach(ye=>{ye.scale.y=Pt}),Wt.forEach(ye=>{ye.position.set(ii(At.x)*.03-ii(-At.x)*.03,At.y*.03,0)}),hh*=ni(-ve*9),de.scale.setScalar(1+hh*.18),Me.visible=pn.mood==="thirsty",Me.visible){let ye=ct*.55%1;Me.position.y=1.02-ye*.55,Me.position.z=.72-ye*.1,Me.scale.set(.05*Ei(1,ye*5),.075*Ei(1,ye*5),.05),Me.material.opacity=.9*(1-ye*ye)}Cs&&(Cs.visible=pn.mood!=="thirsty",Cs.userData.tick(ct));let kt=Kt.length>1;Go.visible=kt&&ft===Fe(),Go.scale.setScalar(1+Xe(tt*2.4)*.03*i),pn.mood==="sleep"&&(rf-=ve)<0&&(rf=1.25*Kt.length,qt("z",1,Vi))}};return lf}let zi=new We;s.add(zi);let kn=new We;zi.add(kn);let ga=o("#ff9a3d",{side:bn,roughness:.6}),_a=Vn(.3,.26,.2,0,.6),Co=[-1,1].map(D=>{let q=new We;kn.add(q);for(let[te,Z]of[[.7,1],[1.9,.72]]){let ee=l(_a,ga,q);ee.rotation.z=-D*te,ee.scale.setScalar(Z)}return q.userData.s=D,q});l(c,x,kn).scale.set(.022,.1,.022);let yr=D=>{let q=new We,te=o(D,{side:bn,roughness:.5,emissive:D,emissiveIntensity:.35});return q.userData.w=[-1,1].map(Z=>{let ee=new We;q.add(ee);for(let[ie,de]of[[.7,1],[1.9,.72]]){let Ge=l(_a,te,ee);Ge.rotation.z=-Z*ie,Ge.scale.setScalar(de)}return ee.userData.s=Z,ee}),l(c,x,q).scale.set(.022,.1,.022),q},Es={flies:()=>{let D=new We,q=["#ff5f8f","#5aa9ff","#ffd23f","#a77bff","#4fd6a0","#ff8a4c"].map(te=>{let Z=yr(te);return D.add(Z),Z});return D.userData.tick=te=>{D.visible=!ke,q.forEach((Z,ee)=>{let ie=te*(.34+ee*.035)*i+ee*1.05;Z.position.set(jt(ie)*(1.25+ee%2*.25),2.1+ee*.3+Xe(ie*2.1+ee)*.35,.55+Xe(ie)*.95),Z.rotation.set(.5,-ie,Xe(ie*2)*.2),Z.scale.setScalar(.85+ee%3*.12),Z.userData.w.forEach(de=>{de.rotation.y=de.userData.s*(.15+Math.abs(Xe(te*12*i+ee))*1.05)})})},D},sakura:()=>{let D=new We,q=Vn(.17,.13,.5,.1,.7),te=o("#ffb3cf",{side:bn,roughness:.6,emissive:"#ff8fb8",emissiveIntensity:.2}),Z=Array.from({length:26},()=>{let ee=l(q,te,D,0,0,0,!1);return ee.userData={x:ze(-1.7,1.7),z:ze(-1,1.5),p:bs(),v:ze(.06,.11),s:ze(1,3)},ee});return D.userData.tick=ee=>Z.forEach(ie=>{let de=ie.userData,Ge=(ee*de.v*(i||0)+de.p)%1;ie.position.set(de.x+Xe(ee*.8+de.p*9)*.3,4.7*(1-Ge)+.03,de.z),ie.rotation.set(ee*de.s*i,ee*de.s*.7*i+de.p*6,de.p*5),ie.scale.setScalar(Ei(1,Ge*8,(1-Ge)*8))}),D},golden:()=>{let D=new We,q=Ti(64,64,ee=>{ee.fillStyle="#fff",ee.beginPath();for(let ie=0;ie<8;ie++){let de=ie*st/4,Ge=ie%2?5:31;ee[ie?"lineTo":"moveTo"](32+jt(de)*Ge,32+Xe(de)*Ge)}ee.fill()}),te=Array.from({length:18},(ee,ie)=>{let de=u(q,ie%3?"#ffe9a0":"#ffffff",.2,D);return de.userData={a:ze(0,7),r:ze(.5,1.35),y:ze(1.5,4),p:bs()*6,s:ze(.16,.34)},de}),Z=u(f,"#ffc94a",4.6,D);return Z.position.set(0,2.6,-1),Z.material.opacity=.3,D.userData.tick=ee=>te.forEach(ie=>{let de=ie.userData,Ge=wi(0,Xe(ee*1.5+de.p));ie.position.set(jt(de.a+ee*.12)*de.r,de.y,Xe(de.a+ee*.12)*de.r*.5+.75),ie.scale.setScalar(.001+de.s*Ge),ie.material.rotation=ee*.5+de.p}),D},galaxy:()=>{let D=new We,q=new We;D.add(q),q.position.set(0,2.7,0),q.rotation.set(.32,0,.22);let te=Array.from({length:34},(ie,de)=>{let Ge=de%5===0,Wt=Ge?l(Ie,Ft,q,0,0,0,!1):u(f,["#8fd8ff","#ff9be8","#fff3b0","#b9a0ff"][de%4],ze(.1,.24),q);return Wt.userData={a:de/34*st*2,r:ze(1.32,1.62),y:ze(-.09,.09),big:Ge},Ge&&Wt.scale.setScalar(.15),Wt}),Z=u(f,"#7a5cff",5.6,D),ee=u(f,"#ff5fc8",3.6,D);return Z.position.set(-.2,2.9,-1.2),ee.position.set(.5,2.2,-1.1),D.userData.tick=ie=>{te.forEach(de=>{let Ge=de.userData,Wt=Ge.a+ie*.42*(i||.05);de.position.set(jt(Wt)*Ge.r,Ge.y+Xe(Wt*3)*.05,Xe(Wt)*Ge.r),Ge.big&&de.rotation.set(0,ie*1.6+Ge.a,0)}),Z.material.opacity=.42+Xe(ie*1.1)*.1,ee.material.opacity=.3+Xe(ie*1.4+2)*.1},D}},Gi={id:"",g:null},js=D=>{Gi.g&&zi.remove(Gi.g),Gi.id=D,Gi.g=Es[D]?Es[D]():null,Gi.g&&zi.add(Gi.g)},rs=new We;zi.add(rs);{l(c,o("#e8352e",{roughness:.25}),rs,0,.05,0).scale.set(.13,.1,.105),l(c,x,rs,.12,.045,0).scale.set(.055,.05,.06);for(let[D,q]of[[.02,.06],[-.06,.045],[.02,-.06],[-.06,-.045]])l(h,x,rs,D,.125,q,!1).scale.set(.022,.014,.02)}let Io=Array.from({length:9},()=>{let D=u(f,"#ffe58a",.22,zi);return D.userData={x:ze(-1.9,1.9),y:ze(.6,4),z:ze(-1,1.6),p:ze(0,9)},D}),yn=new We;yn.visible=!1;let Mr=new We;s.add(Mr),Mr.add(yn);{let D=new lr({color:"#ff6b5e",roughness:.3,clearcoat:.7}),q=o("#ffd35a",{roughness:.4});l(new _s([[0,0],[.46,0],[.5,.05],[.44,.72],[.4,.78],[.34,.78]].map(ee=>new me(...ee)),36),D,yn,0,-.4,0),l(new Mi(new yi([[-.38,-.22,0],[-.7,0,0],[-.98,.42,0]].map(ee=>new z(...ee))),16,.075,12),D,yn);let te=l(new vi(.17,.08,.14,20),q,yn,-1.03,.48,0);te.rotation.z=.75;let Z=l(new zs(.36,.05,10,30,st*1.05),q,yn,.36,.02,0);Z.rotation.z=-st/2}let Sr=70,ws=new hi(h,o("#7fd4ff",{roughness:.08,transparent:!0,opacity:.85}),Sr),xa=Array.from({length:Sr},()=>({life:0,p:new z,v:new z,s:0}));ws.frustumCulled=!1,Mr.add(ws);let M=0,H=[];function ne(D){for(;H.length<D;){let q=new We,te=yn.clone(),Z=new hi(h,ws.material,Sr);Z.instanceMatrix=ws.instanceMatrix,Z.frustumCulled=!1,q.add(te,Z),q.userData.c=te,s.add(q),H.push(q)}H.forEach((q,te)=>{q.visible=te<D})}let $={depth:.14,bevelEnabled:!0,bevelSize:.05,bevelThickness:.05,bevelSegments:3},K=new or(ty(),$),Ie=new or(ny(),$),Ze=new $n(.5,.8),Pe=Xu(),Oe=[Xu("\u266A"),Xu("\u266B")],et=D=>D==="z"||D==="note",pt=o("#ff4f74",{roughness:.3}),Ft=o("#ffcf3a",{roughness:.3,emissive:"#7a4d00",emissiveIntensity:.5}),Ke=["#ff5c7a","#ffc93a","#45cf8a","#52a8ff","#b98bff"].map(D=>o(D,{side:bn})),It=[];function qt(D,q,te){e&&(q=Ei(q,3));for(let Z=0;Z<q;Z++){let ee=et(D)?u(D==="z"?Pe:Oe[bs()*2|0],D==="z"?"#fff":["#ff5c8a","#7a5cff","#1f9d6b","#ff8a1f"][bs()*4|0],.3,s,!1):l(D==="heart"?K:D==="star"?Ie:Ze,D==="heart"?pt:D==="star"?Ft:Ke[Z%5],s,0,0,0,!1),ie={o:ee,type:D,t:0,life:et(D)?3.2:D==="conf"?2.6:ze(1.3,2),size:D==="note"?.5:D==="z"?.36:D==="conf"?.17:ze(.18,.3),spin:ze(-4,4),v:new z(ze(-1.2,1.2),ze(1,2.2),ze(.2,.9))};if(D==="note"){let de=bs()<.5?-1:1;ee.position.set(de*ze(.9,1.3),ze(1,1.8),1),ie.v.set(de*.12,.75,0)}else D==="z"?(ee.position.set(.75,1.25,1),ie.v.set(.28,.62,0)):D==="conf"?(ee.position.set(ze(-.4,.4),2.4,1),ie.v.set(ze(-2.6,2.6),ze(2.5,5),ze(0,1.6))):ee.position.set(ze(-.9,.9),ze(1.4,2.6),ze(.8,1.2));te&&ee.position.add(te),ee.scale.setScalar(.001),It.push(ie)}}let _t={time:"day",festive:!1,sel:0,wall:void 0,fx:void 0},Tt={bot:220,top:170,w:3.45,h:4.75,rs:1},$t=0,ke=!1,_n=null,Mt=-1,Wn=!0,dn=1,Kn=1,Ai=220,Hi=170,At={x:0,y:0},rn={x:0,y:0},xn=null,Yt=null,vn=Pn("#fff"),Xn={morning:[.9,1,1.12],day:[.85,.85,.85],evening:[.8,1.25,1.35],night:[.07,.1,.28]};for(let D in Xn)Xn[D]=new vt(...Xn[D]);let Ts={wall:Pn("#fff"),wood:Pn("#fff"),hill:Pn("#fff")},Yu=4.5,Kt=[],Zu=0;function wp(D,q){let te=q<=3?q:Math.ceil(q/2),Z=D>=te,ee=Z?q-te:te;return[((Z?D-te:D)-(ee-1)/2)*2.5,Z?Yu:0]}let Tp=D=>D===1?[3.45,4.75]:[(D===2||D===4?2:3)*2.5+.25,D>3?9.3:4.9];function Ap(D){for(;Kt.length>D.plants.length;)s.remove(Kt.pop().root);for(;Kt.length<D.plants.length;){let te=Ks();s.add(te.root),Kt.push(te)}D.fx!==_t.fx&&js(D.fx),D.wallc!==_t.wallc&&(_t.wallc=D.wallc,Yt=D.wallc?Pn(D.wallc):null),D.wall!==_t.wall&&(g.map=Wu[D.wall]?Qt(Wu,D.wall):null,g.needsUpdate=!0),D.sel!==_t.sel&&!Wn&&Kt[D.sel]?.pick(),D.plants.forEach((te,Z)=>{Kt[Z].set(te,Mt>=0);let[ee,ie]=wp(Z,Kt.length);Kt[Z].goal(ee,ie)}),_t.time=D.time,_t.festive=D.festive,_t.sel=D.sel,_t.wall=D.wall,_t.fx=D.fx,ke=D.plants.some(te=>te.droop>0),Zu!==Kt.length&&(Zu=Kt.length,Lo()),w.visible=Kt.length>3,w.position.y=Yu;let q=(Kt.length===4?2:3)*1.25-.02;w.children.forEach(te=>{te.name==="rope"&&(te.position.x=te.userData.x*q)})}let br=()=>Kt[_t.sel]||Kt[0],Rp=()=>br()?.poke(),Po=()=>{Mr.position.copy(br().at),Mt=0;let D=Kt.filter(q=>q!==br());ne(D.length),D.forEach((q,te)=>H[te].position.copy(q.at)),Kt.forEach(q=>q.hold()),yn.visible=!0},Cp=D=>{br().go("spin",1.1),qt(D?"conf":"star",D?40:9,br().at)},Ip=()=>br().go("no",.7);function Lo(){t.setPixelRatio(Ei(devicePixelRatio||1,Kt.length>3?1.6:2)),dn=n.clientWidth||1,Kn=n.clientHeight||1,t.setSize(dn,Kn,!1)}function Pp(){let D=wi(120,Kn-Tt.top-Tt.bot),q=2*Math.tan(r.fov*st/360),te=(de,Ge)=>wi(Ge*Kn/D,de*Kn/dn)/q,Z=te(Tt.w,Tt.h),ee=Tt.rs=Z/te(3.45,4.75);p.scale.setScalar(ee),zi.scale.setScalar(ee),r.far=120*ee,m.position.set(-4,8,7).multiplyScalar(ee),m.target.position.set(0,1.5*ee,0);let ie=m.shadow.camera;Math.abs(ie.right-4*ee)>.01&&(Object.assign(ie,{left:-4*ee,right:4*ee,top:5*ee,bottom:-3*ee,near:1,far:22*ee}),ie.updateProjectionMatrix()),y.position.set(2.2,3.2,2.6).multiplyScalar(ee),y.distance=9*ee,r.aspect=dn/Kn,r.position.set(At.x*.7*ee,(2.45+At.y*.35)*ee+Z*.045,Z),r.lookAt(0,1.95*ee,0),r.setViewOffset(dn,Kn,0,Kn/2-(Tt.top+D/2),dn,Kn),r.updateProjectionMatrix()}let Do={},as=D=>{let q=Pn(D);return $t>.001&&(q.getHSL(Do),q.setHSL(Do.h,Do.s*(1-.82*$t),Do.l*(1-.3*$t))),q},Ju=new z,$u=new Gt,Lp=Pn("#e8bd62"),Dp=Pn("#f4f8ff"),Np=0;function No(D,q){let te=Kt.length>2;t.shadowMap.autoUpdate=!te,te&&!(Np++%3)&&(t.shadowMap.needsUpdate=!0);let Z=Wn?1:1-ni(-D*2.2),ee=jv[_t.time],ie=_t.time==="night";$t=ii(wi(0,...Kt.map(Me=>Me.droop()))*1.8),Ts.wall.lerp(as(Yt?vn.copy(Yt).multiply(Xn[_t.time]):ee.wall),Yt?Ei(1,Z*2.5):Z),g.color.copy(Ts.wall),Ts.wood.lerp(as(ee.wood),Z),v.color.copy(Ts.wood),G.color.copy(Ts.wood).multiplyScalar(.72),X.a.value.lerp(as(ee.top),Z),X.b.value.lerp(as(ee.bot),Z);let de=as(ee.hill);_t.festive&&de.lerp(Dp,ie?.3:.85),Y.color.lerp(de,Z),W.color.copy(Y.color).multiplyScalar(.9),C.color.copy(Pn("#3f8f62")).lerp(Y.color,ie?.75:.25),d.color.lerp(as(ee.hemi),Z),d.groundColor.lerp(as(ee.gnd),Z),d.intensity+=(ee.hi*(1-.15*$t)-d.intensity)*Z,m.color.lerp(as(ee.key),Z),m.intensity+=(ee.ki*(1-.55*$t)-m.intensity)*Z,s.environmentIntensity+=(ee.env-s.environmentIntensity)*Z,y.intensity+=((ie?11*Tt.rs**1.6:0)-y.intensity)*Z,A.color.lerp(Pn(ie?"#8c9ad6":"#ffffff"),Z);let Ge={morning:[-1.5,2.2],day:[1.5,4.7],evening:[1.6,1.4],night:[2,-4]}[_t.time];if(L.position.x+=(Ge[0]-L.position.x)*Z,L.position.y+=(Ge[1]-L.position.y)*Z,L.position.z=-12.4,T.scale.setScalar(4.2+Xe(q*1.4)*.25*i),L.scale.setScalar(wi(.001,1-$t)),I.position.set(1.35,I.position.y+((ie?4.9:11)-I.position.y)*Z,-12.4),V.forEach((Me,at)=>{Me.position.x=Me.userData.x+Xe(q*.07+at*2)*1.3*i}),F.opacity+=((ie?.22+.4*$t:.95)-F.opacity)*Z,F.color.set("#ffffff").lerp(Pn("#6d7780"),$t),V.forEach((Me,at)=>Me.scale.setScalar([.8,1,1.1][at]*(1+.55*$t))),oe.forEach((Me,at)=>{Me.visible=ie,Me.material.opacity=.7+.3*Xe(q*1.6+at*st)}),ce(D,ie),ue.visible=_t.festive,_t.festive&&i){let Me=ue.geometry.attributes.position;for(let at=0;at<Me.count;at++){let Rn=Me.getY(at)-D*(.45+at%5*.09);Rn<0&&(Rn=6),Me.setY(at,Rn),Me.setX(at,Me.getX(at)+Xe(q+at)*D*.12)}Me.needsUpdate=!0}fe.visible=_t.festive,Le.forEach((Me,at)=>{let Rn=(.5+.5*Xe(q*1.5+at*st/2)**2)*(1-.35*$t);Me.emissiveIntensity=(ie?2.6:1.7)*Rn,Ee[at].opacity=(ie?.8:.62)*Rn,Je[at].opacity=Rn});let[Wt,an]=Tp(Kt.length),Rt=Wn?1:1-ni(-D*4);if(Tt.w+=(Wt-Tt.w)*Rt,Tt.h+=(an-Tt.h)*Rt,At.x+=(rn.x-At.x)*Ei(1,D*5),At.y+=(rn.y-At.y)*Ei(1,D*5),xn||(rn.x*=ni(-D*.5),rn.y*=ni(-D*.5)),Kt.forEach((Me,at)=>Me.frame(D,q,ie,at)),Gi.g?.userData.tick(q),kn.visible=!ie&&!ke,kn.visible){let Me=q*.42*(i||0)+1;kn.position.set(Xe(Me)*1.45,3.3+Xe(Me*2.3)*.75,.9+jt(Me)*.9),kn.rotation.set(.5,jt(Me)*1.1,0),Co.forEach(at=>{at.rotation.y=at.userData.s*(.15+Math.abs(Xe(q*13*i+.6))*1.05)})}{let at=q*.16*(i||1)%10.4,Rn=at<5.2?at:5.2*2-at;rs.position.set(Rn-5.2/2,0,1.9),rs.rotation.y=at<5.2?0:st,rs.position.y=Math.abs(Xe(q*9))*.008}if(Io.forEach(Me=>{Me.visible=ie;let at=Me.userData;Me.position.set(at.x+Xe(q*.5+at.p)*.5*i,at.y+jt(q*.4+at.p*2)*.4*i,at.z),Me.material.opacity=ii(.55+.6*Xe(q*1.8+at.p*3))}),Mt>=0){Mt+=D;let Me=To(ii(Mt/.7)),at=To(ii((Mt-2.9)/.7)),Rn=Me-at,As=To(ii((Mt-.5)/.45))-To(ii((Mt-2.5)/.4));if(yn.position.set(1.62+(1-Rn)*3,4.45+(1-Rn)*1.6+Xe(q*5)*.03,.75),yn.rotation.z=As*.78,yn.rotation.y=-.15,Mt>.95&&Mt<2.55)for(let ri=0;ri<2;ri++){let Mn=xa[M++%Sr];yn.updateMatrix(),Mn.p.set(-1.1,.55,0).applyMatrix4(yn.matrix),Mn.p.x+=ze(-.12,.12),Mn.p.z+=ze(-.14,.14),Mn.v.set(ze(-.9,-.1),ze(-1.2,-.4),ze(-.25,.1)),Mn.life=1.4,Mn.s=ze(.03,.055),Mn.b=0}Mt>2&&!Po.h&&(Po.h=1,Kt.forEach(ri=>{qt("heart",Kt.length>1?4:9,ri.at),ri.go("hop",1.2)})),Mt>3.8&&(Mt=-1,yn.visible=!1,Po.h=0);for(let{userData:{c:ri}}of H)ri.position.copy(yn.position),ri.rotation.copy(yn.rotation),ri.visible=yn.visible}xa.forEach((Me,at)=>{if(Me.life>0){Me.life-=D,Me.v.y-=9*D,Me.p.addScaledVector(Me.v,D);let As=Ju.set(Me.p.x,0,Me.p.z).length()<.95?1.45:.03;Me.p.y<As&&Me.v.y<0&&(Me.b++&&(Me.life=0),Me.p.y=As,Me.v.set(ze(-1,1),ze(1,2),ze(-.6,1)),Me.s*=.6)}let Rn=Me.life>0?Me.s:0;$u.makeScale(Rn,Rn*1.4,Rn).setPosition(Me.p),ws.setMatrixAt(at,$u)}),ws.instanceMatrix.needsUpdate=!0,It=It.filter(Me=>{Me.t+=D;let at=Me.t/Me.life;return at>=1?(s.remove(Me.o),et(Me.type)&&Me.o.material.dispose(),!1):(Me.type==="conf"?(Me.v.y-=5.5*D,Me.v.x*=ni(-D),Me.o.rotation.set(Me.t*Me.spin*2,Me.t*3,Me.t*Me.spin)):et(Me.type)?(Me.o.material.opacity=Xe(at*st),Me.o.position.x+=Xe(Me.t*3)*D*.15):(Me.v.multiplyScalar(ni(-D*.9)),Me.o.rotation.set(0,Xe(Me.t*3)*.5,Xe(Me.t*Me.spin)*.3)),Me.o.position.addScaledVector(Me.v,D),Me.o.scale.setScalar(wi(.001,Me.size*Ei(1,at*7,(1-at)*4))),!0)});let on=Wn?1:1-ni(-D*6);Tt.bot+=(Ai-Tt.bot)*on,Tt.top+=(Hi-Tt.top)*on,Pp(),t.render(s,r),Wn=!1}let Ku=D=>{let q=n.getBoundingClientRect();rn.x=ii((D.clientX-q.left)/q.width*2-1,-1,1),rn.y=ii(1-(D.clientY-q.top)/q.height*2,-1,1)};function ju(D){let q=n.getBoundingClientRect(),te=0,Z=1e9;return Kt.forEach((ee,ie)=>{let de=Ju.set(ee.at.x,ee.at.y+1.7,0).project(r),Ge=Math.hypot(((de.x+1)/2*q.width+q.left-D.clientX)*1.5,(1-de.y)/2*q.height+q.top-D.clientY);Ge<Z&&(Z=Ge,te=ie)}),te}function Up(D){let q=0;D.addEventListener("pointerdown",Z=>{let ee=Kt[ju(Z)];if(ee){xn={x:Z.clientX,p:ee},q=0,ee.grab(),Ku(Z);try{D.setPointerCapture(Z.pointerId)}catch{}}}),D.addEventListener("pointermove",Z=>{if(Ku(Z),!xn)return;let ee=Z.clientX-xn.x;xn.x=Z.clientX,q+=Math.abs(ee),q>8&&xn.p.turn(ee)});let te=()=>{xn?.p.drop(),xn=null};D.addEventListener("pointerup",te),D.addEventListener("pointercancel",te),D.addEventListener("click",Z=>{q>8&&(Z.stopImmediatePropagation(),q=0)},!0)}let va=0,ah=0,Er=0,oh=null;function Fp(D,q,te){if(!oh){let Rt=new Ns;Rt.environment=s.environment,Rt.environmentIntensity=.5,Rt.add(new ia("#fff","#d8c8b8",1.3));let on=new sa("#fff3da",2.4);on.position.set(-3,5,6),Rt.add(on),oh={s:Rt,cam:new Un(26,1,.1,50)}}let Z=220,{s:ee,cam:ie}=oh,de;if(D==="pot"){let Rt=new lr({roughness:.38,clearcoat:.5,clearcoatRoughness:.3});Rt.color.set(rt(Rt,q)),de=new cn(He,Rt),ie.position.set(0,2.2,5.4),ie.lookAt(0,.74,0)}else if(D==="shape"){let Rt=Ks();Rt.set({kind:"leafy",mood:"ok",droop:0,pot:"#ee7b48",shape:q}),Rt.empty(),de=Rt.root;let on=q==="cup"?.2:0;ie.position.set(on,2.1,q==="cup"?6.6:5.7),ie.lookAt(on,.74,0)}else if(D==="kind"){let Rt=Ks();Rt.set({kind:q,mood:"happy",droop:0,...te}),Rt.frame(0,2,!1,-1),de=Rt.root,ie.position.set(0,3.1,10.6),ie.lookAt(0,1.98,0)}else if(D==="skin"){let Rt=Ks();Rt.set({kind:te||"leafy",mood:"happy",droop:0,pot:"#fff1de",skin:q}),Rt.frame(0,2,!1,-1),de=Rt.root,ie.position.set(0,3.1,10.6),ie.lookAt(0,2.15,0)}else if(D==="fx")de=Es[q](),de.userData.tick(1),de.visible=!0,ie.position.set(0,2.9,7.6),ie.lookAt(0,2.85,0);else{let Rt=new $n(3,3);Rt.attributes.uv.array.forEach((on,Me,at)=>{at[Me]=on*1.7}),de=new cn(Rt,o("#9ccbd4",{map:Qt(Wu,q),roughness:.95})),ie.position.set(0,0,4),ie.lookAt(0,0,0)}ee.add(de);let Ge=t.getPixelRatio(),Wt=t.getClearAlpha();t.setPixelRatio(1),t.setSize(Z,Z,!1),t.setClearAlpha(0),t.render(ee,ie);let an=document.createElement("canvas");return an.width=an.height=Z,an.getContext("2d").drawImage(n,0,0),ee.remove(de),t.shadowMap.needsUpdate=!0,t.setClearAlpha(Wt),t.setPixelRatio(Ge),Lo(),No(0,Er),an}let Qu=D=>{va=requestAnimationFrame(Qu);let q=Ei(.05,(D-ah)/1e3||.016);ah=D,Er+=q,No(q,Er)};return Lo(),new ResizeObserver(Lo).observe(n),{dance(D){_n=D},photo:()=>new Promise(D=>{No(0,Er),n.toBlob(D,"image/png")}),set:Ap,thumb:Fp,near:ju,poke:Rp,water:Po,cheer:Cp,nope:Ip,bind:Up,info:t.info,inset(D,q){Hi=D,Ai=q},start(){va||(ah=performance.now(),va=requestAnimationFrame(Qu))},stop(){cancelAnimationFrame(va),va=0},step(D){for(let q=0;q<D*30;q++)Er+=1/30,No(1/30,Er)}}}export{dS as createScene};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
