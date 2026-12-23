var Rd=0,Pf=1,Cd=2;var wr=1,Pd=2,wo=3,lr=0,qn=1,un=2,Ar=0,cr=1,Rr=2,If=3,Lf=4,Id=5;var Cr=100,Ld=101,Dd=102,Nd=103,Ud=104,Fd=200,Od=201,Bd=202,zd=203,Df=204,Nf=205,Hd=206,Gd=207,Vd=208,kd=209,Wd=210,Xd=211,qd=212,Yd=213,Zd=214,Kl=0,jl=1,Ql=2,co=3,ec=4,tc=5,nc=6,ic=7,Ic=0,Jd=1,$d=2,ys=0,Uf=1,Ff=2,Of=3,Bf=4,zf=5,Hf=6,Pa=7;var Gf=300,Hs=301,hr=302,Ia=303,La=304,Os=1e3,hs=1001,sc=1002,gn=1003,Lc=1004;var Vf=1005;var ri=1006,Kd=1007;var Pr=1008;var gi=1009,kf=1010,Wf=1011,Ao=1012,Dc=1013,Ki=1014,Ci=1015,ji=1016,Nc=1017,Uc=1018,Ir=1020,Xf=35902,qf=35899,Yf=1021,Zf=1022,Qi=1023,us=1026,vs=1027,Fc=1028,Oc=1029,fr=1030,Bc=1031;var zc=1033,Da=33776,Na=33777,Ua=33778,Fa=33779,Hc=35840,Gc=35841,Vc=35842,kc=35843,Wc=36196,Xc=37492,qc=37496,Yc=37488,Zc=37489,Oa=37490,Jc=37491,$c=37808,Kc=37809,jc=37810,Qc=37811,eh=37812,th=37813,nh=37814,ih=37815,sh=37816,rh=37817,oh=37818,ah=37819,lh=37820,ch=37821,hh=36492,fh=36494,uh=36495,dh=36283,ph=36284,Ba=36285,mh=36286;var ta=2300,rc=2301,Jl=2302,_f=2303,xf=2400,yf=2401,vf=2402;var jd=3200;var za=0,Qd=1,Gs="",Vn="srgb",na="srgb-linear",ia="linear",Zt="srgb";var $l=7680;var ep=519,tp=512,np=513,ip=514,Jf=515,sp=516,rp=517,$f=518,Kf=519,jf=35044;var Qf="300 es",Ui=2e3,ho=2001;function Fm(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var Om={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Om.Float16Array=Float16Array);function Bm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function sa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function op(){let n=sa("canvas");return n.style.display="block",n}var Gu={},fo=null;function ra(...n){let e="THREE."+n.shift();fo?fo("log",e,...n):console.log(e,...n)}function ap(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function _t(...n){n=ap(n);let e="THREE."+n.shift();if(fo)fo("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function ft(...n){n=ap(n);let e="THREE."+n.shift();if(fo)fo("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Fi(...n){let e=n.join(" ");e in Gu||(Gu[e]=!0,_t(...n))}function lp(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var cp={[Kl]:Kl,[Ql]:nc,[ec]:ec,[co]:tc,[jl]:jl,[nc]:Ql,[ic]:ic,[tc]:co},ds=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Jn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Vh=Math.PI/180,oc=180/Math.PI;function ur(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Jn[n&255]+Jn[n>>8&255]+Jn[n>>16&255]+Jn[n>>24&255]+"-"+Jn[e&255]+Jn[e>>8&255]+"-"+Jn[e>>16&15|64]+Jn[e>>24&255]+"-"+Jn[t&63|128]+Jn[t>>8&255]+"-"+Jn[t>>16&255]+Jn[t>>24&255]+Jn[i&255]+Jn[i>>8&255]+Jn[i>>16&255]+Jn[i>>24&255]).toLowerCase()}function Pt(n,e,t){return Math.max(e,Math.min(t,n))}function zm(n,e){return(n%e+e)%e}function kh(n,e,t){return(1-t)*n+t*e}function gh(n){return Math.pow(2,Math.floor(Math.log2(n)))}function _h(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function hp(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=_h(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function fp(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=_h(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var ru=class ru{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Pt(this.x,e.x,t.x),this.y=Pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Pt(this.x,e,t),this.y=Pt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Pt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ru.prototype.isVector2=!0;var ge=ru,ps=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],u=r[o+0],d=r[o+1],m=r[o+2],x=r[o+3];if(f!==x||l!==u||c!==d||h!==m){let p=l*u+c*d+h*m+f*x;p<0&&(u=-u,d=-d,m=-m,x=-x,p=-p);let g=1-a;if(p<.9995){let y=Math.acos(p),D=Math.sin(y);g=Math.sin(g*y)/D,a=Math.sin(a*y)/D,l=l*g+u*a,c=c*g+d*a,h=h*g+m*a,f=f*g+x*a}else{l=l*g+u*a,c=c*g+d*a,h=h*g+m*a,f=f*g+x*a;let y=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=y,c*=y,h*=y,f*=y}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=r[o],u=r[o+1],d=r[o+2],m=r[o+3];return e[t]=a*m+h*f+l*d-c*u,e[t+1]=l*m+h*u+c*f-a*d,e[t+2]=c*m+h*d+a*u-l*f,e[t+3]=h*m-a*f-l*u-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),f=a(r/2),u=l(i/2),d=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f-u*d*m;break;case"YXZ":this._x=u*h*f+c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f+u*d*m;break;case"ZXY":this._x=u*h*f-c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f-u*d*m;break;case"ZYX":this._x=u*h*f-c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f+u*d*m;break;case"YZX":this._x=u*h*f+c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f-u*d*m;break;case"XZY":this._x=u*h*f-c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f+u*d*m;break;default:_t("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],f=t[10],u=i+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>f){let d=2*Math.sqrt(1+i-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-i-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Pt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ou=class ou{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Vu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Vu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),h=2*(a*t-r*s),f=2*(r*i-o*t);return this.x=t+l*c+o*f-a*h,this.y=i+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Pt(this.x,e.x,t.x),this.y=Pt(this.y,e.y,t.y),this.z=Pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Pt(this.x,e,t),this.y=Pt(this.y,e,t),this.z=Pt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Wh.copy(this).projectOnVector(e),this.sub(Wh)}reflect(e){return this.sub(Wh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Pt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ou.prototype.isVector3=!0;var W=ou,Wh=new W,Vu=new ps,au=class au{constructor(e,t,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],f=i[7],u=i[2],d=i[5],m=i[8],x=s[0],p=s[3],g=s[6],y=s[1],D=s[4],E=s[7],R=s[2],v=s[5],_=s[8];return r[0]=o*x+a*y+l*R,r[3]=o*p+a*D+l*v,r[6]=o*g+a*E+l*_,r[1]=c*x+h*y+f*R,r[4]=c*p+h*D+f*v,r[7]=c*g+h*E+f*_,r[2]=u*x+d*y+m*R,r[5]=u*p+d*D+m*v,r[8]=u*g+d*E+m*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=h*o-a*c,u=a*l-h*r,d=c*r-o*l,m=t*f+i*u+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=f*x,e[1]=(s*c-h*i)*x,e[2]=(a*i-s*o)*x,e[3]=u*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(i*l-c*t)*x,e[8]=(o*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Fi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Xh.makeScale(e,t)),this}rotate(e){return Fi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Xh.makeRotation(-e)),this}translate(e,t){return Fi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Xh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};au.prototype.isMatrix3=!0;var vt=au,Xh=new vt,ku=new vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wu=new vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Hm(){let n={enabled:!0,workingColorSpace:na,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Zt&&(s.r=Fs(s.r),s.g=Fs(s.g),s.b=Fs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Zt&&(s.r=lo(s.r),s.g=lo(s.g),s.b=lo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Gs?ia:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[na]:{primaries:e,whitePoint:i,transfer:ia,toXYZ:ku,fromXYZ:Wu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Vn},outputColorSpaceConfig:{drawingBufferColorSpace:Vn}},[Vn]:{primaries:e,whitePoint:i,transfer:Zt,toXYZ:ku,fromXYZ:Wu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Vn}}}),n}var zt=Hm();function Fs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function lo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Wr,ac=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Wr===void 0&&(Wr=sa("canvas")),Wr.width=e.width,Wr.height=e.height;let s=Wr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Wr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=sa("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Fs(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Fs(t[i]/255)*255):t[i]=Fs(t[i]);return{data:t,width:e.width,height:e.height}}else return _t("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Gm=0,uo=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Gm++}),this.uuid=ur(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(qh(s[o].image)):r.push(qh(s[o]))}else r=qh(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function qh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ac.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(_t("Texture: Unable to serialize Texture."),{})}var Vm=0,Yh=new W,oi=class n extends ds{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=hs,s=hs,r=ri,o=Pr,a=Qi,l=gi,c=n.DEFAULT_ANISOTROPY,h=Gs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vm++}),this.uuid=ur(),this.name="",this.source=new uo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ge(0,0),this.repeat=new ge(1,1),this.center=new ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new vt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Yh).x}get height(){return this.source.getSize(Yh).y}get depth(){return this.source.getSize(Yh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){_t(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){_t(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Gf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Os:e.x=e.x-Math.floor(e.x);break;case hs:e.x=e.x<0?0:1;break;case sc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Os:e.y=e.y-Math.floor(e.y);break;case hs:e.y=e.y<0?0:1;break;case sc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};oi.DEFAULT_IMAGE=null;oi.DEFAULT_MAPPING=Gf;oi.DEFAULT_ANISOTROPY=1;var lu=class lu{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Pt(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],m=l[9],x=l[2],p=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(m+p)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let D=(c+1)/2,E=(d+1)/2,R=(g+1)/2,v=(h+u)/4,_=(f+x)/4,S=(m+p)/4;return D>E&&D>R?D<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(D),s=v/i,r=_/i):E>R?E<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),i=v/s,r=S/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=_/r,s=S/r),this.set(i,s,r,t),this}let y=Math.sqrt((p-m)*(p-m)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(p-m)/y,this.y=(f-x)/y,this.z=(u-h)/y,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Pt(this.x,e.x,t.x),this.y=Pt(this.y,e.y,t.y),this.z=Pt(this.z,e.z,t.z),this.w=Pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Pt(this.x,e,t),this.y=Pt(this.y,e,t),this.z=Pt(this.z,e,t),this.w=Pt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};lu.prototype.isVector4=!0;var nn=lu,lc=class extends ds{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ri,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new nn(0,0,e,t),this.scissorTest=!1,this.viewport=new nn(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new oi({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:ri,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new uo(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},wi=class extends lc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},oa=class extends oi{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=hs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var cc=class extends oi{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=hs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Pc=class Pc{constructor(e,t,i,s,r,o,a,l,c,h,f,u,d,m,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,h,f,u,d,m,x,p)}set(e,t,i,s,r,o,a,l,c,h,f,u,d,m,x,p){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=u,g[3]=d,g[7]=m,g[11]=x,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Pc().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Xr.setFromMatrixColumn(e,0).length(),r=1/Xr.setFromMatrixColumn(e,1).length(),o=1/Xr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=o*h,d=o*f,m=a*h,x=a*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=d+m*c,t[5]=u-x*c,t[9]=-a*l,t[2]=x-u*c,t[6]=m+d*c,t[10]=o*l}else if(e.order==="YXZ"){let u=l*h,d=l*f,m=c*h,x=c*f;t[0]=u+x*a,t[4]=m*a-d,t[8]=o*c,t[1]=o*f,t[5]=o*h,t[9]=-a,t[2]=d*a-m,t[6]=x+u*a,t[10]=o*l}else if(e.order==="ZXY"){let u=l*h,d=l*f,m=c*h,x=c*f;t[0]=u-x*a,t[4]=-o*f,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*h,t[9]=x-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let u=o*h,d=o*f,m=a*h,x=a*f;t[0]=l*h,t[4]=m*c-d,t[8]=u*c+x,t[1]=l*f,t[5]=x*c+u,t[9]=d*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let u=o*l,d=o*c,m=a*l,x=a*c;t[0]=l*h,t[4]=x-u*f,t[8]=m*f+d,t[1]=f,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*f+m,t[10]=u-x*f}else if(e.order==="XZY"){let u=o*l,d=o*c,m=a*l,x=a*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=u*f+x,t[5]=o*h,t[9]=d*f-m,t[2]=m*f-d,t[6]=a*h,t[10]=x*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(km,e,Wm)}lookAt(e,t,i){let s=this.elements;return Ei.subVectors(e,t),Ei.lengthSq()===0&&(Ei.z=1),Ei.normalize(),Zs.crossVectors(i,Ei),Zs.lengthSq()===0&&(Math.abs(i.z)===1?Ei.x+=1e-4:Ei.z+=1e-4,Ei.normalize(),Zs.crossVectors(i,Ei)),Zs.normalize(),gl.crossVectors(Ei,Zs),s[0]=Zs.x,s[4]=gl.x,s[8]=Ei.x,s[1]=Zs.y,s[5]=gl.y,s[9]=Ei.y,s[2]=Zs.z,s[6]=gl.z,s[10]=Ei.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],f=i[5],u=i[9],d=i[13],m=i[2],x=i[6],p=i[10],g=i[14],y=i[3],D=i[7],E=i[11],R=i[15],v=s[0],_=s[4],S=s[8],B=s[12],P=s[1],k=s[5],q=s[9],G=s[13],T=s[2],w=s[6],N=s[10],A=s[14],I=s[3],L=s[7],U=s[11],H=s[15];return r[0]=o*v+a*P+l*T+c*I,r[4]=o*_+a*k+l*w+c*L,r[8]=o*S+a*q+l*N+c*U,r[12]=o*B+a*G+l*A+c*H,r[1]=h*v+f*P+u*T+d*I,r[5]=h*_+f*k+u*w+d*L,r[9]=h*S+f*q+u*N+d*U,r[13]=h*B+f*G+u*A+d*H,r[2]=m*v+x*P+p*T+g*I,r[6]=m*_+x*k+p*w+g*L,r[10]=m*S+x*q+p*N+g*U,r[14]=m*B+x*G+p*A+g*H,r[3]=y*v+D*P+E*T+R*I,r[7]=y*_+D*k+E*w+R*L,r[11]=y*S+D*q+E*N+R*U,r[15]=y*B+D*G+E*A+R*H,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],f=e[6],u=e[10],d=e[14],m=e[3],x=e[7],p=e[11],g=e[15],y=l*d-c*u,D=a*d-c*f,E=a*u-l*f,R=o*d-c*h,v=o*u-l*h,_=o*f-a*h;return t*(x*y-p*D+g*E)-i*(m*y-p*R+g*v)+s*(m*D-x*R+g*_)-r*(m*E-x*v+p*_)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=e[9],u=e[10],d=e[11],m=e[12],x=e[13],p=e[14],g=e[15],y=t*a-i*o,D=t*l-s*o,E=t*c-r*o,R=i*l-s*a,v=i*c-r*a,_=s*c-r*l,S=h*x-f*m,B=h*p-u*m,P=h*g-d*m,k=f*p-u*x,q=f*g-d*x,G=u*g-d*p,T=y*G-D*q+E*k+R*P-v*B+_*S;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/T;return e[0]=(a*G-l*q+c*k)*w,e[1]=(s*q-i*G-r*k)*w,e[2]=(x*_-p*v+g*R)*w,e[3]=(u*v-f*_-d*R)*w,e[4]=(l*P-o*G-c*B)*w,e[5]=(t*G-s*P+r*B)*w,e[6]=(p*E-m*_-g*D)*w,e[7]=(h*_-u*E+d*D)*w,e[8]=(o*q-a*P+c*S)*w,e[9]=(i*P-t*q-r*S)*w,e[10]=(m*v-x*E+g*y)*w,e[11]=(f*E-h*v-d*y)*w,e[12]=(a*B-o*k-l*S)*w,e[13]=(t*k-i*B+s*S)*w,e[14]=(x*D-m*R-p*y)*w,e[15]=(h*R-f*D+u*y)*w,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,f=a+a,u=r*c,d=r*h,m=r*f,x=o*h,p=o*f,g=a*f,y=l*c,D=l*h,E=l*f,R=i.x,v=i.y,_=i.z;return s[0]=(1-(x+g))*R,s[1]=(d+E)*R,s[2]=(m-D)*R,s[3]=0,s[4]=(d-E)*v,s[5]=(1-(u+g))*v,s[6]=(p+y)*v,s[7]=0,s[8]=(m+D)*_,s[9]=(p-y)*_,s[10]=(1-(u+x))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=Xr.set(s[0],s[1],s[2]).length(),a=Xr.set(s[4],s[5],s[6]).length(),l=Xr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Vi.copy(this);let c=1/o,h=1/a,f=1/l;return Vi.elements[0]*=c,Vi.elements[1]*=c,Vi.elements[2]*=c,Vi.elements[4]*=h,Vi.elements[5]*=h,Vi.elements[6]*=h,Vi.elements[8]*=f,Vi.elements[9]*=f,Vi.elements[10]*=f,t.setFromRotationMatrix(Vi),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,s,r,o,a=Ui,l=!1){let c=this.elements,h=2*r/(t-e),f=2*r/(i-s),u=(t+e)/(t-e),d=(i+s)/(i-s),m,x;if(l)m=r/(o-r),x=o*r/(o-r);else if(a===Ui)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===ho)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Ui,l=!1){let c=this.elements,h=2/(t-e),f=2/(i-s),u=-(t+e)/(t-e),d=-(i+s)/(i-s),m,x;if(l)m=1/(o-r),x=o/(o-r);else if(a===Ui)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===ho)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Pc.prototype.isMatrix4=!0;var Ft=Pc,Xr=new W,Vi=new Ft,km=new W(0,0,0),Wm=new W(1,1,1),Zs=new W,gl=new W,Ei=new W,Xu=new Ft,qu=new ps,ms=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Pt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Pt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Pt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Pt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:_t("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Xu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Xu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return qu.setFromEuler(this),this.setFromQuaternion(qu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ms.DEFAULT_ORDER="XYZ";var po=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Xm=0,Yu=new W,qr=new ps,Is=new Ft,_l=new W,ko=new W,qm=new W,Ym=new ps,Zu=new W(1,0,0),Ju=new W(0,1,0),$u=new W(0,0,1),Ku={type:"added"},Zm={type:"removed"},Yr={type:"childadded",child:null},Zh={type:"childremoved",child:null},Jh=!0,$h=!0,en=class n extends ds{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xm++}),this.uuid=ur(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new W,t=new ms,i=new ps,s=new W(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ft},normalMatrix:{value:new vt}}),this.matrix=new Ft,this.matrixWorld=new Ft,this.matrixAutoUpdate=Jh,this.matrixWorldAutoUpdate=$h,this.matrixWorldNeedsUpdate=!1,this.layers=new po,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return qr.setFromAxisAngle(e,t),this.quaternion.multiply(qr),this}rotateOnWorldAxis(e,t){return qr.setFromAxisAngle(e,t),this.quaternion.premultiply(qr),this}rotateX(e){return this.rotateOnAxis(Zu,e)}rotateY(e){return this.rotateOnAxis(Ju,e)}rotateZ(e){return this.rotateOnAxis($u,e)}translateOnAxis(e,t){return Yu.copy(e).applyQuaternion(this.quaternion),this.position.add(Yu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Zu,e)}translateY(e){return this.translateOnAxis(Ju,e)}translateZ(e){return this.translateOnAxis($u,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Is.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?_l.copy(e):_l.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ko.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Is.lookAt(ko,_l,this.up):Is.lookAt(_l,ko,this.up),this.quaternion.setFromRotationMatrix(Is),s&&(Is.extractRotation(s.matrixWorld),qr.setFromRotationMatrix(Is),this.quaternion.premultiply(qr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ft("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ku),Yr.child=e,this.dispatchEvent(Yr),Yr.child=null):ft("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Zm),Zh.child=e,this.dispatchEvent(Zh),Zh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Is.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Is.multiply(e.parent.matrixWorld)),e.applyMatrix4(Is),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ku),Yr.child=e,this.dispatchEvent(Yr),Yr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ko,e,qm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ko,Ym,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),f=o(e.shapes),u=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Fi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Jh}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Fi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Jh=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Fi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),$h}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Fi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),$h=e}};en.DEFAULT_UP=new W(0,1,0);var we=class extends en{constructor(){super(),this.isGroup=!0,this.type="Group"}},Jm={type:"move"},mo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new we,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new we,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new we,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let p=t.getJointPose(x,i),g=this._getHandJoint(c,x);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,m=.005;c.inputState.pinching&&u>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Jm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new we;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},up={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ki={h:0,s:0,l:0},xr={h:0,s:0,l:0};function Kh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var xt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Vn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,zt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=zt.workingColorSpace){return this.r=e,this.g=t,this.b=i,zt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=zt.workingColorSpace){if(e=zm(e,1),t=Pt(t,0,1),i=Pt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Kh(o,r,e+1/3),this.g=Kh(o,r,e),this.b=Kh(o,r,e-1/3)}return zt.colorSpaceToWorking(this,s),this}setStyle(e,t=Vn){function i(r){r!==void 0&&parseFloat(r)<1&&_t("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:_t("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);_t("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Vn){let i=up[e.toLowerCase()];return i!==void 0?this.setHex(i,t):_t("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Fs(e.r),this.g=Fs(e.g),this.b=Fs(e.b),this}copyLinearToSRGB(e){return this.r=lo(e.r),this.g=lo(e.g),this.b=lo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Vn){return zt.workingToColorSpace($n.copy(this),e),Math.round(Pt($n.r*255,0,255))*65536+Math.round(Pt($n.g*255,0,255))*256+Math.round(Pt($n.b*255,0,255))}getHexString(e=Vn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=zt.workingColorSpace){zt.workingToColorSpace($n.copy(this),t);let i=$n.r,s=$n.g,r=$n.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=zt.workingColorSpace){return zt.workingToColorSpace($n.copy(this),t),e.r=$n.r,e.g=$n.g,e.b=$n.b,e}getStyle(e=Vn){zt.workingToColorSpace($n.copy(this),e);let t=$n.r,i=$n.g,s=$n.b;return e!==Vn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(ki),this.setHSL(ki.h+e,ki.s+t,ki.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ki),e.getHSL(xr),ki.s===0&&(ki.h=xr.h),xr.s===0&&(xr.h=ki.h);let i=kh(ki.h,xr.h,t),s=kh(ki.s,xr.s,t),r=kh(ki.l,xr.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$n=new xt;xt.NAMES=up;var js=class extends en{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ms,this.environmentIntensity=1,this.environmentRotation=new ms,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Wi=new W,Ls=new W,jh=new W,Ds=new W,Zr=new W,Jr=new W,ju=new W,Qh=new W,ef=new W,tf=new W,nf=new nn,sf=new nn,rf=new nn,go=class n{constructor(e=new W,t=new W,i=new W){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Wi.subVectors(e,t),s.cross(Wi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Wi.subVectors(s,t),Ls.subVectors(i,t),jh.subVectors(e,t);let o=Wi.dot(Wi),a=Wi.dot(Ls),l=Wi.dot(jh),c=Ls.dot(Ls),h=Ls.dot(jh),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-a*h)*u,m=(o*h-a*l)*u;return r.set(1-d-m,m,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Ds)===null?!1:Ds.x>=0&&Ds.y>=0&&Ds.x+Ds.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,Ds)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ds.x),l.addScaledVector(o,Ds.y),l.addScaledVector(a,Ds.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return nf.setScalar(0),sf.setScalar(0),rf.setScalar(0),nf.fromBufferAttribute(e,t),sf.fromBufferAttribute(e,i),rf.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(nf,r.x),o.addScaledVector(sf,r.y),o.addScaledVector(rf,r.z),o}static isFrontFacing(e,t,i,s){return Wi.subVectors(i,t),Ls.subVectors(e,t),Wi.cross(Ls).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Wi.subVectors(this.c,this.b),Ls.subVectors(this.a,this.b),Wi.cross(Ls).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Zr.subVectors(s,i),Jr.subVectors(r,i),Qh.subVectors(e,i);let l=Zr.dot(Qh),c=Jr.dot(Qh);if(l<=0&&c<=0)return t.copy(i);ef.subVectors(e,s);let h=Zr.dot(ef),f=Jr.dot(ef);if(h>=0&&f<=h)return t.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(i).addScaledVector(Zr,o);tf.subVectors(e,r);let d=Zr.dot(tf),m=Jr.dot(tf);if(m>=0&&d<=m)return t.copy(r);let x=d*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(i).addScaledVector(Jr,a);let p=h*m-d*f;if(p<=0&&f-h>=0&&d-m>=0)return ju.subVectors(r,s),a=(f-h)/(f-h+(d-m)),t.copy(s).addScaledVector(ju,a);let g=1/(p+x+u);return o=x*g,a=u*g,t.copy(i).addScaledVector(Zr,o).addScaledVector(Jr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},gs=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Xi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Xi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Xi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Xi):Xi.fromBufferAttribute(r,o),Xi.applyMatrix4(e.matrixWorld),this.expandByPoint(Xi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),xl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),xl.copy(i.boundingBox)),xl.applyMatrix4(e.matrixWorld),this.union(xl)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Xi),Xi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Wo),yl.subVectors(this.max,Wo),$r.subVectors(e.a,Wo),Kr.subVectors(e.b,Wo),jr.subVectors(e.c,Wo),!of($m,$r,Kr,jr,yl)))return!1;Js.subVectors(Kr,$r),$s.subVectors(jr,Kr),yr.subVectors($r,jr);let t=[0,-Js.z,Js.y,0,-$s.z,$s.y,0,-yr.z,yr.y,Js.z,0,-Js.x,$s.z,0,-$s.x,yr.z,0,-yr.x,-Js.y,Js.x,0,-$s.y,$s.x,0,-yr.y,yr.x,0];return of(t,$r,Kr,jr,yl)?(vl.crossVectors(Js,$s),t=[vl.x,vl.y,vl.z],of(t,$r,Kr,jr,yl)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Xi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Xi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ns[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ns[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ns[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ns[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ns[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ns[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ns[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ns[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ns),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ns=[new W,new W,new W,new W,new W,new W,new W,new W],Xi=new W,xl=new gs,$r=new W,Kr=new W,jr=new W,Js=new W,$s=new W,yr=new W,Wo=new W,yl=new W,vl=new W,vr=new W,$m=[1,0,0,0,1,0,0,0,1];function of(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){vr.fromArray(n,r);let a=s.x*Math.abs(vr.x)+s.y*Math.abs(vr.y)+s.z*Math.abs(vr.z),l=e.dot(vr),c=t.dot(vr),h=i.dot(vr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var bn=new W,Ml=new ge,Km=0,Kn=class extends ds{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Km++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=jf,this.updateRanges=[],this.gpuType=Ci,this.version=0,this._normalizationScale=e!==void 0?_h(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ml.fromBufferAttribute(this,t),Ml.applyMatrix3(e),this.setXY(t,Ml.x,Ml.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)bn.fromBufferAttribute(this,t),bn.applyMatrix3(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)bn.fromBufferAttribute(this,t),bn.applyMatrix4(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)bn.fromBufferAttribute(this,t),bn.applyNormalMatrix(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)bn.fromBufferAttribute(this,t),bn.transformDirection(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):hp(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):fp(e,this.array)}};var aa=class extends Kn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var la=class extends Kn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var bt=class extends Kn{constructor(e,t,i){super(new Float32Array(e),t,i)}},jm=new gs,Xo=new W,af=new W,Yi=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):jm.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Xo.subVectors(e,this.center);let t=Xo.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Xo,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(af.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Xo.copy(e.center).add(af)),this.expandByPoint(Xo.copy(e.center).sub(af))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Qm=0,Ni=new Ft,lf=new en,Qr=new W,Ti=new gs,qo=new gs,ls=new W,Sl=new W,bl=new W,sn=class n extends ds{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qm++}),this.uuid=ur(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Fm(e)?la:aa)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new vt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ni.makeRotationFromQuaternion(e),this.applyMatrix4(Ni),this}rotateX(e){return Ni.makeRotationX(e),this.applyMatrix4(Ni),this}rotateY(e){return Ni.makeRotationY(e),this.applyMatrix4(Ni),this}rotateZ(e){return Ni.makeRotationZ(e),this.applyMatrix4(Ni),this}translate(e,t,i){return Ni.makeTranslation(e,t,i),this.applyMatrix4(Ni),this}scale(e,t,i){return Ni.makeScale(e,t,i),this.applyMatrix4(Ni),this}lookAt(e){return lf.lookAt(e),lf.updateMatrix(),this.applyMatrix4(lf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qr).negate(),this.translate(Qr.x,Qr.y,Qr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new bt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&_t("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ft("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Ti.setFromBufferAttribute(r),this.morphTargetsRelative?(Sl.addVectors(this.boundingBox.min,Ti.min),bl.addVectors(this.boundingBox.max,Ti.max),this.boundingBox.expandByPoint(Sl),this.boundingBox.expandByPoint(bl)):(this.boundingBox.expandByPoint(Ti.min),this.boundingBox.expandByPoint(Ti.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ft('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ft("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(e){let i=this.boundingSphere.center;if(Ti.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];qo.setFromBufferAttribute(a),this.morphTargetsRelative?(Sl.addVectors(Ti.min,qo.min),bl.addVectors(Ti.max,qo.max),Ti.expandByPoint(Sl),Ti.expandByPoint(bl)):(Ti.expandByPoint(qo.min),Ti.expandByPoint(qo.max))}Ti.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)ls.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(ls));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)ls.fromBufferAttribute(a,c),l&&(Qr.fromBufferAttribute(e,c),ls.add(Qr)),s=Math.max(s,i.distanceToSquared(ls))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ft('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ft("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Kn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let B=0;B<i.count;B++)a[B]=new W,l[B]=new W;let h=new W,f=new W,u=new W,d=new ge,m=new ge,x=new ge,p=new W,g=new W;function y(B,P,k){c[B]=c[P]=c[k]=1,h.fromBufferAttribute(i,B),f.fromBufferAttribute(i,P),u.fromBufferAttribute(i,k),d.fromBufferAttribute(r,B),m.fromBufferAttribute(r,P),x.fromBufferAttribute(r,k),f.sub(h),u.sub(h),m.sub(d),x.sub(d);let q=1/(m.x*x.y-x.x*m.y);isFinite(q)&&(p.copy(f).multiplyScalar(x.y).addScaledVector(u,-m.y).multiplyScalar(q),g.copy(u).multiplyScalar(m.x).addScaledVector(f,-x.x).multiplyScalar(q),a[B].add(p),a[P].add(p),a[k].add(p),l[B].add(g),l[P].add(g),l[k].add(g))}let D=this.groups;D.length===0&&(D=[{start:0,count:e.count}]);for(let B=0,P=D.length;B<P;++B){let k=D[B],q=k.start,G=k.count;for(let T=q,w=Math.min(e.count,q+G);T<w;T+=3)y(e.getX(T+0),e.getX(T+1),e.getX(T+2))}let E=new W,R=new W,v=new W,_=new W;function S(B){v.fromBufferAttribute(s,B),_.copy(v);let P=a[B];E.copy(P),E.sub(v.multiplyScalar(v.dot(P))).normalize(),E.lengthSq()===0&&(Math.abs(_.x)<.9?E.set(1,0,0):E.set(0,1,0),E.crossVectors(_,E).normalize()),R.crossVectors(_,P);let q=R.dot(l[B])<0?-1:1;o.setXYZW(B,E.x,E.y,E.z,q)}for(let B=0,P=i.count;B<P;++B)c[B]&&S(B);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Kn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let s=new W,r=new W,o=new W,a=new W,l=new W,c=new W,h=new W,f=new W;if(e)for(let u=0,d=e.count;u<d;u+=3){let m=e.getX(u+0),x=e.getX(u+1),p=e.getX(u+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,p),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,p),a.add(h),l.add(h),c.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,d=t.count;u<d;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)ls.fromBufferAttribute(e,t),ls.normalize(),e.setXYZ(t,ls.x,ls.y,ls.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),d=0,m=0;for(let x=0,p=l.length;x<p;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let g=0;g<h;g++)u[m++]=c[d++]}return new Kn(u,h,f)}if(this.index===null)return _t("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=e(u,i);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},hc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=jf,this.updateRanges=[],this.version=0,this.uuid=ur()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Qu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Qu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Qu(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=ur()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var si=new W,ca=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?_h(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)si.fromBufferAttribute(this,t),si.applyMatrix4(e),this.setXYZ(t,si.x,si.y,si.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)si.fromBufferAttribute(this,t),si.applyNormalMatrix(e),this.setXYZ(t,si.x,si.y,si.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)si.fromBufferAttribute(this,t),si.transformDirection(e),this.setXYZ(t,si.x,si.y,si.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){ra("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Kn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ra("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):hp(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):fp(e,this.data.array)}},cf=new W,e0=new W,t0=new vt,qi=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=cf.subVectors(i,t).cross(e0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(cf),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||t0.getNormalMatrix(e),s=this.coplanarPoint(cf).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},n0=0,Zi=class extends ds{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:n0++}),this.uuid=ur(),this.name="",this.type="Material",this.blending=cr,this.side=lr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Df,this.blendDst=Nf,this.blendEquation=Cr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xt(0,0,0),this.blendAlpha=0,this.depthFunc=co,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ep,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$l,this.stencilZFail=$l,this.stencilZPass=$l,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){_t(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){_t(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new xt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new qi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ge().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ge().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},_o=class extends Zi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new xt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},eo,Yo=new W,to=new W,no=new W,io=new ge,Zo=new ge,dp=new Ft,El=new W,Jo=new W,Tl=new W,ed=new ge,hf=new ge,td=new ge,ha=class extends en{constructor(e=new _o){if(super(),this.isSprite=!0,this.type="Sprite",eo===void 0){eo=new sn;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new hc(t,5);eo.setIndex([0,1,2,0,2,3]),eo.setAttribute("position",new ca(i,3,0,!1)),eo.setAttribute("uv",new ca(i,2,3,!1))}this.geometry=eo,this.material=e,this.center=new ge(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&ft('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),to.setFromMatrixScale(this.matrixWorld),dp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),no.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&to.multiplyScalar(-no.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;wl(El.set(-.5,-.5,0),no,o,to,s,r),wl(Jo.set(.5,-.5,0),no,o,to,s,r),wl(Tl.set(.5,.5,0),no,o,to,s,r),ed.set(0,0),hf.set(1,0),td.set(1,1);let a=e.ray.intersectTriangle(El,Jo,Tl,!1,Yo);if(a===null&&(wl(Jo.set(-.5,.5,0),no,o,to,s,r),hf.set(0,1),a=e.ray.intersectTriangle(El,Tl,Jo,!1,Yo),a===null))return;let l=e.ray.origin.distanceTo(Yo);l<e.near||l>e.far||t.push({distance:l,point:Yo.clone(),uv:go.getInterpolation(Yo,El,Jo,Tl,ed,hf,td,new ge),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function wl(n,e,t,i,s,r){io.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Zo.x=r*io.x-s*io.y,Zo.y=s*io.x+r*io.y):Zo.copy(io),n.copy(e),n.x+=Zo.x,n.y+=Zo.y,n.applyMatrix4(dp)}var Us=new W,ff=new W,Al=new W,Rl=new W,xo=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Us)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Us.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Us.copy(this.origin).addScaledVector(this.direction,t),Us.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){ff.copy(e).add(t).multiplyScalar(.5),Al.copy(t).sub(e).normalize(),Rl.copy(this.origin).sub(ff);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Al),a=Rl.dot(this.direction),l=-Rl.dot(Al),c=Rl.lengthSq(),h=Math.abs(1-o*o),f,u,d,m;if(h>0)if(f=o*l-a,u=o*a-l,m=r*h,f>=0)if(u>=-m)if(u<=m){let x=1/h;f*=x,u*=x,d=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u<=-m?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=m?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(ff).addScaledVector(Al,u),d}intersectSphere(e,t){if(e.radius<0)return null;Us.subVectors(e.center,this.origin);let i=Us.dot(this.direction),s=Us.dot(Us)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(a=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Us)!==null}intersectTriangle(e,t,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=e.x-o.x,u=e.y-o.y,d=e.z-o.z,m=t.x-o.x,x=t.y-o.y,p=t.z-o.z,g=i.x-o.x,y=i.y-o.y,D=i.z-o.z,E=Math.abs(l),R=Math.abs(c),v=Math.abs(h),_,S,B,P,k,q,G,T,w,N,A,I;if(E>=R&&E>=v?(B=l,q=f,w=m,I=g,l>=0?(_=c,S=h,P=u,k=d,G=x,T=p,N=y,A=D):(_=h,S=c,P=d,k=u,G=p,T=x,N=D,A=y)):R>=v?(B=c,q=u,w=x,I=y,c>=0?(_=h,S=l,P=d,k=f,G=p,T=m,N=D,A=g):(_=l,S=h,P=f,k=d,G=m,T=p,N=g,A=D)):(B=h,q=d,w=p,I=D,h>=0?(_=l,S=c,P=f,k=u,G=m,T=x,N=g,A=y):(_=c,S=l,P=u,k=f,G=x,T=m,N=y,A=g)),B===0)return null;let L=_/B,U=S/B,H=1/B,$=P-L*q,se=k-U*q,O=G-L*w,K=T-U*w,oe=N-L*I,fe=A-U*I,ae=oe*K-fe*O,Ie=$*fe-se*oe,Ne=O*se-K*$;if(s){if(ae<0||Ie<0||Ne<0)return null}else if((ae<0||Ie<0||Ne<0)&&(ae>0||Ie>0||Ne>0))return null;let ye=ae+Ie+Ne;if(ye===0)return null;let qe=H*(ae*q+Ie*w+Ne*I);return(ye>0?qe<0:qe>0)?null:this.at(qe/ye,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},vn=class extends Zi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ms,this.combine=Ic,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},nd=new Ft,Mr=new xo,Cl=new Yi,id=new W,Pl=new W,Il=new W,Ll=new W,sd=new W,rd=new W,od=new W,Dl=new ge,Nl=new ge,Ul=new ge,uf=new nn,Fl=new nn,ad=new W,Ol=new W,cn=class extends en{constructor(e=new sn,t=new vn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){Fl.setScalar(0);for(let c=0,h=o.length;c<h;c++){let f=l[c];f!==0&&(uf.fromBufferAttribute(o[c],t),a?Fl.addScaledVector(uf,f):Fl.addScaledVector(uf.sub(i),f))}i.add(Fl)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Cl.copy(i.boundingSphere),Cl.applyMatrix4(r),Mr.copy(e.ray).recast(e.near),!(Cl.containsPoint(Mr.origin)===!1&&(Mr.intersectSphere(Cl,id)===null||Mr.origin.distanceToSquared(id)>(e.far-e.near)**2))&&(nd.copy(r).invert(),Mr.copy(e.ray).applyMatrix4(nd),!(i.boundingBox!==null&&Mr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Mr)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=u.length;m<x;m++){let p=u[m],g=o[p.materialIndex],y=Math.max(p.start,d.start),D=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let E=y,R=D;E<R;E+=3){let v=a.getX(E),_=a.getX(E+1),S=a.getX(E+2);s=Bl(this,g,e,i,c,h,f,v,_,S),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let p=m,g=x;p<g;p+=3){let y=a.getX(p),D=a.getX(p+1),E=a.getX(p+2);s=Bl(this,o,e,i,c,h,f,y,D,E),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=u.length;m<x;m++){let p=u[m],g=o[p.materialIndex],y=Math.max(p.start,d.start),D=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let E=y,R=D;E<R;E+=3){let v=E,_=E+1,S=E+2;s=Bl(this,g,e,i,c,h,f,v,_,S),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let p=m,g=x;p<g;p+=3){let y=p,D=p+1,E=p+2;s=Bl(this,o,e,i,c,h,f,y,D,E),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function i0(n,e,t,i,s,r,o,a){let l;if(e.side===qn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===lr,a),l===null)return null;Ol.copy(a),Ol.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Ol);return c<t.near||c>t.far?null:{distance:c,point:Ol.clone(),object:n}}function Bl(n,e,t,i,s,r,o,a,l,c){n.getVertexAttribute("position",a,Pl),n.getVertexAttribute("position",l,Il),n.getVertexAttribute("position",c,Ll);let h=i0(n,e,t,i,Pl,Il,Ll,ad);if(h){let f=new W;go.getBarycoord(ad,Pl,Il,Ll,f),s&&(n.getVertexAttribute("uv",a,Dl),n.getVertexAttribute("uv",l,Nl),n.getVertexAttribute("uv",c,Ul),h.uv=new ge().addScaledVector(Dl,f.x).addScaledVector(Nl,f.y).addScaledVector(Ul,f.z)),r&&(n.getVertexAttribute("uv1",a,Dl),n.getVertexAttribute("uv1",l,Nl),n.getVertexAttribute("uv1",c,Ul),h.uv1=new ge().addScaledVector(Dl,f.x).addScaledVector(Nl,f.y).addScaledVector(Ul,f.z)),o&&(n.getVertexAttribute("normal",a,sd),n.getVertexAttribute("normal",l,rd),n.getVertexAttribute("normal",c,od),h.normal=new W().addScaledVector(sd,f.x).addScaledVector(rd,f.y).addScaledVector(od,f.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new W,materialIndex:0};go.getNormal(Pl,Il,Ll,u.normal),h.face=u,h.barycoord=f}return h}var fa=class extends oi{constructor(e=null,t=1,i=1,s,r,o,a,l,c=gn,h=gn,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ua=class extends Kn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},so=new Ft,ld=new Ft,zl=[],cd=new gs,s0=new Ft,$o=new cn,Ko=new Yi,ai=class extends cn{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ua(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,s0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new gs),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,so),cd.copy(e.boundingBox).applyMatrix4(so),this.boundingBox.union(cd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Yi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,so),Ko.copy(e.boundingSphere).applyMatrix4(so),this.boundingSphere.union(Ko)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if($o.geometry=this.geometry,$o.material=this.material,$o.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ko.copy(this.boundingSphere),Ko.applyMatrix4(i),e.ray.intersectsSphere(Ko)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,so),ld.multiplyMatrices(i,so),$o.matrixWorld=ld,$o.raycast(e,zl);for(let o=0,a=zl.length;o<a;o++){let l=zl[o];l.instanceId=r,l.object=this,t.push(l)}zl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ua(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new fa(new Float32Array(s*this.count),s,this.count,Fc,Ci));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Sr=new Yi,r0=new ge(.5,.5),Hl=new W,Qs=class{constructor(e=new qi,t=new qi,i=new qi,s=new qi,r=new qi,o=new qi){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ui,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],m=r[8],x=r[9],p=r[10],g=r[11],y=r[12],D=r[13],E=r[14],R=r[15];if(s[0].setComponents(c-o,d-h,g-m,R-y).normalize(),s[1].setComponents(c+o,d+h,g+m,R+y).normalize(),s[2].setComponents(c+a,d+f,g+x,R+D).normalize(),s[3].setComponents(c-a,d-f,g-x,R-D).normalize(),i)s[4].setComponents(l,u,p,E).normalize(),s[5].setComponents(c-l,d-u,g-p,R-E).normalize();else if(s[4].setComponents(c-l,d-u,g-p,R-E).normalize(),t===Ui)s[5].setComponents(c+l,d+u,g+p,R+E).normalize();else if(t===ho)s[5].setComponents(l,u,p,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Sr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Sr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Sr)}intersectsSprite(e){Sr.center.set(0,0,0);let t=r0.distanceTo(e.center);return Sr.radius=.7071067811865476+t,Sr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Sr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Hl.x=s.normal.x>0?e.max.x:e.min.x,Hl.y=s.normal.y>0?e.max.y:e.min.y,Hl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Hl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},hd=new Ft,fc=class n{constructor(){this.coordinateSystem=Ui,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];hd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Qs),i[s].setFromProjectionMatrix(hd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Qs),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var er=class extends Zi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new xt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},fd=new Ft,Mf=new xo,Gl=new Yi,Vl=new W,br=class extends en{constructor(e=new sn,t=new er){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Gl.copy(i.boundingSphere),Gl.applyMatrix4(s),Gl.radius+=r,e.ray.intersectsSphere(Gl)===!1)return;fd.copy(s).invert(),Mf.copy(e.ray).applyMatrix4(fd);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=i.index,f=i.attributes.position;if(c!==null){let u=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let m=u,x=d;m<x;m++){let p=c.getX(m);Vl.fromBufferAttribute(f,p),ud(Vl,p,l,s,e,t,this)}}else{let u=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let m=u,x=d;m<x;m++)Vl.fromBufferAttribute(f,m),ud(Vl,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ud(n,e,t,i,s,r,o){let a=Mf.distanceSqToPoint(n);if(a<t){let l=new W;Mf.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var da=class extends oi{constructor(e=[],t=Hs,i,s,r,o,a,l,c,h){super(e,t,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Er=class extends oi{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Bs=class extends oi{constructor(e,t,i=Ki,s,r,o,a=gn,l=gn,c,h=us,f=1){if(h!==us&&h!==vs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new uo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},pa=class extends Bs{constructor(e,t=Ki,i=Hs,s,r,o=gn,a=gn,l,c=us){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,i,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ma=class extends oi{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},An=class n extends sn{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,d=0;m("z","y","x",-1,-1,i,t,e,o,r,0),m("z","y","x",1,-1,i,t,-e,o,r,1),m("x","z","y",1,1,e,i,t,s,o,2),m("x","z","y",1,-1,e,i,-t,s,o,3),m("x","y","z",1,-1,e,t,i,s,r,4),m("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new bt(c,3)),this.setAttribute("normal",new bt(h,3)),this.setAttribute("uv",new bt(f,2));function m(x,p,g,y,D,E,R,v,_,S,B){let P=E/_,k=R/S,q=E/2,G=R/2,T=v/2,w=_+1,N=S+1,A=0,I=0,L=new W;for(let U=0;U<N;U++){let H=U*k-G;for(let $=0;$<w;$++){let se=$*P-q;L[x]=se*y,L[p]=H*D,L[g]=T,c.push(L.x,L.y,L.z),L[x]=0,L[p]=0,L[g]=v>0?1:-1,h.push(L.x,L.y,L.z),f.push($/_),f.push(1-U/S),A+=1}}for(let U=0;U<S;U++)for(let H=0;H<_;H++){let $=u+H+w*U,se=u+H+w*(U+1),O=u+(H+1)+w*(U+1),K=u+(H+1)+w*U;l.push($,se,K),l.push(se,O,K),I+=6}a.addGroup(d,I,B),d+=I,u+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},tr=class n extends sn{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=t/2,f=Math.PI/2*e,u=t,d=2*f+u,m=i*2+r,x=s+1,p=new W,g=new W;for(let y=0;y<=m;y++){let D=0,E=0,R=0,v=0;if(y<=i){let B=y/i,P=B*Math.PI/2;E=-h-e*Math.cos(P),R=e*Math.sin(P),v=-e*Math.cos(P),D=B*f}else if(y<=i+r){let B=(y-i)/r;E=-h+B*t,R=e,v=0,D=f+B*u}else{let B=(y-i-r)/i,P=B*Math.PI/2;E=h+e*Math.sin(P),R=e*Math.cos(P),v=e*Math.sin(P),D=f+u+B*f}let _=Math.max(0,Math.min(1,D/d)),S=0;y===0?S=-.5/s:y===m&&(S=.5/s);for(let B=0;B<=s;B++){let P=B/s,k=P*Math.PI*2,q=Math.sin(k),G=Math.cos(k);g.x=-R*G,g.y=E,g.z=R*q,a.push(g.x,g.y,g.z),p.set(-R*G,v,R*q),p.normalize(),l.push(p.x,p.y,p.z),c.push(P+S,_)}if(y>0){let B=(y-1)*x;for(let P=0;P<s;P++){let k=B+P,q=B+P+1,G=y*x+P,T=y*x+P+1;o.push(k,q,G),o.push(q,T,G)}}}this.setIndex(o),this.setAttribute("position",new bt(a,3)),this.setAttribute("normal",new bt(l,3)),this.setAttribute("uv",new bt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},nr=class n extends sn{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new W,h=new ge;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=t;f++,u+=3){let d=i+f/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/e+1)/2,h.y=(o[u+1]/e+1)/2,l.push(h.x,h.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new bt(o,3)),this.setAttribute("normal",new bt(a,3)),this.setAttribute("uv",new bt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Wn=class n extends sn{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],m=0,x=[],p=i/2,g=0;y(),o===!1&&(e>0&&D(!0),t>0&&D(!1)),this.setIndex(h),this.setAttribute("position",new bt(f,3)),this.setAttribute("normal",new bt(u,3)),this.setAttribute("uv",new bt(d,2));function y(){let E=new W,R=new W,v=0,_=(t-e)/i;for(let S=0;S<=r;S++){let B=[],P=S/r,k=P*(t-e)+e;for(let q=0;q<=s;q++){let G=q/s,T=G*l+a,w=Math.sin(T),N=Math.cos(T);R.x=k*w,R.y=-P*i+p,R.z=k*N,f.push(R.x,R.y,R.z),E.set(w,_,N).normalize(),u.push(E.x,E.y,E.z),d.push(G,1-P),B.push(m++)}x.push(B)}for(let S=0;S<s;S++)for(let B=0;B<r;B++){let P=x[B][S],k=x[B+1][S],q=x[B+1][S+1],G=x[B][S+1];(e>0||B!==0)&&(h.push(P,k,G),v+=3),(t>0||B!==r-1)&&(h.push(k,q,G),v+=3)}c.addGroup(g,v,0),g+=v}function D(E){let R=m,v=new ge,_=new W,S=0,B=E===!0?e:t,P=E===!0?1:-1;for(let q=1;q<=s;q++)f.push(0,p*P,0),u.push(0,P,0),d.push(.5,.5),m++;let k=m;for(let q=0;q<=s;q++){let T=q/s*l+a,w=Math.cos(T),N=Math.sin(T);_.x=B*N,_.y=p*P,_.z=B*w,f.push(_.x,_.y,_.z),u.push(0,P,0),v.x=w*.5+.5,v.y=N*.5*P+.5,d.push(v.x,v.y),m++}for(let q=0;q<s;q++){let G=R+q,T=k+q;E===!0?h.push(T,T+1,G):h.push(T+1,T,G),S+=3}c.addGroup(g,S,E===!0?1:2),g+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Rn=class n extends Wn{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ai=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){_t("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],u=i[s+1]-h,d=(o-h)/u;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new ge:new W);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new W,s=[],r=[],o=[],a=new W,l=new Ft;for(let d=0;d<=e;d++){let m=d/e;s[d]=this.getTangentAt(m,new W)}r[0]=new W,o[0]=new W;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),u<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Pt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Pt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},yo=class extends Ai{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ge){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},uc=class extends yo{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function eu(){let n=0,e=0,t=0,i=0;function s(r,o,a,l){n=r,e=a,t=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+f)+(l-a)/f;u*=h,d*=h,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var dd=new W,pd=new W,df=new eu,pf=new eu,mf=new eu,li=class extends Ai{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new W){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(pd.subVectors(s[0],s[1]).add(s[0]),c=pd);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(dd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=dd),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(u),d),p=Math.pow(u.distanceToSquared(h),d);x<1e-4&&(x=1),m<1e-4&&(m=x),p<1e-4&&(p=x),df.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,m,x,p),pf.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,m,x,p),mf.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,m,x,p)}else this.curveType==="catmullrom"&&(df.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),pf.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),mf.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return i.set(df.calc(l),pf.calc(l),mf.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new W().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function md(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,l=n*a;return(2*t-2*i+r+o)*l+(-3*t+3*i-2*r-o)*a+r*n+t}function o0(n,e){let t=1-n;return t*t*e}function a0(n,e){return 2*(1-n)*n*e}function l0(n,e){return n*n*e}function Qo(n,e,t,i){return o0(n,e)+a0(n,t)+l0(n,i)}function c0(n,e){let t=1-n;return t*t*t*e}function h0(n,e){let t=1-n;return 3*t*t*n*e}function f0(n,e){return 3*(1-n)*n*n*e}function u0(n,e){return n*n*n*e}function ea(n,e,t,i,s){return c0(n,e)+h0(n,t)+f0(n,i)+u0(n,s)}var ga=class extends Ai{constructor(e=new ge,t=new ge,i=new ge,s=new ge){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new ge){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ea(e,s.x,r.x,o.x,a.x),ea(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},dc=class extends Ai{constructor(e=new W,t=new W,i=new W,s=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new W){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ea(e,s.x,r.x,o.x,a.x),ea(e,s.y,r.y,o.y,a.y),ea(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},_a=class extends Ai{constructor(e=new ge,t=new ge){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ge){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ge){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vo=class extends Ai{constructor(e=new W,t=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new W){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new W){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xa=class extends Ai{constructor(e=new ge,t=new ge,i=new ge){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ge){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Qo(e,s.x,r.x,o.x),Qo(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ya=class extends Ai{constructor(e=new W,t=new W,i=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new W){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Qo(e,s.x,r.x,o.x),Qo(e,s.y,r.y,o.y),Qo(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ir=class extends Ai{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ge){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return i.set(md(a,l.x,c.x,h.x,f.x),md(a,l.y,c.y,h.y,f.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new ge().fromArray(s))}return this}},pc=Object.freeze({__proto__:null,ArcCurve:uc,CatmullRomCurve3:li,CubicBezierCurve:ga,CubicBezierCurve3:dc,EllipseCurve:yo,LineCurve:_a,LineCurve3:vo,QuadraticBezierCurve:xa,QuadraticBezierCurve3:ya,SplineCurve:ir}),mc=class extends Ai{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new pc[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new pc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ji=class extends mc{constructor(e){super(),this.type="Path",this.currentPoint=new ge,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new _a(this.currentPoint.clone(),new ge(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new xa(this.currentPoint.clone(),new ge(e,t),new ge(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new ga(this.currentPoint.clone(),new ge(e,t),new ge(i,s),new ge(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new ir(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,r,o,a,l),this}absellipse(e,t,i,s,r,o,a,l){let c=new yo(e,t,i,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},jn=class extends Ji{constructor(e){super(e),this.uuid=ur(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Ji().fromJSON(s))}return this}};function d0(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=pp(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=x0(n,e,r,t)),n.length>80*t){a=n[0],l=n[1];let h=a,f=l;for(let u=t;u<s;u+=t){let d=n[u],m=n[u+1];d<a&&(a=d),m<l&&(l=m),d>h&&(h=d),m>f&&(f=m)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return va(r,o,t,a,l,c,0),o}function pp(n,e,t,i,s){let r;if(s===C0(n,e,t,i)>0)for(let o=e;o<t;o+=i)r=gd(o/i|0,n[o],n[o+1],r);else for(let o=t-i;o>=e;o-=i)r=gd(o/i|0,n[o],n[o+1],r);return r&&Mo(r,r.next)&&(Sa(r),r=r.next),r}function Tr(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Mo(t,t.next)||mn(t.prev,t,t.next)===0)){if(Sa(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function va(n,e,t,i,s,r,o){if(!n)return;!o&&r&&b0(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?m0(n,i,s,r):p0(n)){e.push(l.i,n.i,c.i),Sa(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=g0(Tr(n),e),va(n,e,t,i,s,r,2)):o===2&&_0(n,e,t,i,s,r):va(Tr(n),e,t,i,s,r,1);break}}}function p0(n){let e=n.prev,t=n,i=n.next;if(mn(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,l=t.y,c=i.y,h=Math.min(s,r,o),f=Math.min(a,l,c),u=Math.max(s,r,o),d=Math.max(a,l,c),m=i.next;for(;m!==e;){if(m.x>=h&&m.x<=u&&m.y>=f&&m.y<=d&&jo(s,a,r,l,o,c,m.x,m.y)&&mn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function m0(n,e,t,i){let s=n.prev,r=n,o=n.next;if(mn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,u=o.y,d=Math.min(a,l,c),m=Math.min(h,f,u),x=Math.max(a,l,c),p=Math.max(h,f,u),g=Sf(d,m,e,t,i),y=Sf(x,p,e,t,i),D=n.prevZ,E=n.nextZ;for(;D&&D.z>=g&&E&&E.z<=y;){if(D.x>=d&&D.x<=x&&D.y>=m&&D.y<=p&&D!==s&&D!==o&&jo(a,h,l,f,c,u,D.x,D.y)&&mn(D.prev,D,D.next)>=0||(D=D.prevZ,E.x>=d&&E.x<=x&&E.y>=m&&E.y<=p&&E!==s&&E!==o&&jo(a,h,l,f,c,u,E.x,E.y)&&mn(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;D&&D.z>=g;){if(D.x>=d&&D.x<=x&&D.y>=m&&D.y<=p&&D!==s&&D!==o&&jo(a,h,l,f,c,u,D.x,D.y)&&mn(D.prev,D,D.next)>=0)return!1;D=D.prevZ}for(;E&&E.z<=y;){if(E.x>=d&&E.x<=x&&E.y>=m&&E.y<=p&&E!==s&&E!==o&&jo(a,h,l,f,c,u,E.x,E.y)&&mn(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function g0(n,e){let t=n;do{let i=t.prev,s=t.next.next;!Mo(i,s)&&gp(i,t,t.next,s)&&Ma(i,s)&&Ma(s,i)&&(e.push(i.i,t.i,s.i),Sa(t),Sa(t.next),t=n=s),t=t.next}while(t!==n);return Tr(t)}function _0(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&w0(o,a)){let l=_p(o,a);o=Tr(o,o.next),l=Tr(l,l.next),va(o,e,t,i,s,r,0),va(l,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function x0(n,e,t,i){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*i,l=r<o-1?e[r+1]*i:n.length,c=pp(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(T0(c))}s.sort(y0);for(let r=0;r<s.length;r++)t=v0(s[r],t);return t}function y0(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function v0(n,e){let t=M0(n,e);if(!t)return e;let i=_p(t,n);return Tr(i,i.next),Tr(t,t.next)}function M0(n,e){let t=e,i=n.x,s=n.y,r=-1/0,o;if(Mo(n,t))return t;do{if(Mo(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=i&&f>r&&(r=f,o=t.x<t.next.x?t:t.next,f===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&mp(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){let f=Math.abs(s-t.y)/(i-t.x);Ma(t,n)&&(f<h||f===h&&(t.x>o.x||t.x===o.x&&S0(o,t)))&&(o=t,h=f)}t=t.next}while(t!==a);return o}function S0(n,e){return mn(n.prev,n,e.prev)<0&&mn(e.next,n,n.next)<0}function b0(n,e,t,i){let s=n;do s.z===0&&(s.z=Sf(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,E0(s)}function E0(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let o=i,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,t*=2}while(e>1);return n}function Sf(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function T0(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function mp(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function jo(n,e,t,i,s,r,o,a){return!(n===o&&e===a)&&mp(n,e,t,i,s,r,o,a)}function w0(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!A0(n,e)&&(Ma(n,e)&&Ma(e,n)&&R0(n,e)&&(mn(n.prev,n,e.prev)||mn(n,e.prev,e))||Mo(n,e)&&mn(n.prev,n,n.next)>0&&mn(e.prev,e,e.next)>0)}function mn(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Mo(n,e){return n.x===e.x&&n.y===e.y}function gp(n,e,t,i){let s=Wl(mn(n,e,t)),r=Wl(mn(n,e,i)),o=Wl(mn(t,i,n)),a=Wl(mn(t,i,e));return!!(s!==r&&o!==a||s===0&&kl(n,t,e)||r===0&&kl(n,i,e)||o===0&&kl(t,n,i)||a===0&&kl(t,e,i))}function kl(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Wl(n){return n>0?1:n<0?-1:0}function A0(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&gp(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Ma(n,e){return mn(n.prev,n,n.next)<0?mn(n,e,n.next)>=0&&mn(n,n.prev,e)>=0:mn(n,e,n.prev)<0||mn(n,n.next,e)<0}function R0(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function _p(n,e){let t=bf(n.i,n.x,n.y),i=bf(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function gd(n,e,t,i){let s=bf(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Sa(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function bf(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function C0(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Ef=class{static triangulate(e,t,i=2){return d0(e,t,i)}},fs=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];_d(e),xd(i,e);let o=e.length;t.forEach(_d);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,xd(i,t[l]);let a=Ef.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function _d(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function xd(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var sr=class n extends sn{constructor(e=new jn([new ge(.5,.5),new ge(-.5,.5),new ge(-.5,-.5),new ge(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new bt(s,3)),this.setAttribute("uv",new bt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:P0,D,E=!1,R,v,_,S;if(g){D=g.getSpacedPoints(h),E=!0,u=!1;let te=g.isCatmullRomCurve3?g.closed:!1;R=g.computeFrenetFrames(h,te),v=new W,_=new W,S=new W}u||(p=0,d=0,m=0,x=0);let B=a.extractPoints(c),P=B.shape,k=B.holes;!fs.isClockWise(P)&&(P=P.reverse());for(let te=0,pe=k.length;te<pe;te++){let me=k[te];fs.isClockWise(me)&&(k[te]=me.reverse())}function G(te){let me=10000000000000001e-36,Xe=te[0];for(let Le=1;Le<=te.length;Le++){let ut=Le%te.length,je=te[ut],Rt=je.x-Xe.x,Lt=je.y-Xe.y,Vt=Rt*Rt+Lt*Lt,Y=Math.max(Math.abs(je.x),Math.abs(je.y),Math.abs(Xe.x),Math.abs(Xe.y)),Kt=me*Y*Y;if(Vt<=Kt){te.splice(ut,1),Le--;continue}Xe=je}}G(P),k.forEach(G);let T=k.length,w=P;for(let te=0;te<T;te++){let pe=k[te];P=P.concat(pe)}function N(te,pe,me){return pe||ft("ExtrudeGeometry: vec does not exist"),te.clone().addScaledVector(pe,me)}let A=P.length;function I(te,pe,me){let Xe,Le,ut,je=te.x-pe.x,Rt=te.y-pe.y,Lt=me.x-te.x,Vt=me.y-te.y,Y=je*je+Rt*Rt,Kt=je*Vt-Rt*Lt;if(Math.abs(Kt)>Number.EPSILON){let At=Math.sqrt(Y),Yt=Math.sqrt(Lt*Lt+Vt*Vt),Re=pe.x-Rt/At,dn=pe.y+je/At,ot=me.x-Vt/Yt,gt=me.y+Lt/Yt,F=((ot-Re)*Vt-(gt-dn)*Lt)/(je*Vt-Rt*Lt);Xe=Re+je*F-te.x,Le=dn+Rt*F-te.y;let M=Xe*Xe+Le*Le;if(M<=2)return new ge(Xe,Le);ut=Math.sqrt(M/2)}else{let At=!1;je>Number.EPSILON?Lt>Number.EPSILON&&(At=!0):je<-Number.EPSILON?Lt<-Number.EPSILON&&(At=!0):Math.sign(Rt)===Math.sign(Vt)&&(At=!0),At?(Xe=-Rt,Le=je,ut=Math.sqrt(Y)):(Xe=je,Le=Rt,ut=Math.sqrt(Y/2))}return new ge(Xe/ut,Le/ut)}let L=[];for(let te=0,pe=w.length,me=pe-1,Xe=te+1;te<pe;te++,me++,Xe++)me===pe&&(me=0),Xe===pe&&(Xe=0),L[te]=I(w[te],w[me],w[Xe]);let U=[],H,$=L.concat();for(let te=0,pe=T;te<pe;te++){let me=k[te];H=[];for(let Xe=0,Le=me.length,ut=Le-1,je=Xe+1;Xe<Le;Xe++,ut++,je++)ut===Le&&(ut=0),je===Le&&(je=0),H[Xe]=I(me[Xe],me[ut],me[je]);U.push(H),$=$.concat(H)}let se;if(p===0)se=fs.triangulateShape(w,k);else{let te=[],pe=[];for(let me=0;me<p;me++){let Xe=me/p,Le=d*Math.cos(Xe*Math.PI/2),ut=m*Math.sin(Xe*Math.PI/2)+x;for(let je=0,Rt=w.length;je<Rt;je++){let Lt=N(w[je],L[je],ut);Ie(Lt.x,Lt.y,-Le),Xe===0&&te.push(Lt)}for(let je=0,Rt=T;je<Rt;je++){let Lt=k[je];H=U[je];let Vt=[];for(let Y=0,Kt=Lt.length;Y<Kt;Y++){let At=N(Lt[Y],H[Y],ut);Ie(At.x,At.y,-Le),Xe===0&&Vt.push(At)}Xe===0&&pe.push(Vt)}}se=fs.triangulateShape(te,pe)}let O=se.length,K=m+x;for(let te=0;te<A;te++){let pe=u?N(P[te],$[te],K):P[te];E?(_.copy(R.normals[0]).multiplyScalar(pe.x),v.copy(R.binormals[0]).multiplyScalar(pe.y),S.copy(D[0]).add(_).add(v),Ie(S.x,S.y,S.z)):Ie(pe.x,pe.y,0)}for(let te=1;te<=h;te++)for(let pe=0;pe<A;pe++){let me=u?N(P[pe],$[pe],K):P[pe];E?(_.copy(R.normals[te]).multiplyScalar(me.x),v.copy(R.binormals[te]).multiplyScalar(me.y),S.copy(D[te]).add(_).add(v),Ie(S.x,S.y,S.z)):Ie(me.x,me.y,f/h*te)}for(let te=p-1;te>=0;te--){let pe=te/p,me=d*Math.cos(pe*Math.PI/2),Xe=m*Math.sin(pe*Math.PI/2)+x;for(let Le=0,ut=w.length;Le<ut;Le++){let je=N(w[Le],L[Le],Xe);Ie(je.x,je.y,f+me)}for(let Le=0,ut=k.length;Le<ut;Le++){let je=k[Le];H=U[Le];for(let Rt=0,Lt=je.length;Rt<Lt;Rt++){let Vt=N(je[Rt],H[Rt],Xe);E?Ie(Vt.x,Vt.y+D[h-1].y,D[h-1].x+me):Ie(Vt.x,Vt.y,f+me)}}}oe(),fe();function oe(){let te=s.length/3;if(u){let pe=0,me=A*pe;for(let Xe=0;Xe<O;Xe++){let Le=se[Xe];Ne(Le[2]+me,Le[1]+me,Le[0]+me)}pe=h+p*2,me=A*pe;for(let Xe=0;Xe<O;Xe++){let Le=se[Xe];Ne(Le[0]+me,Le[1]+me,Le[2]+me)}}else{for(let pe=0;pe<O;pe++){let me=se[pe];Ne(me[2],me[1],me[0])}for(let pe=0;pe<O;pe++){let me=se[pe];Ne(me[0]+A*h,me[1]+A*h,me[2]+A*h)}}i.addGroup(te,s.length/3-te,0)}function fe(){let te=s.length/3,pe=0;ae(w,pe),pe+=w.length;for(let me=0,Xe=k.length;me<Xe;me++){let Le=k[me];ae(Le,pe),pe+=Le.length}i.addGroup(te,s.length/3-te,1)}function ae(te,pe){let me=te.length;for(;--me>=0;){let Xe=me,Le=me-1;Le<0&&(Le=te.length-1);for(let ut=0,je=h+p*2;ut<je;ut++){let Rt=A*ut,Lt=A*(ut+1),Vt=pe+Xe+Rt,Y=pe+Le+Rt,Kt=pe+Le+Lt,At=pe+Xe+Lt;ye(Vt,Y,Kt,At)}}}function Ie(te,pe,me){l.push(te),l.push(pe),l.push(me)}function Ne(te,pe,me){qe(te),qe(pe),qe(me);let Xe=s.length/3,Le=y.generateTopUV(i,s,Xe-3,Xe-2,Xe-1);Te(Le[0]),Te(Le[1]),Te(Le[2])}function ye(te,pe,me,Xe){qe(te),qe(pe),qe(Xe),qe(pe),qe(me),qe(Xe);let Le=s.length/3,ut=y.generateSideWallUV(i,s,Le-6,Le-3,Le-2,Le-1);Te(ut[0]),Te(ut[1]),Te(ut[3]),Te(ut[1]),Te(ut[2]),Te(ut[3])}function qe(te){s.push(l[te*3+0]),s.push(l[te*3+1]),s.push(l[te*3+2])}function Te(te){r.push(te.x),r.push(te.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return I0(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];i.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new pc[s.type]().fromJSON(s)),new n(i,e.options)}},P0={generateTopUV:function(n,e,t,i,s){let r=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new ge(r,o),new ge(a,l),new ge(c,h)]},generateSideWallUV:function(n,e,t,i,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[i*3],h=e[i*3+1],f=e[i*3+2],u=e[s*3],d=e[s*3+1],m=e[s*3+2],x=e[r*3],p=e[r*3+1],g=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ge(o,1-l),new ge(c,1-f),new ge(u,1-m),new ge(x,1-g)]:[new ge(a,1-l),new ge(h,1-f),new ge(d,1-m),new ge(p,1-g)]}};function I0(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var $i=class n extends sn{constructor(e=[new ge(0,-.5),new ge(.5,0),new ge(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Pt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,f=new W,u=new ge,d=new W,m=new W,x=new W,p=0,g=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:p=e[y+1].x-e[y].x,g=e[y+1].y-e[y].y,d.x=g*1,d.y=-p,d.z=g*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:p=e[y+1].x-e[y].x,g=e[y+1].y-e[y].y,d.x=g*1,d.y=-p,d.z=g*0,m.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(m)}for(let y=0;y<=t;y++){let D=i+y*h*s,E=Math.sin(D),R=Math.cos(D);for(let v=0;v<=e.length-1;v++){f.x=e[v].x*E,f.y=e[v].y,f.z=e[v].x*R,o.push(f.x,f.y,f.z),u.x=y/t,u.y=v/(e.length-1),a.push(u.x,u.y);let _=l[3*v+0]*E,S=l[3*v+1],B=l[3*v+0]*R;c.push(_,S,B)}}for(let y=0;y<t;y++)for(let D=0;D<e.length-1;D++){let E=D+y*e.length,R=E,v=E+e.length,_=E+e.length+1,S=E+1;r.push(R,v,S),r.push(_,S,v)}this.setIndex(r),this.setAttribute("position",new bt(o,3)),this.setAttribute("uv",new bt(a,2)),this.setAttribute("normal",new bt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var Cn=class n extends sn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,f=e/a,u=t/l,d=[],m=[],x=[],p=[];for(let g=0;g<h;g++){let y=g*u-o;for(let D=0;D<c;D++){let E=D*f-r;m.push(E,-y,0),x.push(0,0,1),p.push(D/a),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<a;y++){let D=y+c*g,E=y+c*(g+1),R=y+1+c*(g+1),v=y+1+c*g;d.push(D,E,v),d.push(E,R,v)}this.setIndex(d),this.setAttribute("position",new bt(m,3)),this.setAttribute("normal",new bt(x,3)),this.setAttribute("uv",new bt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},ba=class n extends sn{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],f=e,u=(t-e)/s,d=new W,m=new ge;for(let x=0;x<=s;x++){for(let p=0;p<=i;p++){let g=r+p/i*o;d.x=f*Math.cos(g),d.y=f*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/t+1)/2,m.y=(d.y/t+1)/2,h.push(m.x,m.y)}f+=u}for(let x=0;x<s;x++){let p=x*(i+1);for(let g=0;g<i;g++){let y=g+p,D=y,E=y+i+1,R=y+i+2,v=y+1;a.push(D,E,v),a.push(E,R,v)}}this.setIndex(a),this.setAttribute("position",new bt(l,3)),this.setAttribute("normal",new bt(c,3)),this.setAttribute("uv",new bt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},_s=class n extends sn{constructor(e=new jn([new ge(0,.5),new ge(-.5,-.5),new ge(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new bt(s,3)),this.setAttribute("normal",new bt(r,3)),this.setAttribute("uv",new bt(o,2));function c(h){let f=s.length/3,u=h.extractPoints(t),d=u.shape,m=u.holes;fs.isClockWise(d)===!1&&(d=d.reverse());for(let p=0,g=m.length;p<g;p++){let y=m[p];fs.isClockWise(y)===!0&&(m[p]=y.reverse())}let x=fs.triangulateShape(d,m);for(let p=0,g=m.length;p<g;p++){let y=m[p];d=d.concat(y)}for(let p=0,g=d.length;p<g;p++){let y=d[p];s.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let p=0,g=x.length;p<g;p++){let y=x[p],D=y[0]+f,E=y[1]+f,R=y[2]+f;i.push(D,E,R),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return L0(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];i.push(o)}return new n(i,e.curveSegments)}};function L0(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}var Xn=class n extends sn{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new W,u=new W,d=[],m=[],x=[],p=[];for(let g=0;g<=i;g++){let y=[],D=g/i,E=o+D*a,R=e*Math.cos(E),v=Math.sqrt(e*e-R*R),_=0;g===0&&o===0?_=.5/t:g===i&&l===Math.PI&&(_=-.5/t);for(let S=0;S<=t;S++){let B=S/t,P=s+B*r;f.x=-v*Math.cos(P),f.y=R,f.z=v*Math.sin(P),m.push(f.x,f.y,f.z),u.copy(f).normalize(),x.push(u.x,u.y,u.z),p.push(B+_,1-D),y.push(c++)}h.push(y)}for(let g=0;g<i;g++)for(let y=0;y<t;y++){let D=h[g][y+1],E=h[g][y],R=h[g+1][y],v=h[g+1][y+1];(g!==0||o>0)&&d.push(D,E,v),(g!==i-1||l<Math.PI)&&d.push(E,R,v)}this.setIndex(d),this.setAttribute("position",new bt(m,3)),this.setAttribute("normal",new bt(x,3)),this.setAttribute("uv",new bt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var pi=class n extends sn{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],f=[],u=new W,d=new W,m=new W;for(let x=0;x<=i;x++){let p=o+x/i*a;for(let g=0;g<=s;g++){let y=g/s*r;d.x=(e+t*Math.cos(p))*Math.cos(y),d.y=(e+t*Math.cos(p))*Math.sin(y),d.z=t*Math.sin(p),c.push(d.x,d.y,d.z),u.x=e*Math.cos(y),u.y=e*Math.sin(y),m.subVectors(d,u).normalize(),h.push(m.x,m.y,m.z),f.push(g/s),f.push(x/i)}}for(let x=1;x<=i;x++)for(let p=1;p<=s;p++){let g=(s+1)*x+p-1,y=(s+1)*(x-1)+p-1,D=(s+1)*(x-1)+p,E=(s+1)*x+p;l.push(g,y,E),l.push(y,D,E)}this.setIndex(l),this.setAttribute("position",new bt(c,3)),this.setAttribute("normal",new bt(h,3)),this.setAttribute("uv",new bt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var mi=class n extends sn{constructor(e=new ya(new W(-1,-1,0),new W(-1,1,0),new W(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new W,l=new W,c=new ge,h=new W,f=[],u=[],d=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new bt(f,3)),this.setAttribute("normal",new bt(u,3)),this.setAttribute("uv",new bt(d,2));function x(){for(let D=0;D<t;D++)p(D);p(r===!1?t:0),y(),g()}function p(D){h=e.getPointAt(D/t,h);let E=o.normals[D],R=o.binormals[D];for(let v=0;v<=s;v++){let _=v/s*Math.PI*2,S=Math.sin(_),B=-Math.cos(_);l.x=B*E.x+S*R.x,l.y=B*E.y+S*R.y,l.z=B*E.z+S*R.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,f.push(a.x,a.y,a.z)}}function g(){for(let D=1;D<=t;D++)for(let E=1;E<=s;E++){let R=(s+1)*(D-1)+(E-1),v=(s+1)*D+(E-1),_=(s+1)*D+E,S=(s+1)*(D-1)+E;m.push(R,v,S),m.push(v,_,S)}}function y(){for(let D=0;D<=t;D++)for(let E=0;E<=s;E++)c.x=D/t,c.y=E/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new pc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Lr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(yd(s))s.isRenderTargetTexture?(_t("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(yd(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Qn(n){let e={};for(let t=0;t<n.length;t++){let i=Lr(n[t]);for(let s in i)e[s]=i[s]}return e}function yd(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function D0(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function tu(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:zt.workingColorSpace}var xp={clone:Lr,merge:Qn},N0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,U0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Oi=class extends Zi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=N0,this.fragmentShader=U0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Lr(e.uniforms),this.uniformsGroups=D0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new xt().setHex(s.value);break;case"v2":this.uniforms[i].value=new ge().fromArray(s.value);break;case"v3":this.uniforms[i].value=new W().fromArray(s.value);break;case"v4":this.uniforms[i].value=new nn().fromArray(s.value);break;case"m3":this.uniforms[i].value=new vt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Ft().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},gc=class extends Oi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ci=class extends Zi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=za,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ms,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},xs=class extends ci{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ge(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new xt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new xt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new xt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return Pt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Fi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Fi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Ea=class extends Zi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=za,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ms,this.combine=Ic,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},_c=class extends Zi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=jd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},xc=class extends Zi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ro(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Xl(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var rr=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},yc=class extends rr{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xf,endingEnd:xf}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case yf:r=e,a=2*t-i;break;case vf:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case yf:o=e,l=2*i-t;break;case vf:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,m=(i-t)/(s-t),x=m*m,p=x*m,g=-u*p+2*u*x-u*m,y=(1+u)*p+(-1.5-2*u)*x+(-.5+u)*m+1,D=(-1-d)*p+(1.5+d)*x+.5*m,E=d*p-d*x;for(let R=0;R!==a;++R)r[R]=g*o[h+R]+y*o[c+R]+D*o[l+R]+E*o[f+R];return r}},vc=class extends rr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(s-t),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},Mc=class extends rr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Sc=class extends rr{interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let m=(i-t)/(s-t),x=1-m;for(let p=0;p!==a;++p)r[p]=o[c+p]*x+o[l+p]*m;return r}let u=a*2,d=e-1;for(let m=0;m!==a;++m){let x=o[c+m],p=o[l+m],g=d*u+m*2,y=f[g],D=f[g+1],E=e*u+m*2,R=h[E],v=h[E+1],_=O0(i,t,y,R,s);r[m]=yp(_,x,D,v,p)}return r}};function yp(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function F0(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function O0(n,e,t,i,s){let r=(n-e)/(s-e);for(let o=0;o<8;o++){let a=yp(r,e,t,i,s)-n;if(Math.abs(a)<1e-10)break;let l=F0(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Ri=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ro(t,this.TimeBufferType),this.values=ro(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ro(e.times,Array),values:ro(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Xl(e.settings)&&(i.settings={inTangents:ro(e.settings.inTangents,Array),outTangents:ro(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Mc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new vc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new yc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Sc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ta:t=this.InterpolantFactoryMethodDiscrete;break;case rc:t=this.InterpolantFactoryMethodLinear;break;case Jl:t=this.InterpolantFactoryMethodSmooth;break;case _f:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return _t("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ta;case this.InterpolantFactoryMethodLinear:return rc;case this.InterpolantFactoryMethodSmooth:return Jl;case this.InterpolantFactoryMethodBezier:return _f}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Xl(this.settings)&&(vd(this.settings.inTangents,e),vd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Xl(this.settings)&&(Md(this.settings.inTangents,e),Md(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ft("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(ft("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){ft("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){ft("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Bm(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){ft("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Jl,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let f=a*i,u=f-i,d=f+i;for(let m=0;m!==i;++m){let x=t[f+m];if(x!==t[u+m]||x!==t[d+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*i,u=o*i;for(let d=0;d!==i;++d)t[u+d]=t[f+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Xl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function vd(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Md(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Ri.prototype.ValueTypeName="";Ri.prototype.TimeBufferType=Float32Array;Ri.prototype.ValueBufferType=Float32Array;Ri.prototype.DefaultInterpolation=rc;var or=class extends Ri{constructor(e,t,i){super(e,t,i)}};or.prototype.ValueTypeName="bool";or.prototype.ValueBufferType=Array;or.prototype.DefaultInterpolation=ta;or.prototype.InterpolantFactoryMethodLinear=void 0;or.prototype.InterpolantFactoryMethodSmooth=void 0;var bc=class extends Ri{constructor(e,t,i,s){super(e,t,i,s)}};bc.prototype.ValueTypeName="color";var Ec=class extends Ri{constructor(e,t,i,s){super(e,t,i,s)}};Ec.prototype.ValueTypeName="number";var Tc=class extends rr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)ps.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ta=class extends Ri{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Tc(this.times,this.values,this.getValueSize(),e)}};Ta.prototype.ValueTypeName="quaternion";Ta.prototype.InterpolantFactoryMethodSmooth=void 0;var ar=class extends Ri{constructor(e,t,i){super(e,t,i)}};ar.prototype.ValueTypeName="string";ar.prototype.ValueBufferType=Array;ar.prototype.DefaultInterpolation=ta;ar.prototype.InterpolantFactoryMethodLinear=void 0;ar.prototype.InterpolantFactoryMethodSmooth=void 0;var wc=class extends Ri{constructor(e,t,i,s){super(e,t,i,s)}};wc.prototype.ValueTypeName="vector";var Ac=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],m=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},vp=new Ac,Rc=class{constructor(e){this.manager=e!==void 0?e:vp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Rc.DEFAULT_MATERIAL_NAME="__DEFAULT";var So=class extends en{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new xt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},bo=class extends So{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.groundColor=new xt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},gf=new Ft,Sd=new W,bd=new W,wa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ge(512,512),this.mapType=gi,this.map=null,this.mapPass=null,this.matrix=new Ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qs,this._frameExtents=new ge(1,1),this._viewportCount=1,this._viewports=[new nn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Sd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Sd),bd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(bd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){gf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(gf,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===ho||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(gf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ql=new W,Yl=new ps,cs=new W,Aa=class extends en{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ft,this.projectionMatrix=new Ft,this.projectionMatrixInverse=new Ft,this.coordinateSystem=Ui,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ql,Yl,cs),cs.x===1&&cs.y===1&&cs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ql,Yl,cs.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(ql,Yl,cs),cs.x===1&&cs.y===1&&cs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ql,Yl,cs.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ks=new W,Ed=new ge,Td=new ge,kn=class extends Aa{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=oc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Vh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return oc*2*Math.atan(Math.tan(Vh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ks.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ks.x,Ks.y).multiplyScalar(-e/Ks.z),Ks.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ks.x,Ks.y).multiplyScalar(-e/Ks.z)}getViewSize(e,t){return this.getViewBounds(e,Ed,Td),t.subVectors(Td,Ed)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Vh*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Tf=class extends wa{constructor(){super(new kn(90,1,.5,500)),this.isPointLightShadow=!0}},zs=class extends So{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Tf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ra=class extends Aa{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},wf=class extends wa{constructor(){super(new Ra(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Eo=class extends So{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.target=new en,this.shadow=new wf}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var oo=-90,ao=1,To=class extends en{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new kn(oo,ao,e,t);s.layers=this.layers,this.add(s);let r=new kn(oo,ao,e,t);r.layers=this.layers,this.add(r);let o=new kn(oo,ao,e,t);o.layers=this.layers,this.add(o);let a=new kn(oo,ao,e,t);a.layers=this.layers,this.add(a);let l=new kn(oo,ao,e,t);l.layers=this.layers,this.add(l);let c=new kn(oo,ao,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Ui)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ho)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,u,d),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Cc=class extends kn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var nu="\\[\\]\\.:\\/",B0=new RegExp("["+nu+"]","g"),iu="[^"+nu+"]",z0="[^"+nu.replace("\\.","")+"]",H0=/((?:WC+[\/:])*)/.source.replace("WC",iu),G0=/(WCOD+)?/.source.replace("WCOD",z0),V0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",iu),k0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",iu),W0=new RegExp("^"+H0+G0+V0+k0+"$"),X0=["material","materials","bones","map"],Zl=["__proto__","constructor","prototype"],Af=class{constructor(e,t,i){let s=i||ln.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},ln=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(B0,"")}static parseTrackName(e){let t=W0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);X0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){_t("PropertyBinding: No target node found for track: "+this.path+".");return}if(Zl.includes(i)||Zl.includes(t.objectIndex)||Zl.includes(s)||Zl.includes(r)){ft("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ft("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ft("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ft("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){ft("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){ft("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;ft("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){ft("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ln.Composite=Af;ln.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ln.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ln.prototype.GetterByBindingType=[ln.prototype._getValue_direct,ln.prototype._getValue_array,ln.prototype._getValue_arrayElement,ln.prototype._getValue_toArray];ln.prototype.SetterByBindingTypeAndVersioning=[[ln.prototype._setValue_direct,ln.prototype._setValue_direct_setNeedsUpdate,ln.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ln.prototype._setValue_array,ln.prototype._setValue_array_setNeedsUpdate,ln.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ln.prototype._setValue_arrayElement,ln.prototype._setValue_arrayElement_setNeedsUpdate,ln.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ln.prototype._setValue_fromArray,ln.prototype._setValue_fromArray_setNeedsUpdate,ln.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Jy=new Float32Array(1);var wd=new Ft,Ca=class{constructor(e,t,i=0,s=1/0){this.ray=new xo(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new po,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ft("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return wd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(wd),this}intersectObject(e,t=!0,i=[]){return Rf(e,this,i,t),i.sort(Ad),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Rf(e[s],this,i,t);return i.sort(Ad),i}};function Ad(n,e){return n.distance-e.distance}function Rf(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Rf(r[o],e,t,!0)}}var cu=class cu{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};cu.prototype.isMatrix2=!0;var Cf=cu;function su(n,e,t,i){let s=q0(i);switch(t){case Yf:return n*e;case Fc:return n*e/s.components*s.byteLength;case Oc:return n*e/s.components*s.byteLength;case fr:return n*e*2/s.components*s.byteLength;case Bc:return n*e*2/s.components*s.byteLength;case Zf:return n*e*3/s.components*s.byteLength;case Qi:return n*e*4/s.components*s.byteLength;case zc:return n*e*4/s.components*s.byteLength;case Da:case Na:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ua:case Fa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Gc:case kc:return Math.max(n,16)*Math.max(e,8)/4;case Hc:case Vc:return Math.max(n,8)*Math.max(e,8)/2;case Wc:case Xc:case Yc:case Zc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case qc:case Oa:case Jc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case $c:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Kc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case jc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Qc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case eh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case th:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case nh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case ih:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case sh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case rh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case oh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case ah:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case lh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case ch:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case hh:case fh:case uh:return Math.ceil(n/4)*Math.ceil(e/4)*16;case dh:case ph:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ba:case mh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function q0(n){switch(n){case gi:case kf:return{byteLength:1,components:1};case Ao:case Wf:case ji:return{byteLength:2,components:1};case Nc:case Uc:return{byteLength:2,components:4};case Ki:case Dc:case Ci:return{byteLength:4,components:1};case Xf:case qf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?_t("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Vp(){let n=null,e=!1,t=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Z0(n){let e=new WeakMap;function t(l,c){let h=l.array,f=l.usage,u=h.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,h,f),l.onUploadCallback();let m;if(h instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=n.HALF_FLOAT;else if(h instanceof Uint16Array)m=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=n.SHORT;else if(h instanceof Uint32Array)m=n.UNSIGNED_INT;else if(h instanceof Int32Array)m=n.INT;else if(h instanceof Int8Array)m=n.BYTE;else if(h instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let f=c.array,u=c.updateRanges;if(n.bindBuffer(h,l),u.length===0)n.bufferSubData(h,0,f);else{u.sort(s);let d=0;for(let m=1;m<u.length;m++){let x=u[d],p=u[m];p.start<=x.start+x.count+1?x.count=Math.max(x.count,p.start+p.count-x.start):(++d,u[d]=p)}u.length=d+1;for(let m=0,x=u.length;m<x;m++){let p=u[m];n.bufferSubData(h,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var J0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$0=`#ifdef USE_ALPHAHASH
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
#endif`,K0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,j0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Q0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,eg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tg=`#ifdef USE_AOMAP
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
#endif`,ng=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ig=`#ifdef USE_BATCHING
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
#endif`,sg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,rg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,og=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ag=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,lg=`#ifdef USE_IRIDESCENCE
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
#endif`,cg=`#ifdef USE_BUMPMAP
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
#endif`,hg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,fg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ug=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,dg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,pg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,mg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,gg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,_g=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,xg=`#define PI 3.141592653589793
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
} // validated`,yg=`vec3 transformedNormal = objectNormal;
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
#endif`,vg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Mg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Sg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Eg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Tg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wg=`#ifdef USE_ENVMAP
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
#endif`,Ag=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Rg=`#ifdef USE_ENVMAP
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
#endif`,Cg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Pg=`#ifdef USE_ENVMAP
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
#endif`,Ig=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Lg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Dg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ng=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ug=`#ifdef USE_GRADIENTMAP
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
}`,Fg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Og=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Bg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,zg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Hg=`#ifdef USE_ANISOTROPY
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
#endif`,Gg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Vg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,kg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Wg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xg=`PhysicalMaterial material;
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
#endif`,qg=`uniform sampler2D dfgLUT;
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
}`,Yg=`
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
#endif`,Zg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Jg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$g=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Kg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,e_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,t_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,n_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,i_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,s_=`#if defined( USE_POINTS_UV )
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
#endif`,r_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,o_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,a_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,l_=`#if defined( USE_MORPHCOLORS )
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
#endif`,c_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,h_=`#ifdef USE_MORPHTARGETS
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
#endif`,f_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,u_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,d_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,p_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,m_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,g_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,__=`#ifdef USE_NORMALMAP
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
#endif`,x_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,y_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,v_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,M_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,S_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,b_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,E_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,T_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,w_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,A_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,R_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,C_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,P_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,I_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,L_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,D_=`float getShadowMask() {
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
}`,N_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,U_=`#ifdef USE_SKINNING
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
#endif`,F_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,O_=`#ifdef USE_SKINNING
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
#endif`,B_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,z_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,H_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,G_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,V_=`#ifdef USE_TRANSMISSION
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
#endif`,k_=`#ifdef USE_TRANSMISSION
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
#endif`,W_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,X_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Y_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Z_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,J_=`uniform sampler2D t2D;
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
}`,$_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,K_=`uniform float backgroundBlurriness;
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
}`,j_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Q_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ex=`#include <common>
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
}`,tx=`#if DEPTH_PACKING == 3200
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
}`,nx=`#define DISTANCE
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
}`,ix=`#define DISTANCE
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
}`,sx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,rx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ox=`uniform float scale;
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
}`,ax=`uniform vec3 diffuse;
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
}`,lx=`#include <common>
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
}`,cx=`uniform vec3 diffuse;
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
}`,hx=`#define LAMBERT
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
}`,fx=`#define LAMBERT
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
}`,ux=`#define MATCAP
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
}`,dx=`#define MATCAP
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
}`,px=`#define NORMAL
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
}`,mx=`#define NORMAL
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
}`,gx=`#define PHONG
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
}`,_x=`#define PHONG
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
}`,xx=`#define STANDARD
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
}`,yx=`#define STANDARD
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
}`,vx=`#define TOON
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
}`,Mx=`#define TOON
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
}`,Sx=`uniform float size;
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
}`,bx=`uniform vec3 diffuse;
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
}`,Ex=`#include <common>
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
}`,Tx=`uniform vec3 color;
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
}`,wx=`uniform float rotation;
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
}`,Ax=`uniform vec3 diffuse;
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
}`,It={alphahash_fragment:J0,alphahash_pars_fragment:$0,alphamap_fragment:K0,alphamap_pars_fragment:j0,alphatest_fragment:Q0,alphatest_pars_fragment:eg,aomap_fragment:tg,aomap_pars_fragment:ng,batching_pars_vertex:ig,batching_vertex:sg,begin_vertex:rg,beginnormal_vertex:og,bsdfs:ag,iridescence_fragment:lg,bumpmap_pars_fragment:cg,clipping_planes_fragment:hg,clipping_planes_pars_fragment:fg,clipping_planes_pars_vertex:ug,clipping_planes_vertex:dg,color_fragment:pg,color_pars_fragment:mg,color_pars_vertex:gg,color_vertex:_g,common:xg,defaultnormal_vertex:yg,displacementmap_pars_vertex:vg,displacementmap_vertex:Mg,emissivemap_fragment:Sg,emissivemap_pars_fragment:bg,colorspace_fragment:Eg,colorspace_pars_fragment:Tg,envmap_fragment:wg,envmap_common_pars_fragment:Ag,envmap_pars_fragment:Rg,envmap_pars_vertex:Cg,envmap_physical_pars_fragment:Hg,envmap_vertex:Pg,fog_vertex:Ig,fog_pars_vertex:Lg,fog_fragment:Dg,fog_pars_fragment:Ng,gradientmap_pars_fragment:Ug,lightmap_pars_fragment:Fg,lights_lambert_fragment:Og,lights_lambert_pars_fragment:Bg,lights_pars_begin:zg,lights_toon_fragment:Gg,lights_toon_pars_fragment:Vg,lights_phong_fragment:kg,lights_phong_pars_fragment:Wg,lights_physical_fragment:Xg,lights_physical_pars_fragment:qg,lights_fragment_begin:Yg,lights_fragment_maps:Zg,lights_fragment_end:Jg,lightprobes_pars_fragment:$g,logdepthbuf_fragment:Kg,logdepthbuf_pars_fragment:jg,logdepthbuf_pars_vertex:Qg,logdepthbuf_vertex:e_,map_fragment:t_,map_pars_fragment:n_,map_particle_fragment:i_,map_particle_pars_fragment:s_,metalnessmap_fragment:r_,metalnessmap_pars_fragment:o_,morphinstance_vertex:a_,morphcolor_vertex:l_,morphnormal_vertex:c_,morphtarget_pars_vertex:h_,morphtarget_vertex:f_,normal_fragment_begin:u_,normal_fragment_maps:d_,normal_pars_fragment:p_,normal_pars_vertex:m_,normal_vertex:g_,normalmap_pars_fragment:__,clearcoat_normal_fragment_begin:x_,clearcoat_normal_fragment_maps:y_,clearcoat_pars_fragment:v_,iridescence_pars_fragment:M_,opaque_fragment:S_,packing:b_,premultiplied_alpha_fragment:E_,project_vertex:T_,dithering_fragment:w_,dithering_pars_fragment:A_,roughnessmap_fragment:R_,roughnessmap_pars_fragment:C_,shadowmap_pars_fragment:P_,shadowmap_pars_vertex:I_,shadowmap_vertex:L_,shadowmask_pars_fragment:D_,skinbase_vertex:N_,skinning_pars_vertex:U_,skinning_vertex:F_,skinnormal_vertex:O_,specularmap_fragment:B_,specularmap_pars_fragment:z_,tonemapping_fragment:H_,tonemapping_pars_fragment:G_,transmission_fragment:V_,transmission_pars_fragment:k_,uv_pars_fragment:W_,uv_pars_vertex:X_,uv_vertex:q_,worldpos_vertex:Y_,background_vert:Z_,background_frag:J_,backgroundCube_vert:$_,backgroundCube_frag:K_,cube_vert:j_,cube_frag:Q_,depth_vert:ex,depth_frag:tx,distance_vert:nx,distance_frag:ix,equirect_vert:sx,equirect_frag:rx,linedashed_vert:ox,linedashed_frag:ax,meshbasic_vert:lx,meshbasic_frag:cx,meshlambert_vert:hx,meshlambert_frag:fx,meshmatcap_vert:ux,meshmatcap_frag:dx,meshnormal_vert:px,meshnormal_frag:mx,meshphong_vert:gx,meshphong_frag:_x,meshphysical_vert:xx,meshphysical_frag:yx,meshtoon_vert:vx,meshtoon_frag:Mx,points_vert:Sx,points_frag:bx,shadow_vert:Ex,shadow_frag:Tx,sprite_vert:wx,sprite_frag:Ax},Va=class extends wi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new da(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new An(5,5,5),r=new Oi({name:"CubemapFromEquirect",uniforms:Lr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:qn,blending:Ar});r.uniforms.tEquirect.value=t;let o=new cn(s,r),a=t.minFilter;return t.minFilter===Pr&&(t.minFilter=ri),new To(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},vh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new To(1,10,null),this._boxMesh=new cn(new An(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===Hs||e.mapping===hr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sp(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Mp(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Mp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Mh(n,e,t){return new Va(n,{minFilter:Pr,generateMipmaps:e,type:ji,colorSpace:na,depthBuffer:t})}function Po(n,e,t){return new Oi({name:n,uniforms:e,vertexShader:It.cube_vert,fragmentShader:t,side:qn,blending:Ar,depthTest:!1,depthWrite:!1})}function Mp(n){return Po(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Sp(n){return Po(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Rx=256,bp=256,Cx=512,uu=class{constructor(e){this._cubeMapGenerator=new vh(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(gh(6/r),16),Rx),a=Math.min(2*o,bp),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=Mh(o,!1,!1),i.texture.minFilter=ri);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Px());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Hs||e.mapping===hr?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(gh(s),bp),Cx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Mh(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Px(){return Po("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var We={common:{diffuse:{value:new xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new vt}},envmap:{envMap:{value:null},envMapRotation:{value:new vt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new vt},normalScale:{value:new ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0},uvTransform:{value:new vt}},sprite:{diffuse:{value:new xt(16777215)},opacity:{value:1},center:{value:new ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}}},Ss={basic:{uniforms:Qn([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.fog]),vertexShader:It.meshbasic_vert,fragmentShader:It.meshbasic_frag},lambert:{uniforms:Qn([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new xt(0)},envMapIntensity:{value:1}}]),vertexShader:It.meshlambert_vert,fragmentShader:It.meshlambert_frag},phong:{uniforms:Qn([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new xt(0)},specular:{value:new xt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:It.meshphong_vert,fragmentShader:It.meshphong_frag},standard:{uniforms:Qn([We.common,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.roughnessmap,We.metalnessmap,We.fog,We.lights,{emissive:{value:new xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:It.meshphysical_vert,fragmentShader:It.meshphysical_frag},toon:{uniforms:Qn([We.common,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.gradientmap,We.fog,We.lights,{emissive:{value:new xt(0)}}]),vertexShader:It.meshtoon_vert,fragmentShader:It.meshtoon_frag},matcap:{uniforms:Qn([We.common,We.bumpmap,We.normalmap,We.displacementmap,We.fog,{matcap:{value:null}}]),vertexShader:It.meshmatcap_vert,fragmentShader:It.meshmatcap_frag},points:{uniforms:Qn([We.points,We.fog]),vertexShader:It.points_vert,fragmentShader:It.points_frag},dashed:{uniforms:Qn([We.common,We.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:It.linedashed_vert,fragmentShader:It.linedashed_frag},depth:{uniforms:Qn([We.common,We.displacementmap]),vertexShader:It.depth_vert,fragmentShader:It.depth_frag},normal:{uniforms:Qn([We.common,We.bumpmap,We.normalmap,We.displacementmap,{opacity:{value:1}}]),vertexShader:It.meshnormal_vert,fragmentShader:It.meshnormal_frag},sprite:{uniforms:Qn([We.sprite,We.fog]),vertexShader:It.sprite_vert,fragmentShader:It.sprite_frag},background:{uniforms:{uvTransform:{value:new vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:It.background_vert,fragmentShader:It.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new vt}},vertexShader:It.backgroundCube_vert,fragmentShader:It.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:It.cube_vert,fragmentShader:It.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:It.equirect_vert,fragmentShader:It.equirect_frag},distance:{uniforms:Qn([We.common,We.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:It.distance_vert,fragmentShader:It.distance_frag},shadow:{uniforms:Qn([We.lights,We.fog,{color:{value:new xt(0)},opacity:{value:1}}]),vertexShader:It.shadow_vert,fragmentShader:It.shadow_frag}};Ss.physical={uniforms:Qn([Ss.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new vt},clearcoatNormalScale:{value:new ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new vt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new vt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new vt},sheen:{value:0},sheenColor:{value:new xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new vt},transmissionSamplerSize:{value:new ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new vt},attenuationDistance:{value:0},attenuationColor:{value:new xt(0)},specularColor:{value:new xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new vt},anisotropyVector:{value:new ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new vt}}]),vertexShader:It.meshphysical_vert,fragmentShader:It.meshphysical_frag};var xh={r:0,b:0,g:0},Ix=new Ft,kp=new vt;kp.set(-1,0,0,0,1,0,0,0,1);function Lx(n,e,t,i,s,r){let o=new xt(0),a=s===!0?0:1,l,c,h=null,f=0,u=null,d=new WeakMap,m=null;function x(R){let v=R.isScene===!0?R.background:null;if(v&&v.isTexture){let _=v.mapping;(_===Hs||_===hr||_===Ia||_===La)&&R.backgroundBlurriness>0&&v.isPMREMTexture===!1?v=p(R):v=e.get(v)}return v}function p(R){let v=R.background,_=d.get(R);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},d.set(R,_));let S=R.backgroundBlurriness;if(_.texture!==v||_.version!==v.pmremVersion||_.blurriness!==S){let B=v.image;if(!(B&&(v.isCubeTexture===!0?B.length===6&&B.includes(void 0)===!1:B.height>0)))return null;m===null&&(m=new uu(n)),_.renderTarget=m.fromTexture(v,S,_.renderTarget),_.texture!==v&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),v.addEventListener("dispose",_.onTextureDispose),_.texture=v),_.version=v.pmremVersion,_.blurriness=S}return _.renderTarget.texture}function g(R){let v=!1,_=x(R);_===null?D(o,a):_&&_.isColor&&(D(_,1),v=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||v)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(R,v){let _=x(v);_&&_.isCubeTexture?(c===void 0&&(c=new cn(new An(1,1,1),new Oi({name:"BackgroundCubeMaterial",uniforms:Lr(Ss.backgroundCube.uniforms),vertexShader:Ss.backgroundCube.vertexShader,fragmentShader:Ss.backgroundCube.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,B,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ix.makeRotationFromEuler(v.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(kp),c.material.toneMapped=zt.getTransfer(_.colorSpace)!==Zt,(h!==_||f!==_.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=_,f=_.version,u=n.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new cn(new Cn(2,2),new Oi({name:"BackgroundMaterial",uniforms:Lr(Ss.background.uniforms),vertexShader:Ss.background.vertexShader,fragmentShader:Ss.background.fragmentShader,side:lr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=zt.getTransfer(_.colorSpace)!==Zt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||f!==_.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=_,f=_.version,u=n.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function D(R,v){R.getRGB(xh,tu(n)),t.buffers.color.setClear(xh.r,xh.g,xh.b,v,r)}function E(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return o},setClearColor:function(R,v=1){o.set(R),a=v,D(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(R){a=R,D(o,a)},render:g,addToRenderList:y,dispose:E}}function Dx(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(k,q,G,T,w){let N=!1,A=f(k,T,G,q);r!==A&&(r=A,c(r.object)),N=d(k,T,G,w),N&&m(k,T,G,w),w!==null&&e.update(w,n.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,E(k,q,G,T),w!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(w).buffer))}function l(){return n.createVertexArray()}function c(k){return n.bindVertexArray(k)}function h(k){return n.deleteVertexArray(k)}function f(k,q,G,T){let w=T.wireframe===!0,N=i[q.id];N===void 0&&(N={},i[q.id]=N);let A=k.isInstancedMesh===!0?k.id:0,I=N[A];I===void 0&&(I={},N[A]=I);let L=I[G.id];L===void 0&&(L={},I[G.id]=L);let U=L[w];return U===void 0&&(U=u(l()),L[w]=U),U}function u(k){let q=[],G=[],T=[];for(let w=0;w<t;w++)q[w]=0,G[w]=0,T[w]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:q,enabledAttributes:G,attributeDivisors:T,object:k,attributes:{},index:null}}function d(k,q,G,T){let w=r.attributes,N=q.attributes,A=0,I=G.getAttributes();for(let L in I)if(I[L].location>=0){let H=w[L],$=N[L];if($===void 0&&(L==="instanceMatrix"&&k.instanceMatrix&&($=k.instanceMatrix),L==="instanceColor"&&k.instanceColor&&($=k.instanceColor)),H===void 0||H.attribute!==$||$&&H.data!==$.data)return!0;A++}return r.attributesNum!==A||r.index!==T}function m(k,q,G,T){let w={},N=q.attributes,A=0,I=G.getAttributes();for(let L in I)if(I[L].location>=0){let H=N[L];H===void 0&&(L==="instanceMatrix"&&k.instanceMatrix&&(H=k.instanceMatrix),L==="instanceColor"&&k.instanceColor&&(H=k.instanceColor));let $={};$.attribute=H,H&&H.data&&($.data=H.data),w[L]=$,A++}r.attributes=w,r.attributesNum=A,r.index=T}function x(){let k=r.newAttributes;for(let q=0,G=k.length;q<G;q++)k[q]=0}function p(k){g(k,0)}function g(k,q){let G=r.newAttributes,T=r.enabledAttributes,w=r.attributeDivisors;G[k]=1,T[k]===0&&(n.enableVertexAttribArray(k),T[k]=1),w[k]!==q&&(n.vertexAttribDivisor(k,q),w[k]=q)}function y(){let k=r.newAttributes,q=r.enabledAttributes;for(let G=0,T=q.length;G<T;G++)q[G]!==k[G]&&(n.disableVertexAttribArray(G),q[G]=0)}function D(k,q,G,T,w,N,A){A===!0?n.vertexAttribIPointer(k,q,G,w,N):n.vertexAttribPointer(k,q,G,T,w,N)}function E(k,q,G,T){x();let w=T.attributes,N=G.getAttributes(),A=q.defaultAttributeValues;for(let I in N){let L=N[I];if(L.location>=0){let U=w[I];if(U===void 0&&(I==="instanceMatrix"&&k.instanceMatrix&&(U=k.instanceMatrix),I==="instanceColor"&&k.instanceColor&&(U=k.instanceColor)),U!==void 0){let H=U.normalized,$=U.itemSize,se=e.get(U);if(se===void 0)continue;let O=se.buffer,K=se.type,oe=se.bytesPerElement,fe=K===n.INT||K===n.UNSIGNED_INT||U.gpuType===Dc;if(U.isInterleavedBufferAttribute){let ae=U.data,Ie=ae.isInterleavedBuffer===!0?ae.stride:ae.itemSize,Ne=U.offset;if(ae.isInstancedInterleavedBuffer||ae.isInstancedBufferAttribute){for(let ye=0;ye<L.locationSize;ye++)g(L.location+ye,ae.meshPerAttribute);k.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let ye=0;ye<L.locationSize;ye++)p(L.location+ye);n.bindBuffer(n.ARRAY_BUFFER,O);for(let ye=0;ye<L.locationSize;ye++)D(L.location+ye,$/L.locationSize,K,H,Ie*oe,(Ne+$/L.locationSize*ye)*oe,fe)}else{if(U.isInstancedBufferAttribute){for(let ae=0;ae<L.locationSize;ae++)g(L.location+ae,U.meshPerAttribute);k.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let ae=0;ae<L.locationSize;ae++)p(L.location+ae);n.bindBuffer(n.ARRAY_BUFFER,O);for(let ae=0;ae<L.locationSize;ae++)D(L.location+ae,$/L.locationSize,K,H,$*oe,$/L.locationSize*ae*oe,fe)}}else if(A!==void 0){let H=A[I];if(H!==void 0)switch(H.length){case 2:n.vertexAttrib2fv(L.location,H);break;case 3:n.vertexAttrib3fv(L.location,H);break;case 4:n.vertexAttrib4fv(L.location,H);break;default:n.vertexAttrib1fv(L.location,H)}}}}y()}function R(){B();for(let k in i){let q=i[k];for(let G in q){let T=q[G];for(let w in T){let N=T[w];for(let A in N)h(N[A].object),delete N[A];delete T[w]}}delete i[k]}}function v(k){if(i[k.id]===void 0)return;let q=i[k.id];for(let G in q){let T=q[G];for(let w in T){let N=T[w];for(let A in N)h(N[A].object),delete N[A];delete T[w]}}delete i[k.id]}function _(k){for(let q in i){let G=i[q];for(let T in G){let w=G[T];if(w[k.id]===void 0)continue;let N=w[k.id];for(let A in N)h(N[A].object),delete N[A];delete w[k.id]}}}function S(k){for(let q in i){let G=i[q],T=k.isInstancedMesh===!0?k.id:0,w=G[T];if(w!==void 0){for(let N in w){let A=w[N];for(let I in A)h(A[I].object),delete A[I];delete w[N]}delete G[T],Object.keys(G).length===0&&delete i[q]}}}function B(){P(),o=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:B,resetDefaultState:P,dispose:R,releaseStatesOfGeometry:v,releaseStatesOfObject:S,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:p,disableUnusedAttributes:y}}function Nx(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];t.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Ux(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==Qi&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let S=_===ji&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==gi&&_!==Ci&&!S&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(_t("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&_t("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&_t("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),D=n.getParameter(n.MAX_VARYING_VECTORS),E=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=n.getParameter(n.MAX_SAMPLES),v=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:y,maxVaryings:D,maxFragmentUniforms:E,maxSamples:R,samples:v}}function Fx(n){let e=this,t=null,i=0,s=!1,r=!1,o=new qi,a=new vt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||i!==0||s;return s=u,i=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,d){let m=f.clippingPlanes,x=f.clipIntersection,p=f.clipShadows,g=n.get(f);if(!s||m===null||m.length===0||r&&!p)r?h(null):c();else{let y=r?0:i,D=y*4,E=g.clippingState||null;l.value=E,E=h(m,u,D,d);for(let R=0;R!==D;++R)E[R]=t[R];g.clippingState=E,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(f,u,d,m){let x=f!==null?f.length:0,p=null;if(x!==0){if(p=l.value,m!==!0||p===null){let g=d+x*4,y=u.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<g)&&(p=new Float32Array(g));for(let D=0,E=d;D!==x;++D,E+=4)o.copy(f[D]).applyMatrix4(y,a),o.normal.toArray(p,E),p[E+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}var Ep=256,Ox=3,Bx=20,Wp=256,Xp=16,zx=3,Hx=new W,Gx=new xt,Co=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new vh(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=Hx}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(Gx));let p=new To(i,s,h);return p.position.copy(a),p.update(l,e),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=m,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ep,gh(e))}_fromTexture(e,t){e.mapping===Hs||e.mapping===hr?this._setSize(e.image.length===0?Ep:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Mh(e,!1,!1),i=Math.log2(e)-Ox;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Mh(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Vx(),this._integrationMaterial=kx());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Xp);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-zx)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Wp*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Wx());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function Vx(){return Po("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Wp}u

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
	`)}function kx(){return Po("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Xp}},`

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
	`)}function Wx(){return Po("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Bx}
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
	`)}function Xx(n){let e=new WeakMap,t=new WeakMap,i=null;function s(u,d=!1){return u==null?null:d?o(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===Ia||d===La)if(e.has(u)){let m=e.get(u).texture;return a(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let x=new Va(m.height);return x.fromEquirectangularTexture(n,u),e.set(u,x),u.addEventListener("dispose",c),a(x.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,m=d===Ia||d===La,x=d===Hs||d===hr;if(m||x){let p=t.get(u),g=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return i===null&&(i=new Co(n)),p=m?i.fromEquirectangular(u,p):i.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),p.texture;if(p!==void 0)return p.texture;{let y=u.image;return m&&y&&y.height>0||x&&y&&l(y)?(i===null&&(i=new Co(n)),p=m?i.fromEquirectangular(u):i.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function a(u,d){return d===Ia?u.mapping=Hs:d===La&&(u.mapping=hr),u}function l(u){let d=0,m=6;for(let x=0;x<m;x++)u[x]!==void 0&&d++;return d===m}function c(u){let d=u.target;d.removeEventListener("dispose",c);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function f(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function qx(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Fi("WebGLRenderer: "+i+" extension not supported."),s}}}function Yx(n,e,t,i){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let p in m.attributes)e.remove(m.attributes[p]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let x=r.get(m);x&&(e.remove(x),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function h(m){let x=m.attributes;for(let p in x)e.update(x[p],n.ARRAY_BUFFER)}function f(m){let x=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let y=x!==null?x.count:p.count-1,D=p.count>=65535?la:aa,E=new D(Math.ceil(y/3)*6,1),R=E.array;if(x!==null){let _=x.array;g=x.version;for(let S=0,B=0;S<y;S+=3){let P=_[S+0],k=_[S+1],q=_[S+2];R[B++]=P,R[B++]=k,R[B++]=k,R[B++]=q,R[B++]=q,R[B++]=P}}else{g=p.version;for(let _=0,S=0;_<y;_+=3){let B=_+0,P=_+1,k=_+2;R[S++]=B,R[S++]=P,R[S++]=P,R[S++]=k,R[S++]=k,R[S++]=B}}E.version=g;let v=r.get(m);v&&e.remove(v),r.set(m,E)}function u(m){let x=r.get(m);if(x){let p=m.index;p!==null&&x.version<p.version&&f(m)}else f(m);return r.get(m)}function d(){for(let m in s){let x=s[m].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function Zx(n,e,t){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,u){n.drawElements(i,u,r,f*o),t.update(u,i,1)}function c(f,u,d){d!==0&&(n.drawElementsInstanced(i,u,r,f*o,d),t.update(u,i,d))}function h(f,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,f,0,d);let x=0;for(let p=0;p<d;p++)x+=u[p];t.update(x,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Jx(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:ft("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function $x(n,e,t){let i=new WeakMap,s=new nn;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==f){let B=function(){_.dispose(),i.delete(a),a.removeEventListener("dispose",B)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],D=0;d===!0&&(D=1),m===!0&&(D=2),x===!0&&(D=3);let E=a.attributes.position.count*D,R=1;E>e.maxTextureSize&&(R=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let v=new Float32Array(E*R*4*f),_=new oa(v,E,R,f);_.type=Ci,_.needsUpdate=!0;let S=D*4;for(let P=0;P<f;P++){let k=p[P],q=g[P],G=y[P],T=E*R*4*P;for(let w=0;w<k.count;w++){let N=w*S;d===!0&&(s.fromBufferAttribute(k,w),v[T+N+0]=s.x,v[T+N+1]=s.y,v[T+N+2]=s.z,v[T+N+3]=0),m===!0&&(s.fromBufferAttribute(q,w),v[T+N+4]=s.x,v[T+N+5]=s.y,v[T+N+6]=s.z,v[T+N+7]=0),x===!0&&(s.fromBufferAttribute(G,w),v[T+N+8]=s.x,v[T+N+9]=s.y,v[T+N+10]=s.z,v[T+N+11]=G.itemSize===4?s.w:1)}}u={count:f,texture:_,size:new ge(E,R)},i.set(a,u),a.addEventListener("dispose",B)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function Kx(n,e,t,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,u=e.get(c,f);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var jx={[Uf]:"LINEAR_TONE_MAPPING",[Ff]:"REINHARD_TONE_MAPPING",[Of]:"CINEON_TONE_MAPPING",[Bf]:"ACES_FILMIC_TONE_MAPPING",[Hf]:"AGX_TONE_MAPPING",[Pa]:"NEUTRAL_TONE_MAPPING",[zf]:"CUSTOM_TONE_MAPPING"};function Qx(n,e,t,i,s,r){let o=new wi(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new sn;h.setAttribute("position",new bt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new bt([0,2,0,0,2,0],2));let f=new gc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new cn(h,f),d=new Ra(-1,1,1,-1,0,1),m=null,x=null,p=!1,g,y=null,D=[],E=!1,R=performance.now();this.setSize=function(v,_){o.setSize(v,_),a!==null&&a.setSize(v,_),l!==null&&l.setSize(v,_);for(let S=0;S<D.length;S++){let B=D[S];B.setSize&&B.setSize(v,_)}},this.setEffects=function(v){D=v,E=D.length>0&&D[0].isRenderPass===!0;let _=o.width,S=o.height;D.length>0&&a===null&&(a=new wi(_,S,{type:ji,depthBuffer:!1,stencilBuffer:!1}),l=new wi(_,S,{type:ji,depthBuffer:!1,stencilBuffer:!1}));let B=s===!0&&D.some(P=>P.needsDepthTexture===!0);B!==(o.depthTexture!==null)&&(B===!0&&c===null&&(c=new Bs(_,S),r===!0&&(c.format=vs,c.type=Ir)),o.dispose(),o.depthTexture=B?c:null,o.resolveDepthBuffer=B,o.storeMultisampledDepthBuffer=B);for(let P=0;P<D.length;P++){let k=D[P];k.setSize&&k.setSize(_,S),B&&k.needsDepthTexture===!0&&k.setDepthTexture&&k.setDepthTexture(c)}},this.begin=function(v,_){if(p||v.toneMapping===ys&&D.length===0)return!1;if(y=_,_!==null){let S=_.width,B=_.height;(o.width!==S||o.height!==B)&&this.setSize(S,B)}return E===!1&&v.setRenderTarget(o),g=v.toneMapping,v.toneMapping=ys,!0},this.hasRenderPass=function(){return E},this.end=function(v){v.toneMapping=g,p=!0;let _=performance.now(),S=(_-R)/1e3;R=_;let B=o,P=a;for(let k=0;k<D.length;k++){let q=D[k];q.enabled!==!1&&(q.render(v,P,B,S),q.needsSwap!==!1&&(B=P,P=P===a?l:a))}if(m!==v.outputColorSpace||x!==v.toneMapping){m=v.outputColorSpace,x=v.toneMapping,f.defines={},zt.getTransfer(m)===Zt&&(f.defines.SRGB_TRANSFER="");let k=jx[x];k&&(f.defines[k]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=B.texture,v.setRenderTarget(y),v.render(u,d),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var qp=new oi,Yp=new Bs(1,1),Zp=new pa(1),Jp=new oa,$p=new cc,Kp=new da,Tp=[],wp=[],Ap=new Float32Array(16),Rp=new Float32Array(9),Cp=new Float32Array(4);function Io(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Tp[s];if(r===void 0&&(r=new Float32Array(s),Tp[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Pn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function In(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function bh(n,e){let t=wp[e];t===void 0&&(t=new Int32Array(e),wp[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function e1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function t1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pn(t,e))return;n.uniform2fv(this.addr,e),In(t,e)}}function n1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Pn(t,e))return;n.uniform3fv(this.addr,e),In(t,e)}}function i1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pn(t,e))return;n.uniform4fv(this.addr,e),In(t,e)}}function s1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Pn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),In(t,e)}else{if(Pn(t,i))return;Cp.set(i),n.uniformMatrix2fv(this.addr,!1,Cp),In(t,i)}}function r1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Pn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),In(t,e)}else{if(Pn(t,i))return;Rp.set(i),n.uniformMatrix3fv(this.addr,!1,Rp),In(t,i)}}function o1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Pn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),In(t,e)}else{if(Pn(t,i))return;Ap.set(i),n.uniformMatrix4fv(this.addr,!1,Ap),In(t,i)}}function a1(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function l1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pn(t,e))return;n.uniform2iv(this.addr,e),In(t,e)}}function c1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pn(t,e))return;n.uniform3iv(this.addr,e),In(t,e)}}function h1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pn(t,e))return;n.uniform4iv(this.addr,e),In(t,e)}}function f1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function u1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pn(t,e))return;n.uniform2uiv(this.addr,e),In(t,e)}}function d1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pn(t,e))return;n.uniform3uiv(this.addr,e),In(t,e)}}function p1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pn(t,e))return;n.uniform4uiv(this.addr,e),In(t,e)}}function Eh(n){return n.version===0&&(n.compareFunction=Kf,n.needsUpdate=!0),n}function m1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Eh(Yp):r=qp,t.setTexture2D(e||r,s)}function g1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||$p,s)}function _1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Eh(Zp):r=Kp,t.setTextureCube(e||r,s)}function x1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Jp,s)}function y1(n){switch(n){case 5126:return e1;case 35664:return t1;case 35665:return n1;case 35666:return i1;case 35674:return s1;case 35675:return r1;case 35676:return o1;case 5124:case 35670:return a1;case 35667:case 35671:return l1;case 35668:case 35672:return c1;case 35669:case 35673:return h1;case 5125:return f1;case 36294:return u1;case 36295:return d1;case 36296:return p1;case 35678:case 36198:case 36298:case 36306:case 35682:return m1;case 35679:case 36299:case 36307:return g1;case 35680:case 36300:case 36308:case 36293:return _1;case 36289:case 36303:case 36311:case 36292:return x1}}function v1(n,e){n.uniform1fv(this.addr,e)}function M1(n,e){let t=Io(e,this.size,2);n.uniform2fv(this.addr,t)}function S1(n,e){let t=Io(e,this.size,3);n.uniform3fv(this.addr,t)}function b1(n,e){let t=Io(e,this.size,4);n.uniform4fv(this.addr,t)}function E1(n,e){let t=Io(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function T1(n,e){let t=Io(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function w1(n,e){let t=Io(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function A1(n,e){n.uniform1iv(this.addr,e)}function R1(n,e){n.uniform2iv(this.addr,e)}function C1(n,e){n.uniform3iv(this.addr,e)}function P1(n,e){n.uniform4iv(this.addr,e)}function I1(n,e){n.uniform1uiv(this.addr,e)}function L1(n,e){n.uniform2uiv(this.addr,e)}function D1(n,e){n.uniform3uiv(this.addr,e)}function N1(n,e){n.uniform4uiv(this.addr,e)}function U1(n,e,t){let i=this.cache,s=e.length,r=bh(t,s);Pn(i,r)||(n.uniform1iv(this.addr,r),In(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Eh(Yp):o=qp;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function F1(n,e,t){let i=this.cache,s=e.length,r=bh(t,s);Pn(i,r)||(n.uniform1iv(this.addr,r),In(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||$p,r[o])}function O1(n,e,t){let i=this.cache,s=e.length,r=bh(t,s);Pn(i,r)||(n.uniform1iv(this.addr,r),In(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Eh(Zp):o=Kp;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function B1(n,e,t){let i=this.cache,s=e.length,r=bh(t,s);Pn(i,r)||(n.uniform1iv(this.addr,r),In(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Jp,r[o])}function z1(n){switch(n){case 5126:return v1;case 35664:return M1;case 35665:return S1;case 35666:return b1;case 35674:return E1;case 35675:return T1;case 35676:return w1;case 5124:case 35670:return A1;case 35667:case 35671:return R1;case 35668:case 35672:return C1;case 35669:case 35673:return P1;case 5125:return I1;case 36294:return L1;case 36295:return D1;case 36296:return N1;case 35678:case 36198:case 36298:case 36306:case 35682:return U1;case 35679:case 36299:case 36307:return F1;case 35680:case 36300:case 36308:case 36293:return O1;case 36289:case 36303:case 36311:case 36292:return B1}}var du=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=y1(t.type)}},pu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=z1(t.type)}},mu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},hu=/(\w+)(\])?(\[|\.)?/g;function Pp(n,e){n.seq.push(e),n.map[e.id]=e}function H1(n,e,t){let i=n.name,s=i.length;for(hu.lastIndex=0;;){let r=hu.exec(i),o=hu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Pp(t,c===void 0?new du(a,n,e):new pu(a,n,e));break}else{let f=t.map[a];f===void 0&&(f=new mu(a),Pp(t,f)),t=f}}}var Ro=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);H1(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function Ip(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var G1=37297,V1=0;function k1(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var Lp=new vt;function W1(n){zt._getMatrix(Lp,zt.workingColorSpace,n);let e=`mat3( ${Lp.elements.map(t=>t.toFixed(4))} )`;switch(zt.getTransfer(n)){case ia:return[e,"LinearTransferOETF"];case Zt:return[e,"sRGBTransferOETF"];default:return _t("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Dp(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+k1(n.getShaderSource(e),a)}else return r}function X1(n,e){let t=W1(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var q1={[Uf]:"Linear",[Ff]:"Reinhard",[Of]:"Cineon",[Bf]:"ACESFilmic",[Hf]:"AgX",[Pa]:"Neutral",[zf]:"Custom"};function Y1(n,e){let t=q1[e];return t===void 0?(_t("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var yh=new W;function Z1(){zt.getLuminanceCoefficients(yh);let n=yh.x.toFixed(4),e=yh.y.toFixed(4),t=yh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function J1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ga).join(`
`)}function $1(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function K1(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Ga(n){return n!==""}function Np(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Up(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var j1=/^[ \t]*#include +<([\w\d./]+)>/gm;function gu(n){return n.replace(j1,Q1)}function Q1(n,e){let t=It[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return gu(t)}var ey=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fp(n){return n.replace(ey,ty)}function ty(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Op(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var ny={[wr]:"SHADOWMAP_TYPE_PCF",[wo]:"SHADOWMAP_TYPE_VSM"};function iy(n){return ny[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var sy={[hr]:"ENVMAP_MODE_REFRACTION"};function ry(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":sy[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var oy={[Ic]:"ENVMAP_BLENDING_MULTIPLY",[Jd]:"ENVMAP_BLENDING_MIX",[$d]:"ENVMAP_BLENDING_ADD"};function ay(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":oy[n.combine]||"ENVMAP_BLENDING_NONE"}function ly(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=iy(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=ry(t),f=ay(t),u=J1(t),d=$1(r),m=s.createProgram(),x,p,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Ga).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Ga).join(`
`),p.length>0&&(p+=`
`)):(x=[Op(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ga).join(`
`),p=[Op(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ys?"#define TONE_MAPPING":"",t.toneMapping!==ys?It.tonemapping_pars_fragment:"",t.toneMapping!==ys?Y1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",It.colorspace_pars_fragment,X1("linearToOutputTexel",t.outputColorSpace),Z1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ga).join(`
`)),o=gu(o),o=Np(o,t),o=Up(o,t),a=gu(a),a=Np(a,t),a=Up(a,t),o=Fp(o),a=Fp(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",t.glslVersion===Qf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Qf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=g+x+o,D=g+p+a,E=Ip(s,s.VERTEX_SHADER,y),R=Ip(s,s.FRAGMENT_SHADER,D);s.attachShader(m,E),s.attachShader(m,R),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function v(P){if(n.debug.checkShaderErrors){let k=s.getProgramInfoLog(m)||"",q=s.getShaderInfoLog(E)||"",G=s.getShaderInfoLog(R)||"",T=k.trim(),w=q.trim(),N=G.trim(),A=!0,I=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(A=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,E,R);else{let L=Dp(s,E,"vertex"),U=Dp(s,R,"fragment");ft("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+T+`
`+L+`
`+U)}else T!==""?_t("WebGLProgram: Program Info Log:",T):(w===""||N==="")&&(I=!1);I&&(P.diagnostics={runnable:A,programLog:T,vertexShader:{log:w,prefix:x},fragmentShader:{log:N,prefix:p}})}s.deleteShader(E),s.deleteShader(R),_=new Ro(s,m),S=K1(s,m)}let _;this.getUniforms=function(){return _===void 0&&v(this),_};let S;this.getAttributes=function(){return S===void 0&&v(this),S};let B=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=s.getProgramParameter(m,G1)),B},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=V1++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=E,this.fragmentShader=R,this}var cy=0,_u=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new xu(e),t.set(e,i)),i}},xu=class{constructor(e){this.id=cy++,this.code=e,this.usedTimes=0}};function hy(n){return n===fr||n===Oa||n===Ba}function fy(n,e,t,i,s,r){let o=new po,a=new _u,l=new Set,c=[],h=new Map,f=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,S,B,P,k,q){let G=P.fog,T=k.geometry,w=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?P.environment:null,N=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,A=e.get(_.envMap||w,N),I=u[_.type],L=i.precision;_.precision!==null&&(L=i.getMaxPrecision(_.precision),L!==_.precision&&_t("WebGLProgram.getParameters:",_.precision,"not supported, using",L,"instead."));let U=T.morphAttributes.position||T.morphAttributes.normal||T.morphAttributes.color,H=U!==void 0?U.length:0,$=0;T.morphAttributes.position!==void 0&&($=1),T.morphAttributes.normal!==void 0&&($=2),T.morphAttributes.color!==void 0&&($=3);let se,O,K,oe;if(I){let ze=Ss[I];se=ze.vertexShader,O=ze.fragmentShader}else{se=_.vertexShader,O=_.fragmentShader;let ze=a.getVertexShaderStage(_),Et=a.getFragmentShaderStage(_);a.update(_,ze,Et),K=ze.id,oe=Et.id}let fe=n.getRenderTarget(),ae=n.state.buffers.depth.getReversed(),Ie=k.isInstancedMesh===!0,Ne=k.isBatchedMesh===!0,ye=!!_.map,qe=!!_.matcap,Te=!!A,te=Te&&A.isPMREMTexture===!0,pe=!!_.aoMap,me=!!_.lightMap,Xe=!!_.bumpMap&&_.wireframe===!1,Le=!!_.normalMap,ut=!!_.displacementMap,je=!!_.emissiveMap,Rt=!!_.metalnessMap,Lt=!!_.roughnessMap,Vt=_.anisotropy>0,Y=_.clearcoat>0,Kt=_.diffuseRoughness>0,At=_.dispersion>0,Yt=_.retroreflectivity>0,Re=_.iridescence>0,dn=_.sheen>0,ot=_.transmission>0,gt=Vt&&!!_.anisotropyMap,F=Y&&!!_.clearcoatMap,M=Y&&!!_.clearcoatNormalMap,ee=Y&&!!_.clearcoatRoughnessMap,Me=Kt&&!!_.diffuseRoughnessMap,de=Re&&!!_.iridescenceMap,Ce=Re&&!!_.iridescenceThicknessMap,Pe=dn&&!!_.sheenColorMap,ue=dn&&!!_.sheenRoughnessMap,ce=!!_.specularMap,De=!!_.specularColorMap,Ye=!!_.specularIntensityMap,V=ot&&!!_.transmissionMap,he=ot&&!!_.thicknessMap,xe=!!_.gradientMap,Ee=!!_.alphaMap,Oe=_.alphaTest>0,Be=!!_.alphaHash,lt=!!_.extensions,ve=ys;_.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(ve=n.toneMapping);let St=te?A.isCompressedCubeTexture?A.image[0].mipmaps:A.mipmaps:null,Qe={shaderID:I,shaderType:_.type,shaderName:_.name,vertexShader:se,fragmentShader:O,defines:_.defines,customVertexShaderID:K,customFragmentShaderID:oe,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:L,batching:Ne,batchingColor:Ne&&k._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&k.instanceColor!==null,instancingMorph:Ie&&k.morphTexture!==null,outputColorSpace:fe===null?n.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:zt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:ye,matcap:qe,envMap:Te,envMapMode:Te&&A.mapping,envMapPMREM:te,envMapMaxLod:te?St.length-1:null,envMapSize:te?St[0].width:null,aoMap:pe,lightMap:me,bumpMap:Xe,normalMap:Le,displacementMap:ut,emissiveMap:je,normalMapObjectSpace:Le&&_.normalMapType===Qd,normalMapTangentSpace:Le&&_.normalMapType===za,packedNormalMap:Le&&_.normalMapType===za&&hy(_.normalMap.format),metalnessMap:Rt,roughnessMap:Lt,anisotropy:Vt,anisotropyMap:gt,clearcoat:Y,clearcoatMap:F,clearcoatNormalMap:M,clearcoatRoughnessMap:ee,diffuseRoughness:Kt,diffuseRoughnessMap:Me,dispersion:At,retroreflection:Yt,iridescence:Re,iridescenceMap:de,iridescenceThicknessMap:Ce,sheen:dn,sheenColorMap:Pe,sheenRoughnessMap:ue,specularMap:ce,specularColorMap:De,specularIntensityMap:Ye,transmission:ot,transmissionMap:V,thicknessMap:he,gradientMap:xe,opaque:_.transparent===!1&&_.blending===cr&&_.alphaToCoverage===!1,alphaMap:Ee,alphaTest:Oe,alphaHash:Be,combine:_.combine,mapUv:ye&&d(_.map.channel),aoMapUv:pe&&d(_.aoMap.channel),lightMapUv:me&&d(_.lightMap.channel),bumpMapUv:Xe&&d(_.bumpMap.channel),normalMapUv:Le&&d(_.normalMap.channel),displacementMapUv:ut&&d(_.displacementMap.channel),emissiveMapUv:je&&d(_.emissiveMap.channel),metalnessMapUv:Rt&&d(_.metalnessMap.channel),roughnessMapUv:Lt&&d(_.roughnessMap.channel),anisotropyMapUv:gt&&d(_.anisotropyMap.channel),clearcoatMapUv:F&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:M&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ee&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Me&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:de&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:ue&&d(_.sheenRoughnessMap.channel),specularMapUv:ce&&d(_.specularMap.channel),specularColorMapUv:De&&d(_.specularColorMap.channel),specularIntensityMapUv:Ye&&d(_.specularIntensityMap.channel),transmissionMapUv:V&&d(_.transmissionMap.channel),thicknessMapUv:he&&d(_.thicknessMap.channel),alphaMapUv:Ee&&d(_.alphaMap.channel),vertexTangents:!!T.attributes.tangent&&(Le||Vt),vertexNormals:!!T.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!T.attributes.color&&T.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!T.attributes.uv&&(ye||Ee),fog:!!G,useFog:_.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||T.attributes.normal===void 0&&Le===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ae,skinning:k.isSkinnedMesh===!0,hasPositionAttribute:T.attributes.position!==void 0,morphTargets:T.morphAttributes.position!==void 0,morphNormals:T.morphAttributes.normal!==void 0,morphColors:T.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:$,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:q.filter(ze=>ze.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&B.length>0,shadowMapType:n.shadowMap.type,toneMapping:ve,decodeVideoTexture:ye&&_.map.isVideoTexture===!0&&zt.getTransfer(_.map.colorSpace)===Zt,decodeVideoTextureEmissive:je&&_.emissiveMap.isVideoTexture===!0&&zt.getTransfer(_.emissiveMap.colorSpace)===Zt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===un,flipSided:_.side===qn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:lt&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(lt&&_.extensions.multiDraw===!0||Ne)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Qe.vertexUv1s=l.has(1),Qe.vertexUv2s=l.has(2),Qe.vertexUv3s=l.has(3),l.clear(),Qe}function x(_){let S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(let B in _.defines)S.push(B),S.push(_.defines[B]);return _.isRawShaderMaterial===!1&&(p(S,_),g(S,_)),S.push(_.customProgramCacheKey),S.join()}function p(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapPMREM),_.push(S.envMapMaxLod),_.push(S.envMapSize),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.diffuseRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.numSunLights),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numSunLightShadows),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbeGrids),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function g(_,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function y(_){let S=u[_.type],B;if(S){let P=Ss[S];B=xp.clone(P.uniforms)}else B=_.uniforms;return B}function D(_,S){let B=h.get(S);return B!==void 0?++B.usedTimes:(B=new ly(n,S,_,s),c.push(B),h.set(S,B)),B}function E(_){if(--_.usedTimes===0){let S=c.indexOf(_);c[S]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function R(_){a.remove(_)}function v(){a.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:y,acquireProgram:D,releaseProgram:E,releaseShaderCache:R,programs:c,dispose:v}}function uy(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function dy(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Bp(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function zp(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function a(u,d,m,x,p,g){let y=n[e];return y===void 0?(y={id:u.id,object:u,geometry:d,material:m,materialVariant:o(u),groupOrder:x,renderOrder:u.renderOrder,z:p,group:g},n[e]=y):(y.id=u.id,y.object=u,y.geometry=d,y.material=m,y.materialVariant=o(u),y.groupOrder=x,y.renderOrder=u.renderOrder,y.z=p,y.group=g),e++,y}function l(u,d,m,x,p,g,y){y.reversedDepth===!0&&(p=-p);let D=a(u,d,m,x,p,g);m.transmission>0?i.push(D):m.transparent===!0?s.push(D):t.push(D)}function c(u,d,m,x,p,g){let y=a(u,d,m,x,p,g);m.transmission>0?i.unshift(y):m.transparent===!0?s.unshift(y):t.unshift(y)}function h(u,d){t.length>1&&t.sort(u||dy),i.length>1&&i.sort(d||Bp),s.length>1&&s.sort(d||Bp)}function f(){for(let u=e,d=n.length;u<d;u++){let m=n[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function py(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new zp,n.set(i,[o])):s>=r.length?(o=new zp,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function my(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new W,color:new xt};break;case"SpotLight":t={position:new W,direction:new W,color:new xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new W,color:new xt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new W,skyColor:new xt,groundColor:new xt};break;case"RectAreaLight":t={color:new xt,position:new W,halfWidth:new W,halfHeight:new W};break}return n[e.id]=t,t}}}function gy(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var _y=0;function xy(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function yy(n){let e=new my,t=gy(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new W,r=new Ft,o=new Ft;function a(c){let h=0,f=0,u=0,d=0,m=0,x=0,p=0,g=0,y=0,D=0,E=0,R=0,v=0,_=0,S=0,B=0;c.sort(xy);for(let k=0,q=c.length;k<q;k++){let G=c[k],T=G.color,w=G.intensity,N=G.distance,A=null;if(G.shadow&&G.shadow.map&&(G.shadow.map.texture.format===fr?A=G.shadow.map.texture:A=G.shadow.map.depthTexture||G.shadow.map.texture),G.isAmbientLight)h+=T.r*w,f+=T.g*w,u+=T.b*w;else if(G.isSunLight){let I=e.get(G);if(I.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){let L=G.shadow,U=t.get(G);U.shadowIntensity=L.intensity,U.shadowBias=L.bias,U.shadowNormalBias=L.normalBias,U.shadowRadius=L.radius,U.shadowMapSize.copy(L.mapSize).multiply(L.getFrameExtents()),i.sunShadow[m]=U,i.sunShadowMap[m]=A;let H=L.getViewportCount();for(let $=0;$<H;$++)i.sunShadowMatrix[x+$]=L.getMatrix($),i.sunShadowCascade[x+$]=L._cascadeData[$];x+=H,m++}i.sun[d]=I,d++}else if(G.isDirectionalLight){let I=e.get(G);if(I.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){let L=G.shadow,U=t.get(G);U.shadowIntensity=L.intensity,U.shadowBias=L.bias,U.shadowNormalBias=L.normalBias,U.shadowRadius=L.radius,U.shadowMapSize=L.mapSize,i.directionalShadow[p]=U,i.directionalShadowMap[p]=A,i.directionalShadowMatrix[p]=G.shadow.matrix,R++}i.directional[p]=I,p++}else if(G.isSpotLight){let I=e.get(G);I.position.setFromMatrixPosition(G.matrixWorld),I.color.copy(T).multiplyScalar(w),I.distance=N,I.coneCos=Math.cos(G.angle),I.penumbraCos=Math.cos(G.angle*(1-G.penumbra)),I.decay=G.decay,i.spot[y]=I;let L=G.shadow;if(G.map&&(i.spotLightMap[S]=G.map,S++,L.updateMatrices(G),G.castShadow&&B++),i.spotLightMatrix[y]=L.matrix,G.castShadow){let U=t.get(G);U.shadowIntensity=L.intensity,U.shadowBias=L.bias,U.shadowNormalBias=L.normalBias,U.shadowRadius=L.radius,U.shadowMapSize=L.mapSize,i.spotShadow[y]=U,i.spotShadowMap[y]=A,_++}y++}else if(G.isRectAreaLight){let I=e.get(G);I.color.copy(T).multiplyScalar(w),I.halfWidth.set(G.width*.5,0,0),I.halfHeight.set(0,G.height*.5,0),i.rectArea[D]=I,D++}else if(G.isPointLight){let I=e.get(G);if(I.color.copy(G.color).multiplyScalar(G.intensity),I.distance=G.distance,I.decay=G.decay,G.castShadow){let L=G.shadow,U=t.get(G);U.shadowIntensity=L.intensity,U.shadowBias=L.bias,U.shadowNormalBias=L.normalBias,U.shadowRadius=L.radius,U.shadowMapSize=L.mapSize,U.shadowCameraNear=L.camera.near,U.shadowCameraFar=L.camera.far,i.pointShadow[g]=U,i.pointShadowMap[g]=A,i.pointShadowMatrix[g]=G.shadow.matrix,v++}i.point[g]=I,g++}else if(G.isHemisphereLight){let I=e.get(G);I.skyColor.copy(G.color).multiplyScalar(w),I.groundColor.copy(G.groundColor).multiplyScalar(w),i.hemi[E]=I,E++}}D>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=We.LTC_FLOAT_1,i.rectAreaLTC2=We.LTC_FLOAT_2):(i.rectAreaLTC1=We.LTC_HALF_1,i.rectAreaLTC2=We.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let P=i.hash;(P.sunLength!==d||P.directionalLength!==p||P.pointLength!==g||P.spotLength!==y||P.rectAreaLength!==D||P.hemiLength!==E||P.numSunShadows!==m||P.numDirectionalShadows!==R||P.numPointShadows!==v||P.numSpotShadows!==_||P.numSpotMaps!==S)&&(i.sun.length=d,i.directional.length=p,i.spot.length=y,i.rectArea.length=D,i.point.length=g,i.hemi.length=E,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.directionalShadowMatrix.length=R,i.pointShadow.length=v,i.pointShadowMap.length=v,i.pointShadowMatrix.length=v,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+S-B,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=B,P.sunLength=d,P.directionalLength=p,P.pointLength=g,P.spotLength=y,P.rectAreaLength=D,P.hemiLength=E,P.numSunShadows=m,P.numDirectionalShadows=R,P.numPointShadows=v,P.numSpotShadows=_,P.numSpotMaps=S,i.version=_y++)}function l(c,h){let f=0,u=0,d=0,m=0,x=0,p=0,g=h.matrixWorldInverse;for(let y=0,D=c.length;y<D;y++){let E=c[y];if(E.isSunLight){let R=i.sun[f];R.direction.setFromMatrixPosition(E.matrixWorld),R.direction.transformDirection(g),f++}else if(E.isDirectionalLight){let R=i.directional[u];R.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(g),u++}else if(E.isSpotLight){let R=i.spot[m];R.position.setFromMatrixPosition(E.matrixWorld),R.position.applyMatrix4(g),R.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(g),m++}else if(E.isRectAreaLight){let R=i.rectArea[x];R.position.setFromMatrixPosition(E.matrixWorld),R.position.applyMatrix4(g),o.identity(),r.copy(E.matrixWorld),r.premultiply(g),o.extractRotation(r),R.halfWidth.set(E.width*.5,0,0),R.halfHeight.set(0,E.height*.5,0),R.halfWidth.applyMatrix4(o),R.halfHeight.applyMatrix4(o),x++}else if(E.isPointLight){let R=i.point[d];R.position.setFromMatrixPosition(E.matrixWorld),R.position.applyMatrix4(g),d++}else if(E.isHemisphereLight){let R=i.hemi[p];R.direction.setFromMatrixPosition(E.matrixWorld),R.direction.transformDirection(g),p++}}}return{setup:a,setupView:l,state:i}}function Hp(n){let e=new yy(n),t=[],i=[],s=[];function r(f){h.camera=f,t.length=0,i.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):t.push(f)}function a(f){i.push(f)}function l(){e.setup(t),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function vy(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Hp(n),e.set(s,[a])):r>=o.length?(a=new Hp(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var My=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Sy=`uniform sampler2D shadow_pass;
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
}`,by=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],Ey=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],Gp=new Ft,Ha=new W,fu=new W;function Ty(n,e,t){let i=new Qs,s=new ge,r=new ge,o=new nn,a=new _c,l=new xc,c={},h=t.maxTextureSize,f={[lr]:qn,[qn]:lr,[un]:un},u=new Oi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ge},radius:{value:4}},vertexShader:My,fragmentShader:Sy}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let m=new sn;m.setAttribute("position",new Kn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new cn(m,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wr;let g=this.type;this.render=function(v,_,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||v.length===0)return;this.type===Pd&&(_t("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=wr);let B=n.getRenderTarget(),P=n.getActiveCubeFace(),k=n.getActiveMipmapLevel(),q=n.state;q.setBlending(Ar),q.buffers.depth.getReversed()===!0?q.buffers.color.setClear(0,0,0,0):q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);let G=g!==this.type;G&&_.traverse(function(T){T.material&&(Array.isArray(T.material)?T.material.forEach(w=>w.needsUpdate=!0):T.material.needsUpdate=!0)});for(let T=0,w=v.length;T<w;T++){let N=v[T],A=N.shadow;if(A===void 0){_t("WebGLShadowMap:",N,"has no shadow.");continue}if(A.autoUpdate===!1&&A.needsUpdate===!1)continue;s.copy(A.mapSize);let I=A.getFrameExtents();s.multiply(I),r.copy(A.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/I.x),s.x=r.x*I.x,A.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/I.y),s.y=r.y*I.y,A.mapSize.y=r.y));let L=n.state.buffers.depth.getReversed();if(A.camera._reversedDepth=L,A.map===null||G===!0){if(A.map!==null&&(A.map.depthTexture!==null&&(A.map.depthTexture.dispose(),A.map.depthTexture=null),A.map.dispose()),this.type===wo){if(N.isPointLight){_t("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}A.map=new wi(s.x,s.y,{format:fr,type:ji,minFilter:ri,magFilter:ri,generateMipmaps:!1}),A.map.texture.name=N.name+".shadowMap",A.map.depthTexture=new Bs(s.x,s.y,Ci),A.map.depthTexture.name=N.name+".shadowMapDepth",A.map.depthTexture.format=us,A.map.depthTexture.compareFunction=null,A.map.depthTexture.minFilter=gn,A.map.depthTexture.magFilter=gn}else N.isPointLight?(A.map=new Va(s.x),A.map.depthTexture=new pa(s.x,Ki)):(A.map=new wi(s.x,s.y),A.map.depthTexture=new Bs(s.x,s.y,Ki)),A.map.depthTexture.name=N.name+".shadowMap",A.map.depthTexture.format=us,this.type===wr?(A.map.depthTexture.compareFunction=L?$f:Jf,A.map.depthTexture.minFilter=ri,A.map.depthTexture.magFilter=ri):(A.map.depthTexture.compareFunction=null,A.map.depthTexture.minFilter=gn,A.map.depthTexture.magFilter=gn);A.camera.updateProjectionMatrix()}A.map.isWebGLCubeRenderTarget!==!0&&(A.map.width!==s.x||A.map.height!==s.y)&&A.map.setSize(s.x,s.y);let U=A.map.isWebGLCubeRenderTarget?6:A.getViewportCount();N.isPointLight!==!0&&A.updateMatrices(N,S);let H=(A.camera.layers.mask&4294967294)!==0?A.camera.layers:S.layers;for(let $=0;$<U;$++){let se=A.getCamera($);if(N.isPointLight){let O=A.camera,K=A.matrix,oe=N.distance||O.far;oe!==O.far&&(O.far=oe,O.updateProjectionMatrix()),Ha.setFromMatrixPosition(N.matrixWorld),O.position.copy(Ha),fu.copy(O.position),fu.add(by[$]),O.up.copy(Ey[$]),O.lookAt(fu),O.updateMatrixWorld(),K.makeTranslation(-Ha.x,-Ha.y,-Ha.z),Gp.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),A._frustum.setFromProjectionMatrix(Gp,O.coordinateSystem,O.reversedDepth)}if(A.map.isWebGLCubeRenderTarget)n.setRenderTarget(A.map,$),n.clear();else{$===0&&(n.setRenderTarget(A.map),n.clear());let O=A.getViewport($);o.set(r.x*O.x,r.y*O.y,r.x*O.z,r.y*O.w),q.viewport(o)}i=A.getFrustum($),E(_,S,se,N,H,this.type)}A.isPointLightShadow!==!0&&this.type===wo&&y(A,S),A.needsUpdate=!1}g=this.type,p.needsUpdate=!1,n.setRenderTarget(B,P,k)};function y(v,_){let S=e.update(x);u.defines.VSM_SAMPLES!==v.blurSamples&&(u.defines.VSM_SAMPLES=v.blurSamples,d.defines.VSM_SAMPLES=v.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),v.mapPass===null?v.mapPass=new wi(s.x,s.y,{format:fr,type:ji}):(v.mapPass.width!==v.map.width||v.mapPass.height!==v.map.height)&&v.mapPass.setSize(v.map.width,v.map.height),u.uniforms.shadow_pass.value=v.map.depthTexture,u.uniforms.resolution.value.set(v.map.width,v.map.height),u.uniforms.radius.value=v.radius,n.setRenderTarget(v.mapPass),n.clear(),n.renderBufferDirect(_,null,S,u,x,null),d.uniforms.shadow_pass.value=v.mapPass.texture,d.uniforms.resolution.value.set(v.map.width,v.map.height),d.uniforms.radius.value=v.radius,n.setRenderTarget(v.map),n.clear(),n.renderBufferDirect(_,null,S,d,x,null)}function D(v,_,S,B){let P=null,k=S.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(k!==void 0)P=k;else if(P=S.isPointLight===!0?l:a,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let q=P.uuid,G=_.uuid,T=c[q];T===void 0&&(T={},c[q]=T);let w=T[G];w===void 0&&(w=P.clone(),T[G]=w,_.addEventListener("dispose",R)),P=w}if(P.visible=_.visible,P.wireframe=_.wireframe,B===wo?P.side=_.shadowSide!==null?_.shadowSide:_.side:P.side=_.shadowSide!==null?_.shadowSide:f[_.side],P.alphaMap=_.alphaMap,P.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,P.map=_.map,P.clipShadows=_.clipShadows,P.clippingPlanes=_.clippingPlanes,P.clipIntersection=_.clipIntersection,P.displacementMap=_.displacementMap,P.displacementScale=_.displacementScale,P.displacementBias=_.displacementBias,P.wireframeLinewidth=_.wireframeLinewidth,P.linewidth=_.linewidth,S.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let q=n.properties.get(P);q.light=S}return P}function E(v,_,S,B,P,k){if(v.visible===!1)return;if(v.layers.test(P)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&k===wo)&&(!v.frustumCulled||v.intersectsFrustum(i))){v.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,v.matrixWorld);let T=e.update(v),w=v.material;if(Array.isArray(w)){let N=T.groups;for(let A=0,I=N.length;A<I;A++){let L=N[A],U=w[L.materialIndex];if(U&&U.visible){let H=D(v,U,B,k);v.onBeforeShadow(n,v,_,S,T,H,L),n.renderBufferDirect(S,null,T,H,v,L),v.onAfterShadow(n,v,_,S,T,H,L)}}}else if(w.visible){let N=D(v,w,B,k);v.onBeforeShadow(n,v,_,S,T,N,null),n.renderBufferDirect(S,null,T,N,v,null),v.onAfterShadow(n,v,_,S,T,N,null)}}let G=v.children;for(let T=0,w=G.length;T<w;T++)E(G[T],_,S,B,P,k)}function R(v){v.target.removeEventListener("dispose",R);for(let S in c){let B=c[S],P=v.target.uuid;P in B&&(B[P].dispose(),delete B[P])}}}function wy(n,e){function t(){let V=!1,he=new nn,xe=null,Ee=new nn(0,0,0,0);return{setMask:function(Oe){xe!==Oe&&!V&&(n.colorMask(Oe,Oe,Oe,Oe),xe=Oe)},setLocked:function(Oe){V=Oe},setClear:function(Oe,Be,lt,ve,St){St===!0&&(Oe*=ve,Be*=ve,lt*=ve),he.set(Oe,Be,lt,ve),Ee.equals(he)===!1&&(n.clearColor(Oe,Be,lt,ve),Ee.copy(he))},reset:function(){V=!1,xe=null,Ee.set(-1,0,0,0)}}}function i(){let V=!1,he=!1,xe=null,Ee=null,Oe=null;return{setReversed:function(Be){if(he!==Be){let lt=e.get("EXT_clip_control");Be?lt.clipControlEXT(lt.LOWER_LEFT_EXT,lt.ZERO_TO_ONE_EXT):lt.clipControlEXT(lt.LOWER_LEFT_EXT,lt.NEGATIVE_ONE_TO_ONE_EXT),he=Be;let ve=Oe;Oe=null,this.setClear(ve)}},getReversed:function(){return he},setTest:function(Be){Be?ae(n.DEPTH_TEST):Ie(n.DEPTH_TEST)},setMask:function(Be){xe!==Be&&!V&&(n.depthMask(Be),xe=Be)},setFunc:function(Be){if(he&&(Be=cp[Be]),Ee!==Be){switch(Be){case Kl:n.depthFunc(n.NEVER);break;case jl:n.depthFunc(n.ALWAYS);break;case Ql:n.depthFunc(n.LESS);break;case co:n.depthFunc(n.LEQUAL);break;case ec:n.depthFunc(n.EQUAL);break;case tc:n.depthFunc(n.GEQUAL);break;case nc:n.depthFunc(n.GREATER);break;case ic:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ee=Be}},setLocked:function(Be){V=Be},setClear:function(Be){Oe!==Be&&(Oe=Be,he&&(Be=1-Be),n.clearDepth(Be))},reset:function(){V=!1,xe=null,Ee=null,Oe=null,he=!1}}}function s(){let V=!1,he=null,xe=null,Ee=null,Oe=null,Be=null,lt=null,ve=null,St=null;return{setTest:function(Qe){V||(Qe?ae(n.STENCIL_TEST):Ie(n.STENCIL_TEST))},setMask:function(Qe){he!==Qe&&!V&&(n.stencilMask(Qe),he=Qe)},setFunc:function(Qe,ze,Et){(xe!==Qe||Ee!==ze||Oe!==Et)&&(n.stencilFunc(Qe,ze,Et),xe=Qe,Ee=ze,Oe=Et)},setOp:function(Qe,ze,Et){(Be!==Qe||lt!==ze||ve!==Et)&&(n.stencilOp(Qe,ze,Et),Be=Qe,lt=ze,ve=Et)},setLocked:function(Qe){V=Qe},setClear:function(Qe){St!==Qe&&(n.clearStencil(Qe),St=Qe)},reset:function(){V=!1,he=null,xe=null,Ee=null,Oe=null,Be=null,lt=null,ve=null,St=null}}}let r=new t,o=new i,a=new s,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,m=[],x=null,p=!1,g=null,y=null,D=null,E=null,R=null,v=null,_=null,S=new xt(0,0,0),B=0,P=!1,k=null,q=null,G=null,T=null,w=null,N=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,I=0,L=n.getParameter(n.VERSION);L.indexOf("WebGL")!==-1?(I=parseFloat(/^WebGL (\d)/.exec(L)[1]),A=I>=1):L.indexOf("OpenGL ES")!==-1&&(I=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),A=I>=2);let U=null,H={},$=n.getParameter(n.SCISSOR_BOX),se=n.getParameter(n.VIEWPORT),O=new nn().fromArray($),K=new nn().fromArray(se);function oe(V,he,xe,Ee){let Oe=new Uint8Array(4),Be=n.createTexture();n.bindTexture(V,Be),n.texParameteri(V,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(V,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let lt=0;lt<xe;lt++)V===n.TEXTURE_3D||V===n.TEXTURE_2D_ARRAY?n.texImage3D(he,0,n.RGBA,1,1,Ee,0,n.RGBA,n.UNSIGNED_BYTE,Oe):n.texImage2D(he+lt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Oe);return Be}let fe={};fe[n.TEXTURE_2D]=oe(n.TEXTURE_2D,n.TEXTURE_2D,1),fe[n.TEXTURE_CUBE_MAP]=oe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),fe[n.TEXTURE_2D_ARRAY]=oe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),fe[n.TEXTURE_3D]=oe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ae(n.DEPTH_TEST),o.setFunc(co),Le(!1),ut(Pf),ae(n.CULL_FACE),me(Ar);function ae(V){h[V]!==!0&&(n.enable(V),h[V]=!0)}function Ie(V){h[V]!==!1&&(n.disable(V),h[V]=!1)}function Ne(V,he){return V===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===he&&u[n.READ_FRAMEBUFFER]===he?!1:(n.bindFramebuffer(n.FRAMEBUFFER,he),u[n.DRAW_FRAMEBUFFER]=he,u[n.READ_FRAMEBUFFER]=he,!0):u[V]===he?!1:(n.bindFramebuffer(V,he),u[V]=he,!0)}function ye(V){return V===n.FRAMEBUFFER&&(V=n.DRAW_FRAMEBUFFER),u[V]||null}function qe(V,he){let xe=m,Ee=!1;if(V){xe=d.get(he),xe===void 0&&(xe=[],d.set(he,xe));let Oe=V.textures;if(xe.length!==Oe.length||xe[0]!==n.COLOR_ATTACHMENT0){for(let Be=0,lt=Oe.length;Be<lt;Be++)xe[Be]=n.COLOR_ATTACHMENT0+Be;xe.length=Oe.length,Ee=!0}}else xe[0]!==n.BACK&&(xe[0]=n.BACK,Ee=!0);Ee&&n.drawBuffers(xe)}function Te(V){return x!==V?(n.useProgram(V),x=V,!0):!1}let te={[Cr]:n.FUNC_ADD,[Ld]:n.FUNC_SUBTRACT,[Dd]:n.FUNC_REVERSE_SUBTRACT};te[Nd]=n.MIN,te[Ud]=n.MAX;let pe={[Fd]:n.ZERO,[Od]:n.ONE,[Bd]:n.SRC_COLOR,[Df]:n.SRC_ALPHA,[Wd]:n.SRC_ALPHA_SATURATE,[Vd]:n.DST_COLOR,[Hd]:n.DST_ALPHA,[zd]:n.ONE_MINUS_SRC_COLOR,[Nf]:n.ONE_MINUS_SRC_ALPHA,[kd]:n.ONE_MINUS_DST_COLOR,[Gd]:n.ONE_MINUS_DST_ALPHA,[Xd]:n.CONSTANT_COLOR,[qd]:n.ONE_MINUS_CONSTANT_COLOR,[Yd]:n.CONSTANT_ALPHA,[Zd]:n.ONE_MINUS_CONSTANT_ALPHA};function me(V,he,xe,Ee,Oe,Be,lt,ve,St,Qe){if(V===Ar){p===!0&&(Ie(n.BLEND),p=!1);return}if(p===!1&&(ae(n.BLEND),p=!0),V!==Id){if(V!==g||Qe!==P){if((y!==Cr||R!==Cr)&&(n.blendEquation(n.FUNC_ADD),y=Cr,R=Cr),Qe)switch(V){case cr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Rr:n.blendFunc(n.ONE,n.ONE);break;case If:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Lf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ft("WebGLState: Invalid blending: ",V);break}else switch(V){case cr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Rr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case If:ft("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Lf:ft("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ft("WebGLState: Invalid blending: ",V);break}D=null,E=null,v=null,_=null,S.set(0,0,0),B=0,g=V,P=Qe}return}Oe=Oe||he,Be=Be||xe,lt=lt||Ee,(he!==y||Oe!==R)&&(n.blendEquationSeparate(te[he],te[Oe]),y=he,R=Oe),(xe!==D||Ee!==E||Be!==v||lt!==_)&&(n.blendFuncSeparate(pe[xe],pe[Ee],pe[Be],pe[lt]),D=xe,E=Ee,v=Be,_=lt),(ve.equals(S)===!1||St!==B)&&(n.blendColor(ve.r,ve.g,ve.b,St),S.copy(ve),B=St),g=V,P=!1}function Xe(V,he){V.side===un?Ie(n.CULL_FACE):ae(n.CULL_FACE);let xe=V.side===qn;he&&(xe=!xe),Le(xe),V.blending===cr&&V.transparent===!1?me(Ar):me(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),r.setMask(V.colorWrite);let Ee=V.stencilWrite;a.setTest(Ee),Ee&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),Rt(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?ae(n.SAMPLE_ALPHA_TO_COVERAGE):Ie(n.SAMPLE_ALPHA_TO_COVERAGE)}function Le(V){k!==V&&(V?n.frontFace(n.CW):n.frontFace(n.CCW),k=V)}function ut(V){V!==Rd?(ae(n.CULL_FACE),V!==q&&(V===Pf?n.cullFace(n.BACK):V===Cd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ie(n.CULL_FACE),q=V}function je(V){V!==G&&(A&&n.lineWidth(V),G=V)}function Rt(V,he,xe){V?(ae(n.POLYGON_OFFSET_FILL),(T!==he||w!==xe)&&(T=he,w=xe,o.getReversed()&&(he=-he,xe=-xe),n.polygonOffset(he,xe))):Ie(n.POLYGON_OFFSET_FILL)}function Lt(V){V?ae(n.SCISSOR_TEST):Ie(n.SCISSOR_TEST)}function Vt(V){V===void 0&&(V=n.TEXTURE0+N-1),U!==V&&(n.activeTexture(V),U=V)}function Y(V,he,xe){xe===void 0&&(U===null?xe=n.TEXTURE0+N-1:xe=U);let Ee=H[xe];Ee===void 0&&(Ee={type:void 0,texture:void 0},H[xe]=Ee),(Ee.type!==V||Ee.texture!==he)&&(U!==xe&&(n.activeTexture(xe),U=xe),n.bindTexture(V,he||fe[V]),Ee.type=V,Ee.texture=he)}function Kt(){let V=H[U];V!==void 0&&V.type!==void 0&&(n.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function At(){try{n.compressedTexImage2D(...arguments)}catch(V){ft("WebGLState:",V)}}function Yt(){try{n.compressedTexImage3D(...arguments)}catch(V){ft("WebGLState:",V)}}function Re(){try{n.texSubImage2D(...arguments)}catch(V){ft("WebGLState:",V)}}function dn(){try{n.texSubImage3D(...arguments)}catch(V){ft("WebGLState:",V)}}function ot(){try{n.compressedTexSubImage2D(...arguments)}catch(V){ft("WebGLState:",V)}}function gt(){try{n.compressedTexSubImage3D(...arguments)}catch(V){ft("WebGLState:",V)}}function F(){try{n.texStorage2D(...arguments)}catch(V){ft("WebGLState:",V)}}function M(){try{n.texStorage3D(...arguments)}catch(V){ft("WebGLState:",V)}}function ee(){try{n.texImage2D(...arguments)}catch(V){ft("WebGLState:",V)}}function Me(){try{n.texImage3D(...arguments)}catch(V){ft("WebGLState:",V)}}function de(V){return f[V]!==void 0?f[V]:n.getParameter(V)}function Ce(V,he){f[V]!==he&&(n.pixelStorei(V,he),f[V]=he)}function Pe(V){O.equals(V)===!1&&(n.scissor(V.x,V.y,V.z,V.w),O.copy(V))}function ue(V){K.equals(V)===!1&&(n.viewport(V.x,V.y,V.z,V.w),K.copy(V))}function ce(V,he){let xe=c.get(he);xe===void 0&&(xe=new WeakMap,c.set(he,xe));let Ee=xe.get(V);Ee===void 0&&(Ee=n.getUniformBlockIndex(he,V.name),n.uniformBlockBinding(he,Ee,Ee),xe.set(V,Ee))}function De(V,he,xe){let Oe=c.get(he).get(V);l[Oe]!==xe&&(n.bindBufferBase(n.UNIFORM_BUFFER,Oe,xe),l[Oe]=xe)}function Ye(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},f={},U=null,H={},u={},l={},d=new WeakMap,m=[],x=null,p=!1,g=null,y=null,D=null,E=null,R=null,v=null,_=null,S=new xt(0,0,0),B=0,P=!1,k=null,q=null,G=null,T=null,w=null,O.set(0,0,n.canvas.width,n.canvas.height),K.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ae,disable:Ie,bindFramebuffer:Ne,getBoundFramebuffer:ye,drawBuffers:qe,useProgram:Te,setBlending:me,setMaterial:Xe,setFlipSided:Le,setCullFace:ut,setLineWidth:je,setPolygonOffset:Rt,setScissorTest:Lt,activeTexture:Vt,bindTexture:Y,unbindTexture:Kt,compressedTexImage2D:At,compressedTexImage3D:Yt,texImage2D:ee,texImage3D:Me,pixelStorei:Ce,getParameter:de,updateUBOMapping:ce,uniformBlockBinding:De,texStorage2D:F,texStorage3D:M,texSubImage2D:Re,texSubImage3D:dn,compressedTexSubImage2D:ot,compressedTexSubImage3D:gt,scissor:Pe,viewport:ue,reset:Ye}}function Ay(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ge,h=new WeakMap,f=new Set,u,d=new WeakMap,m=new Set,x=new FinalizationRegistry(F=>m.delete(F)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(F,M){return p?new OffscreenCanvas(F,M):sa("canvas")}function y(F,M,ee){let Me=1,de=gt(F);if((de.width>ee||de.height>ee)&&(Me=ee/Math.max(de.width,de.height)),Me<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let Ce=Math.floor(Me*de.width),Pe=Math.floor(Me*de.height);u===void 0&&(u=g(Ce,Pe));let ue=M?g(Ce,Pe):u;return ue.width=Ce,ue.height=Pe,ue.getContext("2d").drawImage(F,0,0,Ce,Pe),_t("WebGLRenderer: Texture has been resized from ("+de.width+"x"+de.height+") to ("+Ce+"x"+Pe+")."),ue}else return"data"in F&&_t("WebGLRenderer: Image in DataTexture is too big ("+de.width+"x"+de.height+")."),F;return F}function D(F){return F.type===Ci&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:F.generateMipmaps}function E(F){n.generateMipmap(F)}function R(F){return F.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?n.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(F,M,ee,Me,de,Ce=!1){if(F!==null){if(n[F]!==void 0)return n[F];_t("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let Pe;Me&&(Pe=e.get("EXT_texture_norm16"),Pe||_t("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ue=M;if(M===n.RED&&(ee===n.FLOAT&&(ue=n.R32F),ee===n.HALF_FLOAT&&(ue=n.R16F),ee===n.UNSIGNED_BYTE&&(ue=n.R8),ee===n.UNSIGNED_SHORT&&Pe&&(ue=Pe.R16_EXT),ee===n.SHORT&&Pe&&(ue=Pe.R16_SNORM_EXT)),M===n.RED_INTEGER&&(ee===n.UNSIGNED_BYTE&&(ue=n.R8UI),ee===n.UNSIGNED_SHORT&&(ue=n.R16UI),ee===n.UNSIGNED_INT&&(ue=n.R32UI),ee===n.BYTE&&(ue=n.R8I),ee===n.SHORT&&(ue=n.R16I),ee===n.INT&&(ue=n.R32I)),M===n.RG&&(ee===n.FLOAT&&(ue=n.RG32F),ee===n.HALF_FLOAT&&(ue=n.RG16F),ee===n.UNSIGNED_BYTE&&(ue=n.RG8),ee===n.UNSIGNED_SHORT&&Pe&&(ue=Pe.RG16_EXT),ee===n.SHORT&&Pe&&(ue=Pe.RG16_SNORM_EXT)),M===n.RG_INTEGER&&(ee===n.UNSIGNED_BYTE&&(ue=n.RG8UI),ee===n.UNSIGNED_SHORT&&(ue=n.RG16UI),ee===n.UNSIGNED_INT&&(ue=n.RG32UI),ee===n.BYTE&&(ue=n.RG8I),ee===n.SHORT&&(ue=n.RG16I),ee===n.INT&&(ue=n.RG32I)),M===n.RGB_INTEGER&&(ee===n.UNSIGNED_BYTE&&(ue=n.RGB8UI),ee===n.UNSIGNED_SHORT&&(ue=n.RGB16UI),ee===n.UNSIGNED_INT&&(ue=n.RGB32UI),ee===n.BYTE&&(ue=n.RGB8I),ee===n.SHORT&&(ue=n.RGB16I),ee===n.INT&&(ue=n.RGB32I)),M===n.RGBA_INTEGER&&(ee===n.UNSIGNED_BYTE&&(ue=n.RGBA8UI),ee===n.UNSIGNED_SHORT&&(ue=n.RGBA16UI),ee===n.UNSIGNED_INT&&(ue=n.RGBA32UI),ee===n.BYTE&&(ue=n.RGBA8I),ee===n.SHORT&&(ue=n.RGBA16I),ee===n.INT&&(ue=n.RGBA32I)),M===n.RGB&&(ee===n.UNSIGNED_SHORT&&Pe&&(ue=Pe.RGB16_EXT),ee===n.SHORT&&Pe&&(ue=Pe.RGB16_SNORM_EXT),ee===n.UNSIGNED_INT_5_9_9_9_REV&&(ue=n.RGB9_E5),ee===n.UNSIGNED_INT_10F_11F_11F_REV&&(ue=n.R11F_G11F_B10F)),M===n.RGBA){let ce=Ce?ia:zt.getTransfer(de);ee===n.FLOAT&&(ue=n.RGBA32F),ee===n.HALF_FLOAT&&(ue=n.RGBA16F),ee===n.UNSIGNED_BYTE&&(ue=ce===Zt?n.SRGB8_ALPHA8:n.RGBA8),ee===n.UNSIGNED_SHORT&&Pe&&(ue=Pe.RGBA16_EXT),ee===n.SHORT&&Pe&&(ue=Pe.RGBA16_SNORM_EXT),ee===n.UNSIGNED_SHORT_4_4_4_4&&(ue=n.RGBA4),ee===n.UNSIGNED_SHORT_5_5_5_1&&(ue=n.RGB5_A1)}return(ue===n.R16F||ue===n.R32F||ue===n.RG16F||ue===n.RG32F||ue===n.RGBA16F||ue===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ue}function _(F,M){let ee;return F?M===null||M===Ki||M===Ir?ee=n.DEPTH24_STENCIL8:M===Ci?ee=n.DEPTH32F_STENCIL8:M===Ao&&(ee=n.DEPTH24_STENCIL8,_t("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Ki||M===Ir?ee=n.DEPTH_COMPONENT24:M===Ci?ee=n.DEPTH_COMPONENT32F:M===Ao&&(ee=n.DEPTH_COMPONENT16),ee}function S(F,M){return D(F)===!0||F.isFramebufferTexture&&F.minFilter!==gn&&F.minFilter!==ri?Math.log2(Math.max(M.width,M.height))+1:F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?M.mipmaps.length:1}function B(F){let M=new WeakRef(F);i.get(F).__ref=M,m.add(M),x.register(F,M,M)}function P(F){let M=i.get(F).__ref;M!==void 0&&(m.delete(M),x.unregister(M))}function k(F){G(F.target)}function q(F){T(F.target)}function G(F){F.removeEventListener("dispose",k),P(F),N(F),F.isVideoTexture&&h.delete(F),F.isHTMLTexture&&f.delete(F)}function T(F){F.removeEventListener("dispose",q),P(F),I(F)}function w(){for(let F of m){let M=F.deref();M!==void 0&&(M.isRenderTarget===!0?T(M):G(M))}m.clear(),f.clear()}function N(F){let M=i.get(F);if(M.__webglInit===void 0)return;let ee=F.source,Me=d.get(ee);if(Me){let de=Me[M.__cacheKey];de.usedTimes--,de.usedTimes===0&&A(F),Object.keys(Me).length===0&&d.delete(ee)}i.remove(F)}function A(F){let M=i.get(F);n.deleteTexture(M.__webglTexture);let ee=F.source,Me=d.get(ee);delete Me[M.__cacheKey],o.memory.textures--}function I(F){let M=i.get(F);M.__depthDisposeCallback&&M.__depthDisposeCallback();let ee=F.depthTexture;if(ee&&ee.renderTarget===F&&G(ee),F.isWebGLCubeRenderTarget)for(let de=0;de<6;de++){if(Array.isArray(M.__webglFramebuffer[de]))for(let Ce=0;Ce<M.__webglFramebuffer[de].length;Ce++)n.deleteFramebuffer(M.__webglFramebuffer[de][Ce]);else n.deleteFramebuffer(M.__webglFramebuffer[de]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[de])}else{if(Array.isArray(M.__webglFramebuffer))for(let de=0;de<M.__webglFramebuffer.length;de++)n.deleteFramebuffer(M.__webglFramebuffer[de]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let de=0;de<M.__webglColorRenderbuffer.length;de++)M.__webglColorRenderbuffer[de]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[de]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let Me=F.textures;for(let de=0,Ce=Me.length;de<Ce;de++){let Pe=i.get(Me[de]);Pe.__webglTexture&&(n.deleteTexture(Pe.__webglTexture),o.memory.textures--),i.remove(Me[de])}i.remove(F)}let L=0;function U(){L=0}function H(){return L}function $(F){L=F}function se(){let F=L;return F>=s.maxTextures&&_t("WebGLTextures: Trying to use "+(F+1)+" texture units while this GPU supports only "+s.maxTextures),L+=1,F}function O(F){let M=[];return M.push(F.wrapS),M.push(F.wrapT),M.push(F.wrapR||0),M.push(F.magFilter),M.push(F.minFilter),M.push(F.anisotropy),M.push(F.internalFormat),M.push(F.format),M.push(F.type),M.push(F.generateMipmaps),M.push(F.mipmapsAutoUpdate),M.push(F.premultiplyAlpha),M.push(F.flipY),M.push(F.unpackAlignment),M.push(F.colorSpace),M.join()}function K(F,M){let ee=i.get(F);if(F.isVideoTexture&&dn(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&ee.__version!==F.version){let Me=F.image;if(Me===null)_t("WebGLRenderer: Texture marked for update but no image data found.");else if(Me.complete===!1)_t("WebGLRenderer: Texture marked for update but image is incomplete");else{me(ee,F,M);return}}else F.isExternalTexture&&(ee.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,ee.__webglTexture,n.TEXTURE0+M)}function oe(F,M){let ee=i.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&ee.__version!==F.version){me(ee,F,M);return}else F.isExternalTexture&&(ee.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,ee.__webglTexture,n.TEXTURE0+M)}function fe(F,M){let ee=i.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&ee.__version!==F.version){me(ee,F,M);return}t.bindTexture(n.TEXTURE_3D,ee.__webglTexture,n.TEXTURE0+M)}function ae(F,M){let ee=i.get(F);if(F.version>0&&ee.__version!==F.version){Xe(ee,F,M);return}t.bindTexture(n.TEXTURE_CUBE_MAP,ee.__webglTexture,n.TEXTURE0+M)}let Ie={[Os]:n.REPEAT,[hs]:n.CLAMP_TO_EDGE,[sc]:n.MIRRORED_REPEAT},Ne={[gn]:n.NEAREST,[Lc]:n.NEAREST_MIPMAP_NEAREST,[Vf]:n.NEAREST_MIPMAP_LINEAR,[ri]:n.LINEAR,[Kd]:n.LINEAR_MIPMAP_NEAREST,[Pr]:n.LINEAR_MIPMAP_LINEAR},ye={[tp]:n.NEVER,[Kf]:n.ALWAYS,[np]:n.LESS,[Jf]:n.LEQUAL,[ip]:n.EQUAL,[$f]:n.GEQUAL,[sp]:n.GREATER,[rp]:n.NOTEQUAL};function qe(F,M){let ee=M.magFilter,Me=M.minFilter;if(M.type===Ci&&M.format!==us&&M.format!==vs&&e.has("OES_texture_float_linear")===!1&&((ee!==gn||Me!==gn&&Me!==Lc)&&Fi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),ee=gn,Me=Me!==gn&&Me!==ri&&M.mipmaps.length>0?Lc:gn),n.texParameteri(F,n.TEXTURE_WRAP_S,Ie[M.wrapS]),n.texParameteri(F,n.TEXTURE_WRAP_T,Ie[M.wrapT]),(F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY)&&n.texParameteri(F,n.TEXTURE_WRAP_R,Ie[M.wrapR]),n.texParameteri(F,n.TEXTURE_MAG_FILTER,Ne[ee]),n.texParameteri(F,n.TEXTURE_MIN_FILTER,Ne[Me]),M.compareFunction&&(n.texParameteri(F,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(F,n.TEXTURE_COMPARE_FUNC,ye[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===gn||M.minFilter!==Vf&&M.minFilter!==Pr||M.type===Ci&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let de=e.get("EXT_texture_filter_anisotropic");n.texParameterf(F,de.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function Te(F,M){let ee=!1;F.__webglInit===void 0&&(F.__webglInit=!0,M.addEventListener("dispose",k),B(M));let Me=M.source,de=d.get(Me);de===void 0&&(de={},d.set(Me,de));let Ce=O(M);if(Ce!==F.__cacheKey){de[Ce]===void 0&&(de[Ce]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,ee=!0),de[Ce].usedTimes++;let Pe=de[F.__cacheKey];Pe!==void 0&&(de[F.__cacheKey].usedTimes--,Pe.usedTimes===0&&A(M)),F.__cacheKey=Ce,F.__webglTexture=de[Ce].texture}return ee}function te(F,M,ee){return Math.floor(Math.floor(F/ee)/M)}function pe(F,M,ee,Me){let Ce=F.updateRanges;if(Ce.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,ee,Me,M.data);else{Ce.sort((Ye,V)=>Ye.start-V.start);let Pe=0;for(let Ye=1;Ye<Ce.length;Ye++){let V=Ce[Pe],he=Ce[Ye],xe=V.start+V.count,Ee=te(he.start,M.width,4),Oe=te(V.start,M.width,4);he.start<=xe+1&&Ee===Oe&&te(he.start+he.count-1,M.width,4)===Ee?V.count=Math.max(V.count,he.start+he.count-V.start):(++Pe,Ce[Pe]=he)}Ce.length=Pe+1;let ue=t.getParameter(n.UNPACK_ROW_LENGTH),ce=t.getParameter(n.UNPACK_SKIP_PIXELS),De=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let Ye=0,V=Ce.length;Ye<V;Ye++){let he=Ce[Ye],xe=Math.floor(he.start/4),Ee=Math.ceil(he.count/4),Oe=xe%M.width,Be=Math.floor(xe/M.width),lt=Ee,ve=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Oe),t.pixelStorei(n.UNPACK_SKIP_ROWS,Be),t.texSubImage2D(n.TEXTURE_2D,0,Oe,Be,lt,ve,ee,Me,M.data)}F.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ue),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ce),t.pixelStorei(n.UNPACK_SKIP_ROWS,De)}}function me(F,M,ee){let Me=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(Me=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(Me=n.TEXTURE_3D);let de=Te(F,M),Ce=M.source;t.bindTexture(Me,F.__webglTexture,n.TEXTURE0+ee);let Pe=i.get(Ce);if(Ce.version!==Pe.__version||de===!0){if(t.activeTexture(n.TEXTURE0+ee),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let ve=zt.getPrimaries(zt.workingColorSpace),St=M.colorSpace===Gs?null:zt.getPrimaries(M.colorSpace),Qe=M.colorSpace===Gs||ve===St?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qe)}t.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment);let ce=y(M.image,!1,s.maxTextureSize);ce=ot(M,ce);let De=r.convert(M.format,M.colorSpace),Ye=r.convert(M.type),V=v(M.internalFormat,De,Ye,M.normalized,M.colorSpace,M.isVideoTexture);qe(Me,M);let he,xe=M.mipmaps,Ee=M.isVideoTexture!==!0,Oe=Pe.__version===void 0||de===!0,Be=Ce.dataReady,lt=S(M,ce);if(M.isDepthTexture)V=_(M.format===vs,M.type),Oe&&(Ee?t.texStorage2D(n.TEXTURE_2D,1,V,ce.width,ce.height):t.texImage2D(n.TEXTURE_2D,0,V,ce.width,ce.height,0,De,Ye,null));else if(M.isDataTexture)if(xe.length>0){Ee&&Oe&&t.texStorage2D(n.TEXTURE_2D,lt,V,xe[0].width,xe[0].height);for(let ve=0,St=xe.length;ve<St;ve++)he=xe[ve],Ee?Be&&t.texSubImage2D(n.TEXTURE_2D,ve,0,0,he.width,he.height,De,Ye,he.data):t.texImage2D(n.TEXTURE_2D,ve,V,he.width,he.height,0,De,Ye,he.data);M.generateMipmaps=!1}else Ee?(Oe&&t.texStorage2D(n.TEXTURE_2D,lt,V,ce.width,ce.height),Be&&pe(M,ce,De,Ye)):t.texImage2D(n.TEXTURE_2D,0,V,ce.width,ce.height,0,De,Ye,ce.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Ee&&Oe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,lt,V,xe[0].width,xe[0].height,ce.depth);for(let ve=0,St=xe.length;ve<St;ve++)if(he=xe[ve],M.format!==Qi)if(De!==null)if(Ee){if(Be)if(M.layerUpdates.size>0){let Qe=su(he.width,he.height,M.format,M.type);for(let ze of M.layerUpdates){let Et=he.data.subarray(ze*Qe/he.data.BYTES_PER_ELEMENT,(ze+1)*Qe/he.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ve,0,0,ze,he.width,he.height,1,De,Et)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ve,0,0,0,he.width,he.height,ce.depth,De,he.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ve,V,he.width,he.height,ce.depth,0,he.data,0,0);else _t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ee?Be&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ve,0,0,0,he.width,he.height,ce.depth,De,Ye,he.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ve,V,he.width,he.height,ce.depth,0,De,Ye,he.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{Ee&&Oe&&t.texStorage2D(n.TEXTURE_2D,lt,V,xe[0].width,xe[0].height);for(let ve=0,St=xe.length;ve<St;ve++)he=xe[ve],M.format!==Qi?De!==null?Ee?Be&&t.compressedTexSubImage2D(n.TEXTURE_2D,ve,0,0,he.width,he.height,De,he.data):t.compressedTexImage2D(n.TEXTURE_2D,ve,V,he.width,he.height,0,he.data):_t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ee?Be&&t.texSubImage2D(n.TEXTURE_2D,ve,0,0,he.width,he.height,De,Ye,he.data):t.texImage2D(n.TEXTURE_2D,ve,V,he.width,he.height,0,De,Ye,he.data)}else if(M.isDataArrayTexture)if(Ee){if(Oe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,lt,V,ce.width,ce.height,ce.depth),Be)if(M.layerUpdates.size>0){let ve=su(ce.width,ce.height,M.format,M.type);for(let St of M.layerUpdates){let Qe=ce.data.subarray(St*ve/ce.data.BYTES_PER_ELEMENT,(St+1)*ve/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,St,ce.width,ce.height,1,De,Ye,Qe)}M.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,De,Ye,ce.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,V,ce.width,ce.height,ce.depth,0,De,Ye,ce.data);else if(M.isData3DTexture)Ee?(Oe&&t.texStorage3D(n.TEXTURE_3D,lt,V,ce.width,ce.height,ce.depth),Be&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,De,Ye,ce.data)):t.texImage3D(n.TEXTURE_3D,0,V,ce.width,ce.height,ce.depth,0,De,Ye,ce.data);else if(M.isFramebufferTexture){if(Oe)if(Ee)t.texStorage2D(n.TEXTURE_2D,lt,V,ce.width,ce.height);else{let ve=ce.width,St=ce.height;for(let Qe=0;Qe<lt;Qe++)t.texImage2D(n.TEXTURE_2D,Qe,V,ve,St,0,De,Ye,null),ve>>=1,St>>=1}}else if(M.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ve=n.canvas;if(ve.getAttribute("content")!=="drawable"&&ve.setAttribute("content","drawable"),ce.hasAttribute("drawable")||ce.setAttribute("drawable",""),ce.parentNode!==ve){ve.appendChild(ce),f.add(M),ve.onpaint=Et=>{let _n=Et.changedElements;for(let vi of f)_n.includes(vi.image)&&(vi.needsUpdate=!0)},ve.requestPaint();return}let St;try{St=ve.getElementImageDefaultSize(ce)}catch(Et){if(Et.name!=="InvalidStateError")throw Et;ve.requestPaint();return}let Qe=Math.ceil(St.width),ze=Math.ceil(St.height);if(Qe===0||ze===0)return;(Oe||F.__width!==Qe||F.__height!==ze)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Qe,ze,0,n.RGBA,n.UNSIGNED_BYTE,null),F.__width=Qe,F.__height=ze),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,ce,{width:Qe,height:ze}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(xe.length>0){if(Ee&&Oe){let ve=gt(xe[0]);t.texStorage2D(n.TEXTURE_2D,lt,V,ve.width,ve.height)}for(let ve=0,St=xe.length;ve<St;ve++)he=xe[ve],Ee?Be&&t.texSubImage2D(n.TEXTURE_2D,ve,0,0,De,Ye,he):t.texImage2D(n.TEXTURE_2D,ve,V,De,Ye,he);M.generateMipmaps=!1}else if(Ee){if(Oe){let ve=gt(ce);t.texStorage2D(n.TEXTURE_2D,lt,V,ve.width,ve.height)}Be&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,De,Ye,ce)}else t.texImage2D(n.TEXTURE_2D,0,V,De,Ye,ce);D(M)&&M.mipmapsAutoUpdate===!0&&E(Me),Pe.__version=Ce.version,M.onUpdate&&M.onUpdate(M)}F.__version=M.version}function Xe(F,M,ee){if(M.image.length!==6)return;let Me=Te(F,M),de=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+ee);let Ce=i.get(de);if(de.version!==Ce.__version||Me===!0){t.activeTexture(n.TEXTURE0+ee);let Pe=zt.getPrimaries(zt.workingColorSpace),ue=M.colorSpace===Gs?null:zt.getPrimaries(M.colorSpace),ce=M.colorSpace===Gs||Pe===ue?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce);let De=M.isCompressedTexture||M.image[0].isCompressedTexture,Ye=M.image[0]&&M.image[0].isDataTexture,V=[];for(let ze=0;ze<6;ze++)!De&&!Ye?V[ze]=y(M.image[ze],!0,s.maxCubemapSize):V[ze]=Ye?M.image[ze].image:M.image[ze],V[ze]=ot(M,V[ze]);let he=V[0],xe=r.convert(M.format,M.colorSpace),Ee=r.convert(M.type),Oe=v(M.internalFormat,xe,Ee,M.normalized,M.colorSpace),Be=M.isVideoTexture!==!0,lt=Ce.__version===void 0||Me===!0,ve=de.dataReady,St=S(M,he);qe(n.TEXTURE_CUBE_MAP,M);let Qe;if(M.isDepthTexture){if(Oe=_(M.format===vs,M.type),lt)if(Be)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Oe,he.width,he.height);else for(let ze=0;ze<6;ze++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,Oe,he.width,he.height,0,xe,Ee,null)}else if(De){Be&&lt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,St,Oe,he.width,he.height);for(let ze=0;ze<6;ze++){Qe=V[ze].mipmaps;for(let Et=0;Et<Qe.length;Et++){let _n=Qe[Et];M.format!==Qi?xe!==null?Be?ve&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ze,Et,0,0,_n.width,_n.height,xe,_n.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ze,Et,Oe,_n.width,_n.height,0,_n.data):_t("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Be?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ze,Et,0,0,_n.width,_n.height,xe,Ee,_n.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ze,Et,Oe,_n.width,_n.height,0,xe,Ee,_n.data)}}}else{if(Qe=M.mipmaps,Be&&lt){Qe.length>0&&St++;let ze=gt(V[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,St,Oe,ze.width,ze.height)}for(let ze=0;ze<6;ze++)if(Ye){Be?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,0,0,V[ze].width,V[ze].height,xe,Ee,V[ze].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,Oe,V[ze].width,V[ze].height,0,xe,Ee,V[ze].data);for(let Et=0;Et<Qe.length;Et++){let vi=Qe[Et].image[ze].image;Be?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ze,Et+1,0,0,vi.width,vi.height,xe,Ee,vi.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ze,Et+1,Oe,vi.width,vi.height,0,xe,Ee,vi.data)}}else{Be?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,0,0,xe,Ee,V[ze]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,Oe,xe,Ee,V[ze]);for(let Et=0;Et<Qe.length;Et++){let _n=Qe[Et];Be?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ze,Et+1,0,0,xe,Ee,_n.image[ze]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ze,Et+1,Oe,xe,Ee,_n.image[ze])}}}D(M)&&M.mipmapsAutoUpdate===!0&&E(n.TEXTURE_CUBE_MAP),Ce.__version=de.version,M.onUpdate&&M.onUpdate(M)}F.__version=M.version}function Le(F,M,ee,Me,de,Ce){let Pe=r.convert(ee.format,ee.colorSpace),ue=r.convert(ee.type),ce=v(ee.internalFormat,Pe,ue,ee.normalized,ee.colorSpace),De=i.get(M),Ye=i.get(ee);if(Ye.__renderTarget=M,!De.__hasExternalTextures){let V=Math.max(1,M.width>>Ce),he=Math.max(1,M.height>>Ce);de===n.TEXTURE_3D||de===n.TEXTURE_2D_ARRAY?t.texImage3D(de,Ce,ce,V,he,M.depth,0,Pe,ue,null):t.texImage2D(de,Ce,ce,V,he,0,Pe,ue,null)}t.bindFramebuffer(n.FRAMEBUFFER,F),Re(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Me,de,Ye.__webglTexture,0,Yt(M)):(de===n.TEXTURE_2D||de>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&de<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Me,de,Ye.__webglTexture,Ce),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ut(F,M,ee){if(n.bindRenderbuffer(n.RENDERBUFFER,F),M.depthBuffer){let Me=M.depthTexture,de=Me&&Me.isDepthTexture?Me.type:null,Ce=_(M.stencilBuffer,de),Pe=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Re(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Yt(M),Ce,M.width,M.height):ee?n.renderbufferStorageMultisample(n.RENDERBUFFER,Yt(M),Ce,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,Ce,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Pe,n.RENDERBUFFER,F)}else{let Me=M.textures;for(let de=0;de<Me.length;de++){let Ce=Me[de],Pe=r.convert(Ce.format,Ce.colorSpace),ue=r.convert(Ce.type),ce=v(Ce.internalFormat,Pe,ue,Ce.normalized,Ce.colorSpace);Re(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Yt(M),ce,M.width,M.height):ee?n.renderbufferStorageMultisample(n.RENDERBUFFER,Yt(M),ce,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,ce,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function je(F,M,ee){let Me=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,F),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let de=i.get(M.depthTexture);de.__renderTarget=M;let Ce=Me?M.depthTexture.image[0]:M.depthTexture.image;(!de.__webglTexture||Ce.width!==M.width||Ce.height!==M.height)&&(Ce.width=M.width,Ce.height=M.height,M.depthTexture.needsUpdate=!0),Me?ae(M.depthTexture,0):K(M.depthTexture,0);let Pe=de.__webglTexture,ue=Yt(M),ce=Me?n.TEXTURE_CUBE_MAP_POSITIVE_X+ee:n.TEXTURE_2D,De=M.depthTexture.format===vs?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(M.depthTexture.format===us)Re(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,De,ce,Pe,0,ue):n.framebufferTexture2D(n.FRAMEBUFFER,De,ce,Pe,0);else if(M.depthTexture.format===vs)Re(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,De,ce,Pe,0,ue):n.framebufferTexture2D(n.FRAMEBUFFER,De,ce,Pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Rt(F){let M=i.get(F),ee=F.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==F.depthTexture){let Me=F.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),Me){let de=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,Me.removeEventListener("dispose",de)};Me.addEventListener("dispose",de),M.__depthDisposeCallback=de}M.__boundDepthTexture=Me}if(F.depthTexture&&!M.__autoAllocateDepthBuffer)if(ee)for(let Me=0;Me<6;Me++)je(M.__webglFramebuffer[Me],F,Me);else F.texture.mipmaps.length>0?je(M.__webglFramebuffer[0],F,0):je(M.__webglFramebuffer,F,0);else if(ee){M.__webglDepthbuffer=[];for(let Me=0;Me<6;Me++)if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[Me]),M.__webglDepthbuffer[Me]===void 0)M.__webglDepthbuffer[Me]=n.createRenderbuffer(),ut(M.__webglDepthbuffer[Me],F,!1);else{let de=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ce=M.__webglDepthbuffer[Me];n.bindRenderbuffer(n.RENDERBUFFER,Ce),n.framebufferRenderbuffer(n.FRAMEBUFFER,de,n.RENDERBUFFER,Ce)}}else if(F.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),ut(M.__webglDepthbuffer,F,!1);else{let de=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ce=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Ce),n.framebufferRenderbuffer(n.FRAMEBUFFER,de,n.RENDERBUFFER,Ce)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Lt(F,M,ee){let Me=i.get(F);M!==void 0&&Le(Me.__webglFramebuffer,F,F.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),ee!==void 0&&Rt(F)}function Vt(F){let M=F.texture,ee=i.get(F),Me=i.get(M);F.addEventListener("dispose",q),B(F);let de=F.textures,Ce=F.isWebGLCubeRenderTarget===!0,Pe=de.length>1;if(Pe||(Me.__webglTexture===void 0&&(Me.__webglTexture=n.createTexture()),Me.__version=M.version,o.memory.textures++),Ce){ee.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(M.mipmaps.length>0){ee.__webglFramebuffer[ue]=[];for(let ce=0;ce<M.mipmaps.length;ce++)ee.__webglFramebuffer[ue][ce]=n.createFramebuffer()}else ee.__webglFramebuffer[ue]=n.createFramebuffer()}else{if(M.mipmaps.length>0){ee.__webglFramebuffer=[];for(let ue=0;ue<M.mipmaps.length;ue++)ee.__webglFramebuffer[ue]=n.createFramebuffer()}else ee.__webglFramebuffer=n.createFramebuffer();if(Pe)for(let ue=0,ce=de.length;ue<ce;ue++){let De=i.get(de[ue]);De.__webglTexture===void 0&&(De.__webglTexture=n.createTexture(),o.memory.textures++)}if(F.samples>0&&Re(F)===!1){ee.__webglMultisampledFramebuffer=n.createFramebuffer(),ee.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,ee.__webglMultisampledFramebuffer);for(let ue=0;ue<de.length;ue++){let ce=de[ue];ee.__webglColorRenderbuffer[ue]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,ee.__webglColorRenderbuffer[ue]);let De=r.convert(ce.format,ce.colorSpace),Ye=r.convert(ce.type),V=v(ce.internalFormat,De,Ye,ce.normalized,ce.colorSpace,F.isXRRenderTarget===!0),he=Yt(F);n.renderbufferStorageMultisample(n.RENDERBUFFER,he,V,F.width,F.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,ee.__webglColorRenderbuffer[ue])}n.bindRenderbuffer(n.RENDERBUFFER,null),F.depthBuffer&&(ee.__webglDepthRenderbuffer=n.createRenderbuffer(),ut(ee.__webglDepthRenderbuffer,F,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Ce){t.bindTexture(n.TEXTURE_CUBE_MAP,Me.__webglTexture),qe(n.TEXTURE_CUBE_MAP,M);for(let ue=0;ue<6;ue++)if(M.mipmaps.length>0)for(let ce=0;ce<M.mipmaps.length;ce++)Le(ee.__webglFramebuffer[ue][ce],F,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ce);else Le(ee.__webglFramebuffer[ue],F,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);D(M)?E(n.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(Pe){for(let ue=0,ce=de.length;ue<ce;ue++){let De=de[ue],Ye=i.get(De),V=n.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(V=F.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(V,Ye.__webglTexture),qe(V,De),Le(ee.__webglFramebuffer,F,De,n.COLOR_ATTACHMENT0+ue,V,0),D(De)&&E(V)}t.unbindTexture()}else{let ue=n.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(ue=F.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ue,Me.__webglTexture),qe(ue,M),M.mipmaps.length>0)for(let ce=0;ce<M.mipmaps.length;ce++)Le(ee.__webglFramebuffer[ce],F,M,n.COLOR_ATTACHMENT0,ue,ce);else Le(ee.__webglFramebuffer,F,M,n.COLOR_ATTACHMENT0,ue,0);D(M)?E(ue):M.mipmaps.length>0&&n.texParameteri(ue,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}F.depthBuffer&&Rt(F)}function Y(F){let M=F.textures;for(let ee=0,Me=M.length;ee<Me;ee++){let de=M[ee];if(D(de)&&de.mipmapsAutoUpdate===!0){let Ce=R(F),Pe=i.get(de).__webglTexture;t.bindTexture(Ce,Pe),E(Ce),t.unbindTexture()}}}let Kt=[];function At(F){if(F.samples>0){if(Re(F)===!1){let M=F.textures,ee=F.width,Me=F.height,de=n.COLOR_BUFFER_BIT,Ce=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pe=i.get(F),ue=M.length>1;if(ue)for(let De=0;De<M.length;De++)t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),F.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let De=0;De<M.length;De++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(de|=n.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(de|=n.STENCIL_BUFFER_BIT)),ue){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Pe.__webglColorRenderbuffer[De]);let Ye=i.get(M[De]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ye,0)}n.blitFramebuffer(0,0,ee,Me,0,0,ee,Me,de,n.NEAREST),l===!0&&(Kt.length=0,Kt.push(n.COLOR_ATTACHMENT0+De),F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&Kt.push(Ce),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Kt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ue)for(let De=0;De<M.length;De++){t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.RENDERBUFFER,Pe.__webglColorRenderbuffer[De]);let Ye=i.get(M[De]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.TEXTURE_2D,Ye,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&l){let M=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function Yt(F){return Math.min(s.maxSamples,F.samples)}function Re(F){let M=i.get(F);return F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function dn(F){let M=o.render.frame;h.get(F)!==M&&(h.set(F,M),F.update())}function ot(F,M){let ee=F.colorSpace,Me=F.format,de=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||ee!==na&&ee!==Gs&&(zt.getTransfer(ee)===Zt?(Me!==Qi||de!==gi)&&_t("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ft("WebGLTextures: Unsupported texture color space:",ee)),M}function gt(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(c.width=F.naturalWidth||F.width,c.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(c.width=F.displayWidth,c.height=F.displayHeight):(c.width=F.width,c.height=F.height),c}this.allocateTextureUnit=se,this.resetTextureUnits=U,this.getTextureUnits=H,this.setTextureUnits=$,this.setTexture2D=K,this.setTexture2DArray=oe,this.setTexture3D=fe,this.setTextureCube=ae,this.rebindTextures=Lt,this.setupRenderTarget=Vt,this.updateRenderTargetMipmap=Y,this.updateMultisampleRenderTarget=At,this.setupDepthRenderbuffer=Rt,this.setupFrameBufferTexture=Le,this.useMultisampledRTT=Re,this.dispose=w}function Ry(n,e){function t(i,s=Gs){let r,o=zt.getTransfer(s);if(i===gi)return n.UNSIGNED_BYTE;if(i===Nc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Uc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Xf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===qf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===kf)return n.BYTE;if(i===Wf)return n.SHORT;if(i===Ao)return n.UNSIGNED_SHORT;if(i===Dc)return n.INT;if(i===Ki)return n.UNSIGNED_INT;if(i===Ci)return n.FLOAT;if(i===ji)return n.HALF_FLOAT;if(i===Yf)return n.ALPHA;if(i===Zf)return n.RGB;if(i===Qi)return n.RGBA;if(i===us)return n.DEPTH_COMPONENT;if(i===vs)return n.DEPTH_STENCIL;if(i===Fc)return n.RED;if(i===Oc)return n.RED_INTEGER;if(i===fr)return n.RG;if(i===Bc)return n.RG_INTEGER;if(i===zc)return n.RGBA_INTEGER;if(i===Da||i===Na||i===Ua||i===Fa)if(o===Zt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Da)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Da)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Na)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ua)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Fa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Hc||i===Gc||i===Vc||i===kc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Hc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Gc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Vc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===kc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Wc||i===Xc||i===qc||i===Yc||i===Zc||i===Oa||i===Jc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Wc||i===Xc)return o===Zt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===qc)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Yc)return r.COMPRESSED_R11_EAC;if(i===Zc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Oa)return r.COMPRESSED_RG11_EAC;if(i===Jc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===$c||i===Kc||i===jc||i===Qc||i===eh||i===th||i===nh||i===ih||i===sh||i===rh||i===oh||i===ah||i===lh||i===ch)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===$c)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Kc)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===jc)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Qc)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===eh)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===th)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===nh)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ih)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===sh)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===rh)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===oh)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ah)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===lh)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ch)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===hh||i===fh||i===uh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===hh)return o===Zt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===fh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===uh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===dh||i===ph||i===Ba||i===mh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===dh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ph)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ba)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===mh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ir?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Cy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Py=`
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

}`,yu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new ma(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Oi({vertexShader:Cy,fragmentShader:Py,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new cn(new Cn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},vu=class extends ds{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,m=null,x=typeof XRWebGLBinding<"u",p=new yu,g={},y=t.getContextAttributes(),D=null,E=null,R=[],v=[],_=new ge,S=null,B=null,P=new kn;P.viewport=new nn;let k=new kn;k.viewport=new nn;let q=[P,k],G=new Cc,T=null,w=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let K=R[O];return K===void 0&&(K=new mo,R[O]=K),K.getTargetRaySpace()},this.getControllerGrip=function(O){let K=R[O];return K===void 0&&(K=new mo,R[O]=K),K.getGripSpace()},this.getHand=function(O){let K=R[O];return K===void 0&&(K=new mo,R[O]=K),K.getHandSpace()};function N(O){let K=v.indexOf(O.inputSource);if(K===-1)return;let oe=R[K];oe!==void 0&&(oe.update(O.inputSource,O.frame,c||o),oe.dispatchEvent({type:O.type,data:O.inputSource}))}function A(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",A),s.removeEventListener("inputsourceschange",I);for(let O=0;O<R.length;O++){let K=v[O];K!==null&&(v[O]=null,R[O].disconnect(K))}T=null,w=null,p.reset();for(let O in g)delete g[O];if(e.setRenderTarget(D),d=null,u=null,f=null,s=null,E=null,se.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(_.width,_.height,!1),B!==null){let O=B.camera;O.fov=B.fov,O.zoom=B.zoom,O.updateProjectionMatrix(),B=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){r=O,i.isPresenting===!0&&_t("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){a=O,i.isPresenting===!0&&_t("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(O){c=O},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(O){if(s=O,s!==null){if(D=e.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",A),s.addEventListener("inputsourceschange",I),y.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let oe=null,fe=null,ae=null;y.depth&&(ae=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=y.stencil?vs:us,fe=y.stencil?Ir:Ki);let Ie={colorFormat:t.RGBA8,depthFormat:ae,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Ie),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),E=new wi(u.textureWidth,u.textureHeight,{format:Qi,type:gi,depthTexture:new Bs(u.textureWidth,u.textureHeight,fe,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let oe={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,oe),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),E=new wi(d.framebufferWidth,d.framebufferHeight,{format:Qi,type:gi,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),se.setContext(s),se.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function I(O){for(let K=0;K<O.removed.length;K++){let oe=O.removed[K],fe=v.indexOf(oe);fe>=0&&(v[fe]=null,R[fe].disconnect(oe))}for(let K=0;K<O.added.length;K++){let oe=O.added[K],fe=v.indexOf(oe);if(fe===-1){for(let Ie=0;Ie<R.length;Ie++)if(Ie>=v.length){v.push(oe),fe=Ie;break}else if(v[Ie]===null){v[Ie]=oe,fe=Ie;break}if(fe===-1)break}let ae=R[fe];ae&&ae.connect(oe)}}function L(O,K){K===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(K.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(s===null)return;let K=O.near,oe=O.far;p.texture!==null&&(p.depthNear>0&&(K=p.depthNear),p.depthFar>0&&(oe=p.depthFar)),G.near=k.near=P.near=K,G.far=k.far=P.far=oe,(T!==G.near||w!==G.far)&&(s.updateRenderState({depthNear:G.near,depthFar:G.far}),T=G.near,w=G.far),G.layers.mask=O.layers.mask|6,P.layers.mask=G.layers.mask&-5,k.layers.mask=G.layers.mask&-3;let fe=O.parent,ae=G.cameras;L(G,fe);for(let Ie=0;Ie<ae.length;Ie++)L(ae[Ie],fe);G.projectionMatrix.copy(P.projectionMatrix),G.projectionMatrixInverse.copy(P.projectionMatrixInverse),B===null&&O.isPerspectiveCamera&&(B={camera:O,fov:O.fov,zoom:O.zoom}),U(O,G,fe)};function U(O,K,oe){oe===null?O.matrix.copy(K.matrixWorld):(O.matrix.copy(oe.matrixWorld),O.matrix.invert(),O.matrix.multiply(K.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(K.projectionMatrix),O.projectionMatrixInverse.copy(K.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=oc*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(O){l=O,u!==null&&(u.fixedFoveation=O),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=O)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(G)},this.getCameraTexture=function(O){return g[O]};let H=null;function $(O,K){if(h=K.getViewerPose(c||o),m=K,h!==null){let oe=h.views;d!==null&&(e.setRenderTargetFramebuffer(E,d.framebuffer),e.setRenderTarget(E));let fe=!1;oe.length!==G.cameras.length&&(G.cameras.length=0,fe=!0);for(let ye=0;ye<oe.length;ye++){let qe=oe[ye],Te=null;if(d!==null)Te=d.getViewport(qe);else{let pe=f.getViewSubImage(u,qe);Te=pe.viewport,ye===0&&(e.setRenderTargetTextures(E,pe.colorTexture,pe.depthStencilTexture),e.setRenderTarget(E))}let te=q[ye];te===void 0&&(te=new kn,te.layers.enable(ye),te.viewport=new nn,q[ye]=te),te.matrix.fromArray(qe.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(qe.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(Te.x,Te.y,Te.width,Te.height),ye===0&&(G.matrix.copy(te.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),fe===!0&&G.cameras.push(te)}let ae=s.enabledFeatures;if(ae&&ae.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=i.getBinding();let ye=f.getDepthInformation(oe[0]);ye&&ye.isValid&&ye.texture&&p.init(ye,s.renderState)}if(ae&&ae.includes("camera-access")&&x){e.state.unbindTexture(),f=i.getBinding();for(let ye=0;ye<oe.length;ye++){let qe=oe[ye].camera;if(qe){let Te=g[qe];Te||(Te=new ma,g[qe]=Te);let te=f.getCameraImage(qe);Te.sourceTexture=te}}}}for(let oe=0;oe<R.length;oe++){let fe=v[oe],ae=R[oe];fe!==null&&ae!==void 0&&ae.update(fe,K,c||o)}H&&H(O,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),m=null}let se=new Vp;se.setAnimationLoop($),this.setAnimationLoop=function(O){H=O},this.dispose=function(){}}},Iy=new Ft,jp=new vt;jp.set(-1,0,0,0,1,0,0,0,1);function Ly(n,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function i(p,g){g.color.getRGB(p.fogColor.value,tu(n)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,y,D,E){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),f(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),u(p,g),g.isMeshPhysicalMaterial&&d(p,g,E)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),x(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?l(p,g,y,D):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===qn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===qn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let y=e.get(g),D=y.envMap,E=y.envMapRotation;D&&(p.envMap.value=D,p.envMapRotation.value.setFromMatrix4(Iy.makeRotationFromEuler(E)).transpose(),D.isCubeTexture&&D.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(jp),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,y,D){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*y,p.scale.value=D*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function f(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function u(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function d(p,g,y){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===qn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function x(p,g){let y=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Dy(n,e,t,i){let s={},r={};function o(y,D){let E=D.program;i.uniformBlockBinding(y,E,s[y.id])}function a(y,D){let E=s[y.id];E===void 0&&(m(y),E=l(y),s[y.id]=E,y.addEventListener("dispose",p));let R=D.program;i.updateUBOMapping(y,R);let v=e.render.frame;r[y.id]!==v&&(c(y),r[y.id]=v)}function l(y){let D=n.createBuffer(),E=y.__size,R=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,D),n.bufferData(n.UNIFORM_BUFFER,E,R),n.bindBuffer(n.UNIFORM_BUFFER,null),D}function c(y){let D=s[y.id],E=y.uniforms,R=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,D);for(let v=0,_=E.length;v<_;v++){let S=E[v];if(Array.isArray(S))for(let B=0,P=S.length;B<P;B++)h(S[B],v,B,R);else h(S,v,0,R)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(y,D,E,R){if(u(y,D,E,R)===!0){let v=y.__offset,_=y.value;if(Array.isArray(_)){let S=0;for(let B=0;B<_.length;B++){let P=_[B],k=x(P,!0);f(P,y.__data,S),S+=k.storage/Float32Array.BYTES_PER_ELEMENT}}else f(_,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,v,y.__data)}}function f(y,D,E){typeof y=="number"||typeof y=="boolean"?D[E]=y:y.isMatrix3?(D[E]=y.elements[0],D[E+1]=y.elements[1],D[E+2]=y.elements[2],D[E+3]=0,D[E+4]=y.elements[3],D[E+5]=y.elements[4],D[E+6]=y.elements[5],D[E+7]=0,D[E+8]=y.elements[6],D[E+9]=y.elements[7],D[E+10]=y.elements[8],D[E+11]=0):ArrayBuffer.isView(y)?D.set(y.subarray(0,D.length-E),E):y.toArray(D,E)}function u(y,D,E,R){let v=y.value,_=D+"_"+E;if(Array.isArray(v)){R[_]===void 0&&(R[_]=[]);let S=R[_],B=!1;for(let P=0;P<v.length;P++)d(v[P],S,P)===!0&&(B=!0);return B}return d(v,R,_)}function d(y,D,E){if(D[E]===void 0)return typeof y=="number"||typeof y=="boolean"?D[E]=y:ArrayBuffer.isView(y)?D[E]=y.slice():D[E]=y.clone(),!0;{let R=D[E];if(typeof y=="number"||typeof y=="boolean"){if(R!==y)return D[E]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(R.equals(y)===!1)return R.copy(y),!0}}return!1}function m(y){let D=y.uniforms,E=0,R=16;for(let _=0,S=D.length;_<S;_++){let B=Array.isArray(D[_])?D[_]:[D[_]];for(let P=0,k=B.length;P<k;P++){let q=B[P],G=Array.isArray(q.value)?q.value:[q.value],T=Array.isArray(D[_])||Array.isArray(q.value),w=E;for(let A=0,I=G.length;A<I;A++){let L=G[A],U=x(L,T),H=E%R,$=H%U.boundary,se=H+$;E+=$,se!==0&&R-se<U.storage&&(E+=R-se),A===0&&(w=E),E+=U.storage}let N=q.type==="int"?Int32Array:q.type==="uint"?Uint32Array:Float32Array;q.__data=new N((E-w)/Float32Array.BYTES_PER_ELEMENT),q.__offset=w}}let v=E%R;return v>0&&(E+=R-v),y.__size=E,y.__cache={},this}function x(y,D){let E={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(E.boundary=4,E.storage=4):y.isVector2?(E.boundary=8,E.storage=8):y.isVector3||y.isColor?(E.boundary=16,E.storage=12):y.isVector4?(E.boundary=16,E.storage=16):y.isMatrix3?(E.boundary=16,E.storage=48):y.isMatrix4?(E.boundary=16,E.storage=64):y.isTexture?_t("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(E.boundary=16,E.storage=y.byteLength):_t("WebGLRenderer: Unsupported uniform value type.",y),D===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function p(y){let D=y.target;D.removeEventListener("dispose",p),n.deleteBuffer(s[D.id]),delete s[D.id],delete r[D.id]}function g(){for(let y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:g}}var Ny=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ms=null;function Uy(){return Ms===null&&(Ms=new fa(Ny,16,16,fr,ji),Ms.name="DFG_LUT",Ms.minFilter=ri,Ms.magFilter=ri,Ms.wrapS=hs,Ms.wrapT=hs,Ms.generateMipmaps=!1,Ms.needsUpdate=!0),Ms}var Sh=class{constructor(e={}){let{canvas:t=op(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=gi}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let x=d,p=new Set([zc,Bc,Oc]),g=new Set([gi,Ki,Ao,Ir,Nc,Uc]),y=new Uint32Array(4),D=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,v=null,_=[],S=[],B=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ys,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,k=!1,q=null,G=null,T=null,w=null;this._outputColorSpace=Vn;let N=0,A=0,I=null,L=-1,U=null,H=new nn,$=new nn,se=null,O=new xt(0),K=0,oe=t.width,fe=t.height,ae=1,Ie=null,Ne=null,ye=new nn(0,0,oe,fe),qe=new nn(0,0,oe,fe),Te=!1,te=new Qs,pe=new fc,me=!1,Xe=!1,Le=new Ft,ut=new W,je=new nn,Rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Lt=!1;function Vt(){return I===null?ae:1}let Y=i;function Kt(b,Z){return t.getContext(b,Z)}let At,Yt,Re,dn,ot,gt,F,M,ee,Me,de,Ce,Pe,ue,ce,De,Ye,V,he,xe,Ee,Oe,Be;try{let b={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",St,!1),t.addEventListener("webglcontextrestored",Qe,!1),t.addEventListener("webglcontextcreationerror",ze,!1),Y===null){let Z="webgl2";if(Y=Kt(Z,b),Y===null)throw Kt(Z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}lt()}catch(b){throw t.removeEventListener("webglcontextlost",St,!1),t.removeEventListener("webglcontextrestored",Qe,!1),t.removeEventListener("webglcontextcreationerror",ze,!1),ft("WebGLRenderer: "+b.message),b}function lt(){At=new qx(Y),At.init(),Ee=new Ry(Y,At),Yt=new Ux(Y,At,e,Ee),Re=new wy(Y,At),Yt.reversedDepthBuffer&&u&&Re.buffers.depth.setReversed(!0),G=Y.createFramebuffer(),T=Y.createFramebuffer(),w=Y.createFramebuffer(),dn=new Jx(Y),ot=new uy,gt=new Ay(Y,At,Re,ot,Yt,Ee,dn),F=new Xx(P),M=new Z0(Y),Oe=new Dx(Y,M),ee=new Yx(Y,M,dn,Oe),Me=new Kx(Y,ee,M,Oe,dn),V=new $x(Y,Yt,gt),ce=new Fx(ot),de=new fy(P,F,At,Yt,Oe,ce),Ce=new Ly(P,ot),Pe=new py,ue=new vy(At),Ye=new Lx(P,F,Re,Me,m,l),De=new Ty(P,Me,Yt),Be=new Dy(Y,dn,Yt,Re),he=new Nx(Y,At,dn),xe=new Zx(Y,At,dn),dn.programs=de.programs,P.capabilities=Yt,P.extensions=At,P.properties=ot,P.renderLists=Pe,P.shadowMap=De,P.state=Re,P.info=dn}x!==gi&&(B=new Qx(x,t.width,t.height,a,s,r));let ve=new vu(P,Y);this.xr=ve,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){let b=At.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=At.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return ae},this.setPixelRatio=function(b){b===void 0||b===ae||(ae=b,this.setSize(oe,fe,!1))},this.getSize=function(b){return b.set(oe,fe)},this.setSize=function(b,Z,ne=!0){if(ve.isPresenting){_t("WebGLRenderer: Can't change size while VR device is presenting.");return}oe=b,fe=Z,t.width=Math.floor(b*ae),t.height=Math.floor(Z*ae),ne===!0&&(t.style.width=b+"px",t.style.height=Z+"px"),B!==null&&B.setSize(t.width,t.height),this.setViewport(0,0,b,Z)},this.getDrawingBufferSize=function(b){return b.set(oe*ae,fe*ae).floor()},this.setDrawingBufferSize=function(b,Z,ne){oe=b,fe=Z,ae=ne,t.width=Math.floor(b*ne),t.height=Math.floor(Z*ne),B!==null&&B.setSize(t.width,t.height),this.setViewport(0,0,b,Z)},this.setEffects=function(b){if(x===gi){ft("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let Z=0;Z<b.length;Z++)if(b[Z].isOutputPass===!0){_t("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}B.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(H)},this.getViewport=function(b){return b.copy(ye)},this.setViewport=function(b,Z,ne,Q){b.isVector4?ye.set(b.x,b.y,b.z,b.w):ye.set(b,Z,ne,Q),Re.viewport(H.copy(ye).multiplyScalar(Vt()).round())},this.getScissor=function(b){return b.copy(qe)},this.setScissor=function(b,Z,ne,Q){b.isVector4?qe.set(b.x,b.y,b.z,b.w):qe.set(b,Z,ne,Q),Re.scissor($.copy(qe).multiplyScalar(Vt()).round())},this.getScissorTest=function(){return Te},this.setScissorTest=function(b){Re.setScissorTest(Te=b)},this.setOpaqueSort=function(b){Ie=b},this.setTransparentSort=function(b){Ne=b},this.getClearColor=function(b){return b.copy(Ye.getClearColor())},this.setClearColor=function(){Ye.setClearColor(...arguments)},this.getClearAlpha=function(){return Ye.getClearAlpha()},this.setClearAlpha=function(){Ye.setClearAlpha(...arguments)},this.clear=function(b=!0,Z=!0,ne=!0){let Q=0;if(b){let ie=!1;if(I!==null){let Ae=I.texture.format;ie=p.has(Ae)}if(ie){let Ae=I.texture.type,Ze=g.has(Ae),Fe=Ye.getClearColor(),Ve=Ye.getClearAlpha(),it=Fe.r,dt=Fe.g,Dt=Fe.b;Ze?(y[0]=it,y[1]=dt,y[2]=Dt,y[3]=Ve,Y.clearBufferuiv(Y.COLOR,0,y)):(D[0]=it,D[1]=dt,D[2]=Dt,D[3]=Ve,Y.clearBufferiv(Y.COLOR,0,D))}else Q|=Y.COLOR_BUFFER_BIT}Z&&(Q|=Y.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ne&&(Q|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&Y.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),q=b},this.dispose=function(){t.removeEventListener("webglcontextlost",St,!1),t.removeEventListener("webglcontextrestored",Qe,!1),t.removeEventListener("webglcontextcreationerror",ze,!1),B!==null&&B.dispose(),Ye.dispose(),Pe.dispose(),ue.dispose(),gt.dispose(),ot.dispose(),F.dispose(),Me.dispose(),ee.dispose(),Oe.dispose(),Be.dispose(),de.dispose(),ve.dispose(),ve.removeEventListener("sessionstart",ja),ve.removeEventListener("sessionend",Fo),ts.stop()};function St(b){b.preventDefault(),ra("WebGLRenderer: Context Lost."),k=!0}function Qe(){ra("WebGLRenderer: Context Restored."),k=!1;let b=dn.autoReset,Z=De.enabled,ne=De.autoUpdate,Q=De.needsUpdate,ie=De.type;lt(),dn.autoReset=b,De.enabled=Z,De.autoUpdate=ne,De.needsUpdate=Q,De.type=ie}function ze(b){ft("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Et(b){let Z=b.target;Z.removeEventListener("dispose",Et),_n(Z)}function _n(b){vi(b),ot.remove(b)}function vi(b){let Z=ot.get(b).programs;Z!==void 0&&(Z.forEach(function(ne){de.releaseProgram(ne)}),(b.isShaderMaterial||b.isNodeMaterial)&&de.releaseShaderCache(b))}this.renderBufferDirect=function(b,Z,ne,Q,ie,Ae){Z===null&&(Z=Rt);let Ze=ie.isMesh&&ie.matrixWorld.determinantAffine()<0,Fe=Uh(b,Z,ne,Q,ie);Re.setMaterial(Q,Ze);let Ve=ne.index,it=1;if(Q.wireframe===!0){if(Ve=ee.getWireframeAttribute(ne),Ve===void 0)return;it=2}let dt=ne.drawRange,Dt=ne.attributes.position,$e=dt.start*it,Ct=(dt.start+dt.count)*it;Ae!==null&&($e=Math.max($e,Ae.start*it),Ct=Math.min(Ct,(Ae.start+Ae.count)*it)),Ve!==null?($e=Math.max($e,0),Ct=Math.min(Ct,Ve.count)):Dt!=null&&($e=Math.max($e,0),Ct=Math.min(Ct,Dt.count));let hn=Ct-$e;if(hn<0||hn===1/0)return;Oe.setup(ie,Q,Fe,ne,Ve);let jt,Wt=he;if(Ve!==null&&(jt=M.get(Ve),Wt=xe,Wt.setIndex(jt)),ie.isMesh)Q.wireframe===!0?(Re.setLineWidth(Q.wireframeLinewidth*Vt()),Wt.setMode(Y.LINES)):Wt.setMode(Y.TRIANGLES);else if(ie.isLine){let Nn=Q.linewidth;Nn===void 0&&(Nn=1),Re.setLineWidth(Nn*Vt()),ie.isLineSegments?Wt.setMode(Y.LINES):ie.isLineLoop?Wt.setMode(Y.LINE_LOOP):Wt.setMode(Y.LINE_STRIP)}else ie.isPoints?Wt.setMode(Y.POINTS):ie.isSprite&&Wt.setMode(Y.TRIANGLES);if(ie.isBatchedMesh)if(At.get("WEBGL_multi_draw"))Wt.renderMultiDraw(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount);else{let Nn=ie._multiDrawStarts,Je=ie._multiDrawCounts,zn=ie._multiDrawCount,Ot=Ve?M.get(Ve).bytesPerElement:1,Un=ot.get(Q).currentProgram.getUniforms();for(let Tn=0;Tn<zn;Tn++)Un.setValue(Y,"_gl_DrawID",Tn),Wt.render(Nn[Tn]/Ot,Je[Tn])}else if(ie.isInstancedMesh)Wt.renderInstances($e,hn,ie.count);else if(ne.isInstancedBufferGeometry){let Nn=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,Je=Math.min(ne.instanceCount,Nn);Wt.renderInstances($e,hn,Je)}else Wt.render($e,hn)};function Ka(b,Z,ne,Q){q!==null&&b.isNodeMaterial&&q.setObject(Q,b),me===!0&&ce.setState(b,ne,!1),b.transparent===!0&&b.side===un&&b.forceSinglePass===!1?(b.side=qn,b.needsUpdate=!0,Mi(b,Z,Q),b.side=lr,b.needsUpdate=!0,Mi(b,Z,Q),b.side=un):Mi(b,Z,Q)}this.compile=function(b,Z,ne=null){ne===null&&(ne=b),q!==null&&q.renderStart(b,Z,ne),v=ue.get(ne),v.init(Z),S.push(v),ne.traverseVisible(function(ie){ie.isLight&&ie.layers.test(Z.layers)&&(v.pushLight(ie),ie.castShadow&&v.pushShadow(ie))}),b!==ne&&b.traverseVisible(function(ie){ie.isLight&&ie.layers.test(Z.layers)&&(v.pushLight(ie),ie.castShadow&&v.pushShadow(ie))}),v.setupLights(),q!==null&&q.updateLights(v.state.lightsArray),Xe=this.localClippingEnabled,me=ce.init(this.clippingPlanes,Xe),me===!0&&ce.setGlobalState(this.clippingPlanes,Z),q!==null&&De.render(v.state.shadowsArray,ne,Z);let Q=new Set;return b.traverse(function(ie){if(!(ie.isMesh||ie.isPoints||ie.isLine||ie.isSprite))return;let Ae=ie.material;if(Ae)if(Array.isArray(Ae))for(let Ze=0;Ze<Ae.length;Ze++){let Fe=Ae[Ze];Ka(Fe,ne,Z,ie),Q.add(Fe)}else Ka(Ae,ne,Z,ie),Q.add(Ae)}),v=S.pop(),q!==null&&q.renderEnd(),Q},this.compileAsync=function(b,Z,ne=null){let Q=this.compile(b,Z,ne);return new Promise(ie=>{function Ae(){if(Q.forEach(function(Ze){let Ve=ot.get(Ze).currentProgram;(Ve===void 0||Ve.isReady())&&Q.delete(Ze)}),Q.size===0){ie(b);return}setTimeout(Ae,10)}At.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let Uo=null;function Dh(b){Uo&&Uo(b)}function ja(){ts.stop()}function Fo(){ts.start()}let ts=new Vp;ts.setAnimationLoop(Dh),typeof self<"u"&&ts.setContext(self),this.setAnimationLoop=function(b){Uo=b,ve.setAnimationLoop(b),b===null?ts.stop():ts.start()},ve.addEventListener("sessionstart",ja),ve.addEventListener("sessionend",Fo),this.render=function(b,Z){if(Z!==void 0&&Z.isCamera!==!0){ft("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;q!==null&&q.renderStart(b,Z);let ne=ve.enabled===!0&&ve.isPresenting===!0,Q=B!==null&&(I===null||ne)&&B.begin(P,I);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),ve.enabled===!0&&ve.isPresenting===!0&&(B===null||B.isCompositing()===!1)&&(ve.cameraAutoUpdate===!0&&ve.updateCamera(Z),Z=ve.getCamera()),b.isScene===!0&&b.onBeforeRender(P,b,Z,I),v=ue.get(b,S.length),v.init(Z),v.state.textureUnits=gt.getTextureUnits(),S.push(v),Le.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),Z.isArrayCamera?pe.setFromArrayCamera(Z):te.setFromProjectionMatrix(Le,Ui,Z.reversedDepth),Xe=this.localClippingEnabled,me=ce.init(this.clippingPlanes,Xe),R=Pe.get(b,_.length),R.init(),_.push(R),this.info.render.frame++,ve.enabled===!0&&ve.isPresenting===!0){let Ze=P.xr.getDepthSensingMesh();Ze!==null&&Oo(Ze,Z,-1/0,P.sortObjects)}Oo(b,Z,0,P.sortObjects),R.finish(),q!==null&&q.updateLights(v.state.lightsArray),P.sortObjects===!0&&R.sort(Ie,Ne),Lt=ve.enabled===!1||ve.isPresenting===!1||ve.hasDepthSensing()===!1,Lt&&Ye.addToRenderList(R,b),this.info.autoReset===!0&&this.info.reset(),me===!0&&ce.beginShadows();let ie=v.state.shadowsArray;if(De.render(ie,b,Z),me===!0&&ce.endShadows(),(Q&&B.hasRenderPass())===!1){let Ze=R.opaque,Fe=R.transmissive;if(v.setupLights(),Z.isArrayCamera){let Ve=Z.cameras;if(Fe.length>0)for(let it=0,dt=Ve.length;it<dt;it++){let Dt=Ve[it];Br(Ze,Fe,b,Dt)}Lt&&Ye.render(b);for(let it=0,dt=Ve.length;it<dt;it++){let Dt=Ve[it];Bo(R,b,Dt,Dt.viewport)}}else Fe.length>0&&Br(Ze,Fe,b,Z),Lt&&Ye.render(b),Bo(R,b,Z)}I!==null&&A===0&&(gt.updateMultisampleRenderTarget(I),gt.updateRenderTargetMipmap(I)),Q&&B.end(P),b.isScene===!0&&b.onAfterRender(P,b,Z),Oe.resetDefaultState(),L=-1,U=null,S.pop(),S.length>0?(v=S[S.length-1],gt.setTextureUnits(v.state.textureUnits),me===!0&&ce.setGlobalState(P.clippingPlanes,v.state.camera)):v=null,_.pop(),_.length>0?R=_[_.length-1]:R=null,q!==null&&q.renderEnd()};function Oo(b,Z,ne,Q){if(b.visible===!1)return;if(b.layers.test(Z.layers)){if(b.isGroup)ne=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(Z);else if(b.isLight)v.pushLight(b),b.castShadow&&v.pushShadow(b);else if(b.isSprite){let Ze=Z.isArrayCamera?pe:te;if(!b.frustumCulled||b.intersectsFrustum(Ze)){Q&&je.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Le);let Fe=Me.update(b),Ve=b.material;Ve.visible&&R.push(b,Fe,Ve,ne,je.z,null,Z)}}else if(b.isMesh||b.isLine||b.isPoints){let Ze=Z.isArrayCamera?pe:te;if(!b.frustumCulled||b.intersectsFrustum(Ze)){let Fe=Me.update(b),Ve=b.material;if(Q&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),je.copy(b.boundingSphere.center)):(Fe.boundingSphere===null&&Fe.computeBoundingSphere(),je.copy(Fe.boundingSphere.center)),je.applyMatrix4(b.matrixWorld).applyMatrix4(Le)),Array.isArray(Ve)){let it=Fe.groups;for(let dt=0,Dt=it.length;dt<Dt;dt++){let $e=it[dt],Ct=Ve[$e.materialIndex];Ct&&Ct.visible&&R.push(b,Fe,Ct,ne,je.z,$e,Z)}}else Ve.visible&&R.push(b,Fe,Ve,ne,je.z,null,Z)}}}let Ae=b.children;for(let Ze=0,Fe=Ae.length;Ze<Fe;Ze++)Oo(Ae[Ze],Z,ne,Q)}function Bo(b,Z,ne,Q){let{opaque:ie,transmissive:Ae,transparent:Ze}=b;v.setupLightsView(ne),me===!0&&ce.setGlobalState(P.clippingPlanes,ne),Q&&Re.viewport(H.copy(Q)),ie.length>0&&ns(ie,Z,ne),Ae.length>0&&ns(Ae,Z,ne),Ze.length>0&&ns(Ze,Z,ne),Re.buffers.depth.setTest(!0),Re.buffers.depth.setMask(!0),Re.buffers.color.setMask(!0),Re.setPolygonOffset(!1)}function Br(b,Z,ne,Q){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[Q.id]===void 0){let $e=At.has("EXT_color_buffer_half_float")||At.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[Q.id]=new wi(1,1,{generateMipmaps:!0,type:$e?ji:gi,minFilter:Pr,samples:Math.max(4,Yt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:zt.workingColorSpace})}let Ae=v.state.transmissionRenderTarget[Q.id],Ze=Q.viewport||H;Ae.setSize(Ze.z*P.transmissionResolutionScale,Ze.w*P.transmissionResolutionScale);let Fe=P.getRenderTarget(),Ve=P.getActiveCubeFace(),it=P.getActiveMipmapLevel();P.setRenderTarget(Ae),P.getClearColor(O),K=P.getClearAlpha(),K<1&&P.setClearColor(16777215,.5),P.clear(),Lt&&Ye.render(ne);let dt=P.toneMapping;P.toneMapping=ys;let Dt=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),v.setupLightsView(Q),me===!0&&ce.setGlobalState(P.clippingPlanes,Q),ns(b,ne,Q),gt.updateMultisampleRenderTarget(Ae),gt.updateRenderTargetMipmap(Ae),At.has("WEBGL_multisampled_render_to_texture")===!1){let $e=!1;for(let Ct=0,hn=Z.length;Ct<hn;Ct++){let jt=Z[Ct],{object:Wt,geometry:Nn,material:Je,group:zn}=jt;if(Je.side===un&&Wt.layers.test(Q.layers)){let Ot=Je.side;Je.side=qn,Je.needsUpdate=!0,mr(Wt,ne,Q,Nn,Je,zn),Je.side=Ot,Je.needsUpdate=!0,$e=!0}}$e===!0&&(gt.updateMultisampleRenderTarget(Ae),gt.updateRenderTargetMipmap(Ae))}P.setRenderTarget(Fe,Ve,it),P.setClearColor(O,K),Dt!==void 0&&(Q.viewport=Dt),P.toneMapping=dt}function ns(b,Z,ne){let Q=Z.isScene===!0?Z.overrideMaterial:null;for(let ie=0,Ae=b.length;ie<Ae;ie++){let Ze=b[ie],{object:Fe,geometry:Ve,group:it}=Ze,dt=Ze.material;dt.allowOverride===!0&&Q!==null&&(dt=Q),Fe.layers.test(ne.layers)&&mr(Fe,Z,ne,Ve,dt,it)}}function mr(b,Z,ne,Q,ie,Ae){q!==null&&ie.isNodeMaterial&&q.setObject(b,ie),b.onBeforeRender(P,Z,ne,Q,ie,Ae),b.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),ie.onBeforeRender(P,Z,ne,Q,b,Ae),ie.transparent===!0&&ie.side===un&&ie.forceSinglePass===!1?(ie.side=qn,ie.needsUpdate=!0,P.renderBufferDirect(ne,Z,Q,ie,b,Ae),ie.side=lr,ie.needsUpdate=!0,P.renderBufferDirect(ne,Z,Q,ie,b,Ae),ie.side=un):P.renderBufferDirect(ne,Z,Q,ie,b,Ae),b.onAfterRender(P,Z,ne,Q,ie,Ae)}function is(b){let Z=0;for(let ne of b)ne.texture!==null&&Z++;return Z}function Mi(b,Z,ne){Z.isScene!==!0&&(Z=Rt);let Q=ot.get(b),ie=v.state.lights,Ae=v.state.shadowsArray,Ze=ie.state.version,Fe=de.getParameters(b,ie.state,Ae,Z,ne,v.state.lightProbeGridArray),Ve=de.getProgramCacheKey(Fe),it=Q.programs;Q.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?Z.environment:null,Q.fog=Z.fog;let dt=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;Q.envMap=F.get(b.envMap||Q.environment,dt),Q.envMapRotation=Q.environment!==null&&b.envMap===null?Z.environmentRotation:b.envMapRotation,it===void 0&&(b.addEventListener("dispose",Et),it=new Map,Q.programs=it,Q.programVariants=new Map);let Dt=it.get(Ve);if(Dt!==void 0){if(Q.currentProgram===Dt&&Q.lightsStateVersion===Ze)return Qa(b,Fe),Dt}else Fe.uniforms=de.getUniforms(b),q!==null&&b.isNodeMaterial&&q.build(b,ne,Fe),b.onBeforeCompile(Fe,P),Dt=de.acquireProgram(Fe,Ve),it.set(Ve,Dt),Q.uniforms=Fe.uniforms;let $e=Q.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&($e.clippingPlanes=ce.uniform),Qa(b,Fe),Q.needsLights=bs(b),Q.lightsStateVersion=Ze,Q.needsLights&&($e.ambientLightColor.value=ie.state.ambient,$e.sunLights.value=ie.state.sun,$e.sunLightShadows.value=ie.state.sunShadow,$e.directionalLights.value=ie.state.directional,$e.directionalLightShadows.value=ie.state.directionalShadow,$e.spotLights.value=ie.state.spot,$e.spotLightShadows.value=ie.state.spotShadow,$e.rectAreaLights.value=ie.state.rectArea,$e.ltc_1.value=ie.state.rectAreaLTC1,$e.ltc_2.value=ie.state.rectAreaLTC2,$e.pointLights.value=ie.state.point,$e.pointLightShadows.value=ie.state.pointShadow,$e.hemisphereLights.value=ie.state.hemi,$e.sunShadowMatrix.value=ie.state.sunShadowMatrix,$e.sunShadowCascade.value=ie.state.sunShadowCascade,$e.directionalShadowMatrix.value=ie.state.directionalShadowMatrix,$e.spotLightMatrix.value=ie.state.spotLightMatrix,$e.spotLightMap.value=ie.state.spotLightMap,$e.pointShadowMatrix.value=ie.state.pointShadowMatrix),Q.numLightProbeGrids=is(v.state.lightProbeGridArray),Q.currentProgram=Dt,Q.uniformsList=null,Dt}function Nh(b,Z,ne,Q,ie){let Ae=ot.get(b),Ze=Ae.currentProgram.id+","+Q+","+ie,Fe=Ae.programVariants.get(Ze);return Fe===void 0?(Fe=Mi(b,Z,ne),Ae.programVariants.set(Ze,Fe)):(Ae.currentProgram=Fe,Ae.uniformsList=null,Ae.outputColorSpace=Q,Ae.toneMapping=ie),Fe}function zo(b){if(b.uniformsList===null){let Z=b.currentProgram.getUniforms();b.uniformsList=Ro.seqWithValue(Z.seq,b.uniforms)}return b.uniformsList}function Qa(b,Z){let ne=ot.get(b);ne.outputColorSpace=Z.outputColorSpace,ne.batching=Z.batching,ne.batchingColor=Z.batchingColor,ne.instancing=Z.instancing,ne.instancingColor=Z.instancingColor,ne.instancingMorph=Z.instancingMorph,ne.skinning=Z.skinning,ne.morphTargets=Z.morphTargets,ne.morphNormals=Z.morphNormals,ne.morphColors=Z.morphColors,ne.morphTargetsCount=Z.morphTargetsCount,ne.numClippingPlanes=Z.numClippingPlanes,ne.numIntersection=Z.numClipIntersection,ne.vertexAlphas=Z.vertexAlphas,ne.vertexTangents=Z.vertexTangents,ne.toneMapping=Z.toneMapping}function Uh(b,Z,ne,Q,ie){Z.isScene!==!0&&(Z=Rt),gt.resetTextureUnits();let Ae=Z.fog,Ze=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?Z.environment:null,Fe=I===null?P.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:zt.workingColorSpace,Ve=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,it=F.get(Q.envMap||Ze,Ve),dt=Q.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,Dt=!!ne.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),$e=!!ne.morphAttributes.position,Ct=!!ne.morphAttributes.normal,hn=!!ne.morphAttributes.color,jt=ys;Q.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(jt=P.toneMapping);let Wt=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,Nn=Wt!==void 0?Wt.length:0,Je=ot.get(Q),zn=v.state.lights;if(me===!0&&(Xe===!0||b!==U)){let tn=b===U&&Q.id===L;ce.setState(Q,b,tn)}let Ot=!1,Un=!1;Q.version===Je.__version?Je.needsLights&&Je.lightsStateVersion!==zn.state.version||ie.isBatchedMesh&&Je.batching===!1||!ie.isBatchedMesh&&Je.batching===!0||ie.isBatchedMesh&&Je.batchingColor===!0&&ie._colorsTexture===null||ie.isBatchedMesh&&Je.batchingColor===!1&&ie._colorsTexture!==null||ie.isInstancedMesh&&Je.instancing===!1||!ie.isInstancedMesh&&Je.instancing===!0||ie.isSkinnedMesh&&Je.skinning===!1||!ie.isSkinnedMesh&&Je.skinning===!0||ie.isInstancedMesh&&Je.instancingColor===!0&&ie.instanceColor===null||ie.isInstancedMesh&&Je.instancingColor===!1&&ie.instanceColor!==null||ie.isInstancedMesh&&Je.instancingMorph===!0&&ie.morphTexture===null||ie.isInstancedMesh&&Je.instancingMorph===!1&&ie.morphTexture!==null||Je.envMap!==it||Q.fog===!0&&Je.fog!==Ae||Je.numClippingPlanes!==void 0&&(Je.numClippingPlanes!==ce.numPlanes||Je.numIntersection!==ce.numIntersection)||Je.vertexAlphas!==dt||Je.vertexTangents!==Dt||Je.morphTargets!==$e||Je.morphNormals!==Ct||Je.morphColors!==hn||Je.morphTargetsCount!==Nn||Je.numLightProbeGrids!==is(v.state.lightProbeGridArray)?Ot=!0:(Je.outputColorSpace!==Fe||Je.toneMapping!==jt)&&(Un=!0):(Ot=!0,Je.__version=Q.version);let Tn=Je.currentProgram;(Ot===!0||Un===!0)&&(Tn=Un===!0?Nh(Q,Z,ie,Fe,jt):Mi(Q,Z,ie),q&&Q.isNodeMaterial&&q.onUpdateProgram(Q,Tn,Je));let Ii=!1,ss=!1,Es=!1,Bt=Tn.getUniforms(),xn=Je.uniforms;if(Re.useProgram(Tn.program)&&(Ii=!0,ss=!0,Es=!0),Q.id!==L&&(L=Q.id,ss=!0),Ii||U!==b){Re.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),Bt.setValue(Y,"projectionMatrix",b.projectionMatrix),Bt.setValue(Y,"viewMatrix",b.matrixWorldInverse);let yn=Bt.map.cameraPosition;yn!==void 0&&yn.setValue(Y,ut.setFromMatrixPosition(b.matrixWorld)),Yt.logarithmicDepthBuffer&&Bt.setValue(Y,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Bt.setValue(Y,"isOrthographic",b.isOrthographicCamera===!0),U!==b&&(U=b,ss=!0,Es=!0)}if(Je.needsLights&&(zn.state.sunShadowMap.length>0&&Bt.setValue(Y,"sunShadowMap",zn.state.sunShadowMap,gt),zn.state.directionalShadowMap.length>0&&Bt.setValue(Y,"directionalShadowMap",zn.state.directionalShadowMap,gt),zn.state.spotShadowMap.length>0&&Bt.setValue(Y,"spotShadowMap",zn.state.spotShadowMap,gt),zn.state.pointShadowMap.length>0&&Bt.setValue(Y,"pointShadowMap",zn.state.pointShadowMap,gt)),ie.isSkinnedMesh){Bt.setOptional(Y,ie,"bindMatrix"),Bt.setOptional(Y,ie,"bindMatrixInverse");let tn=ie.skeleton;tn&&(tn.boneTexture===null&&tn.computeBoneTexture(),Bt.setValue(Y,"boneTexture",tn.boneTexture,gt))}ie.isBatchedMesh&&(Bt.setOptional(Y,ie,"batchingTexture"),Bt.setValue(Y,"batchingTexture",ie._matricesTexture,gt),Bt.setOptional(Y,ie,"batchingIdTexture"),Bt.setValue(Y,"batchingIdTexture",ie._indirectTexture,gt),Bt.setOptional(Y,ie,"batchingColorTexture"),ie._colorsTexture!==null&&Bt.setValue(Y,"batchingColorTexture",ie._colorsTexture,gt));let ui=ne.morphAttributes;if((ui.position!==void 0||ui.normal!==void 0||ui.color!==void 0)&&V.update(ie,ne,Tn),(ss||Je.receiveShadow!==ie.receiveShadow)&&(Je.receiveShadow=ie.receiveShadow,Bt.setValue(Y,"receiveShadow",ie.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&Z.environment!==null&&(xn.envMapIntensity.value=Z.environmentIntensity),xn.dfgLUT!==void 0&&(xn.dfgLUT.value=Uy()),ss){if(Bt.setValue(Y,"toneMappingExposure",P.toneMappingExposure),Je.needsLights&&gr(xn,Es),Ae&&Q.fog===!0&&Ce.refreshFogUniforms(xn,Ae),Ce.refreshMaterialUniforms(xn,Q,ae,fe,v.state.transmissionRenderTarget[b.id]),Je.needsLights&&Je.numLightProbeGrids>0){let tn=E,yn=0;for(let Li of v.state.lightProbeGridArray)Li.texture!==null&&(tn.textures[yn]=Li.texture,tn.min[yn]=Li.boundingBox.min,tn.max[yn]=Li.boundingBox.max,tn.resolution[yn]=Li.resolution,tn.intensity[yn]=Li.intensity,yn++);for(let Li in tn)tn[Li].length=yn;xn.probesSH.value=tn.textures,xn.probesMin.value=tn.min,xn.probesMax.value=tn.max,xn.probesResolution.value=tn.resolution,xn.probesIntensity.value=tn.intensity}Ro.upload(Y,zo(Je),xn,gt)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Ro.upload(Y,zo(Je),xn,gt),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Bt.setValue(Y,"center",ie.center),Bt.setValue(Y,"modelViewMatrix",ie.modelViewMatrix),Bt.setValue(Y,"normalMatrix",ie.normalMatrix),Bt.setValue(Y,"modelMatrix",ie.matrixWorld),Q.uniformsGroups!==void 0){let tn=Q.uniformsGroups;for(let yn=0,Li=tn.length;yn<Li;yn++){let Qt=tn[yn];Be.update(Qt,Tn),Be.bind(Qt,Tn)}}return Tn}function gr(b,Z){b.ambientLightColor.needsUpdate=Z,b.sunLights.needsUpdate=Z,b.sunLightShadows.needsUpdate=Z,b.directionalLights.needsUpdate=Z,b.directionalLightShadows.needsUpdate=Z,b.pointLights.needsUpdate=Z,b.pointLightShadows.needsUpdate=Z,b.spotLights.needsUpdate=Z,b.spotLightShadows.needsUpdate=Z,b.rectAreaLights.needsUpdate=Z,b.hemisphereLights.needsUpdate=Z}function bs(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(b,Z,ne){let Q=ot.get(b);Q.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),ot.get(b.texture).__webglTexture=Z,ot.get(b.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:ne,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,Z){let ne=ot.get(b);ne.__webglFramebuffer=Z,ne.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(b,Z=0,ne=0){I=b,N=Z,A=ne;let Q=null,ie=!1,Ae=!1;if(b){let Fe=ot.get(b);if(Fe.__useDefaultFramebuffer!==void 0){Re.bindFramebuffer(Y.FRAMEBUFFER,Fe.__webglFramebuffer),H.copy(b.viewport),$.copy(b.scissor),se=b.scissorTest,Re.viewport(H),Re.scissor($),Re.setScissorTest(se),L=-1;return}else if(Fe.__webglFramebuffer===void 0)gt.setupRenderTarget(b);else if(Fe.__hasExternalTextures)gt.rebindTextures(b,ot.get(b.texture).__webglTexture,ot.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let dt=b.depthTexture;if(Fe.__boundDepthTexture!==dt){if(dt!==null&&ot.has(dt)&&(b.width!==dt.image.width||b.height!==dt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");gt.setupDepthRenderbuffer(b)}}let Ve=b.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(Ae=!0);let it=ot.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(it[Z])?Q=it[Z][ne]:Q=it[Z],ie=!0):b.samples>0&&gt.useMultisampledRTT(b)===!1?Q=ot.get(b).__webglMultisampledFramebuffer:Array.isArray(it)?Q=it[ne]:Q=it,H.copy(b.viewport),$.copy(b.scissor),se=b.scissorTest}else H.copy(ye).multiplyScalar(ae).round(),$.copy(qe).multiplyScalar(ae).round(),se=Te;if(ne!==0&&(Q=G),Re.bindFramebuffer(Y.FRAMEBUFFER,Q)&&Re.drawBuffers(b,Q),Re.viewport(H),Re.scissor($),Re.setScissorTest(se),ie){let Fe=ot.get(b.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Fe.__webglTexture,ne)}else if(Ae){let Fe=Z;for(let Ve=0;Ve<b.textures.length;Ve++){let it=ot.get(b.textures[Ve]);Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0+Ve,it.__webglTexture,ne,Fe)}}else if(b!==null&&ne!==0){let Fe=ot.get(b.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Fe.__webglTexture,ne)}L=-1};function el(b){let Z=ot.get(b);return(Z.__readFormat!==b.format||Z.__readType!==b.type)&&(Z.__readFormat=b.format,Z.__readType=b.type,Z.__formatReadable=Yt.textureFormatReadable(b.format),Z.__typeReadable=Yt.textureTypeReadable(b.type)),Z}this.readRenderTargetPixels=function(b,Z,ne,Q,ie,Ae,Ze,Fe=0){if(!(b&&b.isWebGLRenderTarget)){ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ve=ot.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ze!==void 0&&(Ve=Ve[Ze]),Array.isArray(Ve)&&(Ve=Ve[0]),Ve){let it=Re.getBoundFramebuffer(Y.READ_FRAMEBUFFER);Re.bindFramebuffer(Y.READ_FRAMEBUFFER,Ve);try{let dt=b.textures[Fe],Dt=dt.format,$e=dt.type;b.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+Fe);let Ct=el(dt);if(Ct.__formatReadable===!1){ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ct.__typeReadable===!1){ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=b.width-Q&&ne>=0&&ne<=b.height-ie&&Y.readPixels(Z,ne,Q,ie,Ee.convert(Dt),Ee.convert($e),Ae)}finally{Re.bindFramebuffer(Y.READ_FRAMEBUFFER,it)}}},this.readRenderTargetPixelsAsync=async function(b,Z,ne,Q,ie,Ae,Ze,Fe=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ve=ot.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ze!==void 0&&(Ve=Ve[Ze]),Array.isArray(Ve)&&(Ve=Ve[0]),Ve)if(Z>=0&&Z<=b.width-Q&&ne>=0&&ne<=b.height-ie){let it=Re.getBoundFramebuffer(Y.READ_FRAMEBUFFER);Re.bindFramebuffer(Y.READ_FRAMEBUFFER,Ve);let dt=b.textures[Fe],Dt=dt.format,$e=dt.type;b.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+Fe);let Ct=el(dt);if(Ct.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ct.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let hn=Y.createBuffer();Y.bindBuffer(Y.PIXEL_PACK_BUFFER,hn),Y.bufferData(Y.PIXEL_PACK_BUFFER,Ae.byteLength,Y.STREAM_READ),Y.readPixels(Z,ne,Q,ie,Ee.convert(Dt),Ee.convert($e),0),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),Re.bindFramebuffer(Y.READ_FRAMEBUFFER,it);let jt=Y.fenceSync(Y.SYNC_GPU_COMMANDS_COMPLETE,0);return Y.flush(),await lp(Y,jt,4),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,hn),Y.getBufferSubData(Y.PIXEL_PACK_BUFFER,0,Ae),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),Y.deleteBuffer(hn),Y.deleteSync(jt),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,Z=null,ne=0){let Q=Math.pow(2,-ne),ie=Math.floor(b.image.width*Q),Ae=Math.floor(b.image.height*Q),Ze=Z!==null?Z.x:0,Fe=Z!==null?Z.y:0;gt.setTexture2D(b,0),Re.activeTexture(Y.TEXTURE0),Y.copyTexSubImage2D(Y.TEXTURE_2D,ne,0,0,Ze,Fe,ie,Ae),Re.unbindTexture()},this.copyTextureToTexture=function(b,Z,ne=null,Q=null,ie=0,Ae=0){let Ze,Fe,Ve,it,dt,Dt,$e,Ct,hn,jt=b.isCompressedTexture?b.mipmaps[Ae]:b.image;if(ne!==null)Ze=ne.max.x-ne.min.x,Fe=ne.max.y-ne.min.y,Ve=ne.isBox3?ne.max.z-ne.min.z:1,it=ne.min.x,dt=ne.min.y,Dt=ne.isBox3?ne.min.z:0;else{let Bt=Math.pow(2,-ie);Ze=Math.floor(b.width*Bt),Fe=Math.floor(b.height*Bt),b.isDataArrayTexture?Ve=jt.depth:b.isData3DTexture?Ve=Math.floor(jt.depth*Bt):Ve=1,it=0,dt=0,Dt=0}Q!==null?($e=Q.x,Ct=Q.y,hn=Q.z):($e=0,Ct=0,hn=0);let Wt=Ee.convert(Z.format),Nn=Ee.convert(Z.type),Je;Z.isData3DTexture?(gt.setTexture3D(Z,0),Je=Y.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(gt.setTexture2DArray(Z,0),Je=Y.TEXTURE_2D_ARRAY):(gt.setTexture2D(Z,0),Je=Y.TEXTURE_2D),Re.activeTexture(Y.TEXTURE0),Re.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,Z.flipY),Re.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),Re.pixelStorei(Y.UNPACK_ALIGNMENT,Z.unpackAlignment);let zn=Re.getParameter(Y.UNPACK_ROW_LENGTH),Ot=Re.getParameter(Y.UNPACK_IMAGE_HEIGHT),Un=Re.getParameter(Y.UNPACK_SKIP_PIXELS),Tn=Re.getParameter(Y.UNPACK_SKIP_ROWS),Ii=Re.getParameter(Y.UNPACK_SKIP_IMAGES);Re.pixelStorei(Y.UNPACK_ROW_LENGTH,jt.width),Re.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,jt.height),Re.pixelStorei(Y.UNPACK_SKIP_PIXELS,it),Re.pixelStorei(Y.UNPACK_SKIP_ROWS,dt),Re.pixelStorei(Y.UNPACK_SKIP_IMAGES,Dt);let ss=b.isDataArrayTexture||b.isData3DTexture,Es=Z.isDataArrayTexture||Z.isData3DTexture;if(b.isDepthTexture){let Bt=ot.get(b),xn=ot.get(Z),ui=ot.get(Bt.__renderTarget),tn=ot.get(xn.__renderTarget);Re.bindFramebuffer(Y.READ_FRAMEBUFFER,ui.__webglFramebuffer),Re.bindFramebuffer(Y.DRAW_FRAMEBUFFER,tn.__webglFramebuffer);for(let yn=0;yn<Ve;yn++)ss&&(Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,ot.get(b).__webglTexture,ie,Dt+yn),Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,ot.get(Z).__webglTexture,Ae,hn+yn)),Y.blitFramebuffer(it,dt,it+Ze,dt+Fe,$e,Ct,$e+Ze,Ct+Fe,Y.DEPTH_BUFFER_BIT,Y.NEAREST);Re.bindFramebuffer(Y.READ_FRAMEBUFFER,null),Re.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else if(ie!==0||b.isRenderTargetTexture||ot.has(b)){let Bt=ot.get(b),xn=ot.get(Z);Re.bindFramebuffer(Y.READ_FRAMEBUFFER,T),Re.bindFramebuffer(Y.DRAW_FRAMEBUFFER,w);for(let ui=0;ui<Ve;ui++)ss?Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Bt.__webglTexture,ie,Dt+ui):Y.framebufferTexture2D(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Bt.__webglTexture,ie),Es?Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,xn.__webglTexture,Ae,hn+ui):Y.framebufferTexture2D(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,xn.__webglTexture,Ae),ie!==0?Y.blitFramebuffer(it,dt,it+Ze,dt+Fe,$e,Ct,$e+Ze,Ct+Fe,Y.COLOR_BUFFER_BIT,Y.NEAREST):Es?Y.copyTexSubImage3D(Je,Ae,$e,Ct,hn+ui,it,dt,Ze,Fe):Y.copyTexSubImage2D(Je,Ae,$e,Ct,it,dt,Ze,Fe);Re.bindFramebuffer(Y.READ_FRAMEBUFFER,null),Re.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else Es?b.isDataTexture||b.isData3DTexture?Y.texSubImage3D(Je,Ae,$e,Ct,hn,Ze,Fe,Ve,Wt,Nn,jt.data):Z.isCompressedArrayTexture?Y.compressedTexSubImage3D(Je,Ae,$e,Ct,hn,jt.width,jt.height,Ve,Wt,jt.data):Y.texSubImage3D(Je,Ae,$e,Ct,hn,Ze,Fe,Ve,Wt,Nn,jt):b.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,Ae,$e,Ct,Ze,Fe,Wt,Nn,jt.data):b.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,Ae,$e,Ct,jt.width,jt.height,Wt,jt.data):Y.texSubImage2D(Y.TEXTURE_2D,Ae,$e,Ct,Ze,Fe,Wt,Nn,jt);Re.pixelStorei(Y.UNPACK_ROW_LENGTH,zn),Re.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,Ot),Re.pixelStorei(Y.UNPACK_SKIP_PIXELS,Un),Re.pixelStorei(Y.UNPACK_SKIP_ROWS,Tn),Re.pixelStorei(Y.UNPACK_SKIP_IMAGES,Ii),Ae===0&&Z.generateMipmaps===!0&&Z.mipmapsAutoUpdate===!0&&Y.generateMipmap(Je),Re.unbindTexture()},this.initRenderTarget=function(b){ot.get(b).__webglFramebuffer===void 0&&gt.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?gt.setTextureCube(b,0):b.isData3DTexture?gt.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?gt.setTexture2DArray(b,0):gt.setTexture2D(b,0),Re.unbindTexture()},this.resetState=function(){N=0,A=0,I=null,Re.reset(),Oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=zt._getDrawingBufferColorSpace(e),t.unpackColorSpace=zt._getUnpackColorSpace()}};var{sin:Qp,cos:Fy,PI:Fn,abs:JS,hypot:Oy,floor:$S}=Math,_i=2.3,Vs=.3,Dr=n=>{let e=new Ji;return n(e),e.getSpacedPoints(180).slice(0,-1)},By=(n,e,t,i,s)=>{n.moveTo(0,t),n.lineTo(e-s,t),n.quadraticCurveTo(e,t,e,t+s),n.lineTo(e,i-s),n.quadraticCurveTo(e,i,e-s,i),n.lineTo(-e+s,i),n.quadraticCurveTo(-e,i,-e,i-s),n.lineTo(-e,t+s),n.quadraticCurveTo(-e,t,-e+s,t),n.lineTo(0,t)},Wa={arch:{sill:_i,pts:()=>Dr(n=>{n.moveTo(0,Vs),n.lineTo(_i,Vs),n.lineTo(_i,2.75),n.absarc(0,2.75,_i,0,Fn,!1),n.lineTo(-_i,Vs),n.lineTo(0,Vs)})},rect:{sill:_i,bars:"cross",pts:()=>Dr(n=>By(n,_i,Vs,4.85,.16))},circle:{pts:()=>Dr(n=>n.absarc(0,2.75,2.35,-Fn/2,Fn*1.5,!1))},gothic:{sill:_i,bars:"mid",pts:()=>Dr(n=>{n.moveTo(0,Vs),n.lineTo(_i,Vs),n.lineTo(_i,2.5),n.quadraticCurveTo(_i,4.3,0,5.35),n.quadraticCurveTo(-_i,4.3,-_i,2.5),n.lineTo(-_i,Vs),n.lineTo(0,Vs)})},hexwin:{pts:()=>Dr(n=>{let t=i=>[Fy(i*Fn/3-Fn/3)*2.55,2.7+Qp(i*Fn/3-Fn/3)*2.55];n.moveTo(0,t(0)[1]);for(let i=0;i<6;i++)n.lineTo(...t(i));n.lineTo(0,t(0)[1])})},cloud:{pts:()=>Dr(n=>{n.moveTo(0,.55),n.lineTo(1.5,.55),n.absarc(1.5,1.6,1.05,-Fn/2,Fn*.32,!1),n.absarc(1.25,3.2,.98,-Fn*.12,Fn*.62,!1),n.absarc(-.15,3.85,1.12,Fn*.1,Fn*.95,!1),n.absarc(-1.4,2.95,.95,Fn*.42,Fn*1.12,!1),n.absarc(-1.5,1.6,1.05,Fn*.68,Fn*1.5,!1),n.lineTo(0,.55)})},heart:{pts:()=>Dr(n=>{n.moveTo(0,.3),n.bezierCurveTo(.9,1.15,2.6,2.1,2.6,3.55),n.bezierCurveTo(2.6,5.35,.55,5.5,0,4.2),n.bezierCurveTo(-.55,5.5,-2.6,5.35,-2.6,3.55),n.bezierCurveTo(-2.6,2.1,-.9,1.15,0,.3)})}};function Xa(n,e){let t=n.length;return n.map((i,s)=>{let r=n[(s+t-2)%t],o=n[(s+2)%t],a=o.x-r.x,l=o.y-r.y,c=Oy(a,l)||1;return new ge(i.x+l/c*e,i.y-a/c*e)})}function em(n,e){let t=Xa(n,.13).filter(s=>s.y>1.05),i=[0];for(let s=1;s<t.length;s++)i[s]=i[s-1]+t[s].distanceTo(t[s-1]);return Array.from({length:e},(s,r)=>{let o=r/(e-1)*i.at(-1),a=i.findIndex(l=>l>=o);return t[a<0?t.length-1:a]})}var Th={"":{color:"#ffffff"},fwood:{color:"#b0743f",rough:.6},fmint:{color:"#8fdcc0"},fpink:{color:"#ffa9bf"},fblack:{color:"#39404a",rough:.35},fcandy:{candy:!0,color:"#ffffff"},fgold:{color:"#ffc94f",rough:.24,metal:.8}},tm={cwhite:["#ffffff"],cred:["#d8434a"],cgreen:["#4f9c74"],cdots:["#ffd1dc","dots"],csky:["#5b6fd0","stars"]};function nm(n){let e=new Cn(1,1,40,36),t=e.attributes.position;for(let i=0;i<t.count;i++){let s=t.getX(i)+.5,r=t.getY(i)+.5,o=Math.exp(-((r-.36)**2)/.022),a=1.15*(1-.5*o)*(.86+.14*r),l=s*a;t.setXYZ(i,n*(2.95-l),-.1+r*5.6,Qp(s*Fn*9)*.075*(1-.4*o)+o*.06)}if(n>0){let i=e.index.array;for(let s=0;s<i.length;s+=3)[i[s],i[s+1]]=[i[s+1],i[s]]}return e.computeVertexNormals(),e}var{sin:qt,cos:ks,PI:$t,min:Nr,max:Mu,exp:jS,abs:QS,random:Lo}=Math,dr=(n,e,t)=>new W(n,e,t);function im({std:n,mesh:e,sph:t,canvasTex:i,glow:s,sprite:r,calm:o}){let a=n("#2a1c1a",{roughness:.25}),l=new vn({color:"#fff"}),c=n("#f58ea0",{roughness:.5}),h=(R,v,_,S,B,P,k=P,q=P)=>{let G=e(t,R,v,_,S,B);return G.scale.set(P,k,q),G},f=(R,v,_,S,B=24)=>e(new mi(new li(R.map(P=>dr(...P))),B,v,10),_,S),u=(R,v,_,S,B)=>{let P=f(R,1,S,B,40),k=P.geometry.attributes.position,q=new li(R.map(T=>dr(...T))),G=dr();for(let T=0;T<=40;T++){let w=T/40,N=q.getPointAt(w),A=v+(_-v)*w;for(let I=0;I<=10;I++){let L=T*11+I;G.fromBufferAttribute(k,L).sub(N).setLength(A).add(N),k.setXYZ(L,G.x,G.y,G.z)}}return P.geometry.computeVertexNormals(),h(S,B,...R.at(-1),_),P},d=(R,v,_)=>i(512,256,(S,B,P)=>{if(S.fillStyle=R,S.fillRect(0,0,B,P),S.fillStyle=v,S.strokeStyle=v,S.lineCap="round",_==="stripe")for(let k=0;k<14;k++){S.lineWidth=11,S.beginPath();let q=(k+.5)*B/14;S.moveTo(q,6),S.quadraticCurveTo(q+13,70,q-3,118+k%3*16),S.stroke()}if(_==="patch")for(let[k,q,G,T]of[[90,50,62,"#ee9a4a"],[250,74,56,"#3f3531"],[400,40,66,"#ee9a4a"],[330,130,34,"#3f3531"]])S.fillStyle=T,S.beginPath(),S.ellipse(k,q,G,G*.72,k,0,7),S.fill();for(let k=0;k<500;k++){S.strokeStyle=k%2?"rgba(255,255,255,.09)":"rgba(60,25,5,.07)",S.lineWidth=2;let q=Lo()*B,G=Lo()*P;S.beginPath(),S.moveTo(q,G),S.lineTo(q+3,G+10),S.stroke()}});function m(R,v,_,S,B,P){let k=[],q=[];for(let G of[-1,1]){let T=e(new pi(B*.85,.013,8,18,$t),a,R,G*v,_,S,!1);T.rotation.set(0,G*.35,$t),k.push(T);let w=new we;w.position.set(G*v,_,S-.02),w.rotation.y=G*.35,R.add(w),q.push(w),P&&h(n(P,{roughness:.15}),w,0,0,0,B,B*1.08,.03),h(a,w,0,0,P?.018:0,P?B*.55:B,P?B*.9:B*1.05,.028),e(t,l,w,B*.3,B*.38,.045,!1).scale.setScalar(B*.24)}return(G,T)=>{k.forEach(w=>{w.visible=G<.5}),q.forEach(w=>{w.visible=G>=.5,w.scale.y=T?.12:1})}}function x({fur:R,belly:v,kind:_,mark:S,iris:B,dog:P,ear:k}){let q=new we,G=d(R,S||R,_),T=n("#fff",{map:G,roughness:.95}),w=n(R,{roughness:.95}),N=n(v,{roughness:.95}),A=n(k||R,{roughness:.95}),I=e(new Wn(.8,.84,.11,40),n(P?"#6fa8d6":"#e9788b",{roughness:1}),q,0,.055,0);I.scale.z=.72;let L=e(new pi(.78,.085,12,48),n(P?"#8fc1e8":"#f79aa8",{roughness:1}),q,0,.12,0);L.rotation.x=$t/2,L.scale.y=.72;let U=new we;U.position.y=.13,q.add(U);let H=h(T,U,-.06,.25,-.06,.56,.33,.4);H.rotation.y=.1,h(T,U,-.36,.2,.08,.31,.27,.32);let $=h(w,U,.3,.2,.08,.25,.23,.25);for(let[Te,te]of[[.24,.4],[.5,.36]]){let pe=h(N,U,Te,.055,te,.125,.07,.1);pe.rotation.y=-.3}h(N,U,-.24,.06,.37,.15,.07,.095);let se=new we;U.add(se),P?u([[-.6,.2,-.05],[-.74,.27,.08],[-.7,.36,.2]],.075,.045,w,se):u([[-.6,.12,-.08],[-.76,.09,.16],[-.55,.08,.42],[-.2,.09,.5],[.04,.09,.47]],.075,.055,w,se);let O=new we;if(U.add(O),h(w,O,0,0,0,.29,.245,.245),_==="stripe")for(let Te of[-.07,0,.07])f([[Te,.225,.1],[Te*1.1,.17,.185]],.013,n(S),O,6);let K=[];if(P){for(let Te of[-1,1]){let te=new we;te.position.set(Te*.2,.15,0),O.add(te);let pe=h(A,te,Te*.07,-.12,.03,.075,.17,.11);pe.rotation.z=Te*.3,K.push(te)}h(N,O,0,-.075,.2,.13,.095,.12),h(a,O,0,-.025,.315,.045,.034,.03)}else{for(let Te of[-1,1]){let te=new we;te.position.set(Te*.165,.16,-.01),te.rotation.z=-Te*.3,O.add(te);let pe=e(new Rn(.105,.2,20),w,te,0,.07,0);pe.scale.z=.55;let me=e(new Rn(.062,.13,16),c,te,0,.055,.035,!1);me.scale.z=.45,K.push(te)}for(let Te of[-1,1])h(N,O,Te*.048,-.075,.212,.062,.05,.05);e(t,c,O,0,-.03,.252,!1).scale.set(.026,.019,.017);for(let Te of[-1,1])for(let te of[-.1,.08]){let pe=f([[Te*.08,-.07,.24],[Te*.22,-.06+te*.5,.25],[Te*.34,-.07+te,.2]],.0045,l,O,8);pe.castShadow=!1}}let oe=m(O,P?.105:.112,P?.035:.03,.222,P?.036:.05,B),fe=e(t,c,O,0,P?-.17:-.115,P?.26:.235,!1);fe.scale.set(P?.045:.026,P?.06:.024,.02);let ae=0,Ie=0,Ne=0,ye=1,qe=9;return{g:q,r:.75,y:.35,word:P?"\u10F0\u10D0\u10D5!":"\u10DB\u10D8\u10D0\u10E3!",tap(){return Ie=1,Ne=6,qe=0,this.word},tick(Te,te){Ne>0&&(Ne-=te)<=0&&(Ie=0),ae+=(Ie-ae)*Nr(1,te*(Ie?6:2.2)),qe+=te;let pe=o?0:1,me=qt(Te*1.7)*.018*pe;H.scale.y=.33+me,$.scale.y=.23+ae*.09+me*.5,$.position.y=.2+ae*.08;let Xe=ae>.5?Mu(0,qt(Nr($t,qe*7)))*.05*pe:0;return O.position.set(.4-ae*.05,.2+ae*.36+me*.6+Xe,.3-ae*.07),O.rotation.set(.2*(1-ae),-.1+qt(Te*.9)*.22*ae*pe,-.3*(1-ae)+qt(Te*1.3)*.1*ae*pe),oe(ae,ae>.8&&qt(Te*1.1)>.985),fe.visible=ae>.5,K.forEach((Le,ut)=>{let je=ut?1:-1;P?Le.rotation.z=je*(.05+ae*.2+qt(Te*9)*.12*ae*pe):Le.rotation.x=-.25*(1-ae)+(qt(Te*2.3+ut)>.97?.25:0)*pe}),P?se.rotation.y=qt(Te*13)*.32*ae*pe:se.rotation.y=qt(Te*1.8)*.05*(.4+ae)*pe,(!ae||ae<.1)&&(ye-=te)<=0&&!o?(ye=2.6,"z"):""},z:dr(.5,.75,.4)}}function p(){let R=new we,v=new we;R.add(v);let _=n("#8a6248",{roughness:1}),S=n("#f2d6b3",{roughness:.9});h(_,v,-.06,.33,0,.43,.34,.36);let B=new Rn(.036,.19,7);B.translate(0,.08,0);let P=190,k=new ai(B,n("#5f4030",{roughness:.8}),P),q=new en,G=dr(0,1,0),T=0;k.castShadow=!0;for(let O=0;T<P&&O<900;O++){let K=1-(O+.5)/260*2;if(K<-.45)break;let oe=O*2.39996,fe=Math.sqrt(1-K*K),ae=dr(ks(oe)*fe,K,qt(oe)*fe);ae.x>.62||(q.position.set(-.06+ae.x*.42,.33+ae.y*.33,ae.z*.35),ae.x-=.35,ae.y+=.15,q.quaternion.setFromUnitVectors(G,ae.normalize()),q.updateMatrix(),k.setMatrixAt(T++,q.matrix))}k.count=T,v.add(k);let w=new we;v.add(w),h(S,w,0,0,0,.23,.21,.22);let N=e(new Rn(.115,.24,20),S,w,0,-.03,.24);N.rotation.x=$t/2,h(a,w,0,-.03,.365,.042);for(let O of[-1,1]){h(_,w,O*.17,.16,0,.065,.07,.03);let K=h(c,w,O*.13,-.06,.17,.04,.026,.02);K.castShadow=!1}let A=m(w,.09,.045,.192,.034),I=[[.2,.2],[.2,-.16],[-.26,.2],[-.26,-.16]].map(([O,K])=>h(S,v,O,.04,K,.09,.05,.07)),L=0,U=0,H=0,$=9,se=2;return{g:R,r:.6,y:.35,word:"\u10E4\u10E8\u10E3\u10E2!",z:dr(.4,.75,.3),tap(){return U=1,H=6,$=0,this.word},tick(O,K){H>0&&(H-=K)<=0&&(U=0),L+=(U-L)*Nr(1,K*(U?6:2.2)),$+=K;let oe=o?0:1;return w.position.set(.2+L*.16,.2+L*.1,.1),w.rotation.set(.35*(1-L),.75+qt(O*1.2)*.15*L*oe,0),w.scale.setScalar(.82+.18*L),A(L,qt(O*1.3)>.985),v.position.y=Mu(0,qt(Nr($t*2,$*9)))*.16*oe,v.scale.y=1+qt(O*1.8)*.02*oe,v.rotation.y=-.3,I.forEach((fe,ae)=>{fe.position.x=[.2,.2,-.26,-.26][ae]+qt(O*9+ae*$t/2)*.02*L*oe}),L<.1&&(se-=K)<=0&&!o?(se=2.8,"z"):""}}}let g=()=>new xs({color:"#dff4ff",transparent:!0,opacity:.22,roughness:.04,depthWrite:!1,side:un});function y(){let R=new we,v=.52,_=2.45,S=e(new Xn(v,40,28,0,$t*2,.6,$t-.6),g(),R,0,.5,0,!1);S.renderOrder=4;let B=e(new pi(v*qt(.6),.024,10,40),n("#e8f8ff",{roughness:.1}),R,0,.5+v*ks(.6),0);B.rotation.x=$t/2;let P=e(new Xn(v*.96,36,20,0,$t*2,1.05,$t-1.05),new xs({color:"#58bdf0",transparent:!0,opacity:.42,roughness:.1,depthWrite:!1}),R,0,.5,0,!1);P.renderOrder=2;let k=e(new nr(v*.96*qt(1.05),36),new ci({color:"#9fe0ff",transparent:!0,opacity:.6,roughness:.1,depthWrite:!1}),R,0,.5+v*.96*ks(1.05),0,!1);k.rotation.x=-$t/2,k.renderOrder=3,h(n("#f0d59a",{roughness:1}),R,0,.1,0,.33,.09,.33);let q=n("#35a865",{side:un}),G=[[-.2,-.1,.42],[-.12,-.2,.3],[.24,-.12,.34]].map(([H,$,se])=>{let O=new we;return O.position.set(H,.12,$),R.add(O),u([[0,0,0],[.03,se*.35,0],[-.03,se*.7,0],[.02,se,0]],.03,.01,q,O),O}),T=new we,w=n("#ff8126",{roughness:.4});R.add(T),h(w,T,0,0,0,.125,.085,.055);let N=new we;N.position.x=-.11,T.add(N);let A=e(new Rn(.08,.13,4),w,N,-.05,0,0);A.rotation.z=-$t/2,A.scale.z=.25,h(l,T,.02,0,0,.022,.083,.054);let I=e(new Rn(.045,.09,4),w,T,-.01,.09,0);I.scale.z=.3;for(let H of[-1,1])h(l,T,.075,.022,H*.04,.022),h(a,T,.082,.024,H*.055,.013);let L=9,U=Array.from({length:5},(H,$)=>e(t,new vn({color:"#fff",transparent:!0,opacity:.7}),R,.1,.2,0,!1));return{g:R,r:.6,y:.5,word:"\u10ED\u10E7\u10E3\u10DB\u10DE!",tap(){return L=0,"splash"},tick(H,$){L+=$;let se=o?.3:1,O=H*.8*se;if(N.rotation.y=qt(H*9)*.5,G.forEach((K,oe)=>{K.rotation.z=qt(H*1.3+oe)*.1}),L<1.1){let K=L/1.1;T.position.set(-.3+K*.6,.55+qt(K*$t)*.85,.05),T.rotation.set(0,0,ks(K*$t)*1.15)}else T.position.set(ks(O)*.25,.46+qt(H*1.1)*.07,qt(O)*.2),T.rotation.set(0,-O-$t/2,0),qt(O)!==9&&(T.rotation.y=Math.atan2(-ks(O)*.2,-qt(O)*.25));return U.forEach((K,oe)=>{let fe=(H*.35+oe*.2)%1;K.position.set(.24+qt(H*3+oe*2)*.02,.16+fe*.56,-.08),K.scale.setScalar(.014+oe%3*.006)}),""}}}function D(){let R=new we,v=new we;R.add(v),e(new Wn(.4,.47,.2,40),n("#9b5b34",{roughness:.5}),v,0,.1,0);let _=e(new pi(.405,.03,10,40),n("#ffc94f",{roughness:.25,metalness:.7}),v,0,.2,0);_.rotation.x=$t/2;let S=e(new Xn(.47,40,28),g(),v,0,.58,0,!1);S.renderOrder=4,e(new Xn(.44,30,14,0,$t*2,$t*.68,$t*.32),n("#fff",{roughness:1}),v,0,.58,0,!1);let B=e(new Wn(.37,.37,.02,30),n("#fff",{roughness:1}),v,0,.345,0,!1),P=e(new An(.2,.16,.16),n("#e0574f"),v,.08,.43,.04,!1),k=e(new Rn(.17,.13,4),n("#fff",{roughness:1}),v,.08,.575,.04,!1);k.rotation.y=$t/4;let q=e(new Cn(.06,.07),new vn({color:"#ffd45e"}),v,.08,.43,.122,!1);for(let[U,H,$]of[[-.16,0,1],[-.05,-.17,.8]])for(let se=0;se<3;se++)e(new Rn((.1-se*.023)*$,.13*$,12),n(se===2?"#dff3ea":"#2f8f5b"),v,U,.4+se*.075*$,H,!1);let G=70,T=new Float32Array(G*3),w=Array.from({length:G},()=>({a:Lo()*7,r:Lo()*.33,y:Lo(),v:.3+Lo()*.7})),N=new sn;N.setAttribute("position",new Kn(T,3));let A=new br(N,new er({map:s,color:"#fff",size:.055,transparent:!0,depthWrite:!1}));A.frustumCulled=!1,v.add(A);let I=9,L=.25;return{g:R,r:.55,y:.5,word:"",tap(){return I=0,L=1.6,""},tick(U,H){I+=H,L+=(.22-L)*Nr(1,H*.35);let $=I<1?qt(I*26)*(1-I):0;return v.rotation.z=$*.22,v.position.x=$*.05,w.forEach((se,O)=>{se.y-=H*se.v*.22*(.6+L),se.a+=H*L*2.4*(o?.3:1),se.y<0&&(se.y=1);let K=-.2+se.y*.58,oe=Math.sqrt(Mu(.01,.42*.42-K*K)),fe=Nr(se.r,oe*.95);T[O*3]=ks(se.a)*fe,T[O*3+1]=.58+K,T[O*3+2]=qt(se.a)*fe}),N.attributes.position.needsUpdate=!0,""}}}function E(){let R=new we,v=new ci({color:"#f0504a",emissive:"#ff5a3c",emissiveIntensity:0,roughness:.4}),_=new ci({color:"#fff7e6",emissive:"#ffe2a0",emissiveIntensity:0}),S=new ci({color:"#fff1d8",emissive:"#ffc873",emissiveIntensity:0,roughness:.8});e(new $i([[0,0],[.3,0],[.27,.1],[.17,.28],[.15,.46],[.2,.56],[0,.56]].map(A=>new ge(...A)),36),S,R);let B=new we;B.position.y=.5,R.add(B),e(new Xn(.5,40,20,0,$t*2,0,$t/2),v,B).scale.y=.82;let P=e(new nr(.5,40),S,B,0,0,0,!1);P.rotation.x=$t/2;for(let[A,I,L]of[[0,.25,.1],[.9,.9,.075],[-.85,.85,.085],[.15,1.15,.065],[2.4,.8,.09],[-2.3,.9,.08],[1.8,1.2,.06],[-1.6,1.25,.06]]){let U=dr(qt(I)*qt(A),ks(I),qt(I)*ks(A)),H=e(t,_,B,U.x*.495,U.y*.41,U.z*.495,!1);H.scale.set(L,L,.022),H.lookAt(U.x*2,.5+U.y*2,U.z*2)}for(let A of[-1,1])e(t,a,R,A*.06,.32,.158,!1).scale.set(.018,.024,.012);let k=e(new pi(.03,.008,6,14,$t),a,R,0,.285,.168,!1);k.rotation.z=$t;let q=r(s,"#ffb45e",2.6,R);q.position.set(0,.55,.1);let G=new zs("#ffb765",0,6,1.7);G.position.set(0,.75,.75),R.add(G);let T=null,w=0,N=9;return{g:R,r:.6,y:.45,word:"",tap(){return T=!(w>.5),N=0,""},tick(A,I,L,U=1){return N+=I,w+=((T??L?1:0)-w)*Nr(1,I*7),v.emissiveIntensity=w*.75,_.emissiveIntensity=w*1.2,S.emissiveIntensity=w*.55,q.material.opacity=w*(L?.6:.3),q.visible=w>.01,G.intensity=w*(L?5:1.6),B.scale.y=1-(N<.5?qt(N/.5*$t)*.18:0),B.scale.x=B.scale.z=1+(N<.5?qt(N/.5*$t)*.07:0),""}}}return{catR:()=>x({fur:"#f0a050",belly:"#fff0dc",kind:"stripe",mark:"#d0752a",iris:"#8fcf5a"}),catB:()=>x({fur:"#3d3a42",belly:"#55525c",iris:"#ffd23f"}),catM:()=>x({fur:"#fff6ea",belly:"#ffffff",kind:"patch",iris:"#63bdf0"}),dog:()=>x({fur:"#d9a066",belly:"#fff2df",ear:"#8d5a34",dog:!0}),hedge:p,aqua:y,globe:D,mush:E}}var Ur=8,wh=512,Ah=160,{sin:Bi,cos:Rh,PI:zy}=Math;function Hy(n,e){let t=(o,a,...l)=>{n.strokeStyle=o,n.lineWidth=a,n.beginPath(),n.moveTo(l[0],l[1]);for(let c=2;c<l.length;c+=2)n.lineTo(l[c],l[c+1]);n.stroke()},i=(o,a,l,c,h,f=0)=>{n.fillStyle=o,n.beginPath(),n.ellipse(a,l,c,h,f,0,7),n.fill()},s=(o,a)=>{n.fillStyle=o,n.fill(new Path2D(a))};n.lineCap=n.lineJoin="round";for(let o=0;o<9;o++){let a=58-o*6.5,l=112+Bi(o*2.3+e)*12,c=(3.6-o*.28)*(.7+.3*Bi(e+o*1.7));n.globalAlpha=1-o*.095,s("#ffe58f",`M${a} ${l-c*1.8}L${a+c*.5} ${l-c*.5}L${a+c*1.8} ${l}L${a+c*.5} ${l+c*.5}L${a} ${l+c*1.8}L${a-c*.5} ${l+c*.5}L${a-c*1.8} ${l}L${a-c*.5} ${l-c*.5}Z`)}n.globalAlpha=1,t("#7b4a2a",2.5,172,84,262,74+Bi(e)*2,348,74+Bi(e+2)*2,436,74+Bi(e+4)*2);let r=(o,a,l)=>{let c=80+Bi(a)*3,h=(f,u,d)=>{let m=Bi(a+u)*.75,x=f+Bi(m)*17,p=c+10+Rh(m)*17,g=m-.5-.5*Rh(a+u);t(d,6,f,c+8,x,p,x+Bi(g)*17,p+Rh(g)*17),i("#3b2417",x+Bi(g)*18,p+Rh(g)*18,3.6,3)};h(o-19,.5,"#7f4e2b"),h(o+17,3.4,"#7f4e2b"),t("#5a3a22",3.2,o+38,c-40,o+32,c-56,o+36,c-68),t("#5a3a22",3.2,o+33,c-54,o+24,c-62),t("#5a3a22",3.2,o+42,c-40,o+45,c-55,o+53,c-65),t("#5a3a22",3.2,o+45,c-54,o+41,c-66),t("#a4683a",16,o+18,c-4,o+36,c-26),i("#a4683a",o,c,31,15.5,-.08),i("#e9cfae",o-30,c-7,6.5,5,-.5),i("#c98d5a",o-2,c+8,20,6),i("#7f4e2b",o+31,c-38,7.5,3.8,-.5),i("#a4683a",o+43,c-31,14.5,9.5,.28),i("#23180f",o+43,c-34,2.2,2.6),l&&(n.globalAlpha=.35,i("#ff5a4d",o+57,c-27,10,10),n.globalAlpha=1),i(l?"#ff3b30":"#3b2417",o+57,c-27,l?5.5:3.6,l?5.5:3.6),t("#d6382f",6,o+22,c-16,o+34,c-7),i("#ffd45e",o+31,c-5,3.4,3.4),t("#d6382f",5,o-4,c-15,o-3,c+14),h(o-13,0,"#a4683a"),h(o+22,2.9,"#a4683a")};r(258,e),r(344,e+2),r(430,e+4,!0),i("#8a5a34",88,62,25,27,-.2),i("#a87243",84,58,17,20,-.2),t("#ffd45e",4,76,38,94,36),s("#d6382f","M112 86C108 52 118 40 132 40C148 40 156 58 154 88Z"),t("#fff",6,131,58,133,86),t("#d6382f",12,140,62,158,74,170,76),i("#2c3a2f",173,80,6.5,6),i("#ffd9bd",135,34,14,14),s("#fff","M121 36C120 58 140 62 149 48C152 42 149 38 146 38C140 42 130 42 124 32Z"),i("#f2a184",149,35,4,3.5),i("#23180f",142,30,1.9,2.4),s("#d6382f","M120 27C120 10 132 4 141 10C147 14 149 20 149 26Z"),t("#d6382f",8,128,12,112,16+Bi(e)*2),i("#fff",107,18+Bi(e)*3,6,6),t("#fff",7.5,121,28,149,26),s("#b3261e","M52 52C60 50 64 58 67 68C72 78 84 78 100 78L166 78C176 78 178 64 188 62C196 61 198 72 190 74C186 92 176 110 156 112L84 112C62 112 54 84 52 52Z"),t("#ffd45e",4.5,53,53,62,60,68,74,84,80,164,80,174,74,184,65),s("#ffd45e","M120 88l3 6 6.500.8-4.800 4.500 1.200 6.500-5.900-3.200-5.900 3.200 1.200-6.500-4.800-4.500 6.500-.8Z"),t("#8a5a1c",4,86,112,82,126),t("#8a5a1c",4,152,112,156,126),n.strokeStyle="#e0a52f",n.lineWidth=5,n.stroke(new Path2D("M60 122C64 128 72 127 80 127L180 127C196 127 202 114 194 106"))}function sm(){let n=document.createElement("canvas");n.width=wh*2,n.height=Ah*Ur/2;let e=n.getContext("2d");for(let i=0;i<Ur;i++)e.save(),e.beginPath(),e.rect(i%2*wh,(i>>1)*Ah,wh,Ah),e.clip(),e.translate(i%2*wh,(i>>1)*Ah),Hy(e,i/Ur*zy*2),e.restore();let t=new Er(n);return t.colorSpace=Vn,t.repeat.set(.5,2/Ur),t.anisotropy=4,t}var Ch=class extends js{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new An;e.deleteAttribute("uv");let t=new ci({side:qn}),i=new ci,s=new zs(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new cn(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new ai(e,i,6),a=new en;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new cn(e,Do(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new cn(e,Do(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new cn(e,Do(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let f=new cn(e,Do(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);let u=new cn(e,Do(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);let d=new cn(e,Do(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Do(n){return new Ea({color:0,emissive:16777215,emissiveIntensity:n})}var rm=Object.fromEntries(Object.entries({leafy:["\u10E4\u10DD\u10D7\u10DA\u10DD\u10D5\u10D0\u10DC\u10D8",0,30,"#ee7b48"],monstera:["\u10DB\u10DD\u10DC\u10E1\u10E2\u10D4\u10E0\u10D0",0,30,"#f3ece0"],ficus:["\u10E4\u10D8\u10D9\u10E3\u10E1\u10D8",0,30,"#e9785f"],benjamin:["\u10E4\u10D8\u10D9\u10E3\u10E1\u10D8 \u10D1\u10D4\u10DC\u10EF\u10D0\u10DB\u10D8\u10DC\u10D0",0,30,"#5a93e6"],dracaena:["\u10D3\u10E0\u10D0\u10EA\u10D4\u10DC\u10D0",0,25,"#f6b52e"],yucca:["\u10D8\u10E3\u10D9\u10D0",0,15,"#a88be8"],palm:["\u10DE\u10D0\u10DA\u10DB\u10D0",0,35,"#e0a35c"],zamio:["\u10D6\u10D0\u10DB\u10D8\u10DD\u10D9\u10E3\u10DA\u10D9\u10D0\u10E1\u10D8",0,15,"#f3ece0"],pothos:["\u10E1\u10EA\u10D8\u10DC\u10D3\u10D0\u10DE\u10E1\u10E3\u10E1\u10D8",0,25,"#f07fa8"],ivy:["\u10E1\u10E3\u10E0\u10DD",0,30,"#ee7b48"],philo:["\u10E4\u10D8\u10DA\u10DD\u10D3\u10D4\u10DC\u10D3\u10E0\u10DD\u10DC\u10D8",0,30,"#5a93e6"],dieff:["\u10D3\u10D8\u10E4\u10D4\u10DC\u10D1\u10D0\u10EE\u10D8\u10D0",0,30,"#45b58b"],cala:["\u10D9\u10D0\u10DA\u10D0\u10D7\u10D4\u10D0",0,38,"#dc4a45"],aglao:["\u10D0\u10D2\u10DA\u10D0\u10DD\u10DC\u10D4\u10DB\u10D0",0,30,"#f3ece0"],alocasia:["\u10D0\u10DA\u10DD\u10D9\u10D0\u10D6\u10D8\u10D0",0,35,"#f6b52e"],aspi:["\u10D0\u10E1\u10DE\u10D8\u10D3\u10D8\u10E1\u10E2\u10E0\u10D0",0,20,"#a88be8"],chloro:["\u10E5\u10DA\u10DD\u10E0\u10DD\u10E4\u10D8\u10E2\u10E3\u10DB\u10D8",0,30,"#ee7b48"],fern:["\u10D2\u10D5\u10D8\u10DB\u10E0\u10D0",0,38,"#e0a35c"],trades:["\u10E2\u10E0\u10D0\u10D3\u10D4\u10E1\u10D9\u10D0\u10DC\u10EA\u10D8\u10D0",0,30,"#f3ece0"],croton:["\u10D9\u10E0\u10DD\u10E2\u10DD\u10DC\u10D8",0,35,"#5a93e6"],coleus:["\u10D9\u10DD\u10DA\u10D4\u10E3\u10E1\u10D8",0,35,"#f6b52e"],pepe:["\u10DE\u10D4\u10DE\u10D4\u10E0\u10DD\u10DB\u10D8\u10D0",0,25,"#f07fa8"],scheff:["\u10E8\u10D4\u10E4\u10DA\u10D4\u10E0\u10D0",0,30,"#e9785f"],pachira:["\u10DE\u10D0\u10EE\u10D8\u10E0\u10D0",0,20,"#45b58b"],cyperus:["\u10EA\u10D8\u10DE\u10D4\u10E0\u10E3\u10E1\u10D8",0,39,"#5a93e6"],bamboo:["\u10D1\u10D0\u10DB\u10D1\u10E3\u10D9\u10D8",0,39,"#dc4a45"],bonsai:["\u10D1\u10DD\u10DC\u10E1\u10D0\u10D8",0,35,"#4a6fb5"],arauc:["\u10D0\u10E0\u10D0\u10E3\u10D9\u10D0\u10E0\u10D8\u10D0",0,35,"#dc4a45"],flower:["\u10D2\u10D5\u10D8\u10E0\u10D8\u10DA\u10D0",1,30,"#5a93e6"],orchid:["\u10DD\u10E0\u10E5\u10D8\u10D3\u10D4\u10D0",1,25,"#a88be8"],rose:["\u10D5\u10D0\u10E0\u10D3\u10D8",1,35,"#f3ece0"],tulip:["\u10E2\u10D8\u10E2\u10D0",1,35,"#45b58b"],spath:["\u10E1\u10DE\u10D0\u10D7\u10D8\u10E4\u10D8\u10DA\u10E3\u10DB\u10D8",1,38,"#a88be8"],anth:["\u10D0\u10DC\u10D7\u10E3\u10E0\u10D8\u10E3\u10DB\u10D8",1,35,"#f3ece0"],viol:["\u10E1\u10D4\u10DC\u10DE\u10DD\u10DA\u10D8\u10D0",1,30,"#f6b52e"],geran:["\u10D2\u10D4\u10E0\u10D0\u10DC\u10D8",1,25,"#ee7b48"],hibis:["\u10F0\u10D8\u10D1\u10D8\u10E1\u10D9\u10E3\u10E1\u10D8",1,35,"#45b58b"],cyc:["\u10EA\u10D8\u10D9\u10DA\u10D0\u10DB\u10D4\u10DC\u10D8",1,35,"#f3ece0"],hydra:["\u10F0\u10DD\u10E0\u10E2\u10D4\u10DC\u10D6\u10D8\u10D0",1,39,"#f07fa8"],azal:["\u10D0\u10D6\u10D0\u10DA\u10D8\u10D0",1,39,"#5a93e6"],lily:["\u10E8\u10E0\u10DD\u10E8\u10D0\u10DC\u10D8",1,35,"#45b58b"],amar:["\u10D0\u10DB\u10D0\u10E0\u10D8\u10DA\u10D8\u10E1\u10D8",1,25,"#f3ece0"],hya:["\u10F0\u10D8\u10D0\u10EA\u10D8\u10DC\u10E2\u10D8",1,30,"#f6b52e"],narc:["\u10DC\u10D0\u10E0\u10EA\u10D8\u10E1\u10D8",1,30,"#5a93e6"],chrys:["\u10E5\u10E0\u10D8\u10D6\u10D0\u10DC\u10D7\u10D4\u10DB\u10D0",1,35,"#a88be8"],gerb:["\u10D2\u10D4\u10E0\u10D1\u10D4\u10E0\u10D0",1,35,"#45b58b"],lav:["\u10DA\u10D0\u10D5\u10D0\u10DC\u10D3\u10D0",1,20,"#f3ece0"],jas:["\u10DF\u10D0\u10E1\u10DB\u10D8\u10DC\u10D8",1,35,"#5a93e6"],gard:["\u10D2\u10D0\u10E0\u10D3\u10D4\u10DC\u10D8\u10D0",1,38,"#e9785f"],fuch:["\u10E4\u10E3\u10E5\u10E1\u10D8\u10D0",1,35,"#f3ece0"],petu:["\u10DE\u10D4\u10E2\u10E3\u10DC\u10D8\u10D0",1,35,"#f6b52e"],prim:["\u10E4\u10E3\u10E0\u10D8\u10E1\u10E3\u10DA\u10D0",1,35,"#5a93e6"],carn:["\u10DB\u10D8\u10EE\u10D0\u10D9\u10D8",1,30,"#45b58b"],calla:["\u10D9\u10D0\u10DA\u10D0",1,38,"#dc4a45"],kalan:["\u10D9\u10D0\u10DA\u10D0\u10DC\u10E5\u10DD\u10D4",1,15,"#5a93e6"],schl:["\u10D3\u10D4\u10D9\u10D4\u10DB\u10D1\u10E0\u10D8\u10E1\u10E2\u10D8",1,25,"#f3ece0"],poin:["\u10DE\u10E3\u10D0\u10DC\u10E1\u10D4\u10E2\u10D8\u10D0",1,30,"#f6b52e"],guzm:["\u10D2\u10E3\u10D6\u10DB\u10D0\u10DC\u10D8\u10D0",1,30,"#a88be8"],begon:["\u10D1\u10D4\u10D2\u10DD\u10DC\u10D8\u10D0",1,30,"#e0a35c"],clivia:["\u10D9\u10DA\u10D8\u10D5\u10D8\u10D0",1,25,"#5a93e6"],strel:["\u10E1\u10E2\u10E0\u10D4\u10DA\u10D8\u10EA\u10D8\u10D0",1,30,"#f3ece0"],hoya:["\u10F0\u10DD\u10D8\u10D0",1,20,"#45b58b"],cactus:["\u10D9\u10D0\u10E5\u10E2\u10E3\u10E1\u10D8",2,12,"#f6b52e"],snake:["\u10E1\u10D0\u10DC\u10E1\u10D4\u10D5\u10D8\u10D4\u10E0\u10D8\u10D0",2,15,"#f3ece0"],aloe:["\u10D0\u10DA\u10DD\u10D4",2,15,"#e9785f"],jade:["\u10D9\u10E0\u10D0\u10E1\u10E3\u10DA\u10D0 (\u10E4\u10E3\u10DA\u10D8\u10E1 \u10EE\u10D4)",2,15,"#5a93e6"],eche:["\u10D4\u10E9\u10D4\u10D5\u10D4\u10E0\u10D8\u10D0",2,12,"#a88be8"],hawo:["\u10F0\u10D0\u10D5\u10DD\u10E0\u10E2\u10D8\u10D0",2,15,"#f07fa8"],opun:["\u10DD\u10DE\u10E3\u10DC\u10EA\u10D8\u10D0",2,12,"#e9785f"],agave:["\u10D0\u10D2\u10D0\u10D5\u10D0",2,12,"#f6b52e"],sene:["\u10E1\u10D4\u10DC\u10D4\u10EA\u10D8\u10DD",2,15,"#f3ece0"],litho:["\u10DA\u10D8\u10D7\u10DD\u10DE\u10E1\u10D8",2,10,"#e0a35c"],sedum:["\u10E1\u10D4\u10D3\u10E3\u10DB\u10D8",2,15,"#5a93e6"],euph:["\u10D4\u10E3\u10E4\u10DD\u10E0\u10D1\u10D8\u10D0",2,12,"#45b58b"],basil:["\u10E0\u10D4\u10F0\u10D0\u10DC\u10D8",3,39,"#ee7b48"],mint:["\u10DE\u10D8\u10E2\u10DC\u10D0",3,39,"#f3ece0"],rosem:["\u10E0\u10DD\u10D6\u10DB\u10D0\u10E0\u10D8\u10DC\u10D8",3,20,"#e9785f"],pars:["\u10DD\u10EE\u10E0\u10D0\u10EE\u10E3\u10E8\u10D8",3,38,"#f6b52e"],lemon:["\u10DA\u10D8\u10DB\u10DD\u10DC\u10D8",3,30,"#5a93e6"],mandar:["\u10DB\u10D0\u10DC\u10D3\u10D0\u10E0\u10D8\u10DC\u10D8",3,30,"#45b58b"],pomeg:["\u10D1\u10E0\u10DD\u10EC\u10D4\u10E3\u10DA\u10D8",3,25,"#f3ece0"],olive:["\u10D6\u10D4\u10D7\u10D8\u10E1\u10EE\u10D8\u10DA\u10D8",3,20,"#e0a35c"],laurel:["\u10D3\u10D0\u10E4\u10DC\u10D0",3,25,"#a88be8"],coffee:["\u10E7\u10D0\u10D5\u10D8\u10E1 \u10EE\u10D4",3,35,"#f07fa8"],avoc:["\u10D0\u10D5\u10DD\u10D9\u10D0\u10D3\u10DD",3,35,"#f6b52e"],chili:["\u10EC\u10D8\u10EC\u10D0\u10D9\u10D0",3,35,"#f3ece0"],tomato:["\u10DE\u10DD\u10DB\u10D8\u10D3\u10DD\u10E0\u10D8",3,38,"#5a93e6"],straw:["\u10DB\u10D0\u10E0\u10EC\u10E7\u10D5\u10D8",3,38,"#f3ece0"],other:["\u10E1\u10EE\u10D5\u10D0 \u10DB\u10EA\u10D4\u10DC\u10D0\u10E0\u10D4",4,30,"#9a7be0"]}).map(([n,[e,t,i,s]])=>[n,{type:e,cat:t,dry:i,pot:s}]));var{sin:Yn,cos:Dn,PI:rn,random:Gy,max:qa,min:om}=Math,on=2.39996,Ln=rn*2,Or=(n,e)=>n+Gy()*(e-n),ei=(n,e,t)=>n+(e-n)*t,lm=({canvasTex:n,leafTex:e,dot:t})=>{let i=(a,l,c,h,f=6,u=6)=>{a.strokeStyle=h,a.lineCap="round",a.lineWidth=f,a.beginPath(),a.moveTo(l/2,c),a.lineTo(l/2,10),a.stroke(),a.lineWidth=f*.5;for(let d=0;d<u;d++)for(let m of[-1,1]){let x=c*(.92-d*.82/u);a.beginPath(),a.moveTo(l/2,x),a.quadraticCurveTo(l/2+m*50,x-16,l/2+m*118,x-58),a.stroke()}},s=a=>n(256,256,(l,c,h)=>a(l,c,h)),r=(a,l,c,h,f)=>{let u=a.createLinearGradient(0,c,0,0);u.addColorStop(0,h),u.addColorStop(1,f),a.fillStyle=u,a.fillRect(0,0,l,c)},o=(a,l,c,h)=>{a.beginPath(),a.moveTo(l/2,c),a.bezierCurveTo(l*(.5-h),c*.75,l*(.5-h*.8),c*.3,l/2,c*.06),a.bezierCurveTo(l*(.5+h*.8),c*.3,l*(.5+h),c*.75,l/2,c),a.fill()};return{leaf:e,flat:(a,l=a)=>n(64,64,(c,h,f)=>r(c,h,f,a,l)),three:(a,l,c)=>n(64,64,(h,f,u)=>{let d=h.createLinearGradient(0,u,0,0);d.addColorStop(0,a),d.addColorStop(.45,l),d.addColorStop(1,c),h.fillStyle=d,h.fillRect(0,0,f,u)}),heart:(a,l,c,h=.34)=>s((f,u,d)=>{r(f,u,d,a,a),f.fillStyle=l,f.filter="blur(5px)",o(f,u,d,h),f.filter="none",i(f,u,d,c)}),spot:(a,l,c,h,f=46)=>s((u,d,m)=>{r(u,d,m,a,l),u.fillStyle=c;for(let x=0;x<f;x++)u.beginPath(),u.ellipse(Or(0,d),Or(0,m),Or(4,15),Or(3,9),Or(0,3),0,7),u.fill();i(u,d,m,h,5)}),brush:(a,l,c,h)=>s((f,u,d)=>{r(f,u,d,a,l),f.fillStyle=c;for(let m=0;m<6;m++)for(let x of[-1,1]){let p=d*(.86-m*.135);f.save(),f.translate(u/2+x*46,p-18),f.rotate(x*-.5),f.beginPath(),f.ellipse(0,0,38,m%2?8:13,0,0,7),f.fill(),f.restore()}i(f,u,d,h,5)}),bands:(a,l=1)=>n(128,128,(c,h,f)=>{let u=0,d=a.reduce((m,x)=>m+x[1],0);for(let[m,x]of a)c.fillStyle=m,c.fillRect(u,0,h*x/d+1,f),u+=h*x/d}),rungs:(a,l,c=12,h=.4)=>n(64,256,(f,u,d)=>{f.fillStyle=a,f.fillRect(0,0,u,d),f.fillStyle=l;for(let m=0;m<c;m++)f.fillRect(0,(m+.3)*d/c,u,d/c*h)}),veined:(a,l,c,h=13)=>s((f,u,d)=>{r(f,u,d,a,l),i(f,u,d,c,h)})}},On=n=>n.leaf("#1f7f48","#3fb767","#8fdc95"),Bn=n=>n.leaf("#2f9a55","#6fd07a","#c4f2b4"),pr=n=>n.leaf("#145436","#23764a","#5fae7c"),Ws=n=>n.leaf("#1b6540","#2f8b57","#7cc592"),Vy=n=>n.leaf("#4d9e3c","#86cf5a","#cdf0a0"),am=n=>n.leaf("#66b548","#a5df74","#e2f7bd"),Fr=(n,e)=>[On(n),Bn(n),e||Bn(n)],No=(n,e)=>[pr(n),Ws(n),e||Ws(n)],Ph=(n,e)=>[Vy(n),am(n),e||am(n)],Ya={monstera:[No,(n,e)=>e.stalks(n,{geo:e.monstera(1.25),n:8,len:[1.75,.6],tilt:[.04,.62],size:[1,.7]})],ficus:[n=>[n.leaf("#123f2c","#1f6a43","#a5c98a"),n.leaf("#1b5638","#2f8653","#c0dc9c"),n.flat("#c0392b")],(n,e)=>e.bush(n,{n:3,len:[2.3,1.5],tilt:[.04,.24],r:.055,wood:1,joints:7,per:1,geo:e.leaf(.98,.56,.45,.1,.85),lt:.95,s:[1,.7],from:1})],benjamin:[Fr,(n,e)=>e.tree(n,{h:.95,r:.085,crown:t=>e.bush(t,{n:9,len:[1.15,.75],tilt:[.1,1.15],r:.025,wood:1,joints:6,per:5,geo:e.leaf(.34,.17,.5,.08,.75),lt:1.15,s:[1,.8]})})],dracaena:[n=>[n.bands([["#7c2f45",1],["#2f8a4f",3],["#c9e27e",1.2],["#2f8a4f",3],["#7c2f45",1]]),n.bands([["#8c3a50",1],["#46a563",3],["#dcef9a",1.2],["#46a563",3],["#8c3a50",1]]),n.flat("#fff")],(n,e)=>{for(let[t,i,s,r]of[[0,0,1.05,1],[.38,.12,.55,.8],[-.36,.1,.25,.7]])e.tree(n,{x:t,z:i,h:s,r:.07,crown:o=>e.rosette(o,e.leaf(1.15,.16,.9,.3,.4),[[7,1,.03,r],[6,.62,.02,r],[4,.2,0,r*.9]])})}],yucca:[n=>[n.leaf("#2b7a4e","#4fa86a","#6fbf85"),n.leaf("#3a8f5b","#6cc080","#8fd59c"),n.flat("#fff")],(n,e)=>{for(let[t,i,s,r]of[[-.2,0,1.2,.95],[.32,.1,.6,.8]])e.tree(n,{x:t,z:i,h:s,r:.13,crown:o=>e.rosette(o,e.leaf(1,.15,.12,.5,.35),[[8,1.25,.05,r,.3],[8,.8,.05,r,.3],[6,.35,.03,r,.3]])})}],palm:[Fr,(n,e)=>e.fronds(n,{n:9,len:[2.3,1.5],tilt:[.08,.5],bend:.13,geo:e.leaf(.68,.12,.5,.2,.5),per:2,open:.95,s:[1,.55],from:2,joints:9})],zamio:[n=>[n.leaf("#0f4a30","#1f7a4b","#3f9a66"),n.leaf("#185c3b","#319a5f","#5bb981"),n.flat("#fff")],(n,e)=>e.fronds(n,{n:8,len:[1.95,1.2],tilt:[.05,.5],bend:.045,r:.06,geo:e.leaf(.46,.25,.3,.1,.75),per:2,open:.95,s:[1,.8],from:1,joints:8})],pothos:[n=>[n.spot("#2c9150","#58bd68","#e9ee9c","#bfe39a",30),n.spot("#3aa35c","#74cf7a","#f3f5b8","#d5efb0",24),n.flat("#fff")],(n,e)=>{e.stalks(n,{geo:e.leaf(.72,.66,.5,.12,.5),n:9,len:[.95,.4],tilt:[.05,.7],size:[1,.8]}),e.vines(n,{n:7,len:[1.75,1],geo:e.leaf(.42,.38,.4,.1,.5),per:1,s:[1,.7]})}],ivy:[n=>[n.veined("#1d6a42","#2f8a55","#d8efc8",9),n.veined("#2a7f4e","#48a869","#eaf7dc",9),n.flat("#fff")],(n,e)=>{e.bush(n,{n:7,len:[.8,.5],tilt:[.1,.8],r:.025,joints:4,per:2,geo:e.ivy(.42),lt:1,s:[1,.9]}),e.vines(n,{n:8,len:[1.8,1.1],geo:e.ivy(.36),per:2,s:[1,.65]})}],philo:[n=>[n.leaf("#1f7a45","#37a25c","#a9e0a5"),n.leaf("#c8a24a","#e6d06a","#f6eeb0"),n.flat("#fff")],(n,e)=>{e.stalks(n,{geo:e.leaf(1.05,.92,.5,.14,.48),n:9,len:[1.45,.45],tilt:[.04,.7],size:[1,.7]})}],dieff:[n=>[n.heart("#23774a","#f2f3c0","#fbfbe0",.3),n.heart("#2f8c57","#f8f7d2","#ffffff",.34),n.flat("#fff")],(n,e)=>e.stalks(n,{geo:e.leaf(1.25,.72,.75,.14,.7),n:9,len:[1.35,.4],tilt:[.03,.6],size:[1,.75],r:.055})],cala:[n=>[n.brush("#9fd98a","#c5eba6","#1d5a3a","#e8f7d0"),n.brush("#8bcf84","#b5e49c","#174f34","#e0f4c8"),n.flat("#8a2f5a")],(n,e)=>e.stalks(n,{geo:e.leaf(1.12,.76,.5,.14,.72),n:10,len:[1.35,.4],tilt:[.04,.66],size:[1,.75]})],aglao:[n=>[n.heart("#2a7c4e","#e8627f","#f8c3cc",.36),n.spot("#d95877","#f08aa0","#2f8a55","#ffd9de",26),n.flat("#fff")],(n,e)=>e.stalks(n,{geo:e.leaf(1.05,.5,.6,.14,.72),n:12,len:[1,.3],tilt:[.03,.75],size:[1,.75]})],alocasia:[n=>[n.veined("#0f3f2c","#1c5a3c","#e9f7e0",14),n.veined("#144a34","#236a48","#e9f7e0",14),n.flat("#fff")],(n,e)=>e.stalks(n,{geo:e.leaf(1.45,.85,.35,.12,.5),n:6,len:[1.7,.7],tilt:[.04,.5],size:[1,.75]})],aspi:[No,(n,e)=>e.rosette(n,e.leaf(1.95,.46,.45,.2,.62),[[5,.1,.12,1],[6,.34,.22,.92],[5,.6,.28,.72]])],chloro:[n=>[n.bands([["#3f9c4c",2],["#f6f7d8",1.7],["#3f9c4c",2]]),n.bands([["#5cb55e",2],["#fdfdea",1.7],["#5cb55e",2]]),n.flat("#fff")],(n,e)=>{e.rosette(n,e.leaf(1.65,.19,1.75,.3,.4),[[9,.75,.12,1],[8,.4,.08,1],[6,.12,.04,.9]]),e.vines(n,{n:2,yaws:[1.15,-1.25],len:[1.3,1.1],geo:e.leaf(.34,.09,.9,.2,.4),per:0,s:[1,1],end:t=>e.fan(t,e.leaf(.42,.1,.9,.2,.4),7,1.1)})}],fern:[Ph,(n,e)=>e.fronds(n,{n:16,len:[2,1.1],tilt:[.03,.7],bend:.15,r:.02,geo:e.leaf(.3,.11,.3,.05,.6),per:4,open:1.25,s:[1.15,.35],from:1,joints:9})],trades:[n=>[n.bands([["#6d2f8a",2],["#cfe3d4",1.4],["#7d3a9c",1.2],["#cfe3d4",1.4],["#6d2f8a",2]]),n.bands([["#8a46ad",2],["#e2f0e2",1.2],["#5b2a78",1.4],["#e2f0e2",1.2],["#8a46ad",2]]),n.flat("#e88fd0")],(n,e)=>{e.bush(n,{n:8,len:[.85,.5],tilt:[.1,.9],r:.035,joints:4,per:2,geo:e.leaf(.52,.22,.6,.22,.6),lt:1,s:[1,.8]}),e.vines(n,{n:7,len:[1.6,1],geo:e.leaf(.42,.19,.5,.2,.6),per:2,s:[1,.75]})}],croton:[n=>[n.veined("#2c7a3f","#e2492f","#ffd24a",20),n.veined("#e8a51f","#3b9048","#ffe88a",20),n.flat("#fff")],(n,e)=>e.bush(n,{n:7,len:[1.6,.8],tilt:[.04,.55],r:.045,wood:1,joints:6,per:3,geo:e.leaf(.82,.32,.5,.12,.75),lt:.9,s:[1,.75],from:1})],coleus:[n=>[n.heart("#7fc23c","#b01e4f","#ff7a9a",.42),n.heart("#a6d858","#8a1a5e","#ff94b8",.4),n.flat("#a78be8")],(n,e)=>e.bush(n,{n:9,len:[1.45,.7],tilt:[.04,.65],r:.035,joints:6,per:4,geo:e.leaf(.56,.42,.45,.1,.6),lt:1.05,s:[1.1,.8],from:1})],pepe:[n=>[n.bands([["#2f7a4c",1],["#d6e6d2",1],["#2f7a4c",1],["#d6e6d2",1],["#2f7a4c",1],["#d6e6d2",1],["#2f7a4c",1]]),n.bands([["#3d8f5b",1],["#e4f0de",1],["#3d8f5b",1],["#e4f0de",1],["#3d8f5b",1],["#e4f0de",1],["#3d8f5b",1]]),n.flat("#fff")],(n,e)=>e.stalks(n,{geo:e.leaf(.72,.68,.35,.16,.55),n:15,len:[.95,.3],tilt:[.03,.85],size:[1,.8],r:.03})],scheff:[Fr,(n,e)=>e.stalks(n,{n:11,len:[2,.7],tilt:[.04,.62],size:[1,.75],head:t=>e.fan(t,e.leaf(.68,.25,.3,.08,.85),8,1.35)})],pachira:[Fr,(n,e)=>{e.braid(n,1.1),e.stalks(n,{y:1.05,n:9,len:[.8,.45],tilt:[.08,1.05],size:[1,.85],head:t=>e.fan(t,e.leaf(.74,.27,.35,.08,.85),6,1.35)})}],cyperus:[Fr,(n,e)=>e.stalks(n,{n:12,len:[2.1,.9],tilt:[.03,.42],size:[1,.75],r:.028,head:t=>e.fan(t,e.leaf(.78,.085,.75,.1,.45),15,1.3)})],bamboo:[Ph,(n,e)=>{for(let[t,i,s]of[[-.3,.05,1.75],[0,-.1,2.15],[.3,.08,1.45],[.1,.3,1.05]])e.cane(n,t,i,s)}],bonsai:[No,(n,e)=>e.bonsai(n)],arauc:[n=>[n.leaf("#1c6b45","#3a9a63","#4fae76"),n.leaf("#2a8155","#55b57b","#74cb93"),n.flat("#fff")],(n,e)=>e.conifer(n)],other:[Fr,(n,e)=>e.bush(n,{n:11,len:[1.5,.6],tilt:[.03,.75],r:.035,joints:5,per:3,geo:e.leaf(.5,.32,.45,.1,.75),lt:1,s:[1,.85],from:1})],spath:[n=>[pr(n),Ws(n),n.three("#dfeccb","#ffffff","#ffffff")],(n,e)=>{e.stalks(n,{geo:e.leaf(1.2,.46,.7,.12,.72),n:11,len:[.95,.3],tilt:[.1,.75],size:[1,.8]}),e.blooms(n,[[.25,2,.05,1.1],[2.2,1.7,.2,.95],[-1.9,1.55,.22,.9]],t=>e.spathe(t,.78,.52,"#f3e7a0",.45))}],anth:[n=>[pr(n),Ws(n),n.three("#c4142c","#e8273c","#ff5a62")],(n,e)=>{e.stalks(n,{geo:e.leaf(1.05,.74,.55,.12,.5),n:10,len:[.95,.3],tilt:[.12,.75],size:[1,.8]}),e.blooms(n,[[.2,1.85,.05,1.05],[1.7,1.55,.22,.95],[-1.6,1.6,.2,.95],[3,1.75,.14,.9]],t=>e.spathe(t,.66,.72,"#ffd75e",.95))}],viol:[n=>[n.leaf("#2a7a4c","#4aa267","#8fd09a"),n.leaf("#3a8d5a","#62b97b","#a9dfb0"),n.three("#4b2fb0","#7a55e0","#a78bf5")],(n,e)=>{e.stalks(n,{geo:e.leaf(.68,.62,.35,.14,.6),n:12,len:[.5,.22],tilt:[.7,1.15],size:[1,.8],r:.035}),e.blooms(n,e.spread(9,.85,.55,.55),t=>e.open(t,{geo:e.leaf(.26,.25,.3,.1,.9),n:5,eye:"#ffd23f",er:.06}))}],geran:[n=>[n.heart("#3f9a4e","#6cc465","#cdeeb0",.3),n.heart("#4fab59","#86d277","#def5c4",.3),n.three("#c8203c","#f0364f","#ff6d7c")],(n,e)=>{e.stalks(n,{geo:e.round(.46),n:15,len:[1.1,.35],tilt:[.05,.85],size:[1,.8],r:.035}),e.blooms(n,[[.2,1.8,.05,1],[1.9,1.5,.26,.9],[-1.8,1.45,.28,.9],[3.1,1.65,.16,.85],[.9,1.15,.45,.75]],t=>e.ball(t,.3,26,.2))}],hibis:[n=>[pr(n),Ws(n),n.three("#8e1230","#ee3357","#ff7a8f")],(n,e)=>{e.bush(n,{n:9,len:[1.6,.8],tilt:[.05,.6],r:.04,wood:1,joints:6,per:3,geo:e.leaf(.52,.38,.4,.1,.65),lt:1,s:[1,.85],from:1}),e.blooms(n,[[.1,1.75,.06,1],[1.5,1.4,.36,.85],[-1.3,1.25,.38,.9],[2.9,1.6,.2,.8]],t=>{e.open(t,{geo:e.leaf(.52,.52,.55,.12,1.1),n:5,tilt:.4}),e.pistil(t,.5,"#ffd34d")})}],cyc:[n=>[n.heart("#2f7d4d","#b9d9b8","#e4f3dd",.3),n.heart("#3c8f5a","#c9e4c4","#eef8e6",.3),n.three("#b3185e","#f0609c","#ffb0cd")],(n,e)=>{e.stalks(n,{geo:e.leaf(.66,.68,.35,.12,.5),n:13,len:[.6,.25],tilt:[.35,1],size:[1,.8],r:.03}),e.blooms(n,e.spread(8,1.5,1.05,.45),t=>e.up(t,e.leaf(.52,.27,-.3,.1,.8),[[5,.28,.05,1]],"#8e1250"))}],hydra:[n=>[On(n),Bn(n),n.three("#7f9bf5","#a9bcff","#e0e6ff")],(n,e)=>{e.stalks(n,{geo:e.leaf(.82,.56,.4,.1,.75),n:13,len:[.95,.3],tilt:[.15,.9],size:[1,.85]}),e.blooms(n,[[.1,1.35,.05,1.15],[1.6,1.1,.42,1],[-1.6,1.1,.42,1],[3.1,1.3,.3,.95]],t=>e.ball(t,.44,54,.19,4))}],azal:[n=>[pr(n),Ws(n),n.three("#d3246f","#ff6aa6","#ffc0d8")],(n,e)=>{e.bush(n,{n:11,len:[1.15,.6],tilt:[.05,.95],r:.035,wood:1,joints:5,per:4,geo:e.leaf(.32,.17,.35,.1,.75),lt:1,s:[1,.9]}),e.blooms(n,e.spread(13,1.25,.75,.85),t=>e.open(t,{geo:e.leaf(.3,.25,.4,.1,.85),n:6,tilt:.35,twice:1}),.9)}],lily:[n=>[On(n),Bn(n),n.three("#ff9fc2","#ffe3ee","#ffffff")],(n,e)=>{e.blooms(n,[[.15,2.1,.04,1.1],[1.9,1.7,.24,1],[-1.8,1.75,.22,1]],t=>{e.open(t,{geo:e.leaf(.68,.28,.85,.16,.75),n:6,tilt:.45,z:-.05}),e.stamens(t,6,.34,"#b5471f")},1,e.leaf(.62,.13,.7,.12,.5))}],amar:[n=>[On(n),Bn(n),n.three("#8e0f1f","#e32636","#ff5a55")],(n,e)=>{e.blooms(n,[[0,2,.03,1],[2.4,1.6,.14,.85]],t=>{for(let i of[-.95,.15,1.25]){let s=new we;s.rotation.y=i,s.position.set(Yn(i)*.18,0,Dn(i)*.18),t.add(s),e.open(s,{geo:e.leaf(.56,.32,.7,.12,.75),n:6,tilt:.55}),e.stamens(s,5,.3,"#ffe27a")}}),e.rosette(n,e.leaf(1.6,.25,.85,.2,.45),[[4,.5,.14,1],[3,.25,.1,.9]])}],hya:[n=>[On(n),Bn(n),n.three("#4a3fc4","#7a78f0","#b9b8ff")],(n,e)=>{e.rosette(n,e.leaf(1.15,.24,.35,.4,.5),[[7,.42,.3,1],[4,.2,.2,.9]]),e.spikes(n,[[0,1.65,.02,1.15],[1.9,1.3,.2,.95],[-1.9,1.35,.2,.95]],{geo:e.leaf(.2,.1,1.2,.1,.7),h:.85,r:.1,n:60,s:1.25})}],narc:[n=>[On(n),Bn(n),n.three("#fff3b0","#ffffff","#ffffff")],(n,e)=>{e.rosette(n,e.leaf(1.5,.16,.35,.3,.4),[[7,.3,.22,1],[5,.1,.1,.95]]),e.blooms(n,[[.1,1.9,.03,1],[1.7,1.6,.2,.9],[-1.7,1.6,.22,.9],[2.9,1.75,.12,.85]],t=>{e.open(t,{geo:e.leaf(.42,.28,.12,.08,.75),n:6}),e.cup(t,"#ffa92e")})}],chrys:[n=>[On(n),Bn(n),n.three("#d07a08","#ffc02e","#ffe98a")],(n,e)=>{e.bush(n,{n:11,len:[1.15,.6],tilt:[.05,.8],r:.035,joints:5,per:3,geo:e.leaf(.4,.26,.4,.1,.7),lt:1.05,s:[1,.85]}),e.blooms(n,e.spread(10,1.5,.95,.75),t=>e.pom(t,e.leaf(.36,.11,-.5,.2,.75),1))}],gerb:[n=>[On(n),Bn(n),n.three("#e0531f","#ff7e3d","#ffb27a")],(n,e)=>{e.rosette(n,e.leaf(1.15,.42,.7,.15,.75),[[8,1,.12,.95],[5,.65,.08,.8]]),e.blooms(n,[[.05,1.95,.03,1.15],[1.7,1.6,.24,1],[-1.7,1.55,.25,1],[3,1.75,.14,.9]],t=>{e.open(t,{geo:e.leaf(.46,.13,.1,.1,.85),n:20,r:.1}),e.open(t,{geo:e.leaf(.3,.1,.1,.1,.85),n:16,r:.07,z:.05,tilt:.3}),e.disc(t,.13,"#5a2a1c")})}],lav:[n=>[n.leaf("#6d9c7c","#93bf9b","#b5d8b8"),n.leaf("#7fae8b","#a8cfab","#c8e5c8"),n.three("#6a49c8","#9474ee","#c3aeff")],(n,e)=>{e.bush(n,{n:12,len:[.75,.45],tilt:[.05,.85],r:.025,joints:4,per:5,geo:e.leaf(.46,.065,.3,.1,.5),lt:.75,s:[1,.9]}),e.spikes(n,e.spread(13,1.85,1.2,.5),{geo:e.leaf(.11,.08,.5,.1,.8),h:.52,r:.05,n:30,s:1.05})}],jas:[n=>[pr(n),Ws(n),n.three("#fff7dc","#ffffff","#ffffff")],(n,e)=>{e.bush(n,{n:12,len:[1.6,.7],tilt:[.03,.85],r:.025,joints:6,per:4,geo:e.leaf(.34,.17,.4,.1,.75),lt:1.1,s:[1,.85]}),e.blooms(n,e.spread(16,1.7,.8,.85),t=>e.open(t,{geo:e.leaf(.24,.13,.15,.08,.85),n:6,eye:"#ffe48a",er:.035}),.9)}],gard:[n=>[n.leaf("#0f4a2e","#1b6a42","#5aa677"),n.leaf("#175a39","#277e50","#74b98c"),n.three("#fbf3d8","#ffffff","#ffffff")],(n,e)=>{e.bush(n,{n:11,len:[1.35,.65],tilt:[.04,.8],r:.035,wood:1,joints:5,per:4,geo:e.leaf(.52,.28,.4,.1,.8),lt:1,s:[1,.85]}),e.blooms(n,e.spread(6,1.5,1,.65),t=>e.rosy(t,1),1)}],fuch:[n=>[On(n),Bn(n),n.three("#c2185b","#ef3f86","#ff86b4")],(n,e)=>{e.bush(n,{n:11,len:[1.5,.8],tilt:[.05,.9],r:.03,joints:6,per:3,geo:e.leaf(.38,.22,.4,.1,.7),lt:1.05,s:[1,.85]}),e.drops(n,12,t=>{e.up(t,e.leaf(.36,.11,.9,.1,.7),[[4,1,.02,1]]);let i=e.std("#6b3fd0",{roughness:.5});e.mesh(e.sph,i,t,0,.12,0).scale.set(.09,.13,.09),e.mesh(e.sph,e.std("#ef3f86"),t,0,-.06,0).scale.set(.05,.09,.05)})}],petu:[n=>[On(n),Bn(n),n.three("#ffffff","#8a3fd0","#a45bea")],(n,e)=>{e.bush(n,{n:10,len:[.9,.5],tilt:[.05,1],r:.03,joints:4,per:4,geo:e.leaf(.32,.2,.4,.1,.75),lt:1,s:[1,.9]}),e.vines(n,{n:6,len:[1.2,.8],geo:e.leaf(.28,.18,.3,.1,.75),per:2,s:[1,.8]}),e.blooms(n,e.spread(12,1.15,.6,1.05),t=>e.open(t,{geo:e.leaf(.33,.4,.5,.08,1.15),n:5,tilt:.3}))}],prim:[n=>[n.veined("#3f9a45","#78c65f","#c4eaa0",8),n.veined("#51aa52","#8fd672","#d6f2b6",8),n.three("#ffe23a","#f0508c","#ff8fb8")],(n,e)=>{e.rosette(n,e.leaf(.95,.42,.8,.14,.8),[[9,1.05,.14,1],[6,.7,.08,.85]]),e.blooms(n,e.spread(10,.85,.5,.55),t=>e.open(t,{geo:e.leaf(.27,.27,.1,.06,1),n:6,eye:"#ffd52e",er:.07}))}],carn:[n=>[n.leaf("#5f9c86","#8bc0a5","#a9d6bd"),n.leaf("#74ae97","#a0d0b7","#bfe3cd"),n.three("#d83a6a","#ff7f9f","#ffc9d5")],(n,e)=>{e.rosette(n,e.leaf(.9,.09,.7,.2,.4),[[10,.8,.15,1],[8,.4,.1,1]]),e.blooms(n,[[.1,1.95,.03,1],[1.5,1.6,.22,.95],[-1.5,1.65,.22,.95],[2.8,1.75,.14,.9],[.7,1.2,.36,.8]],t=>e.pom(t,e.leaf(.34,.24,.3,.2,1.1),.9))}],calla:[n=>[n.spot("#23804b","#49b069","#d5f0d0","#8fd49c",26),n.spot("#2f9257","#5dc07a","#e2f5dc","#a5dfae",22),n.three("#d9e8b0","#fffdf5","#ffffff")],(n,e)=>{e.stalks(n,{geo:e.leaf(1.15,.56,.5,.12,.55),n:8,len:[.95,.35],tilt:[.12,.7],size:[1,.8]}),e.blooms(n,[[.2,1.8,.03,1.1],[1.8,1.55,.2,1],[-1.7,1.5,.22,1],[3,1.65,.12,.9]],t=>e.funnel(t))}],kalan:[n=>[n.leaf("#2f8e54","#57b56e","#7fce8d"),n.leaf("#41a263","#74c985","#9add9f"),n.three("#e8481f","#ff7a35","#ffb35c")],(n,e)=>{e.stalks(n,{geo:e.leaf(.72,.52,.3,.2,.9),n:13,len:[.55,.2],tilt:[.25,.95],size:[1,.85],r:.05}),e.blooms(n,[[.1,1.35,.04,1],[1.4,1.15,.32,.9],[-1.4,1.15,.32,.9],[2.9,1.25,.22,.85],[.75,.95,.42,.75]],t=>e.ball(t,.3,26,.17,4))}],schl:[n=>[n.leaf("#2a8a50","#4fb36b","#8fd89a"),n.leaf("#3a9d60","#69c680","#a8e4ad"),n.three("#ffd0e2","#ff4f90","#e01f6c")],(n,e)=>{e.vines(n,{n:15,len:[1.45,.85],start:.25,bend:.3,geo:e.leaf(.3,.24,.1,.06,1),chainOnly:1,all:1}).forEach((i,s)=>{s%5!==4&&e.up(i,e.leaf(.34,.11,.8,.1,.7),[[8,.35,.02,1],[6,.9,.02,.9]])})}],poin:[n=>[pr(n),Ws(n),n.leaf("#c4162c","#ee3340","#ff8a86")],(n,e)=>{e.bush(n,{n:9,len:[1.35,.7],tilt:[.05,.7],r:.04,joints:5,per:3,geo:e.leaf(.6,.34,.4,.1,.7),lt:1.05,s:[1,.9]}),e.blooms(n,[[.1,1.75,.04,1.15],[1.6,1.4,.36,1],[-1.6,1.4,.36,1],[3.1,1.6,.25,.9]],t=>{e.open(t,{geo:e.leaf(.66,.32,.2,.1,.75),n:7,r:.03}),e.open(t,{geo:e.leaf(.42,.22,.2,.1,.75),n:6,z:.05,tilt:.3}),e.dots(t,7,.08,"#ffdc4a")})}],guzm:[n=>[n.leaf("#2a8a4e","#4db069","#6cc583"),n.leaf("#3b9d5d","#66c47d","#8bd798"),n.three("#ffb52e","#f2452f","#d6202f")],(n,e)=>{e.rosette(n,e.leaf(1.55,.27,1.35,.3,.45),[[9,.85,.15,1],[7,.5,.1,.9]]),e.blooms(n,[[0,1,.02,1.05]],t=>e.up(t,e.leaf(.85,.25,.8,.2,.6),[[8,.9,.05,1],[7,.55,.04,.95],[5,.2,.02,.85]]),0)}],begon:[n=>[n.spot("#1f5f45","#33805a","#f0f5ee","#8fbfa0",40),n.spot("#2a7253","#449a6d","#fff","#a5cfb2",34),n.three("#e84a6f","#ff8ba5","#ffd0da")],(n,e)=>{e.stalks(n,{geo:e.leaf(.86,.56,.5,.12,.55),n:13,len:[1.2,.35],tilt:[.05,.75],size:[1,.8]}),e.drops(n,8,t=>e.up(t,e.leaf(.24,.2,.3,.1,.9),[[4,.45,.02,1]]))}],clivia:[n=>[pr(n),Ws(n),n.three("#ffe27a","#ff8a2e","#ff5a1f")],(n,e)=>{e.fanFlat(n,e.leaf(1.65,.27,.95,.2,.5),7),e.blooms(n,[[.1,1.65,.03,1.1]],t=>{for(let i=0;i<9;i++){let s=new we,r=i*on,o=Math.sqrt(i/9)*.95;s.rotation.set(-Dn(r)*o,Yn(r)*o,0),s.position.set(Yn(r)*o*.3,.1+Dn(r)*o*.25,.12),t.add(s),e.open(s,{geo:e.leaf(.34,.16,.3,.1,.8),n:6,tilt:.75})}})}],strel:[n=>[n.leaf("#2b7a57","#4aa377","#a9dcc0"),n.leaf("#3a8f68","#62b98c","#c0e8d0"),n.three("#ff7a1f","#ffa02e","#ffc65a")],(n,e)=>{e.stalks(n,{geo:e.leaf(1.35,.56,.4,.16,.75),n:7,len:[1.4,.5],tilt:[.12,.55],size:[1,.8],r:.05}),e.blooms(n,[[.1,2.05,.04,1.1],[-1.7,1.75,.18,.95]],t=>e.crane(t),0)}],hoya:[n=>[n.leaf("#256e45","#439a62","#6fb985"),n.spot("#2f8052","#52ab70","#e6f2d2","#8fcb9d",20),n.three("#f7a8bf","#ffd7e1","#fff1f4")],(n,e)=>{e.bush(n,{n:7,len:[1,.5],tilt:[.08,.9],r:.03,joints:4,per:2,geo:e.leaf(.52,.26,.3,.12,.85),lt:1,s:[1,.9]}),e.vines(n,{n:6,len:[1.6,1],geo:e.leaf(.42,.22,.3,.1,.85),per:2,s:[1,.8]}),e.blooms(n,[[.35,1,.5,.75],[-1.2,1.15,.4,.75],[1.6,1,.6,.7]],t=>e.ball(t,.28,24,.15))}],jade:[n=>[n.leaf("#3a9a56","#74c877","#8fd88c"),n.leaf("#4fae66","#95d98b","#e58a6a"),n.flat("#fff")],(n,e)=>{e.trunk(n,0,0,.55,.14),e.bush(n,{y:.5,n:9,len:[1.05,.6],tilt:[.08,1],r:.06,wood:1,joints:5,per:3,geo:e.bean(.17,.23,.075),lt:.9,s:[1.15,.85],from:1,off:.12})}],eche:[n=>[n.leaf("#6fb0a0","#a5d8c8","#c0e6d8"),n.three("#7fbfae","#b3e0d0","#f29ab0"),n.three("#f0705a","#ff9a78","#ffc08a")],(n,e)=>{let t=e.bean(.21,.36,.075);e.rosette(n,t,[[10,1.25,.34,1.45,.2,.16],[9,.98,.26,1.3,.2,.22],[8,.7,.18,1.1,.2,.28],[6,.4,.1,.85,.2,.32],[3,.15,.04,.6,.2,.36]]),e.blooms(n,[[2.6,1.2,.3,.7],[-2.4,1.05,.34,.65]],i=>e.dots(i,6,.12,null,.075))}],hawo:[n=>[n.rungs("#236b45","#f4f8ee",13,.3),n.rungs("#2f7f54","#ffffff",13,.3),n.flat("#fff")],(n,e)=>e.rosette(n,e.leaf(1.05,.25,-.45,.7,.3),[[10,.98,.2,1],[9,.62,.14,1],[6,.28,.08,.95],[3,.08,.02,.8]])],opun:[n=>[On(n),Bn(n),n.three("#ff8a2e","#ffd23f","#fff0a0")],(n,e)=>e.opuntia(n)],agave:[n=>[n.bands([["#f2edb8",1],["#5fa79a",5],["#f2edb8",1]]),n.bands([["#f7f3c8",1],["#7cbfb0",5],["#f7f3c8",1]]),n.flat("#fff")],(n,e)=>e.rosette(n,e.leaf(1.4,.42,.25,.5,.42),[[8,1.1,.16,1,.25],[8,.75,.14,1,.25],[5,.4,.08,.95,.25],[3,.1,.02,.85,.25]])],sene:[Fr,(n,e)=>e.pearls(n)],litho:[n=>[On(n),Bn(n),n.three("#ffd84a","#ffffff","#ffffff")],(n,e)=>e.stones(n)],sedum:[n=>[n.three("#4fa56a","#8fd07a","#f0876a"),n.three("#62b67a","#a8dd8a","#ff9f7f"),n.flat("#fff")],(n,e)=>{let t=e.bean(.095,.15,.07);e.bush(n,{n:15,len:[.95,.5],tilt:[.03,1],r:.045,joints:6,per:5,geo:t,lt:.8,s:[1.15,.85],off:.04}),e.vines(n,{n:5,len:[1.1,.8],geo:t,per:5,s:[1,.8]})}],euph:[n=>[On(n),Bn(n),n.flat("#ff5a6a")],(n,e)=>e.candle(n)],basil:[Ph,(n,e)=>e.bush(n,{n:11,len:[1.35,.7],tilt:[.03,.65],r:.035,joints:5,per:4,geo:e.leaf(.52,.38,.8,.3,.75),lt:1,s:[1,.85],from:1})],mint:[n=>[n.veined("#2f9a5a","#57c07a","#b9ecc4",8),n.veined("#42ad6c","#76d392","#d0f4d6",8),n.flat("#b9a5f0")],(n,e)=>e.bush(n,{n:13,len:[1.6,.7],tilt:[.03,.75],r:.03,joints:7,per:4,geo:e.leaf(.36,.24,.4,.1,.7),lt:1.05,s:[1.1,.8]})],rosem:[n=>[n.leaf("#3f7a5c","#6aa684","#8fc2a2"),n.leaf("#528d6e","#80b897","#a5d0b4"),n.three("#6f8ce8","#9db2ff","#d0dbff")],(n,e)=>{e.bush(n,{n:13,len:[1.8,.8],tilt:[.03,.7],r:.03,wood:1,joints:9,per:9,geo:e.leaf(.27,.05,.2,.1,.7),lt:.8,s:[1,.8]}),e.blooms(n,e.spread(10,1.45,.8,.6),t=>e.open(t,{geo:e.leaf(.12,.09,.2,.1,.9),n:5}),.9)}],pars:[Ph,(n,e)=>e.stalks(n,{n:17,len:[1.35,.45],tilt:[.03,.8],size:[1,.8],r:.022,head:t=>e.fan(t,e.ivy(.4),5,1)})],lemon:[No,(n,e)=>e.tree(n,{h:.75,r:.08,crown:t=>{e.bush(t,{n:11,len:[1.15,.75],tilt:[.05,1.2],r:.03,wood:1,joints:5,per:4,geo:e.leaf(.46,.24,.4,.1,.75),lt:1,s:[1,.9]}),e.fruits(t,7,.16,"#ffd62e",[1,1.25,1],.8)}})],mandar:[No,(n,e)=>e.tree(n,{h:.75,r:.08,crown:t=>{e.bush(t,{n:11,len:[1.15,.75],tilt:[.05,1.2],r:.03,wood:1,joints:5,per:4,geo:e.leaf(.44,.22,.4,.1,.75),lt:1,s:[1,.9]}),e.fruits(t,9,.16,"#ff8a1f",[1,.88,1],.8)}})],pomeg:[n=>[On(n),Bn(n),n.three("#e8371f","#ff5a35","#ff8a5a")],(n,e)=>e.tree(n,{h:.7,r:.08,crown:t=>{e.bush(t,{n:12,len:[1.2,.75],tilt:[.05,1.15],r:.03,wood:1,joints:6,per:4,geo:e.leaf(.38,.15,.3,.1,.75),lt:.95,s:[1,.9]}),e.fruits(t,5,.2,"#d92b3a",[1,1,1],.78,1)}})],olive:[n=>[n.leaf("#6b8f6a","#9dba8f","#c3d6b0"),n.leaf("#86a681","#b7cfa8","#d8e6c8"),n.flat("#fff")],(n,e)=>e.tree(n,{h:.9,r:.1,crown:t=>{e.bush(t,{n:13,len:[1.15,.8],tilt:[.05,1.2],r:.025,wood:1,joints:6,per:5,geo:e.leaf(.36,.1,.15,.1,.8),lt:.85,s:[1,.9]}),e.fruits(t,10,.075,"#4a3a5e",[1,1.3,1],.8)}})],laurel:[No,(n,e)=>e.tree(n,{h:.85,r:.07,crown:t=>e.bush(t,{n:14,len:[1.05,.75],tilt:[.03,1.35],r:.025,wood:1,joints:5,per:5,geo:e.leaf(.42,.18,.2,.1,.8),lt:.9,s:[1,.9]})})],coffee:[n=>[n.leaf("#0f4d2f","#1f7446","#66ad7c"),n.leaf("#195f3c","#2d8c56","#83c596"),n.flat("#fff")],(n,e)=>{e.bush(n,{n:7,len:[1.75,.9],tilt:[.03,.55],r:.04,wood:1,joints:7,per:2,geo:e.leaf(.72,.32,.55,.14,.75),lt:1.1,s:[1,.8],from:1}),e.fruits(n,14,.075,"#d4232f",[1,1.15,1],.55,0,.85)}],avoc:[n=>[On(n),n.leaf("#3a9d5a","#7acb7f","#d0efb8"),n.flat("#fff")],(n,e)=>{e.mesh(e.sph,e.std("#a8713f",{roughness:.7}),n,0,.08,0).scale.set(.24,.28,.24),e.bush(n,{n:2,len:[1.9,1.3],tilt:[.02,.14],r:.045,joints:7,per:2,geo:e.leaf(.88,.38,.6,.12,.75),lt:1.15,s:[1,.75],from:3})}],chili:[n=>[On(n),Bn(n),n.flat("#fff")],(n,e)=>{e.bush(n,{n:10,len:[1.45,.75],tilt:[.04,.75],r:.035,joints:6,per:3,geo:e.leaf(.42,.22,.4,.1,.7),lt:1.05,s:[1,.85],from:1}),e.peppers(n,13)}],tomato:[n=>[On(n),Bn(n),n.flat("#fff")],(n,e)=>{e.fronds(n,{n:11,len:[1.75,.8],tilt:[.04,.75],bend:.06,r:.035,geo:e.leaf(.36,.22,.4,.1,.7),per:3,open:1.1,s:[1.1,.8],from:1,joints:6}),e.fruits(n,9,.15,"#ee3a2c",[1,.92,1],.62,0,.9)}],straw:[n=>[On(n),Bn(n),n.three("#fff","#fff","#fff")],(n,e)=>{e.stalks(n,{n:13,len:[.9,.35],tilt:[.08,.85],size:[1,.85],r:.025,head:t=>e.fan(t,e.leaf(.46,.38,.3,.1,.95),3,.95)}),e.berries(n,6),e.blooms(n,e.spread(4,.95,.7,.45),t=>e.open(t,{geo:e.leaf(.18,.19,.1,.06,1.1),n:5,eye:"#ffd23f",er:.06}))}]};function cm({mesh:n,std:e,leafGeo:t,chain:i,blades:s,solids:r,A:o,B:a,P:l,stemM:c,cactM:h,sph:f,smallSph:u,geos:d,push:m}){let x=new we,p=new en;x.add(p);let g=([T,w,N,A,I,L,U=0])=>(x.rotation.set(0,0,0),T==="z"?(x.rotation.z=w,p.position.set(0,N,A)):(x.rotation.y=w,p.position.set(0,A,N)),p.rotation.set(I,0,U),p.scale.setScalar(L),x.updateMatrixWorld(!0),p.matrixWorld.clone()),y=(T,w,N,A)=>{A.length&&m(T,w,N,A.map(g))},D=(T,w,N,A)=>{let I=new ai(w,N,A.length);return I.castShadow=I.receiveShadow=!0,A.forEach((L,U)=>I.setMatrixAt(U,g(L))),I.frustumCulled=!1,T.add(I),I},E=(T,w)=>d[T]||=w(),R=(T,w,N,A,I=.8)=>E("l"+[T,w,N,A,I],()=>t(T,w,N,A,I,...T>.75?[6,12]:T>.3?[4,7]:[2,5])),v=e("#8c6242",{roughness:.9}),_=e("#6f8a4a",{roughness:.8}),S=(T,w,N)=>{let A=new jn(T.map(se=>new ge(...se))),I=new _s(A),L=I.attributes.position,U=I.attributes.uv;I.computeBoundingBox();let{min:H,max:$}=I.boundingBox;for(let se=0;se<L.count;se++){let O=L.getX(se),K=L.getY(se);U.setXY(se,(O-H.x)/($.x-H.x),(K-H.y)/($.y-H.y)),L.setXYZ(se,O*w,K*w,(N*Math.abs(O)+.16*K*K)*w)}return I.computeVertexNormals(),I},B=(T,w,N,A,I,L=v)=>n(new Wn(I*.8,I,A,12),L,T,w,A/2,N),P={mesh:n,std:e,sph:f,leaf:R,monstera:T=>E("mon"+T,()=>{let w=[];for(let A=0;A<=42;A++){let I=A/42,L=.52*Math.pow(Yn(rn*Math.pow(I*.97+.02,.62)),.75),U=I*7%1,H=I>.16&&I<.9&&U>.62&&U<.92;w.push([H?L*.42:L,I-(H?.03:0)])}return S([[0,.06],...w,...w.slice().reverse().map(([A,I])=>[-A,I])],T,.16)}),ivy:T=>E("ivy"+T,()=>S([[0,0],[.12,-.1],[.46,-.02],[.3,.2],[.52,.52],[.2,.5],[0,1],[-.2,.5],[-.52,.52],[-.3,.2],[-.46,-.02],[-.12,-.1]],T,.14)),round:T=>E("rnd"+T,()=>S(Array.from({length:48},(w,N)=>{let A=-rn/2+(N+.5)/48*Ln,I=.5+.035*Dn(N*rn/2.4),L=Math.abs(A+rn/2)<.25||Math.abs(A-rn*1.5)<.25?.35:1;return[Dn(A)*I*L,.5+Yn(A)*I*L]}),T*1.35,.3)),bean:(T,w,N)=>E("bean"+T+w,()=>{let A=new Xn(1,10,8),I=A.attributes.position;for(let U=0;U<I.count;U++){let H=I.getY(U),$=.72+.28*H;I.setXYZ(U,I.getX(U)*T*$,(H+1)*w,I.getZ(U)*N+.05*(H+1)*(H+1)*w)}let L=A.attributes.uv;for(let U=0;U<I.count;U++)L.setXY(U,.5+I.getX(U)/T*.5,I.getY(U)/w/2);return A.computeVertexNormals(),A}),rosette(T,w,N){N.forEach(([A,I,L,U,H=.4,$=0],se)=>{for(let O of[0,1]){let K=[];for(let fe=O;fe<A;fe+=2)K.push(["y",fe/A*Ln+se*.7+.35+fe%3*.06,L,0,0,U*(1-fe%3*.05)]);if(!K.length)continue;let oe=D(T,w,O?o:a,K);oe.position.y=$,s.push({I:oe,list:K,tilt:I,dr:H,ph:se*2+O})}})},fan(T,w,N,A,I=o){y(T,w,I,Array.from({length:N},(L,U)=>["y",U/N*Ln+.3,.02,0,A+U%2*.12,1-U%3*.06]))},fanFlat(T,w,N){for(let A=0;A<N;A++)for(let I of[-1,1]){let L=[["y",I*rn/2+(A%2-.5)*.35,.04+A*.035,0,0,1-A*.035]];s.push({I:D(T,w,A%2?o:a,L),list:L,tilt:.1+A*.13,dr:.4,ph:A+I})}},stalks(T,{geo:w,n:N,len:A,tilt:I,size:L,r:U=.04,y:H=0,head:$}){for(let se=0;se<N;se++){let O=N>1?se/(N-1):0,K=se*on+.4,oe=ei(...A,O)*(1+(se%3-1)*.05),fe=i(T,{n:5,len:oe,r:U,yaw:K,tilt:ei(...I,Math.sqrt(O)),bend:.035,droop:Dn(K)>.8?.07:.2,phase:se*1.7});fe.J[0].position.set(0,H,H?0:.06+O*.12);let ae=ei(...L,O);if($){let ye=new we;ye.scale.setScalar(ae),fe.tip.add(ye),$(ye);continue}let Ie=n(w,se%3===1?a:o,fe.tip);Ie.scale.setScalar(ae),fe.leaf=Ie,fe.leafDroop=.75,fe.lt=.25+O*.35;let Ne=Math.atan2(Yn(K),Dn(K));Ie.rotation.y=-(Ne>rn/2?Ne-rn:Ne<-rn/2?Ne+rn:Ne)*.75}},bush(T,{n:w,len:N,tilt:A,r:I,joints:L,per:U,geo:H,lt:$,s:se,from:O=0,wood:K,y:oe=0,off:fe=0}){for(let ae=0;ae<w;ae++){let Ie=w>1?ae/(w-1):0,Ne=i(T,{n:L,len:ei(...N,Ie)*(1+(ae%3-1)*.06),r:I,yaw:ae*on+.3,tilt:ei(...A,Math.sqrt(Ie)),bend:.03,droop:Dn(ae*on+.3)>.8?.05:.13,phase:ae*1.3,mat:K?v:null});oe&&(Ne.J[0].position.y=oe);for(let ye=O;ye<L;ye++){let qe=ei(...se,ye/L),Te=[],te=[];for(let me=0;me<U;me++)(me%2?te:Te).push(["y",me/U*Ln+ye*(U===2?rn/2:on),fe,N[0]/L*(me/U),$+me%3*.1-ye/L*.3,qe]);let pe=ye%2?[o,a]:[a,o];y(Ne.J[ye],H,pe[0],Te),y(Ne.J[ye],H,pe[1],te)}y(Ne.tip,H,a,[0,1,2].map(ye=>["y",ye*2.1+ae,fe*.5,0,.35+ye*.12,se[1]*.85]))}},fronds(T,{n:w,len:N,tilt:A,bend:I,r:L=.03,geo:U,per:H,open:$,s:se,from:O,joints:K}){for(let oe=0;oe<w;oe++){let fe=oe/(w-1),ae=i(T,{n:K,len:ei(...N,fe),r:L,yaw:oe*on+.5,tilt:ei(...A,Math.sqrt(fe)),bend:I*(1+fe*.3),droop:.09,phase:oe*1.6}),Ie=ei(...N,fe)/K;ae.J[0].position.z=.05;for(let Ne=O;Ne<K;Ne++){let ye=[],qe=ei(...se,(Ne-O)/(K-O));for(let Te=0;Te<H/2;Te++)for(let te of[-1,1])ye.push(["y",0,0,Ie*Te/(H/2),0,qe*(Ne===O?.8:1),-te*($-Ne/K*.3)]);H%2&&ye.push(["y",0,0,0,.8,qe]),y(ae.J[Ne],U,(oe+Ne)%2?o:a,ye)}y(ae.tip,U,a,[["y",0,0,0,.1,se[1]]])}},vines(T,{n:w,len:N,geo:A,per:I,s:L,yaws:U,end:H,start:$=.35,bend:se=.34,chainOnly:O,all:K}){let oe=[];for(let fe=0;fe<w;fe++){let ae=w>1?fe/(w-1):0,Ie=U?U[fe]:K?fe*on:.95+(Ln-1.9)*ae,Ne=ei(...N,fe*.618%1),ye=8,qe=i(T,{n:ye,len:Ne,r:.022,yaw:Ie,tilt:K?$+fe%5*.13:1.15,bend:K?se*(.5+fe%3*.22):.42,droop:.02,phase:fe*1.4});K||(qe.stop=4,qe.J[0].position.set(0,.06,.74));for(let Te=0;Te<ye;Te++){let te=ei(...L||[1,1],Te/ye);O?y(qe.J[Te],A,Te%2?o:a,[["y",0,0,0,0,.8]]):y(qe.J[Te],A,(fe+Te)%2?o:a,Array.from({length:I},(pe,me)=>["y",me*rn+Te*1.9,.01,Ne/ye*me/qa(1,I),I>3?.9:1.1,te]))}H?.(qe.tip),oe.push(qe.tip)}return oe},trunk:(T,w,N,A,I)=>B(T,w,N,A,I),tree(T,{x:w=0,z:N=0,h:A,r:I,crown:L}){let U=i(T,{n:3,len:A,r:I*1.15,yaw:0,tilt:0,bend:.01,droop:.02,phase:w*5,mat:v});U.J[0].position.set(w,0,N),L(U.tip)},braid(T,w){for(let N=0;N<3;N++){let A=Array.from({length:16},(I,L)=>{let U=L/15,H=U*Ln*1.6+N*Ln/3,$=.13-U*.03;return new W(Dn(H)*$,U*w,Yn(H)*$)});n(new mi(new li(A),40,.085,10),v,T)}},cane(T,w,N,A){let I=i(T,{n:6,len:A,r:.085,yaw:0,tilt:0,bend:.004,droop:.02,phase:w*9}),L=R(.75,.13,.7,.15,.5);I.J[0].position.set(w,0,N);let U=e("#d8c98a",{roughness:.7});I.J.forEach((H,$)=>{$&&(n(new pi(.08,.016,8,20),U,H,0,0,0).rotation.x=rn/2),$>2&&y(H,L,$%2?o:a,[0,1].map(se=>["y",se*rn+$*1.4,.05,.1,.75,.8]))}),y(I.tip,L,o,[0,1,2,3,4].map(H=>["y",H*Ln/5,.02,0,.5+H%2*.3,1]))},bonsai(T){let w=new li([[0,0,0],[.22,.35,.05],[-.1,.75,0],[.18,1.15,.02],[.05,1.5,0]].map(N=>new W(...N)));n(new mi(w,40,.12,12),v,T),n(f,v,T,0,.04,0).scale.set(.26,.12,.24);for(let[N,A,I,L]of[[.05,1.68,0,.52],[-.62,1,.1,.46],[.7,1.12,.05,.46],[-.3,1.4,-.25,.36]]){let U=w.getPoint(om(1,A/1.7));n(new mi(new vo(U,new W(N,A-.05,I)),6,.05,8),v,T);let H=new we;H.position.set(N,A,I),T.add(H);let $=R(.2,.13,.3,.08,.8);for(let O of[o,a]){let K=[];for(let oe=O===o?0:1;oe<90;oe+=2){let fe=1-oe/90*1.15,ae=oe*on,Ie=Math.sqrt(qa(0,1-fe*fe));K.push(["y",ae,Ie*L,fe*L*.42,qa(.15,1.45-fe*1.2),1])}y(H,$,O,K)}n(f,c,H).scale.set(L*.92,L*.36,L*.92),s.push({sway:H,ph:N*4,tilt:0,dr:.2})}},conifer(T){B(T,0,0,2.2,.06);let w=R(.17,.04,.1,.1,.7);for(let N=0;N<6;N++){let A=.35+N*.34,I=1.05-N*.16;for(let L=0;L<6;L++){let U=i(T,{n:4,len:I,r:.028,yaw:L/6*Ln+N*.5,tilt:1.25,bend:.03,droop:.07,phase:L+N});U.J[0].position.y=A,U.J.forEach((H,$)=>y(H,w,(L+$)%2?o:a,Array.from({length:12},(se,O)=>["y",O*on,.01,I/4*O/12,.85,1.15-$*.1]))),y(U.tip,w,a,[0,1,2,3].map(H=>["y",H*1.6,0,0,.4,1]))}}y(T,w,a,Array.from({length:14},(N,A)=>["y",A*on,.01,1.95+A*.025,.7,1.2]))},spread:(T,w,N,A)=>Array.from({length:T},(I,L)=>{let U=T>1?L/(T-1):0;return[L*on,ei(w,N,U),A*Math.sqrt(U),1-L%3*.07]}),blooms(T,w,N,A=1,I){w.forEach(([L,U,H,$],se)=>{let O=i(T,{n:6,len:U,r:.032,yaw:L,tilt:H,bend:.015,droop:.12,phase:se*1.9+1}),K=new we;if(K.scale.setScalar($),O.tip.add(K),A&&(O.head=K,O.headYaw=-L*1+G(L)*.55,O.hx=-.12),N(K),I)for(let oe=0;oe<5;oe++)y(O.J[oe],I,oe%2?o:a,[0,1,2].map(fe=>["y",fe*2.1+oe*.8,.02,fe*.08,.95,1]))})},open(T,{geo:w,n:N,r:A=.02,tilt:I=.12,z:L=0,eye:U,er:H,twice:$}){y(T,w,l,Array.from({length:N},(se,O)=>["z",O/N*Ln+(L?rn/N:0),A,L+O%2*.012,I,1])),$&&y(T,w,l,Array.from({length:5},(se,O)=>["z",O/5*Ln+.4,.01,.05,I+.45,.72])),U&&n(f,q(U),T,0,0,L+.03).scale.set(H,H,H*.8)},up(T,w,N,A){for(let[I,L,U,H]of N)y(T,w,l,Array.from({length:I},($,se)=>["y",se/I*Ln+L*3,U,0,L,H]));A&&n(f,q(A),T,0,.03,0).scale.set(.09,.06,.09)},rosy(T,w){let N=new we;N.rotation.x=rn/2-.25,N.scale.setScalar(w),T.add(N),P.up(N,R(.36,.36,-.7,.25,.95),[[6,1.25,.05,1],[5,.85,.05,.9],[4,.45,.03,.75],[3,.15,.02,.6]])},pom(T,w,N){let A=[];for(let I=0;I<46;I++){let L=I/46;A.push(["z",I*on,.02+.05*L,.12*(1-L),ei(1.45,.05,L),N*ei(.55,1,L)])}y(T,w,l,A)},ball(T,w,N,A,I=5){let L=E("floret"+I,()=>{let se=[],O=[],K=[],oe=t(1,.85,.25,.05,1.05,2,4),fe=oe.attributes.position,ae=oe.attributes.uv;for(let Ne=0;Ne<I;Ne++){let ye=Dn(Ne/I*Ln),qe=Yn(Ne/I*Ln),Te=se.length/3;for(let te=0;te<fe.count;te++){let pe=fe.getX(te)*.5,me=fe.getY(te)*.5;se.push(pe*ye-me*qe,pe*qe+me*ye,fe.getZ(te)*.5),O.push(ae.getX(te),ae.getY(te))}for(let te of oe.index.array)K.push(te+Te)}let Ie=new sn;return Ie.setAttribute("position",new bt(se,3)),Ie.setAttribute("uv",new bt(O,2)),Ie.setIndex(K),Ie.computeVertexNormals(),Ie}),U=[],H=new en,$=new W;for(let se=0;se<N;se++){let O=1-(se+.5)/N*1.65,K=se*on,oe=Math.sqrt(1-O*O);$.set(Dn(K)*oe,O,Yn(K)*oe),H.position.copy($).multiplyScalar(w),H.position.y+=w*.5,H.lookAt(H.position.x+$.x,H.position.y+$.y,H.position.z+$.z),H.rotateZ(se),H.scale.setScalar(A*1.5),H.updateMatrix(),U.push(H.matrix.clone())}m(T,L,l,U),n(f,c,T,0,w*.4,0).scale.setScalar(w*.8)},spathe(T,w,N,A,I){let L=R(w,N,.25,.22,.5),U=n(L,l,T,0,-.12,-.03);U.rotation.x=-.05;let H=n(f,q(A),T,0,.13,.09);H.scale.set(.05,.2,.05),H.rotation.x=I*.3},funnel(T){let w=E("funnel",()=>{let N=new Cn(1,1,28,10),A=N.attributes.position;for(let I=0;I<A.count;I++){let L=A.getX(I)+.5,U=A.getY(I)+.5,H=L*Ln*1.05,$=(1+Dn(H))/2,se=.06+.32*Math.pow(U,1.7),O=.62*U-$*.28*U*U+(1-$)*.24*U*U;A.setXYZ(I,Yn(H)*se,O,Dn(H)*se-(1-$)*.12*U*U)}return N.computeVertexNormals(),N});n(w,l,T,0,-.1,0),n(f,q("#ffce3a"),T,0,.24,.02).scale.set(.045,.22,.045)},crane(T){let w=n(f,e("#4c8f6a",{roughness:.5}),T,.28,.02,.05);w.scale.set(.5,.075,.075),w.rotation.z=.12;let N=R(.68,.2,.1,.3,.7);y(T,N,l,[-1.05,-.55,-.1,.3].map((I,L)=>["z",I,.02,.03*L,.1,1-L%2*.1]));let A=e("#3456d8",{roughness:.4,side:un});y(T,R(.52,.1,.1,.3,.7),A,[-.85,-.3].map(I=>["z",I,.02,.12,.1,1]))},pistil(T,w,N){n(f,q("#ffe9b0"),T,0,.02,w*.5).scale.set(.025,.025,w*.5),y(T,u,q(N),Array.from({length:12},(I,L)=>["z",L*on,.045,w*.55+L*w*.035,0,.024]))},stamens(T,w,N,A){y(T,u,q(A),Array.from({length:w},(L,U)=>["z",U/w*Ln,.1,N,0,.035]));let I=E("stam"+N,()=>{let L=new Wn(.008,.008,N,5);return L.rotateX(rn/2),L.translate(0,0,N/2),L});y(T,I,q("#e9f2c0"),Array.from({length:w},(L,U)=>["z",U/w*Ln,.07,0,0,1]))},cup(T,w){let N=E("cup",()=>{let A=new $i([[.05,0],[.09,.08],[.12,.17],[.17,.23]].map(I=>new ge(...I)),24);return A.rotateX(rn/2),A});n(N,e(w,{side:un,roughness:.55}),T,0,0,.02)},disc:(T,w,N)=>{n(f,q(N),T,0,0,.07).scale.set(w,w,w*.5)},dots(T,w,N,A,I=.045){y(T,u,A?q(A):l,Array.from({length:w},(L,U)=>["z",U*on,N*Math.sqrt(U/w),.08,0,I]))},spikes(T,w,{geo:N,h:A,r:I,n:L,s:U}){P.blooms(T,w,H=>{y(H,N,l,Array.from({length:L},(se,O)=>{let K=O/L;return["y",O*on,I*(1-K*.5),-A*.55+K*A,ei(1.25,.35,K),U*(1-K*.35)]})),n(f,c,H,0,-A*.08,0,!1).scale.set(I*.9,A*.5,I*.9)},0)},drops(T,w,N){for(let A=0;A<w;A++){let I=A/(w-1),L=i(T,{n:6,len:1.55-I*.5,r:.02,yaw:A*on+.2,tilt:.2+I*.45,bend:.32,droop:.03,phase:A}),U=new we;U.scale.setScalar(1.05),L.tip.add(U),N(U)}},fruits(T,w,N,A,I,L,U,H=0){let $=e(A,{roughness:.42}),se=e("#4d7a35");for(let O=0;O<w;O++){let K=O*on+.3,oe=(O+.5)/w,fe=H?.35+oe*1:.15+oe*.75,ae=Yn(K)*L,Ie=Dn(K)*L*(H?.95:1),Ne=n(f,$,T,ae*(1-oe*.25),fe,Ie*(1-oe*.25));Ne.scale.set(N*I[0],N*I[1],N*I[2]),N>.1&&n(U?new Rn(.07,.1,6,1,!0):u,U?$:se,T,Ne.position.x,fe+(U?-N*1.15:N*I[1]*.97),Ne.position.z).scale.setScalar(U?1:.035)}},peppers(T,w){let N=new tr(.055,.24,6,10),A=N.attributes.position;for(let U=0;U<A.count;U++){let H=(A.getY(U)+.175)/.35;A.setX(U,A.getX(U)*(.35+H*.75)+.05*(1-H)*(1-H)),A.setZ(U,A.getZ(U)*(.35+H*.75))}N.computeVertexNormals();let I=[e("#e8291f",{roughness:.3}),e("#ff9a1f",{roughness:.3})],L=e("#3f8a3c");for(let U=0;U<w;U++){let H=U*on+.2,$=(U+.5)/w,se=.78-$*.3,O=.4+$*.95;n(N,I[U%4===3?1:0],T,Yn(H)*se,O,Dn(H)*se),n(u,L,T,Yn(H)*se,O+.18,Dn(H)*se).scale.set(.05,.035,.05)}},berries(T,w){let N=new Xn(1,18,14),A=N.attributes.position;for(let H=0;H<A.count;H++){let $=A.getY(H),se=.75+.35*$-.1*$*$;A.setX(H,A.getX(H)*se),A.setZ(H,A.getZ(H)*se)}N.computeVertexNormals();let I=e("#ee2c3c",{roughness:.4}),L=e("#ffe08a"),U=R(.12,.07,.8,.1,.7);for(let H=0;H<w;H++){let $=[.95,1.5,2.6,-.95,-1.6,3.6][H],se=i(T,{n:6,len:1.25,r:.018,yaw:$,tilt:.55,bend:.34,droop:.01,phase:H}),O=new we;O.rotation.x=rn-.55-.34*5,se.tip.add(O),n(N,I,O,0,-.16,0).scale.set(.15,.19,.15),y(O,u,L,Array.from({length:22},(oe,fe)=>{let ae=fe/22;return["y",fe*on,.15*Math.sqrt(1-(ae*1.7-.85)**2)*(1.02-ae*.55),-.02-ae*.27,0,.011]})),y(O,U,o,Array.from({length:6},(oe,fe)=>["y",fe/6*Ln,.01,.02,1.35,1]))}},opuntia(T){let w=E("pad",()=>{let $=new Xn(1,26,20),se=$.attributes.position;for(let O=0;O<se.count;O++){let K=se.getY(O);se.setXYZ(O,se.getX(O)*.38*(1+K*.16),(K+1)*.5,se.getZ(O)*.13)}return $.computeVertexNormals(),$}),N=e("#fff3cf"),A=E("thorn",()=>new Rn(.01,.1,4));r.push(T);let I=($,se,O,K,oe,fe,ae,Ie)=>{let Ne=new we;Ne.position.set(se,O,K),Ne.rotation.set(0,fe,oe),Ne.scale.setScalar(ae),$.add(Ne),n(w,h,Ne);let ye=[],qe=new en;for(let Te=0;Te<44;Te++){let te=Te%2?1:-1,pe=Te*.618%1*1.5-.75,me=Te*.382%1*1.6-.8,Xe=qa(0,1-pe*pe-me*me);qe.position.set(pe*.38*(1+me*.16),(me+1)*.5,te*.13*Math.sqrt(Xe)),qe.rotation.set(te*rn/2+Or(-.4,.4),0,Or(-.4,.4)),qe.updateMatrix(),ye.push(qe.matrix.clone())}if(m(Ne,A,N,ye),Ie){let Te=new we;Te.position.y=.98,Ne.add(Te),P.up(Te,R(.24,.17,.4,.1,.9),[[7,.55,.02,1],[5,.2,.02,.8]],"#f0702e")}return Ne},L=I(T,0,-.02,0,0,.1,1.15),U=I(L,-.27,.72,0,.62,.3,.82),H=I(L,.25,.8,0,-.5,-.3,.8,1);I(L,0,.96,.02,.05,.5,.74,1),I(U,-.12,.9,0,.35,0,.72,1),I(H,.22,.7,0,-.75,.4,.62),I(T,.42,-.03,.15,-.35,-.4,.62)},pearls(T){let w=h;for(let N=0;N<17;N++){let A=1+(Ln-2)*N/16,I=1+N*.618%1*.65,L=i(T,{n:7,len:I,r:.012,yaw:A,tilt:1.25,bend:.5,droop:.02,phase:N});L.stop=3,L.J[0].position.set(0,.07,.76),L.J.forEach((U,H)=>y(U,u,w,[0,1,2].map($=>["y",(H*3+$)*on,.055,I/7*$/3,0,.062])))}y(T,u,w,Array.from({length:170},(N,A)=>{let I=Math.sqrt(A/170)*.88;return["y",A*on,I,.1+(1-I*I)*.12+A%3*.035,0,.075]})),r.push(null)},stones(T){let w=E("stone",()=>{let I=new Xn(1,26,18,0,rn),L=I.attributes.position;for(let U=0;U<L.count;U++){let H=L.getY(U);L.setY(U,H>.35?.35+(H-.35)*.35:H)}return I.computeVertexNormals(),I}),N=[["#b9a07c","#7d5f48"],["#a7b08a","#66704f"],["#c79a86","#8a5648"],["#9fb0a0","#5c7466"]];[[0,.05,.42,0],[-.52,.22,.31,1],[.5,.28,.33,2],[-.3,-.45,.3,3],[.36,-.42,.32,1],[.03,.62,.25,3],[-.7,-.18,.2,2],[.76,-.08,.2,0]].forEach(([I,L,U,H],$)=>{let se=new we;se.position.set(I,.1+U*.25,L),se.rotation.y=$*1.1,T.add(se);let O=e(N[H][0],{roughness:.75}),K=e(N[H][1],{roughness:.8});for(let oe of[0,1]){let fe=new we;fe.rotation.y=oe*rn,se.add(fe),n(w,O,fe,0,0,U*.05).scale.set(U,U*1.1,U*.85),y(fe,u,K,Array.from({length:12},(ae,Ie)=>{let Ne=Ie*on,ye=Math.sqrt(Ie/12);return["y",0,U*(.42+Dn(Ne)*ye*.28),U*.575,0,U*.055,0].map((qe,Te)=>Te===1?Yn(Ne)*ye*.9:qe)}))}if($===0||$===2){let oe=new we;oe.position.y=U*.6,oe.rotation.x=-rn/2+.75,se.rotation.y=0,se.add(oe),P.open(oe,{geo:R(.36,.075,.2,.1,.8),n:22,eye:"#ffd23f",er:.08})}});let A=[e("#d8cbb5"),e("#a89c8c"),e("#efe6d6")];for(let I=0;I<40;I++){let L=.35+Math.sqrt(I/40)*.5;n(u,A[I%3],T,Yn(I*on)*L,.07,Dn(I*on)*L,!1).scale.set(.06,.04,.055)}},candle(T){r.push(T);let w=(I,L)=>{let U=new tr(I,L,10,48,1),H=U.attributes.position;for(let $=0;$<H.count;$++){let se=Math.atan2(H.getZ($),H.getX($)),O=1-.34*Math.abs(Yn(se*2));H.setX($,H.getX($)*O),H.setZ($,H.getZ($)*O)}return U.computeVertexNormals(),U},N=e("#6d4630"),A=R(.24,.13,.4,.1,.85);for(let[I,L,U,H]of[[0,0,2.1,.23],[-.4,.1,1.5,.18],[.4,.05,1.25,.18],[.12,.42,.75,.15],[-.2,-.35,1.75,.17]]){n(w(H,U-H*2),h,T,I,U/2,L);let $=[];for(let K=0;K<4;K++)for(let oe=.2;oe<U-.1;oe+=.17)$.push(["y",K*rn/2,H*.98,oe,rn/2,.9]);D(T,E("thorn2",()=>new Rn(.014,.1,5)),N,$).position.set(I,0,L),D(T,A,a,Array.from({length:8},(K,oe)=>["y",oe*on,H*.55,U-.12-oe%3*.1,.75,1])).position.set(I,0,L)}}},k={},q=T=>k[T]||=e(T,{roughness:.7}),G=T=>{let w=Math.atan2(Yn(T),Dn(T));return qa(-1,om(1,w))};return P}var{sin:ke,cos:Gt,PI:et,min:zi,max:Hi,random:Xs,sqrt:Ih,asin:ky,exp:xi}=Math,Mn=n=>new xt(n),Ue=(n,e)=>n+Xs()*(e-n),Za=n=>n*n*(3-2*n),yi=(n,e=0,t=1)=>zi(t,Hi(e,n)),Wy={morning:{wall:"#f0bd9c",top:"#f7a884",bot:"#fff0cf",hill:"#a9c98a",wood:"#c98552",hemi:"#fff1e2",gnd:"#d9a98a",key:"#ffd9a8",ki:2.5,hi:1.25,env:.4},day:{wall:"#86bfcb",top:"#49b2ea",bot:"#dff5fb",hill:"#8ccf7e",wood:"#c07c4b",hemi:"#ffffff",gnd:"#b7c9b8",key:"#fff3da",ki:2.5,hi:1.15,env:.42},evening:{wall:"#e79a8d",top:"#5b3f86",bot:"#ff9f6b",hill:"#7c6a78",wood:"#a05f40",hemi:"#ffd0c0",gnd:"#8a5a62",key:"#ffa877",ki:2.3,hi:1,env:.3},night:{wall:"#34447c",top:"#0b1433",bot:"#3a4f92",hill:"#24365f",wood:"#5c4560",hemi:"#8fa4ea",gnd:"#2b2d55",key:"#b9c8ff",ki:1.25,hi:.85,env:.14}};function hi(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"),n,e);let s=new Er(i);return s.colorSpace=Vn,s.anisotropy=4,s}var Pi=(n,e,t)=>hi(256,256,(i,s,r)=>{let o=i.createLinearGradient(0,r,0,0);o.addColorStop(0,n),o.addColorStop(1,e),i.fillStyle=o,i.fillRect(0,0,s,r),i.strokeStyle=t,i.lineCap="round",i.lineWidth=8,i.beginPath(),i.moveTo(s/2,r),i.lineTo(s/2,14),i.stroke(),i.lineWidth=4;for(let a=0;a<6;a++)for(let l of[-1,1]){let c=r*(.9-a*.14);i.beginPath(),i.moveTo(s/2,c),i.quadraticCurveTo(s/2+l*50,c-18,s/2+l*112,c-62),i.stroke()}}),Xy=()=>hi(512,256,(n,e,t)=>{n.fillStyle="#fff",n.fillRect(0,0,e,t);for(let i=0;i<60;i++){let s=Xs()*t;n.strokeStyle=`rgba(90,45,20,${Ue(.04,.16)})`,n.lineWidth=Ue(1,4),n.beginPath(),n.moveTo(0,s),n.bezierCurveTo(e*.3,s+Ue(-9,9),e*.6,s+Ue(-9,9),e,s),n.stroke()}}),qy=()=>hi(128,128,(n,e)=>{let t=n.createRadialGradient(e/2,e/2,0,e/2,e/2,e/2);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.3,"rgba(255,255,255,.45)"),t.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=t,n.fillRect(0,0,e,e)}),$a=(n,e,t,i)=>{n.beginPath(),n.moveTo(e,t+i),n.bezierCurveTo(e-i*1.9,t-i*.1,e-i*.9,t-i*1.35,e,t-i*.4),n.bezierCurveTo(e+i*.9,t-i*1.35,e+i*1.9,t-i*.1,e,t+i),n.fill()},es=(n,e,t,i)=>{n.beginPath();for(let s=0;s<10;s++){let r=s%2?i*.45:i,o=-et/2+s*et/5;n[s?"lineTo":"moveTo"](e+Gt(o)*r,t+ke(o)*r)}n.fill()},Lh=(n,e,t,i,s)=>{n.save(),n.translate(e,t),n.rotate(s),n.beginPath(),n.moveTo(0,i),n.quadraticCurveTo(-i,0,0,-i),n.quadraticCurveTo(i,0,0,i),n.fill(),n.restore()},fi=(n,e,t,i)=>{n.beginPath(),n.arc(e,t,i,0,7),n.fill()},En=(n,e,t)=>()=>hi(1024,288,(i,s,r)=>{i.fillStyle=n,i.fillRect(0,0,s,r),t(i,s,r),e&&(i.fillStyle=e,i.fillRect(0,0,s,72))}),Ja={dots:{tex:En("#f07f98","#fff3e2",(n,e)=>{n.fillStyle="#fff3e2";for(let t=0;t<4;t++)for(let i=0;i<16;i++)fi(n,(i+t%2/2)*e/16+1,100+t*52,12)})},stripes:{tex:En("#fff3e2","#2f9c8d",(n,e,t)=>{n.fillStyle="#5fc2b3";for(let i=0;i<16;i++)n.fillRect((i+.25)*e/16,0,e/32,t)})},melon:{tex:En("#8fd468","#ff6168",(n,e,t)=>{n.strokeStyle="#4c9f43",n.lineWidth=15,n.lineJoin="round";for(let i=0;i<12;i++){n.beginPath();for(let s=60,r=0;s<=t;s+=22,r++)n.lineTo((i+.5)*e/12+(r%2?9:-9),s);n.stroke()}n.fillStyle="#fff6e0",n.fillRect(0,70,e,14)})},rainbow:{tex:En("#fff",null,(n,e,t)=>["#ff6f6f","#ff9d4d","#ffd84f","#6fd08a","#5fb4f5","#a78bf0"].forEach((i,s)=>{n.fillStyle=i,n.fillRect(0,s*t/6,e,t/6+1)}))},orn:{tex:En("#cf6c42","#8f3b26",(n,e,t)=>{n.fillStyle="#f6dcae",n.fillRect(0,76,e,6),n.fillRect(0,226,e,6);for(let i=0;i<24;i++){let s=(i+.5)*e/24;for(let[r,o]of[[36,17],[256,17]])n.fillStyle="#f6dcae",n.beginPath(),n.moveTo(s,r-o),n.lineTo(s+o,r),n.lineTo(s,r+o),n.lineTo(s-o,r),n.fill(),n.fillStyle="#8f3b26",n.fillRect(s-2,r-9,4,18),n.fillRect(s-9,r-2,18,4)}})},marble:{rough:.18,tex:En("#f5f2ee","#e6bd62",(n,e,t)=>{for(let i=0;i<22;i++){n.strokeStyle=`rgba(120,122,140,${Ue(.18,.42)})`,n.lineWidth=Ue(1.5,7);let s=Ue(10,e-210),r=Ue(40,t-60);n.beginPath(),n.moveTo(s,r);for(let o=0;o<5;o++)s+=Ue(16,40),r+=Ue(4,26),n.lineTo(s,r);n.stroke()}})},stars:{tex:En("#8f7be0","#5f4bb8",(n,e)=>{n.fillStyle="#ffe27a";for(let t=0;t<34;t++)es(n,16+t*(e-32)/33,100+[0,95,45,150,20,120,70][t%7],8+t%3*5)})},bee:{tex:En("#ffd254","#3a2a22",(n,e)=>{n.strokeStyle="#f2a51f",n.lineWidth=6;let t=26,i=e/24,s=39;for(let r=0;r<7;r++)for(let o=0;o<=24;o++){let a=(o+r%2/2)*i,l=78+r*s;n.beginPath();for(let c=0;c<6;c++){let h=et/6+c*et/3;n[c?"lineTo":"moveTo"](a+Gt(h)*t*.95,l+ke(h)*t)}n.closePath(),n.stroke(),(o*5+r*3)%11===0&&(n.fillStyle="#f2a51f",n.fill())}for(let[r,o]of[[190,130],[330,220],[500,140],[690,210],[840,130]]){n.fillStyle="rgba(255,255,255,.95)";for(let a of[-7,8])n.beginPath(),n.ellipse(r+a,o-15,8,13,a*.04,0,7),n.fill();n.save(),n.beginPath(),n.ellipse(r,o,21,14,0,0,7),n.clip(),n.fillStyle="#ffb91f",n.fillRect(r-22,o-15,44,30),n.fillStyle="#33241d";for(let a of[-21,-7,6])n.fillRect(r+a,o-15,7,30);n.restore()}})},crystal:{rough:.07,glow:.32,tex:En("#8fe4ff",null,(n,e,t)=>{let i=["#c9f6ff","#8fe6ff","#6fc6ff","#a9b6ff","#d3bcff","#e9fbff","#7fd8f5"],r=e/16,o=t/4,a=0;for(let l=0;l<4;l++)for(let c=-1;c<=16;c++)for(let h of[0,1]){let f=(c+l%2/2)*r,u=l*o;n.fillStyle=i[((c+16)%16*3+l*5+h*2+a++%1)%i.length],n.beginPath(),h?(n.moveTo(f,u+o),n.lineTo(f+r,u+o),n.lineTo(f+r/2,u)):(n.moveTo(f+r/2,u),n.lineTo(f+r*1.5,u),n.lineTo(f+r,u+o)),n.fill(),n.strokeStyle="rgba(255,255,255,.75)",n.lineWidth=2.5,n.stroke()}})},gold:{rough:.24,metal:.8,color:"#ffc94f"},silver:{rough:.2,metal:.85,color:"#dfe6ee"},rgold:{rough:.24,metal:.75,color:"#f5a898"},hearts:{tex:En("#fff0f2","#f2607f",(n,e)=>{for(let t=0;t<4;t++)for(let i=0;i<14;i++)n.fillStyle=(i+t)%3?"#f2607f":"#ffb1c2",$a(n,(i+t%2/2)*e/14+18,98+t*54,15)})},check:{tex:En("#fff6e6","#3b4a5a",(n,e)=>{n.fillStyle="#3b4a5a";let t=e/32;for(let i=0;i<8;i++)for(let s=0;s<32;s++)(s+i)%2&&n.fillRect(s*t,72+i*t,t,t)})},waves:{tex:En("#dff4ff","#2f8fd1",(n,e,t)=>{["#8fd0f5","#4fb0ea","#2f8fd1","#1f6fb5"].forEach((i,s)=>{n.fillStyle=i,n.beginPath(),n.moveTo(0,t);for(let r=0;r<=e;r+=8)n.lineTo(r,112+s*52+ke(r/e*et*2*12+s*1.6)*13);n.lineTo(e,t),n.fill()})})},straw:{tex:En("#f0465a","#4fae57",(n,e)=>{n.fillStyle="#ffe08a";for(let t=0;t<5;t++)for(let i=0;i<18;i++)n.beginPath(),n.ellipse((i+t%2/2)*e/18+6,98+t*44,5,9,0,0,7),n.fill()})},cow:{tex:En("#ffffff","#f7a8b8",(n,e)=>{n.fillStyle="#33302f";for(let[t,i,s,r,o]of[[70,130,52,36,.4],[210,220,60,34,-.3],[330,120,40,44,.2],[460,200,62,38,.5],[610,130,46,34,-.5],[720,236,58,32,.2],[850,140,56,40,-.2],[960,230,40,30,.6]])n.beginPath(),n.ellipse(t/1024*e,i,s,r,o,0,7),n.fill(),n.beginPath(),n.ellipse(t/1024*e+s*.6,i+r*.5,s*.5,r*.55,o,0,7),n.fill()})},daisy:{tex:En("#7cc3e8","#fff6dc",(n,e)=>{for(let t=0;t<3;t++)for(let i=0;i<11;i++){let s=(i+t%2/2)*e/11+24,r=108+t*70;n.fillStyle="#fff";for(let o=0;o<8;o++)n.beginPath(),n.ellipse(s+Gt(o*et/4)*16,r+ke(o*et/4)*16,12,6.5,o*et/4,0,7),n.fill();n.fillStyle="#ffc93a",fi(n,s,r,9)}})},terra:{tex:En("#f7efe4","#e8dccb",(n,e)=>{let t=["#e0785a","#3f7f77","#f0b84f","#8a6fb0","#2f4858","#f09aa8"];for(let i=0;i<120;i++){n.fillStyle=t[i%6];let s=Ue(20,e-20),r=Ue(84,300),o=Ue(0,6),a=Ue(6,16);n.beginPath();for(let l=0;l<4;l++)n.lineTo(s+Gt(o+l*1.6)*a*Ue(.7,1.1),r+ke(o+l*1.6)*a*Ue(.6,1));n.fill()}})},sky:{tex:En("#8fd0f7","#ffffff",(n,e)=>{n.fillStyle="#fff";for(let t=0;t<3;t++)for(let i=0;i<7;i++){let s=(i+t%2/2)*e/7+40,r=116+t*68;for(let[o,a,l]of[[-24,4,13],[-6,-5,19],[16,0,15],[30,6,9]])fi(n,s+o,r+a,l);n.fillRect(s-26,r+4,58,12)}})},leo:{tex:En("#eebc72","#3a2a22",(n,e)=>{for(let t=0;t<5;t++)for(let i=0;i<17;i++){let s=(i+t%2/2)*e/17+14+Ue(-6,6),r=98+t*45+Ue(-6,6);n.fillStyle="#c9843e",fi(n,s,r,10),n.strokeStyle="#3a2a22",n.lineWidth=7,n.lineCap="round";let o=Ue(0,6);n.beginPath(),n.arc(s,r,13,o,o+2),n.stroke(),n.beginPath(),n.arc(s,r,13,o+2.9,o+5),n.stroke()}})},frost:{tex:En("#4a7fc4","#eaf4ff",(n,e)=>{n.strokeStyle="#fff",n.lineCap="round";for(let t=0;t<3;t++)for(let i=0;i<12;i++){let s=(i+t%2/2)*e/12+20,r=110+t*70,o=17+(i+t)%2*7;n.lineWidth=4;for(let a=0;a<6;a++){let l=a*et/3,c=s+Gt(l)*o,h=r+ke(l)*o;n.beginPath(),n.moveTo(s,r),n.lineTo(c,h);for(let f of[-.6,.6])n.moveTo(s+Gt(l)*o*.6,r+ke(l)*o*.6),n.lineTo(s+Gt(l)*o*.6+Gt(l+f)*8,r+ke(l)*o*.6+ke(l+f)*8);n.stroke()}}})},dusk:{tex:En("#ff9a62","#5b3f86",(n,e,t)=>{let i=n.createLinearGradient(0,70,0,t);i.addColorStop(0,"#6a4a9c"),i.addColorStop(.5,"#f0708a"),i.addColorStop(1,"#ffc46b"),n.fillStyle=i,n.fillRect(0,70,e,t),n.fillStyle="#ffe9a8";for(let s=0;s<5;s++)fi(n,(s+.5)*e/5,236,26);n.fillStyle="#4a2f66";for(let s=0;s<20;s++)n.beginPath(),n.moveTo((s-.3)*e/20,t),n.lineTo((s+.5)*e/20,262-s%3*12),n.lineTo((s+1.3)*e/20,t),n.fill()})}},ti=n=>()=>{let e=hi(256,256,(t,i,s)=>{t.fillStyle="#e9e9e9",t.fillRect(0,0,i,s),n(t,i,s)});return e.wrapS=e.wrapT=Os,e.repeat.set(1.1,1.1),e},Su={wflowers:ti(n=>{for(let[e,t,i]of[[64,64,"#ffd3dc"],[192,192,"#fff"]]){n.fillStyle=i;for(let s=0;s<6;s++)fi(n,e+Gt(s*et/3)*22,t+ke(s*et/3)*22,14);n.fillStyle="#ffcf5a",fi(n,e,t,12)}}),wstripes:ti((n,e,t)=>{n.fillStyle="#fff",n.fillRect(0,0,64,t),n.fillRect(128,0,64,t)}),wleaves:ti(n=>{n.fillStyle="#9fcfa2",Lh(n,64,70,40,.6),Lh(n,192,198,40,-.6),n.fillStyle="#fff",Lh(n,192,66,24,-.5),Lh(n,64,194,24,.5)}),wdots:ti(n=>{n.fillStyle="#fff";for(let[e,t]of[[32,32],[160,32],[96,96],[224,96],[32,160],[160,160],[96,224],[224,224]])fi(n,e,t,14)}),whearts:ti(n=>{n.fillStyle="#ffb9c8",$a(n,64,64,26),$a(n,192,192,26),n.fillStyle="#fff",$a(n,192,64,15),$a(n,64,192,15)}),wcheck:ti((n,e,t)=>{n.fillStyle="rgba(255,255,255,.6)";for(let i of[0,128])n.fillRect(i,0,64,t),n.fillRect(0,i,e,64)}),wbrick:ti((n,e)=>{n.fillStyle="#f7f3ee",n.fillRect(0,0,e,e);for(let t=0;t<4;t++)for(let i=-1;i<2;i++){n.fillStyle=["#e3b9a4","#d9a992","#e8c4b1"][(i+t+3)%3];let s=i*128+t%2*64;n.beginPath(),n.roundRect(s+4,t*64+4,120,56,6),n.fill(),s+124>e&&(n.beginPath(),n.roundRect(s+4-e,t*64+4,120,56,6),n.fill())}}),wplank:ti((n,e,t)=>{for(let i=0;i<4;i++){n.fillStyle=["#f4efe7","#e9e2d6","#f0eadf","#e5ddd0"][i],n.fillRect(i*64,0,64,t),n.fillStyle="rgba(90,60,40,.28)",n.fillRect(i*64,0,4,t),n.strokeStyle="rgba(120,85,55,.13)",n.lineWidth=3;for(let s=0;s<3;s++)n.beginPath(),n.moveTo(i*64+16+s*16,0),n.lineTo(i*64+16+s*16,t),n.stroke()}}),wcloud:ti(n=>{n.fillStyle="#fff";for(let[e,t,i]of[[70,72,1],[190,196,1.15]]){for(let[s,r,o]of[[-30,6,15],[-8,-5,22],[18,0,18],[36,8,11]])fi(n,e+s*i,t+r*i,o*i);n.fillRect(e-30*i,t+6*i,66*i,15*i)}}),wwave:ti((n,e)=>{n.lineWidth=13,n.strokeStyle="#fff";for(let t=0;t<4;t++){n.beginPath();for(let i=-8;i<=e+8;i+=4)n.lineTo(i,32+t*64+ke(i/e*et*4)*14);n.stroke()}}),wpaw:ti(n=>{for(let[e,t,i]of[[64,70,"#fff"],[192,198,"#f7c9a8"]]){n.fillStyle=i,n.beginPath(),n.ellipse(e,t+10,21,17,0,0,7),n.fill();for(let[s,r]of[[-26,-8],[-10,-23],[10,-23],[26,-8]])fi(n,e+s,t+r,9)}}),wrain:ti((n,e)=>["#ffb3b3","#ffd9a3","#fff1a6","#b9e8bd","#b3d9fb","#d6c4f7"].forEach((t,i)=>{n.fillStyle=t,n.fillRect(i*e/6,0,e/6+1,e)})),wlemon:ti(n=>{for(let[e,t,i]of[[68,68,.5],[190,194,-.6]])n.save(),n.translate(e,t),n.rotate(i),n.fillStyle="#ffd83f",n.beginPath(),n.ellipse(0,0,36,25,0,0,7),n.fill(),n.beginPath(),n.ellipse(36,0,9,7,0,0,7),n.fill(),n.fillStyle="#6fbf73",n.beginPath(),n.ellipse(-40,-14,18,8,.6,0,7),n.fill(),n.restore();n.fillStyle="#fff",fi(n,192,64,9),fi(n,64,192,9)}),whex:ti((n,e)=>{n.strokeStyle="#fff",n.lineWidth=9;let t=e/4;for(let i=-1;i<4;i++)for(let s=-1;s<3;s++){let r=s*128+(i&1)*64+64,o=i*85.333+42.667;n.beginPath();for(let a=0;a<=6;a++)n.lineTo(r+ke(a*et/3)*64,o+Gt(a*et/3)*56.9);n.stroke()}}),wmoon:ti(n=>{n.fillStyle="#fff3b8";for(let[e,t]of[[64,64],[192,192]])n.beginPath(),n.arc(e,t,30,.9,5.4),n.quadraticCurveTo(e-14,t,e+Gt(.9)*30,t+ke(.9)*30),n.fill();n.fillStyle="#fff",es(n,192,64,14),es(n,64,192,14),es(n,128,128,8),es(n,250,120,6)}),wstars:ti(n=>{n.fillStyle="#ffe58f",es(n,64,64,30),es(n,192,192,30),n.fillStyle="#fff",es(n,192,64,15),es(n,64,192,15)})},bu=(n="z")=>hi(128,128,e=>{e.fillStyle="#fff",e.font="900 104px system-ui,sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText(n,64,58)});function ni(n,e,t,i,s=.8,r=8,o=14){let a=new Cn(1,1,r,o),l=a.attributes.position;for(let c=0;c<l.count;c++){let h=l.getX(c)*2,f=l.getY(c)+.5,u=e*.5*Math.pow(ke(et*Math.pow(f,s)),.8)+.004,d=t*f,m=t?n*ke(d)/t:n*f,x=t?n*(1-Gt(d))/t:0;l.setXYZ(c,h*u,m,x+i*h*h*u-.03*(1-Math.abs(h)))}return a.computeVertexNormals(),a}function Yy(){let n=new jn;return n.moveTo(0,-.5),n.bezierCurveTo(-.9,.05,-.5,.65,0,.25),n.bezierCurveTo(.5,.65,.9,.05,0,-.5),n}function Zy(){let n=new jn;for(let e=0;e<10;e++){let t=e%2?.24:.52,i=et/2+e*et/5;n[e?"lineTo":"moveTo"](Gt(i)*t,ke(i)*t)}return n}function ub(n,{calm:e=!1}={}){let t=new Sh({canvas:n,antialias:!0,alpha:!0,powerPreference:"low-power"});t.setPixelRatio(zi(devicePixelRatio||1,2)),t.shadowMap.enabled=!0,t.shadowMap.type=wr,t.toneMapping=Pa;let i=e?0:1,s=new js,r=new kn(30,1,.1,120),o=new Co(t);s.environment=o.fromScene(new Ch,.04).texture,o.dispose();let a=(C,z={})=>new ci({color:C,roughness:.6,...z}),l=(C,z,J,X=0,j=0,re=0,le=!0)=>{let He=new cn(C,z);return He.position.set(X,j,re),He.castShadow=le,He.receiveShadow=le,J?.add(He),He},c=new Xn(1,24,18),h=new Xn(1,10,8),f=qy(),u=(C,z,J,X,j=!0)=>{let re=new ha(new _o({map:C,color:z,transparent:!0,depthWrite:!1,blending:j?Rr:cr}));return re.scale.setScalar(J),X?.add(re),re},d=new bo("#fff","#ccc",1);s.add(d);let m=new Eo("#fff",2);m.position.set(-4,8,7),m.target.position.set(0,1.5,0),s.add(m,m.target),m.castShadow=!0,m.shadow.mapSize.set(1024,1024),m.shadow.radius=5,m.shadow.bias=-6e-4,m.shadow.normalBias=.03,Object.assign(m.shadow.camera,{left:-4,right:4,top:5,bottom:-3,near:1,far:22});let x=new zs("#ffc27a",0,9,1.6);x.position.set(2.2,3.2,2.6),s.add(x);let p=new we;s.add(p);let g=a("#fff",{roughness:.95}),y=a("#fff",{map:Xy(),roughness:.55}),D=a("#ffffff",{roughness:.45}),E=new we,R=new we;p.add(E,R);let v=null,_=()=>{let C=hi(128,128,(z,J)=>{z.fillStyle="#fff",z.fillRect(0,0,J,J),z.strokeStyle="#ee4058",z.lineWidth=23;for(let X=-2;X<4;X++)z.beginPath(),z.moveTo(X*64-20,J+20),z.lineTo(X*64+J+20,-20),z.stroke()});return C.wrapS=C.wrapT=Os,C.repeat.set(1.5,1.5),C},S;function B(C){E.traverse(le=>le.geometry?.dispose()),E.clear();let z=Wa[C]||Wa.arch,J=z.pts(),X=new jn([[-30,-25],[30,-25],[30,30],[-30,30]].map(le=>new ge(...le)));X.holes.push(new Ji(J)),l(new _s(X),g,E,0,0,-2).castShadow=!1;let j=new jn(Xa(J,.19));j.holes.push(new Ji(Xa(J,-.02)));let re=new sr(j,{depth:.32,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:2});if(l(re,D,E,0,0,-2.12),z.sill&&l(new An(z.sill*2+.8,.16,.7),D,E,0,.24,-1.8),z.bars){let le=Math.max(...J.map(He=>He.y));l(new An(.1,le-.3,.1),D,E,0,(le+.3)/2,-2),z.bars==="cross"&&l(new An(4.6,.1,.1),D,E,0,3.05,-2)}v?.(J)}function P(C){let z=Th[C]||Th[""];D.map=z.candy?S||=_():null,D.roughness=z.rough??.45,D.metalness=z.metal||0,D.needsUpdate=!0,k.set(z.color)}let k=Mn("#ffffff"),q=[],G={};function T(C,z=R){z.clear();let J=tm[C];if(!J)return;let X=a(J[0],{roughness:.9,side:un});J[1]&&(X.color.set("#fff"),X.map=G[C]||=(()=>{let re=hi(128,128,le=>{le.fillStyle=J[0],le.fillRect(0,0,128,128),le.fillStyle=J[1]==="dots"?"#fff":"#ffe27a";for(let[He,Ut]of[[32,32],[96,96]])J[1]==="dots"?fi(le,He,Ut,13):es(le,He,Ut,17)});return re.wrapS=re.wrapT=Os,re.repeat.set(2.5,9),re})());for(let[re,le]of[[0,-1],[1,1]])l(q[re]||=nm(le),X,z,0,0,-1.42),l(c,a("#ffc94f",{roughness:.3,metalness:.5}),z,le*2.66,1.92,-1.3).scale.set(.36,.06,.13);let j=l(new Wn(.055,.055,6.4,12),a("#8c5a36",{roughness:.5}),z,0,5.52,-1.42);j.rotation.z=et/2;for(let re of[-1,1])l(c,j.material,z,re*3.2,5.52,-1.42).scale.setScalar(.12)}y.map.wrapS=y.map.wrapT=Os,y.map.repeat.set(5,1),l(new An(50,.3,5),y,p,0,-.15,.3);let w=a("#fff",{roughness:.8});l(new An(49.6,24,4.6),w,p,0,-12.3,.2);let N=new we;p.add(N);let A={a:{value:Mn("#fff")},b:{value:Mn("#fff")}};l(new Cn(40,22),new Oi({uniforms:A,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform vec3 a,b;varying vec2 v;void main(){gl_FragColor=vec4(mix(b,a,smoothstep(.36,.66,v.y)),1.);
#include <colorspace_fragment>
}`}),N,0,3,-14,!1);let I=a("#fff",{roughness:1}),L=a("#fff",{roughness:1});l(c,L,N,-3.4,-3.6,-11.5,!1).scale.set(6,4.6,1.5),l(c,I,N,3.2,-4.2,-10,!1).scale.set(6,4.7,1.5);let U=new we;s.add(U);{l(new An(12,.2,2.5),y,U,0,-.1,0);let C=a("#e9d5ad",{roughness:.9});for(let z of[-1,1])for(let J of[-.9,.9]){let X=l(new Wn(.035,.035,12,8),C,U,z,5.8,J);X.name="rope",X.userData.x=z}}U.visible=!1;let H=a("#fff",{roughness:1});for(let[C,z,J,X]of[[1.2,.1,-9,.55],[2.1,.35,-9.2,.75],[-2.3,.55,-10.5,.6]])for(let j=0;j<3;j++)l(new Rn((.62-j*.14)*X,.8*X,12),H,N,C,z+j*.42*X,J,!1);let $=new we;N.add($),l(c,new vn({color:"#ffd45e",toneMapped:!1}),$,0,0,0,!1).scale.setScalar(.62);let se=u(f,"#ffcf70",4.2,$);se.material.opacity=.65;let O=new we;N.add(O);let K=new vn({color:"#fff0c2",toneMapped:!1});l(c,K,O,0,0,0,!1).scale.setScalar(.52);for(let[C,z,J]of[[-.16,.12,.12],[.14,-.1,.16],[.16,.24,.08]])l(c,new vn({color:"#e6d39c",toneMapped:!1}),O,C,z,.45,!1).scale.set(J,J,.04);u(f,"#aebfff",3.4,O).material.opacity=.5;let oe=a("#fff",{roughness:1,transparent:!0}),fe=[];for(let[C,z,J,X]of[[-1.4,4.6,-8,.8],[2.2,3.7,-9,1],[-3.6,3.2,-10,1.1]]){let j=new we;for(let[re,le,He]of[[-.7,0,.42],[-.2,.2,.58],[.42,.1,.48],[.85,-.04,.32]])l(c,oe,j,re,le,0,!1).scale.set(He,He*.85,He*.7);j.position.set(C,z,J),j.scale.setScalar(X),j.userData.x=C,fe.push(j),N.add(j)}let ae=(C,z,J,X)=>{let j=new Float32Array(C*3);for(let He=0;He<C;He++)j.set(z(),He*3);let re=new sn;re.setAttribute("position",new Kn(j,3));let le=new br(re,new er({map:f,color:"#fff",size:J,transparent:!0,opacity:X,depthWrite:!1}));return le.frustumCulled=!1,N.add(le),le},Ie=[ae(45,()=>[Ue(-5,5),Ue(1.6,8),-13],.26,1),ae(45,()=>[Ue(-5,5),Ue(1.6,8),-13],.2,1)],Ne=new cn(new Cn(3.4,1.0625),new vn({transparent:!0,depthWrite:!1,side:un,toneMapped:!1}));Ne.visible=!1,N.add(Ne);let ye={wait:7,t:-1,dir:1,y:3};function qe(C,z){if(!Qt.festive||!i||tl){Ne.visible=!1,ye.t=-1,ye.wait=Hi(ye.wait,5);return}if(ye.t<0){if((ye.wait-=C)>0)return;Ne.material.map||(Ne.material.map=sm(),Ne.material.needsUpdate=!0),ye.t=0,ye.dir*=-1,ye.y=Ue(2.7,3.3),Ne.visible=!0}ye.t+=C;let J=ye.t/13,X=ye.dir,j=5.6;if(J>=1){Ne.visible=!1,ye.t=-1,ye.wait=Ue(30,60);return}Ne.position.set(X*j*(J*2-1),ye.y+ke(J*et)*.75+ke(ye.t*2.2)*.05,-10.6),Ne.scale.x=X,Ne.rotation.z=X*(Gt(J*et)*.16+ke(ye.t*2.2)*.02);let re=Math.floor(ye.t*13)%Ur,le=Ne.material;le.map.offset.set(re%2/2,1-(Math.floor(re/2)+1)/(Ur/2)),le.color.set(z?"#b9c4ee":"#ffffff")}let Te=ae(190,()=>[Ue(-4.6,4.6),Ue(0,6),Ue(-7,-3)],.15,.95),te=new we;p.add(te);let pe=["#ff4d4d","#ffc928","#3fd07f","#4aa3ff"].map(C=>new ci({color:C,emissive:C,emissiveIntensity:1,roughness:.3})),me=new Cn(1,1),Xe=["#ff3b3b","#ffb81c","#2fe07a","#3d9bff"].map(C=>new vn({map:f,color:C,transparent:!0,depthWrite:!1,toneMapped:!1,blending:Rr})),Le=Xe.map(()=>new vn({map:f,color:"#fff3d8",transparent:!0,depthWrite:!1,toneMapped:!1,blending:Rr})),ut=[[],[],[],[]],je=a("#2b5a40");v=C=>{te.traverse(X=>{X.geometry&&X.geometry!==h&&X.geometry!==me&&X.geometry.dispose(),X.dispose?.()}),te.clear(),ut.forEach(X=>{X.length=0});let z=em(C,21).map(X=>new W(X.x,X.y,-1.68));z.forEach(({x:X,y:j},re)=>{l(h,pe[re%4],te,X,j-.1,-1.62,!1).scale.set(.085,.118,.085),ut[re%4].push([X,j-.1])}),l(new mi(new li(z),110,.014,6),je,te,0,0,0,!1);let J=new en;ut.forEach((X,j)=>[[Xe[j],1.15,-1.5],[Le[j],.2,-1.46]].forEach(([re,le,He])=>{let Ut=new ai(me,re,X.length);X.forEach(([fn,yt],an)=>{J.position.set(fn,yt,He),J.scale.setScalar(le),J.updateMatrix(),Ut.setMatrixAt(an,J.matrix)}),Ut.renderOrder=1,te.add(Ut)}))},B("arch");let Rt=lm({canvasTex:hi,leafTex:Pi,dot:fi}),Lt={},Vt=[[0,0],[.58,0],[.66,.04],[.7,.12],[.92,1.12],[1.02,1.14],[1.07,1.2],[1.08,1.42],[1.04,1.5],[.96,1.5],[.92,1.44],[.9,1.3]].map(C=>new ge(...C)),Y=new $i(new ir(Vt).getPoints(70),56);{let C=Y.attributes.position,z=Y.attributes.uv;for(let J=0;J<C.count;J++)z.setY(J,yi(C.getY(J)/1.5))}let Kt=(C,z)=>{let J=new $i(new ir(C.map(re=>new ge(...re))).getPoints(70),72);z&&At(J,z);let X=J.attributes.position,j=J.attributes.uv;for(let re=0;re<X.count;re++)j.setY(re,yi(X.getY(re)/1.5));J.computeVertexNormals();{let re=J.attributes.normal,le=71;for(let He=0;He<le;He++){let Ut=72*le+He,fn=re.getX(He)+re.getX(Ut),yt=re.getY(He)+re.getY(Ut),an=re.getZ(He)+re.getZ(Ut),_e=Math.hypot(fn,yt,an)||1;re.setXYZ(He,fn/_e,yt/_e,an/_e),re.setXYZ(Ut,fn/_e,yt/_e,an/_e)}}return J},At=(C,z)=>{let J=C.attributes.position;for(let X=0;X<J.count;X++){let j=J.getX(X),re=J.getZ(X),le=z(Math.atan2(j,re));J.setX(X,j*le),J.setZ(X,re*le)}return C},Yt=C=>1/Math.pow(Math.pow(Math.abs(Gt(C)),7)+Math.pow(Math.abs(ke(C)),7),1/7),Re=C=>{let z=((C+et/6)%(et/3)+et/3)%(et/3)-et/6;return .93/Gt(z)},dn=(C,z=.06)=>[[C+z*.6,1.2],[C+z,1.42],[C+z*.5,1.5],[C-.06,1.5],[C-.1,1.44],[C-.12,1.3]],ot={classic:()=>({g:Y,face:[.64,.835,.2,.82]}),round:()=>({g:Kt([[0,0],[.45,0],[.62,.03],[.98,.32],[1.13,.72],[1.04,1.1],[.95,1.25],[1,1.4],[1,1.5],[.92,1.5],[.88,1.42],[.86,1.3]]),face:[.7,1.13,0,1.12],soil:.9}),square:()=>({g:Kt([[0,0],[.7,0],[.78,.03],[.8,.12],[.9,1.08],[.92,1.16],[.98,1.2],[1,1.42],[.97,1.5],[.88,1.5],[.85,1.42],[.84,1.3]],Yt),face:[.62,.86,.1,30],soil:.86,map:Yt}),cup:()=>({g:Kt([[0,0],[.72,0],[.84,.04],[.9,.16],[.94,.6],[.96,1.1],[.97,1.4],[.96,1.5],[.9,1.5],[.88,1.42],[.87,1.3]]),face:[.72,.945,.03,.94],soil:.89,add:(C,z)=>{let J=l(new pi(.33,.09,14,36),C,z,1.12,.78,0);J.scale.y=1.12}}),tall:()=>({g:Kt([[0,0],[.56,0],[.64,.03],[.67,.12],[.75,1.1],[.76,1.18],[.81,1.22],[.83,1.42],[.81,1.5],[.74,1.5],[.71,1.42],[.7,1.3]]),face:[.68,.7,.08,.7],soil:.72}),hex:()=>({g:Kt([[0,0],[.62,0],[.72,.03],[.76,.12],[.98,1.06],[1.02,1.14],[1.08,1.2],[1.1,1.42],[1.06,1.5],[.97,1.5],[.94,1.42],[.92,1.3]],Re),face:[.62,.84,.22,6],soil:.93,map:Re}),qvevri:()=>({g:Kt([[0,0],[.28,0],[.42,.05],[.8,.42],[1.07,.85],[1.08,1.05],[.95,1.24],[.94,1.32],[1.04,1.4],[1.03,1.5],[.92,1.5],[.88,1.42],[.86,1.3]]),face:[.83,1.075,.12,1.06],soil:.9}),legs:()=>({g:Kt([[0,.4],[.4,.4],[.68,.44],[.93,.66],[1,.95],[1,1.2],[1.01,1.42],[.98,1.5],[.91,1.5],[.88,1.42],[.87,1.3]]),face:[.93,1.01,.03,1],soil:.9,add:(C,z)=>{let J=a("#c08a55",{roughness:.6});for(let X=0;X<4;X++){let j=et/4+X*et/2;l(new Wn(.085,.05,.62,14),J,z,ke(j)*.68,.29,Gt(j)*.68).rotation.set(Gt(j)*-.16,0,ke(j)*.16)}}})},gt={},F=C=>gt[C]||=ot[ot[C]?C:"classic"](),M={},ee=C=>{let z=F(C);return z.map?M[C]||=At(c.clone(),z.map):c},Me={},de=(C,z)=>Me[z]||=C[z].tex?C[z].tex():C[z]();function Ce(C,z){let J=Ja[z];return C.map=J?.tex?de(Ja,z):null,C.roughness=J?.rough??.38,C.metalness=J?.metal??0,C.emissiveMap=J?.glow?C.map:null,C.emissive.set(J?.glow?"#ffffff":"#000000"),C.emissiveIntensity=J?.glow||0,C.needsUpdate=!0,J?J.color||"#ffffff":z}let Pe=.82,ue=C=>Pe-Ih(Hi(.01,Pe*Pe-C*C)),ce=a("#2a1c1a",{roughness:.22}),De=new vn({color:"#fff"}),Ye=new vn({color:"#ff8f8f",transparent:!0,opacity:.55,depthWrite:!1}),V=a("#ff7d7d",{roughness:.5}),he=(C,z,J,X=0)=>(C.position.set(z,J,-ue(z)+X),C.rotation.y=ky(z/Pe),C),xe=(C,z=.03)=>l(new mi(new li(C.map(([J,X])=>new W(J,X,-ue(J)+.02))),20,z,8),ce,null,0,0,0,!1),Ee=(C,z,J,X)=>xe([[C-J,z],[C-J*.55,z+X*.75],[C,z+X],[C+J*.55,z+X*.75],[C+J,z]]),Oe=C=>{let z=new jn;z.moveTo(-.17,0),z.quadraticCurveTo(0,.035,.17,0),z.bezierCurveTo(.16,-.25,-.16,-.25,-.17,0),l(new _s(z,20),ce,C,0,-.07,.035,!1);let J=new jn;J.absellipse(0,-.145,.085,.045,0,et*2),l(new _s(J,20),V,C,0,-.07,.04,!1)},Be=(C,z,J)=>hi(64,64,(X,j,re)=>{let le=X.createLinearGradient(0,re,0,0);le.addColorStop(0,C),le.addColorStop(.5,z),le.addColorStop(1,J),X.fillStyle=le,X.fillRect(0,0,j,re)}),lt=(C,z,J)=>hi(128,512,(X,j,re)=>{X.fillStyle=C,X.fillRect(0,0,j,re);for(let le=0;le<re;le+=26){X.strokeStyle=z,X.lineWidth=Ue(5,13),X.beginPath(),X.moveTo(0,le+Ue(-6,6));for(let He=0;He<=j;He+=16)X.lineTo(He,le+Ue(-9,9));X.stroke()}X.fillStyle=J,X.fillRect(0,0,17,re),X.fillRect(j-17,0,17,re)}),ve=(C,z)=>hi(128,256,(J,X,j)=>{let re=J.createLinearGradient(0,j,0,0);re.addColorStop(0,z),re.addColorStop(1,C),J.fillStyle=re,J.fillRect(0,0,X,j),J.fillStyle="rgba(255,255,255,.55)";for(let le=0;le<40;le++)J.beginPath(),J.ellipse(Ue(8,X-8),Ue(0,j),2.5,6,0,0,7),J.fill()}),St={leafy:()=>[Pi("#1f7f48","#3fb767","#8fdc95"),Pi("#2f9a55","#6fd07a","#c4f2b4"),Be("#ff7fa6","#ffc2d3","#fff0f4")],snake:()=>[lt("#2f8f57","#1c5f3c","#e8dc7a"),lt("#3da867","#237247","#f2e78c"),ze("leafy")[2]],aloe:()=>[ve("#4fb58d","#a5e0bd"),ve("#6cc9a0","#c1edd0"),ze("leafy")[2]],orchid:()=>[Pi("#1f7a48","#3da863","#6fc98a"),Pi("#2a8d53","#55bb74","#8fdc9f"),Be("#c02f93","#ee8fd2","#fff2fb")],rose:()=>[Pi("#1c6b40","#2f9455","#74c58b"),Pi("#247a49","#3fa964","#8bd49d"),Be("#a80f2f","#e02a4b","#ff6f84")],tulip:()=>[Pi("#2c8f5c","#5dbb7c","#9adbb0"),Pi("#3a9d68","#74c98e","#b0e6c0"),Be("#ffc93f","#ff6a3d","#f0353f")]},Qe={},ze=C=>Qe[C]||=Ya[C]?Ya[C][0](Rt):St[St[C]?C:"leafy"](),Et=(C,z,J)=>hi(256,256,(X,j,re)=>{let le=X.createLinearGradient(0,re,0,0);le.addColorStop(0,C),le.addColorStop(.5,z),le.addColorStop(1,J),X.fillStyle=le,X.fillRect(0,0,j,re),X.strokeStyle="rgba(255,255,255,.6)",X.lineWidth=5,X.beginPath(),X.moveTo(j/2,re),X.lineTo(j/2,14),X.stroke(),X.lineWidth=2.5;for(let He=0;He<6;He++)for(let Ut of[-1,1]){let fn=re*(.9-He*.14);X.beginPath(),X.moveTo(j/2,fn),X.quadraticCurveTo(j/2+Ut*50,fn-18,j/2+Ut*112,fn-62),X.stroke()}X.fillStyle="#fff";for(let He=0;He<46;He++)He%5?fi(X,Ue(0,j),Ue(0,re),Ue(1,3)):es(X,Ue(20,j-20),Ue(10,re-10),Ue(6,11))}),_n={sakura:{a:()=>Pi("#dc4f86","#ff9dc0","#ffd9e6"),b:()=>Pi("#f27fa9","#ffc4d8","#ffffff"),petal:"#ffc0da",cact:"#f58bb2",stem:"#a8607a",glow:.16},golden:{a:()=>Pi("#d18c0c","#ffd75a","#fff6c8"),b:()=>Pi("#e8a823","#ffe88f","#ffffff"),petal:"#ffdb70",cact:"#f5b930",stem:"#c98f1d",metal:.35,rough:.26,glow:.3},galaxy:{a:()=>Et("#3a1b9c","#5b45f0","#2fc8f5"),b:()=>Et("#7a1fb0","#d048e8","#ff8fd0"),petal:"#c9a6ff",cact:"#7657f0",stem:"#6a4fe0",rough:.3,glow:.55,hue:1}},vi={},Ka=new Cn(3.6,3),Uo=new ba(.86,1.02,48),Dh=new vn({color:"#fff3c4",transparent:!0,opacity:.9,depthWrite:!1}),ja=()=>Qt.sel,Fo=new Ft,ts=new Ft,Oo=new Ft,Bo=new Wn(.92,1,1.05,9);Bo.translate(0,.5,0);let Br=new we,ns=new en;Br.add(ns);function mr(){let C=new we,z=new we;C.add(z);let J=new xs({color:"#ee7b48",roughness:.38,clearcoat:.5,clearcoatRoughness:.3}),X=new we;z.add(X);let j=a("#4a2c1d",{roughness:1}),re=l(c,j,z,0,1.3,0);re.scale.set(.93,.14,.93);for(let Se=0;Se<16;Se++){let tt=Ue(0,7),Ke=Ue(.35,.82),pt=Ue(.03,.07);l(h,j,z,Gt(tt)*Ke,1.41-Ke*Ke*.06,ke(tt)*Ke,!1).scale.set(pt,pt*.7,pt)}let le,He={},Ut=[],fn=[],yt="";function an(Se){yt=Se;let tt=F(Se),[Ke,pt,ct,at]=tt.face;X.clear(),l(tt.g,J,X),tt.add?.(J,X),re.geometry=ee(Se);let mt=tt.soil||.93;re.scale.set(mt,.14,mt),le&&z.remove(le),le=new we,le.position.set(0,Ke,pt),le.rotation.x=ct,z.add(le),Ut=[],fn=[],Pe=at;let nt=(Ge,ht,Ht,Mt,wt)=>{let kt=new we;he(kt,ht,Ht),wt&&l(c,a("#fff",{roughness:.25}),kt,0,0,0,!1).scale.set(Mt*1.55,Mt*1.55,.05);let be=new we;kt.add(be),l(c,ce,be,0,0,wt?.04:0,!1).scale.set(Mt,Mt*1.12,.06),l(c,De,be,Mt*.32,Mt*.42,.055+(wt?.04:0),!1).scale.set(Mt*.3,Mt*.3,.02),l(c,De,be,-Mt*.3,-Mt*.35,.055+(wt?.04:0),!1).scale.set(Mt*.14,Mt*.14,.015),Ut.push(be),fn.push(kt),Ge.add(kt)},Xt=Ge=>{for(let ht of[-1,1]){let Ht=l(new nr(.1,24),Ye,null,0,0,0,!1);Ht.scale.set(1.25,.8,1),Ge.add(he(Ht,ht*.5,-.13,.02))}},Tt=Ge=>{let ht=new we;return Ge(ht),ht.visible=!1,le.add(ht),ht};He={ok:Tt(Ge=>{nt(Ge,-.29,.06,.088),nt(Ge,.29,.06,.088),Ge.add(Ee(0,-.09,.12,-.09)),Xt(Ge)}),happy:Tt(Ge=>{Ge.add(Ee(-.29,.02,.1,.11),Ee(.29,.02,.1,.11)),Oe(Ge),Xt(Ge)}),thirsty:Tt(Ge=>{nt(Ge,-.29,.03,.08),nt(Ge,.29,.03,.08),Ge.add(Ee(0,-.22,.13,.09),xe([[-.4,.16],[-.3,.22],[-.2,.25]],.024),xe([[.4,.16],[.3,.22],[.2,.25]],.024))}),wet:Tt(Ge=>{nt(Ge,-.29,.06,.07,1),nt(Ge,.29,.06,.07,1),Ge.add(xe([[-.17,-.17],[-.1,-.12],[-.03,-.18],[.04,-.12],[.11,-.18],[.17,-.13]]))}),sleep:Tt(Ge=>{Ge.add(Ee(-.29,.06,.1,-.07),Ee(.29,.06,.1,-.07)),l(c,ce,Ge,0,-.13,.02,!1).scale.set(.045,.055,.03),Xt(Ge)})}}let _e=l(c,a("#8fdcff",{roughness:.1,transparent:!0,opacity:.9}),z,.72,.98,.72,!1);_e.scale.set(.05,.075,.05);let rt=a("#3c8f4e"),wn=Mn("#a78b45"),rs=Mn("#3c8f4e"),Zn=()=>{let Se=a("#fff",{map:ze("leafy")[0],side:un,roughness:.48});return Se.userData.base=Mn("#ffffff"),Se},Sn=Zn(),bi=Zn(),Gi=Zn(),Bh=[],qs=a("#49b06a",{roughness:.65});qs.userData.base=Mn("#49b06a");let Du=[],Nu=[],ll=[],wm=Se=>{let tt=new Map,Ke=Se.userData.batch=[];for(let[pt,ct,at,mt]of ll){let nt=ct.uuid+at.uuid;tt.has(nt)||tt.set(nt,{geo:ct,m:at,n:0,parts:[]});let Xt=tt.get(nt);Xt.parts.push([pt,mt]),Xt.n+=mt.length}for(let{geo:pt,m:ct,n:at,parts:mt}of tt.values()){let nt=new ai(pt,ct,at);nt.castShadow=nt.receiveShadow=!0,nt.frustumCulled=!1,Se.add(nt),Ke.push([nt,mt])}ll=[]},Am=Se=>{Se.updateWorldMatrix(!0,!0),Fo.copy(Se.matrixWorld).invert();for(let[tt,Ke]of Se.userData.batch){let pt=0,ct=tt.instanceMatrix.array;for(let[at,mt]of Ke){ts.multiplyMatrices(Fo,at.matrixWorld);for(let nt of mt)Oo.multiplyMatrices(ts,nt).toArray(ct,16*pt++)}tt.instanceMatrix.needsUpdate=!0}};function kr(Se,{n:tt=6,len:Ke=1.2,r:pt=.045,yaw:ct=0,tilt:at=.1,bend:mt=.06,droop:nt=.2,phase:Xt=0,mat:Tt=null}){let Ge=new we;Ge.rotation.y=ct,Se.add(Ge);let ht=Ge,Ht=[],Mt=Ke/tt;for(let be=0;be<tt;be++){let Nt=new we;be&&(Nt.position.y=Mt),ht.add(Nt);let Gn=pt*(1-be/tt*.45);ll.push([Nt,Bo,Tt||rt,[new Ft().makeScale(Gn,Mt,Gn)]]),Ht.push(Nt),ht=Nt}let wt=new we;wt.position.y=Mt,ht.add(wt);let kt={J:Ht,tip:wt,tilt:at,bend:mt,droop:nt,phase:Xt};return Du.push(kt),kt}let Cs={},Ps={};Cs.leafy=Se=>{let tt=ni(1.25,1.12,.55,.16),Ke=ni(1.1,.98,.6,.16);[[0,.02,1.55,1],[2.2,.1,1.4,0],[4.1,.1,1.42,1],[1.15,.32,1.12,0],[5.15,.32,1.1,0],[3.2,.3,1.2,1],[.25,.55,.78,1],[2.9,.55,.8,0],[1.75,.6,.72,1],[4.6,.58,.74,0]].forEach(([ct,at,mt,nt],Xt)=>{let Tt=kr(Se,{len:mt,yaw:ct,tilt:at,bend:.035,droop:Gt(ct)>.8?.07:.2,phase:Xt*1.7});Tt.J[0].position.set(0,0,.12);let Ge=l(mt>1.2?tt:Ke,nt?Sn:bi,Tt.tip);Ge.rotation.x=.25,Ge.scale.setScalar(mt<.85?.82:1),Tt.leaf=Ge,Tt.leafDroop=.75;let ht=Math.atan2(ke(ct),Gt(ct));Ge.rotation.y=-(ht>et/2?ht-et:ht<-et/2?ht+et:ht)*.8})},Cs.flower=Se=>{let tt=ni(.56,.3,-.5,.12,.62),Ke=ni(.8,.4,.7,.18),pt=a("#f7b52c",{roughness:.8}),ct=a("#d98a17",{roughness:.9}),at=(mt,nt,Xt,Tt,Ge,ht)=>{let Ht=kr(Se,{n:8,len:nt,r:.05,yaw:mt,tilt:Tt,bend:.015,droop:.13,phase:Ge}),Mt=new we;Mt.scale.setScalar(Xt),Ht.tip.add(Mt),Ht.head=Mt,Ht.headYaw=-mt;for(let wt=0;wt<2;wt++)for(let kt=0;kt<12;kt++){let be=new we;be.rotation.z=(kt+wt*.5)/12*et*2;let Nt=l(tt,Gi,be,0,.17,wt*-.05);Nt.rotation.x=.12+wt*-.12,Mt.add(be)}l(c,pt,Mt,0,0,.05).scale.set(.25,.25,.13);for(let wt=0;wt<26;wt++){let kt=.21*Ih(wt/26),be=wt*2.4;l(h,ct,Mt,Gt(be)*kt,ke(be)*kt,.05+.13*Ih(Hi(0,1-kt*kt/.0625)),!1).scale.setScalar(.02)}ht.forEach(([wt,kt])=>{let be=new we;be.rotation.y=kt,Ht.J[wt].add(be);let Nt=l(Ke,bi,be);Nt.rotation.x=.85,(Ht.side||=[]).push(Nt)})};at(0,2.05,1.15,.02,0,[[1,1.6],[2,-1.6],[4,1.2]]),at(2,1.35,.72,.3,2,[[1,0]]),at(-2,1.1,.62,.36,4,[[1,0]])},Cs.cactus=Se=>{let ct=l(((Ge,ht,Ht)=>{let Mt=new tr(Ge,ht,14,72,1),wt=Mt.attributes.position;for(let kt=0;kt<wt.count;kt++){let be=wt.getX(kt),Nt=wt.getZ(kt),Gn=Math.atan2(Nt,be),ml=1+.075*Gt(Gn*Ht);wt.setX(kt,be*ml),wt.setZ(kt,Nt*ml)}return Mt.computeVertexNormals(),Mt})(.56,1.166,10),qs,Se,0,.995,0);ct.name="b";let at=a("#fff6da",{roughness:.5}),mt=new ai(new Rn(.016,.19,5),at,210),nt=new en,Xt=0;for(let Ge=0;Ge<10;Ge++)for(let ht=0;ht<7;ht++)for(let Ht of[-.35,0,.35]){let Mt=Ge/10*et*2,wt=.2+ht*.25,kt=1.95-.56*.7+.02,be=(wt>kt?Ih(Hi(.02,.56*.56-(wt-kt)**2)):.56)*1.07;nt.position.set(Gt(Mt)*be,wt,ke(Mt)*be),nt.lookAt(Gt(Mt+Ht)*9,wt+(wt>kt?6:.8),ke(Mt+Ht)*9),nt.rotateX(et/2),nt.updateMatrix(),mt.setMatrixAt(Xt++,nt.matrix)}Se.add(mt);for(let[Ge,ht,Ht]of[[-1,.72,.62],[1,1.02,.5]]){let Mt=new li([[Ge*.35,ht,0],[Ge*.8,ht,.02],[Ge*.98,ht+.2,.03],[Ge*.99,ht+Ht,.03]].map(wt=>new W(...wt)));l(new mi(Mt,24,.19,16),qs,Se),l(c,qs,Se,Ge*.99,ht+Ht,.03).scale.setScalar(.19)}let Tt=ni(.34,.2,.7,.1,.7);for(let Ge=0;Ge<2;Ge++)for(let ht=0;ht<9;ht++){let Ht=new we;Ht.position.set(.1,1.95+.16,.1),Ht.rotation.set(.12,(ht+Ge/2)/9*et*2,0);let Mt=l(Tt,Gi,Ht);Mt.rotation.x=Ge?.35:.85,Se.add(Ht)}l(c,a("#ffd34d"),Se,.1,1.95+.2,.1).scale.setScalar(.075)};let cl=(Se,tt,Ke,pt,ct,at,mt,nt)=>{let Xt=new we;Xt.rotation.y=pt,Xt.position.set(ke(pt)*at,0,Gt(pt)*at),Se.add(Xt);let Tt=l(tt,Ke,Xt);Tt.scale.set(mt,mt,mt),Bh.push({l:Tt,tilt:ct,dr:nt,ph:pt*3})};Cs.snake=Se=>{let tt=ni(2.15,.46,.1,.42,.42);[[0,.02,.06,1],[1.9,.1,.22,.86],[4.2,.1,.22,.9],[.7,.16,.34,.7],[5.5,.16,.34,.74],[3.1,.12,.26,.95],[2.6,.24,.44,.52],[.1,.2,.46,.55],[4.8,.22,.44,.6]].forEach(([Ke,pt,ct,at],mt)=>cl(Se,tt,mt%3?Sn:bi,Ke,pt,ct,at,.42))},Cs.aloe=Se=>{let tt=ni(1.55,.42,-.35,.75,.34);for(let Ke=0;Ke<3;Ke++)for(let pt=0;pt<[8,6,4][Ke];pt++)cl(Se,tt,(pt+Ke)%2?Sn:bi,pt/[8,6,4][Ke]*et*2+Ke*.5+.2,[.95,.58,.22][Ke],[.2,.12,.05][Ke],[.9,1,.95][Ke],[.35,.4,.4][Ke])},Cs.orchid=Se=>{let tt=ni(1.15,.5,.9,.2,.6),Ke=ni(.36,.34,.25,.12,.8),pt=a("#ffcf4a",{roughness:.5});[.5,1.9,4.4,5.8,3.1].forEach((at,mt)=>cl(Se,tt,mt%2?Sn:bi,at,.75,.12,.95,.5));let ct=(at,mt,nt,Xt)=>{let Tt=new we;Tt.rotation.set(-nt,-mt,0,"YXZ"),Tt.position.set(0,.1,.12),Tt.scale.setScalar(Xt),at.add(Tt);for(let Ge=0;Ge<5;Ge++){let ht=new we;ht.rotation.z=Ge/5*et*2,l(Ke,Gi,ht,0,.03,Ge%2?.03:0).scale.setScalar(Ge===1||Ge===4?1.15:.95),Tt.add(ht)}l(c,pt,Tt,0,-.05,.08).scale.set(.07,.09,.07),(Se.userData.heads||=[]).push(Tt)};for(let[at,mt,nt,Xt]of[[.9,2.35,.06,0],[-1.1,1.95,.1,2]]){let Tt=kr(Se,{n:9,len:mt,r:.035,yaw:at,tilt:nt,bend:.085,droop:.09,phase:Xt});for(let Ge of[4,5,6,7,8])ct(Tt.J[Ge],at,nt+.085*Ge,.8-Ge*.035)}},Cs.rose=Se=>{let tt=ni(.4,.44,-1.1,.34,.85),Ke=ni(.52,.36,.6,.16,.8);[[0,1.75,.02,1.1],[1.9,1.35,.3,.9],[-1.9,1.25,.32,.9],[.5,.95,.42,.72],[3.3,1.5,.24,.85]].forEach(([ct,at,mt,nt],Xt)=>{let Tt=kr(Se,{n:6,len:at,r:.042,yaw:ct,tilt:mt,bend:.02,droop:.17,phase:Xt*1.3}),Ge=new we;Ge.scale.setScalar(nt),Ge.rotation.x=.3,Tt.tip.add(Ge);for(let[ht,Ht,Mt,wt,kt]of[[5,1,.08,1,0],[5,.68,.07,.95,.6],[4,.36,.05,.85,.2],[3,.08,.03,.72,.8]])for(let be=0;be<ht;be++){let Nt=new we;Nt.rotation.y=be/ht*et*2+kt;let Gn=l(tt,Gi,Nt,0,0,Mt);Gn.rotation.x=Ht,Gn.scale.setScalar(wt),Ge.add(Nt)}for(let[ht,Ht]of[[1,1.4],[2,-1.5],[3,1.1],[4,-1]]){let Mt=new we;Mt.rotation.y=Ht,Tt.J[ht].add(Mt);let wt=l(Ke,ht%2?Sn:bi,Mt);wt.rotation.x=1,(Tt.side||=[]).push(wt)}})},Cs.tulip=Se=>{let tt=ni(.62,.46,-.95,.34,.72),Ke=ni(1.35,.36,.5,.4,.5);[[0,1.85,.02,1.1],[1.6,1.5,.22,.95],[-1.6,1.55,.22,.95],[2.7,1.7,.16,.95],[.5,1.15,.3,.85]].forEach(([pt,ct,at,mt],nt)=>{let Xt=kr(Se,{n:6,len:ct,r:.045,yaw:pt,tilt:at,bend:.02,droop:.2,phase:nt*1.6}),Tt=new we;Tt.scale.setScalar(mt),Xt.tip.add(Tt);for(let Ge=0;Ge<6;Ge++){let ht=new we;ht.rotation.y=Ge*et/3;let Ht=l(tt,Gi,ht,0,0,Ge%2?.05:.03);Ht.rotation.x=Ge%2?.52:.44,Tt.add(ht)}}),[.7,2.3,3.9,5.3].forEach((pt,ct)=>cl(Se,Ke,ct%2?Sn:bi,pt,.3,.2,.95,.5))};let Rm,Cm=Se=>{if(!Ps[Se]){let tt=Ps[Se]=new we;Ya[Se]?Ya[Se][1](tt,Rm||=cm({mesh:l,std:a,leafGeo:ni,chain:kr,blades:Bh,solids:Nu,A:Sn,B:bi,P:Gi,stemM:rt,cactM:qs,sph:c,smallSph:h,geos:Lt,push:(...Ke)=>ll.push(Ke)})):Cs[Se](tt),wm(tt),tt.position.y=1.36,tt.visible=!1,z.add(tt)}return Ps[Se]},pn={kind:"leafy",mood:"ok",droop:0},st={droop:0,yaw:0,yawV:0,yawG:0,vel:0,lag:0,lagV:0,sq:0,sqV:0,hop:0},os=new W,Uu=new W,Pm=Ue(0,9),zh="",hl="",Fu=0,di=null,fl=0,Ou=0,Bu=4+Ue(0,4),Hh=0,as=!0,Ys=null,Hn=null,Gh="";function Im(Se){[Sn,bi,Gi].forEach((Ke,pt)=>{Ke.userData.map=ze(pn.kind)[pt]}),Gh=Se,Hn=_n[Se]||null;let tt=Hn&&(vi[Se]||=[Hn.a(),Hn.b()]);[Sn,bi,Gi,qs].forEach((Ke,pt)=>{pt<3&&(Ke.map=tt&&pt<2?tt[pt]:Ke.userData.map),Ke.userData.base.set(pt===3?Hn?.cact||"#49b06a":pt===2&&Hn?Hn.petal:"#ffffff"),Ke.metalness=Hn?.metal||0,Ke.roughness=Hn?.rough??(pt===3?.65:.48),Ke.emissiveMap=Hn?.glow&&Ke.map?Ke.map:null,Ke.emissive.set(Hn?.glow?pt===3?Hn.cact:"#ffffff":"#000000"),Ke.emissiveIntensity=Hn?.glow||0,Ke.color.copy(Ke.userData.base),Ke.needsUpdate=!0}),rs.set(Hn?.stem||"#3c8f4e"),rt.color.copy(rs)}let zu=new vn({map:f,color:"#000",transparent:!0,opacity:.38,depthWrite:!1}),ul=l(Ka,zu,C,0,.006,.1,!1);ul.rotation.x=-et/2;let dl=l(Uo,Dh,C,0,.012,0,!1);dl.rotation.x=-et/2;let Lm=Se=>{for(let tt in He)He[tt].visible=tt===Se;Hh=1},pl=(Se,tt)=>{i&&(di={name:Se,dur:tt,t:0})},Hu={empty(){for(let Se in Ps)Ps[Se].visible=!1;dl.visible=ul.visible=!1},root:C,go:pl,at:os,droop:()=>st.droop,hold(){fl=1.5},pick(){st.sqV=-5*(i||.3),pl("hop",.7)},goal(Se,tt){Uu.set(Se,tt,0)},grab(){st.yawG=st.yaw},turn(Se){st.yawG+=Se*.012},drop(){(st.yaw>et||st.yaw<-et)&&(st.yaw=Math.atan2(ke(st.yaw),Gt(st.yaw)))},poke(){st.sqV=-7*(i||.3),pn.mood!=="sleep"&&pn.mood!=="thirsty"&&(Un("heart",5,os),pl(Xs()<.5?"hop":"wiggle",.8))},set(Se,tt){let Ke=Se.kind!==pn.kind||as;if(Ke){pn.kind=Se.kind,Cm(Se.kind);for(let nt in Ps)Ps[nt].visible=nt===Se.kind;as||(st.sqV=5,Un("star",6,os))}let pt=Se.shape||"classic",ct=pt!==yt;ct&&(an(pt),as||(st.sqV=6,Un("star",6,os)));let at=Se.pot||rm[Se.kind].pot;if(at!==hl){let nt=!Ja[at]&&!Ja[hl];hl=at,zh=Ce(J,at),(as||!nt)&&J.color.set(zh),as||(st.sqV=4)}let mt=Se.skin||"";if(mt!==Gh||Ke){let nt=mt!==Gh;Im(mt),nt&&(Ys&&C.remove(Ys),Ys=gr[mt]?gr[mt]():null,Ys&&C.add(Ys),as||(st.sqV=5,Un("conf",26,os)))}(Se.mood!==pn.mood||as||ct)&&Lm(Se.mood),Se.droop<pn.droop&&tt&&(fl=1.5),as&&(st.droop=Se.droop),pn.mood=Se.mood,pn.droop=Se.droop},frame(Se,tt,Ke,pt){let ct=tt+Pm;fl>0?fl-=Se:st.droop+=(pn.droop-st.droop)*(_r?1:1-xi(-Se*1.7));let at=st.droop;rt.color.copy(rs).lerp(wn,at*.8);for(let be of[Sn,bi,Gi,qs])be.color.copy(be.userData.base).lerp(Mm,at*.85);if(Hn?.hue)for(let be of[Sn,bi,Gi])be.userData.base.setHSL(ct*.05*(i||0)%1,.75,.84);if(Hn?.glow)for(let be of[Sn,bi,Gi,qs])be.emissiveIntensity=Hn.glow*(Ke?1.25:1)*(1-at*.85);J.emissiveMap&&(J.emissiveIntensity=Ja[hl].glow*(Ke?1.6:1)*(1-Di*.7)),j.color.set("#4a2c1d").lerp(Mn("#b98f66"),at*.85);let mt=Ho&&pn.mood!=="sleep"?2.4:pn.mood==="happy"?1.7:pn.mood==="sleep"?.5:1;for(let be of Du)be.J.forEach((Nt,Gn)=>{Nt.rotation.x=(Gn?Gn>be.stop?.03:be.bend:be.tilt)+at*be.droop*(Gn?1:.6)+ke(ct*1.3*mt+be.phase+Gn*.45)*.012*mt*i,Nt.rotation.z=Gt(ct*1.05*mt+be.phase+Gn*.4)*.014*mt*i+st.lag}),be.leaf&&(be.leaf.rotation.x=(be.lt??.1)+at*be.leafDroop+ke(ct*1.6+be.phase)*.05*i),be.head&&(be.head.rotation.set((be.hx??-.1)+at*1.25+ke(ct*1.1+be.phase)*.05*i,be.headYaw,ke(ct*.9+be.phase)*.06*i,"YXZ"),be.side?.forEach((Nt,Gn)=>{Nt.rotation.x=.85+at*1.05+ke(ct*1.5+Gn)*.05*i}));for(let be of Bh){let Nt=be.tilt+at*be.dr+ke(ct*1.4*mt+be.ph)*.03*i+st.lag*.3;be.l?be.l.rotation.x=Nt:be.sway?be.sway.rotation.z=ke(ct*1.2*mt+be.ph)*.03*i+at*.12+st.lag:Math.abs(Nt-(be.was??9))>.002&&(be.was=Nt,be.list.forEach(([,Gn,ml,Dm,,Nm],Um)=>{Br.rotation.y=Gn,ns.position.set(0,Dm,ml),ns.rotation.x=Nt,ns.scale.setScalar(Nm),Br.updateMatrixWorld(!0),be.I.setMatrixAt(Um,ns.matrixWorld)}),be.I.instanceMatrix.needsUpdate=!0)}for(let be of[Ps.cactus,...Nu])be&&(be.scale.set(1-at*.16+ke(ct*1.7)*.008*i,1-at*.1,1-at*.16),be.rotation.z=at*.16+ke(ct*1.1)*.018*i);Am(Ps[pn.kind]),J.color.lerp(Rs(zh),1-xi(-Se*5)),!di&&!Ho&&i&&pn.mood!=="sleep"&&ct>Bu&&(Bu=ct+Ue(5,10),pl(pn.mood==="thirsty"?"sigh":["wiggle","hop","peek","peek"][Xs()*4|0],pn.mood==="thirsty"?1.6:1.1));let nt=0,Xt=0,Tt=0;if(di){di.t+=Se;let be=di.t/di.dur;if(be>=1)di=null;else{let Nt=ke(be*et);di.name==="hop"&&(nt=Math.abs(ke(be*et*2))*.28*(1-be*.4)),di.name==="wiggle"&&(Xt=ke(be*et*4)*.09*Nt),di.name==="spin"&&(Tt=Za(be)*et*2,nt=Nt*.5),di.name==="no"&&(Tt=ke(be*et*5)*.3*Nt),di.name==="peek"&&(Tt=ke(be*et*2)*.35,Xt=ke(be*et*2)*.04),di.name==="sigh"&&(st.sqV-=Se*3*Nt)}}if(Ho&&!di){let be=Ho()*et,Nt=pn.mood==="sleep"?.3:1;nt=Math.abs(ke(be))*.17*Nt*Nt*i,Xt=ke(be)*.1*Nt*i,Tt=ke(be/4)*.45*Nt*i,(Fu-=Se)<0&&(Fu=.55/Nt*Jt.length,Un("note",1,os))}st.hop>.03&&nt<=.03&&(st.sqV-=2.4),st.hop=nt,st.sqV+=(-st.sq*190-st.sqV*11)*Se,st.sq=yi(st.sq+st.sqV*Se,-.25,.25);let Ge=ke(ct*(pn.mood==="sleep"?1.3:2))*(pn.mood==="sleep"?.018:.009)*i,ht=1+st.sq+Ge;z.scale.set(1-(st.sq+Ge)*.55,ht,1-(st.sq+Ge)*.55);let Ht=st.yaw;As?.p===Hu?(st.yaw+=(st.yawG-st.yaw)*(1-xi(-Se*16)),st.yawV=st.vel):(st.yawV+=-st.yaw*14*Se,st.yawV*=xi(-Se*4.5),st.yaw+=st.yawV*Se),Se&&(st.vel+=((st.yaw-Ht)/Se-st.vel)*(1-xi(-Se*9))),st.lagV+=((yi(st.vel*-.011,-.07,.07)-st.lag)*60-st.lagV*13)*Se,st.lag+=st.lagV*Se,os.lerp(Uu,_r||as?1:1-xi(-Se*5)),as=!1,C.position.set(os.x,os.y+nt,0),C.rotation.set(0,st.yaw+Tt,Xt),ul.position.y=.006-nt,zu.opacity=(Ke?.5:.36)*(1-nt),ul.scale.setScalar(1+nt*.3);let Mt=ct%4.2,wt=Mt<.16?Hi(.08,Math.abs(Mt-.08)/.08):1;if(fn.forEach(be=>{be.scale.y=wt}),Ut.forEach(be=>{be.position.set(yi(ws.x)*.03-yi(-ws.x)*.03,ws.y*.03,0)}),Hh*=xi(-Se*9),le.scale.setScalar(1+Hh*.18),_e.visible=pn.mood==="thirsty",_e.visible){let be=ct*.55%1;_e.position.y=1.02-be*.55,_e.position.z=.72-be*.1,_e.scale.set(.05*zi(1,be*5),.075*zi(1,be*5),.05),_e.material.opacity=.9*(1-be*be)}Ys&&(Ys.visible=pn.mood!=="thirsty",Ys.userData.tick(ct));let kt=Jt.length>1;dl.visible=kt&&pt===ja(),dl.scale.setScalar(1+ke(tt*2.4)*.03*i),pn.mood==="sleep"&&(Ou-=Se)<0&&(Ou=1.25*Jt.length,Un("z",1,os))}};return Hu}let is=new we;s.add(is);let Mi=new we;is.add(Mi);let Nh=a("#ff9a3d",{side:un,roughness:.6}),zo=ni(.3,.26,.2,0,.6),Qa=[-1,1].map(C=>{let z=new we;Mi.add(z);for(let[J,X]of[[.7,1],[1.9,.72]]){let j=l(zo,Nh,z);j.rotation.z=-C*J,j.scale.setScalar(X)}return z.userData.s=C,z});l(c,ce,Mi).scale.set(.022,.1,.022);let Uh=C=>{let z=new we,J=a(C,{side:un,roughness:.5,emissive:C,emissiveIntensity:.35});return z.userData.w=[-1,1].map(X=>{let j=new we;z.add(j);for(let[re,le]of[[.7,1],[1.9,.72]]){let He=l(zo,J,j);He.rotation.z=-X*re,He.scale.setScalar(le)}return j.userData.s=X,j}),l(c,ce,z).scale.set(.022,.1,.022),z},gr={flies:()=>{let C=new we,z=["#ff5f8f","#5aa9ff","#ffd23f","#a77bff","#4fd6a0","#ff8a4c"].map(J=>{let X=Uh(J);return C.add(X),X});return C.userData.tick=J=>{C.visible=!tl,z.forEach((X,j)=>{let re=J*(.34+j*.035)*i+j*1.05;X.position.set(Gt(re)*(1.25+j%2*.25),2.1+j*.3+ke(re*2.1+j)*.35,.55+ke(re)*.95),X.rotation.set(.5,-re,ke(re*2)*.2),X.scale.setScalar(.85+j%3*.12),X.userData.w.forEach(le=>{le.rotation.y=le.userData.s*(.15+Math.abs(ke(J*12*i+j))*1.05)})})},C},sakura:()=>{let C=new we,z=ni(.17,.13,.5,.1,.7),J=a("#ffb3cf",{side:un,roughness:.6,emissive:"#ff8fb8",emissiveIntensity:.2}),X=Array.from({length:26},()=>{let j=l(z,J,C,0,0,0,!1);return j.userData={x:Ue(-1.7,1.7),z:Ue(-1,1.5),p:Xs(),v:Ue(.06,.11),s:Ue(1,3)},j});return C.userData.tick=j=>X.forEach(re=>{let le=re.userData,He=(j*le.v*(i||0)+le.p)%1;re.position.set(le.x+ke(j*.8+le.p*9)*.3,4.7*(1-He)+.03,le.z),re.rotation.set(j*le.s*i,j*le.s*.7*i+le.p*6,le.p*5),re.scale.setScalar(zi(1,He*8,(1-He)*8))}),C},golden:()=>{let C=new we,z=hi(64,64,j=>{j.fillStyle="#fff",j.beginPath();for(let re=0;re<8;re++){let le=re*et/4,He=re%2?5:31;j[re?"lineTo":"moveTo"](32+Gt(le)*He,32+ke(le)*He)}j.fill()}),J=Array.from({length:18},(j,re)=>{let le=u(z,re%3?"#ffe9a0":"#ffffff",.2,C);return le.userData={a:Ue(0,7),r:Ue(.5,1.35),y:Ue(1.5,4),p:Xs()*6,s:Ue(.16,.34)},le}),X=u(f,"#ffc94a",4.6,C);return X.position.set(0,2.6,-1),X.material.opacity=.3,C.userData.tick=j=>J.forEach(re=>{let le=re.userData,He=Hi(0,ke(j*1.5+le.p));re.position.set(Gt(le.a+j*.12)*le.r,le.y,ke(le.a+j*.12)*le.r*.5+.75),re.scale.setScalar(.001+le.s*He),re.material.rotation=j*.5+le.p}),C},galaxy:()=>{let C=new we,z=new we;C.add(z),z.position.set(0,2.7,0),z.rotation.set(.32,0,.22);let J=Array.from({length:34},(re,le)=>{let He=le%5===0,Ut=He?l($e,Je,z,0,0,0,!1):u(f,["#8fd8ff","#ff9be8","#fff3b0","#b9a0ff"][le%4],Ue(.1,.24),z);return Ut.userData={a:le/34*et*2,r:Ue(1.32,1.62),y:Ue(-.09,.09),big:He},He&&Ut.scale.setScalar(.15),Ut}),X=u(f,"#7a5cff",5.6,C),j=u(f,"#ff5fc8",3.6,C);return X.position.set(-.2,2.9,-1.2),j.position.set(.5,2.2,-1.1),C.userData.tick=re=>{J.forEach(le=>{let He=le.userData,Ut=He.a+re*.42*(i||.05);le.position.set(Gt(Ut)*He.r,He.y+ke(Ut*3)*.05,ke(Ut)*He.r),He.big&&le.rotation.set(0,re*1.6+He.a,0)}),X.material.opacity=.42+ke(re*1.1)*.1,j.material.opacity=.3+ke(re*1.4+2)*.1},C}},bs={id:"",g:null},el=C=>{bs.g&&is.remove(bs.g),bs.id=C,bs.g=gr[C]?gr[C]():null,bs.g&&is.add(bs.g)},b=new we;is.add(b);{l(c,a("#e8352e",{roughness:.25}),b,0,.05,0).scale.set(.13,.1,.105),l(c,ce,b,.12,.045,0).scale.set(.055,.05,.06);for(let[C,z]of[[.02,.06],[-.06,.045],[.02,-.06],[-.06,-.045]])l(h,ce,b,C,.125,z,!1).scale.set(.022,.014,.02)}let Z=Array.from({length:9},()=>{let C=u(f,"#ffe58a",.22,is);return C.userData={x:Ue(-1.9,1.9),y:Ue(.6,4),z:Ue(-1,1.6),p:Ue(0,9)},C}),ne=new we;ne.visible=!1;let Q=new we;s.add(Q),Q.add(ne);{let C=new xs({color:"#ff6b5e",roughness:.3,clearcoat:.7}),z=a("#ffd35a",{roughness:.4});l(new $i([[0,0],[.46,0],[.5,.05],[.44,.72],[.4,.78],[.34,.78]].map(j=>new ge(...j)),36),C,ne,0,-.4,0),l(new mi(new li([[-.38,-.22,0],[-.7,0,0],[-.98,.42,0]].map(j=>new W(...j))),16,.075,12),C,ne);let J=l(new Wn(.17,.08,.14,20),z,ne,-1.03,.48,0);J.rotation.z=.75;let X=l(new pi(.36,.05,10,30,et*1.05),z,ne,.36,.02,0);X.rotation.z=-et/2}let ie=70,Ae=new ai(h,a("#7fd4ff",{roughness:.08,transparent:!0,opacity:.85}),ie),Ze=Array.from({length:ie},()=>({life:0,p:new W,v:new W,s:0}));Ae.frustumCulled=!1,Q.add(Ae);let Fe=0,Ve=[];function it(C){for(;Ve.length<C;){let z=new we,J=ne.clone(),X=new ai(h,Ae.material,ie);X.instanceMatrix=Ae.instanceMatrix,X.frustumCulled=!1,z.add(J,X),z.userData.c=J,s.add(z),Ve.push(z)}Ve.forEach((z,J)=>{z.visible=J<C})}let dt={depth:.14,bevelEnabled:!0,bevelSize:.05,bevelThickness:.05,bevelSegments:3},Dt=new sr(Yy(),dt),$e=new sr(Zy(),dt),Ct=new Cn(.5,.8),hn=bu(),jt=[bu("\u266A"),bu("\u266B")],Wt=C=>C==="z"||C==="note",Nn=a("#ff4f74",{roughness:.3}),Je=a("#ffcf3a",{roughness:.3,emissive:"#7a4d00",emissiveIntensity:.5}),zn=["#ff5c7a","#ffc93a","#45cf8a","#52a8ff","#b98bff"].map(C=>a(C,{side:un})),Ot=[];function Un(C,z,J){e&&(z=zi(z,3));for(let X=0;X<z;X++){let j=Wt(C)?u(C==="z"?hn:jt[Xs()*2|0],C==="z"?"#fff":["#ff5c8a","#7a5cff","#1f9d6b","#ff8a1f"][Xs()*4|0],.3,s,!1):l(C==="heart"?Dt:C==="star"?$e:Ct,C==="heart"?Nn:C==="star"?Je:zn[X%5],s,0,0,0,!1),re={o:j,type:C,t:0,life:Wt(C)?3.2:C==="conf"?2.6:Ue(1.3,2),size:C==="note"?.5:C==="z"?.36:C==="conf"?.17:Ue(.18,.3),spin:Ue(-4,4),v:new W(Ue(-1.2,1.2),Ue(1,2.2),Ue(.2,.9))};if(C==="note"){let le=Xs()<.5?-1:1;j.position.set(le*Ue(.9,1.3),Ue(1,1.8),1),re.v.set(le*.12,.75,0)}else C==="z"?(j.position.set(.75,1.25,1),re.v.set(.28,.62,0)):C==="conf"?(j.position.set(Ue(-.4,.4),2.4,1),re.v.set(Ue(-2.6,2.6),Ue(2.5,5),Ue(0,1.6))):j.position.set(Ue(-.9,.9),Ue(1.4,2.6),Ue(.8,1.2));J&&j.position.add(J),j.scale.setScalar(.001),Ot.push(re)}}let Tn=im({std:a,mesh:l,sph:c,canvasTex:hi,glow:f,sprite:u,calm:e}),Ii={pet:{id:"",p:null},decor:{id:"",p:null}};function ss(C,z){let J=Ii[C];J.p&&(s.remove(J.p.g),J.p.g.traverse(X=>{X.dispose?.(),X.geometry&&X.geometry!==c&&X.geometry.dispose()})),J.id=z,J.p=Tn[z]?.()||null,J.p&&s.add(J.p.g)}function Es(C,z,J){let X=Jt.length,j=X<=3?X:Math.ceil(X/2),re=j===1?{pet:1.02,decor:-1.16}:j===2?{pet:.1,decor:-2.05}:{pet:1.25,decor:-1.25},le=j===1?.92:j===2?1.1:1.35;for(let He in Ii){let Ut=Ii[He].p;if(Ut&&(Ut.g.position.set(re[He],0,j===1?1.5:1.75),Ut.g.scale.setScalar(le),Ut.tick(z,C,J)==="z")){Un("z",1,null);let fn=Ot.at(-1);fn.o.position.copy(Ut.z).multiplyScalar(le).add(Ut.g.position),fn.size=.24*le,fn.v.set(.12,.4,0)}}}let Bt=new Ca,xn=new Yi;function ui(C){let z=n.getBoundingClientRect();Bt.setFromCamera({x:(C.clientX-z.left)/z.width*2-1,y:1-(C.clientY-z.top)/z.height*2},r);for(let J in Ii){let X=Ii[J].p;if(!X)continue;let j=X.g.scale.x;if(xn.center.copy(X.g.position).y+=X.y*j,xn.radius=X.r*j*.92,Bt.ray.intersectsSphere(xn))return X}return null}function tn(C){let z=ui(C);if(!z)return null;let J=z.tap(),X=z.g.position;return z.z&&Un("heart",4,yn.copy(X).add(Li)),{word:J==="splash"?z.word:J}}let yn=new W,Li=new W(0,-1,0),Qt={time:"day",festive:!1,sel:0,wall:void 0,fx:void 0,win:void 0,frame:void 0,curtain:void 0,pet:void 0,decor:void 0},ii={bot:220,top:170,w:3.45,h:4.75,rs:1},Di=0,tl=!1,Ho=null,Si=-1,_r=!0,zr=1,Ts=1,Eu=220,Tu=170,ws={x:0,y:0},Hr={x:0,y:0},As=null,nl=null,hm=Mn("#fff"),il={morning:[.9,1,1.12],day:[.85,.85,.85],evening:[.8,1.25,1.35],night:[.07,.1,.28]};for(let C in il)il[C]=new xt(...il[C]);let Go={wall:Mn("#fff"),wood:Mn("#fff"),hill:Mn("#fff")},wu=4.5,Jt=[],Au=0;function fm(C,z){let J=z<=3?z:Math.ceil(z/2),X=C>=J,j=X?z-J:J;return[((X?C-J:C)-(j-1)/2)*2.5,X?wu:0]}let um=C=>C===1?[3.45,4.75]:[(C===2||C===4?2:3)*2.5+.25,C>3?9.3:4.9];function dm(C){for(;Jt.length>C.plants.length;)s.remove(Jt.pop().root);for(;Jt.length<C.plants.length;){let J=mr();s.add(J.root),Jt.push(J)}C.fx!==Qt.fx&&el(C.fx);for(let[J,X]of[["win",B],["frame",P],["curtain",T]])C[J]!==Qt[J]&&(X(C[J]),Qt[J]=C[J]);for(let J of["pet","decor"])C[J]!==Qt[J]&&(ss(J,C[J]),Qt[J]=C[J]);C.wallc!==Qt.wallc&&(Qt.wallc=C.wallc,nl=C.wallc?Mn(C.wallc):null),C.wall!==Qt.wall&&(g.map=Su[C.wall]?de(Su,C.wall):null,g.needsUpdate=!0),C.sel!==Qt.sel&&!_r&&Jt[C.sel]?.pick(),C.plants.forEach((J,X)=>{Jt[X].set(J,Si>=0);let[j,re]=fm(X,Jt.length);Jt[X].goal(j,re)}),Qt.time=C.time,Qt.festive=C.festive,Qt.sel=C.sel,Qt.wall=C.wall,Qt.fx=C.fx,tl=C.plants.some(J=>J.droop>0),Au!==Jt.length&&(Au=Jt.length,rl()),U.visible=Jt.length>3,U.position.y=wu;let z=(Jt.length===4?2:3)*1.25-.02;U.children.forEach(J=>{J.name==="rope"&&(J.position.x=J.userData.x*z)})}let Gr=()=>Jt[Qt.sel]||Jt[0],pm=()=>Gr()?.poke(),sl=()=>{Q.position.copy(Gr().at),Si=0;let C=Jt.filter(z=>z!==Gr());it(C.length),C.forEach((z,J)=>Ve[J].position.copy(z.at)),Jt.forEach(z=>z.hold()),ne.visible=!0},mm=C=>{Gr().go("spin",1.1),Un(C?"conf":"star",C?40:9,Gr().at)},gm=()=>Gr().go("no",.7);function rl(){t.setPixelRatio(zi(devicePixelRatio||1,Jt.length>3?1.6:2)),zr=n.clientWidth||1,Ts=n.clientHeight||1,t.setSize(zr,Ts,!1)}function _m(){let C=Hi(120,Ts-ii.top-ii.bot),z=2*Math.tan(r.fov*et/360),J=(le,He)=>Hi(He*Ts/C,le*Ts/zr)/z,X=J(ii.w,ii.h),j=ii.rs=X/J(3.45,4.75);p.scale.setScalar(j),is.scale.setScalar(j),r.far=120*j,m.position.set(-4,8,7).multiplyScalar(j),m.target.position.set(0,1.5*j,0);let re=m.shadow.camera;Math.abs(re.right-4*j)>.01&&(Object.assign(re,{left:-4*j,right:4*j,top:5*j,bottom:-3*j,near:1,far:22*j}),re.updateProjectionMatrix()),x.position.set(2.2,3.2,2.6).multiplyScalar(j),x.distance=9*j,r.aspect=zr/Ts,r.position.set(ws.x*.7*j,(2.45+ws.y*.35)*j+X*.045,X),r.lookAt(0,1.95*j,0),r.setViewOffset(zr,Ts,0,Ts/2-(ii.top+C/2),zr,Ts),r.updateProjectionMatrix()}let xm=Mn("#fff"),ym=Mn("#8c9ad6"),vm=Mn("#ffffff"),ol={},Rs=C=>{let z=Mn(C);return Di>.001&&(z.getHSL(ol),z.setHSL(ol.h,ol.s*(1-.82*Di),ol.l*(1-.3*Di))),z},Ru=new W,Cu=new Ft,Mm=Mn("#e8bd62"),Sm=Mn("#f4f8ff"),bm=0;function al(C,z){let J=Jt.length>2;t.shadowMap.autoUpdate=!J,J&&!(bm++%3)&&(t.shadowMap.needsUpdate=!0);let X=_r?1:1-xi(-C*2.2),j=Wy[Qt.time],re=Qt.time==="night";Di=yi(Hi(0,...Jt.map(_e=>_e.droop()))*1.8),Go.wall.lerp(Rs(nl?hm.copy(nl).multiply(il[Qt.time]):j.wall),nl?zi(1,X*2.5):X),g.color.copy(Go.wall),Go.wood.lerp(Rs(j.wood),X),y.color.copy(Go.wood),w.color.copy(Go.wood).multiplyScalar(.72),A.a.value.lerp(Rs(j.top),X),A.b.value.lerp(Rs(j.bot),X);let le=Rs(j.hill);Qt.festive&&le.lerp(Sm,re?.3:.85),I.color.lerp(le,X),L.color.copy(I.color).multiplyScalar(.9),H.color.copy(Mn("#3f8f62")).lerp(I.color,re?.75:.25),d.color.lerp(Rs(j.hemi),X),d.groundColor.lerp(Rs(j.gnd),X),d.intensity+=(j.hi*(1-.15*Di)-d.intensity)*X,m.color.lerp(Rs(j.key),X),m.intensity+=(j.ki*(1-.55*Di)-m.intensity)*X,s.environmentIntensity+=(j.env-s.environmentIntensity)*X,x.intensity+=((re?11*ii.rs**1.6:0)-x.intensity)*X,D.color.lerp(xm.copy(k).multiply(re?ym:vm),X);let He={morning:[-1.5,2.2],day:[1.5,4.7],evening:[1.6,1.4],night:[2,-4]}[Qt.time];if($.position.x+=(He[0]-$.position.x)*X,$.position.y+=(He[1]-$.position.y)*X,$.position.z=-12.4,se.scale.setScalar(4.2+ke(z*1.4)*.25*i),$.scale.setScalar(Hi(.001,1-Di)),O.position.set(1.35,O.position.y+((re?4.9:11)-O.position.y)*X,-12.4),fe.forEach((_e,rt)=>{_e.position.x=_e.userData.x+ke(z*.07+rt*2)*1.3*i}),oe.opacity+=((re?.22+.4*Di:.95)-oe.opacity)*X,oe.color.set("#ffffff").lerp(Mn("#6d7780"),Di),fe.forEach((_e,rt)=>_e.scale.setScalar([.8,1,1.1][rt]*(1+.55*Di))),Ie.forEach((_e,rt)=>{_e.visible=re,_e.material.opacity=.7+.3*ke(z*1.6+rt*et)}),qe(C,re),Te.visible=Qt.festive,Qt.festive&&i){let _e=Te.geometry.attributes.position;for(let rt=0;rt<_e.count;rt++){let wn=_e.getY(rt)-C*(.45+rt%5*.09);wn<0&&(wn=6),_e.setY(rt,wn),_e.setX(rt,_e.getX(rt)+ke(z+rt)*C*.12)}_e.needsUpdate=!0}te.visible=Qt.festive,pe.forEach((_e,rt)=>{let wn=(.5+.5*ke(z*1.5+rt*et/2)**2)*(1-.35*Di);_e.emissiveIntensity=(re?2.6:1.7)*wn,Xe[rt].opacity=(re?.8:.62)*wn,Le[rt].opacity=wn});let[Ut,fn]=um(Jt.length),yt=_r?1:1-xi(-C*4);if(ii.w+=(Ut-ii.w)*yt,ii.h+=(fn-ii.h)*yt,ws.x+=(Hr.x-ws.x)*zi(1,C*5),ws.y+=(Hr.y-ws.y)*zi(1,C*5),As||(Hr.x*=xi(-C*.5),Hr.y*=xi(-C*.5)),Jt.forEach((_e,rt)=>_e.frame(C,z,re,rt)),bs.g?.userData.tick(z),Es(C,z,re),b.visible=!Ii.pet.p&&!Ii.decor.p,Mi.visible=!re&&!tl,Mi.visible){let _e=z*.42*(i||0)+1;Mi.position.set(ke(_e)*1.45,3.3+ke(_e*2.3)*.75,.9+Gt(_e)*.9),Mi.rotation.set(.5,Gt(_e)*1.1,0),Qa.forEach(rt=>{rt.rotation.y=rt.userData.s*(.15+Math.abs(ke(z*13*i+.6))*1.05)})}{let rt=z*.16*(i||1)%10.4,wn=rt<5.2?rt:5.2*2-rt;b.position.set(wn-5.2/2,0,1.9),b.rotation.y=rt<5.2?0:et,b.position.y=Math.abs(ke(z*9))*.008}if(Z.forEach(_e=>{_e.visible=re;let rt=_e.userData;_e.position.set(rt.x+ke(z*.5+rt.p)*.5*i,rt.y+Gt(z*.4+rt.p*2)*.4*i,rt.z),_e.material.opacity=yi(.55+.6*ke(z*1.8+rt.p*3))}),Si>=0){Si+=C;let _e=Za(yi(Si/.7)),rt=Za(yi((Si-2.9)/.7)),wn=_e-rt,rs=Za(yi((Si-.5)/.45))-Za(yi((Si-2.5)/.4));if(ne.position.set(1.62+(1-wn)*3,4.45+(1-wn)*1.6+ke(z*5)*.03,.75),ne.rotation.z=rs*.78,ne.rotation.y=-.15,Si>.95&&Si<2.55)for(let Zn=0;Zn<2;Zn++){let Sn=Ze[Fe++%ie];ne.updateMatrix(),Sn.p.set(-1.1,.55,0).applyMatrix4(ne.matrix),Sn.p.x+=Ue(-.12,.12),Sn.p.z+=Ue(-.14,.14),Sn.v.set(Ue(-.9,-.1),Ue(-1.2,-.4),Ue(-.25,.1)),Sn.life=1.4,Sn.s=Ue(.03,.055),Sn.b=0}Si>2&&!sl.h&&(sl.h=1,Jt.forEach(Zn=>{Un("heart",Jt.length>1?4:9,Zn.at),Zn.go("hop",1.2)})),Si>3.8&&(Si=-1,ne.visible=!1,sl.h=0);for(let{userData:{c:Zn}}of Ve)Zn.position.copy(ne.position),Zn.rotation.copy(ne.rotation),Zn.visible=ne.visible}Ze.forEach((_e,rt)=>{if(_e.life>0){_e.life-=C,_e.v.y-=9*C,_e.p.addScaledVector(_e.v,C);let rs=Ru.set(_e.p.x,0,_e.p.z).length()<.95?1.45:.03;_e.p.y<rs&&_e.v.y<0&&(_e.b++&&(_e.life=0),_e.p.y=rs,_e.v.set(Ue(-1,1),Ue(1,2),Ue(-.6,1)),_e.s*=.6)}let wn=_e.life>0?_e.s:0;Cu.makeScale(wn,wn*1.4,wn).setPosition(_e.p),Ae.setMatrixAt(rt,Cu)}),Ae.instanceMatrix.needsUpdate=!0,Ot=Ot.filter(_e=>{_e.t+=C;let rt=_e.t/_e.life;return rt>=1?(s.remove(_e.o),Wt(_e.type)&&_e.o.material.dispose(),!1):(_e.type==="conf"?(_e.v.y-=5.5*C,_e.v.x*=xi(-C),_e.o.rotation.set(_e.t*_e.spin*2,_e.t*3,_e.t*_e.spin)):Wt(_e.type)?(_e.o.material.opacity=ke(rt*et),_e.o.position.x+=ke(_e.t*3)*C*.15):(_e.v.multiplyScalar(xi(-C*.9)),_e.o.rotation.set(0,ke(_e.t*3)*.5,ke(_e.t*_e.spin)*.3)),_e.o.position.addScaledVector(_e.v,C),_e.o.scale.setScalar(Hi(.001,_e.size*zi(1,rt*7,(1-rt)*4))),!0)});let an=_r?1:1-xi(-C*6);ii.bot+=(Eu-ii.bot)*an,ii.top+=(Tu-ii.top)*an,_m(),t.render(s,r),_r=!1}let Pu=C=>{let z=n.getBoundingClientRect();Hr.x=yi((C.clientX-z.left)/z.width*2-1,-1,1),Hr.y=yi(1-(C.clientY-z.top)/z.height*2,-1,1)};function Iu(C){let z=n.getBoundingClientRect(),J=0,X=1e9;return Jt.forEach((j,re)=>{let le=Ru.set(j.at.x,j.at.y+1.7,0).project(r),He=Math.hypot(((le.x+1)/2*z.width+z.left-C.clientX)*1.5,(1-le.y)/2*z.height+z.top-C.clientY);He<X&&(X=He,J=re)}),J}function Em(C){let z=0;C.addEventListener("pointerdown",X=>{if(ui(X)){z=0;return}let j=Jt[Iu(X)];if(j){As={x:X.clientX,p:j},z=0,j.grab(),Pu(X);try{C.setPointerCapture(X.pointerId)}catch{}}}),C.addEventListener("pointermove",X=>{if(Pu(X),!As)return;let j=X.clientX-As.x;As.x=X.clientX,z+=Math.abs(j),z>8&&As.p.turn(j)});let J=()=>{As?.p.drop(),As=null};C.addEventListener("pointerup",J),C.addEventListener("pointercancel",J),C.addEventListener("click",X=>{z>8&&(X.stopImmediatePropagation(),z=0)},!0)}let Vo=0,Fh=0,Vr=0,Oh=null;function Tm(C,z,J){if(!Oh){let yt=new js;yt.environment=s.environment,yt.environmentIntensity=.5,yt.add(new bo("#fff","#d8c8b8",1.3));let an=new Eo("#fff3da",2.4);an.position.set(-3,5,6),yt.add(an),Oh={s:yt,cam:new kn(26,1,.1,50)}}let X=220,{s:j,cam:re}=Oh,le;if(C==="pot"){let yt=new xs({roughness:.38,clearcoat:.5,clearcoatRoughness:.3});yt.color.set(Ce(yt,z)),le=new cn(Y,yt),re.position.set(0,2.2,5.4),re.lookAt(0,.74,0)}else if(C==="shape"){let yt=mr();yt.set({kind:"leafy",mood:"ok",droop:0,pot:"#ee7b48",shape:z}),yt.empty(),le=yt.root;let an=z==="cup"?.2:0;re.position.set(an,2.1,z==="cup"?6.6:5.7),re.lookAt(an,.74,0)}else if(C==="kind"){let yt=mr();yt.set({kind:z,mood:"happy",droop:0,...J}),yt.frame(0,2,!1,-1),le=yt.root,re.position.set(0,3.1,10.6),re.lookAt(0,1.98,0)}else if(C==="skin"){let yt=mr();yt.set({kind:J||"leafy",mood:"happy",droop:0,pot:"#fff1de",skin:z}),yt.frame(0,2,!1,-1),le=yt.root,re.position.set(0,3.1,10.6),re.lookAt(0,2.15,0)}else if(C==="fx")le=gr[z](),le.userData.tick(1),le.visible=!0,re.position.set(0,2.9,7.6),re.lookAt(0,2.85,0);else if(C==="pet"||C==="decor"){let yt=Tn[z]();if(C==="pet"){yt.tap();for(let _e=0;_e<20;_e++)yt.tick(_e*.1,.1,!1)}else{z==="mush"&&yt.tap();for(let _e=0;_e<24;_e++)yt.tick(4+_e*.1,.1,!1)}le=yt.g;let an=C==="pet"?4.3:3.3;re.position.set(.25,1.2,an),re.lookAt(0,C==="pet"?.42:.5,0)}else if(C==="win"||C==="frame"){le=new we;let yt=Wa[C==="win"?z:"arch"].pts(),an=Th[C==="frame"?z:""],_e=new jn(Xa(yt,.3));_e.holes.push(new Ji(yt));let rt=a(an.color,{roughness:an.rough??.45,metalness:an.metal||0,map:an.candy?S||=_():null});l(new sr(_e,{depth:.3,bevelSize:.04,bevelThickness:.04,bevelSegments:2}),rt,le);let wn=l(new _s(new jn(yt)),new vn({color:"#8fd3f5"}),le),rs=l(c,new vn({color:"#8ccf7e"}),le,0,0,0);rs.visible=!1;let Zn=Wa[C==="win"?z:"arch"];Zn.bars&&(l(new An(.12,4.6,.1),rt,le,0,2.7,.1),Zn.bars==="cross"&&l(new An(4.6,.12,.1),rt,le,0,3,.1)),re.position.set(0,2.75,13.5),re.lookAt(0,2.75,0)}else if(C==="curtain")le=new we,T(z,le),re.position.set(0,2.75,14.5),re.lookAt(0,2.75,0);else{let yt=new Cn(3,3);yt.attributes.uv.array.forEach((an,_e,rt)=>{rt[_e]=an*1.7}),le=new cn(yt,a("#e2c3a6",{map:de(Su,z),roughness:.95})),re.position.set(0,0,4),re.lookAt(0,0,0)}j.add(le);let He=t.getPixelRatio(),Ut=t.getClearAlpha();t.setPixelRatio(1),t.setSize(X,X,!1),t.setClearAlpha(0),t.render(j,re);let fn=document.createElement("canvas");return fn.width=fn.height=X,fn.getContext("2d").drawImage(n,0,0),j.remove(le),t.shadowMap.needsUpdate=!0,t.setClearAlpha(Ut),t.setPixelRatio(He),rl(),al(0,Vr),fn}let Lu=C=>{Vo=requestAnimationFrame(Lu);let z=zi(.05,(C-Fh)/1e3||.016);Fh=C,Vr+=z,al(z,Vr)};return rl(),new ResizeObserver(rl).observe(n),{dance(C){Ho=C},photo:()=>new Promise(C=>{al(0,Vr),n.toBlob(C,"image/png")}),set:dm,thumb:Tm,near:Iu,touch:tn,poke:pm,water:sl,cheer:mm,nope:gm,bind:Em,info:t.info,inset(C,z){Tu=C,Eu=z},start(){Vo||(Fh=performance.now(),Vo=requestAnimationFrame(Lu))},stop(){cancelAnimationFrame(Vo),Vo=0},step(C){for(let z=0;z<C*30;z++)Vr+=1/30,al(1/30,Vr)}}}export{ub as createScene};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
