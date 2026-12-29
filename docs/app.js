var Vd=0,xh=1,Gd=2;var Mr=1,Hd=2,vs=3,Qi=0,en=1,_i=2,br=0,ys=1,Sh=2,Mh=3,bh=4,Wd=5;var wr=100,Xd=101,qd=102,$d=103,Yd=104,Zd=200,Jd=201,jd=202,Kd=203,wh=204,Eh=205,Qd=206,ef=207,tf=208,nf=209,rf=210,sf=211,af=212,of=213,lf=214,Fo=0,No=1,Uo=2,ss=3,Oo=4,Bo=5,ko=6,zo=7,hl=0,cf=1,hf=2,vi=0,Th=1,Ah=2,Ch=3,Rh=4,Ph=5,Ih=6,ma=7;var Lh=300,Ni=301,er=302,ga=303,_a=304,as=1e3,di=1001,Vo=1002,Ht=1003,ul=1004;var Dh=1005;var xn=1006,uf=1007;var Er=1008;var En=1009,Fh=1010,Nh=1011,xs=1012,dl=1013,Kn=1014,Dn=1015,Qn=1016,fl=1017,pl=1018,Tr=1020,Uh=35902,Oh=35899,Bh=1021,kh=1022,ei=1023,fi=1026,yi=1027,ml=1028,gl=1029,tr=1030,_l=1031;var vl=1033,va=33776,ya=33777,xa=33778,Sa=33779,yl=35840,xl=35841,Sl=35842,Ml=35843,bl=36196,wl=37492,El=37496,Tl=37488,Al=37489,Ma=37490,Cl=37491,Rl=37808,Pl=37809,Il=37810,Ll=37811,Dl=37812,Fl=37813,Nl=37814,Ul=37815,Ol=37816,Bl=37817,kl=37818,zl=37819,Vl=37820,Gl=37821,Hl=36492,Wl=36494,Xl=36495,ql=36283,$l=36284,ba=36285,Yl=36286;var Ws=2300,Go=2301,Lo=2302,uh=2303,dh=2400,fh=2401,ph=2402;var df=3200;var wa=0,ff=1,Ui="",Pn="srgb",Xs="srgb-linear",qs="linear",At="srgb";var Do=7680;var pf=519,mf=512,gf=513,_f=514,zh=515,vf=516,yf=517,Vh=518,Gh=519,xf=35044;var Hh="300 es",Bn=2e3,os=2001;function X0(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var q0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(q0.Float16Array=Float16Array);function $0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function $s(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Sf(){let i=$s("canvas");return i.style.display="block",i}var hd={},ls=null;function Wh(...i){let e="THREE."+i.shift();ls?ls("log",e,...i):console.log(e,...i)}function Mf(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function it(...i){i=Mf(i);let e="THREE."+i.shift();if(ls)ls("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function nt(...i){i=Mf(i);let e="THREE."+i.shift();if(ls)ls("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function kn(...i){let e=i.join(" ");e in hd||(hd[e]=!0,it(...i))}function bf(i,e,t){return new Promise(function(n,r){function a(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:n()}}setTimeout(a,t)})}var wf={[Fo]:Fo,[Uo]:ko,[Oo]:Oo,[ss]:Bo,[No]:No,[ko]:Uo,[zo]:zo,[Bo]:ss},pi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let a=0,l=r.length;a<l;a++)r[a].call(this,e);e.target=null}}},dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var zc=Math.PI/180,Ho=180/Math.PI;function Ea(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]+"-"+dn[e&255]+dn[e>>8&255]+"-"+dn[e>>16&15|64]+dn[e>>24&255]+"-"+dn[t&63|128]+dn[t>>8&255]+"-"+dn[t>>16&255]+dn[t>>24&255]+dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]).toLowerCase()}function lt(i,e,t){return Math.max(e,Math.min(t,i))}function Y0(i,e){return(i%e+e)%e}function Vc(i,e,t){return(1-t)*i+t*e}function Zl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Xh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Z0(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Xh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function J0(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Xh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var st=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),a=this.x-e.x,l=this.y-e.y;return this.x=a*n-l*r+e.x,this.y=a*r+l*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Sn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,a,l,h){let u=n[r+0],f=n[r+1],m=n[r+2],_=n[r+3],g=a[l+0],x=a[l+1],b=a[l+2],I=a[l+3];if(_!==I||u!==g||f!==x||m!==b){let M=u*g+f*x+m*b+_*I;M<0&&(g=-g,x=-x,b=-b,I=-I,M=-M);let S=1-h;if(M<.9995){let P=Math.acos(M),F=Math.sin(P);S=Math.sin(S*P)/F,h=Math.sin(h*P)/F,u=u*S+g*h,f=f*S+x*h,m=m*S+b*h,_=_*S+I*h}else{u=u*S+g*h,f=f*S+x*h,m=m*S+b*h,_=_*S+I*h;let P=1/Math.sqrt(u*u+f*f+m*m+_*_);u*=P,f*=P,m*=P,_*=P}}e[t]=u,e[t+1]=f,e[t+2]=m,e[t+3]=_}static multiplyQuaternionsFlat(e,t,n,r,a,l){let h=n[r],u=n[r+1],f=n[r+2],m=n[r+3],_=a[l],g=a[l+1],x=a[l+2],b=a[l+3];return e[t]=h*b+m*_+u*x-f*g,e[t+1]=u*b+m*g+f*_-h*x,e[t+2]=f*b+m*x+h*g-u*_,e[t+3]=m*b-h*_-u*g-f*x,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,a=e._z,l=e._order,h=Math.cos,u=Math.sin,f=h(n/2),m=h(r/2),_=h(a/2),g=u(n/2),x=u(r/2),b=u(a/2);switch(l){case"XYZ":this._x=g*m*_+f*x*b,this._y=f*x*_-g*m*b,this._z=f*m*b+g*x*_,this._w=f*m*_-g*x*b;break;case"YXZ":this._x=g*m*_+f*x*b,this._y=f*x*_-g*m*b,this._z=f*m*b-g*x*_,this._w=f*m*_+g*x*b;break;case"ZXY":this._x=g*m*_-f*x*b,this._y=f*x*_+g*m*b,this._z=f*m*b+g*x*_,this._w=f*m*_-g*x*b;break;case"ZYX":this._x=g*m*_-f*x*b,this._y=f*x*_+g*m*b,this._z=f*m*b-g*x*_,this._w=f*m*_+g*x*b;break;case"YZX":this._x=g*m*_+f*x*b,this._y=f*x*_+g*m*b,this._z=f*m*b-g*x*_,this._w=f*m*_-g*x*b;break;case"XZY":this._x=g*m*_-f*x*b,this._y=f*x*_-g*m*b,this._z=f*m*b+g*x*_,this._w=f*m*_+g*x*b;break;default:it("Quaternion: .setFromEuler() encountered an unknown order: "+l)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],a=t[8],l=t[1],h=t[5],u=t[9],f=t[2],m=t[6],_=t[10],g=n+h+_;if(g>0){let x=.5/Math.sqrt(g+1);this._w=.25/x,this._x=(m-u)*x,this._y=(a-f)*x,this._z=(l-r)*x}else if(n>h&&n>_){let x=2*Math.sqrt(1+n-h-_);this._w=(m-u)/x,this._x=.25*x,this._y=(r+l)/x,this._z=(a+f)/x}else if(h>_){let x=2*Math.sqrt(1+h-n-_);this._w=(a-f)/x,this._x=(r+l)/x,this._y=.25*x,this._z=(u+m)/x}else{let x=2*Math.sqrt(1+_-n-h);this._w=(l-r)/x,this._x=(a+f)/x,this._y=(u+m)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(lt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,a=e._z,l=e._w,h=t._x,u=t._y,f=t._z,m=t._w;return this._x=n*m+l*h+r*f-a*u,this._y=r*m+l*u+a*h-n*f,this._z=a*m+l*f+n*u-r*h,this._w=l*m-n*h-r*u-a*f,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,a=e._z,l=e._w,h=this.dot(e);h<0&&(n=-n,r=-r,a=-a,l=-l,h=-h);let u=1-t;if(h<.9995){let f=Math.acos(h),m=Math.sin(f);u=Math.sin(u*f)/m,t=Math.sin(t*f)/m,this._x=this._x*u+n*t,this._y=this._y*u+r*t,this._z=this._z*u+a*t,this._w=this._w*u+l*t,this._onChangeCallback()}else this._x=this._x*u+n*t,this._y=this._y*u+r*t,this._z=this._z*u+a*t,this._w=this._w*u+l*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Z=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ud.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ud.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*r,this.y=a[1]*t+a[4]*n+a[7]*r,this.z=a[2]*t+a[5]*n+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,a=e.elements,l=1/(a[3]*t+a[7]*n+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*r+a[12])*l,this.y=(a[1]*t+a[5]*n+a[9]*r+a[13])*l,this.z=(a[2]*t+a[6]*n+a[10]*r+a[14])*l,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,a=e.x,l=e.y,h=e.z,u=e.w,f=2*(l*r-h*n),m=2*(h*t-a*r),_=2*(a*n-l*t);return this.x=t+u*f+l*_-h*m,this.y=n+u*m+h*f-a*_,this.z=r+u*_+a*m-l*f,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r,this.y=a[1]*t+a[5]*n+a[9]*r,this.z=a[2]*t+a[6]*n+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,a=e.z,l=t.x,h=t.y,u=t.z;return this.x=r*u-a*h,this.y=a*l-n*u,this.z=n*h-r*l,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Gc.copy(this).projectOnVector(e),this.sub(Gc)}reflect(e){return this.sub(Gc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Gc=new Z,ud=new Sn,at=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,a,l,h,u,f){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,a,l,h,u,f)}set(e,t,n,r,a,l,h,u,f){let m=this.elements;return m[0]=e,m[1]=r,m[2]=h,m[3]=t,m[4]=a,m[5]=u,m[6]=n,m[7]=l,m[8]=f,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,a=this.elements,l=n[0],h=n[3],u=n[6],f=n[1],m=n[4],_=n[7],g=n[2],x=n[5],b=n[8],I=r[0],M=r[3],S=r[6],P=r[1],F=r[4],D=r[7],B=r[2],L=r[5],v=r[8];return a[0]=l*I+h*P+u*B,a[3]=l*M+h*F+u*L,a[6]=l*S+h*D+u*v,a[1]=f*I+m*P+_*B,a[4]=f*M+m*F+_*L,a[7]=f*S+m*D+_*v,a[2]=g*I+x*P+b*B,a[5]=g*M+x*F+b*L,a[8]=g*S+x*D+b*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],l=e[4],h=e[5],u=e[6],f=e[7],m=e[8];return t*l*m-t*h*f-n*a*m+n*h*u+r*a*f-r*l*u}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],l=e[4],h=e[5],u=e[6],f=e[7],m=e[8],_=m*l-h*f,g=h*u-m*a,x=f*a-l*u,b=t*_+n*g+r*x;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);let I=1/b;return e[0]=_*I,e[1]=(r*f-m*n)*I,e[2]=(h*n-r*l)*I,e[3]=g*I,e[4]=(m*t-r*u)*I,e[5]=(r*a-h*t)*I,e[6]=x*I,e[7]=(n*u-f*t)*I,e[8]=(l*t-n*a)*I,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,a,l,h){let u=Math.cos(a),f=Math.sin(a);return this.set(n*u,n*f,-n*(u*l+f*h)+l+e,-r*f,r*u,-r*(-f*l+u*h)+h+t,0,0,1),this}scale(e,t){return kn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Hc.makeScale(e,t)),this}rotate(e){return kn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Hc.makeRotation(-e)),this}translate(e,t){return kn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Hc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Hc=new at,dd=new at().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fd=new at().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function j0(){let i={enabled:!0,workingColorSpace:Xs,spaces:{},convert:function(r,a,l){return this.enabled===!1||a===l||!a||!l||(this.spaces[a].transfer===At&&(r.r=Li(r.r),r.g=Li(r.g),r.b=Li(r.b)),this.spaces[a].primaries!==this.spaces[l].primaries&&(r.applyMatrix3(this.spaces[a].toXYZ),r.applyMatrix3(this.spaces[l].fromXYZ)),this.spaces[l].transfer===At&&(r.r=rs(r.r),r.g=rs(r.g),r.b=rs(r.b))),r},workingToColorSpace:function(r,a){return this.convert(r,this.workingColorSpace,a)},colorSpaceToWorking:function(r,a){return this.convert(r,a,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ui?qs:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,a=this.workingColorSpace){return r.fromArray(this.spaces[a].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,a,l){return r.copy(this.spaces[l].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Xs]:{primaries:e,whitePoint:n,transfer:qs,toXYZ:dd,fromXYZ:fd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Pn},outputColorSpaceConfig:{drawingBufferColorSpace:Pn}},[Pn]:{primaries:e,whitePoint:n,transfer:At,toXYZ:dd,fromXYZ:fd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Pn}}}),i}var _t=j0();function Li(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function rs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Gr,Wo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Gr===void 0&&(Gr=$s("canvas")),Gr.width=e.width,Gr.height=e.height;let r=Gr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Gr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=$s("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),a=r.data;for(let l=0;l<a.length;l++)a[l]=Li(a[l]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Li(t[n]/255)*255):t[n]=Li(t[n]);return{data:t,width:e.width,height:e.height}}else return it("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},K0=0,cs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:K0++}),this.uuid=Ea(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let l=0,h=r.length;l<h;l++)r[l].isDataTexture?a.push(Wc(r[l].image)):a.push(Wc(r[l]))}else a=Wc(r);n.url=a}return t||(e.images[this.uuid]=n),n}};function Wc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Wo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(it("Texture: Unable to serialize Texture."),{})}var Q0=0,Xc=new Z,Mn=class i extends pi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=di,r=di,a=xn,l=Er,h=ei,u=En,f=i.DEFAULT_ANISOTROPY,m=Ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Q0++}),this.uuid=Ea(),this.name="",this.source=new cs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=a,this.minFilter=l,this.anisotropy=f,this.format=h,this.internalFormat=null,this.type=u,this.offset=new st(0,0),this.repeat=new st(1,1),this.center=new st(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Xc).x}get height(){return this.source.getSize(Xc).y}get depth(){return this.source.getSize(Xc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){it(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){it(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Lh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case as:e.x=e.x-Math.floor(e.x);break;case di:e.x=e.x<0?0:1;break;case Vo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case as:e.y=e.y-Math.floor(e.y);break;case di:e.y=e.y<0?0:1;break;case Vo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Mn.DEFAULT_IMAGE=null;Mn.DEFAULT_MAPPING=Lh;Mn.DEFAULT_ANISOTROPY=1;var kt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,a=this.w,l=e.elements;return this.x=l[0]*t+l[4]*n+l[8]*r+l[12]*a,this.y=l[1]*t+l[5]*n+l[9]*r+l[13]*a,this.z=l[2]*t+l[6]*n+l[10]*r+l[14]*a,this.w=l[3]*t+l[7]*n+l[11]*r+l[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=lt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,a,u=e.elements,f=u[0],m=u[4],_=u[8],g=u[1],x=u[5],b=u[9],I=u[2],M=u[6],S=u[10];if(Math.abs(m-g)<.01&&Math.abs(_-I)<.01&&Math.abs(b-M)<.01){if(Math.abs(m+g)<.1&&Math.abs(_+I)<.1&&Math.abs(b+M)<.1&&Math.abs(f+x+S-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let F=(f+1)/2,D=(x+1)/2,B=(S+1)/2,L=(m+g)/4,v=(_+I)/4,w=(b+M)/4;return F>D&&F>B?F<.01?(n=0,r=.707106781,a=.707106781):(n=Math.sqrt(F),r=L/n,a=v/n):D>B?D<.01?(n=.707106781,r=0,a=.707106781):(r=Math.sqrt(D),n=L/r,a=w/r):B<.01?(n=.707106781,r=.707106781,a=0):(a=Math.sqrt(B),n=v/a,r=w/a),this.set(n,r,a,t),this}let P=Math.sqrt((M-b)*(M-b)+(_-I)*(_-I)+(g-m)*(g-m));return Math.abs(P)<.001&&(P=1),this.x=(M-b)/P,this.y=(_-I)/P,this.z=(g-m)/P,this.w=Math.acos((f+x+S-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this.w=lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this.w=lt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Xo=class extends pi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new kt(0,0,e,t),this.scissorTest=!1,this.viewport=new kt(0,0,e,t),this.textures=[];let r=n.count;for(let a=0;a<r;a++)this.textures[a]=new Mn({width:e,height:t,depth:n.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:xn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let a=0,l=this.textures.length;a<l;a++){let h=this.textures[a],u=h.images?h.images[0]:h.image;u.width=e,u.height=t,u.depth=n,h.isData3DTexture!==!0&&(h.isArrayTexture=u.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new cs(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},In=class extends Xo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ys=class extends Mn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var qo=class extends Mn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ct=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,a,l,h,u,f,m,_,g,x,b,I,M){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,a,l,h,u,f,m,_,g,x,b,I,M)}set(e,t,n,r,a,l,h,u,f,m,_,g,x,b,I,M){let S=this.elements;return S[0]=e,S[4]=t,S[8]=n,S[12]=r,S[1]=a,S[5]=l,S[9]=h,S[13]=u,S[2]=f,S[6]=m,S[10]=_,S[14]=g,S[3]=x,S[7]=b,S[11]=I,S[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Hr.setFromMatrixColumn(e,0).length(),a=1/Hr.setFromMatrixColumn(e,1).length(),l=1/Hr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*l,t[9]=n[9]*l,t[10]=n[10]*l,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,a=e.z,l=Math.cos(n),h=Math.sin(n),u=Math.cos(r),f=Math.sin(r),m=Math.cos(a),_=Math.sin(a);if(e.order==="XYZ"){let g=l*m,x=l*_,b=h*m,I=h*_;t[0]=u*m,t[4]=-u*_,t[8]=f,t[1]=x+b*f,t[5]=g-I*f,t[9]=-h*u,t[2]=I-g*f,t[6]=b+x*f,t[10]=l*u}else if(e.order==="YXZ"){let g=u*m,x=u*_,b=f*m,I=f*_;t[0]=g+I*h,t[4]=b*h-x,t[8]=l*f,t[1]=l*_,t[5]=l*m,t[9]=-h,t[2]=x*h-b,t[6]=I+g*h,t[10]=l*u}else if(e.order==="ZXY"){let g=u*m,x=u*_,b=f*m,I=f*_;t[0]=g-I*h,t[4]=-l*_,t[8]=b+x*h,t[1]=x+b*h,t[5]=l*m,t[9]=I-g*h,t[2]=-l*f,t[6]=h,t[10]=l*u}else if(e.order==="ZYX"){let g=l*m,x=l*_,b=h*m,I=h*_;t[0]=u*m,t[4]=b*f-x,t[8]=g*f+I,t[1]=u*_,t[5]=I*f+g,t[9]=x*f-b,t[2]=-f,t[6]=h*u,t[10]=l*u}else if(e.order==="YZX"){let g=l*u,x=l*f,b=h*u,I=h*f;t[0]=u*m,t[4]=I-g*_,t[8]=b*_+x,t[1]=_,t[5]=l*m,t[9]=-h*m,t[2]=-f*m,t[6]=x*_+b,t[10]=g-I*_}else if(e.order==="XZY"){let g=l*u,x=l*f,b=h*u,I=h*f;t[0]=u*m,t[4]=-_,t[8]=f*m,t[1]=g*_+I,t[5]=l*m,t[9]=x*_-b,t[2]=b*_-x,t[6]=h*m,t[10]=I*_+g}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ev,e,tv)}lookAt(e,t,n){let r=this.elements;return Cn.subVectors(e,t),Cn.lengthSq()===0&&(Cn.z=1),Cn.normalize(),Hi.crossVectors(n,Cn),Hi.lengthSq()===0&&(Math.abs(n.z)===1?Cn.x+=1e-4:Cn.z+=1e-4,Cn.normalize(),Hi.crossVectors(n,Cn)),Hi.normalize(),ro.crossVectors(Cn,Hi),r[0]=Hi.x,r[4]=ro.x,r[8]=Cn.x,r[1]=Hi.y,r[5]=ro.y,r[9]=Cn.y,r[2]=Hi.z,r[6]=ro.z,r[10]=Cn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,a=this.elements,l=n[0],h=n[4],u=n[8],f=n[12],m=n[1],_=n[5],g=n[9],x=n[13],b=n[2],I=n[6],M=n[10],S=n[14],P=n[3],F=n[7],D=n[11],B=n[15],L=r[0],v=r[4],w=r[8],z=r[12],k=r[1],H=r[5],N=r[9],W=r[13],K=r[2],ie=r[6],ue=r[10],j=r[14],pe=r[3],se=r[7],me=r[11],Ne=r[15];return a[0]=l*L+h*k+u*K+f*pe,a[4]=l*v+h*H+u*ie+f*se,a[8]=l*w+h*N+u*ue+f*me,a[12]=l*z+h*W+u*j+f*Ne,a[1]=m*L+_*k+g*K+x*pe,a[5]=m*v+_*H+g*ie+x*se,a[9]=m*w+_*N+g*ue+x*me,a[13]=m*z+_*W+g*j+x*Ne,a[2]=b*L+I*k+M*K+S*pe,a[6]=b*v+I*H+M*ie+S*se,a[10]=b*w+I*N+M*ue+S*me,a[14]=b*z+I*W+M*j+S*Ne,a[3]=P*L+F*k+D*K+B*pe,a[7]=P*v+F*H+D*ie+B*se,a[11]=P*w+F*N+D*ue+B*me,a[15]=P*z+F*W+D*j+B*Ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],a=e[12],l=e[1],h=e[5],u=e[9],f=e[13],m=e[2],_=e[6],g=e[10],x=e[14],b=e[3],I=e[7],M=e[11],S=e[15],P=u*x-f*g,F=h*x-f*_,D=h*g-u*_,B=l*x-f*m,L=l*g-u*m,v=l*_-h*m;return t*(I*P-M*F+S*D)-n*(b*P-M*B+S*L)+r*(b*F-I*B+S*v)-a*(b*D-I*L+M*v)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],a=e[1],l=e[5],h=e[9],u=e[2],f=e[6],m=e[10];return t*(l*m-h*f)-n*(a*m-h*u)+r*(a*f-l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],l=e[4],h=e[5],u=e[6],f=e[7],m=e[8],_=e[9],g=e[10],x=e[11],b=e[12],I=e[13],M=e[14],S=e[15],P=t*h-n*l,F=t*u-r*l,D=t*f-a*l,B=n*u-r*h,L=n*f-a*h,v=r*f-a*u,w=m*I-_*b,z=m*M-g*b,k=m*S-x*b,H=_*M-g*I,N=_*S-x*I,W=g*S-x*M,K=P*W-F*N+D*H+B*k-L*z+v*w;if(K===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let ie=1/K;return e[0]=(h*W-u*N+f*H)*ie,e[1]=(r*N-n*W-a*H)*ie,e[2]=(I*v-M*L+S*B)*ie,e[3]=(g*L-_*v-x*B)*ie,e[4]=(u*k-l*W-f*z)*ie,e[5]=(t*W-r*k+a*z)*ie,e[6]=(M*D-b*v-S*F)*ie,e[7]=(m*v-g*D+x*F)*ie,e[8]=(l*N-h*k+f*w)*ie,e[9]=(n*k-t*N-a*w)*ie,e[10]=(b*L-I*D+S*P)*ie,e[11]=(_*D-m*L-x*P)*ie,e[12]=(h*z-l*H-u*w)*ie,e[13]=(t*H-n*z+r*w)*ie,e[14]=(I*F-b*B-M*P)*ie,e[15]=(m*B-_*F+g*P)*ie,this}scale(e){let t=this.elements,n=e.x,r=e.y,a=e.z;return t[0]*=n,t[4]*=r,t[8]*=a,t[1]*=n,t[5]*=r,t[9]*=a,t[2]*=n,t[6]*=r,t[10]*=a,t[3]*=n,t[7]*=r,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),a=1-n,l=e.x,h=e.y,u=e.z,f=a*l,m=a*h;return this.set(f*l+n,f*h-r*u,f*u+r*h,0,f*h+r*u,m*h+n,m*u-r*l,0,f*u-r*h,m*u+r*l,a*u*u+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,a,l){return this.set(1,n,a,0,e,1,l,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,a=t._x,l=t._y,h=t._z,u=t._w,f=a+a,m=l+l,_=h+h,g=a*f,x=a*m,b=a*_,I=l*m,M=l*_,S=h*_,P=u*f,F=u*m,D=u*_,B=n.x,L=n.y,v=n.z;return r[0]=(1-(I+S))*B,r[1]=(x+D)*B,r[2]=(b-F)*B,r[3]=0,r[4]=(x-D)*L,r[5]=(1-(g+S))*L,r[6]=(M+P)*L,r[7]=0,r[8]=(b+F)*v,r[9]=(M-P)*v,r[10]=(1-(g+I))*v,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let a=this.determinantAffine();if(a===0)return n.set(1,1,1),t.identity(),this;let l=Hr.set(r[0],r[1],r[2]).length(),h=Hr.set(r[4],r[5],r[6]).length(),u=Hr.set(r[8],r[9],r[10]).length();a<0&&(l=-l),qn.copy(this);let f=1/l,m=1/h,_=1/u;return qn.elements[0]*=f,qn.elements[1]*=f,qn.elements[2]*=f,qn.elements[4]*=m,qn.elements[5]*=m,qn.elements[6]*=m,qn.elements[8]*=_,qn.elements[9]*=_,qn.elements[10]*=_,t.setFromRotationMatrix(qn),n.x=l,n.y=h,n.z=u,this}makePerspective(e,t,n,r,a,l,h=Bn,u=!1){let f=this.elements,m=2*a/(t-e),_=2*a/(n-r),g=(t+e)/(t-e),x=(n+r)/(n-r),b,I;if(u)b=a/(l-a),I=l*a/(l-a);else if(h===Bn)b=-(l+a)/(l-a),I=-2*l*a/(l-a);else if(h===os)b=-l/(l-a),I=-l*a/(l-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return f[0]=m,f[4]=0,f[8]=g,f[12]=0,f[1]=0,f[5]=_,f[9]=x,f[13]=0,f[2]=0,f[6]=0,f[10]=b,f[14]=I,f[3]=0,f[7]=0,f[11]=-1,f[15]=0,this}makeOrthographic(e,t,n,r,a,l,h=Bn,u=!1){let f=this.elements,m=2/(t-e),_=2/(n-r),g=-(t+e)/(t-e),x=-(n+r)/(n-r),b,I;if(u)b=1/(l-a),I=l/(l-a);else if(h===Bn)b=-2/(l-a),I=-(l+a)/(l-a);else if(h===os)b=-1/(l-a),I=-a/(l-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return f[0]=m,f[4]=0,f[8]=0,f[12]=g,f[1]=0,f[5]=_,f[9]=0,f[13]=x,f[2]=0,f[6]=0,f[10]=b,f[14]=I,f[3]=0,f[7]=0,f[11]=0,f[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Hr=new Z,qn=new Ct,ev=new Z(0,0,0),tv=new Z(1,1,1),Hi=new Z,ro=new Z,Cn=new Z,pd=new Ct,md=new Sn,zn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,a=r[0],l=r[4],h=r[8],u=r[1],f=r[5],m=r[9],_=r[2],g=r[6],x=r[10];switch(t){case"XYZ":this._y=Math.asin(lt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-m,x),this._z=Math.atan2(-l,a)):(this._x=Math.atan2(g,f),this._z=0);break;case"YXZ":this._x=Math.asin(-lt(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(h,x),this._z=Math.atan2(u,f)):(this._y=Math.atan2(-_,a),this._z=0);break;case"ZXY":this._x=Math.asin(lt(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-_,x),this._z=Math.atan2(-l,f)):(this._y=0,this._z=Math.atan2(u,a));break;case"ZYX":this._y=Math.asin(-lt(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(g,x),this._z=Math.atan2(u,a)):(this._x=0,this._z=Math.atan2(-l,f));break;case"YZX":this._z=Math.asin(lt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-m,f),this._y=Math.atan2(-_,a)):(this._x=0,this._y=Math.atan2(h,x));break;case"XZY":this._z=Math.asin(-lt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(g,f),this._y=Math.atan2(h,a)):(this._x=Math.atan2(-m,x),this._y=0);break;default:it("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return pd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(pd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return md.setFromEuler(this),this.setFromQuaternion(md,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};zn.DEFAULT_ORDER="XYZ";var hs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},nv=0,gd=new Z,Wr=new Sn,Ai=new Ct,so=new Z,Bs=new Z,iv=new Z,rv=new Sn,_d=new Z(1,0,0),vd=new Z(0,1,0),yd=new Z(0,0,1),xd={type:"added"},sv={type:"removed"},Xr={type:"childadded",child:null},qc={type:"childremoved",child:null},$c=!0,Yc=!0,mn=class i extends pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:nv++}),this.uuid=Ea(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new Z,t=new zn,n=new Sn,r=new Z(1,1,1);function a(){n.setFromEuler(t,!1)}function l(){t.setFromQuaternion(n,void 0,!1)}t._onChange(a),n._onChange(l),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ct},normalMatrix:{value:new at}}),this.matrix=new Ct,this.matrixWorld=new Ct,this.matrixAutoUpdate=$c,this.matrixWorldAutoUpdate=Yc,this.matrixWorldNeedsUpdate=!1,this.layers=new hs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Wr.setFromAxisAngle(e,t),this.quaternion.multiply(Wr),this}rotateOnWorldAxis(e,t){return Wr.setFromAxisAngle(e,t),this.quaternion.premultiply(Wr),this}rotateX(e){return this.rotateOnAxis(_d,e)}rotateY(e){return this.rotateOnAxis(vd,e)}rotateZ(e){return this.rotateOnAxis(yd,e)}translateOnAxis(e,t){return gd.copy(e).applyQuaternion(this.quaternion),this.position.add(gd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(_d,e)}translateY(e){return this.translateOnAxis(vd,e)}translateZ(e){return this.translateOnAxis(yd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ai.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?so.copy(e):so.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Bs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ai.lookAt(Bs,so,this.up):Ai.lookAt(so,Bs,this.up),this.quaternion.setFromRotationMatrix(Ai),r&&(Ai.extractRotation(r.matrixWorld),Wr.setFromRotationMatrix(Ai),this.quaternion.premultiply(Wr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(nt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(xd),Xr.child=e,this.dispatchEvent(Xr),Xr.child=null):nt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(sv),qc.child=e,this.dispatchEvent(qc),qc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ai.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ai.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ai),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(xd),Xr.child=e,this.dispatchEvent(Xr),Xr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let l=this.children[n].getObjectByProperty(e,t);if(l!==void 0)return l}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bs,e,iv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bs,rv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*n-a[8]*r,a[13]+=n-a[1]*t-a[5]*n-a[9]*r,a[14]+=r-a[2]*t-a[6]*n-a[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let a=this.children;for(let l=0,h=a.length;l<h;l++)a[l].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(h=>({...h,boundingBox:h.boundingBox?h.boundingBox.toJSON():void 0,boundingSphere:h.boundingSphere?h.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(h=>({...h})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function a(h,u){return h[u.uuid]===void 0&&(h[u.uuid]=u.toJSON(e)),u.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);let h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){let u=h.shapes;if(Array.isArray(u))for(let f=0,m=u.length;f<m;f++){let _=u[f];a(e.shapes,_)}else a(e.shapes,u)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let h=[];for(let u=0,f=this.material.length;u<f;u++)h.push(a(e.materials,this.material[u]));r.material=h}else r.material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let h=0;h<this.children.length;h++)r.children.push(this.children[h].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let h=0;h<this.animations.length;h++){let u=this.animations[h];r.animations.push(a(e.animations,u))}}if(t){let h=l(e.geometries),u=l(e.materials),f=l(e.textures),m=l(e.images),_=l(e.shapes),g=l(e.skeletons),x=l(e.animations),b=l(e.nodes);h.length>0&&(n.geometries=h),u.length>0&&(n.materials=u),f.length>0&&(n.textures=f),m.length>0&&(n.images=m),_.length>0&&(n.shapes=_),g.length>0&&(n.skeletons=g),x.length>0&&(n.animations=x),b.length>0&&(n.nodes=b)}return n.object=r,n;function l(h){let u=[];for(let f in h){let m=h[f];delete m.metadata,u.push(m)}return u}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return kn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),$c}static set DEFAULT_MATRIX_AUTO_UPDATE(e){kn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),$c=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return kn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Yc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){kn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Yc=e}};mn.DEFAULT_UP=new Z(0,1,0);var Jn=class extends mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},av={type:"move"},us=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Jn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Jn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Jn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,a=null,l=null,h=this._targetRay,u=this._grip,f=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(f&&e.hand){l=!0;for(let I of e.hand.values()){let M=t.getJointPose(I,n),S=this._getHandJoint(f,I);M!==null&&(S.matrix.fromArray(M.transform.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale),S.matrixWorldNeedsUpdate=!0,S.jointRadius=M.radius),S.visible=M!==null}let m=f.joints["index-finger-tip"],_=f.joints["thumb-tip"],g=m.position.distanceTo(_.position),x=.02,b=.005;f.inputState.pinching&&g>x+b?(f.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!f.inputState.pinching&&g<=x-b&&(f.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else u!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,n),a!==null&&(u.matrix.fromArray(a.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,a.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(a.linearVelocity)):u.hasLinearVelocity=!1,a.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(a.angularVelocity)):u.hasAngularVelocity=!1,u.eventsEnabled&&u.dispatchEvent({type:"gripUpdated",data:e,target:this})));h!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&a!==null&&(r=a),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(av)))}return h!==null&&(h.visible=r!==null),u!==null&&(u.visible=a!==null),f!==null&&(f.visible=l!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Jn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ef={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$n={h:0,s:0,l:0},pr={h:0,s:0,l:0};function Zc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Qe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Pn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,_t.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=_t.workingColorSpace){return this.r=e,this.g=t,this.b=n,_t.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=_t.workingColorSpace){if(e=Y0(e,1),t=lt(t,0,1),n=lt(n,0,1),t===0)this.r=this.g=this.b=n;else{let a=n<=.5?n*(1+t):n+t-n*t,l=2*n-a;this.r=Zc(l,a,e+1/3),this.g=Zc(l,a,e),this.b=Zc(l,a,e-1/3)}return _t.colorSpaceToWorking(this,r),this}setStyle(e,t=Pn){function n(a){a!==void 0&&parseFloat(a)<1&&it("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,l=r[1],h=r[2];switch(l){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return n(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:it("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],l=a.length;if(l===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(l===6)return this.setHex(parseInt(a,16),t);it("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Pn){let n=Ef[e.toLowerCase()];return n!==void 0?this.setHex(n,t):it("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Li(e.r),this.g=Li(e.g),this.b=Li(e.b),this}copyLinearToSRGB(e){return this.r=rs(e.r),this.g=rs(e.g),this.b=rs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Pn){return _t.workingToColorSpace(fn.copy(this),e),Math.round(lt(fn.r*255,0,255))*65536+Math.round(lt(fn.g*255,0,255))*256+Math.round(lt(fn.b*255,0,255))}getHexString(e=Pn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=_t.workingColorSpace){_t.workingToColorSpace(fn.copy(this),t);let n=fn.r,r=fn.g,a=fn.b,l=Math.max(n,r,a),h=Math.min(n,r,a),u,f,m=(h+l)/2;if(h===l)u=0,f=0;else{let _=l-h;switch(f=m<=.5?_/(l+h):_/(2-l-h),l){case n:u=(r-a)/_+(r<a?6:0);break;case r:u=(a-n)/_+2;break;case a:u=(n-r)/_+4;break}u/=6}return e.h=u,e.s=f,e.l=m,e}getRGB(e,t=_t.workingColorSpace){return _t.workingToColorSpace(fn.copy(this),t),e.r=fn.r,e.g=fn.g,e.b=fn.b,e}getStyle(e=Pn){_t.workingToColorSpace(fn.copy(this),e);let t=fn.r,n=fn.g,r=fn.b;return e!==Pn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL($n),this.setHSL($n.h+e,$n.s+t,$n.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL($n),e.getHSL(pr),$n.s===0&&($n.h=pr.h),pr.s===0&&(pr.h=$n.h);let n=Vc($n.h,pr.h,t),r=Vc($n.s,pr.s,t),a=Vc($n.l,pr.l,t);return this.setHSL(n,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*r,this.g=a[1]*t+a[4]*n+a[7]*r,this.b=a[2]*t+a[5]*n+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fn=new Qe;Qe.NAMES=Ef;var Zs=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Qe(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},yr=class extends mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zn,this.environmentIntensity=1,this.environmentRotation=new zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Yn=new Z,Ci=new Z,Jc=new Z,Ri=new Z,qr=new Z,$r=new Z,Sd=new Z,jc=new Z,Kc=new Z,Qc=new Z,eh=new kt,th=new kt,nh=new kt,xr=class i{constructor(e=new Z,t=new Z,n=new Z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Yn.subVectors(e,t),r.cross(Yn);let a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,t,n,r,a){Yn.subVectors(r,t),Ci.subVectors(n,t),Jc.subVectors(e,t);let l=Yn.dot(Yn),h=Yn.dot(Ci),u=Yn.dot(Jc),f=Ci.dot(Ci),m=Ci.dot(Jc),_=l*f-h*h;if(_===0)return a.set(0,0,0),null;let g=1/_,x=(f*u-h*m)*g,b=(l*m-h*u)*g;return a.set(1-x-b,b,x)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Ri)===null?!1:Ri.x>=0&&Ri.y>=0&&Ri.x+Ri.y<=1}static getInterpolation(e,t,n,r,a,l,h,u){return this.getBarycoord(e,t,n,r,Ri)===null?(u.x=0,u.y=0,"z"in u&&(u.z=0),"w"in u&&(u.w=0),null):(u.setScalar(0),u.addScaledVector(a,Ri.x),u.addScaledVector(l,Ri.y),u.addScaledVector(h,Ri.z),u)}static getInterpolatedAttribute(e,t,n,r,a,l){return eh.setScalar(0),th.setScalar(0),nh.setScalar(0),eh.fromBufferAttribute(e,t),th.fromBufferAttribute(e,n),nh.fromBufferAttribute(e,r),l.setScalar(0),l.addScaledVector(eh,a.x),l.addScaledVector(th,a.y),l.addScaledVector(nh,a.z),l}static isFrontFacing(e,t,n,r){return Yn.subVectors(n,t),Ci.subVectors(e,t),Yn.cross(Ci).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Yn.subVectors(this.c,this.b),Ci.subVectors(this.a,this.b),Yn.cross(Ci).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,a){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,a)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,a=this.c,l,h;qr.subVectors(r,n),$r.subVectors(a,n),jc.subVectors(e,n);let u=qr.dot(jc),f=$r.dot(jc);if(u<=0&&f<=0)return t.copy(n);Kc.subVectors(e,r);let m=qr.dot(Kc),_=$r.dot(Kc);if(m>=0&&_<=m)return t.copy(r);let g=u*_-m*f;if(g<=0&&u>=0&&m<=0&&u-m>0)return l=u/(u-m),t.copy(n).addScaledVector(qr,l);Qc.subVectors(e,a);let x=qr.dot(Qc),b=$r.dot(Qc);if(b>=0&&x<=b)return t.copy(a);let I=x*f-u*b;if(I<=0&&f>=0&&b<=0)return h=f/(f-b),t.copy(n).addScaledVector($r,h);let M=m*b-x*_;if(M<=0&&_-m>=0&&x-b>=0)return Sd.subVectors(a,r),h=(_-m)/(_-m+(x-b)),t.copy(r).addScaledVector(Sd,h);let S=1/(M+I+g);return l=I*S,h=g*S,t.copy(n).addScaledVector(qr,l).addScaledVector($r,h)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},mi=class{constructor(e=new Z(1/0,1/0,1/0),t=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Zn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Zn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Zn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let a=n.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let l=0,h=a.count;l<h;l++)e.isMesh===!0?e.getVertexPosition(l,Zn):Zn.fromBufferAttribute(a,l),Zn.applyMatrix4(e.matrixWorld),this.expandByPoint(Zn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ao.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ao.copy(n.boundingBox)),ao.applyMatrix4(e.matrixWorld),this.union(ao)}let r=e.children;for(let a=0,l=r.length;a<l;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Zn),Zn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ks),oo.subVectors(this.max,ks),Yr.subVectors(e.a,ks),Zr.subVectors(e.b,ks),Jr.subVectors(e.c,ks),!ih(ov,Yr,Zr,Jr,oo)))return!1;Wi.subVectors(Zr,Yr),Xi.subVectors(Jr,Zr),mr.subVectors(Yr,Jr);let t=[0,-Wi.z,Wi.y,0,-Xi.z,Xi.y,0,-mr.z,mr.y,Wi.z,0,-Wi.x,Xi.z,0,-Xi.x,mr.z,0,-mr.x,-Wi.y,Wi.x,0,-Xi.y,Xi.x,0,-mr.y,mr.x,0];return ih(t,Yr,Zr,Jr,oo)?(lo.crossVectors(Wi,Xi),t=[lo.x,lo.y,lo.z],ih(t,Yr,Zr,Jr,oo)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Zn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Zn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Pi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Pi=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],Zn=new Z,ao=new mi,Yr=new Z,Zr=new Z,Jr=new Z,Wi=new Z,Xi=new Z,mr=new Z,ks=new Z,oo=new Z,lo=new Z,gr=new Z,ov=[1,0,0,0,1,0,0,0,1];function ih(i,e,t,n,r){for(let a=0,l=i.length-3;a<=l;a+=3){gr.fromArray(i,a);let h=r.x*Math.abs(gr.x)+r.y*Math.abs(gr.y)+r.z*Math.abs(gr.z),u=e.dot(gr),f=t.dot(gr),m=n.dot(gr);if(Math.max(-Math.max(u,f,m),Math.min(u,f,m))>h)return!1}return!0}var Kt=new Z,co=new st,lv=0,jn=class extends pi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:lv++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=xf,this.updateRanges=[],this.gpuType=Dn,this.version=0,this._normalizationScale=e!==void 0?Xh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)co.fromBufferAttribute(this,t),co.applyMatrix3(e),this.setXY(t,co.x,co.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix3(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Z0(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):J0(e,this.array)}};var Js=class extends jn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var js=class extends jn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Nt=class extends jn{constructor(e,t,n){super(new Float32Array(e),t,n)}},cv=new mi,zs=new Z,rh=new Z,$i=class{constructor(e=new Z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):cv.setFromPoints(e).getCenter(n);let r=0;for(let a=0,l=e.length;a<l;a++)r=Math.max(r,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;zs.subVectors(e,this.center);let t=zs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(zs,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(rh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(zs.copy(e.center).add(rh)),this.expandByPoint(zs.copy(e.center).sub(rh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},hv=0,On=new Ct,sh=new mn,jr=new Z,Rn=new mi,Vs=new mi,hi=new Z,ho=new Z,uo=new Z,cn=class i extends pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hv++}),this.uuid=Ea(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(X0(e)?js:Js)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let a=new at().getNormalMatrix(e);n.applyNormalMatrix(a),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return On.makeRotationFromQuaternion(e),this.applyMatrix4(On),this}rotateX(e){return On.makeRotationX(e),this.applyMatrix4(On),this}rotateY(e){return On.makeRotationY(e),this.applyMatrix4(On),this}rotateZ(e){return On.makeRotationZ(e),this.applyMatrix4(On),this}translate(e,t,n){return On.makeTranslation(e,t,n),this.applyMatrix4(On),this}scale(e,t,n){return On.makeScale(e,t,n),this.applyMatrix4(On),this}lookAt(e){return sh.lookAt(e),sh.updateMatrix(),this.applyMatrix4(sh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(jr).negate(),this.translate(jr.x,jr.y,jr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,a=e.length;r<a;r++){let l=e[r];n.push(l.x,l.y,l.z||0)}this.setAttribute("position",new Nt(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let a=e[r];t.setXYZ(r,a.x,a.y,a.z||0)}e.length>t.count&&it("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let a=t[n];Rn.setFromBufferAttribute(a),this.morphTargetsRelative?(ho.addVectors(this.boundingBox.min,Rn.min),uo.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(ho),this.boundingBox.expandByPoint(uo)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&nt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $i);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(e){let n=this.boundingSphere.center;if(Rn.setFromBufferAttribute(e),t)for(let a=0,l=t.length;a<l;a++){let h=t[a];Vs.setFromBufferAttribute(h),this.morphTargetsRelative?(ho.addVectors(Rn.min,Vs.min),uo.addVectors(Rn.max,Vs.max),Rn.expandByPoint(ho),Rn.expandByPoint(uo)):(Rn.expandByPoint(Vs.min),Rn.expandByPoint(Vs.max))}Rn.getCenter(n);let r=0;for(let a=0,l=e.count;a<l;a++)hi.fromBufferAttribute(e,a),r=Math.max(r,n.distanceToSquared(hi));if(t)for(let a=0,l=t.length;a<l;a++){let h=t[a],u=this.morphTargetsRelative;for(let f=0,m=h.count;f<m;f++)hi.fromBufferAttribute(h,f),u&&(jr.fromBufferAttribute(e,f),hi.add(jr)),r=Math.max(r,n.distanceToSquared(hi))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&nt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){nt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,a=t.uv,l=this.getAttribute("tangent");(l===void 0||l.count!==n.count)&&(l=new jn(new Float32Array(4*n.count),4),this.setAttribute("tangent",l));let h=[],u=[],f=new Uint8Array(n.count);for(let z=0;z<n.count;z++)h[z]=new Z,u[z]=new Z;let m=new Z,_=new Z,g=new Z,x=new st,b=new st,I=new st,M=new Z,S=new Z;function P(z,k,H){f[z]=f[k]=f[H]=1,m.fromBufferAttribute(n,z),_.fromBufferAttribute(n,k),g.fromBufferAttribute(n,H),x.fromBufferAttribute(a,z),b.fromBufferAttribute(a,k),I.fromBufferAttribute(a,H),_.sub(m),g.sub(m),b.sub(x),I.sub(x);let N=1/(b.x*I.y-I.x*b.y);isFinite(N)&&(M.copy(_).multiplyScalar(I.y).addScaledVector(g,-b.y).multiplyScalar(N),S.copy(g).multiplyScalar(b.x).addScaledVector(_,-I.x).multiplyScalar(N),h[z].add(M),h[k].add(M),h[H].add(M),u[z].add(S),u[k].add(S),u[H].add(S))}let F=this.groups;F.length===0&&(F=[{start:0,count:e.count}]);for(let z=0,k=F.length;z<k;++z){let H=F[z],N=H.start,W=H.count;for(let K=N,ie=Math.min(e.count,N+W);K<ie;K+=3)P(e.getX(K+0),e.getX(K+1),e.getX(K+2))}let D=new Z,B=new Z,L=new Z,v=new Z;function w(z){L.fromBufferAttribute(r,z),v.copy(L);let k=h[z];D.copy(k),D.sub(L.multiplyScalar(L.dot(k))).normalize(),D.lengthSq()===0&&(Math.abs(v.x)<.9?D.set(1,0,0):D.set(0,1,0),D.crossVectors(v,D).normalize()),B.crossVectors(v,k);let N=B.dot(u[z])<0?-1:1;l.setXYZW(z,D.x,D.y,D.z,N)}for(let z=0,k=n.count;z<k;++z)f[z]&&w(z);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new jn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let g=0,x=n.count;g<x;g++)n.setXYZ(g,0,0,0);let r=new Z,a=new Z,l=new Z,h=new Z,u=new Z,f=new Z,m=new Z,_=new Z;if(e)for(let g=0,x=e.count;g<x;g+=3){let b=e.getX(g+0),I=e.getX(g+1),M=e.getX(g+2);r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,I),l.fromBufferAttribute(t,M),m.subVectors(l,a),_.subVectors(r,a),m.cross(_),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,I),f.fromBufferAttribute(n,M),h.add(m),u.add(m),f.add(m),n.setXYZ(b,h.x,h.y,h.z),n.setXYZ(I,u.x,u.y,u.z),n.setXYZ(M,f.x,f.y,f.z)}else for(let g=0,x=t.count;g<x;g+=3)r.fromBufferAttribute(t,g+0),a.fromBufferAttribute(t,g+1),l.fromBufferAttribute(t,g+2),m.subVectors(l,a),_.subVectors(r,a),m.cross(_),n.setXYZ(g+0,m.x,m.y,m.z),n.setXYZ(g+1,m.x,m.y,m.z),n.setXYZ(g+2,m.x,m.y,m.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)hi.fromBufferAttribute(e,t),hi.normalize(),e.setXYZ(t,hi.x,hi.y,hi.z)}toNonIndexed(){function e(h,u){let f=h.array,m=h.itemSize,_=h.normalized,g=new f.constructor(u.length*m),x=0,b=0;for(let I=0,M=u.length;I<M;I++){h.isInterleavedBufferAttribute?x=u[I]*h.data.stride+h.offset:x=u[I]*m;for(let S=0;S<m;S++)g[b++]=f[x++]}return new jn(g,m,_)}if(this.index===null)return it("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let h in r){let u=r[h],f=e(u,n);t.setAttribute(h,f)}let a=this.morphAttributes;for(let h in a){let u=[],f=a[h];for(let m=0,_=f.length;m<_;m++){let g=f[m],x=e(g,n);u.push(x)}t.morphAttributes[h]=u}t.morphTargetsRelative=this.morphTargetsRelative;let l=this.groups;for(let h=0,u=l.length;h<u;h++){let f=l[h];t.addGroup(f.start,f.count,f.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let u=this.parameters;for(let f in u)u[f]!==void 0&&(e[f]=u[f]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let u in n){let f=n[u];e.data.attributes[u]=f.toJSON(e.data)}let r={},a=!1;for(let u in this.morphAttributes){let f=this.morphAttributes[u],m=[];for(let _=0,g=f.length;_<g;_++){let x=f[_];m.push(x.toJSON(e.data))}m.length>0&&(r[u]=m,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let l=this.groups;l.length>0&&(e.data.groups=JSON.parse(JSON.stringify(l)));let h=this.boundingSphere;return h!==null&&(e.data.boundingSphere=h.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let f in r){let m=r[f];this.setAttribute(f,m.clone(t))}let a=e.morphAttributes;for(let f in a){let m=[],_=a[f];for(let g=0,x=_.length;g<x;g++)m.push(_[g].clone(t));this.morphAttributes[f]=m}this.morphTargetsRelative=e.morphTargetsRelative;let l=e.groups;for(let f=0,m=l.length;f<m;f++){let _=l[f];this.addGroup(_.start,_.count,_.materialIndex)}let h=e.boundingBox;h!==null&&(this.boundingBox=h.clone());let u=e.boundingSphere;return u!==null&&(this.boundingSphere=u.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ah=new Z,uv=new Z,dv=new at,yn=class{constructor(e=new Z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ah.subVectors(n,t).cross(uv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(ah),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let l=-(e.start.dot(this.normal)+this.constant)/a;return n===!0&&(l<0||l>1)?null:t.copy(e.start).addScaledVector(r,l)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||dv.getNormalMatrix(e),r=this.coplanarPoint(ah).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},fv=0,Di=class extends pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:fv++}),this.uuid=Ea(),this.name="",this.type="Material",this.blending=ys,this.side=Qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wh,this.blendDst=Eh,this.blendEquation=wr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qe(0,0,0),this.blendAlpha=0,this.depthFunc=ss,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=pf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Do,this.stencilZFail=Do,this.stencilZPass=Do,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){it(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){it(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(a){let l=[];for(let h in a){let u=a[h];delete u.metadata,l.push(u)}return l}if(t){let a=r(e.textures),l=r(e.images);a.length>0&&(n.textures=a),l.length>0&&(n.images=l)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Qe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new yn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new st().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new st().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let a=0;a!==r;++a)n[a]=t[a].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Ii=new Z,oh=new Z,fo=new Z,po=new Z,Ks=class{constructor(e=new Z,t=new Z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ii)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ii.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ii.copy(this.origin).addScaledVector(this.direction,t),Ii.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){oh.copy(e).add(t).multiplyScalar(.5),fo.copy(t).sub(e).normalize(),po.copy(this.origin).sub(oh);let a=e.distanceTo(t)*.5,l=-this.direction.dot(fo),h=po.dot(this.direction),u=-po.dot(fo),f=po.lengthSq(),m=Math.abs(1-l*l),_,g,x,b;if(m>0)if(_=l*u-h,g=l*h-u,b=a*m,_>=0)if(g>=-b)if(g<=b){let I=1/m;_*=I,g*=I,x=_*(_+l*g+2*h)+g*(l*_+g+2*u)+f}else g=a,_=Math.max(0,-(l*g+h)),x=-_*_+g*(g+2*u)+f;else g=-a,_=Math.max(0,-(l*g+h)),x=-_*_+g*(g+2*u)+f;else g<=-b?(_=Math.max(0,-(-l*a+h)),g=_>0?-a:Math.min(Math.max(-a,-u),a),x=-_*_+g*(g+2*u)+f):g<=b?(_=0,g=Math.min(Math.max(-a,-u),a),x=g*(g+2*u)+f):(_=Math.max(0,-(l*a+h)),g=_>0?a:Math.min(Math.max(-a,-u),a),x=-_*_+g*(g+2*u)+f);else g=l>0?-a:a,_=Math.max(0,-(l*g+h)),x=-_*_+g*(g+2*u)+f;return n&&n.copy(this.origin).addScaledVector(this.direction,_),r&&r.copy(oh).addScaledVector(fo,g),x}intersectSphere(e,t){if(e.radius<0)return null;Ii.subVectors(e.center,this.origin);let n=Ii.dot(this.direction),r=Ii.dot(Ii)-n*n,a=e.radius*e.radius;if(r>a)return null;let l=Math.sqrt(a-r),h=n-l,u=n+l;return u<0?null:h<0?this.at(u,t):this.at(h,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,a,l,h,u,f=1/this.direction.x,m=1/this.direction.y,_=1/this.direction.z,g=this.origin;return f>=0?(n=(e.min.x-g.x)*f,r=(e.max.x-g.x)*f):(n=(e.max.x-g.x)*f,r=(e.min.x-g.x)*f),m>=0?(a=(e.min.y-g.y)*m,l=(e.max.y-g.y)*m):(a=(e.max.y-g.y)*m,l=(e.min.y-g.y)*m),n>l||a>r||((a>n||isNaN(n))&&(n=a),(l<r||isNaN(r))&&(r=l),_>=0?(h=(e.min.z-g.z)*_,u=(e.max.z-g.z)*_):(h=(e.max.z-g.z)*_,u=(e.min.z-g.z)*_),n>u||h>r)||((h>n||n!==n)&&(n=h),(u<r||r!==r)&&(r=u),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Ii)!==null}intersectTriangle(e,t,n,r,a){let l=this.origin,h=this.direction,u=h.x,f=h.y,m=h.z,_=e.x-l.x,g=e.y-l.y,x=e.z-l.z,b=t.x-l.x,I=t.y-l.y,M=t.z-l.z,S=n.x-l.x,P=n.y-l.y,F=n.z-l.z,D=Math.abs(u),B=Math.abs(f),L=Math.abs(m),v,w,z,k,H,N,W,K,ie,ue,j,pe;if(D>=B&&D>=L?(z=u,N=_,ie=b,pe=S,u>=0?(v=f,w=m,k=g,H=x,W=I,K=M,ue=P,j=F):(v=m,w=f,k=x,H=g,W=M,K=I,ue=F,j=P)):B>=L?(z=f,N=g,ie=I,pe=P,f>=0?(v=m,w=u,k=x,H=_,W=M,K=b,ue=F,j=S):(v=u,w=m,k=_,H=x,W=b,K=M,ue=S,j=F)):(z=m,N=x,ie=M,pe=F,m>=0?(v=u,w=f,k=_,H=g,W=b,K=I,ue=S,j=P):(v=f,w=u,k=g,H=_,W=I,K=b,ue=P,j=S)),z===0)return null;let se=v/z,me=w/z,Ne=1/z,Ge=k-se*N,ut=H-me*N,de=W-se*ie,De=K-me*ie,Be=ue-se*pe,ke=j-me*pe,Ee=Be*De-ke*de,Je=Ge*ke-ut*Be,It=de*ut-De*Ge;if(r){if(Ee<0||Je<0||It<0)return null}else if((Ee<0||Je<0||It<0)&&(Ee>0||Je>0||It>0))return null;let ge=Ee+Je+It;if(ge===0)return null;let Oe=Ne*(Ee*N+Je*ie+It*pe);return(ge>0?Oe<0:Oe>0)?null:this.at(Oe/ge,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$o=class extends Di{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=hl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Md=new Ct,_r=new Ks,mo=new $i,bd=new Z,go=new Z,_o=new Z,vo=new Z,wd=new Z,Ed=new Z,Td=new Z,yo=new st,xo=new st,So=new st,lh=new kt,Mo=new kt,Ad=new Z,bo=new Z,wt=class extends mn{constructor(e=new cn,t=new $o){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,l=r.length;a<l;a++){let h=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=a}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let r=this.geometry,a=r.attributes[e],l=r.morphAttributes[e],h=r.morphTargetsRelative;n.fromBufferAttribute(a,t);let u=this.morphTargetInfluences;if(l&&u){Mo.setScalar(0);for(let f=0,m=l.length;f<m;f++){let _=u[f];_!==0&&(lh.fromBufferAttribute(l[f],t),h?Mo.addScaledVector(lh,_):Mo.addScaledVector(lh.sub(n),_))}n.add(Mo)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),mo.copy(n.boundingSphere),mo.applyMatrix4(a),_r.copy(e.ray).recast(e.near),!(mo.containsPoint(_r.origin)===!1&&(_r.intersectSphere(mo,bd)===null||_r.origin.distanceToSquared(bd)>(e.far-e.near)**2))&&(Md.copy(a).invert(),_r.copy(e.ray).applyMatrix4(Md),!(n.boundingBox!==null&&_r.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,_r)))}_computeIntersections(e,t,n){let r,a=this.geometry,l=this.material,h=a.index,u=a.attributes.position,f=a.attributes.uv,m=a.attributes.uv1,_=a.attributes.normal,g=a.groups,x=a.drawRange;if(h!==null)if(Array.isArray(l))for(let b=0,I=g.length;b<I;b++){let M=g[b],S=l[M.materialIndex],P=Math.max(M.start,x.start),F=Math.min(h.count,Math.min(M.start+M.count,x.start+x.count));for(let D=P,B=F;D<B;D+=3){let L=h.getX(D),v=h.getX(D+1),w=h.getX(D+2);r=wo(this,S,e,n,f,m,_,L,v,w),r&&(r.faceIndex=Math.floor(D/3),r.face.materialIndex=M.materialIndex,t.push(r))}}else{let b=Math.max(0,x.start),I=Math.min(h.count,x.start+x.count);for(let M=b,S=I;M<S;M+=3){let P=h.getX(M),F=h.getX(M+1),D=h.getX(M+2);r=wo(this,l,e,n,f,m,_,P,F,D),r&&(r.faceIndex=Math.floor(M/3),t.push(r))}}else if(u!==void 0)if(Array.isArray(l))for(let b=0,I=g.length;b<I;b++){let M=g[b],S=l[M.materialIndex],P=Math.max(M.start,x.start),F=Math.min(u.count,Math.min(M.start+M.count,x.start+x.count));for(let D=P,B=F;D<B;D+=3){let L=D,v=D+1,w=D+2;r=wo(this,S,e,n,f,m,_,L,v,w),r&&(r.faceIndex=Math.floor(D/3),r.face.materialIndex=M.materialIndex,t.push(r))}}else{let b=Math.max(0,x.start),I=Math.min(u.count,x.start+x.count);for(let M=b,S=I;M<S;M+=3){let P=M,F=M+1,D=M+2;r=wo(this,l,e,n,f,m,_,P,F,D),r&&(r.faceIndex=Math.floor(M/3),t.push(r))}}}};function pv(i,e,t,n,r,a,l,h){let u;if(e.side===en?u=n.intersectTriangle(l,a,r,!0,h):u=n.intersectTriangle(r,a,l,e.side===Qi,h),u===null)return null;bo.copy(h),bo.applyMatrix4(i.matrixWorld);let f=t.ray.origin.distanceTo(bo);return f<t.near||f>t.far?null:{distance:f,point:bo.clone(),object:i}}function wo(i,e,t,n,r,a,l,h,u,f){i.getVertexAttribute("position",h,go),i.getVertexAttribute("position",u,_o),i.getVertexAttribute("position",f,vo);let m=pv(i,e,t,n,go,_o,vo,Ad);if(m){let _=new Z;xr.getBarycoord(Ad,go,_o,vo,_),r&&(i.getVertexAttribute("uv",h,yo),i.getVertexAttribute("uv",u,xo),i.getVertexAttribute("uv",f,So),m.uv=new st().addScaledVector(yo,_.x).addScaledVector(xo,_.y).addScaledVector(So,_.z)),a&&(i.getVertexAttribute("uv1",h,yo),i.getVertexAttribute("uv1",u,xo),i.getVertexAttribute("uv1",f,So),m.uv1=new st().addScaledVector(yo,_.x).addScaledVector(xo,_.y).addScaledVector(So,_.z)),l&&(i.getVertexAttribute("normal",h,wd),i.getVertexAttribute("normal",u,Ed),i.getVertexAttribute("normal",f,Td),m.normal=new Z().addScaledVector(wd,_.x).addScaledVector(Ed,_.y).addScaledVector(Td,_.z),m.normal.dot(n.direction)>0&&m.normal.multiplyScalar(-1));let g={a:h,b:u,c:f,normal:new Z,materialIndex:0};xr.getNormal(go,_o,vo,g.normal),m.face=g,m.barycoord=_}return m}var Qs=class extends Mn{constructor(e=null,t=1,n=1,r,a,l,h,u,f=Ht,m=Ht,_,g){super(null,l,h,u,f,m,r,a,_,g),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ea=class extends jn{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Kr=new Ct,Cd=new Ct,Eo=[],Rd=new mi,mv=new Ct,Gs=new wt,Hs=new $i,Sr=class extends wt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ea(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,mv)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new mi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Kr),Rd.copy(e.boundingBox).applyMatrix4(Kr),this.boundingBox.union(Rd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new $i),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Kr),Hs.copy(e.boundingSphere).applyMatrix4(Kr),this.boundingSphere.union(Hs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=n.length+1,l=e*a+1;for(let h=0;h<n.length;h++)n[h]=r[l+h]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Gs.geometry=this.geometry,Gs.material=this.material,Gs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hs.copy(this.boundingSphere),Hs.applyMatrix4(n),e.ray.intersectsSphere(Hs)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,Kr),Cd.multiplyMatrices(n,Kr),Gs.matrixWorld=Cd,Gs.raycast(e,Eo);for(let l=0,h=Eo.length;l<h;l++){let u=Eo[l];u.instanceId=a,u.object=this,t.push(u)}Eo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ea(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Qs(new Float32Array(r*this.count),r,this.count,ml,Dn));let a=this.morphTexture.source.data.data,l=0;for(let f=0;f<n.length;f++)l+=n[f];let h=this.geometry.morphTargetsRelative?1:1-l,u=r*e;return a[u]=h,a.set(n,u+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},vr=new $i,gv=new st(.5,.5),To=new Z,Yi=class{constructor(e=new yn,t=new yn,n=new yn,r=new yn,a=new yn,l=new yn){this.planes=[e,t,n,r,a,l]}set(e,t,n,r,a,l){let h=this.planes;return h[0].copy(e),h[1].copy(t),h[2].copy(n),h[3].copy(r),h[4].copy(a),h[5].copy(l),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Bn,n=!1){let r=this.planes,a=e.elements,l=a[0],h=a[1],u=a[2],f=a[3],m=a[4],_=a[5],g=a[6],x=a[7],b=a[8],I=a[9],M=a[10],S=a[11],P=a[12],F=a[13],D=a[14],B=a[15];if(r[0].setComponents(f-l,x-m,S-b,B-P).normalize(),r[1].setComponents(f+l,x+m,S+b,B+P).normalize(),r[2].setComponents(f+h,x+_,S+I,B+F).normalize(),r[3].setComponents(f-h,x-_,S-I,B-F).normalize(),n)r[4].setComponents(u,g,M,D).normalize(),r[5].setComponents(f-u,x-g,S-M,B-D).normalize();else if(r[4].setComponents(f-u,x-g,S-M,B-D).normalize(),t===Bn)r[5].setComponents(f+u,x+g,S+M,B+D).normalize();else if(t===os)r[5].setComponents(u,g,M,D).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),vr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),vr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(vr)}intersectsSprite(e){vr.center.set(0,0,0);let t=gv.distanceTo(e.center);return vr.radius=.7071067811865476+t,vr.applyMatrix4(e.matrixWorld),this.intersectsSphere(vr)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(To.x=r.normal.x>0?e.max.x:e.min.x,To.y=r.normal.y>0?e.max.y:e.min.y,To.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(To)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Pd=new Ct,Yo=class i{constructor(){this.coordinateSystem=Bn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let r=0;r<t.length;r++){let a=t[r];Pd.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),n[r]===void 0&&(n[r]=new Yi),n[r].setFromProjectionMatrix(Pd,a.coordinateSystem,a.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Yi),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new i().copy(this)}};var ta=class extends Mn{constructor(e=[],t=Ni,n,r,a,l,h,u,f,m){super(e,t,n,r,a,l,h,u,f,m),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},na=class extends Mn{constructor(e,t,n,r,a,l,h,u,f){super(e,t,n,r,a,l,h,u,f),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Fi=class extends Mn{constructor(e,t,n=Kn,r,a,l,h=Ht,u=Ht,f,m=fi,_=1){if(m!==fi&&m!==yi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let g={width:e,height:t,depth:_};super(g,r,a,l,h,u,m,n,f),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new cs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ia=class extends Fi{constructor(e,t=Kn,n=Ni,r,a,l=Ht,h=Ht,u,f=fi){let m={width:e,height:e,depth:1},_=[m,m,m,m,m,m];super(e,e,t,n,r,a,l,h,u,f),this.image=_,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ra=class extends Mn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},gi=class i extends cn{constructor(e=1,t=1,n=1,r=1,a=1,l=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:a,depthSegments:l};let h=this;r=Math.floor(r),a=Math.floor(a),l=Math.floor(l);let u=[],f=[],m=[],_=[],g=0,x=0;b("z","y","x",-1,-1,n,t,e,l,a,0),b("z","y","x",1,-1,n,t,-e,l,a,1),b("x","z","y",1,1,e,n,t,r,l,2),b("x","z","y",1,-1,e,n,-t,r,l,3),b("x","y","z",1,-1,e,t,n,r,a,4),b("x","y","z",-1,-1,e,t,-n,r,a,5),this.setIndex(u),this.setAttribute("position",new Nt(f,3)),this.setAttribute("normal",new Nt(m,3)),this.setAttribute("uv",new Nt(_,2));function b(I,M,S,P,F,D,B,L,v,w,z){let k=D/v,H=B/w,N=D/2,W=B/2,K=L/2,ie=v+1,ue=w+1,j=0,pe=0,se=new Z;for(let me=0;me<ue;me++){let Ne=me*H-W;for(let Ge=0;Ge<ie;Ge++){let ut=Ge*k-N;se[I]=ut*P,se[M]=Ne*F,se[S]=K,f.push(se.x,se.y,se.z),se[I]=0,se[M]=0,se[S]=L>0?1:-1,m.push(se.x,se.y,se.z),_.push(Ge/v),_.push(1-me/w),j+=1}}for(let me=0;me<w;me++)for(let Ne=0;Ne<v;Ne++){let Ge=g+Ne+ie*me,ut=g+Ne+ie*(me+1),de=g+(Ne+1)+ie*(me+1),De=g+(Ne+1)+ie*me;u.push(Ge,ut,De),u.push(ut,de,De),pe+=6}h.addGroup(x,pe,z),x+=pe,g+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var ds=class i extends cn{constructor(e=1,t=1,n=1,r=32,a=1,l=!1,h=0,u=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:a,openEnded:l,thetaStart:h,thetaLength:u};let f=this;r=Math.floor(r),a=Math.floor(a);let m=[],_=[],g=[],x=[],b=0,I=[],M=n/2,S=0;P(),l===!1&&(e>0&&F(!0),t>0&&F(!1)),this.setIndex(m),this.setAttribute("position",new Nt(_,3)),this.setAttribute("normal",new Nt(g,3)),this.setAttribute("uv",new Nt(x,2));function P(){let D=new Z,B=new Z,L=0,v=(t-e)/n;for(let w=0;w<=a;w++){let z=[],k=w/a,H=k*(t-e)+e;for(let N=0;N<=r;N++){let W=N/r,K=W*u+h,ie=Math.sin(K),ue=Math.cos(K);B.x=H*ie,B.y=-k*n+M,B.z=H*ue,_.push(B.x,B.y,B.z),D.set(ie,v,ue).normalize(),g.push(D.x,D.y,D.z),x.push(W,1-k),z.push(b++)}I.push(z)}for(let w=0;w<r;w++)for(let z=0;z<a;z++){let k=I[z][w],H=I[z+1][w],N=I[z+1][w+1],W=I[z][w+1];(e>0||z!==0)&&(m.push(k,H,W),L+=3),(t>0||z!==a-1)&&(m.push(H,N,W),L+=3)}f.addGroup(S,L,0),S+=L}function F(D){let B=b,L=new st,v=new Z,w=0,z=D===!0?e:t,k=D===!0?1:-1;for(let N=1;N<=r;N++)_.push(0,M*k,0),g.push(0,k,0),x.push(.5,.5),b++;let H=b;for(let N=0;N<=r;N++){let K=N/r*u+h,ie=Math.cos(K),ue=Math.sin(K);v.x=z*ue,v.y=M*k,v.z=z*ie,_.push(v.x,v.y,v.z),g.push(0,k,0),L.x=ie*.5+.5,L.y=ue*.5*k+.5,x.push(L.x,L.y),b++}for(let N=0;N<r;N++){let W=B+N,K=H+N;D===!0?m.push(K,K+1,W):m.push(K+1,K,W),w+=3}f.addGroup(S,w,D===!0?1:2),S+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Zo=class i extends cn{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let a=[],l=[];h(r),f(n),m(),this.setAttribute("position",new Nt(a,3)),this.setAttribute("normal",new Nt(a.slice(),3)),this.setAttribute("uv",new Nt(l,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function h(P){let F=new Z,D=new Z,B=new Z;for(let L=0;L<t.length;L+=3)x(t[L+0],F),x(t[L+1],D),x(t[L+2],B),u(F,D,B,P)}function u(P,F,D,B){let L=B+1,v=[];for(let w=0;w<=L;w++){v[w]=[];let z=P.clone().lerp(D,w/L),k=F.clone().lerp(D,w/L),H=L-w;for(let N=0;N<=H;N++)N===0&&w===L?v[w][N]=z:v[w][N]=z.clone().lerp(k,N/H)}for(let w=0;w<L;w++)for(let z=0;z<2*(L-w)-1;z++){let k=Math.floor(z/2);z%2===0?(g(v[w][k+1]),g(v[w+1][k]),g(v[w][k])):(g(v[w][k+1]),g(v[w+1][k+1]),g(v[w+1][k]))}}function f(P){let F=new Z;for(let D=0;D<a.length;D+=3)F.x=a[D+0],F.y=a[D+1],F.z=a[D+2],F.normalize().multiplyScalar(P),a[D+0]=F.x,a[D+1]=F.y,a[D+2]=F.z}function m(){let P=new Z;for(let F=0;F<a.length;F+=3){P.x=a[F+0],P.y=a[F+1],P.z=a[F+2];let D=M(P)/2/Math.PI+.5,B=S(P)/Math.PI+.5;l.push(D,1-B)}b(),_()}function _(){for(let P=0;P<l.length;P+=6){let F=l[P+0],D=l[P+2],B=l[P+4],L=Math.max(F,D,B),v=Math.min(F,D,B);L>.9&&v<.1&&(F<.2&&(l[P+0]+=1),D<.2&&(l[P+2]+=1),B<.2&&(l[P+4]+=1))}}function g(P){a.push(P.x,P.y,P.z)}function x(P,F){let D=P*3;F.x=e[D+0],F.y=e[D+1],F.z=e[D+2]}function b(){let P=new Z,F=new Z,D=new Z,B=new Z,L=new st,v=new st,w=new st;for(let z=0,k=0;z<a.length;z+=9,k+=6){P.set(a[z+0],a[z+1],a[z+2]),F.set(a[z+3],a[z+4],a[z+5]),D.set(a[z+6],a[z+7],a[z+8]),L.set(l[k+0],l[k+1]),v.set(l[k+2],l[k+3]),w.set(l[k+4],l[k+5]),B.copy(P).add(F).add(D).divideScalar(3);let H=M(B);I(L,k+0,P,H),I(v,k+2,F,H),I(w,k+4,D,H)}}function I(P,F,D,B){B<0&&P.x===1&&(l[F]=P.x-1),D.x===0&&D.z===0&&(l[F]=B/2/Math.PI+.5)}function M(P){return Math.atan2(P.z,-P.x)}function S(P){return Math.atan2(-P.y,Math.sqrt(P.x*P.x+P.z*P.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var fs=class i extends Zo{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,a,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Zi=class i extends cn{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let a=e/2,l=t/2,h=Math.floor(n),u=Math.floor(r),f=h+1,m=u+1,_=e/h,g=t/u,x=[],b=[],I=[],M=[];for(let S=0;S<m;S++){let P=S*g-l;for(let F=0;F<f;F++){let D=F*_-a;b.push(D,-P,0),I.push(0,0,1),M.push(F/h),M.push(1-S/u)}}for(let S=0;S<u;S++)for(let P=0;P<h;P++){let F=P+f*S,D=P+f*(S+1),B=P+1+f*(S+1),L=P+1+f*S;x.push(F,D,L),x.push(D,B,L)}this.setIndex(x),this.setAttribute("position",new Nt(b,3)),this.setAttribute("normal",new Nt(I,3)),this.setAttribute("uv",new Nt(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var ps=class i extends cn{constructor(e=1,t=32,n=16,r=0,a=Math.PI*2,l=0,h=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:a,thetaStart:l,thetaLength:h},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let u=Math.min(l+h,Math.PI),f=0,m=[],_=new Z,g=new Z,x=[],b=[],I=[],M=[];for(let S=0;S<=n;S++){let P=[],F=S/n,D=l+F*h,B=e*Math.cos(D),L=Math.sqrt(e*e-B*B),v=0;S===0&&l===0?v=.5/t:S===n&&u===Math.PI&&(v=-.5/t);for(let w=0;w<=t;w++){let z=w/t,k=r+z*a;_.x=-L*Math.cos(k),_.y=B,_.z=L*Math.sin(k),b.push(_.x,_.y,_.z),g.copy(_).normalize(),I.push(g.x,g.y,g.z),M.push(z+v,1-F),P.push(f++)}m.push(P)}for(let S=0;S<n;S++)for(let P=0;P<t;P++){let F=m[S][P+1],D=m[S][P],B=m[S+1][P],L=m[S+1][P+1];(S!==0||l>0)&&x.push(F,D,L),(S!==n-1||u<Math.PI)&&x.push(D,B,L)}this.setIndex(x),this.setAttribute("position",new Nt(b,3)),this.setAttribute("normal",new Nt(I,3)),this.setAttribute("uv",new Nt(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Ar(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];if(Id(r))r.isRenderTargetTexture?(it("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(Id(r[0])){let a=[];for(let l=0,h=r.length;l<h;l++)a[l]=r[l].clone();e[t][n]=a}else e[t][n]=r.slice();else e[t][n]=r}}return e}function gn(i){let e={};for(let t=0;t<i.length;t++){let n=Ar(i[t]);for(let r in n)e[r]=n[r]}return e}function Id(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function _v(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function qh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:_t.workingColorSpace}var Tf={clone:Ar,merge:gn},vv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bn=class extends Di{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vv,this.fragmentShader=yv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ar(e.uniforms),this.uniformsGroups=_v(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let l=this.uniforms[r].value;l&&l.isTexture?t.uniforms[r]={type:"t",value:l.toJSON(e).uuid}:l&&l.isColor?t.uniforms[r]={type:"c",value:l.getHex()}:l&&l.isVector2?t.uniforms[r]={type:"v2",value:l.toArray()}:l&&l.isVector3?t.uniforms[r]={type:"v3",value:l.toArray()}:l&&l.isVector4?t.uniforms[r]={type:"v4",value:l.toArray()}:l&&l.isMatrix3?t.uniforms[r]={type:"m3",value:l.toArray()}:l&&l.isMatrix4?t.uniforms[r]={type:"m4",value:l.toArray()}:t.uniforms[r]={value:l}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new Qe().setHex(r.value);break;case"v2":this.uniforms[n].value=new st().fromArray(r.value);break;case"v3":this.uniforms[n].value=new Z().fromArray(r.value);break;case"v4":this.uniforms[n].value=new kt().fromArray(r.value);break;case"m3":this.uniforms[n].value=new at().fromArray(r.value);break;case"m4":this.uniforms[n].value=new Ct().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Jo=class extends bn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},wn=class extends Di{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wa,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},sa=class extends wn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new st(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Qe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Qe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Qe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return lt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return kn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){kn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var aa=class extends Di{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wa,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=hl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},jo=class extends Di{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=df,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ko=class extends Di{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Qr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ao(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ji=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],a=t[n-1];e:{t:{let l;n:{i:if(!(e<r)){for(let h=n+2;;){if(r===void 0){if(e<a)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===h)break;if(a=r,r=t[++n],e<r)break t}l=t.length;break n}if(!(e>=a)){let h=t[1];e<h&&(n=2,a=h);for(let u=n-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===u)break;if(r=a,a=t[--n-1],e>=a)break t}l=n,n=0;break n}break e}for(;n<l;){let h=n+l>>>1;e<t[h]?l=h:n=h+1}if(r=t[n],a=t[n-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,a,r)}return this.interpolate_(n,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,a=e*r;for(let l=0;l!==r;++l)t[l]=n[a+l];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Qo=class extends Ji{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:dh,endingEnd:dh}}intervalChanged_(e,t,n){let r=this.parameterPositions,a=e-2,l=e+1,h=r[a],u=r[l];if(h===void 0)switch(this.getSettings_().endingStart){case fh:a=e,h=2*t-n;break;case ph:a=r.length-2,h=t+r[a]-r[a+1];break;default:a=e,h=n}if(u===void 0)switch(this.getSettings_().endingEnd){case fh:l=e,u=2*n-t;break;case ph:l=1,u=n+r[1]-r[0];break;default:l=e-1,u=t}let f=(n-t)*.5,m=this.valueSize;this._weightPrev=f/(t-h),this._weightNext=f/(u-n),this._offsetPrev=a*m,this._offsetNext=l*m}interpolate_(e,t,n,r){let a=this.resultBuffer,l=this.sampleValues,h=this.valueSize,u=e*h,f=u-h,m=this._offsetPrev,_=this._offsetNext,g=this._weightPrev,x=this._weightNext,b=(n-t)/(r-t),I=b*b,M=I*b,S=-g*M+2*g*I-g*b,P=(1+g)*M+(-1.5-2*g)*I+(-.5+g)*b+1,F=(-1-x)*M+(1.5+x)*I+.5*b,D=x*M-x*I;for(let B=0;B!==h;++B)a[B]=S*l[m+B]+P*l[f+B]+F*l[u+B]+D*l[_+B];return a}},el=class extends Ji{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let a=this.resultBuffer,l=this.sampleValues,h=this.valueSize,u=e*h,f=u-h,m=(n-t)/(r-t),_=1-m;for(let g=0;g!==h;++g)a[g]=l[f+g]*_+l[u+g]*m;return a}},tl=class extends Ji{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},nl=class extends Ji{interpolate_(e,t,n,r){let a=this.resultBuffer,l=this.sampleValues,h=this.valueSize,u=e*h,f=u-h,m=this.inTangents,_=this.outTangents;if(!m||!_){let b=(n-t)/(r-t),I=1-b;for(let M=0;M!==h;++M)a[M]=l[f+M]*I+l[u+M]*b;return a}let g=h*2,x=e-1;for(let b=0;b!==h;++b){let I=l[f+b],M=l[u+b],S=x*g+b*2,P=_[S],F=_[S+1],D=e*g+b*2,B=m[D],L=m[D+1],v=Sv(n,t,P,B,r);a[b]=Af(v,I,F,L,M)}return a}};function Af(i,e,t,n,r){let a=1-i;return a*a*a*e+3*a*a*i*t+3*a*i*i*n+i*i*i*r}function xv(i,e,t,n,r){let a=1-i;return 3*a*a*(t-e)+6*a*i*(n-t)+3*i*i*(r-n)}function Sv(i,e,t,n,r){let a=(i-e)/(r-e);for(let l=0;l<8;l++){let h=Af(a,e,t,n,r)-i;if(Math.abs(h)<1e-10)break;let u=xv(a,e,t,n,r);if(Math.abs(u)<1e-10)break;a=Math.max(0,Math.min(1,a-h/u))}return a}var Ln=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Qr(t,this.TimeBufferType),this.values=Qr(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Qr(e.times,Array),values:Qr(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r),Ao(e.settings)&&(n.settings={inTangents:Qr(e.settings.inTangents,Array),outTangents:Qr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new tl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new el(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Qo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new nl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ws:t=this.InterpolantFactoryMethodDiscrete;break;case Go:t=this.InterpolantFactoryMethodLinear;break;case Lo:t=this.InterpolantFactoryMethodSmooth;break;case uh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return it("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ws;case this.InterpolantFactoryMethodLinear:return Go;case this.InterpolantFactoryMethodSmooth:return Lo;case this.InterpolantFactoryMethodBezier:return uh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Ao(this.settings)&&(Ld(this.settings.inTangents,e),Ld(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Ao(this.settings)&&(Dd(this.settings.inTangents,e),Dd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,a=0,l=r-1;for(;a!==r&&n[a]<e;)++a;for(;l!==-1&&n[l]>t;)--l;if(++l,a!==0||l!==r){a>=l&&(l=Math.max(l,1),a=l-1);let h=this.getValueSize();this.times=n.slice(a,l),this.values=this.values.slice(a*h,l*h)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(nt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,a=n.length;a===0&&(nt("KeyframeTrack: Track is empty.",this),e=!1);let l=null;for(let h=0;h!==a;h++){let u=n[h];if(typeof u=="number"&&isNaN(u)){nt("KeyframeTrack: Time is not a valid number.",this,h,u),e=!1;break}if(l!==null&&l>u){nt("KeyframeTrack: Out of order keys.",this,h,u,l),e=!1;break}l=u}if(r!==void 0&&$0(r))for(let h=0,u=r.length;h!==u;++h){let f=r[h];if(isNaN(f)){nt("KeyframeTrack: Value is not a valid number.",this,h,f),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Lo,a=e.length-1,l=1;for(let h=1;h<a;++h){let u=!1,f=e[h],m=e[h+1];if(f!==m&&(h!==1||f!==e[0]))if(r)u=!0;else{let _=h*n,g=_-n,x=_+n;for(let b=0;b!==n;++b){let I=t[_+b];if(I!==t[g+b]||I!==t[x+b]){u=!0;break}}}if(u){if(h!==l){e[l]=e[h];let _=h*n,g=l*n;for(let x=0;x!==n;++x)t[g+x]=t[_+x]}++l}}if(a>0){e[l]=e[a];for(let h=a*n,u=l*n,f=0;f!==n;++f)t[u+f]=t[h+f];++l}return l!==e.length?(this.times=e.slice(0,l),this.values=t.slice(0,l*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,Ao(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Ld(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Dd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Ln.prototype.ValueTypeName="";Ln.prototype.TimeBufferType=Float32Array;Ln.prototype.ValueBufferType=Float32Array;Ln.prototype.DefaultInterpolation=Go;var ji=class extends Ln{constructor(e,t,n){super(e,t,n)}};ji.prototype.ValueTypeName="bool";ji.prototype.ValueBufferType=Array;ji.prototype.DefaultInterpolation=Ws;ji.prototype.InterpolantFactoryMethodLinear=void 0;ji.prototype.InterpolantFactoryMethodSmooth=void 0;var il=class extends Ln{constructor(e,t,n,r){super(e,t,n,r)}};il.prototype.ValueTypeName="color";var rl=class extends Ln{constructor(e,t,n,r){super(e,t,n,r)}};rl.prototype.ValueTypeName="number";var sl=class extends Ji{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let a=this.resultBuffer,l=this.sampleValues,h=this.valueSize,u=(n-t)/(r-t),f=e*h;for(let m=f+h;f!==m;f+=4)Sn.slerpFlat(a,0,l,f-h,l,f,u);return a}},oa=class extends Ln{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new sl(this.times,this.values,this.getValueSize(),e)}};oa.prototype.ValueTypeName="quaternion";oa.prototype.InterpolantFactoryMethodSmooth=void 0;var Ki=class extends Ln{constructor(e,t,n){super(e,t,n)}};Ki.prototype.ValueTypeName="string";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=Ws;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var al=class extends Ln{constructor(e,t,n,r){super(e,t,n,r)}};al.prototype.ValueTypeName="vector";var ol=class{constructor(e,t,n){let r=this,a=!1,l=0,h=0,u,f=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(m){h++,a===!1&&r.onStart!==void 0&&r.onStart(m,l,h),a=!0},this.itemEnd=function(m){l++,r.onProgress!==void 0&&r.onProgress(m,l,h),l===h&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(m){r.onError!==void 0&&r.onError(m)},this.resolveURL=function(m){return m=m.normalize("NFC"),u?u(m):m},this.setURLModifier=function(m){return u=m,this},this.addHandler=function(m,_){return f.push(m,_),this},this.removeHandler=function(m){let _=f.indexOf(m);return _!==-1&&f.splice(_,2),this},this.getHandler=function(m){for(let _=0,g=f.length;_<g;_+=2){let x=f[_],b=f[_+1];if(x.global&&(x.lastIndex=0),x.test(m))return b}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Cf=new ol,ll=class{constructor(e){this.manager=e!==void 0?e:Cf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,a){n.load(e,r,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ll.DEFAULT_MATERIAL_NAME="__DEFAULT";var ms=class extends mn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Qe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},la=class extends ms{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},ch=new Ct,Fd=new Z,Nd=new Z,ca=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new st(512,512),this.mapType=En,this.map=null,this.mapPass=null,this.matrix=new Ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Yi,this._frameExtents=new st(1,1),this._viewportCount=1,this._viewports=[new kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Fd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Fd),Nd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Nd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){ch.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ch,e.coordinateSystem,e.reversedDepth);let a=this._frameExtents,l=r?r.z/a.x:1,h=r?r.w/a.y:1,u=r?r.x/a.x:0,f=r?r.y/a.y:0;e.coordinateSystem===os||e.reversedDepth?t.set(.5*l,0,0,.5*l+u,0,.5*h,0,.5*h+f,0,0,1,0,0,0,0,1):t.set(.5*l,0,0,.5*l+u,0,.5*h,0,.5*h+f,0,0,.5,.5,0,0,0,1),t.multiply(ch)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Co=new Z,Ro=new Sn,ui=new Z,ha=class extends mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ct,this.projectionMatrix=new Ct,this.projectionMatrixInverse=new Ct,this.coordinateSystem=Bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Co,Ro,ui),ui.x===1&&ui.y===1&&ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Co,Ro,ui.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Co,Ro,ui),ui.x===1&&ui.y===1&&ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Co,Ro,ui.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},qi=new Z,Ud=new st,Od=new st,pn=class extends ha{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ho*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(zc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ho*2*Math.atan(Math.tan(zc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(qi.x,qi.y).multiplyScalar(-e/qi.z),qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(qi.x,qi.y).multiplyScalar(-e/qi.z)}getViewSize(e,t){return this.getViewBounds(e,Ud,Od),t.subVectors(Od,Ud)}setViewOffset(e,t,n,r,a,l){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=a,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(zc*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,a=-.5*r,l=this.view;if(this.view!==null&&this.view.enabled){let u=l.fullWidth,f=l.fullHeight;a+=l.offsetX*r/u,t-=l.offsetY*n/f,r*=l.width/u,n*=l.height/f}let h=this.filmOffset;h!==0&&(a+=e*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var mh=class extends ca{constructor(){super(new pn(90,1,.5,500)),this.isPointLightShadow=!0}},ua=class extends ms{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new mh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},da=class extends ha{constructor(e=-1,t=1,n=1,r=-1,a=.1,l=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=a,this.far=l,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,a,l){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=a,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=n-e,l=n+e,h=r+t,u=r-t;if(this.view!==null&&this.view.enabled){let f=(this.right-this.left)/this.view.fullWidth/this.zoom,m=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=f*this.view.offsetX,l=a+f*this.view.width,h-=m*this.view.offsetY,u=h-m*this.view.height}this.projectionMatrix.makeOrthographic(a,l,h,u,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},gh=class extends ca{constructor(){super(new da(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},gs=class extends ms{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.target=new mn,this.shadow=new gh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var es=-90,ts=1,_s=class extends mn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new pn(es,ts,e,t);r.layers=this.layers,this.add(r);let a=new pn(es,ts,e,t);a.layers=this.layers,this.add(a);let l=new pn(es,ts,e,t);l.layers=this.layers,this.add(l);let h=new pn(es,ts,e,t);h.layers=this.layers,this.add(h);let u=new pn(es,ts,e,t);u.layers=this.layers,this.add(u);let f=new pn(es,ts,e,t);f.layers=this.layers,this.add(f)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,a,l,h,u]=t;for(let f of t)this.remove(f);if(e===Bn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),l.up.set(0,0,1),l.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),u.up.set(0,1,0),u.lookAt(0,0,-1);else if(e===os)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),l.up.set(0,0,-1),l.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),u.up.set(0,-1,0),u.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let f of t)this.add(f),f.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,l,h,u,f,m]=this.children,_=e.getRenderTarget(),g=e.getActiveCubeFace(),x=e.getActiveMipmapLevel(),b=e.xr.enabled;e.xr.enabled=!1;let I=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let M=!1;e.isWebGLRenderer===!0?M=e.state.buffers.depth.getReversed():M=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),M&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,1,r),M&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,2,r),M&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(n,3,r),M&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(n,4,r),M&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),n.texture.mipmapsAutoUpdate=I,e.setRenderTarget(n,5,r),M&&e.autoClear===!1&&e.clearDepth(),e.render(t,m),e.setRenderTarget(_,g,x),e.xr.enabled=b,n.texture.needsPMREMUpdate=!0}},cl=class extends pn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var $h="\\[\\]\\.:\\/",Mv=new RegExp("["+$h+"]","g"),Yh="[^"+$h+"]",bv="[^"+$h.replace("\\.","")+"]",wv=/((?:WC+[\/:])*)/.source.replace("WC",Yh),Ev=/(WCOD+)?/.source.replace("WCOD",bv),Tv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yh),Av=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yh),Cv=new RegExp("^"+wv+Ev+Tv+Av+"$"),Rv=["material","materials","bones","map"],Po=["__proto__","constructor","prototype"],_h=class{constructor(e,t,n){let r=n||Gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=n.length;r!==a;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Gt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Mv,"")}static parseTrackName(e){let t=Cv.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let a=n.nodeName.substring(r+1);Rv.indexOf(a)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=a)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(a){for(let l=0;l<a.length;l++){let h=a[l];if(h.name===t||h.uuid===t)return h;let u=n(h.children);if(u)return u}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,a=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){it("PropertyBinding: No target node found for track: "+this.path+".");return}if(Po.includes(n)||Po.includes(t.objectIndex)||Po.includes(r)||Po.includes(a)){nt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let f=t.objectIndex;switch(n){case"materials":if(!e.material){nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){nt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){nt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let m=0;m<e.length;m++)if(e[m].name===f){f=m;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){nt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){nt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(f!==void 0){if(e[f]===void 0){nt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[f]}}let l=e[r];if(l===void 0){let f=t.nodeName;nt("PropertyBinding: Trying to update property for track: "+f+"."+r+" but it wasn't found.",e);return}let h=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?h=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(h=this.Versioning.MatrixWorldNeedsUpdate);let u=this.BindingType.Direct;if(a!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}if(l[a]===void 0){nt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}u=this.BindingType.ArrayElement,this.resolvedProperty=l,this.propertyIndex=a}else l.fromArray!==void 0&&l.toArray!==void 0?(u=this.BindingType.HasFromToArray,this.resolvedProperty=l):Array.isArray(l)?(u=this.BindingType.EntireArray,this.resolvedProperty=l):this.propertyName=r;this.getValue=this.GetterByBindingType[u],this.setValue=this.SetterByBindingTypeAndVersioning[u][h]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Gt.Composite=_h;Gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Gt.prototype.GetterByBindingType=[Gt.prototype._getValue_direct,Gt.prototype._getValue_array,Gt.prototype._getValue_arrayElement,Gt.prototype._getValue_toArray];Gt.prototype.SetterByBindingTypeAndVersioning=[[Gt.prototype._setValue_direct,Gt.prototype._setValue_direct_setNeedsUpdate,Gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_array,Gt.prototype._setValue_array_setNeedsUpdate,Gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_arrayElement,Gt.prototype._setValue_arrayElement_setNeedsUpdate,Gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_fromArray,Gt.prototype._setValue_fromArray_setNeedsUpdate,Gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var kb=new Float32Array(1);var Bd=new Ct,fa=class{constructor(e,t,n=0,r=1/0){this.ray=new Ks(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new hs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):nt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Bd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Bd),this}intersectObject(e,t=!0,n=[]){return vh(e,this,n,t),n.sort(kd),n}intersectObjects(e,t=!0,n=[]){for(let r=0,a=e.length;r<a;r++)vh(e[r],this,n,t);return n.sort(kd),n}};function kd(i,e){return i.distance-e.distance}function vh(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let a=i.children;for(let l=0,h=a.length;l<h;l++)vh(a[l],e,t,!0)}}var yh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let a=this.elements;return a[0]=e,a[2]=t,a[1]=n,a[3]=r,this}};var zd=new Z,Io=new Z,ns=new Z,is=new Z,hh=new Z,Pv=new Z,Iv=new Z,pa=class{constructor(e=new Z,t=new Z){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){zd.subVectors(e,this.start),Io.subVectors(this.end,this.start);let n=Io.dot(Io);if(n===0)return 0;let a=Io.dot(zd)/n;return t&&(a=lt(a,0,1)),a}closestPointToPoint(e,t,n){let r=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(r).add(this.start)}distanceSqToLine3(e,t=Pv,n=Iv){let r=10000000000000001e-32,a,l,h=this.start,u=e.start,f=this.end,m=e.end;ns.subVectors(f,h),is.subVectors(m,u),hh.subVectors(h,u);let _=ns.dot(ns),g=is.dot(is),x=is.dot(hh);if(_<=r&&g<=r)return t.copy(h),n.copy(u),t.distanceToSquared(n);if(_<=r)a=0,l=x/g,l=lt(l,0,1);else{let b=ns.dot(hh);if(g<=r)l=0,a=lt(-b/_,0,1);else{let I=ns.dot(is),M=_*g-I*I;M!==0?a=lt((I*x-b*g)/M,0,1):a=0,l=(I*a+x)/g,l<0?(l=0,a=lt(-b/_,0,1)):l>1&&(l=1,a=lt((I-b)/_,0,1))}}return t.copy(h).addScaledVector(ns,a),n.copy(u).addScaledVector(is,l),t.distanceToSquared(n)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function Zh(i,e,t,n){let r=Lv(n);switch(t){case Bh:return i*e;case ml:return i*e/r.components*r.byteLength;case gl:return i*e/r.components*r.byteLength;case tr:return i*e*2/r.components*r.byteLength;case _l:return i*e*2/r.components*r.byteLength;case kh:return i*e*3/r.components*r.byteLength;case ei:return i*e*4/r.components*r.byteLength;case vl:return i*e*4/r.components*r.byteLength;case va:case ya:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case xa:case Sa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case xl:case Ml:return Math.max(i,16)*Math.max(e,8)/4;case yl:case Sl:return Math.max(i,8)*Math.max(e,8)/2;case bl:case wl:case Tl:case Al:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case El:case Ma:case Cl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Rl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Pl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Il:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ll:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Dl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Fl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Nl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ul:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ol:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Bl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case kl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case zl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Vl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Gl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Hl:case Wl:case Xl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ql:case $l:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ba:case Yl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Lv(i){switch(i){case En:case Fh:return{byteLength:1,components:1};case xs:case Nh:case Qn:return{byteLength:2,components:1};case fl:case pl:return{byteLength:2,components:4};case Kn:case dl:case Dn:return{byteLength:4,components:1};case Uh:case Oh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?it("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Jf(){let i=null,e=!1,t=null,n=null;function r(a,l){n=i.requestAnimationFrame(r),t(a,l)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){i=a}}}function Fv(i){let e=new WeakMap;function t(u,f){let m=u.array,_=u.usage,g=m.byteLength,x=i.createBuffer();i.bindBuffer(f,x),i.bufferData(f,m,_),u.onUploadCallback();let b;if(m instanceof Float32Array)b=i.FLOAT;else if(typeof Float16Array<"u"&&m instanceof Float16Array)b=i.HALF_FLOAT;else if(m instanceof Uint16Array)b=i.UNSIGNED_SHORT;else if(m instanceof Int16Array)b=i.SHORT;else if(m instanceof Uint32Array)b=i.UNSIGNED_INT;else if(m instanceof Int32Array)b=i.INT;else if(m instanceof Int8Array)b=i.BYTE;else if(m instanceof Uint8Array)b=i.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)b=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:x,type:b,bytesPerElement:m.BYTES_PER_ELEMENT,version:u.version,size:g}}function n(u,f,m){let _=f.array,g=f.updateRanges;if(i.bindBuffer(m,u),g.length===0)i.bufferSubData(m,0,_);else{g.sort(r);let x=0;for(let b=1;b<g.length;b++){let I=g[x],M=g[b];M.start<=I.start+I.count+1?I.count=Math.max(I.count,M.start+M.count-I.start):(++x,g[x]=M)}g.length=x+1;for(let b=0,I=g.length;b<I;b++){let M=g[b];i.bufferSubData(m,M.start*_.BYTES_PER_ELEMENT,_,M.start,M.count)}f.clearUpdateRanges()}f.onUploadCallback()}function r(u,f){return u.start-f.start}function a(u){return u.isInterleavedBufferAttribute&&(u=u.data),e.get(u)}function l(u){u.isInterleavedBufferAttribute&&(u=u.data);let f=e.get(u);f&&(i.deleteBuffer(f.buffer),e.delete(u))}function h(u,f){if(u.isInterleavedBufferAttribute&&(u=u.data),u.isGLBufferAttribute){let _=e.get(u);(!_||_.version<u.version)&&e.set(u,{buffer:u.buffer,type:u.type,bytesPerElement:u.elementSize,version:u.version});return}let m=e.get(u);if(m===void 0)e.set(u,t(u,f));else if(m.version<u.version){if(m.size!==u.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(m.buffer,u,f),m.version=u.version}}return{get:a,remove:l,update:h}}var Nv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Uv=`#ifdef USE_ALPHAHASH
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
#endif`,Ov=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,kv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vv=`#ifdef USE_AOMAP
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
#endif`,Gv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Hv=`#ifdef USE_BATCHING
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
#endif`,Wv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Xv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$v=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Yv=`#ifdef USE_IRIDESCENCE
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
#endif`,Zv=`#ifdef USE_BUMPMAP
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
#endif`,Jv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,jv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Kv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ey=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ty=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ny=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,iy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ry=`#define PI 3.141592653589793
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
} // validated`,sy=`vec3 transformedNormal = objectNormal;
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
#endif`,ay=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,oy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ly=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hy="gl_FragColor = linearToOutputTexel( gl_FragColor );",uy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,dy=`#ifdef USE_ENVMAP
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
#endif`,fy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,py=`#ifdef USE_ENVMAP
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
#endif`,my=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gy=`#ifdef USE_ENVMAP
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
#endif`,_y=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,yy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sy=`#ifdef USE_GRADIENTMAP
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
}`,My=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,by=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ey=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ty=`#ifdef USE_ANISOTROPY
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
#endif`,Ay=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Cy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ry=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Py=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Iy=`PhysicalMaterial material;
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
#endif`,Ly=`uniform sampler2D dfgLUT;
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
}`,Dy=`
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
#endif`,Fy=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ny=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Uy=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Oy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,By=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ky=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Vy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Hy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Wy=`#if defined( USE_POINTS_UV )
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
#endif`,Xy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$y=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Yy=`#if defined( USE_MORPHCOLORS )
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
#endif`,Zy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jy=`#ifdef USE_MORPHTARGETS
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
#endif`,jy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ky=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Qy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ex=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ix=`#ifdef USE_NORMALMAP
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
#endif`,rx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,sx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ax=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ox=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,hx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ux=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,px=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,mx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_x=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,yx=`float getShadowMask() {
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
}`,xx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Sx=`#ifdef USE_SKINNING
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
#endif`,Mx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bx=`#ifdef USE_SKINNING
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
#endif`,wx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ex=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Tx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ax=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Cx=`#ifdef USE_TRANSMISSION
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
#endif`,Rx=`#ifdef USE_TRANSMISSION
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
#endif`,Px=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ix=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Fx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Nx=`uniform sampler2D t2D;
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
}`,Ux=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ox=`uniform float backgroundBlurriness;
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
}`,Bx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zx=`#include <common>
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
}`,Vx=`#if DEPTH_PACKING == 3200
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
}`,Gx=`#define DISTANCE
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
}`,Hx=`#define DISTANCE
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
}`,Wx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Xx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qx=`uniform float scale;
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
}`,$x=`uniform vec3 diffuse;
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
}`,Yx=`#include <common>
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
}`,Zx=`uniform vec3 diffuse;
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
}`,Jx=`#define LAMBERT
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
}`,jx=`#define LAMBERT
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
}`,Kx=`#define MATCAP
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
}`,Qx=`#define MATCAP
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
}`,eS=`#define NORMAL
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
}`,tS=`#define NORMAL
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
}`,nS=`#define PHONG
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
}`,iS=`#define PHONG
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
}`,rS=`#define STANDARD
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
}`,sS=`#define STANDARD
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
}`,aS=`#define TOON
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
}`,oS=`#define TOON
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
}`,lS=`uniform float size;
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
}`,cS=`uniform vec3 diffuse;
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
}`,hS=`#include <common>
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
}`,uS=`uniform vec3 color;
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
}`,dS=`uniform float rotation;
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
}`,fS=`uniform vec3 diffuse;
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
}`,pt={alphahash_fragment:Nv,alphahash_pars_fragment:Uv,alphamap_fragment:Ov,alphamap_pars_fragment:Bv,alphatest_fragment:kv,alphatest_pars_fragment:zv,aomap_fragment:Vv,aomap_pars_fragment:Gv,batching_pars_vertex:Hv,batching_vertex:Wv,begin_vertex:Xv,beginnormal_vertex:qv,bsdfs:$v,iridescence_fragment:Yv,bumpmap_pars_fragment:Zv,clipping_planes_fragment:Jv,clipping_planes_pars_fragment:jv,clipping_planes_pars_vertex:Kv,clipping_planes_vertex:Qv,color_fragment:ey,color_pars_fragment:ty,color_pars_vertex:ny,color_vertex:iy,common:ry,defaultnormal_vertex:sy,displacementmap_pars_vertex:ay,displacementmap_vertex:oy,emissivemap_fragment:ly,emissivemap_pars_fragment:cy,colorspace_fragment:hy,colorspace_pars_fragment:uy,envmap_fragment:dy,envmap_common_pars_fragment:fy,envmap_pars_fragment:py,envmap_pars_vertex:my,envmap_physical_pars_fragment:Ty,envmap_vertex:gy,fog_vertex:_y,fog_pars_vertex:vy,fog_fragment:yy,fog_pars_fragment:xy,gradientmap_pars_fragment:Sy,lightmap_pars_fragment:My,lights_lambert_fragment:by,lights_lambert_pars_fragment:wy,lights_pars_begin:Ey,lights_toon_fragment:Ay,lights_toon_pars_fragment:Cy,lights_phong_fragment:Ry,lights_phong_pars_fragment:Py,lights_physical_fragment:Iy,lights_physical_pars_fragment:Ly,lights_fragment_begin:Dy,lights_fragment_maps:Fy,lights_fragment_end:Ny,lightprobes_pars_fragment:Uy,logdepthbuf_fragment:Oy,logdepthbuf_pars_fragment:By,logdepthbuf_pars_vertex:ky,logdepthbuf_vertex:zy,map_fragment:Vy,map_pars_fragment:Gy,map_particle_fragment:Hy,map_particle_pars_fragment:Wy,metalnessmap_fragment:Xy,metalnessmap_pars_fragment:qy,morphinstance_vertex:$y,morphcolor_vertex:Yy,morphnormal_vertex:Zy,morphtarget_pars_vertex:Jy,morphtarget_vertex:jy,normal_fragment_begin:Ky,normal_fragment_maps:Qy,normal_pars_fragment:ex,normal_pars_vertex:tx,normal_vertex:nx,normalmap_pars_fragment:ix,clearcoat_normal_fragment_begin:rx,clearcoat_normal_fragment_maps:sx,clearcoat_pars_fragment:ax,iridescence_pars_fragment:ox,opaque_fragment:lx,packing:cx,premultiplied_alpha_fragment:hx,project_vertex:ux,dithering_fragment:dx,dithering_pars_fragment:fx,roughnessmap_fragment:px,roughnessmap_pars_fragment:mx,shadowmap_pars_fragment:gx,shadowmap_pars_vertex:_x,shadowmap_vertex:vx,shadowmask_pars_fragment:yx,skinbase_vertex:xx,skinning_pars_vertex:Sx,skinning_vertex:Mx,skinnormal_vertex:bx,specularmap_fragment:wx,specularmap_pars_fragment:Ex,tonemapping_fragment:Tx,tonemapping_pars_fragment:Ax,transmission_fragment:Cx,transmission_pars_fragment:Rx,uv_pars_fragment:Px,uv_pars_vertex:Ix,uv_vertex:Lx,worldpos_vertex:Dx,background_vert:Fx,background_frag:Nx,backgroundCube_vert:Ux,backgroundCube_frag:Ox,cube_vert:Bx,cube_frag:kx,depth_vert:zx,depth_frag:Vx,distance_vert:Gx,distance_frag:Hx,equirect_vert:Wx,equirect_frag:Xx,linedashed_vert:qx,linedashed_frag:$x,meshbasic_vert:Yx,meshbasic_frag:Zx,meshlambert_vert:Jx,meshlambert_frag:jx,meshmatcap_vert:Kx,meshmatcap_frag:Qx,meshnormal_vert:eS,meshnormal_frag:tS,meshphong_vert:nS,meshphong_frag:iS,meshphysical_vert:rS,meshphysical_frag:sS,meshtoon_vert:aS,meshtoon_frag:oS,points_vert:lS,points_frag:cS,shadow_vert:hS,shadow_frag:uS,sprite_vert:dS,sprite_frag:fS},Ca=class extends In{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ta(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new gi(5,5,5),a=new bn({name:"CubemapFromEquirect",uniforms:Ar(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:br});a.uniforms.tEquirect.value=t;let l=new wt(r,a),h=t.minFilter;return t.minFilter===Er&&(t.minFilter=xn),new _s(1,10,this).update(e,l),t.minFilter=h,l.geometry.dispose(),l.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let a=e.getRenderTarget();for(let l=0;l<6;l++)e.setRenderTarget(this,l),e.clear(t,n,r);e.setRenderTarget(a)}},Kl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new _s(1,10,null),this._boxMesh=new wt(new gi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Ni||e.mapping===er?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Rf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,a=this._cubeCamera;r.material=n,a.renderTarget=e,a.activeMipmapLevel=t;let l=e.width>>t;e.viewport.set(0,0,l,l),a.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ql(i,e,t){return new Ca(i,{minFilter:Er,generateMipmaps:e,type:Qn,colorSpace:Xs,depthBuffer:t})}function bs(i,e,t){return new bn({name:i,uniforms:e,vertexShader:pt.cube_vert,fragmentShader:t,side:en,blending:br,depthTest:!1,depthWrite:!1})}function Rf(i){return bs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Pf(i){return bs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var pS=256,If=256,mS=512,Kh=class{constructor(e){this._cubeMapGenerator=new Kl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,a=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,l=Math.min(Math.max(Zl(6/a),16),pS),h=Math.min(2*l,If),u=2/h,f=2/l,m=Math.max(Math.sqrt(Math.max(a*a-f*f/3-u*u/6,0)),.25*f);n!==null&&n.width!==l&&(n.dispose(),n=null),n===null&&(n=Ql(l,!1,!1),n.texture.minFilter=xn);let _=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=gS());let g=this._blurMaterial.uniforms;return g.envMap.value=_.texture,g.falloff.value=-.5/(m*m),g.level.value=Math.log2(_.width/h),g.sourceSize.value=h,g.radius.value=l>16?Math.ceil(4*m/u):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,r=e.mapping===Ni||e.mapping===er?t[0].width||t[0].image.width:t.width/8,a=Math.min(Math.max(Zl(r),If),mS);return this._sourceTarget!==null&&this._sourceTarget.width!==a&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ql(a,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function gS(){return bs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ue={common:{diffuse:{value:new Qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},envMapRotation:{value:new at},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new st(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new Qe(16777215)},opacity:{value:1},center:{value:new st(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},Si={basic:{uniforms:gn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.fog]),vertexShader:pt.meshbasic_vert,fragmentShader:pt.meshbasic_frag},lambert:{uniforms:gn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new Qe(0)},envMapIntensity:{value:1}}]),vertexShader:pt.meshlambert_vert,fragmentShader:pt.meshlambert_frag},phong:{uniforms:gn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new Qe(0)},specular:{value:new Qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:pt.meshphong_vert,fragmentShader:pt.meshphong_frag},standard:{uniforms:gn([Ue.common,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.roughnessmap,Ue.metalnessmap,Ue.fog,Ue.lights,{emissive:{value:new Qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag},toon:{uniforms:gn([Ue.common,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.gradientmap,Ue.fog,Ue.lights,{emissive:{value:new Qe(0)}}]),vertexShader:pt.meshtoon_vert,fragmentShader:pt.meshtoon_frag},matcap:{uniforms:gn([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,{matcap:{value:null}}]),vertexShader:pt.meshmatcap_vert,fragmentShader:pt.meshmatcap_frag},points:{uniforms:gn([Ue.points,Ue.fog]),vertexShader:pt.points_vert,fragmentShader:pt.points_frag},dashed:{uniforms:gn([Ue.common,Ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pt.linedashed_vert,fragmentShader:pt.linedashed_frag},depth:{uniforms:gn([Ue.common,Ue.displacementmap]),vertexShader:pt.depth_vert,fragmentShader:pt.depth_frag},normal:{uniforms:gn([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,{opacity:{value:1}}]),vertexShader:pt.meshnormal_vert,fragmentShader:pt.meshnormal_frag},sprite:{uniforms:gn([Ue.sprite,Ue.fog]),vertexShader:pt.sprite_vert,fragmentShader:pt.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pt.background_vert,fragmentShader:pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new at}},vertexShader:pt.backgroundCube_vert,fragmentShader:pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pt.cube_vert,fragmentShader:pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pt.equirect_vert,fragmentShader:pt.equirect_frag},distance:{uniforms:gn([Ue.common,Ue.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pt.distance_vert,fragmentShader:pt.distance_frag},shadow:{uniforms:gn([Ue.lights,Ue.fog,{color:{value:new Qe(0)},opacity:{value:1}}]),vertexShader:pt.shadow_vert,fragmentShader:pt.shadow_frag}};Si.physical={uniforms:gn([Si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new st(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new at},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new Qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new st},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new Qe(0)},specularColor:{value:new Qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new st},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag};var Jl={r:0,b:0,g:0},_S=new Ct,jf=new at;jf.set(-1,0,0,0,1,0,0,0,1);function vS(i,e,t,n,r,a){let l=new Qe(0),h=r===!0?0:1,u,f,m=null,_=0,g=null,x=new WeakMap,b=null;function I(B){let L=B.isScene===!0?B.background:null;if(L&&L.isTexture){let v=L.mapping;(v===Ni||v===er||v===ga||v===_a)&&B.backgroundBlurriness>0&&L.isPMREMTexture===!1?L=M(B):L=e.get(L)}return L}function M(B){let L=B.background,v=x.get(B);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},x.set(B,v));let w=B.backgroundBlurriness;if(v.texture!==L||v.version!==L.pmremVersion||v.blurriness!==w){let z=L.image;if(!(z&&(L.isCubeTexture===!0?z.length===6&&z.includes(void 0)===!1:z.height>0)))return null;b===null&&(b=new Kh(i)),v.renderTarget=b.fromTexture(L,w,v.renderTarget),v.texture!==L&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),L.addEventListener("dispose",v.onTextureDispose),v.texture=L),v.version=L.pmremVersion,v.blurriness=w}return v.renderTarget.texture}function S(B){let L=!1,v=I(B);v===null?F(l,h):v&&v.isColor&&(F(v,1),L=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(i.autoClear||L)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function P(B,L){let v=I(L);v&&v.isCubeTexture?(f===void 0&&(f=new wt(new gi(1,1,1),new bn({name:"BackgroundCubeMaterial",uniforms:Ar(Si.backgroundCube.uniforms),vertexShader:Si.backgroundCube.vertexShader,fragmentShader:Si.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(w,z,k){this.matrixWorld.copyPosition(k.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(f)),f.material.uniforms.envMap.value=v,f.material.uniforms.backgroundBlurriness.value=L.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(_S.makeRotationFromEuler(L.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&f.material.uniforms.backgroundRotation.value.premultiply(jf),f.material.toneMapped=_t.getTransfer(v.colorSpace)!==At,(m!==v||_!==v.version||g!==i.toneMapping)&&(f.material.needsUpdate=!0,m=v,_=v.version,g=i.toneMapping),f.layers.enableAll(),B.unshift(f,f.geometry,f.material,0,0,null)):v&&v.isTexture&&(u===void 0&&(u=new wt(new Zi(2,2),new bn({name:"BackgroundMaterial",uniforms:Ar(Si.background.uniforms),vertexShader:Si.background.vertexShader,fragmentShader:Si.background.fragmentShader,side:Qi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(u)),u.material.uniforms.t2D.value=v,u.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,u.material.toneMapped=_t.getTransfer(v.colorSpace)!==At,v.matrixAutoUpdate===!0&&v.updateMatrix(),u.material.uniforms.uvTransform.value.copy(v.matrix),(m!==v||_!==v.version||g!==i.toneMapping)&&(u.material.needsUpdate=!0,m=v,_=v.version,g=i.toneMapping),u.layers.enableAll(),B.unshift(u,u.geometry,u.material,0,0,null))}function F(B,L){B.getRGB(Jl,qh(i)),t.buffers.color.setClear(Jl.r,Jl.g,Jl.b,L,a)}function D(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),x=new WeakMap,b!==null&&(b.dispose(),b=null)}return{getClearColor:function(){return l},setClearColor:function(B,L=1){l.set(B),h=L,F(l,h)},getClearAlpha:function(){return h},setClearAlpha:function(B){h=B,F(l,h)},render:S,addToRenderList:P,dispose:D}}function yS(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=g(null),a=r,l=!1;function h(H,N,W,K,ie){let ue=!1,j=_(H,K,W,N);a!==j&&(a=j,f(a.object)),ue=x(H,K,W,ie),ue&&b(H,K,W,ie),ie!==null&&e.update(ie,i.ELEMENT_ARRAY_BUFFER),(ue||l)&&(l=!1,D(H,N,W,K),ie!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(ie).buffer))}function u(){return i.createVertexArray()}function f(H){return i.bindVertexArray(H)}function m(H){return i.deleteVertexArray(H)}function _(H,N,W,K){let ie=K.wireframe===!0,ue=n[N.id];ue===void 0&&(ue={},n[N.id]=ue);let j=H.isInstancedMesh===!0?H.id:0,pe=ue[j];pe===void 0&&(pe={},ue[j]=pe);let se=pe[W.id];se===void 0&&(se={},pe[W.id]=se);let me=se[ie];return me===void 0&&(me=g(u()),se[ie]=me),me}function g(H){let N=[],W=[],K=[];for(let ie=0;ie<t;ie++)N[ie]=0,W[ie]=0,K[ie]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:W,attributeDivisors:K,object:H,attributes:{},index:null}}function x(H,N,W,K){let ie=a.attributes,ue=N.attributes,j=0,pe=W.getAttributes();for(let se in pe)if(pe[se].location>=0){let Ne=ie[se],Ge=ue[se];if(Ge===void 0&&(se==="instanceMatrix"&&H.instanceMatrix&&(Ge=H.instanceMatrix),se==="instanceColor"&&H.instanceColor&&(Ge=H.instanceColor)),Ne===void 0||Ne.attribute!==Ge||Ge&&Ne.data!==Ge.data)return!0;j++}return a.attributesNum!==j||a.index!==K}function b(H,N,W,K){let ie={},ue=N.attributes,j=0,pe=W.getAttributes();for(let se in pe)if(pe[se].location>=0){let Ne=ue[se];Ne===void 0&&(se==="instanceMatrix"&&H.instanceMatrix&&(Ne=H.instanceMatrix),se==="instanceColor"&&H.instanceColor&&(Ne=H.instanceColor));let Ge={};Ge.attribute=Ne,Ne&&Ne.data&&(Ge.data=Ne.data),ie[se]=Ge,j++}a.attributes=ie,a.attributesNum=j,a.index=K}function I(){let H=a.newAttributes;for(let N=0,W=H.length;N<W;N++)H[N]=0}function M(H){S(H,0)}function S(H,N){let W=a.newAttributes,K=a.enabledAttributes,ie=a.attributeDivisors;W[H]=1,K[H]===0&&(i.enableVertexAttribArray(H),K[H]=1),ie[H]!==N&&(i.vertexAttribDivisor(H,N),ie[H]=N)}function P(){let H=a.newAttributes,N=a.enabledAttributes;for(let W=0,K=N.length;W<K;W++)N[W]!==H[W]&&(i.disableVertexAttribArray(W),N[W]=0)}function F(H,N,W,K,ie,ue,j){j===!0?i.vertexAttribIPointer(H,N,W,ie,ue):i.vertexAttribPointer(H,N,W,K,ie,ue)}function D(H,N,W,K){I();let ie=K.attributes,ue=W.getAttributes(),j=N.defaultAttributeValues;for(let pe in ue){let se=ue[pe];if(se.location>=0){let me=ie[pe];if(me===void 0&&(pe==="instanceMatrix"&&H.instanceMatrix&&(me=H.instanceMatrix),pe==="instanceColor"&&H.instanceColor&&(me=H.instanceColor)),me!==void 0){let Ne=me.normalized,Ge=me.itemSize,ut=e.get(me);if(ut===void 0)continue;let de=ut.buffer,De=ut.type,Be=ut.bytesPerElement,ke=De===i.INT||De===i.UNSIGNED_INT||me.gpuType===dl;if(me.isInterleavedBufferAttribute){let Ee=me.data,Je=Ee.isInterleavedBuffer===!0?Ee.stride:Ee.itemSize,It=me.offset;if(Ee.isInstancedInterleavedBuffer||Ee.isInstancedBufferAttribute){for(let ge=0;ge<se.locationSize;ge++)S(se.location+ge,Ee.meshPerAttribute);H.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=Ee.meshPerAttribute*Ee.count)}else for(let ge=0;ge<se.locationSize;ge++)M(se.location+ge);i.bindBuffer(i.ARRAY_BUFFER,de);for(let ge=0;ge<se.locationSize;ge++)F(se.location+ge,Ge/se.locationSize,De,Ne,Je*Be,(It+Ge/se.locationSize*ge)*Be,ke)}else{if(me.isInstancedBufferAttribute){for(let Ee=0;Ee<se.locationSize;Ee++)S(se.location+Ee,me.meshPerAttribute);H.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let Ee=0;Ee<se.locationSize;Ee++)M(se.location+Ee);i.bindBuffer(i.ARRAY_BUFFER,de);for(let Ee=0;Ee<se.locationSize;Ee++)F(se.location+Ee,Ge/se.locationSize,De,Ne,Ge*Be,Ge/se.locationSize*Ee*Be,ke)}}else if(j!==void 0){let Ne=j[pe];if(Ne!==void 0)switch(Ne.length){case 2:i.vertexAttrib2fv(se.location,Ne);break;case 3:i.vertexAttrib3fv(se.location,Ne);break;case 4:i.vertexAttrib4fv(se.location,Ne);break;default:i.vertexAttrib1fv(se.location,Ne)}}}}P()}function B(){z();for(let H in n){let N=n[H];for(let W in N){let K=N[W];for(let ie in K){let ue=K[ie];for(let j in ue)m(ue[j].object),delete ue[j];delete K[ie]}}delete n[H]}}function L(H){if(n[H.id]===void 0)return;let N=n[H.id];for(let W in N){let K=N[W];for(let ie in K){let ue=K[ie];for(let j in ue)m(ue[j].object),delete ue[j];delete K[ie]}}delete n[H.id]}function v(H){for(let N in n){let W=n[N];for(let K in W){let ie=W[K];if(ie[H.id]===void 0)continue;let ue=ie[H.id];for(let j in ue)m(ue[j].object),delete ue[j];delete ie[H.id]}}}function w(H){for(let N in n){let W=n[N],K=H.isInstancedMesh===!0?H.id:0,ie=W[K];if(ie!==void 0){for(let ue in ie){let j=ie[ue];for(let pe in j)m(j[pe].object),delete j[pe];delete ie[ue]}delete W[K],Object.keys(W).length===0&&delete n[N]}}}function z(){k(),l=!0,a!==r&&(a=r,f(a.object))}function k(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:h,reset:z,resetDefaultState:k,dispose:B,releaseStatesOfGeometry:L,releaseStatesOfObject:w,releaseStatesOfProgram:v,initAttributes:I,enableAttribute:M,disableUnusedAttributes:P}}function xS(i,e,t){let n;function r(u){n=u}function a(u,f){i.drawArrays(n,u,f),t.update(f,n,1)}function l(u,f,m){m!==0&&(i.drawArraysInstanced(n,u,f,m),t.update(f,n,m))}function h(u,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,u,0,f,0,m);let g=0;for(let x=0;x<m;x++)g+=f[x];t.update(g,n,1)}this.setMode=r,this.render=a,this.renderInstances=l,this.renderMultiDraw=h}function SS(i,e,t,n){let r;function a(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function l(v){return!(v!==ei&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(v){let w=v===Qn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==En&&v!==Dn&&!w&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function u(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let f=t.precision!==void 0?t.precision:"highp",m=u(f);m!==f&&(it("WebGLRenderer:",f,"not supported, using",m,"instead."),f=m);let _=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),g=t.logarithmicDepthBuffer===!0&&_===!1;t.reversedDepthBuffer===!0&&_===!1&&it("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&_===!0&&it("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let x=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),I=i.getParameter(i.MAX_TEXTURE_SIZE),M=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),S=i.getParameter(i.MAX_VERTEX_ATTRIBS),P=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),F=i.getParameter(i.MAX_VARYING_VECTORS),D=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),B=i.getParameter(i.MAX_SAMPLES),L=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:u,textureFormatReadable:l,textureTypeReadable:h,precision:f,logarithmicDepthBuffer:g,reversedDepthBuffer:_,maxTextures:x,maxVertexTextures:b,maxTextureSize:I,maxCubemapSize:M,maxAttributes:S,maxVertexUniforms:P,maxVaryings:F,maxFragmentUniforms:D,maxSamples:B,samples:L}}function MS(i){let e=this,t=null,n=0,r=!1,a=!1,l=new yn,h=new at,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(_,g){let x=_.length!==0||g||n!==0||r;return r=g,n=_.length,x},this.beginShadows=function(){a=!0,m(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(_,g){t=m(_,g,0)},this.setState=function(_,g,x){let b=_.clippingPlanes,I=_.clipIntersection,M=_.clipShadows,S=i.get(_);if(!r||b===null||b.length===0||a&&!M)a?m(null):f();else{let P=a?0:n,F=P*4,D=S.clippingState||null;u.value=D,D=m(b,g,F,x);for(let B=0;B!==F;++B)D[B]=t[B];S.clippingState=D,this.numIntersection=I?this.numPlanes:0,this.numPlanes+=P}};function f(){u.value!==t&&(u.value=t,u.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function m(_,g,x,b){let I=_!==null?_.length:0,M=null;if(I!==0){if(M=u.value,b!==!0||M===null){let S=x+I*4,P=g.matrixWorldInverse;h.getNormalMatrix(P),(M===null||M.length<S)&&(M=new Float32Array(S));for(let F=0,D=x;F!==I;++F,D+=4)l.copy(_[F]).applyMatrix4(P,h),l.normal.toArray(M,D),M[D+3]=l.constant}u.value=M,u.needsUpdate=!0}return e.numPlanes=I,e.numIntersection=0,M}}var Lf=256,bS=3,wS=20,Kf=256,Qf=16,ES=3,TS=new Z,AS=new Qe,Ms=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Kl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,a={}){let{size:l=256,position:h=TS}=a,u=this._renderer;this._setSize(l);let f=this._allocateTarget(),m=this._getSourceTarget(!0);t>0&&(m.texture.mipmapsAutoUpdate=!1);let _=u.autoClear,g=u.autoClearColor,x=u.autoClearDepth,b=u.autoClearStencil,I=e.background;u.autoClear=!0,u.autoClearColor=!0,u.autoClearDepth=!0,u.autoClearStencil=!0,I===null&&(e.background=u.getClearColor(AS));let M=new _s(n,r,m);return M.position.copy(h),M.update(u,e),u.autoClear=_,u.autoClearColor=g,u.autoClearDepth=x,u.autoClearStencil=b,e.background=I,t>0&&(m.texture.mipmapsAutoUpdate=!0,this._blur(f,t)),this._applyPMREM(f),f}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Lf,Zl(e))}_fromTexture(e,t){e.mapping===Ni||e.mapping===er?this._setSize(e.image.length===0?Lf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Ql(e,!1,!1),n=Math.log2(e)-bS;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ql(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=CS(),this._integrationMaterial=RS());let t=this._cubeSize,n=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/Qf);for(let l=0;l<=n;l++){let h=i.lodToRoughness(l,n);if(l>n-ES)a.roughness.value=h,this._cubeMapGenerator.render(e,l,this._integrationMaterial);else{let u=h>0?Math.log2(t)+.5*Math.log2(6/(Kf*Math.pow(h,4)))+.5:0;r.roughness.value=h,r.lodBias.value=u,this._cubeMapGenerator.render(e,l,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=PS());let n=this._blurMaterial,r=n.uniforms,a=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=a.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(a,0,n)}};function CS(){return bs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Kf}u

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
	`)}function RS(){return bs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Qf}},`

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
	`)}function PS(){return bs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${wS}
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
	`)}function IS(i){let e=new WeakMap,t=new WeakMap,n=null;function r(g,x=!1){return g==null?null:x?l(g):a(g)}function a(g){if(g&&g.isTexture){let x=g.mapping;if(x===ga||x===_a)if(e.has(g)){let b=e.get(g).texture;return h(b,g.mapping)}else{let b=g.image;if(b&&b.height>0){let I=new Ca(b.height);return I.fromEquirectangularTexture(i,g),e.set(g,I),g.addEventListener("dispose",f),h(I.texture,g.mapping)}else return null}}return g}function l(g){if(g&&g.isTexture&&g.isPMREMTexture!==!0){let x=g.mapping,b=x===ga||x===_a,I=x===Ni||x===er;if(b||I){let M=t.get(g),S=M!==void 0?M.texture.pmremVersion:0;if(g.isRenderTargetTexture&&g.pmremVersion!==S)return n===null&&(n=new Ms(i)),M=b?n.fromEquirectangular(g,M):n.fromCubemap(g,M),M.texture.pmremVersion=g.pmremVersion,t.set(g,M),M.texture;if(M!==void 0)return M.texture;{let P=g.image;return b&&P&&P.height>0||I&&P&&u(P)?(n===null&&(n=new Ms(i)),M=b?n.fromEquirectangular(g):n.fromCubemap(g),M.texture.pmremVersion=g.pmremVersion,t.set(g,M),g.addEventListener("dispose",m),M.texture):null}}}return g}function h(g,x){return x===ga?g.mapping=Ni:x===_a&&(g.mapping=er),g}function u(g){let x=0,b=6;for(let I=0;I<b;I++)g[I]!==void 0&&x++;return x===b}function f(g){let x=g.target;x.removeEventListener("dispose",f);let b=e.get(x);b!==void 0&&(e.delete(x),b.dispose())}function m(g){let x=g.target;x.removeEventListener("dispose",m);let b=t.get(x);b!==void 0&&(t.delete(x),b.dispose())}function _(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:_}}function LS(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&kn("WebGLRenderer: "+n+" extension not supported."),r}}}function DS(i,e,t,n){let r={},a=new WeakMap,l=new FinalizationRegistry(b=>delete r[b]);function h(b){u(b.target)}function u(b){b.index!==null&&e.remove(b.index);for(let M in b.attributes)e.remove(b.attributes[M]);b.removeEventListener("dispose",h),delete r[b.id],l.unregister(b);let I=a.get(b);I&&(e.remove(I),a.delete(b)),n.releaseStatesOfGeometry(b),b.isInstancedBufferGeometry===!0&&delete b._maxInstanceCount,t.memory.geometries--}function f(b,I){return r[I.id]!==void 0||(I.addEventListener("dispose",h),r[I.id]=new WeakRef(I),l.register(I,I.id,I),t.memory.geometries++),I}function m(b){let I=b.attributes;for(let M in I)e.update(I[M],i.ARRAY_BUFFER)}function _(b){let I=b.index,M=b.attributes.position,S=0;if(M===void 0)return;let P=I!==null?I.count:M.count-1,F=M.count>=65535?js:Js,D=new F(Math.ceil(P/3)*6,1),B=D.array;if(I!==null){let v=I.array;S=I.version;for(let w=0,z=0;w<P;w+=3){let k=v[w+0],H=v[w+1],N=v[w+2];B[z++]=k,B[z++]=H,B[z++]=H,B[z++]=N,B[z++]=N,B[z++]=k}}else{S=M.version;for(let v=0,w=0;v<P;v+=3){let z=v+0,k=v+1,H=v+2;B[w++]=z,B[w++]=k,B[w++]=k,B[w++]=H,B[w++]=H,B[w++]=z}}D.version=S;let L=a.get(b);L&&e.remove(L),a.set(b,D)}function g(b){let I=a.get(b);if(I){let M=b.index;M!==null&&I.version<M.version&&_(b)}else _(b);return a.get(b)}function x(){for(let b in r){let I=r[b].deref();I!==void 0&&u(I)}}return{get:f,update:m,getWireframeAttribute:g,dispose:x}}function FS(i,e,t){let n;function r(_){n=_}let a,l;function h(_){a=_.type,l=_.bytesPerElement}function u(_,g){i.drawElements(n,g,a,_*l),t.update(g,n,1)}function f(_,g,x){x!==0&&(i.drawElementsInstanced(n,g,a,_*l,x),t.update(g,n,x))}function m(_,g,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,g,0,a,_,0,x);let I=0;for(let M=0;M<x;M++)I+=g[M];t.update(I,n,1)}this.setMode=r,this.setIndex=h,this.render=u,this.renderInstances=f,this.renderMultiDraw=m}function NS(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,l,h){switch(t.calls++,l){case i.TRIANGLES:t.triangles+=h*(a/3);break;case i.LINES:t.lines+=h*(a/2);break;case i.LINE_STRIP:t.lines+=h*(a-1);break;case i.LINE_LOOP:t.lines+=h*a;break;case i.POINTS:t.points+=h*a;break;default:nt("WebGLInfo: Unknown draw mode:",l);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function US(i,e,t){let n=new WeakMap,r=new kt;function a(l,h,u){let f=l.morphTargetInfluences,m=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,_=m!==void 0?m.length:0,g=n.get(h);if(g===void 0||g.count!==_){let z=function(){v.dispose(),n.delete(h),h.removeEventListener("dispose",z)};g!==void 0&&g.texture.dispose();let x=h.morphAttributes.position!==void 0,b=h.morphAttributes.normal!==void 0,I=h.morphAttributes.color!==void 0,M=h.morphAttributes.position||[],S=h.morphAttributes.normal||[],P=h.morphAttributes.color||[],F=0;x===!0&&(F=1),b===!0&&(F=2),I===!0&&(F=3);let D=h.attributes.position.count*F,B=1;D>e.maxTextureSize&&(B=Math.ceil(D/e.maxTextureSize),D=e.maxTextureSize);let L=new Float32Array(D*B*4*_),v=new Ys(L,D,B,_);v.type=Dn,v.needsUpdate=!0;let w=F*4;for(let k=0;k<_;k++){let H=M[k],N=S[k],W=P[k],K=D*B*4*k;for(let ie=0;ie<H.count;ie++){let ue=ie*w;x===!0&&(r.fromBufferAttribute(H,ie),L[K+ue+0]=r.x,L[K+ue+1]=r.y,L[K+ue+2]=r.z,L[K+ue+3]=0),b===!0&&(r.fromBufferAttribute(N,ie),L[K+ue+4]=r.x,L[K+ue+5]=r.y,L[K+ue+6]=r.z,L[K+ue+7]=0),I===!0&&(r.fromBufferAttribute(W,ie),L[K+ue+8]=r.x,L[K+ue+9]=r.y,L[K+ue+10]=r.z,L[K+ue+11]=W.itemSize===4?r.w:1)}}g={count:_,texture:v,size:new st(D,B)},n.set(h,g),h.addEventListener("dispose",z)}if(l.isInstancedMesh===!0&&l.morphTexture!==null)u.getUniforms().setValue(i,"morphTexture",l.morphTexture,t);else{let x=0;for(let I=0;I<f.length;I++)x+=f[I];let b=h.morphTargetsRelative?1:1-x;u.getUniforms().setValue(i,"morphTargetBaseInfluence",b),u.getUniforms().setValue(i,"morphTargetInfluences",f)}u.getUniforms().setValue(i,"morphTargetsTexture",g.texture,t),u.getUniforms().setValue(i,"morphTargetsTextureSize",g.size)}return{update:a}}function OS(i,e,t,n,r){let a=new WeakMap;function l(f){let m=r.render.frame,_=f.geometry,g=e.get(f,_);if(a.get(g)!==m&&(e.update(g),a.set(g,m)),f.isInstancedMesh&&(f.hasEventListener("dispose",u)===!1&&f.addEventListener("dispose",u),a.get(f)!==m&&(t.update(f.instanceMatrix,i.ARRAY_BUFFER),f.instanceColor!==null&&t.update(f.instanceColor,i.ARRAY_BUFFER),a.set(f,m))),f.isSkinnedMesh){let x=f.skeleton;a.get(x)!==m&&(x.update(),a.set(x,m))}return g}function h(){a=new WeakMap}function u(f){let m=f.target;m.removeEventListener("dispose",u),n.releaseStatesOfObject(m),t.remove(m.instanceMatrix),m.instanceColor!==null&&t.remove(m.instanceColor)}return{update:l,dispose:h}}var BS={[Th]:"LINEAR_TONE_MAPPING",[Ah]:"REINHARD_TONE_MAPPING",[Ch]:"CINEON_TONE_MAPPING",[Rh]:"ACES_FILMIC_TONE_MAPPING",[Ih]:"AGX_TONE_MAPPING",[ma]:"NEUTRAL_TONE_MAPPING",[Ph]:"CUSTOM_TONE_MAPPING"};function kS(i,e,t,n,r,a){let l=new In(e,t,{type:i,depthBuffer:r,stencilBuffer:a,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),h=null,u=null,f=null,m=new cn;m.setAttribute("position",new Nt([-1,3,0,-1,-1,0,3,-1,0],3)),m.setAttribute("uv",new Nt([0,2,0,0,2,0],2));let _=new Jo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),g=new wt(m,_),x=new da(-1,1,1,-1,0,1),b=null,I=null,M=!1,S,P=null,F=[],D=!1,B=performance.now();this.setSize=function(L,v){l.setSize(L,v),h!==null&&h.setSize(L,v),u!==null&&u.setSize(L,v);for(let w=0;w<F.length;w++){let z=F[w];z.setSize&&z.setSize(L,v)}},this.setEffects=function(L){F=L,D=F.length>0&&F[0].isRenderPass===!0;let v=l.width,w=l.height;F.length>0&&h===null&&(h=new In(v,w,{type:Qn,depthBuffer:!1,stencilBuffer:!1}),u=new In(v,w,{type:Qn,depthBuffer:!1,stencilBuffer:!1}));let z=r===!0&&F.some(k=>k.needsDepthTexture===!0);z!==(l.depthTexture!==null)&&(z===!0&&f===null&&(f=new Fi(v,w),a===!0&&(f.format=yi,f.type=Tr)),l.dispose(),l.depthTexture=z?f:null,l.resolveDepthBuffer=z,l.storeMultisampledDepthBuffer=z);for(let k=0;k<F.length;k++){let H=F[k];H.setSize&&H.setSize(v,w),z&&H.needsDepthTexture===!0&&H.setDepthTexture&&H.setDepthTexture(f)}},this.begin=function(L,v){if(M||L.toneMapping===vi&&F.length===0)return!1;if(P=v,v!==null){let w=v.width,z=v.height;(l.width!==w||l.height!==z)&&this.setSize(w,z)}return D===!1&&L.setRenderTarget(l),S=L.toneMapping,L.toneMapping=vi,!0},this.hasRenderPass=function(){return D},this.end=function(L){L.toneMapping=S,M=!0;let v=performance.now(),w=(v-B)/1e3;B=v;let z=l,k=h;for(let H=0;H<F.length;H++){let N=F[H];N.enabled!==!1&&(N.render(L,k,z,w),N.needsSwap!==!1&&(z=k,k=k===h?u:h))}if(b!==L.outputColorSpace||I!==L.toneMapping){b=L.outputColorSpace,I=L.toneMapping,_.defines={},_t.getTransfer(b)===At&&(_.defines.SRGB_TRANSFER="");let H=BS[I];H&&(_.defines[H]=""),_.needsUpdate=!0}_.uniforms.tDiffuse.value=z.texture,L.setRenderTarget(P),L.render(g,x),P=null,M=!1},this.isCompositing=function(){return M},this.dispose=function(){l.dispose(),h!==null&&h.dispose(),u!==null&&u.dispose(),f!==null&&f.dispose(),m.dispose(),_.dispose()}}var ep=new Mn,tp=new Fi(1,1),np=new ia(1),ip=new Ys,rp=new qo,sp=new ta,Df=[],Ff=[],Nf=new Float32Array(16),Uf=new Float32Array(9),Of=new Float32Array(4);function ws(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,a=Df[r];if(a===void 0&&(a=new Float32Array(r),Df[r]=a),e!==0){n.toArray(a,0);for(let l=1,h=0;l!==e;++l)h+=t,i[l].toArray(a,h)}return a}function tn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function nn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function tc(i,e){let t=Ff[e];t===void 0&&(t=new Int32Array(e),Ff[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function zS(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function VS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;i.uniform2fv(this.addr,e),nn(t,e)}}function GS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(tn(t,e))return;i.uniform3fv(this.addr,e),nn(t,e)}}function HS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;i.uniform4fv(this.addr,e),nn(t,e)}}function WS(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;Of.set(n),i.uniformMatrix2fv(this.addr,!1,Of),nn(t,n)}}function XS(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;Uf.set(n),i.uniformMatrix3fv(this.addr,!1,Uf),nn(t,n)}}function qS(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;Nf.set(n),i.uniformMatrix4fv(this.addr,!1,Nf),nn(t,n)}}function $S(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function YS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;i.uniform2iv(this.addr,e),nn(t,e)}}function ZS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;i.uniform3iv(this.addr,e),nn(t,e)}}function JS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;i.uniform4iv(this.addr,e),nn(t,e)}}function jS(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function KS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;i.uniform2uiv(this.addr,e),nn(t,e)}}function QS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;i.uniform3uiv(this.addr,e),nn(t,e)}}function eM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;i.uniform4uiv(this.addr,e),nn(t,e)}}function nc(i){return i.version===0&&(i.compareFunction=Gh,i.needsUpdate=!0),i}function tM(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let a;this.type===i.SAMPLER_2D_SHADOW?a=nc(tp):a=ep,t.setTexture2D(e||a,r)}function nM(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||rp,r)}function iM(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let a;this.type===i.SAMPLER_CUBE_SHADOW?a=nc(np):a=sp,t.setTextureCube(e||a,r)}function rM(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||ip,r)}function sM(i){switch(i){case 5126:return zS;case 35664:return VS;case 35665:return GS;case 35666:return HS;case 35674:return WS;case 35675:return XS;case 35676:return qS;case 5124:case 35670:return $S;case 35667:case 35671:return YS;case 35668:case 35672:return ZS;case 35669:case 35673:return JS;case 5125:return jS;case 36294:return KS;case 36295:return QS;case 36296:return eM;case 35678:case 36198:case 36298:case 36306:case 35682:return tM;case 35679:case 36299:case 36307:return nM;case 35680:case 36300:case 36308:case 36293:return iM;case 36289:case 36303:case 36311:case 36292:return rM}}function aM(i,e){i.uniform1fv(this.addr,e)}function oM(i,e){let t=ws(e,this.size,2);i.uniform2fv(this.addr,t)}function lM(i,e){let t=ws(e,this.size,3);i.uniform3fv(this.addr,t)}function cM(i,e){let t=ws(e,this.size,4);i.uniform4fv(this.addr,t)}function hM(i,e){let t=ws(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function uM(i,e){let t=ws(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function dM(i,e){let t=ws(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function fM(i,e){i.uniform1iv(this.addr,e)}function pM(i,e){i.uniform2iv(this.addr,e)}function mM(i,e){i.uniform3iv(this.addr,e)}function gM(i,e){i.uniform4iv(this.addr,e)}function _M(i,e){i.uniform1uiv(this.addr,e)}function vM(i,e){i.uniform2uiv(this.addr,e)}function yM(i,e){i.uniform3uiv(this.addr,e)}function xM(i,e){i.uniform4uiv(this.addr,e)}function SM(i,e,t){let n=this.cache,r=e.length,a=tc(t,r);tn(n,a)||(i.uniform1iv(this.addr,a),nn(n,a));let l;this.type===i.SAMPLER_2D_SHADOW?l=nc(tp):l=ep;for(let h=0;h!==r;++h)t.setTexture2D(e[h]||l,a[h])}function MM(i,e,t){let n=this.cache,r=e.length,a=tc(t,r);tn(n,a)||(i.uniform1iv(this.addr,a),nn(n,a));for(let l=0;l!==r;++l)t.setTexture3D(e[l]||rp,a[l])}function bM(i,e,t){let n=this.cache,r=e.length,a=tc(t,r);tn(n,a)||(i.uniform1iv(this.addr,a),nn(n,a));let l;this.type===i.SAMPLER_CUBE_SHADOW?l=nc(np):l=sp;for(let h=0;h!==r;++h)t.setTextureCube(e[h]||l,a[h])}function wM(i,e,t){let n=this.cache,r=e.length,a=tc(t,r);tn(n,a)||(i.uniform1iv(this.addr,a),nn(n,a));for(let l=0;l!==r;++l)t.setTexture2DArray(e[l]||ip,a[l])}function EM(i){switch(i){case 5126:return aM;case 35664:return oM;case 35665:return lM;case 35666:return cM;case 35674:return hM;case 35675:return uM;case 35676:return dM;case 5124:case 35670:return fM;case 35667:case 35671:return pM;case 35668:case 35672:return mM;case 35669:case 35673:return gM;case 5125:return _M;case 36294:return vM;case 36295:return yM;case 36296:return xM;case 35678:case 36198:case 36298:case 36306:case 35682:return SM;case 35679:case 36299:case 36307:return MM;case 35680:case 36300:case 36308:case 36293:return bM;case 36289:case 36303:case 36311:case 36292:return wM}}var Qh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=sM(t.type)}},eu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=EM(t.type)}},tu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let a=0,l=r.length;a!==l;++a){let h=r[a];h.setValue(e,t[h.id],n)}}},Jh=/(\w+)(\])?(\[|\.)?/g;function Bf(i,e){i.seq.push(e),i.map[e.id]=e}function TM(i,e,t){let n=i.name,r=n.length;for(Jh.lastIndex=0;;){let a=Jh.exec(n),l=Jh.lastIndex,h=a[1],u=a[2]==="]",f=a[3];if(u&&(h=h|0),f===void 0||f==="["&&l+2===r){Bf(t,f===void 0?new Qh(h,i,e):new eu(h,i,e));break}else{let _=t.map[h];_===void 0&&(_=new tu(h),Bf(t,_)),t=_}}}var Ss=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let l=0;l<n;++l){let h=e.getActiveUniform(t,l),u=e.getUniformLocation(t,h.name);TM(h,u,this)}let r=[],a=[];for(let l of this.seq)l.type===e.SAMPLER_2D_SHADOW||l.type===e.SAMPLER_CUBE_SHADOW||l.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(l):a.push(l);r.length>0&&(this.seq=r.concat(a))}setValue(e,t,n,r){let a=this.map[t];a!==void 0&&a.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let a=0,l=t.length;a!==l;++a){let h=t[a],u=n[h.id];u.needsUpdate!==!1&&h.setValue(e,u.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,a=e.length;r!==a;++r){let l=e[r];l.id in t&&n.push(l)}return n}};function kf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var AM=37297,CM=0;function RM(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let l=r;l<a;l++){let h=l+1;n.push(`${h===e?">":" "} ${h}: ${t[l]}`)}return n.join(`
`)}var zf=new at;function PM(i){_t._getMatrix(zf,_t.workingColorSpace,i);let e=`mat3( ${zf.elements.map(t=>t.toFixed(4))} )`;switch(_t.getTransfer(i)){case qs:return[e,"LinearTransferOETF"];case At:return[e,"sRGBTransferOETF"];default:return it("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Vf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),a=(i.getShaderInfoLog(e)||"").trim();if(n&&a==="")return"";let l=/ERROR: 0:(\d+)/.exec(a);if(l){let h=parseInt(l[1]);return t.toUpperCase()+`

`+a+`

`+RM(i.getShaderSource(e),h)}else return a}function IM(i,e){let t=PM(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var LM={[Th]:"Linear",[Ah]:"Reinhard",[Ch]:"Cineon",[Rh]:"ACESFilmic",[Ih]:"AgX",[ma]:"Neutral",[Ph]:"Custom"};function DM(i,e){let t=LM[e];return t===void 0?(it("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var jl=new Z;function FM(){_t.getLuminanceCoefficients(jl);let i=jl.x.toFixed(4),e=jl.y.toFixed(4),t=jl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function NM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Aa).join(`
`)}function UM(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function OM(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let a=i.getActiveAttrib(e,r),l=a.name,h=1;a.type===i.FLOAT_MAT2&&(h=2),a.type===i.FLOAT_MAT3&&(h=3),a.type===i.FLOAT_MAT4&&(h=4),t[l]={type:a.type,location:i.getAttribLocation(e,l),locationSize:h}}return t}function Aa(i){return i!==""}function Gf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Hf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var BM=/^[ \t]*#include +<([\w\d./]+)>/gm;function nu(i){return i.replace(BM,kM)}function kM(i,e){let t=pt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return nu(t)}var zM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wf(i){return i.replace(zM,VM)}function VM(i,e,t,n){let r="";for(let a=parseInt(e);a<parseInt(t);a++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function Xf(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var GM={[Mr]:"SHADOWMAP_TYPE_PCF",[vs]:"SHADOWMAP_TYPE_VSM"};function HM(i){return GM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var WM={[er]:"ENVMAP_MODE_REFRACTION"};function XM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":WM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var qM={[hl]:"ENVMAP_BLENDING_MULTIPLY",[cf]:"ENVMAP_BLENDING_MIX",[hf]:"ENVMAP_BLENDING_ADD"};function $M(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":qM[i.combine]||"ENVMAP_BLENDING_NONE"}function YM(i,e,t,n){let r=i.getContext(),a=t.defines,l=t.vertexShader,h=t.fragmentShader,u=HM(t),f=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",m=XM(t),_=$M(t),g=NM(t),x=UM(a),b=r.createProgram(),I,M,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(I=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Aa).join(`
`),I.length>0&&(I+=`
`),M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Aa).join(`
`),M.length>0&&(M+=`
`)):(I=[Xf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+m:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Aa).join(`
`),M=[Xf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.envMap?"#define "+m:"",t.envMap?"#define "+_:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==vi?"#define TONE_MAPPING":"",t.toneMapping!==vi?pt.tonemapping_pars_fragment:"",t.toneMapping!==vi?DM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",pt.colorspace_pars_fragment,IM("linearToOutputTexel",t.outputColorSpace),FM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Aa).join(`
`)),l=nu(l),l=Gf(l,t),l=Hf(l,t),h=nu(h),h=Gf(h,t),h=Hf(h,t),l=Wf(l),h=Wf(h),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,I=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+I,M=["#define varying in",t.glslVersion===Hh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Hh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+M);let P=S+I+l,F=S+M+h,D=kf(r,r.VERTEX_SHADER,P),B=kf(r,r.FRAGMENT_SHADER,F);r.attachShader(b,D),r.attachShader(b,B),t.index0AttributeName!==void 0?r.bindAttribLocation(b,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(b,0,"position"),r.linkProgram(b);function L(k){if(i.debug.checkShaderErrors){let H=r.getProgramInfoLog(b)||"",N=r.getShaderInfoLog(D)||"",W=r.getShaderInfoLog(B)||"",K=H.trim(),ie=N.trim(),ue=W.trim(),j=!0,pe=!0;if(r.getProgramParameter(b,r.LINK_STATUS)===!1)if(j=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,b,D,B);else{let se=Vf(r,D,"vertex"),me=Vf(r,B,"fragment");nt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(b,r.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+K+`
`+se+`
`+me)}else K!==""?it("WebGLProgram: Program Info Log:",K):(ie===""||ue==="")&&(pe=!1);pe&&(k.diagnostics={runnable:j,programLog:K,vertexShader:{log:ie,prefix:I},fragmentShader:{log:ue,prefix:M}})}r.deleteShader(D),r.deleteShader(B),v=new Ss(r,b),w=OM(r,b)}let v;this.getUniforms=function(){return v===void 0&&L(this),v};let w;this.getAttributes=function(){return w===void 0&&L(this),w};let z=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=r.getProgramParameter(b,AM)),z},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=CM++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=D,this.fragmentShader=B,this}var ZM=0,iu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ru(e),t.set(e,n)),n}},ru=class{constructor(e){this.id=ZM++,this.code=e,this.usedTimes=0}};function JM(i){return i===tr||i===Ma||i===ba}function jM(i,e,t,n,r,a){let l=new hs,h=new iu,u=new Set,f=[],m=new Map,_=n.logarithmicDepthBuffer,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(v){return u.add(v),v===0?"uv":`uv${v}`}function b(v,w,z,k,H,N){let W=k.fog,K=H.geometry,ie=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?k.environment:null,ue=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,j=e.get(v.envMap||ie,ue),pe=g[v.type],se=n.precision;v.precision!==null&&(se=n.getMaxPrecision(v.precision),se!==v.precision&&it("WebGLProgram.getParameters:",v.precision,"not supported, using",se,"instead."));let me=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Ne=me!==void 0?me.length:0,Ge=0;K.morphAttributes.position!==void 0&&(Ge=1),K.morphAttributes.normal!==void 0&&(Ge=2),K.morphAttributes.color!==void 0&&(Ge=3);let ut,de,De,Be;if(pe){let Ae=Si[pe];ut=Ae.vertexShader,de=Ae.fragmentShader}else{ut=v.vertexShader,de=v.fragmentShader;let Ae=h.getVertexShaderStage(v),ot=h.getFragmentShaderStage(v);h.update(v,Ae,ot),De=Ae.id,Be=ot.id}let ke=i.getRenderTarget(),Ee=i.state.buffers.depth.getReversed(),Je=H.isInstancedMesh===!0,It=H.isBatchedMesh===!0,ge=!!v.map,Oe=!!v.matcap,Ut=!!j,dt=Ut&&j.isPMREMTexture===!0,Lt=!!v.aoMap,zt=!!v.lightMap,rn=!!v.bumpMap&&v.wireframe===!1,Ot=!!v.normalMap,Tn=!!v.displacementMap,Qt=!!v.emissiveMap,_n=!!v.metalnessMap,Yt=!!v.roughnessMap,sn=v.anisotropy>0,q=v.clearcoat>0,Zt=v.diffuseRoughness>0,Dt=v.dispersion>0,Rt=v.retroreflectivity>0,be=v.iridescence>0,xt=v.sheen>0,Ye=v.transmission>0,rt=sn&&!!v.anisotropyMap,U=q&&!!v.clearcoatMap,C=q&&!!v.clearcoatNormalMap,te=q&&!!v.clearcoatRoughnessMap,xe=Zt&&!!v.diffuseRoughnessMap,fe=be&&!!v.iridescenceMap,Te=be&&!!v.iridescenceThicknessMap,Pe=xt&&!!v.sheenColorMap,oe=xt&&!!v.sheenRoughnessMap,le=!!v.specularMap,Ce=!!v.specularColorMap,Ve=!!v.specularIntensityMap,V=Ye&&!!v.transmissionMap,ae=Ye&&!!v.thicknessMap,_e=!!v.gradientMap,Y=!!v.alphaMap,J=v.alphaTest>0,Re=!!v.alphaHash,je=!!v.extensions,ve=vi;v.toneMapped&&(ke===null||ke.isXRRenderTarget===!0)&&(ve=i.toneMapping);let et=dt?j.isCompressedCubeTexture?j.image[0].mipmaps:j.mipmaps:null,Xe={shaderID:pe,shaderType:v.type,shaderName:v.name,vertexShader:ut,fragmentShader:de,defines:v.defines,customVertexShaderID:De,customFragmentShaderID:Be,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:se,batching:It,batchingColor:It&&H._colorsTexture!==null,instancing:Je,instancingColor:Je&&H.instanceColor!==null,instancingMorph:Je&&H.morphTexture!==null,outputColorSpace:ke===null?i.outputColorSpace:ke.isXRRenderTarget===!0?ke.texture.colorSpace:_t.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:ge,matcap:Oe,envMap:Ut,envMapMode:Ut&&j.mapping,envMapPMREM:dt,envMapMaxLod:dt?et.length-1:null,envMapSize:dt?et[0].width:null,aoMap:Lt,lightMap:zt,bumpMap:rn,normalMap:Ot,displacementMap:Tn,emissiveMap:Qt,normalMapObjectSpace:Ot&&v.normalMapType===ff,normalMapTangentSpace:Ot&&v.normalMapType===wa,packedNormalMap:Ot&&v.normalMapType===wa&&JM(v.normalMap.format),metalnessMap:_n,roughnessMap:Yt,anisotropy:sn,anisotropyMap:rt,clearcoat:q,clearcoatMap:U,clearcoatNormalMap:C,clearcoatRoughnessMap:te,diffuseRoughness:Zt,diffuseRoughnessMap:xe,dispersion:Dt,retroreflection:Rt,iridescence:be,iridescenceMap:fe,iridescenceThicknessMap:Te,sheen:xt,sheenColorMap:Pe,sheenRoughnessMap:oe,specularMap:le,specularColorMap:Ce,specularIntensityMap:Ve,transmission:Ye,transmissionMap:V,thicknessMap:ae,gradientMap:_e,opaque:v.transparent===!1&&v.blending===ys&&v.alphaToCoverage===!1,alphaMap:Y,alphaTest:J,alphaHash:Re,combine:v.combine,mapUv:ge&&x(v.map.channel),aoMapUv:Lt&&x(v.aoMap.channel),lightMapUv:zt&&x(v.lightMap.channel),bumpMapUv:rn&&x(v.bumpMap.channel),normalMapUv:Ot&&x(v.normalMap.channel),displacementMapUv:Tn&&x(v.displacementMap.channel),emissiveMapUv:Qt&&x(v.emissiveMap.channel),metalnessMapUv:_n&&x(v.metalnessMap.channel),roughnessMapUv:Yt&&x(v.roughnessMap.channel),anisotropyMapUv:rt&&x(v.anisotropyMap.channel),clearcoatMapUv:U&&x(v.clearcoatMap.channel),clearcoatNormalMapUv:C&&x(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:te&&x(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:xe&&x(v.diffuseRoughnessMap.channel),iridescenceMapUv:fe&&x(v.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&x(v.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&x(v.sheenColorMap.channel),sheenRoughnessMapUv:oe&&x(v.sheenRoughnessMap.channel),specularMapUv:le&&x(v.specularMap.channel),specularColorMapUv:Ce&&x(v.specularColorMap.channel),specularIntensityMapUv:Ve&&x(v.specularIntensityMap.channel),transmissionMapUv:V&&x(v.transmissionMap.channel),thicknessMapUv:ae&&x(v.thicknessMap.channel),alphaMapUv:Y&&x(v.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(Ot||sn),vertexNormals:!!K.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!K.attributes.uv&&(ge||Y),fog:!!W,useFog:v.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||K.attributes.normal===void 0&&Ot===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:_,reversedDepthBuffer:Ee,skinning:H.isSkinnedMesh===!0,hasPositionAttribute:K.attributes.position!==void 0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:Ne,morphTextureStride:Ge,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(Ae=>Ae.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&z.length>0,shadowMapType:i.shadowMap.type,toneMapping:ve,decodeVideoTexture:ge&&v.map.isVideoTexture===!0&&_t.getTransfer(v.map.colorSpace)===At,decodeVideoTextureEmissive:Qt&&v.emissiveMap.isVideoTexture===!0&&_t.getTransfer(v.emissiveMap.colorSpace)===At,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===_i,flipSided:v.side===en,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:je&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(je&&v.extensions.multiDraw===!0||It)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Xe.vertexUv1s=u.has(1),Xe.vertexUv2s=u.has(2),Xe.vertexUv3s=u.has(3),u.clear(),Xe}function I(v){let w=[];if(v.shaderID?w.push(v.shaderID):(w.push(v.customVertexShaderID),w.push(v.customFragmentShaderID)),v.defines!==void 0)for(let z in v.defines)w.push(z),w.push(v.defines[z]);return v.isRawShaderMaterial===!1&&(M(w,v),S(w,v)),w.push(v.customProgramCacheKey),w.join()}function M(v,w){v.push(w.precision),v.push(w.outputColorSpace),v.push(w.envMapMode),v.push(w.envMapPMREM),v.push(w.envMapMaxLod),v.push(w.envMapSize),v.push(w.mapUv),v.push(w.alphaMapUv),v.push(w.lightMapUv),v.push(w.aoMapUv),v.push(w.bumpMapUv),v.push(w.normalMapUv),v.push(w.displacementMapUv),v.push(w.emissiveMapUv),v.push(w.metalnessMapUv),v.push(w.roughnessMapUv),v.push(w.anisotropyMapUv),v.push(w.clearcoatMapUv),v.push(w.clearcoatNormalMapUv),v.push(w.clearcoatRoughnessMapUv),v.push(w.diffuseRoughnessMapUv),v.push(w.iridescenceMapUv),v.push(w.iridescenceThicknessMapUv),v.push(w.sheenColorMapUv),v.push(w.sheenRoughnessMapUv),v.push(w.specularMapUv),v.push(w.specularColorMapUv),v.push(w.specularIntensityMapUv),v.push(w.transmissionMapUv),v.push(w.thicknessMapUv),v.push(w.combine),v.push(w.fogExp2),v.push(w.sizeAttenuation),v.push(w.morphTargetsCount),v.push(w.numSunLights),v.push(w.numDirLights),v.push(w.numPointLights),v.push(w.numSpotLights),v.push(w.numSpotLightMaps),v.push(w.numHemiLights),v.push(w.numRectAreaLights),v.push(w.numSunLightShadows),v.push(w.numDirLightShadows),v.push(w.numPointLightShadows),v.push(w.numSpotLightShadows),v.push(w.numSpotLightShadowsWithMaps),v.push(w.numLightProbeGrids),v.push(w.shadowMapType),v.push(w.toneMapping),v.push(w.numClippingPlanes),v.push(w.numClipIntersection),v.push(w.depthPacking)}function S(v,w){l.disableAll(),w.instancing&&l.enable(0),w.instancingColor&&l.enable(1),w.instancingMorph&&l.enable(2),w.matcap&&l.enable(3),w.envMap&&l.enable(4),w.normalMapObjectSpace&&l.enable(5),w.normalMapTangentSpace&&l.enable(6),w.clearcoat&&l.enable(7),w.iridescence&&l.enable(8),w.alphaTest&&l.enable(9),w.vertexColors&&l.enable(10),w.vertexAlphas&&l.enable(11),w.vertexUv1s&&l.enable(12),w.vertexUv2s&&l.enable(13),w.vertexUv3s&&l.enable(14),w.vertexTangents&&l.enable(15),w.anisotropy&&l.enable(16),w.alphaHash&&l.enable(17),w.batching&&l.enable(18),w.dispersion&&l.enable(19),w.retroreflection&&l.enable(24),w.diffuseRoughness&&l.enable(25),w.batchingColor&&l.enable(20),w.gradientMap&&l.enable(21),w.packedNormalMap&&l.enable(22),w.vertexNormals&&l.enable(23),v.push(l.mask),l.disableAll(),w.fog&&l.enable(0),w.useFog&&l.enable(1),w.flatShading&&l.enable(2),w.logarithmicDepthBuffer&&l.enable(3),w.reversedDepthBuffer&&l.enable(4),w.skinning&&l.enable(5),w.morphTargets&&l.enable(6),w.morphNormals&&l.enable(7),w.morphColors&&l.enable(8),w.premultipliedAlpha&&l.enable(9),w.shadowMapEnabled&&l.enable(10),w.doubleSided&&l.enable(11),w.flipSided&&l.enable(12),w.useDepthPacking&&l.enable(13),w.dithering&&l.enable(14),w.transmission&&l.enable(15),w.sheen&&l.enable(16),w.opaque&&l.enable(17),w.pointsUvs&&l.enable(18),w.decodeVideoTexture&&l.enable(19),w.decodeVideoTextureEmissive&&l.enable(20),w.alphaToCoverage&&l.enable(21),w.numLightProbeGrids>0&&l.enable(22),w.hasPositionAttribute&&l.enable(23),v.push(l.mask)}function P(v){let w=g[v.type],z;if(w){let k=Si[w];z=Tf.clone(k.uniforms)}else z=v.uniforms;return z}function F(v,w){let z=m.get(w);return z!==void 0?++z.usedTimes:(z=new YM(i,w,v,r),f.push(z),m.set(w,z)),z}function D(v){if(--v.usedTimes===0){let w=f.indexOf(v);f[w]=f[f.length-1],f.pop(),m.delete(v.cacheKey),v.destroy()}}function B(v){h.remove(v)}function L(){h.dispose()}return{getParameters:b,getProgramCacheKey:I,getUniforms:P,acquireProgram:F,releaseProgram:D,releaseShaderCache:B,programs:f,dispose:L}}function KM(){let i=new WeakMap;function e(l){return i.has(l)}function t(l){let h=i.get(l);return h===void 0&&(h={},i.set(l,h)),h}function n(l){i.delete(l)}function r(l,h,u){i.get(l)[h]=u}function a(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:a}}function QM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function qf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function $f(){let i=[],e=0,t=[],n=[],r=[];function a(){e=0,t.length=0,n.length=0,r.length=0}function l(g){let x=0;return g.isInstancedMesh&&(x+=2),g.isSkinnedMesh&&(x+=1),x}function h(g,x,b,I,M,S){let P=i[e];return P===void 0?(P={id:g.id,object:g,geometry:x,material:b,materialVariant:l(g),groupOrder:I,renderOrder:g.renderOrder,z:M,group:S},i[e]=P):(P.id=g.id,P.object=g,P.geometry=x,P.material=b,P.materialVariant=l(g),P.groupOrder=I,P.renderOrder=g.renderOrder,P.z=M,P.group=S),e++,P}function u(g,x,b,I,M,S,P){P.reversedDepth===!0&&(M=-M);let F=h(g,x,b,I,M,S);b.transmission>0?n.push(F):b.transparent===!0?r.push(F):t.push(F)}function f(g,x,b,I,M,S){let P=h(g,x,b,I,M,S);b.transmission>0?n.unshift(P):b.transparent===!0?r.unshift(P):t.unshift(P)}function m(g,x){t.length>1&&t.sort(g||QM),n.length>1&&n.sort(x||qf),r.length>1&&r.sort(x||qf)}function _(){for(let g=e,x=i.length;g<x;g++){let b=i[g];if(b.id===null)break;b.id=null,b.object=null,b.geometry=null,b.material=null,b.group=null}}return{opaque:t,transmissive:n,transparent:r,init:a,push:u,unshift:f,finish:_,sort:m}}function eb(){let i=new WeakMap;function e(n,r){let a=i.get(n),l;return a===void 0?(l=new $f,i.set(n,[l])):r>=a.length?(l=new $f,a.push(l)):l=a[r],l}function t(){i=new WeakMap}return{get:e,dispose:t}}function tb(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new Z,color:new Qe};break;case"SpotLight":t={position:new Z,direction:new Z,color:new Qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Z,color:new Qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Z,skyColor:new Qe,groundColor:new Qe};break;case"RectAreaLight":t={color:new Qe,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return i[e.id]=t,t}}}function nb(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var ib=0;function rb(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function sb(i){let e=new tb,t=nb(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new Z,a=new Ct,l=new Ct;function h(f){let m=0,_=0,g=0,x=0,b=0,I=0,M=0,S=0,P=0,F=0,D=0,B=0,L=0,v=0,w=0,z=0;f.sort(rb);for(let H=0,N=f.length;H<N;H++){let W=f[H],K=W.color,ie=W.intensity,ue=W.distance,j=null;if(W.shadow&&W.shadow.map&&(W.shadow.map.texture.format===tr?j=W.shadow.map.texture:j=W.shadow.map.depthTexture||W.shadow.map.texture),W.isAmbientLight)m+=K.r*ie,_+=K.g*ie,g+=K.b*ie;else if(W.isSunLight){let pe=e.get(W);if(pe.color.copy(W.color).multiplyScalar(W.intensity),W.castShadow){let se=W.shadow,me=t.get(W);me.shadowIntensity=se.intensity,me.shadowBias=se.bias,me.shadowNormalBias=se.normalBias,me.shadowRadius=se.radius,me.shadowMapSize.copy(se.mapSize).multiply(se.getFrameExtents()),n.sunShadow[b]=me,n.sunShadowMap[b]=j;let Ne=se.getViewportCount();for(let Ge=0;Ge<Ne;Ge++)n.sunShadowMatrix[I+Ge]=se.getMatrix(Ge),n.sunShadowCascade[I+Ge]=se._cascadeData[Ge];I+=Ne,b++}n.sun[x]=pe,x++}else if(W.isDirectionalLight){let pe=e.get(W);if(pe.color.copy(W.color).multiplyScalar(W.intensity),W.castShadow){let se=W.shadow,me=t.get(W);me.shadowIntensity=se.intensity,me.shadowBias=se.bias,me.shadowNormalBias=se.normalBias,me.shadowRadius=se.radius,me.shadowMapSize=se.mapSize,n.directionalShadow[M]=me,n.directionalShadowMap[M]=j,n.directionalShadowMatrix[M]=W.shadow.matrix,B++}n.directional[M]=pe,M++}else if(W.isSpotLight){let pe=e.get(W);pe.position.setFromMatrixPosition(W.matrixWorld),pe.color.copy(K).multiplyScalar(ie),pe.distance=ue,pe.coneCos=Math.cos(W.angle),pe.penumbraCos=Math.cos(W.angle*(1-W.penumbra)),pe.decay=W.decay,n.spot[P]=pe;let se=W.shadow;if(W.map&&(n.spotLightMap[w]=W.map,w++,se.updateMatrices(W),W.castShadow&&z++),n.spotLightMatrix[P]=se.matrix,W.castShadow){let me=t.get(W);me.shadowIntensity=se.intensity,me.shadowBias=se.bias,me.shadowNormalBias=se.normalBias,me.shadowRadius=se.radius,me.shadowMapSize=se.mapSize,n.spotShadow[P]=me,n.spotShadowMap[P]=j,v++}P++}else if(W.isRectAreaLight){let pe=e.get(W);pe.color.copy(K).multiplyScalar(ie),pe.halfWidth.set(W.width*.5,0,0),pe.halfHeight.set(0,W.height*.5,0),n.rectArea[F]=pe,F++}else if(W.isPointLight){let pe=e.get(W);if(pe.color.copy(W.color).multiplyScalar(W.intensity),pe.distance=W.distance,pe.decay=W.decay,W.castShadow){let se=W.shadow,me=t.get(W);me.shadowIntensity=se.intensity,me.shadowBias=se.bias,me.shadowNormalBias=se.normalBias,me.shadowRadius=se.radius,me.shadowMapSize=se.mapSize,me.shadowCameraNear=se.camera.near,me.shadowCameraFar=se.camera.far,n.pointShadow[S]=me,n.pointShadowMap[S]=j,n.pointShadowMatrix[S]=W.shadow.matrix,L++}n.point[S]=pe,S++}else if(W.isHemisphereLight){let pe=e.get(W);pe.skyColor.copy(W.color).multiplyScalar(ie),pe.groundColor.copy(W.groundColor).multiplyScalar(ie),n.hemi[D]=pe,D++}}F>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ue.LTC_FLOAT_1,n.rectAreaLTC2=Ue.LTC_FLOAT_2):(n.rectAreaLTC1=Ue.LTC_HALF_1,n.rectAreaLTC2=Ue.LTC_HALF_2)),n.ambient[0]=m,n.ambient[1]=_,n.ambient[2]=g;let k=n.hash;(k.sunLength!==x||k.directionalLength!==M||k.pointLength!==S||k.spotLength!==P||k.rectAreaLength!==F||k.hemiLength!==D||k.numSunShadows!==b||k.numDirectionalShadows!==B||k.numPointShadows!==L||k.numSpotShadows!==v||k.numSpotMaps!==w)&&(n.sun.length=x,n.directional.length=M,n.spot.length=P,n.rectArea.length=F,n.point.length=S,n.hemi.length=D,n.sunShadow.length=b,n.sunShadowMap.length=b,n.sunShadowMatrix.length=I,n.sunShadowCascade.length=I,n.directionalShadow.length=B,n.directionalShadowMap.length=B,n.directionalShadowMatrix.length=B,n.pointShadow.length=L,n.pointShadowMap.length=L,n.pointShadowMatrix.length=L,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+w-z,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=z,k.sunLength=x,k.directionalLength=M,k.pointLength=S,k.spotLength=P,k.rectAreaLength=F,k.hemiLength=D,k.numSunShadows=b,k.numDirectionalShadows=B,k.numPointShadows=L,k.numSpotShadows=v,k.numSpotMaps=w,n.version=ib++)}function u(f,m){let _=0,g=0,x=0,b=0,I=0,M=0,S=m.matrixWorldInverse;for(let P=0,F=f.length;P<F;P++){let D=f[P];if(D.isSunLight){let B=n.sun[_];B.direction.setFromMatrixPosition(D.matrixWorld),B.direction.transformDirection(S),_++}else if(D.isDirectionalLight){let B=n.directional[g];B.direction.setFromMatrixPosition(D.matrixWorld),r.setFromMatrixPosition(D.target.matrixWorld),B.direction.sub(r),B.direction.transformDirection(S),g++}else if(D.isSpotLight){let B=n.spot[b];B.position.setFromMatrixPosition(D.matrixWorld),B.position.applyMatrix4(S),B.direction.setFromMatrixPosition(D.matrixWorld),r.setFromMatrixPosition(D.target.matrixWorld),B.direction.sub(r),B.direction.transformDirection(S),b++}else if(D.isRectAreaLight){let B=n.rectArea[I];B.position.setFromMatrixPosition(D.matrixWorld),B.position.applyMatrix4(S),l.identity(),a.copy(D.matrixWorld),a.premultiply(S),l.extractRotation(a),B.halfWidth.set(D.width*.5,0,0),B.halfHeight.set(0,D.height*.5,0),B.halfWidth.applyMatrix4(l),B.halfHeight.applyMatrix4(l),I++}else if(D.isPointLight){let B=n.point[x];B.position.setFromMatrixPosition(D.matrixWorld),B.position.applyMatrix4(S),x++}else if(D.isHemisphereLight){let B=n.hemi[M];B.direction.setFromMatrixPosition(D.matrixWorld),B.direction.transformDirection(S),M++}}}return{setup:h,setupView:u,state:n}}function Yf(i){let e=new sb(i),t=[],n=[],r=[];function a(_){m.camera=_,t.length=0,n.length=0,r.length=0}function l(_){_.isLightProbeGrid?r.push(_):t.push(_)}function h(_){n.push(_)}function u(){e.setup(t),r.sort((_,g)=>_.priority-g.priority||_.id-g.id)}function f(_){e.setupView(t,_)}let m={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:m,setupLights:u,setupLightsView:f,pushLight:l,pushShadow:h}}function ab(i){let e=new WeakMap;function t(r,a=0){let l=e.get(r),h;return l===void 0?(h=new Yf(i),e.set(r,[h])):a>=l.length?(h=new Yf(i),l.push(h)):h=l[a],h}function n(){e=new WeakMap}return{get:t,dispose:n}}var ob=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,lb=`uniform sampler2D shadow_pass;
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
}`,cb=[new Z(1,0,0),new Z(-1,0,0),new Z(0,1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1)],hb=[new Z(0,-1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1),new Z(0,-1,0),new Z(0,-1,0)],Zf=new Ct,Ta=new Z,jh=new Z;function ub(i,e,t){let n=new Yi,r=new st,a=new st,l=new kt,h=new jo,u=new Ko,f={},m=t.maxTextureSize,_={[Qi]:en,[en]:Qi,[_i]:_i},g=new bn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new st},radius:{value:4}},vertexShader:ob,fragmentShader:lb}),x=g.clone();x.defines.HORIZONTAL_PASS=1;let b=new cn;b.setAttribute("position",new jn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let I=new wt(b,g),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Mr;let S=this.type;this.render=function(L,v,w){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||L.length===0)return;this.type===Hd&&(it("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Mr);let z=i.getRenderTarget(),k=i.getActiveCubeFace(),H=i.getActiveMipmapLevel(),N=i.state;N.setBlending(br),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let W=S!==this.type;W&&v.traverse(function(K){K.material&&(Array.isArray(K.material)?K.material.forEach(ie=>ie.needsUpdate=!0):K.material.needsUpdate=!0)});for(let K=0,ie=L.length;K<ie;K++){let ue=L[K],j=ue.shadow;if(j===void 0){it("WebGLShadowMap:",ue,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;r.copy(j.mapSize);let pe=j.getFrameExtents();r.multiply(pe),a.copy(j.mapSize),(r.x>m||r.y>m)&&(r.x>m&&(a.x=Math.floor(m/pe.x),r.x=a.x*pe.x,j.mapSize.x=a.x),r.y>m&&(a.y=Math.floor(m/pe.y),r.y=a.y*pe.y,j.mapSize.y=a.y));let se=i.state.buffers.depth.getReversed();if(j.camera._reversedDepth=se,j.map===null||W===!0){if(j.map!==null&&(j.map.depthTexture!==null&&(j.map.depthTexture.dispose(),j.map.depthTexture=null),j.map.dispose()),this.type===vs){if(ue.isPointLight){it("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}j.map=new In(r.x,r.y,{format:tr,type:Qn,minFilter:xn,magFilter:xn,generateMipmaps:!1}),j.map.texture.name=ue.name+".shadowMap",j.map.depthTexture=new Fi(r.x,r.y,Dn),j.map.depthTexture.name=ue.name+".shadowMapDepth",j.map.depthTexture.format=fi,j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=Ht,j.map.depthTexture.magFilter=Ht}else ue.isPointLight?(j.map=new Ca(r.x),j.map.depthTexture=new ia(r.x,Kn)):(j.map=new In(r.x,r.y),j.map.depthTexture=new Fi(r.x,r.y,Kn)),j.map.depthTexture.name=ue.name+".shadowMap",j.map.depthTexture.format=fi,this.type===Mr?(j.map.depthTexture.compareFunction=se?Vh:zh,j.map.depthTexture.minFilter=xn,j.map.depthTexture.magFilter=xn):(j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=Ht,j.map.depthTexture.magFilter=Ht);j.camera.updateProjectionMatrix()}j.map.isWebGLCubeRenderTarget!==!0&&(j.map.width!==r.x||j.map.height!==r.y)&&j.map.setSize(r.x,r.y);let me=j.map.isWebGLCubeRenderTarget?6:j.getViewportCount();ue.isPointLight!==!0&&j.updateMatrices(ue,w);let Ne=(j.camera.layers.mask&4294967294)!==0?j.camera.layers:w.layers;for(let Ge=0;Ge<me;Ge++){let ut=j.getCamera(Ge);if(ue.isPointLight){let de=j.camera,De=j.matrix,Be=ue.distance||de.far;Be!==de.far&&(de.far=Be,de.updateProjectionMatrix()),Ta.setFromMatrixPosition(ue.matrixWorld),de.position.copy(Ta),jh.copy(de.position),jh.add(cb[Ge]),de.up.copy(hb[Ge]),de.lookAt(jh),de.updateMatrixWorld(),De.makeTranslation(-Ta.x,-Ta.y,-Ta.z),Zf.multiplyMatrices(de.projectionMatrix,de.matrixWorldInverse),j._frustum.setFromProjectionMatrix(Zf,de.coordinateSystem,de.reversedDepth)}if(j.map.isWebGLCubeRenderTarget)i.setRenderTarget(j.map,Ge),i.clear();else{Ge===0&&(i.setRenderTarget(j.map),i.clear());let de=j.getViewport(Ge);l.set(a.x*de.x,a.y*de.y,a.x*de.z,a.y*de.w),N.viewport(l)}n=j.getFrustum(Ge),D(v,w,ut,ue,Ne,this.type)}j.isPointLightShadow!==!0&&this.type===vs&&P(j,w),j.needsUpdate=!1}S=this.type,M.needsUpdate=!1,i.setRenderTarget(z,k,H)};function P(L,v){let w=e.update(I);g.defines.VSM_SAMPLES!==L.blurSamples&&(g.defines.VSM_SAMPLES=L.blurSamples,x.defines.VSM_SAMPLES=L.blurSamples,g.needsUpdate=!0,x.needsUpdate=!0),L.mapPass===null?L.mapPass=new In(r.x,r.y,{format:tr,type:Qn}):(L.mapPass.width!==L.map.width||L.mapPass.height!==L.map.height)&&L.mapPass.setSize(L.map.width,L.map.height),g.uniforms.shadow_pass.value=L.map.depthTexture,g.uniforms.resolution.value.set(L.map.width,L.map.height),g.uniforms.radius.value=L.radius,i.setRenderTarget(L.mapPass),i.clear(),i.renderBufferDirect(v,null,w,g,I,null),x.uniforms.shadow_pass.value=L.mapPass.texture,x.uniforms.resolution.value.set(L.map.width,L.map.height),x.uniforms.radius.value=L.radius,i.setRenderTarget(L.map),i.clear(),i.renderBufferDirect(v,null,w,x,I,null)}function F(L,v,w,z){let k=null,H=w.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(H!==void 0)k=H;else if(k=w.isPointLight===!0?u:h,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let N=k.uuid,W=v.uuid,K=f[N];K===void 0&&(K={},f[N]=K);let ie=K[W];ie===void 0&&(ie=k.clone(),K[W]=ie,v.addEventListener("dispose",B)),k=ie}if(k.visible=v.visible,k.wireframe=v.wireframe,z===vs?k.side=v.shadowSide!==null?v.shadowSide:v.side:k.side=v.shadowSide!==null?v.shadowSide:_[v.side],k.alphaMap=v.alphaMap,k.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,k.map=v.map,k.clipShadows=v.clipShadows,k.clippingPlanes=v.clippingPlanes,k.clipIntersection=v.clipIntersection,k.displacementMap=v.displacementMap,k.displacementScale=v.displacementScale,k.displacementBias=v.displacementBias,k.wireframeLinewidth=v.wireframeLinewidth,k.linewidth=v.linewidth,w.isPointLight===!0&&k.isMeshDistanceMaterial===!0){let N=i.properties.get(k);N.light=w}return k}function D(L,v,w,z,k,H){if(L.visible===!1)return;if(L.layers.test(k)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&H===vs)&&(!L.frustumCulled||L.intersectsFrustum(n))){L.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,L.matrixWorld);let K=e.update(L),ie=L.material;if(Array.isArray(ie)){let ue=K.groups;for(let j=0,pe=ue.length;j<pe;j++){let se=ue[j],me=ie[se.materialIndex];if(me&&me.visible){let Ne=F(L,me,z,H);L.onBeforeShadow(i,L,v,w,K,Ne,se),i.renderBufferDirect(w,null,K,Ne,L,se),L.onAfterShadow(i,L,v,w,K,Ne,se)}}}else if(ie.visible){let ue=F(L,ie,z,H);L.onBeforeShadow(i,L,v,w,K,ue,null),i.renderBufferDirect(w,null,K,ue,L,null),L.onAfterShadow(i,L,v,w,K,ue,null)}}let W=L.children;for(let K=0,ie=W.length;K<ie;K++)D(W[K],v,w,z,k,H)}function B(L){L.target.removeEventListener("dispose",B);for(let w in f){let z=f[w],k=L.target.uuid;k in z&&(z[k].dispose(),delete z[k])}}}function db(i,e){function t(){let V=!1,ae=new kt,_e=null,Y=new kt(0,0,0,0);return{setMask:function(J){_e!==J&&!V&&(i.colorMask(J,J,J,J),_e=J)},setLocked:function(J){V=J},setClear:function(J,Re,je,ve,et){et===!0&&(J*=ve,Re*=ve,je*=ve),ae.set(J,Re,je,ve),Y.equals(ae)===!1&&(i.clearColor(J,Re,je,ve),Y.copy(ae))},reset:function(){V=!1,_e=null,Y.set(-1,0,0,0)}}}function n(){let V=!1,ae=!1,_e=null,Y=null,J=null;return{setReversed:function(Re){if(ae!==Re){let je=e.get("EXT_clip_control");Re?je.clipControlEXT(je.LOWER_LEFT_EXT,je.ZERO_TO_ONE_EXT):je.clipControlEXT(je.LOWER_LEFT_EXT,je.NEGATIVE_ONE_TO_ONE_EXT),ae=Re;let ve=J;J=null,this.setClear(ve)}},getReversed:function(){return ae},setTest:function(Re){Re?Ee(i.DEPTH_TEST):Je(i.DEPTH_TEST)},setMask:function(Re){_e!==Re&&!V&&(i.depthMask(Re),_e=Re)},setFunc:function(Re){if(ae&&(Re=wf[Re]),Y!==Re){switch(Re){case Fo:i.depthFunc(i.NEVER);break;case No:i.depthFunc(i.ALWAYS);break;case Uo:i.depthFunc(i.LESS);break;case ss:i.depthFunc(i.LEQUAL);break;case Oo:i.depthFunc(i.EQUAL);break;case Bo:i.depthFunc(i.GEQUAL);break;case ko:i.depthFunc(i.GREATER);break;case zo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Y=Re}},setLocked:function(Re){V=Re},setClear:function(Re){J!==Re&&(J=Re,ae&&(Re=1-Re),i.clearDepth(Re))},reset:function(){V=!1,_e=null,Y=null,J=null,ae=!1}}}function r(){let V=!1,ae=null,_e=null,Y=null,J=null,Re=null,je=null,ve=null,et=null;return{setTest:function(Xe){V||(Xe?Ee(i.STENCIL_TEST):Je(i.STENCIL_TEST))},setMask:function(Xe){ae!==Xe&&!V&&(i.stencilMask(Xe),ae=Xe)},setFunc:function(Xe,Ae,ot){(_e!==Xe||Y!==Ae||J!==ot)&&(i.stencilFunc(Xe,Ae,ot),_e=Xe,Y=Ae,J=ot)},setOp:function(Xe,Ae,ot){(Re!==Xe||je!==Ae||ve!==ot)&&(i.stencilOp(Xe,Ae,ot),Re=Xe,je=Ae,ve=ot)},setLocked:function(Xe){V=Xe},setClear:function(Xe){et!==Xe&&(i.clearStencil(Xe),et=Xe)},reset:function(){V=!1,ae=null,_e=null,Y=null,J=null,Re=null,je=null,ve=null,et=null}}}let a=new t,l=new n,h=new r,u={},f=new WeakMap,m={},_={},g={},x=new WeakMap,b=[],I=null,M=!1,S=null,P=null,F=null,D=null,B=null,L=null,v=null,w=new Qe(0,0,0),z=0,k=!1,H=null,N=null,W=null,K=null,ie=null,ue=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,pe=0,se=i.getParameter(i.VERSION);se.indexOf("WebGL")!==-1?(pe=parseFloat(/^WebGL (\d)/.exec(se)[1]),j=pe>=1):se.indexOf("OpenGL ES")!==-1&&(pe=parseFloat(/^OpenGL ES (\d)/.exec(se)[1]),j=pe>=2);let me=null,Ne={},Ge=i.getParameter(i.SCISSOR_BOX),ut=i.getParameter(i.VIEWPORT),de=new kt().fromArray(Ge),De=new kt().fromArray(ut);function Be(V,ae,_e,Y){let J=new Uint8Array(4),Re=i.createTexture();i.bindTexture(V,Re),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let je=0;je<_e;je++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(ae,0,i.RGBA,1,1,Y,0,i.RGBA,i.UNSIGNED_BYTE,J):i.texImage2D(ae+je,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,J);return Re}let ke={};ke[i.TEXTURE_2D]=Be(i.TEXTURE_2D,i.TEXTURE_2D,1),ke[i.TEXTURE_CUBE_MAP]=Be(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ke[i.TEXTURE_2D_ARRAY]=Be(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ke[i.TEXTURE_3D]=Be(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),l.setClear(1),h.setClear(0),Ee(i.DEPTH_TEST),l.setFunc(ss),Ot(!1),Tn(xh),Ee(i.CULL_FACE),zt(br);function Ee(V){m[V]!==!0&&(i.enable(V),m[V]=!0)}function Je(V){m[V]!==!1&&(i.disable(V),m[V]=!1)}function It(V,ae){return V===i.FRAMEBUFFER?g[i.DRAW_FRAMEBUFFER]===ae&&g[i.READ_FRAMEBUFFER]===ae?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ae),g[i.DRAW_FRAMEBUFFER]=ae,g[i.READ_FRAMEBUFFER]=ae,!0):g[V]===ae?!1:(i.bindFramebuffer(V,ae),g[V]=ae,!0)}function ge(V){return V===i.FRAMEBUFFER&&(V=i.DRAW_FRAMEBUFFER),g[V]||null}function Oe(V,ae){let _e=b,Y=!1;if(V){_e=x.get(ae),_e===void 0&&(_e=[],x.set(ae,_e));let J=V.textures;if(_e.length!==J.length||_e[0]!==i.COLOR_ATTACHMENT0){for(let Re=0,je=J.length;Re<je;Re++)_e[Re]=i.COLOR_ATTACHMENT0+Re;_e.length=J.length,Y=!0}}else _e[0]!==i.BACK&&(_e[0]=i.BACK,Y=!0);Y&&i.drawBuffers(_e)}function Ut(V){return I!==V?(i.useProgram(V),I=V,!0):!1}let dt={[wr]:i.FUNC_ADD,[Xd]:i.FUNC_SUBTRACT,[qd]:i.FUNC_REVERSE_SUBTRACT};dt[$d]=i.MIN,dt[Yd]=i.MAX;let Lt={[Zd]:i.ZERO,[Jd]:i.ONE,[jd]:i.SRC_COLOR,[wh]:i.SRC_ALPHA,[rf]:i.SRC_ALPHA_SATURATE,[tf]:i.DST_COLOR,[Qd]:i.DST_ALPHA,[Kd]:i.ONE_MINUS_SRC_COLOR,[Eh]:i.ONE_MINUS_SRC_ALPHA,[nf]:i.ONE_MINUS_DST_COLOR,[ef]:i.ONE_MINUS_DST_ALPHA,[sf]:i.CONSTANT_COLOR,[af]:i.ONE_MINUS_CONSTANT_COLOR,[of]:i.CONSTANT_ALPHA,[lf]:i.ONE_MINUS_CONSTANT_ALPHA};function zt(V,ae,_e,Y,J,Re,je,ve,et,Xe){if(V===br){M===!0&&(Je(i.BLEND),M=!1);return}if(M===!1&&(Ee(i.BLEND),M=!0),V!==Wd){if(V!==S||Xe!==k){if((P!==wr||B!==wr)&&(i.blendEquation(i.FUNC_ADD),P=wr,B=wr),Xe)switch(V){case ys:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Sh:i.blendFunc(i.ONE,i.ONE);break;case Mh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case bh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:nt("WebGLState: Invalid blending: ",V);break}else switch(V){case ys:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Sh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Mh:nt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bh:nt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:nt("WebGLState: Invalid blending: ",V);break}F=null,D=null,L=null,v=null,w.set(0,0,0),z=0,S=V,k=Xe}return}J=J||ae,Re=Re||_e,je=je||Y,(ae!==P||J!==B)&&(i.blendEquationSeparate(dt[ae],dt[J]),P=ae,B=J),(_e!==F||Y!==D||Re!==L||je!==v)&&(i.blendFuncSeparate(Lt[_e],Lt[Y],Lt[Re],Lt[je]),F=_e,D=Y,L=Re,v=je),(ve.equals(w)===!1||et!==z)&&(i.blendColor(ve.r,ve.g,ve.b,et),w.copy(ve),z=et),S=V,k=!1}function rn(V,ae){V.side===_i?Je(i.CULL_FACE):Ee(i.CULL_FACE);let _e=V.side===en;ae&&(_e=!_e),Ot(_e),V.blending===ys&&V.transparent===!1?zt(br):zt(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),l.setFunc(V.depthFunc),l.setTest(V.depthTest),l.setMask(V.depthWrite),a.setMask(V.colorWrite);let Y=V.stencilWrite;h.setTest(Y),Y&&(h.setMask(V.stencilWriteMask),h.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),h.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),_n(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?Ee(i.SAMPLE_ALPHA_TO_COVERAGE):Je(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ot(V){H!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),H=V)}function Tn(V){V!==Vd?(Ee(i.CULL_FACE),V!==N&&(V===xh?i.cullFace(i.BACK):V===Gd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Je(i.CULL_FACE),N=V}function Qt(V){V!==W&&(j&&i.lineWidth(V),W=V)}function _n(V,ae,_e){V?(Ee(i.POLYGON_OFFSET_FILL),(K!==ae||ie!==_e)&&(K=ae,ie=_e,l.getReversed()&&(ae=-ae,_e=-_e),i.polygonOffset(ae,_e))):Je(i.POLYGON_OFFSET_FILL)}function Yt(V){V?Ee(i.SCISSOR_TEST):Je(i.SCISSOR_TEST)}function sn(V){V===void 0&&(V=i.TEXTURE0+ue-1),me!==V&&(i.activeTexture(V),me=V)}function q(V,ae,_e){_e===void 0&&(me===null?_e=i.TEXTURE0+ue-1:_e=me);let Y=Ne[_e];Y===void 0&&(Y={type:void 0,texture:void 0},Ne[_e]=Y),(Y.type!==V||Y.texture!==ae)&&(me!==_e&&(i.activeTexture(_e),me=_e),i.bindTexture(V,ae||ke[V]),Y.type=V,Y.texture=ae)}function Zt(){let V=Ne[me];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function Dt(){try{i.compressedTexImage2D(...arguments)}catch(V){nt("WebGLState:",V)}}function Rt(){try{i.compressedTexImage3D(...arguments)}catch(V){nt("WebGLState:",V)}}function be(){try{i.texSubImage2D(...arguments)}catch(V){nt("WebGLState:",V)}}function xt(){try{i.texSubImage3D(...arguments)}catch(V){nt("WebGLState:",V)}}function Ye(){try{i.compressedTexSubImage2D(...arguments)}catch(V){nt("WebGLState:",V)}}function rt(){try{i.compressedTexSubImage3D(...arguments)}catch(V){nt("WebGLState:",V)}}function U(){try{i.texStorage2D(...arguments)}catch(V){nt("WebGLState:",V)}}function C(){try{i.texStorage3D(...arguments)}catch(V){nt("WebGLState:",V)}}function te(){try{i.texImage2D(...arguments)}catch(V){nt("WebGLState:",V)}}function xe(){try{i.texImage3D(...arguments)}catch(V){nt("WebGLState:",V)}}function fe(V){return _[V]!==void 0?_[V]:i.getParameter(V)}function Te(V,ae){_[V]!==ae&&(i.pixelStorei(V,ae),_[V]=ae)}function Pe(V){de.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),de.copy(V))}function oe(V){De.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),De.copy(V))}function le(V,ae){let _e=f.get(ae);_e===void 0&&(_e=new WeakMap,f.set(ae,_e));let Y=_e.get(V);Y===void 0&&(Y=i.getUniformBlockIndex(ae,V.name),i.uniformBlockBinding(ae,Y,Y),_e.set(V,Y))}function Ce(V,ae,_e){let J=f.get(ae).get(V);u[J]!==_e&&(i.bindBufferBase(i.UNIFORM_BUFFER,J,_e),u[J]=_e)}function Ve(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),l.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),m={},_={},me=null,Ne={},g={},u={},x=new WeakMap,b=[],I=null,M=!1,S=null,P=null,F=null,D=null,B=null,L=null,v=null,w=new Qe(0,0,0),z=0,k=!1,H=null,N=null,W=null,K=null,ie=null,de.set(0,0,i.canvas.width,i.canvas.height),De.set(0,0,i.canvas.width,i.canvas.height),a.reset(),l.reset(),h.reset()}return{buffers:{color:a,depth:l,stencil:h},enable:Ee,disable:Je,bindFramebuffer:It,getBoundFramebuffer:ge,drawBuffers:Oe,useProgram:Ut,setBlending:zt,setMaterial:rn,setFlipSided:Ot,setCullFace:Tn,setLineWidth:Qt,setPolygonOffset:_n,setScissorTest:Yt,activeTexture:sn,bindTexture:q,unbindTexture:Zt,compressedTexImage2D:Dt,compressedTexImage3D:Rt,texImage2D:te,texImage3D:xe,pixelStorei:Te,getParameter:fe,updateUBOMapping:le,uniformBlockBinding:Ce,texStorage2D:U,texStorage3D:C,texSubImage2D:be,texSubImage3D:xt,compressedTexSubImage2D:Ye,compressedTexSubImage3D:rt,scissor:Pe,viewport:oe,reset:Ve}}function fb(i,e,t,n,r,a,l){let h=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new st,m=new WeakMap,_=new Set,g,x=new WeakMap,b=new Set,I=new FinalizationRegistry(U=>b.delete(U)),M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function S(U,C){return M?new OffscreenCanvas(U,C):$s("canvas")}function P(U,C,te){let xe=1,fe=rt(U);if((fe.width>te||fe.height>te)&&(xe=te/Math.max(fe.width,fe.height)),xe<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let Te=Math.floor(xe*fe.width),Pe=Math.floor(xe*fe.height);g===void 0&&(g=S(Te,Pe));let oe=C?S(Te,Pe):g;return oe.width=Te,oe.height=Pe,oe.getContext("2d").drawImage(U,0,0,Te,Pe),it("WebGLRenderer: Texture has been resized from ("+fe.width+"x"+fe.height+") to ("+Te+"x"+Pe+")."),oe}else return"data"in U&&it("WebGLRenderer: Image in DataTexture is too big ("+fe.width+"x"+fe.height+")."),U;return U}function F(U){return U.type===Dn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:U.generateMipmaps}function D(U){i.generateMipmap(U)}function B(U){return U.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?i.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function L(U,C,te,xe,fe,Te=!1){if(U!==null){if(i[U]!==void 0)return i[U];it("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let Pe;xe&&(Pe=e.get("EXT_texture_norm16"),Pe||it("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let oe=C;if(C===i.RED&&(te===i.FLOAT&&(oe=i.R32F),te===i.HALF_FLOAT&&(oe=i.R16F),te===i.UNSIGNED_BYTE&&(oe=i.R8),te===i.UNSIGNED_SHORT&&Pe&&(oe=Pe.R16_EXT),te===i.SHORT&&Pe&&(oe=Pe.R16_SNORM_EXT)),C===i.RED_INTEGER&&(te===i.UNSIGNED_BYTE&&(oe=i.R8UI),te===i.UNSIGNED_SHORT&&(oe=i.R16UI),te===i.UNSIGNED_INT&&(oe=i.R32UI),te===i.BYTE&&(oe=i.R8I),te===i.SHORT&&(oe=i.R16I),te===i.INT&&(oe=i.R32I)),C===i.RG&&(te===i.FLOAT&&(oe=i.RG32F),te===i.HALF_FLOAT&&(oe=i.RG16F),te===i.UNSIGNED_BYTE&&(oe=i.RG8),te===i.UNSIGNED_SHORT&&Pe&&(oe=Pe.RG16_EXT),te===i.SHORT&&Pe&&(oe=Pe.RG16_SNORM_EXT)),C===i.RG_INTEGER&&(te===i.UNSIGNED_BYTE&&(oe=i.RG8UI),te===i.UNSIGNED_SHORT&&(oe=i.RG16UI),te===i.UNSIGNED_INT&&(oe=i.RG32UI),te===i.BYTE&&(oe=i.RG8I),te===i.SHORT&&(oe=i.RG16I),te===i.INT&&(oe=i.RG32I)),C===i.RGB_INTEGER&&(te===i.UNSIGNED_BYTE&&(oe=i.RGB8UI),te===i.UNSIGNED_SHORT&&(oe=i.RGB16UI),te===i.UNSIGNED_INT&&(oe=i.RGB32UI),te===i.BYTE&&(oe=i.RGB8I),te===i.SHORT&&(oe=i.RGB16I),te===i.INT&&(oe=i.RGB32I)),C===i.RGBA_INTEGER&&(te===i.UNSIGNED_BYTE&&(oe=i.RGBA8UI),te===i.UNSIGNED_SHORT&&(oe=i.RGBA16UI),te===i.UNSIGNED_INT&&(oe=i.RGBA32UI),te===i.BYTE&&(oe=i.RGBA8I),te===i.SHORT&&(oe=i.RGBA16I),te===i.INT&&(oe=i.RGBA32I)),C===i.RGB&&(te===i.UNSIGNED_SHORT&&Pe&&(oe=Pe.RGB16_EXT),te===i.SHORT&&Pe&&(oe=Pe.RGB16_SNORM_EXT),te===i.UNSIGNED_INT_5_9_9_9_REV&&(oe=i.RGB9_E5),te===i.UNSIGNED_INT_10F_11F_11F_REV&&(oe=i.R11F_G11F_B10F)),C===i.RGBA){let le=Te?qs:_t.getTransfer(fe);te===i.FLOAT&&(oe=i.RGBA32F),te===i.HALF_FLOAT&&(oe=i.RGBA16F),te===i.UNSIGNED_BYTE&&(oe=le===At?i.SRGB8_ALPHA8:i.RGBA8),te===i.UNSIGNED_SHORT&&Pe&&(oe=Pe.RGBA16_EXT),te===i.SHORT&&Pe&&(oe=Pe.RGBA16_SNORM_EXT),te===i.UNSIGNED_SHORT_4_4_4_4&&(oe=i.RGBA4),te===i.UNSIGNED_SHORT_5_5_5_1&&(oe=i.RGB5_A1)}return(oe===i.R16F||oe===i.R32F||oe===i.RG16F||oe===i.RG32F||oe===i.RGBA16F||oe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),oe}function v(U,C){let te;return U?C===null||C===Kn||C===Tr?te=i.DEPTH24_STENCIL8:C===Dn?te=i.DEPTH32F_STENCIL8:C===xs&&(te=i.DEPTH24_STENCIL8,it("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Kn||C===Tr?te=i.DEPTH_COMPONENT24:C===Dn?te=i.DEPTH_COMPONENT32F:C===xs&&(te=i.DEPTH_COMPONENT16),te}function w(U,C){return F(U)===!0||U.isFramebufferTexture&&U.minFilter!==Ht&&U.minFilter!==xn?Math.log2(Math.max(C.width,C.height))+1:U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?C.mipmaps.length:1}function z(U){let C=new WeakRef(U);n.get(U).__ref=C,b.add(C),I.register(U,C,C)}function k(U){let C=n.get(U).__ref;C!==void 0&&(b.delete(C),I.unregister(C))}function H(U){W(U.target)}function N(U){K(U.target)}function W(U){U.removeEventListener("dispose",H),k(U),ue(U),U.isVideoTexture&&m.delete(U),U.isHTMLTexture&&_.delete(U)}function K(U){U.removeEventListener("dispose",N),k(U),pe(U)}function ie(){for(let U of b){let C=U.deref();C!==void 0&&(C.isRenderTarget===!0?K(C):W(C))}b.clear(),_.clear()}function ue(U){let C=n.get(U);if(C.__webglInit===void 0)return;let te=U.source,xe=x.get(te);if(xe){let fe=xe[C.__cacheKey];fe.usedTimes--,fe.usedTimes===0&&j(U),Object.keys(xe).length===0&&x.delete(te)}n.remove(U)}function j(U){let C=n.get(U);i.deleteTexture(C.__webglTexture);let te=U.source,xe=x.get(te);delete xe[C.__cacheKey],l.memory.textures--}function pe(U){let C=n.get(U);C.__depthDisposeCallback&&C.__depthDisposeCallback();let te=U.depthTexture;if(te&&te.renderTarget===U&&W(te),U.isWebGLCubeRenderTarget)for(let fe=0;fe<6;fe++){if(Array.isArray(C.__webglFramebuffer[fe]))for(let Te=0;Te<C.__webglFramebuffer[fe].length;Te++)i.deleteFramebuffer(C.__webglFramebuffer[fe][Te]);else i.deleteFramebuffer(C.__webglFramebuffer[fe]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[fe])}else{if(Array.isArray(C.__webglFramebuffer))for(let fe=0;fe<C.__webglFramebuffer.length;fe++)i.deleteFramebuffer(C.__webglFramebuffer[fe]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let fe=0;fe<C.__webglColorRenderbuffer.length;fe++)C.__webglColorRenderbuffer[fe]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[fe]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let xe=U.textures;for(let fe=0,Te=xe.length;fe<Te;fe++){let Pe=n.get(xe[fe]);Pe.__webglTexture&&(i.deleteTexture(Pe.__webglTexture),l.memory.textures--),n.remove(xe[fe])}n.remove(U)}let se=0;function me(){se=0}function Ne(){return se}function Ge(U){se=U}function ut(){let U=se;return U>=r.maxTextures&&it("WebGLTextures: Trying to use "+(U+1)+" texture units while this GPU supports only "+r.maxTextures),se+=1,U}function de(U){let C=[];return C.push(U.wrapS),C.push(U.wrapT),C.push(U.wrapR||0),C.push(U.magFilter),C.push(U.minFilter),C.push(U.anisotropy),C.push(U.internalFormat),C.push(U.format),C.push(U.type),C.push(U.generateMipmaps),C.push(U.mipmapsAutoUpdate),C.push(U.premultiplyAlpha),C.push(U.flipY),C.push(U.unpackAlignment),C.push(U.colorSpace),C.join()}function De(U,C){let te=n.get(U);if(U.isVideoTexture&&xt(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&te.__version!==U.version){let xe=U.image;if(xe===null)it("WebGLRenderer: Texture marked for update but no image data found.");else if(xe.complete===!1)it("WebGLRenderer: Texture marked for update but image is incomplete");else{zt(te,U,C);return}}else U.isExternalTexture&&(te.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,te.__webglTexture,i.TEXTURE0+C)}function Be(U,C){let te=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&te.__version!==U.version){zt(te,U,C);return}else U.isExternalTexture&&(te.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,te.__webglTexture,i.TEXTURE0+C)}function ke(U,C){let te=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&te.__version!==U.version){zt(te,U,C);return}t.bindTexture(i.TEXTURE_3D,te.__webglTexture,i.TEXTURE0+C)}function Ee(U,C){let te=n.get(U);if(U.version>0&&te.__version!==U.version){rn(te,U,C);return}t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture,i.TEXTURE0+C)}let Je={[as]:i.REPEAT,[di]:i.CLAMP_TO_EDGE,[Vo]:i.MIRRORED_REPEAT},It={[Ht]:i.NEAREST,[ul]:i.NEAREST_MIPMAP_NEAREST,[Dh]:i.NEAREST_MIPMAP_LINEAR,[xn]:i.LINEAR,[uf]:i.LINEAR_MIPMAP_NEAREST,[Er]:i.LINEAR_MIPMAP_LINEAR},ge={[mf]:i.NEVER,[Gh]:i.ALWAYS,[gf]:i.LESS,[zh]:i.LEQUAL,[_f]:i.EQUAL,[Vh]:i.GEQUAL,[vf]:i.GREATER,[yf]:i.NOTEQUAL};function Oe(U,C){let te=C.magFilter,xe=C.minFilter;if(C.type===Dn&&C.format!==fi&&C.format!==yi&&e.has("OES_texture_float_linear")===!1&&((te!==Ht||xe!==Ht&&xe!==ul)&&kn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),te=Ht,xe=xe!==Ht&&xe!==xn&&C.mipmaps.length>0?ul:Ht),i.texParameteri(U,i.TEXTURE_WRAP_S,Je[C.wrapS]),i.texParameteri(U,i.TEXTURE_WRAP_T,Je[C.wrapT]),(U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY)&&i.texParameteri(U,i.TEXTURE_WRAP_R,Je[C.wrapR]),i.texParameteri(U,i.TEXTURE_MAG_FILTER,It[te]),i.texParameteri(U,i.TEXTURE_MIN_FILTER,It[xe]),C.compareFunction&&(i.texParameteri(U,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(U,i.TEXTURE_COMPARE_FUNC,ge[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Ht||C.minFilter!==Dh&&C.minFilter!==Er||C.type===Dn&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let fe=e.get("EXT_texture_filter_anisotropic");i.texParameterf(U,fe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,r.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function Ut(U,C){let te=!1;U.__webglInit===void 0&&(U.__webglInit=!0,C.addEventListener("dispose",H),z(C));let xe=C.source,fe=x.get(xe);fe===void 0&&(fe={},x.set(xe,fe));let Te=de(C);if(Te!==U.__cacheKey){fe[Te]===void 0&&(fe[Te]={texture:i.createTexture(),usedTimes:0},l.memory.textures++,te=!0),fe[Te].usedTimes++;let Pe=fe[U.__cacheKey];Pe!==void 0&&(fe[U.__cacheKey].usedTimes--,Pe.usedTimes===0&&j(C)),U.__cacheKey=Te,U.__webglTexture=fe[Te].texture}return te}function dt(U,C,te){return Math.floor(Math.floor(U/te)/C)}function Lt(U,C,te,xe){let Te=U.updateRanges;if(Te.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,C.width,C.height,te,xe,C.data);else{Te.sort((Ve,V)=>Ve.start-V.start);let Pe=0;for(let Ve=1;Ve<Te.length;Ve++){let V=Te[Pe],ae=Te[Ve],_e=V.start+V.count,Y=dt(ae.start,C.width,4),J=dt(V.start,C.width,4);ae.start<=_e+1&&Y===J&&dt(ae.start+ae.count-1,C.width,4)===Y?V.count=Math.max(V.count,ae.start+ae.count-V.start):(++Pe,Te[Pe]=ae)}Te.length=Pe+1;let oe=t.getParameter(i.UNPACK_ROW_LENGTH),le=t.getParameter(i.UNPACK_SKIP_PIXELS),Ce=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,C.width);for(let Ve=0,V=Te.length;Ve<V;Ve++){let ae=Te[Ve],_e=Math.floor(ae.start/4),Y=Math.ceil(ae.count/4),J=_e%C.width,Re=Math.floor(_e/C.width),je=Y,ve=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,J),t.pixelStorei(i.UNPACK_SKIP_ROWS,Re),t.texSubImage2D(i.TEXTURE_2D,0,J,Re,je,ve,te,xe,C.data)}U.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,oe),t.pixelStorei(i.UNPACK_SKIP_PIXELS,le),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ce)}}function zt(U,C,te){let xe=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(xe=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(xe=i.TEXTURE_3D);let fe=Ut(U,C),Te=C.source;t.bindTexture(xe,U.__webglTexture,i.TEXTURE0+te);let Pe=n.get(Te);if(Te.version!==Pe.__version||fe===!0){if(t.activeTexture(i.TEXTURE0+te),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){let ve=_t.getPrimaries(_t.workingColorSpace),et=C.colorSpace===Ui?null:_t.getPrimaries(C.colorSpace),Xe=C.colorSpace===Ui||ve===et?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe)}t.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment);let le=P(C.image,!1,r.maxTextureSize);le=Ye(C,le);let Ce=a.convert(C.format,C.colorSpace),Ve=a.convert(C.type),V=L(C.internalFormat,Ce,Ve,C.normalized,C.colorSpace,C.isVideoTexture);Oe(xe,C);let ae,_e=C.mipmaps,Y=C.isVideoTexture!==!0,J=Pe.__version===void 0||fe===!0,Re=Te.dataReady,je=w(C,le);if(C.isDepthTexture)V=v(C.format===yi,C.type),J&&(Y?t.texStorage2D(i.TEXTURE_2D,1,V,le.width,le.height):t.texImage2D(i.TEXTURE_2D,0,V,le.width,le.height,0,Ce,Ve,null));else if(C.isDataTexture)if(_e.length>0){Y&&J&&t.texStorage2D(i.TEXTURE_2D,je,V,_e[0].width,_e[0].height);for(let ve=0,et=_e.length;ve<et;ve++)ae=_e[ve],Y?Re&&t.texSubImage2D(i.TEXTURE_2D,ve,0,0,ae.width,ae.height,Ce,Ve,ae.data):t.texImage2D(i.TEXTURE_2D,ve,V,ae.width,ae.height,0,Ce,Ve,ae.data);C.generateMipmaps=!1}else Y?(J&&t.texStorage2D(i.TEXTURE_2D,je,V,le.width,le.height),Re&&Lt(C,le,Ce,Ve)):t.texImage2D(i.TEXTURE_2D,0,V,le.width,le.height,0,Ce,Ve,le.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){Y&&J&&t.texStorage3D(i.TEXTURE_2D_ARRAY,je,V,_e[0].width,_e[0].height,le.depth);for(let ve=0,et=_e.length;ve<et;ve++)if(ae=_e[ve],C.format!==ei)if(Ce!==null)if(Y){if(Re)if(C.layerUpdates.size>0){let Xe=Zh(ae.width,ae.height,C.format,C.type);for(let Ae of C.layerUpdates){let ot=ae.data.subarray(Ae*Xe/ae.data.BYTES_PER_ELEMENT,(Ae+1)*Xe/ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ve,0,0,Ae,ae.width,ae.height,1,Ce,ot)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ve,0,0,0,ae.width,ae.height,le.depth,Ce,ae.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ve,V,ae.width,ae.height,le.depth,0,ae.data,0,0);else it("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Y?Re&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ve,0,0,0,ae.width,ae.height,le.depth,Ce,Ve,ae.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ve,V,ae.width,ae.height,le.depth,0,Ce,Ve,ae.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{Y&&J&&t.texStorage2D(i.TEXTURE_2D,je,V,_e[0].width,_e[0].height);for(let ve=0,et=_e.length;ve<et;ve++)ae=_e[ve],C.format!==ei?Ce!==null?Y?Re&&t.compressedTexSubImage2D(i.TEXTURE_2D,ve,0,0,ae.width,ae.height,Ce,ae.data):t.compressedTexImage2D(i.TEXTURE_2D,ve,V,ae.width,ae.height,0,ae.data):it("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Y?Re&&t.texSubImage2D(i.TEXTURE_2D,ve,0,0,ae.width,ae.height,Ce,Ve,ae.data):t.texImage2D(i.TEXTURE_2D,ve,V,ae.width,ae.height,0,Ce,Ve,ae.data)}else if(C.isDataArrayTexture)if(Y){if(J&&t.texStorage3D(i.TEXTURE_2D_ARRAY,je,V,le.width,le.height,le.depth),Re)if(C.layerUpdates.size>0){let ve=Zh(le.width,le.height,C.format,C.type);for(let et of C.layerUpdates){let Xe=le.data.subarray(et*ve/le.data.BYTES_PER_ELEMENT,(et+1)*ve/le.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,et,le.width,le.height,1,Ce,Ve,Xe)}C.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,Ce,Ve,le.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,V,le.width,le.height,le.depth,0,Ce,Ve,le.data);else if(C.isData3DTexture)Y?(J&&t.texStorage3D(i.TEXTURE_3D,je,V,le.width,le.height,le.depth),Re&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,Ce,Ve,le.data)):t.texImage3D(i.TEXTURE_3D,0,V,le.width,le.height,le.depth,0,Ce,Ve,le.data);else if(C.isFramebufferTexture){if(J)if(Y)t.texStorage2D(i.TEXTURE_2D,je,V,le.width,le.height);else{let ve=le.width,et=le.height;for(let Xe=0;Xe<je;Xe++)t.texImage2D(i.TEXTURE_2D,Xe,V,ve,et,0,Ce,Ve,null),ve>>=1,et>>=1}}else if(C.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ve=i.canvas;if(ve.getAttribute("content")!=="drawable"&&ve.setAttribute("content","drawable"),le.hasAttribute("drawable")||le.setAttribute("drawable",""),le.parentNode!==ve){ve.appendChild(le),_.add(C),ve.onpaint=ot=>{let Wt=ot.changedElements;for(let An of _)Wt.includes(An.image)&&(An.needsUpdate=!0)},ve.requestPaint();return}let et;try{et=ve.getElementImageDefaultSize(le)}catch(ot){if(ot.name!=="InvalidStateError")throw ot;ve.requestPaint();return}let Xe=Math.ceil(et.width),Ae=Math.ceil(et.height);if(Xe===0||Ae===0)return;(J||U.__width!==Xe||U.__height!==Ae)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Xe,Ae,0,i.RGBA,i.UNSIGNED_BYTE,null),U.__width=Xe,U.__height=Ae),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,le,{width:Xe,height:Ae}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(_e.length>0){if(Y&&J){let ve=rt(_e[0]);t.texStorage2D(i.TEXTURE_2D,je,V,ve.width,ve.height)}for(let ve=0,et=_e.length;ve<et;ve++)ae=_e[ve],Y?Re&&t.texSubImage2D(i.TEXTURE_2D,ve,0,0,Ce,Ve,ae):t.texImage2D(i.TEXTURE_2D,ve,V,Ce,Ve,ae);C.generateMipmaps=!1}else if(Y){if(J){let ve=rt(le);t.texStorage2D(i.TEXTURE_2D,je,V,ve.width,ve.height)}Re&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ce,Ve,le)}else t.texImage2D(i.TEXTURE_2D,0,V,Ce,Ve,le);F(C)&&C.mipmapsAutoUpdate===!0&&D(xe),Pe.__version=Te.version,C.onUpdate&&C.onUpdate(C)}U.__version=C.version}function rn(U,C,te){if(C.image.length!==6)return;let xe=Ut(U,C),fe=C.source;t.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+te);let Te=n.get(fe);if(fe.version!==Te.__version||xe===!0){t.activeTexture(i.TEXTURE0+te);let Pe=_t.getPrimaries(_t.workingColorSpace),oe=C.colorSpace===Ui?null:_t.getPrimaries(C.colorSpace),le=C.colorSpace===Ui||Pe===oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,le);let Ce=C.isCompressedTexture||C.image[0].isCompressedTexture,Ve=C.image[0]&&C.image[0].isDataTexture,V=[];for(let Ae=0;Ae<6;Ae++)!Ce&&!Ve?V[Ae]=P(C.image[Ae],!0,r.maxCubemapSize):V[Ae]=Ve?C.image[Ae].image:C.image[Ae],V[Ae]=Ye(C,V[Ae]);let ae=V[0],_e=a.convert(C.format,C.colorSpace),Y=a.convert(C.type),J=L(C.internalFormat,_e,Y,C.normalized,C.colorSpace),Re=C.isVideoTexture!==!0,je=Te.__version===void 0||xe===!0,ve=fe.dataReady,et=w(C,ae);Oe(i.TEXTURE_CUBE_MAP,C);let Xe;if(C.isDepthTexture){if(J=v(C.format===yi,C.type),je)if(Re)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,J,ae.width,ae.height);else for(let Ae=0;Ae<6;Ae++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,J,ae.width,ae.height,0,_e,Y,null)}else if(Ce){Re&&je&&t.texStorage2D(i.TEXTURE_CUBE_MAP,et,J,ae.width,ae.height);for(let Ae=0;Ae<6;Ae++){Xe=V[Ae].mipmaps;for(let ot=0;ot<Xe.length;ot++){let Wt=Xe[ot];C.format!==ei?_e!==null?Re?ve&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ot,0,0,Wt.width,Wt.height,_e,Wt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ot,J,Wt.width,Wt.height,0,Wt.data):it("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Re?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ot,0,0,Wt.width,Wt.height,_e,Y,Wt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ot,J,Wt.width,Wt.height,0,_e,Y,Wt.data)}}}else{if(Xe=C.mipmaps,Re&&je){Xe.length>0&&et++;let Ae=rt(V[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,et,J,Ae.width,Ae.height)}for(let Ae=0;Ae<6;Ae++)if(Ve){Re?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,V[Ae].width,V[Ae].height,_e,Y,V[Ae].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,J,V[Ae].width,V[Ae].height,0,_e,Y,V[Ae].data);for(let ot=0;ot<Xe.length;ot++){let An=Xe[ot].image[Ae].image;Re?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ot+1,0,0,An.width,An.height,_e,Y,An.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ot+1,J,An.width,An.height,0,_e,Y,An.data)}}else{Re?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,_e,Y,V[Ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,J,_e,Y,V[Ae]);for(let ot=0;ot<Xe.length;ot++){let Wt=Xe[ot];Re?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ot+1,0,0,_e,Y,Wt.image[Ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ot+1,J,_e,Y,Wt.image[Ae])}}}F(C)&&C.mipmapsAutoUpdate===!0&&D(i.TEXTURE_CUBE_MAP),Te.__version=fe.version,C.onUpdate&&C.onUpdate(C)}U.__version=C.version}function Ot(U,C,te,xe,fe,Te){let Pe=a.convert(te.format,te.colorSpace),oe=a.convert(te.type),le=L(te.internalFormat,Pe,oe,te.normalized,te.colorSpace),Ce=n.get(C),Ve=n.get(te);if(Ve.__renderTarget=C,!Ce.__hasExternalTextures){let V=Math.max(1,C.width>>Te),ae=Math.max(1,C.height>>Te);fe===i.TEXTURE_3D||fe===i.TEXTURE_2D_ARRAY?t.texImage3D(fe,Te,le,V,ae,C.depth,0,Pe,oe,null):t.texImage2D(fe,Te,le,V,ae,0,Pe,oe,null)}t.bindFramebuffer(i.FRAMEBUFFER,U),be(C)?h.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xe,fe,Ve.__webglTexture,0,Rt(C)):(fe===i.TEXTURE_2D||fe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&fe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,xe,fe,Ve.__webglTexture,Te),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Tn(U,C,te){if(i.bindRenderbuffer(i.RENDERBUFFER,U),C.depthBuffer){let xe=C.depthTexture,fe=xe&&xe.isDepthTexture?xe.type:null,Te=v(C.stencilBuffer,fe),Pe=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;be(C)?h.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Rt(C),Te,C.width,C.height):te?i.renderbufferStorageMultisample(i.RENDERBUFFER,Rt(C),Te,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,Te,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Pe,i.RENDERBUFFER,U)}else{let xe=C.textures;for(let fe=0;fe<xe.length;fe++){let Te=xe[fe],Pe=a.convert(Te.format,Te.colorSpace),oe=a.convert(Te.type),le=L(Te.internalFormat,Pe,oe,Te.normalized,Te.colorSpace);be(C)?h.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Rt(C),le,C.width,C.height):te?i.renderbufferStorageMultisample(i.RENDERBUFFER,Rt(C),le,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,le,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Qt(U,C,te){let xe=C.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,U),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let fe=n.get(C.depthTexture);fe.__renderTarget=C;let Te=xe?C.depthTexture.image[0]:C.depthTexture.image;(!fe.__webglTexture||Te.width!==C.width||Te.height!==C.height)&&(Te.width=C.width,Te.height=C.height,C.depthTexture.needsUpdate=!0),xe?Ee(C.depthTexture,0):De(C.depthTexture,0);let Pe=fe.__webglTexture,oe=Rt(C),le=xe?i.TEXTURE_CUBE_MAP_POSITIVE_X+te:i.TEXTURE_2D,Ce=C.depthTexture.format===yi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(C.depthTexture.format===fi)be(C)?h.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ce,le,Pe,0,oe):i.framebufferTexture2D(i.FRAMEBUFFER,Ce,le,Pe,0);else if(C.depthTexture.format===yi)be(C)?h.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ce,le,Pe,0,oe):i.framebufferTexture2D(i.FRAMEBUFFER,Ce,le,Pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function _n(U){let C=n.get(U),te=U.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==U.depthTexture){let xe=U.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),xe){let fe=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,xe.removeEventListener("dispose",fe)};xe.addEventListener("dispose",fe),C.__depthDisposeCallback=fe}C.__boundDepthTexture=xe}if(U.depthTexture&&!C.__autoAllocateDepthBuffer)if(te)for(let xe=0;xe<6;xe++)Qt(C.__webglFramebuffer[xe],U,xe);else U.texture.mipmaps.length>0?Qt(C.__webglFramebuffer[0],U,0):Qt(C.__webglFramebuffer,U,0);else if(te){C.__webglDepthbuffer=[];for(let xe=0;xe<6;xe++)if(t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[xe]),C.__webglDepthbuffer[xe]===void 0)C.__webglDepthbuffer[xe]=i.createRenderbuffer(),Tn(C.__webglDepthbuffer[xe],U,!1);else{let fe=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=C.__webglDepthbuffer[xe];i.bindRenderbuffer(i.RENDERBUFFER,Te),i.framebufferRenderbuffer(i.FRAMEBUFFER,fe,i.RENDERBUFFER,Te)}}else if(U.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),Tn(C.__webglDepthbuffer,U,!1);else{let fe=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Te),i.framebufferRenderbuffer(i.FRAMEBUFFER,fe,i.RENDERBUFFER,Te)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Yt(U,C,te){let xe=n.get(U);C!==void 0&&Ot(xe.__webglFramebuffer,U,U.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),te!==void 0&&_n(U)}function sn(U){let C=U.texture,te=n.get(U),xe=n.get(C);U.addEventListener("dispose",N),z(U);let fe=U.textures,Te=U.isWebGLCubeRenderTarget===!0,Pe=fe.length>1;if(Pe||(xe.__webglTexture===void 0&&(xe.__webglTexture=i.createTexture()),xe.__version=C.version,l.memory.textures++),Te){te.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(C.mipmaps.length>0){te.__webglFramebuffer[oe]=[];for(let le=0;le<C.mipmaps.length;le++)te.__webglFramebuffer[oe][le]=i.createFramebuffer()}else te.__webglFramebuffer[oe]=i.createFramebuffer()}else{if(C.mipmaps.length>0){te.__webglFramebuffer=[];for(let oe=0;oe<C.mipmaps.length;oe++)te.__webglFramebuffer[oe]=i.createFramebuffer()}else te.__webglFramebuffer=i.createFramebuffer();if(Pe)for(let oe=0,le=fe.length;oe<le;oe++){let Ce=n.get(fe[oe]);Ce.__webglTexture===void 0&&(Ce.__webglTexture=i.createTexture(),l.memory.textures++)}if(U.samples>0&&be(U)===!1){te.__webglMultisampledFramebuffer=i.createFramebuffer(),te.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,te.__webglMultisampledFramebuffer);for(let oe=0;oe<fe.length;oe++){let le=fe[oe];te.__webglColorRenderbuffer[oe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,te.__webglColorRenderbuffer[oe]);let Ce=a.convert(le.format,le.colorSpace),Ve=a.convert(le.type),V=L(le.internalFormat,Ce,Ve,le.normalized,le.colorSpace,U.isXRRenderTarget===!0),ae=Rt(U);i.renderbufferStorageMultisample(i.RENDERBUFFER,ae,V,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,te.__webglColorRenderbuffer[oe])}i.bindRenderbuffer(i.RENDERBUFFER,null),U.depthBuffer&&(te.__webglDepthRenderbuffer=i.createRenderbuffer(),Tn(te.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Te){t.bindTexture(i.TEXTURE_CUBE_MAP,xe.__webglTexture),Oe(i.TEXTURE_CUBE_MAP,C);for(let oe=0;oe<6;oe++)if(C.mipmaps.length>0)for(let le=0;le<C.mipmaps.length;le++)Ot(te.__webglFramebuffer[oe][le],U,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,le);else Ot(te.__webglFramebuffer[oe],U,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);F(C)?D(i.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),t.unbindTexture()}else if(Pe){for(let oe=0,le=fe.length;oe<le;oe++){let Ce=fe[oe],Ve=n.get(Ce),V=i.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(V=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(V,Ve.__webglTexture),Oe(V,Ce),Ot(te.__webglFramebuffer,U,Ce,i.COLOR_ATTACHMENT0+oe,V,0),F(Ce)&&D(V)}t.unbindTexture()}else{let oe=i.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(oe=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(oe,xe.__webglTexture),Oe(oe,C),C.mipmaps.length>0)for(let le=0;le<C.mipmaps.length;le++)Ot(te.__webglFramebuffer[le],U,C,i.COLOR_ATTACHMENT0,oe,le);else Ot(te.__webglFramebuffer,U,C,i.COLOR_ATTACHMENT0,oe,0);F(C)?D(oe):C.mipmaps.length>0&&i.texParameteri(oe,i.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),t.unbindTexture()}U.depthBuffer&&_n(U)}function q(U){let C=U.textures;for(let te=0,xe=C.length;te<xe;te++){let fe=C[te];if(F(fe)&&fe.mipmapsAutoUpdate===!0){let Te=B(U),Pe=n.get(fe).__webglTexture;t.bindTexture(Te,Pe),D(Te),t.unbindTexture()}}}let Zt=[];function Dt(U){if(U.samples>0){if(be(U)===!1){let C=U.textures,te=U.width,xe=U.height,fe=i.COLOR_BUFFER_BIT,Te=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pe=n.get(U),oe=C.length>1;if(oe)for(let Ce=0;Ce<C.length;Ce++)t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),U.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Ce=0;Ce<C.length;Ce++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(fe|=i.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(fe|=i.STENCIL_BUFFER_BIT)),oe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Pe.__webglColorRenderbuffer[Ce]);let Ve=n.get(C[Ce]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ve,0)}i.blitFramebuffer(0,0,te,xe,0,0,te,xe,fe,i.NEAREST),u===!0&&(Zt.length=0,Zt.push(i.COLOR_ATTACHMENT0+Ce),U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&Zt.push(Te),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Zt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),oe)for(let Ce=0;Ce<C.length;Ce++){t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.RENDERBUFFER,Pe.__webglColorRenderbuffer[Ce]);let Ve=n.get(C[Ce]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.TEXTURE_2D,Ve,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&u){let C=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function Rt(U){return Math.min(r.maxSamples,U.samples)}function be(U){let C=n.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function xt(U){let C=l.render.frame;m.get(U)!==C&&(m.set(U,C),U.update())}function Ye(U,C){let te=U.colorSpace,xe=U.format,fe=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||te!==Xs&&te!==Ui&&(_t.getTransfer(te)===At?(xe!==ei||fe!==En)&&it("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):nt("WebGLTextures: Unsupported texture color space:",te)),C}function rt(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(f.width=U.naturalWidth||U.width,f.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(f.width=U.displayWidth,f.height=U.displayHeight):(f.width=U.width,f.height=U.height),f}this.allocateTextureUnit=ut,this.resetTextureUnits=me,this.getTextureUnits=Ne,this.setTextureUnits=Ge,this.setTexture2D=De,this.setTexture2DArray=Be,this.setTexture3D=ke,this.setTextureCube=Ee,this.rebindTextures=Yt,this.setupRenderTarget=sn,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=Dt,this.setupDepthRenderbuffer=_n,this.setupFrameBufferTexture=Ot,this.useMultisampledRTT=be,this.dispose=ie}function pb(i,e){function t(n,r=Ui){let a,l=_t.getTransfer(r);if(n===En)return i.UNSIGNED_BYTE;if(n===fl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===pl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Uh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Oh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Fh)return i.BYTE;if(n===Nh)return i.SHORT;if(n===xs)return i.UNSIGNED_SHORT;if(n===dl)return i.INT;if(n===Kn)return i.UNSIGNED_INT;if(n===Dn)return i.FLOAT;if(n===Qn)return i.HALF_FLOAT;if(n===Bh)return i.ALPHA;if(n===kh)return i.RGB;if(n===ei)return i.RGBA;if(n===fi)return i.DEPTH_COMPONENT;if(n===yi)return i.DEPTH_STENCIL;if(n===ml)return i.RED;if(n===gl)return i.RED_INTEGER;if(n===tr)return i.RG;if(n===_l)return i.RG_INTEGER;if(n===vl)return i.RGBA_INTEGER;if(n===va||n===ya||n===xa||n===Sa)if(l===At)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===va)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ya)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===xa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Sa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===va)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ya)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===xa)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Sa)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===yl||n===xl||n===Sl||n===Ml)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===yl)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===xl)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Sl)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ml)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===bl||n===wl||n===El||n===Tl||n===Al||n===Ma||n===Cl)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(n===bl||n===wl)return l===At?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===El)return l===At?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(n===Tl)return a.COMPRESSED_R11_EAC;if(n===Al)return a.COMPRESSED_SIGNED_R11_EAC;if(n===Ma)return a.COMPRESSED_RG11_EAC;if(n===Cl)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Rl||n===Pl||n===Il||n===Ll||n===Dl||n===Fl||n===Nl||n===Ul||n===Ol||n===Bl||n===kl||n===zl||n===Vl||n===Gl)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(n===Rl)return l===At?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Pl)return l===At?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Il)return l===At?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ll)return l===At?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Dl)return l===At?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Fl)return l===At?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Nl)return l===At?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ul)return l===At?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ol)return l===At?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Bl)return l===At?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===kl)return l===At?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===zl)return l===At?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Vl)return l===At?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Gl)return l===At?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Hl||n===Wl||n===Xl)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(n===Hl)return l===At?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Wl)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Xl)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ql||n===$l||n===ba||n===Yl)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(n===ql)return a.COMPRESSED_RED_RGTC1_EXT;if(n===$l)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ba)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Yl)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Tr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var mb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,gb=`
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

}`,su=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ra(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new bn({vertexShader:mb,fragmentShader:gb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new wt(new Zi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},au=class extends pi{constructor(e,t){super();let n=this,r=null,a=1,l=null,h="local-floor",u=1,f=null,m=null,_=null,g=null,x=null,b=null,I=typeof XRWebGLBinding<"u",M=new su,S={},P=t.getContextAttributes(),F=null,D=null,B=[],L=[],v=new st,w=null,z=null,k=new pn;k.viewport=new kt;let H=new pn;H.viewport=new kt;let N=[k,H],W=new cl,K=null,ie=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(de){let De=B[de];return De===void 0&&(De=new us,B[de]=De),De.getTargetRaySpace()},this.getControllerGrip=function(de){let De=B[de];return De===void 0&&(De=new us,B[de]=De),De.getGripSpace()},this.getHand=function(de){let De=B[de];return De===void 0&&(De=new us,B[de]=De),De.getHandSpace()};function ue(de){let De=L.indexOf(de.inputSource);if(De===-1)return;let Be=B[De];Be!==void 0&&(Be.update(de.inputSource,de.frame,f||l),Be.dispatchEvent({type:de.type,data:de.inputSource}))}function j(){r.removeEventListener("select",ue),r.removeEventListener("selectstart",ue),r.removeEventListener("selectend",ue),r.removeEventListener("squeeze",ue),r.removeEventListener("squeezestart",ue),r.removeEventListener("squeezeend",ue),r.removeEventListener("end",j),r.removeEventListener("inputsourceschange",pe);for(let de=0;de<B.length;de++){let De=L[de];De!==null&&(L[de]=null,B[de].disconnect(De))}K=null,ie=null,M.reset();for(let de in S)delete S[de];if(e.setRenderTarget(F),x=null,g=null,_=null,r=null,D=null,ut.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(v.width,v.height,!1),z!==null){let de=z.camera;de.fov=z.fov,de.zoom=z.zoom,de.updateProjectionMatrix(),z=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(de){a=de,n.isPresenting===!0&&it("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(de){h=de,n.isPresenting===!0&&it("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return f||l},this.setReferenceSpace=function(de){f=de},this.getBaseLayer=function(){return g!==null?g:x},this.getBinding=function(){return _===null&&I&&(_=new XRWebGLBinding(r,t)),_},this.getFrame=function(){return b},this.getSession=function(){return r},this.setSession=async function(de){if(r=de,r!==null){if(F=e.getRenderTarget(),r.addEventListener("select",ue),r.addEventListener("selectstart",ue),r.addEventListener("selectend",ue),r.addEventListener("squeeze",ue),r.addEventListener("squeezestart",ue),r.addEventListener("squeezeend",ue),r.addEventListener("end",j),r.addEventListener("inputsourceschange",pe),P.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(v),I&&"createProjectionLayer"in XRWebGLBinding.prototype){let Be=null,ke=null,Ee=null;P.depth&&(Ee=P.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Be=P.stencil?yi:fi,ke=P.stencil?Tr:Kn);let Je={colorFormat:t.RGBA8,depthFormat:Ee,scaleFactor:a};_=this.getBinding(),g=_.createProjectionLayer(Je),r.updateRenderState({layers:[g]}),e.setPixelRatio(1),e.setSize(g.textureWidth,g.textureHeight,!1),D=new In(g.textureWidth,g.textureHeight,{format:ei,type:En,depthTexture:new Fi(g.textureWidth,g.textureHeight,ke,void 0,void 0,void 0,void 0,void 0,void 0,Be),stencilBuffer:P.stencil,colorSpace:e.outputColorSpace,samples:P.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}else{let Be={antialias:P.antialias,alpha:!0,depth:P.depth,stencil:P.stencil,framebufferScaleFactor:a};x=new XRWebGLLayer(r,t,Be),r.updateRenderState({baseLayer:x}),e.setPixelRatio(1),e.setSize(x.framebufferWidth,x.framebufferHeight,!1),D=new In(x.framebufferWidth,x.framebufferHeight,{format:ei,type:En,colorSpace:e.outputColorSpace,stencilBuffer:P.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}D.isXRRenderTarget=!0,this.setFoveation(u),f=null,l=await r.requestReferenceSpace(h),ut.setContext(r),ut.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function pe(de){for(let De=0;De<de.removed.length;De++){let Be=de.removed[De],ke=L.indexOf(Be);ke>=0&&(L[ke]=null,B[ke].disconnect(Be))}for(let De=0;De<de.added.length;De++){let Be=de.added[De],ke=L.indexOf(Be);if(ke===-1){for(let Je=0;Je<B.length;Je++)if(Je>=L.length){L.push(Be),ke=Je;break}else if(L[Je]===null){L[Je]=Be,ke=Je;break}if(ke===-1)break}let Ee=B[ke];Ee&&Ee.connect(Be)}}function se(de,De){De===null?de.matrixWorld.copy(de.matrix):de.matrixWorld.multiplyMatrices(De.matrixWorld,de.matrix),de.matrixWorldInverse.copy(de.matrixWorld).invert()}this.updateCamera=function(de){if(r===null)return;let De=de.near,Be=de.far;M.texture!==null&&(M.depthNear>0&&(De=M.depthNear),M.depthFar>0&&(Be=M.depthFar)),W.near=H.near=k.near=De,W.far=H.far=k.far=Be,(K!==W.near||ie!==W.far)&&(r.updateRenderState({depthNear:W.near,depthFar:W.far}),K=W.near,ie=W.far),W.layers.mask=de.layers.mask|6,k.layers.mask=W.layers.mask&-5,H.layers.mask=W.layers.mask&-3;let ke=de.parent,Ee=W.cameras;se(W,ke);for(let Je=0;Je<Ee.length;Je++)se(Ee[Je],ke);W.projectionMatrix.copy(k.projectionMatrix),W.projectionMatrixInverse.copy(k.projectionMatrixInverse),z===null&&de.isPerspectiveCamera&&(z={camera:de,fov:de.fov,zoom:de.zoom}),me(de,W,ke)};function me(de,De,Be){Be===null?de.matrix.copy(De.matrixWorld):(de.matrix.copy(Be.matrixWorld),de.matrix.invert(),de.matrix.multiply(De.matrixWorld)),de.matrix.decompose(de.position,de.quaternion,de.scale),de.updateMatrixWorld(!0),de.projectionMatrix.copy(De.projectionMatrix),de.projectionMatrixInverse.copy(De.projectionMatrixInverse),de.isPerspectiveCamera&&(de.fov=Ho*2*Math.atan(1/de.projectionMatrix.elements[5]),de.zoom=1)}this.getCamera=function(){return W},this.getFoveation=function(){if(!(g===null&&x===null))return u},this.setFoveation=function(de){u=de,g!==null&&(g.fixedFoveation=de),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=de)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(W)},this.getCameraTexture=function(de){return S[de]};let Ne=null;function Ge(de,De){if(m=De.getViewerPose(f||l),b=De,m!==null){let Be=m.views;x!==null&&(e.setRenderTargetFramebuffer(D,x.framebuffer),e.setRenderTarget(D));let ke=!1;Be.length!==W.cameras.length&&(W.cameras.length=0,ke=!0);for(let ge=0;ge<Be.length;ge++){let Oe=Be[ge],Ut=null;if(x!==null)Ut=x.getViewport(Oe);else{let Lt=_.getViewSubImage(g,Oe);Ut=Lt.viewport,ge===0&&(e.setRenderTargetTextures(D,Lt.colorTexture,Lt.depthStencilTexture),e.setRenderTarget(D))}let dt=N[ge];dt===void 0&&(dt=new pn,dt.layers.enable(ge),dt.viewport=new kt,N[ge]=dt),dt.matrix.fromArray(Oe.transform.matrix),dt.matrix.decompose(dt.position,dt.quaternion,dt.scale),dt.projectionMatrix.fromArray(Oe.projectionMatrix),dt.projectionMatrixInverse.copy(dt.projectionMatrix).invert(),dt.viewport.set(Ut.x,Ut.y,Ut.width,Ut.height),ge===0&&(W.matrix.copy(dt.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale)),ke===!0&&W.cameras.push(dt)}let Ee=r.enabledFeatures;if(Ee&&Ee.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&I){_=n.getBinding();let ge=_.getDepthInformation(Be[0]);ge&&ge.isValid&&ge.texture&&M.init(ge,r.renderState)}if(Ee&&Ee.includes("camera-access")&&I){e.state.unbindTexture(),_=n.getBinding();for(let ge=0;ge<Be.length;ge++){let Oe=Be[ge].camera;if(Oe){let Ut=S[Oe];Ut||(Ut=new ra,S[Oe]=Ut);let dt=_.getCameraImage(Oe);Ut.sourceTexture=dt}}}}for(let Be=0;Be<B.length;Be++){let ke=L[Be],Ee=B[Be];ke!==null&&Ee!==void 0&&Ee.update(ke,De,f||l)}Ne&&Ne(de,De),De.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:De}),b=null}let ut=new Jf;ut.setAnimationLoop(Ge),this.setAnimationLoop=function(de){Ne=de},this.dispose=function(){}}},_b=new Ct,ap=new at;ap.set(-1,0,0,0,1,0,0,0,1);function vb(i,e){function t(M,S){M.matrixAutoUpdate===!0&&M.updateMatrix(),S.value.copy(M.matrix)}function n(M,S){S.color.getRGB(M.fogColor.value,qh(i)),S.isFog?(M.fogNear.value=S.near,M.fogFar.value=S.far):S.isFogExp2&&(M.fogDensity.value=S.density)}function r(M,S,P,F,D){S.isNodeMaterial?S.uniformsNeedUpdate=!1:S.isMeshBasicMaterial?a(M,S):S.isMeshLambertMaterial?(a(M,S),S.envMap&&(M.envMapIntensity.value=S.envMapIntensity)):S.isMeshToonMaterial?(a(M,S),_(M,S)):S.isMeshPhongMaterial?(a(M,S),m(M,S),S.envMap&&(M.envMapIntensity.value=S.envMapIntensity)):S.isMeshStandardMaterial?(a(M,S),g(M,S),S.isMeshPhysicalMaterial&&x(M,S,D)):S.isMeshMatcapMaterial?(a(M,S),b(M,S)):S.isMeshDepthMaterial?a(M,S):S.isMeshDistanceMaterial?(a(M,S),I(M,S)):S.isMeshNormalMaterial?a(M,S):S.isLineBasicMaterial?(l(M,S),S.isLineDashedMaterial&&h(M,S)):S.isPointsMaterial?u(M,S,P,F):S.isSpriteMaterial?f(M,S):S.isShadowMaterial?(M.color.value.copy(S.color),M.opacity.value=S.opacity):S.isShaderMaterial&&(S.uniformsNeedUpdate=!1)}function a(M,S){M.opacity.value=S.opacity,S.color&&M.diffuse.value.copy(S.color),S.emissive&&M.emissive.value.copy(S.emissive).multiplyScalar(S.emissiveIntensity),S.map&&(M.map.value=S.map,t(S.map,M.mapTransform)),S.alphaMap&&(M.alphaMap.value=S.alphaMap,t(S.alphaMap,M.alphaMapTransform)),S.bumpMap&&(M.bumpMap.value=S.bumpMap,t(S.bumpMap,M.bumpMapTransform),M.bumpScale.value=S.bumpScale,S.side===en&&(M.bumpScale.value*=-1)),S.normalMap&&(M.normalMap.value=S.normalMap,t(S.normalMap,M.normalMapTransform),M.normalScale.value.copy(S.normalScale),S.side===en&&M.normalScale.value.negate()),S.displacementMap&&(M.displacementMap.value=S.displacementMap,t(S.displacementMap,M.displacementMapTransform),M.displacementScale.value=S.displacementScale,M.displacementBias.value=S.displacementBias),S.emissiveMap&&(M.emissiveMap.value=S.emissiveMap,t(S.emissiveMap,M.emissiveMapTransform)),S.specularMap&&(M.specularMap.value=S.specularMap,t(S.specularMap,M.specularMapTransform)),S.alphaTest>0&&(M.alphaTest.value=S.alphaTest);let P=e.get(S),F=P.envMap,D=P.envMapRotation;F&&(M.envMap.value=F,M.envMapRotation.value.setFromMatrix4(_b.makeRotationFromEuler(D)).transpose(),F.isCubeTexture&&F.isRenderTargetTexture===!1&&M.envMapRotation.value.premultiply(ap),M.reflectivity.value=S.reflectivity,M.ior.value=S.ior,M.refractionRatio.value=S.refractionRatio),S.lightMap&&(M.lightMap.value=S.lightMap,M.lightMapIntensity.value=S.lightMapIntensity,t(S.lightMap,M.lightMapTransform)),S.aoMap&&(M.aoMap.value=S.aoMap,M.aoMapIntensity.value=S.aoMapIntensity,t(S.aoMap,M.aoMapTransform))}function l(M,S){M.diffuse.value.copy(S.color),M.opacity.value=S.opacity,S.map&&(M.map.value=S.map,t(S.map,M.mapTransform))}function h(M,S){M.dashSize.value=S.dashSize,M.totalSize.value=S.dashSize+S.gapSize,M.scale.value=S.scale}function u(M,S,P,F){M.diffuse.value.copy(S.color),M.opacity.value=S.opacity,M.size.value=S.size*P,M.scale.value=F*.5,S.map&&(M.map.value=S.map,t(S.map,M.uvTransform)),S.alphaMap&&(M.alphaMap.value=S.alphaMap,t(S.alphaMap,M.alphaMapTransform)),S.alphaTest>0&&(M.alphaTest.value=S.alphaTest)}function f(M,S){M.diffuse.value.copy(S.color),M.opacity.value=S.opacity,M.rotation.value=S.rotation,S.map&&(M.map.value=S.map,t(S.map,M.mapTransform)),S.alphaMap&&(M.alphaMap.value=S.alphaMap,t(S.alphaMap,M.alphaMapTransform)),S.alphaTest>0&&(M.alphaTest.value=S.alphaTest)}function m(M,S){M.specular.value.copy(S.specular),M.shininess.value=Math.max(S.shininess,1e-4)}function _(M,S){S.gradientMap&&(M.gradientMap.value=S.gradientMap)}function g(M,S){M.metalness.value=S.metalness,S.metalnessMap&&(M.metalnessMap.value=S.metalnessMap,t(S.metalnessMap,M.metalnessMapTransform)),M.roughness.value=S.roughness,S.roughnessMap&&(M.roughnessMap.value=S.roughnessMap,t(S.roughnessMap,M.roughnessMapTransform)),S.envMap&&(M.envMapIntensity.value=S.envMapIntensity)}function x(M,S,P){M.ior.value=S.ior,S.diffuseRoughness>0&&(M.diffuseRoughness.value=S.diffuseRoughness,S.diffuseRoughnessMap&&(M.diffuseRoughnessMap.value=S.diffuseRoughnessMap,t(S.diffuseRoughnessMap,M.diffuseRoughnessMapTransform))),S.sheen>0&&(M.sheenColor.value.copy(S.sheenColor).multiplyScalar(S.sheen),M.sheenRoughness.value=S.sheenRoughness,S.sheenColorMap&&(M.sheenColorMap.value=S.sheenColorMap,t(S.sheenColorMap,M.sheenColorMapTransform)),S.sheenRoughnessMap&&(M.sheenRoughnessMap.value=S.sheenRoughnessMap,t(S.sheenRoughnessMap,M.sheenRoughnessMapTransform))),S.clearcoat>0&&(M.clearcoat.value=S.clearcoat,M.clearcoatRoughness.value=S.clearcoatRoughness,S.clearcoatMap&&(M.clearcoatMap.value=S.clearcoatMap,t(S.clearcoatMap,M.clearcoatMapTransform)),S.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=S.clearcoatRoughnessMap,t(S.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),S.clearcoatNormalMap&&(M.clearcoatNormalMap.value=S.clearcoatNormalMap,t(S.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(S.clearcoatNormalScale),S.side===en&&M.clearcoatNormalScale.value.negate())),S.dispersion>0&&(M.dispersion.value=S.dispersion),S.retroreflectivity>0&&(M.retroreflectivity.value=S.retroreflectivity),S.iridescence>0&&(M.iridescence.value=S.iridescence,M.iridescenceIOR.value=S.iridescenceIOR,M.iridescenceThicknessMinimum.value=S.iridescenceThicknessMinimum,M.iridescenceThicknessMaximum.value=S.iridescenceThicknessMaximum,S.iridescenceMap&&(M.iridescenceMap.value=S.iridescenceMap,t(S.iridescenceMap,M.iridescenceMapTransform)),S.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=S.iridescenceThicknessMap,t(S.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),S.transmission>0&&(M.transmission.value=S.transmission,M.transmissionSamplerMap.value=P.texture,M.transmissionSamplerSize.value.set(P.width,P.height),S.transmissionMap&&(M.transmissionMap.value=S.transmissionMap,t(S.transmissionMap,M.transmissionMapTransform)),M.thickness.value=S.thickness,S.thicknessMap&&(M.thicknessMap.value=S.thicknessMap,t(S.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=S.attenuationDistance,M.attenuationColor.value.copy(S.attenuationColor)),S.anisotropy>0&&(M.anisotropyVector.value.set(S.anisotropy*Math.cos(S.anisotropyRotation),S.anisotropy*Math.sin(S.anisotropyRotation)),S.anisotropyMap&&(M.anisotropyMap.value=S.anisotropyMap,t(S.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=S.specularIntensity,M.specularColor.value.copy(S.specularColor),S.specularColorMap&&(M.specularColorMap.value=S.specularColorMap,t(S.specularColorMap,M.specularColorMapTransform)),S.specularIntensityMap&&(M.specularIntensityMap.value=S.specularIntensityMap,t(S.specularIntensityMap,M.specularIntensityMapTransform))}function b(M,S){S.matcap&&(M.matcap.value=S.matcap)}function I(M,S){let P=e.get(S).light;M.referencePosition.value.setFromMatrixPosition(P.matrixWorld),M.nearDistance.value=P.shadow.camera.near,M.farDistance.value=P.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function yb(i,e,t,n){let r={},a={};function l(P,F){let D=F.program;n.uniformBlockBinding(P,D,r[P.id])}function h(P,F){let D=r[P.id];D===void 0&&(b(P),D=u(P),r[P.id]=D,P.addEventListener("dispose",M));let B=F.program;n.updateUBOMapping(P,B);let L=e.render.frame;a[P.id]!==L&&(f(P),a[P.id]=L)}function u(P){let F=i.createBuffer(),D=P.__size,B=P.usage;return i.bindBuffer(i.UNIFORM_BUFFER,F),i.bufferData(i.UNIFORM_BUFFER,D,B),i.bindBuffer(i.UNIFORM_BUFFER,null),F}function f(P){let F=r[P.id],D=P.uniforms,B=P.__cache;i.bindBuffer(i.UNIFORM_BUFFER,F);for(let L=0,v=D.length;L<v;L++){let w=D[L];if(Array.isArray(w))for(let z=0,k=w.length;z<k;z++)m(w[z],L,z,B);else m(w,L,0,B)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(P,F,D,B){if(g(P,F,D,B)===!0){let L=P.__offset,v=P.value;if(Array.isArray(v)){let w=0;for(let z=0;z<v.length;z++){let k=v[z],H=I(k,!0);_(k,P.__data,w),w+=H.storage/Float32Array.BYTES_PER_ELEMENT}}else _(v,P.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,L,P.__data)}}function _(P,F,D){typeof P=="number"||typeof P=="boolean"?F[D]=P:P.isMatrix3?(F[D]=P.elements[0],F[D+1]=P.elements[1],F[D+2]=P.elements[2],F[D+3]=0,F[D+4]=P.elements[3],F[D+5]=P.elements[4],F[D+6]=P.elements[5],F[D+7]=0,F[D+8]=P.elements[6],F[D+9]=P.elements[7],F[D+10]=P.elements[8],F[D+11]=0):ArrayBuffer.isView(P)?F.set(P.subarray(0,F.length-D),D):P.toArray(F,D)}function g(P,F,D,B){let L=P.value,v=F+"_"+D;if(Array.isArray(L)){B[v]===void 0&&(B[v]=[]);let w=B[v],z=!1;for(let k=0;k<L.length;k++)x(L[k],w,k)===!0&&(z=!0);return z}return x(L,B,v)}function x(P,F,D){if(F[D]===void 0)return typeof P=="number"||typeof P=="boolean"?F[D]=P:ArrayBuffer.isView(P)?F[D]=P.slice():F[D]=P.clone(),!0;{let B=F[D];if(typeof P=="number"||typeof P=="boolean"){if(B!==P)return F[D]=P,!0}else{if(ArrayBuffer.isView(P))return!0;if(B.equals(P)===!1)return B.copy(P),!0}}return!1}function b(P){let F=P.uniforms,D=0,B=16;for(let v=0,w=F.length;v<w;v++){let z=Array.isArray(F[v])?F[v]:[F[v]];for(let k=0,H=z.length;k<H;k++){let N=z[k],W=Array.isArray(N.value)?N.value:[N.value],K=Array.isArray(F[v])||Array.isArray(N.value),ie=D;for(let j=0,pe=W.length;j<pe;j++){let se=W[j],me=I(se,K),Ne=D%B,Ge=Ne%me.boundary,ut=Ne+Ge;D+=Ge,ut!==0&&B-ut<me.storage&&(D+=B-ut),j===0&&(ie=D),D+=me.storage}let ue=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new ue((D-ie)/Float32Array.BYTES_PER_ELEMENT),N.__offset=ie}}let L=D%B;return L>0&&(D+=B-L),P.__size=D,P.__cache={},this}function I(P,F){let D={boundary:0,storage:0};return typeof P=="number"||typeof P=="boolean"?(D.boundary=4,D.storage=4):P.isVector2?(D.boundary=8,D.storage=8):P.isVector3||P.isColor?(D.boundary=16,D.storage=12):P.isVector4?(D.boundary=16,D.storage=16):P.isMatrix3?(D.boundary=16,D.storage=48):P.isMatrix4?(D.boundary=16,D.storage=64):P.isTexture?it("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(P)?(D.boundary=16,D.storage=P.byteLength):it("WebGLRenderer: Unsupported uniform value type.",P),F===!0&&(D.boundary=16,D.storage=Math.ceil(D.storage/16)*16),D}function M(P){let F=P.target;F.removeEventListener("dispose",M),i.deleteBuffer(r[F.id]),delete r[F.id],delete a[F.id]}function S(){for(let P in r)i.deleteBuffer(r[P]);r={},a={}}return{bind:l,update:h,dispose:S}}var xb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),xi=null;function Sb(){return xi===null&&(xi=new Qs(xb,16,16,tr,Qn),xi.name="DFG_LUT",xi.minFilter=xn,xi.magFilter=xn,xi.wrapS=di,xi.wrapT=di,xi.generateMipmaps=!1,xi.needsUpdate=!0),xi}var ec=class{constructor(e={}){let{canvas:t=Sf(),context:n=null,depth:r=!0,stencil:a=!1,alpha:l=!1,antialias:h=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:f=!1,powerPreference:m="default",failIfMajorPerformanceCaveat:_=!1,reversedDepthBuffer:g=!1,outputBufferType:x=En}=e;this.isWebGLRenderer=!0;let b;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");b=n.getContextAttributes().alpha}else b=l;let I=x,M=new Set([vl,_l,gl]),S=new Set([En,Kn,xs,Tr,fl,pl]),P=new Uint32Array(4),F=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[],intensity:[]},B=null,L=null,v=[],w=[],z=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let k=this,H=!1,N=null,W=null,K=null,ie=null;this._outputColorSpace=Pn;let ue=0,j=0,pe=null,se=-1,me=null,Ne=new kt,Ge=new kt,ut=null,de=new Qe(0),De=0,Be=t.width,ke=t.height,Ee=1,Je=null,It=null,ge=new kt(0,0,Be,ke),Oe=new kt(0,0,Be,ke),Ut=!1,dt=new Yi,Lt=new Yo,zt=!1,rn=!1,Ot=new Ct,Tn=new Z,Qt=new kt,_n={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Yt=!1;function sn(){return pe===null?Ee:1}let q=n;function Zt(R,G){return t.getContext(R,G)}let Dt,Rt,be,xt,Ye,rt,U,C,te,xe,fe,Te,Pe,oe,le,Ce,Ve,V,ae,_e,Y,J,Re;try{let R={alpha:!0,depth:r,stencil:a,antialias:h,premultipliedAlpha:u,preserveDrawingBuffer:f,powerPreference:m,failIfMajorPerformanceCaveat:_};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",et,!1),t.addEventListener("webglcontextrestored",Xe,!1),t.addEventListener("webglcontextcreationerror",Ae,!1),q===null){let G="webgl2";if(q=Zt(G,R),q===null)throw Zt(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}je()}catch(R){throw t.removeEventListener("webglcontextlost",et,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),nt("WebGLRenderer: "+R.message),R}function je(){Dt=new LS(q),Dt.init(),Y=new pb(q,Dt),Rt=new SS(q,Dt,e,Y),be=new db(q,Dt),Rt.reversedDepthBuffer&&g&&be.buffers.depth.setReversed(!0),W=q.createFramebuffer(),K=q.createFramebuffer(),ie=q.createFramebuffer(),xt=new NS(q),Ye=new KM,rt=new fb(q,Dt,be,Ye,Rt,Y,xt),U=new IS(k),C=new Fv(q),J=new yS(q,C),te=new DS(q,C,xt,J),xe=new OS(q,te,C,J,xt),V=new US(q,Rt,rt),le=new MS(Ye),fe=new jM(k,U,Dt,Rt,J,le),Te=new vb(k,Ye),Pe=new eb,oe=new ab(Dt),Ve=new vS(k,U,be,xe,b,u),Ce=new ub(k,xe,Rt),Re=new yb(q,xt,Rt,be),ae=new xS(q,Dt,xt),_e=new FS(q,Dt,xt),xt.programs=fe.programs,k.capabilities=Rt,k.extensions=Dt,k.properties=Ye,k.renderLists=Pe,k.shadowMap=Ce,k.state=be,k.info=xt}I!==En&&(z=new kS(I,t.width,t.height,h,r,a));let ve=new au(k,q);this.xr=ve,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){let R=Dt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Dt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return Ee},this.setPixelRatio=function(R){R===void 0||R===Ee||(Ee=R,this.setSize(Be,ke,!1))},this.getSize=function(R){return R.set(Be,ke)},this.setSize=function(R,G,ne=!0){if(ve.isPresenting){it("WebGLRenderer: Can't change size while VR device is presenting.");return}Be=R,ke=G,t.width=Math.floor(R*Ee),t.height=Math.floor(G*Ee),ne===!0&&(t.style.width=R+"px",t.style.height=G+"px"),z!==null&&z.setSize(t.width,t.height),this.setViewport(0,0,R,G)},this.getDrawingBufferSize=function(R){return R.set(Be*Ee,ke*Ee).floor()},this.setDrawingBufferSize=function(R,G,ne){Be=R,ke=G,Ee=ne,t.width=Math.floor(R*ne),t.height=Math.floor(G*ne),z!==null&&z.setSize(t.width,t.height),this.setViewport(0,0,R,G)},this.setEffects=function(R){if(I===En){nt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let G=0;G<R.length;G++)if(R[G].isOutputPass===!0){it("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}z.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(Ne)},this.getViewport=function(R){return R.copy(ge)},this.setViewport=function(R,G,ne,ee){R.isVector4?ge.set(R.x,R.y,R.z,R.w):ge.set(R,G,ne,ee),be.viewport(Ne.copy(ge).multiplyScalar(sn()).round())},this.getScissor=function(R){return R.copy(Oe)},this.setScissor=function(R,G,ne,ee){R.isVector4?Oe.set(R.x,R.y,R.z,R.w):Oe.set(R,G,ne,ee),be.scissor(Ge.copy(Oe).multiplyScalar(sn()).round())},this.getScissorTest=function(){return Ut},this.setScissorTest=function(R){be.setScissorTest(Ut=R)},this.setOpaqueSort=function(R){Je=R},this.setTransparentSort=function(R){It=R},this.getClearColor=function(R){return R.copy(Ve.getClearColor())},this.setClearColor=function(){Ve.setClearColor(...arguments)},this.getClearAlpha=function(){return Ve.getClearAlpha()},this.setClearAlpha=function(){Ve.setClearAlpha(...arguments)},this.clear=function(R=!0,G=!0,ne=!0){let ee=0;if(R){let X=!1;if(pe!==null){let Ie=pe.texture.format;X=M.has(Ie)}if(X){let Ie=pe.texture.type,He=S.has(Ie),Le=Ve.getClearColor(),Fe=Ve.getClearAlpha(),qe=Le.r,tt=Le.g,mt=Le.b;He?(P[0]=qe,P[1]=tt,P[2]=mt,P[3]=Fe,q.clearBufferuiv(q.COLOR,0,P)):(F[0]=qe,F[1]=tt,F[2]=mt,F[3]=Fe,q.clearBufferiv(q.COLOR,0,F))}else ee|=q.COLOR_BUFFER_BIT}G&&(ee|=q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ne&&(ee|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ee!==0&&q.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),N=R},this.dispose=function(){t.removeEventListener("webglcontextlost",et,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),z!==null&&z.dispose(),Ve.dispose(),Pe.dispose(),oe.dispose(),rt.dispose(),Ye.dispose(),U.dispose(),xe.dispose(),te.dispose(),J.dispose(),Re.dispose(),fe.dispose(),ve.dispose(),ve.removeEventListener("sessionstart",lr),ve.removeEventListener("sessionend",kr),wi.stop()};function et(R){R.preventDefault(),Wh("WebGLRenderer: Context Lost."),H=!0}function Xe(){Wh("WebGLRenderer: Context Restored."),H=!1;let R=xt.autoReset,G=Ce.enabled,ne=Ce.autoUpdate,ee=Ce.needsUpdate,X=Ce.type;je(),xt.autoReset=R,Ce.enabled=G,Ce.autoUpdate=ne,Ce.needsUpdate=ee,Ce.type=X}function Ae(R){nt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ot(R){let G=R.target;G.removeEventListener("dispose",ot),Wt(G)}function Wt(R){An(R),Ye.remove(R)}function An(R){let G=Ye.get(R).programs;G!==void 0&&(G.forEach(function(ne){fe.releaseProgram(ne)}),(R.isShaderMaterial||R.isNodeMaterial)&&fe.releaseShaderCache(R))}this.renderBufferDirect=function(R,G,ne,ee,X,Ie){G===null&&(G=_n);let He=X.isMesh&&X.matrixWorld.determinantAffine()<0,Le=zi(R,G,ne,ee,X);be.setMaterial(ee,He);let Fe=ne.index,qe=1;if(ee.wireframe===!0){if(Fe=te.getWireframeAttribute(ne),Fe===void 0)return;qe=2}let tt=ne.drawRange,mt=ne.attributes.position,We=tt.start*qe,ft=(tt.start+tt.count)*qe;Ie!==null&&(We=Math.max(We,Ie.start*qe),ft=Math.min(ft,(Ie.start+Ie.count)*qe)),Fe!==null?(We=Math.max(We,0),ft=Math.min(ft,Fe.count)):mt!=null&&(We=Math.max(We,0),ft=Math.min(ft,mt.count));let Vt=ft-We;if(Vt<0||Vt===1/0)return;J.setup(X,ee,Le,ne,Fe);let E,Ke=ae;if(Fe!==null&&(E=C.get(Fe),Ke=_e,Ke.setIndex(E)),X.isMesh)ee.wireframe===!0?(be.setLineWidth(ee.wireframeLinewidth*sn()),Ke.setMode(q.LINES)):Ke.setMode(q.TRIANGLES);else if(X.isLine){let an=ee.linewidth;an===void 0&&(an=1),be.setLineWidth(an*sn()),X.isLineSegments?Ke.setMode(q.LINES):X.isLineLoop?Ke.setMode(q.LINE_LOOP):Ke.setMode(q.LINE_STRIP)}else X.isPoints?Ke.setMode(q.POINTS):X.isSprite&&Ke.setMode(q.TRIANGLES);if(X.isBatchedMesh)if(Dt.get("WEBGL_multi_draw"))Ke.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let an=X._multiDrawStarts,ze=X._multiDrawCounts,Xt=X._multiDrawCount,St=Fe?C.get(Fe).bytesPerElement:1,Ei=Ye.get(ee).currentProgram.getUniforms();for(let on=0;on<Xt;on++)Ei.setValue(q,"_gl_DrawID",on),Ke.render(an[on]/St,ze[on])}else if(X.isInstancedMesh)Ke.renderInstances(We,Vt,X.count);else if(ne.isInstancedBufferGeometry){let an=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,ze=Math.min(ne.instanceCount,an);Ke.renderInstances(We,Vt,ze)}else Ke.render(We,Vt)};function Nn(R,G,ne,ee){N!==null&&R.isNodeMaterial&&N.setObject(ee,R),zt===!0&&le.setState(R,ne,!1),R.transparent===!0&&R.side===_i&&R.forceSinglePass===!1?(R.side=en,R.needsUpdate=!0,cr(R,G,ee),R.side=Qi,R.needsUpdate=!0,cr(R,G,ee),R.side=_i):cr(R,G,ee)}this.compile=function(R,G,ne=null){ne===null&&(ne=R),N!==null&&N.renderStart(R,G,ne),L=oe.get(ne),L.init(G),w.push(L),ne.traverseVisible(function(X){X.isLight&&X.layers.test(G.layers)&&(L.pushLight(X),X.castShadow&&L.pushShadow(X))}),R!==ne&&R.traverseVisible(function(X){X.isLight&&X.layers.test(G.layers)&&(L.pushLight(X),X.castShadow&&L.pushShadow(X))}),L.setupLights(),N!==null&&N.updateLights(L.state.lightsArray),rn=this.localClippingEnabled,zt=le.init(this.clippingPlanes,rn),zt===!0&&le.setGlobalState(this.clippingPlanes,G),N!==null&&Ce.render(L.state.shadowsArray,ne,G);let ee=new Set;return R.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let Ie=X.material;if(Ie)if(Array.isArray(Ie))for(let He=0;He<Ie.length;He++){let Le=Ie[He];Nn(Le,ne,G,X),ee.add(Le)}else Nn(Ie,ne,G,X),ee.add(Ie)}),L=w.pop(),N!==null&&N.renderEnd(),ee},this.compileAsync=function(R,G,ne=null){let ee=this.compile(R,G,ne);return new Promise(X=>{function Ie(){if(ee.forEach(function(He){let Fe=Ye.get(He).currentProgram;(Fe===void 0||Fe.isReady())&&ee.delete(He)}),ee.size===0){X(R);return}setTimeout(Ie,10)}Dt.get("KHR_parallel_shader_compile")!==null?Ie():setTimeout(Ie,10)})};let Rs=null;function Br(R){Rs&&Rs(R)}function lr(){wi.stop()}function kr(){wi.start()}let wi=new Jf;wi.setAnimationLoop(Br),typeof self<"u"&&wi.setContext(self),this.setAnimationLoop=function(R){Rs=R,ve.setAnimationLoop(R),R===null?wi.stop():wi.start()},ve.addEventListener("sessionstart",lr),ve.addEventListener("sessionend",kr),this.render=function(R,G){if(G!==void 0&&G.isCamera!==!0){nt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(H===!0)return;N!==null&&N.renderStart(R,G);let ne=ve.enabled===!0&&ve.isPresenting===!0,ee=z!==null&&(pe===null||ne)&&z.begin(k,pe);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),ve.enabled===!0&&ve.isPresenting===!0&&(z===null||z.isCompositing()===!1)&&(ve.cameraAutoUpdate===!0&&ve.updateCamera(G),G=ve.getCamera()),R.isScene===!0&&R.onBeforeRender(k,R,G,pe),L=oe.get(R,w.length),L.init(G),L.state.textureUnits=rt.getTextureUnits(),w.push(L),Ot.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?Lt.setFromArrayCamera(G):dt.setFromProjectionMatrix(Ot,Bn,G.reversedDepth),rn=this.localClippingEnabled,zt=le.init(this.clippingPlanes,rn),B=Pe.get(R,v.length),B.init(),v.push(B),this.info.render.frame++,ve.enabled===!0&&ve.isPresenting===!0){let He=k.xr.getDepthSensingMesh();He!==null&&Ps(He,G,-1/0,k.sortObjects)}Ps(R,G,0,k.sortObjects),B.finish(),N!==null&&N.updateLights(L.state.lightsArray),k.sortObjects===!0&&B.sort(Je,It),Yt=ve.enabled===!1||ve.isPresenting===!1||ve.hasDepthSensing()===!1,Yt&&Ve.addToRenderList(B,R),this.info.autoReset===!0&&this.info.reset(),zt===!0&&le.beginShadows();let X=L.state.shadowsArray;if(Ce.render(X,R,G),zt===!0&&le.endShadows(),(ee&&z.hasRenderPass())===!1){let He=B.opaque,Le=B.transmissive;if(L.setupLights(),G.isArrayCamera){let Fe=G.cameras;if(Le.length>0)for(let qe=0,tt=Fe.length;qe<tt;qe++){let mt=Fe[qe];Is(He,Le,R,mt)}Yt&&Ve.render(R);for(let qe=0,tt=Fe.length;qe<tt;qe++){let mt=Fe[qe];ka(B,R,mt,mt.viewport)}}else Le.length>0&&Is(He,Le,R,G),Yt&&Ve.render(R),ka(B,R,G)}pe!==null&&j===0&&(rt.updateMultisampleRenderTarget(pe),rt.updateRenderTargetMipmap(pe)),ee&&z.end(k),R.isScene===!0&&R.onAfterRender(k,R,G),J.resetDefaultState(),se=-1,me=null,w.pop(),w.length>0?(L=w[w.length-1],rt.setTextureUnits(L.state.textureUnits),zt===!0&&le.setGlobalState(k.clippingPlanes,L.state.camera)):L=null,v.pop(),v.length>0?B=v[v.length-1]:B=null,N!==null&&N.renderEnd()};function Ps(R,G,ne,ee){if(R.visible===!1)return;if(R.layers.test(G.layers)){if(R.isGroup)ne=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(G);else if(R.isLight)L.pushLight(R),R.castShadow&&L.pushShadow(R);else if(R.isSprite){let He=G.isArrayCamera?Lt:dt;if(!R.frustumCulled||R.intersectsFrustum(He)){ee&&Qt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Ot);let Le=xe.update(R),Fe=R.material;Fe.visible&&B.push(R,Le,Fe,ne,Qt.z,null,G)}}else if(R.isMesh||R.isLine||R.isPoints){let He=G.isArrayCamera?Lt:dt;if(!R.frustumCulled||R.intersectsFrustum(He)){let Le=xe.update(R),Fe=R.material;if(ee&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Qt.copy(R.boundingSphere.center)):(Le.boundingSphere===null&&Le.computeBoundingSphere(),Qt.copy(Le.boundingSphere.center)),Qt.applyMatrix4(R.matrixWorld).applyMatrix4(Ot)),Array.isArray(Fe)){let qe=Le.groups;for(let tt=0,mt=qe.length;tt<mt;tt++){let We=qe[tt],ft=Fe[We.materialIndex];ft&&ft.visible&&B.push(R,Le,ft,ne,Qt.z,We,G)}}else Fe.visible&&B.push(R,Le,Fe,ne,Qt.z,null,G)}}}let Ie=R.children;for(let He=0,Le=Ie.length;He<Le;He++)Ps(Ie[He],G,ne,ee)}function ka(R,G,ne,ee){let{opaque:X,transmissive:Ie,transparent:He}=R;L.setupLightsView(ne),zt===!0&&le.setGlobalState(k.clippingPlanes,ne),ee&&be.viewport(Ne.copy(ee)),X.length>0&&zr(X,G,ne),Ie.length>0&&zr(Ie,G,ne),He.length>0&&zr(He,G,ne),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function Is(R,G,ne,ee){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;if(L.state.transmissionRenderTarget[ee.id]===void 0){let We=Dt.has("EXT_color_buffer_half_float")||Dt.has("EXT_color_buffer_float");L.state.transmissionRenderTarget[ee.id]=new In(1,1,{generateMipmaps:!0,type:We?Qn:En,minFilter:Er,samples:Math.max(4,Rt.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:_t.workingColorSpace})}let Ie=L.state.transmissionRenderTarget[ee.id],He=ee.viewport||Ne;Ie.setSize(He.z*k.transmissionResolutionScale,He.w*k.transmissionResolutionScale);let Le=k.getRenderTarget(),Fe=k.getActiveCubeFace(),qe=k.getActiveMipmapLevel();k.setRenderTarget(Ie),k.getClearColor(de),De=k.getClearAlpha(),De<1&&k.setClearColor(16777215,.5),k.clear(),Yt&&Ve.render(ne);let tt=k.toneMapping;k.toneMapping=vi;let mt=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),L.setupLightsView(ee),zt===!0&&le.setGlobalState(k.clippingPlanes,ee),zr(R,ne,ee),rt.updateMultisampleRenderTarget(Ie),rt.updateRenderTargetMipmap(Ie),Dt.has("WEBGL_multisampled_render_to_texture")===!1){let We=!1;for(let ft=0,Vt=G.length;ft<Vt;ft++){let E=G[ft],{object:Ke,geometry:an,material:ze,group:Xt}=E;if(ze.side===_i&&Ke.layers.test(ee.layers)){let St=ze.side;ze.side=en,ze.needsUpdate=!0,za(Ke,ne,ee,an,ze,Xt),ze.side=St,ze.needsUpdate=!0,We=!0}}We===!0&&(rt.updateMultisampleRenderTarget(Ie),rt.updateRenderTargetMipmap(Ie))}k.setRenderTarget(Le,Fe,qe),k.setClearColor(de,De),mt!==void 0&&(ee.viewport=mt),k.toneMapping=tt}function zr(R,G,ne){let ee=G.isScene===!0?G.overrideMaterial:null;for(let X=0,Ie=R.length;X<Ie;X++){let He=R[X],{object:Le,geometry:Fe,group:qe}=He,tt=He.material;tt.allowOverride===!0&&ee!==null&&(tt=ee),Le.layers.test(ne.layers)&&za(Le,G,ne,Fe,tt,qe)}}function za(R,G,ne,ee,X,Ie){N!==null&&X.isNodeMaterial&&N.setObject(R,X),R.onBeforeRender(k,G,ne,ee,X,Ie),R.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),X.onBeforeRender(k,G,ne,ee,R,Ie),X.transparent===!0&&X.side===_i&&X.forceSinglePass===!1?(X.side=en,X.needsUpdate=!0,k.renderBufferDirect(ne,G,ee,X,R,Ie),X.side=Qi,X.needsUpdate=!0,k.renderBufferDirect(ne,G,ee,X,R,Ie),X.side=_i):k.renderBufferDirect(ne,G,ee,X,R,Ie),R.onAfterRender(k,G,ne,ee,X,Ie)}function Va(R){let G=0;for(let ne of R)ne.texture!==null&&G++;return G}function cr(R,G,ne){G.isScene!==!0&&(G=_n);let ee=Ye.get(R),X=L.state.lights,Ie=L.state.shadowsArray,He=X.state.version,Le=fe.getParameters(R,X.state,Ie,G,ne,L.state.lightProbeGridArray),Fe=fe.getProgramCacheKey(Le),qe=ee.programs;ee.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?G.environment:null,ee.fog=G.fog;let tt=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;ee.envMap=U.get(R.envMap||ee.environment,tt),ee.envMapRotation=ee.environment!==null&&R.envMap===null?G.environmentRotation:R.envMapRotation,qe===void 0&&(R.addEventListener("dispose",ot),qe=new Map,ee.programs=qe,ee.programVariants=new Map);let mt=qe.get(Fe);if(mt!==void 0){if(ee.currentProgram===mt&&ee.lightsStateVersion===He)return Ls(R,Le),mt}else Le.uniforms=fe.getUniforms(R),N!==null&&R.isNodeMaterial&&N.build(R,ne,Le),R.onBeforeCompile(Le,k),mt=fe.acquireProgram(Le,Fe),qe.set(Fe,mt),ee.uniforms=Le.uniforms;let We=ee.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(We.clippingPlanes=le.uniform),Ls(R,Le),ee.needsLights=Vi(R),ee.lightsStateVersion=He,ee.needsLights&&(We.ambientLightColor.value=X.state.ambient,We.sunLights.value=X.state.sun,We.sunLightShadows.value=X.state.sunShadow,We.directionalLights.value=X.state.directional,We.directionalLightShadows.value=X.state.directionalShadow,We.spotLights.value=X.state.spot,We.spotLightShadows.value=X.state.spotShadow,We.rectAreaLights.value=X.state.rectArea,We.ltc_1.value=X.state.rectAreaLTC1,We.ltc_2.value=X.state.rectAreaLTC2,We.pointLights.value=X.state.point,We.pointLightShadows.value=X.state.pointShadow,We.hemisphereLights.value=X.state.hemi,We.sunShadowMatrix.value=X.state.sunShadowMatrix,We.sunShadowCascade.value=X.state.sunShadowCascade,We.directionalShadowMatrix.value=X.state.directionalShadowMatrix,We.spotLightMatrix.value=X.state.spotLightMatrix,We.spotLightMap.value=X.state.spotLightMap,We.pointShadowMatrix.value=X.state.pointShadowMatrix),ee.numLightProbeGrids=Va(L.state.lightProbeGridArray),ee.currentProgram=mt,ee.uniformsList=null,mt}function Et(R,G,ne,ee,X){let Ie=Ye.get(R),He=Ie.currentProgram.id+","+ee+","+X,Le=Ie.programVariants.get(He);return Le===void 0?(Le=cr(R,G,ne),Ie.programVariants.set(He,Le)):(Ie.currentProgram=Le,Ie.uniformsList=null,Ie.outputColorSpace=ee,Ie.toneMapping=X),Le}function Ga(R){if(R.uniformsList===null){let G=R.currentProgram.getUniforms();R.uniformsList=Ss.seqWithValue(G.seq,R.uniforms)}return R.uniformsList}function Ls(R,G){let ne=Ye.get(R);ne.outputColorSpace=G.outputColorSpace,ne.batching=G.batching,ne.batchingColor=G.batchingColor,ne.instancing=G.instancing,ne.instancingColor=G.instancingColor,ne.instancingMorph=G.instancingMorph,ne.skinning=G.skinning,ne.morphTargets=G.morphTargets,ne.morphNormals=G.morphNormals,ne.morphColors=G.morphColors,ne.morphTargetsCount=G.morphTargetsCount,ne.numClippingPlanes=G.numClippingPlanes,ne.numIntersection=G.numClipIntersection,ne.vertexAlphas=G.vertexAlphas,ne.vertexTangents=G.vertexTangents,ne.toneMapping=G.toneMapping}function zi(R,G,ne,ee,X){G.isScene!==!0&&(G=_n),rt.resetTextureUnits();let Ie=G.fog,He=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial?G.environment:null,Le=pe===null?k.outputColorSpace:pe.isXRRenderTarget===!0?pe.texture.colorSpace:_t.workingColorSpace,Fe=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial&&!ee.envMap||ee.isMeshPhongMaterial&&!ee.envMap,qe=U.get(ee.envMap||He,Fe),tt=ee.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,mt=!!ne.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),We=!!ne.morphAttributes.position,ft=!!ne.morphAttributes.normal,Vt=!!ne.morphAttributes.color,E=vi;ee.toneMapped&&(pe===null||pe.isXRRenderTarget===!0)&&(E=k.toneMapping);let Ke=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,an=Ke!==void 0?Ke.length:0,ze=Ye.get(ee),Xt=L.state.lights;if(zt===!0&&(rn===!0||R!==me)){let Mt=R===me&&ee.id===se;le.setState(ee,R,Mt)}let St=!1,Ei=!1;ee.version===ze.__version?ze.needsLights&&ze.lightsStateVersion!==Xt.state.version||X.isBatchedMesh&&ze.batching===!1||!X.isBatchedMesh&&ze.batching===!0||X.isBatchedMesh&&ze.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&ze.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&ze.instancing===!1||!X.isInstancedMesh&&ze.instancing===!0||X.isSkinnedMesh&&ze.skinning===!1||!X.isSkinnedMesh&&ze.skinning===!0||X.isInstancedMesh&&ze.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&ze.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&ze.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&ze.instancingMorph===!1&&X.morphTexture!==null||ze.envMap!==qe||ee.fog===!0&&ze.fog!==Ie||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==le.numPlanes||ze.numIntersection!==le.numIntersection)||ze.vertexAlphas!==tt||ze.vertexTangents!==mt||ze.morphTargets!==We||ze.morphNormals!==ft||ze.morphColors!==Vt||ze.morphTargetsCount!==an||ze.numLightProbeGrids!==Va(L.state.lightProbeGridArray)?St=!0:(ze.outputColorSpace!==Le||ze.toneMapping!==E)&&(Ei=!0):(St=!0,ze.__version=ee.version);let on=ze.currentProgram;(St===!0||Ei===!0)&&(on=Ei===!0?Et(ee,G,X,Le,E):cr(ee,G,X),N&&ee.isNodeMaterial&&N.onUpdateProgram(ee,on,ze));let Vr=!1,si=!1,Ti=!1,vt=on.getUniforms(),Jt=ze.uniforms;if(be.useProgram(on.program)&&(Vr=!0,si=!0,Ti=!0),ee.id!==se&&(se=ee.id,si=!0),Vr||me!==R){be.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),vt.setValue(q,"projectionMatrix",R.projectionMatrix),vt.setValue(q,"viewMatrix",R.matrixWorldInverse);let Bt=vt.map.cameraPosition;Bt!==void 0&&Bt.setValue(q,Tn.setFromMatrixPosition(R.matrixWorld)),Rt.logarithmicDepthBuffer&&vt.setValue(q,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&vt.setValue(q,"isOrthographic",R.isOrthographicCamera===!0),me!==R&&(me=R,si=!0,Ti=!0)}if(ze.needsLights&&(Xt.state.sunShadowMap.length>0&&vt.setValue(q,"sunShadowMap",Xt.state.sunShadowMap,rt),Xt.state.directionalShadowMap.length>0&&vt.setValue(q,"directionalShadowMap",Xt.state.directionalShadowMap,rt),Xt.state.spotShadowMap.length>0&&vt.setValue(q,"spotShadowMap",Xt.state.spotShadowMap,rt),Xt.state.pointShadowMap.length>0&&vt.setValue(q,"pointShadowMap",Xt.state.pointShadowMap,rt)),X.isSkinnedMesh){vt.setOptional(q,X,"bindMatrix"),vt.setOptional(q,X,"bindMatrixInverse");let Mt=X.skeleton;Mt&&(Mt.boneTexture===null&&Mt.computeBoneTexture(),vt.setValue(q,"boneTexture",Mt.boneTexture,rt))}X.isBatchedMesh&&(vt.setOptional(q,X,"batchingTexture"),vt.setValue(q,"batchingTexture",X._matricesTexture,rt),vt.setOptional(q,X,"batchingIdTexture"),vt.setValue(q,"batchingIdTexture",X._indirectTexture,rt),vt.setOptional(q,X,"batchingColorTexture"),X._colorsTexture!==null&&vt.setValue(q,"batchingColorTexture",X._colorsTexture,rt));let bt=ne.morphAttributes;if((bt.position!==void 0||bt.normal!==void 0||bt.color!==void 0)&&V.update(X,ne,on),(si||ze.receiveShadow!==X.receiveShadow)&&(ze.receiveShadow=X.receiveShadow,vt.setValue(q,"receiveShadow",X.receiveShadow)),(ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial)&&ee.envMap===null&&G.environment!==null&&(Jt.envMapIntensity.value=G.environmentIntensity),Jt.dfgLUT!==void 0&&(Jt.dfgLUT.value=Sb()),si){if(vt.setValue(q,"toneMappingExposure",k.toneMappingExposure),ze.needsLights&&Ds(Jt,Ti),Ie&&ee.fog===!0&&Te.refreshFogUniforms(Jt,Ie),Te.refreshMaterialUniforms(Jt,ee,Ee,ke,L.state.transmissionRenderTarget[R.id]),ze.needsLights&&ze.numLightProbeGrids>0){let Mt=D,Bt=0;for(let vn of L.state.lightProbeGridArray)vn.texture!==null&&(Mt.textures[Bt]=vn.texture,Mt.min[Bt]=vn.boundingBox.min,Mt.max[Bt]=vn.boundingBox.max,Mt.resolution[Bt]=vn.resolution,Mt.intensity[Bt]=vn.intensity,Bt++);for(let vn in Mt)Mt[vn].length=Bt;Jt.probesSH.value=Mt.textures,Jt.probesMin.value=Mt.min,Jt.probesMax.value=Mt.max,Jt.probesResolution.value=Mt.resolution,Jt.probesIntensity.value=Mt.intensity}Ss.upload(q,Ga(ze),Jt,rt)}if(ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(Ss.upload(q,Ga(ze),Jt,rt),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&vt.setValue(q,"center",X.center),vt.setValue(q,"modelViewMatrix",X.modelViewMatrix),vt.setValue(q,"normalMatrix",X.normalMatrix),vt.setValue(q,"modelMatrix",X.matrixWorld),ee.uniformsGroups!==void 0){let Mt=ee.uniformsGroups;for(let Bt=0,vn=Mt.length;Bt<vn;Bt++){let Gi=Mt[Bt];Re.update(Gi,on),Re.bind(Gi,on)}}return on}function Ds(R,G){R.ambientLightColor.needsUpdate=G,R.sunLights.needsUpdate=G,R.sunLightShadows.needsUpdate=G,R.directionalLights.needsUpdate=G,R.directionalLightShadows.needsUpdate=G,R.pointLights.needsUpdate=G,R.pointLightShadows.needsUpdate=G,R.spotLights.needsUpdate=G,R.spotLightShadows.needsUpdate=G,R.rectAreaLights.needsUpdate=G,R.hemisphereLights.needsUpdate=G}function Vi(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return ue},this.getActiveMipmapLevel=function(){return j},this.getRenderTarget=function(){return pe},this.setRenderTargetTextures=function(R,G,ne){let ee=Ye.get(R);ee.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),Ye.get(R.texture).__webglTexture=G,Ye.get(R.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:ne,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,G){let ne=Ye.get(R);ne.__webglFramebuffer=G,ne.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(R,G=0,ne=0){pe=R,ue=G,j=ne;let ee=null,X=!1,Ie=!1;if(R){let Le=Ye.get(R);if(Le.__useDefaultFramebuffer!==void 0){be.bindFramebuffer(q.FRAMEBUFFER,Le.__webglFramebuffer),Ne.copy(R.viewport),Ge.copy(R.scissor),ut=R.scissorTest,be.viewport(Ne),be.scissor(Ge),be.setScissorTest(ut),se=-1;return}else if(Le.__webglFramebuffer===void 0)rt.setupRenderTarget(R);else if(Le.__hasExternalTextures)rt.rebindTextures(R,Ye.get(R.texture).__webglTexture,Ye.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let tt=R.depthTexture;if(Le.__boundDepthTexture!==tt){if(tt!==null&&Ye.has(tt)&&(R.width!==tt.image.width||R.height!==tt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");rt.setupDepthRenderbuffer(R)}}let Fe=R.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(Ie=!0);let qe=Ye.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(qe[G])?ee=qe[G][ne]:ee=qe[G],X=!0):R.samples>0&&rt.useMultisampledRTT(R)===!1?ee=Ye.get(R).__webglMultisampledFramebuffer:Array.isArray(qe)?ee=qe[ne]:ee=qe,Ne.copy(R.viewport),Ge.copy(R.scissor),ut=R.scissorTest}else Ne.copy(ge).multiplyScalar(Ee).round(),Ge.copy(Oe).multiplyScalar(Ee).round(),ut=Ut;if(ne!==0&&(ee=W),be.bindFramebuffer(q.FRAMEBUFFER,ee)&&be.drawBuffers(R,ee),be.viewport(Ne),be.scissor(Ge),be.setScissorTest(ut),X){let Le=Ye.get(R.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+G,Le.__webglTexture,ne)}else if(Ie){let Le=G;for(let Fe=0;Fe<R.textures.length;Fe++){let qe=Ye.get(R.textures[Fe]);q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0+Fe,qe.__webglTexture,ne,Le)}}else if(R!==null&&ne!==0){let Le=Ye.get(R.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Le.__webglTexture,ne)}se=-1};function Fs(R){let G=Ye.get(R);return(G.__readFormat!==R.format||G.__readType!==R.type)&&(G.__readFormat=R.format,G.__readType=R.type,G.__formatReadable=Rt.textureFormatReadable(R.format),G.__typeReadable=Rt.textureTypeReadable(R.type)),G}this.readRenderTargetPixels=function(R,G,ne,ee,X,Ie,He,Le=0){if(!(R&&R.isWebGLRenderTarget)){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=Ye.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&He!==void 0&&(Fe=Fe[He]),Array.isArray(Fe)&&(Fe=Fe[0]),Fe){let qe=be.getBoundFramebuffer(q.READ_FRAMEBUFFER);be.bindFramebuffer(q.READ_FRAMEBUFFER,Fe);try{let tt=R.textures[Le],mt=tt.format,We=tt.type;R.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Le);let ft=Fs(tt);if(ft.__formatReadable===!1){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ft.__typeReadable===!1){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=R.width-ee&&ne>=0&&ne<=R.height-X&&q.readPixels(G,ne,ee,X,Y.convert(mt),Y.convert(We),Ie)}finally{be.bindFramebuffer(q.READ_FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(R,G,ne,ee,X,Ie,He,Le=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=Ye.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&He!==void 0&&(Fe=Fe[He]),Array.isArray(Fe)&&(Fe=Fe[0]),Fe)if(G>=0&&G<=R.width-ee&&ne>=0&&ne<=R.height-X){let qe=be.getBoundFramebuffer(q.READ_FRAMEBUFFER);be.bindFramebuffer(q.READ_FRAMEBUFFER,Fe);let tt=R.textures[Le],mt=tt.format,We=tt.type;R.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Le);let ft=Fs(tt);if(ft.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ft.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Vt=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,Vt),q.bufferData(q.PIXEL_PACK_BUFFER,Ie.byteLength,q.STREAM_READ),q.readPixels(G,ne,ee,X,Y.convert(mt),Y.convert(We),0),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),be.bindFramebuffer(q.READ_FRAMEBUFFER,qe);let E=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await bf(q,E,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,Vt),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,Ie),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),q.deleteBuffer(Vt),q.deleteSync(E),Ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,G=null,ne=0){let ee=Math.pow(2,-ne),X=Math.floor(R.image.width*ee),Ie=Math.floor(R.image.height*ee),He=G!==null?G.x:0,Le=G!==null?G.y:0;rt.setTexture2D(R,0),be.activeTexture(q.TEXTURE0),q.copyTexSubImage2D(q.TEXTURE_2D,ne,0,0,He,Le,X,Ie),be.unbindTexture()},this.copyTextureToTexture=function(R,G,ne=null,ee=null,X=0,Ie=0){let He,Le,Fe,qe,tt,mt,We,ft,Vt,E=R.isCompressedTexture?R.mipmaps[Ie]:R.image;if(ne!==null)He=ne.max.x-ne.min.x,Le=ne.max.y-ne.min.y,Fe=ne.isBox3?ne.max.z-ne.min.z:1,qe=ne.min.x,tt=ne.min.y,mt=ne.isBox3?ne.min.z:0;else{let vt=Math.pow(2,-X);He=Math.floor(R.width*vt),Le=Math.floor(R.height*vt),R.isDataArrayTexture?Fe=E.depth:R.isData3DTexture?Fe=Math.floor(E.depth*vt):Fe=1,qe=0,tt=0,mt=0}ee!==null?(We=ee.x,ft=ee.y,Vt=ee.z):(We=0,ft=0,Vt=0);let Ke=Y.convert(G.format),an=Y.convert(G.type),ze;G.isData3DTexture?(rt.setTexture3D(G,0),ze=q.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(rt.setTexture2DArray(G,0),ze=q.TEXTURE_2D_ARRAY):(rt.setTexture2D(G,0),ze=q.TEXTURE_2D),be.activeTexture(q.TEXTURE0),be.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,G.flipY),be.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),be.pixelStorei(q.UNPACK_ALIGNMENT,G.unpackAlignment);let Xt=be.getParameter(q.UNPACK_ROW_LENGTH),St=be.getParameter(q.UNPACK_IMAGE_HEIGHT),Ei=be.getParameter(q.UNPACK_SKIP_PIXELS),on=be.getParameter(q.UNPACK_SKIP_ROWS),Vr=be.getParameter(q.UNPACK_SKIP_IMAGES);be.pixelStorei(q.UNPACK_ROW_LENGTH,E.width),be.pixelStorei(q.UNPACK_IMAGE_HEIGHT,E.height),be.pixelStorei(q.UNPACK_SKIP_PIXELS,qe),be.pixelStorei(q.UNPACK_SKIP_ROWS,tt),be.pixelStorei(q.UNPACK_SKIP_IMAGES,mt);let si=R.isDataArrayTexture||R.isData3DTexture,Ti=G.isDataArrayTexture||G.isData3DTexture;if(R.isDepthTexture){let vt=Ye.get(R),Jt=Ye.get(G),bt=Ye.get(vt.__renderTarget),Mt=Ye.get(Jt.__renderTarget);be.bindFramebuffer(q.READ_FRAMEBUFFER,bt.__webglFramebuffer),be.bindFramebuffer(q.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let Bt=0;Bt<Fe;Bt++)si&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Ye.get(R).__webglTexture,X,mt+Bt),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Ye.get(G).__webglTexture,Ie,Vt+Bt)),q.blitFramebuffer(qe,tt,qe+He,tt+Le,We,ft,We+He,ft+Le,q.DEPTH_BUFFER_BIT,q.NEAREST);be.bindFramebuffer(q.READ_FRAMEBUFFER,null),be.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(X!==0||R.isRenderTargetTexture||Ye.has(R)){let vt=Ye.get(R),Jt=Ye.get(G);be.bindFramebuffer(q.READ_FRAMEBUFFER,K),be.bindFramebuffer(q.DRAW_FRAMEBUFFER,ie);for(let bt=0;bt<Fe;bt++)si?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,vt.__webglTexture,X,mt+bt):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,vt.__webglTexture,X),Ti?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Jt.__webglTexture,Ie,Vt+bt):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Jt.__webglTexture,Ie),X!==0?q.blitFramebuffer(qe,tt,qe+He,tt+Le,We,ft,We+He,ft+Le,q.COLOR_BUFFER_BIT,q.NEAREST):Ti?q.copyTexSubImage3D(ze,Ie,We,ft,Vt+bt,qe,tt,He,Le):q.copyTexSubImage2D(ze,Ie,We,ft,qe,tt,He,Le);be.bindFramebuffer(q.READ_FRAMEBUFFER,null),be.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else Ti?R.isDataTexture||R.isData3DTexture?q.texSubImage3D(ze,Ie,We,ft,Vt,He,Le,Fe,Ke,an,E.data):G.isCompressedArrayTexture?q.compressedTexSubImage3D(ze,Ie,We,ft,Vt,E.width,E.height,Fe,Ke,E.data):q.texSubImage3D(ze,Ie,We,ft,Vt,He,Le,Fe,Ke,an,E):R.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,Ie,We,ft,He,Le,Ke,an,E.data):R.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,Ie,We,ft,E.width,E.height,Ke,E.data):q.texSubImage2D(q.TEXTURE_2D,Ie,We,ft,He,Le,Ke,an,E);be.pixelStorei(q.UNPACK_ROW_LENGTH,Xt),be.pixelStorei(q.UNPACK_IMAGE_HEIGHT,St),be.pixelStorei(q.UNPACK_SKIP_PIXELS,Ei),be.pixelStorei(q.UNPACK_SKIP_ROWS,on),be.pixelStorei(q.UNPACK_SKIP_IMAGES,Vr),Ie===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&q.generateMipmap(ze),be.unbindTexture()},this.initRenderTarget=function(R){Ye.get(R).__webglFramebuffer===void 0&&rt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?rt.setTextureCube(R,0):R.isData3DTexture?rt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?rt.setTexture2DArray(R,0):rt.setTexture2D(R,0),be.unbindTexture()},this.resetState=function(){ue=0,j=0,pe=null,be.reset(),J.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=_t._getDrawingBufferColorSpace(e),t.unpackColorSpace=_t._getUnpackColorSpace()}};var ic=class extends yr{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new gi;e.deleteAttribute("uv");let t=new wn({side:en}),n=new wn,r=new ua(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let a=new wt(e,t);a.position.set(-.757,13.219,.717),a.scale.set(31.713,28.305,28.591),this.add(a);let l=new Sr(e,n,6),h=new mn;h.position.set(-10.906,2.009,1.846),h.rotation.set(0,-.195,0),h.scale.set(2.328,7.905,4.651),h.updateMatrix(),l.setMatrixAt(0,h.matrix),h.position.set(-5.607,-.754,-.758),h.rotation.set(0,.994,0),h.scale.set(1.97,1.534,3.955),h.updateMatrix(),l.setMatrixAt(1,h.matrix),h.position.set(6.167,.857,7.803),h.rotation.set(0,.561,0),h.scale.set(3.927,6.285,3.687),h.updateMatrix(),l.setMatrixAt(2,h.matrix),h.position.set(-2.017,.018,6.124),h.rotation.set(0,.333,0),h.scale.set(2.002,4.566,2.064),h.updateMatrix(),l.setMatrixAt(3,h.matrix),h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),h.updateMatrix(),l.setMatrixAt(4,h.matrix),h.position.set(-2.193,-.369,-5.547),h.rotation.set(0,.516,0),h.scale.set(3.875,3.487,2.986),h.updateMatrix(),l.setMatrixAt(5,h.matrix),this.add(l);let u=new wt(e,Es(50));u.position.set(-16.116,14.37,8.208),u.scale.set(.1,2.428,2.739),this.add(u);let f=new wt(e,Es(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);let m=new wt(e,Es(17));m.position.set(14.904,12.198,-1.832),m.scale.set(.15,4.265,6.331),this.add(m);let _=new wt(e,Es(43));_.position.set(-.462,8.89,14.52),_.scale.set(4.38,5.441,.088),this.add(_);let g=new wt(e,Es(20));g.position.set(3.235,11.486,-12.541),g.scale.set(2.5,2,.1),this.add(g);let x=new wt(e,Es(100));x.position.set(0,20,0),x.scale.set(1,.1,1),this.add(x)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Es(i){return new aa({color:0,emissive:16777215,emissiveIntensity:i})}var Mb=(async function(i={}){var e,t=i,n=typeof window=="object",r=typeof WorkerGlobalScope<"u",a=typeof process=="object"&&process.versions?.node&&process.type!="renderer",l=!n&&!a&&!r;if(a){let{createRequire:s}=await import("module");var h=s(import.meta.url)}var u=[],f="./this.program",m=(s,o)=>{throw o},_=import.meta.url,g="";function x(s){return t.locateFile?t.locateFile(s,g):g+s}var b,I;if(a){if(!(typeof process=="object"&&process.versions?.node&&process.type!="renderer"))throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");var M=process.versions.node,S=M.split(".").slice(0,3);if(S=S[0]*1e4+S[1]*100+S[2].split("-")[0]*1,S<16e4)throw new Error("This emscripten-generated code requires node v16.0.0 (detected v"+M+")");var P=h("fs");_.startsWith("file:")&&(g=h("path").dirname(h("url").fileURLToPath(_))+"/"),I=o=>{o=z(o)?new URL(o):o;var c=P.readFileSync(o);return w(Buffer.isBuffer(c)),c},b=async(o,c=!0)=>{o=z(o)?new URL(o):o;var d=P.readFileSync(o,c?void 0:"utf8");return w(c?Buffer.isBuffer(d):typeof d=="string"),d},process.argv.length>1&&(f=process.argv[1].replace(/\\/g,"/")),u=process.argv.slice(2),m=(o,c)=>{throw process.exitCode=o,c}}else if(l){if(typeof process=="object"&&process.versions?.node&&process.type!="renderer"||typeof window=="object"||typeof WorkerGlobalScope<"u")throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)")}else if(n||r){try{g=new URL(".",_).href}catch{}if(!(typeof window=="object"||typeof WorkerGlobalScope<"u"))throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");r&&(I=s=>{var o=new XMLHttpRequest;return o.open("GET",s,!1),o.responseType="arraybuffer",o.send(null),new Uint8Array(o.response)}),b=async s=>{if(z(s))return new Promise((c,d)=>{var p=new XMLHttpRequest;p.open("GET",s,!0),p.responseType="arraybuffer",p.onload=()=>{if(p.status==200||p.status==0&&p.response){c(p.response);return}d(p.status)},p.onerror=d,p.send(null)});var o=await fetch(s,{credentials:"same-origin"});if(o.ok)return o.arrayBuffer();throw new Error(o.status+" : "+o.url)}}else throw new Error("environment detection error");var F=console.log.bind(console),D=console.error.bind(console);w(!l,"shell environment detected but not enabled at build time.  Add `shell` to `-sENVIRONMENT` to enable.");var B;typeof WebAssembly!="object"&&D("no native wasm support detected");var L=!1,v;function w(s,o){s||be("Assertion failed"+(o?": "+o:""))}var z=s=>s.startsWith("file://");function k(){var s=Oc();w((s&3)==0),s==0&&(s+=4),Oe[s>>2]=34821223,Oe[s+4>>2]=2310721022,Oe[0]=1668509029}function H(){if(!L){var s=Oc();s==0&&(s+=4);var o=Oe[s>>2],c=Oe[s+4>>2];(o!=34821223||c!=2310721022)&&be(`Stack overflow! Stack cookie has been overwritten at ${_e(s)}, expected hex dwords 0x89BACDFE and 0x2135467, but received ${_e(c)} ${_e(o)}`),Oe[0]!=1668509029&&be("Runtime error: The application has corrupted its heap memory area (address zero)!")}}class N extends Error{}class W extends N{}class K extends N{constructor(o){super(o),this.excPtr=o;let c=Zu(o);this.name=c[0],this.message=c[1]}}var ie=!0;(()=>{var s=new Int16Array(1),o=new Int8Array(s.buffer);if(s[0]=25459,o[0]!==115||o[1]!==99)throw"Runtime error: expected the system to be little-endian! (Run with -sSUPPORT_BIG_ENDIAN to bypass)"})();function ue(s){Object.getOwnPropertyDescriptor(t,s)||Object.defineProperty(t,s,{configurable:!0,set(){be(`Attempt to set \`Module.${s}\` after it has already been processed.  This can happen, for example, when code is injected via '--post-js' rather than '--pre-js'`)}})}function j(s){return()=>w(!1,`call to '${s}' via reference taken before Wasm module initialization`)}function pe(s){Object.getOwnPropertyDescriptor(t,s)&&be(`\`Module.${s}\` was supplied but \`${s}\` not included in INCOMING_MODULE_JS_API`)}function se(s){return s==="FS_createPath"||s==="FS_createDataFile"||s==="FS_createPreloadedFile"||s==="FS_unlink"||s==="addRunDependency"||s==="FS_createLazyFile"||s==="FS_createDevice"||s==="removeRunDependency"}function me(s,o){typeof globalThis<"u"&&!Object.getOwnPropertyDescriptor(globalThis,s)&&Object.defineProperty(globalThis,s,{configurable:!0,get(){o()}})}function Ne(s,o){me(s,()=>{Re(`\`${s}\` is not longer defined by emscripten. ${o}`)})}Ne("buffer","Please use HEAP8.buffer or wasmMemory.buffer"),Ne("asm","Please use wasmExports instead");function Ge(s){me(s,()=>{var o=`\`${s}\` is a library symbol and not included by default; add it to your library.js __deps or to DEFAULT_LIBRARY_FUNCS_TO_INCLUDE on the command line`,c=s;c.startsWith("_")||(c="$"+s),o+=` (e.g. -sDEFAULT_LIBRARY_FUNCS_TO_INCLUDE='${c}')`,se(s)&&(o+=". Alternatively, forcing filesystem support (-sFORCE_FILESYSTEM) can export this for you"),Re(o)}),ut(s)}function ut(s){Object.getOwnPropertyDescriptor(t,s)||Object.defineProperty(t,s,{configurable:!0,get(){var o=`'${s}' was not exported. add it to EXPORTED_RUNTIME_METHODS (see the Emscripten FAQ)`;se(s)&&(o+=". Alternatively, forcing filesystem support (-sFORCE_FILESYSTEM) can export this for you"),be(o)}})}var de,De,Be,ke,Ee,Je,It,ge,Oe,Ut,dt,Lt,zt,rn=!1;function Ot(){var s=Be.buffer;ke=new Int8Array(s),Je=new Int16Array(s),Ee=new Uint8Array(s),It=new Uint16Array(s),ge=new Int32Array(s),Oe=new Uint32Array(s),Ut=new Float32Array(s),dt=new Float64Array(s),Lt=new BigInt64Array(s),zt=new BigUint64Array(s)}w(typeof Int32Array<"u"&&typeof Float64Array<"u"&&Int32Array.prototype.subarray!=null&&Int32Array.prototype.set!=null,"JS engine does not provide full typed array support");function Tn(){if(t.preRun)for(typeof t.preRun=="function"&&(t.preRun=[t.preRun]);t.preRun.length;)V(t.preRun.shift());ue("preRun"),oe(Ve)}function Qt(){w(!rn),rn=!0,H(),!t.noFSInit&&!E.initialized&&E.init(),ne.init(),fr.__wasm_call_ctors(),E.ignorePermissions=!1}function _n(){if(H(),t.postRun)for(typeof t.postRun=="function"&&(t.postRun=[t.postRun]);t.postRun.length;)Ce(t.postRun.shift());ue("postRun"),oe(le)}var Yt=0,sn=null,q={},Zt=null;function Dt(s){Yt++,t.monitorRunDependencies?.(Yt),s?(w(!q[s]),q[s]=1,Zt===null&&typeof setInterval<"u"&&(Zt=setInterval(()=>{if(L){clearInterval(Zt),Zt=null;return}var o=!1;for(var c in q)o||(o=!0,D("still waiting on run dependencies:")),D(`dependency: ${c}`);o&&D("(end of list)")},1e4))):D("warning: run dependency added without ID")}function Rt(s){if(Yt--,t.monitorRunDependencies?.(Yt),s?(w(q[s]),delete q[s]):D("warning: run dependency removed without ID"),Yt==0&&(Zt!==null&&(clearInterval(Zt),Zt=null),sn)){var o=sn;sn=null,o()}}function be(s){t.onAbort?.(s),s="Aborted("+s+")",D(s),L=!0;var o=new WebAssembly.RuntimeError(s);throw De?.(o),o}function xt(s,o){return(...c)=>{w(rn,`native function \`${s}\` called before runtime initialization`);var d=fr[s];return w(d,`exported native function \`${s}\` not found`),w(c.length<=o,`native function \`${s}\` called with ${c.length} args but expects ${o}`),d(...c)}}var Ye;function rt(){return t.locateFile?x("mujoco.wasm"):new URL("mujoco.wasm",import.meta.url).href}function U(s){if(s==Ye&&B)return new Uint8Array(B);if(I)return I(s);throw"both async and sync fetching of the wasm failed"}async function C(s){if(!B)try{var o=await b(s);return new Uint8Array(o)}catch{}return U(s)}async function te(s,o){try{var c=await C(s),d=await WebAssembly.instantiate(c,o);return d}catch(p){D(`failed to asynchronously prepare wasm: ${p}`),z(Ye)&&D(`warning: Loading from a file URI (${Ye}) is not supported in most browsers. See https://emscripten.org/docs/getting_started/FAQ.html#how-do-i-run-a-local-webserver-for-testing-why-does-my-program-stall-in-downloading-or-preparing`),be(p)}}async function xe(s,o,c){if(!s&&typeof WebAssembly.instantiateStreaming=="function"&&!z(o)&&!a)try{var d=fetch(o,{credentials:"same-origin"}),p=await WebAssembly.instantiateStreaming(d,c);return p}catch(y){D(`wasm streaming compile failed: ${y}`),D("falling back to ArrayBuffer instantiation")}return te(o,c)}function fe(){return{env:od,wasi_snapshot_preview1:od}}async function Te(){function s(T,A){return fr=T.exports,Be=fr.memory,w(Be,"memory not found in wasm exports"),Ot(),ja=fr.__indirect_function_table,w(ja,"table not found in wasm exports"),Yg(fr),Rt("wasm-instantiate"),fr}Dt("wasm-instantiate");var o=t;function c(T){return w(t===o,"the Module object should not be replaced during async compilation - perhaps the order of HTML elements is wrong?"),o=null,s(T.instance)}var d=fe();if(t.instantiateWasm)return new Promise((T,A)=>{try{t.instantiateWasm(d,(O,$)=>{T(s(O,$))})}catch(O){D(`Module.instantiateWasm callback failed with error: ${O}`),A(O)}});Ye??=rt();var p=await xe(B,Ye,d),y=c(p);return y}class Pe{name="ExitStatus";constructor(o){this.message=`Program terminated with exit(${o})`,this.status=o}}var oe=s=>{for(;s.length>0;)s.shift()(t)},le=[],Ce=s=>le.push(s),Ve=[],V=s=>Ve.push(s),ae=!0,_e=s=>(w(typeof s=="number"),s>>>=0,"0x"+s.toString(16).padStart(8,"0")),Y=s=>td(s),J=()=>id(),Re=s=>{Re.shown||={},Re.shown[s]||(Re.shown[s]=1,a&&(s="warning: "+s),D(s))},je=typeof TextDecoder<"u"?new TextDecoder:void 0,ve=(s,o=0,c=NaN)=>{for(var d=o+c,p=o;s[p]&&!(p>=d);)++p;if(p-o>16&&s.buffer&&je)return je.decode(s.subarray(o,p));for(var y="";o<p;){var T=s[o++];if(!(T&128)){y+=String.fromCharCode(T);continue}var A=s[o++]&63;if((T&224)==192){y+=String.fromCharCode((T&31)<<6|A);continue}var O=s[o++]&63;if((T&240)==224?T=(T&15)<<12|A<<6|O:((T&248)!=240&&Re("Invalid UTF-8 leading byte "+_e(T)+" encountered when deserializing a UTF-8 string in wasm memory to a JS string!"),T=(T&7)<<18|A<<12|O<<6|s[o++]&63),T<65536)y+=String.fromCharCode(T);else{var $=T-65536;y+=String.fromCharCode(55296|$>>10,56320|$&1023)}}return y},et=(s,o)=>(w(typeof s=="number",`UTF8ToString expects a number (got ${typeof s})`),s?ve(Ee,s,o):""),Xe=(s,o,c,d)=>be(`Assertion failed: ${et(s)}, at: `+[o?et(o):"unknown filename",c,d?et(d):"unknown function"]),Ae=[],ot=0,Wt=s=>{var o=new Br(s);return o.get_caught()||(o.set_caught(!0),ot--),o.set_rethrown(!1),Ae.push(o),io(s),ad(s)},An=()=>{if(!Ae.length)return 0;var s=Ae[Ae.length-1];return io(s.excPtr),s.excPtr},Nn=0,Rs=()=>{Se(0,0),w(Ae.length>0);var s=Ae.pop();Bc(s.excPtr),Nn=0};class Br{constructor(o){this.excPtr=o,this.ptr=o-24}set_type(o){Oe[this.ptr+4>>2]=o}get_type(){return Oe[this.ptr+4>>2]}set_destructor(o){Oe[this.ptr+8>>2]=o}get_destructor(){return Oe[this.ptr+8>>2]}set_caught(o){o=o?1:0,ke[this.ptr+12]=o}get_caught(){return ke[this.ptr+12]!=0}set_rethrown(o){o=o?1:0,ke[this.ptr+13]=o}get_rethrown(){return ke[this.ptr+13]!=0}init(o,c){this.set_adjusted_ptr(0),this.set_type(o),this.set_destructor(c)}set_adjusted_ptr(o){Oe[this.ptr+16>>2]=o}get_adjusted_ptr(){return Oe[this.ptr+16>>2]}}var lr=s=>Qu(s),kr=s=>{var o=Nn?.excPtr;if(!o)return lr(0),0;var c=new Br(o);c.set_adjusted_ptr(o);var d=c.get_type();if(!d)return lr(0),o;for(var p of s){if(p===0||p===d)break;var y=c.ptr+16;if(sd(p,d,y))return lr(p),o}return lr(d),o},wi=()=>kr([]),Ps=s=>kr([s]),ka=(s,o)=>kr([s,o]),Is=()=>{var s=Ae.pop();s||be("no exception to throw");var o=s.excPtr;throw s.get_rethrown()||(Ae.push(s),s.set_rethrown(!0),s.set_caught(!1),ot++),Nn=new K(o),Nn},zr=s=>{if(s){var o=new Br(s);Ae.push(o),o.set_rethrown(!0),Is()}},za=(s,o,c)=>{var d=new Br(s);throw d.init(o,c),Nn=new K(s),ot++,Nn},Va=()=>ot,cr=s=>{throw Nn||(Nn=new K(s)),Nn},Et={isAbs:s=>s.charAt(0)==="/",splitPath:s=>{var o=/^(\/?|)([\s\S]*?)((?:\.{1,2}|[^\/]+?|)(\.[^.\/]*|))(?:[\/]*)$/;return o.exec(s).slice(1)},normalizeArray:(s,o)=>{for(var c=0,d=s.length-1;d>=0;d--){var p=s[d];p==="."?s.splice(d,1):p===".."?(s.splice(d,1),c++):c&&(s.splice(d,1),c--)}if(o)for(;c;c--)s.unshift("..");return s},normalize:s=>{var o=Et.isAbs(s),c=s.slice(-1)==="/";return s=Et.normalizeArray(s.split("/").filter(d=>!!d),!o).join("/"),!s&&!o&&(s="."),s&&c&&(s+="/"),(o?"/":"")+s},dirname:s=>{var o=Et.splitPath(s),c=o[0],d=o[1];return!c&&!d?".":(d&&(d=d.slice(0,-1)),c+d)},basename:s=>s&&s.match(/([^\/]+|\/)\/*$/)[1],join:(...s)=>Et.normalize(s.join("/")),join2:(s,o)=>Et.normalize(s+"/"+o)},Ga=()=>{if(a){var s=h("crypto");return o=>s.randomFillSync(o)}return o=>crypto.getRandomValues(o)},Ls=s=>{(Ls=Ga())(s)},zi={resolve:(...s)=>{for(var o="",c=!1,d=s.length-1;d>=-1&&!c;d--){var p=d>=0?s[d]:E.cwd();if(typeof p!="string")throw new TypeError("Arguments to path.resolve must be strings");if(!p)return"";o=p+"/"+o,c=Et.isAbs(p)}return o=Et.normalizeArray(o.split("/").filter(y=>!!y),!c).join("/"),(c?"/":"")+o||"."},relative:(s,o)=>{s=zi.resolve(s).slice(1),o=zi.resolve(o).slice(1);function c($){for(var Q=0;Q<$.length&&$[Q]==="";Q++);for(var re=$.length-1;re>=0&&$[re]==="";re--);return Q>re?[]:$.slice(Q,re-Q+1)}for(var d=c(s.split("/")),p=c(o.split("/")),y=Math.min(d.length,p.length),T=y,A=0;A<y;A++)if(d[A]!==p[A]){T=A;break}for(var O=[],A=T;A<d.length;A++)O.push("..");return O=O.concat(p.slice(T)),O.join("/")}},Ds=[],Vi=s=>{for(var o=0,c=0;c<s.length;++c){var d=s.charCodeAt(c);d<=127?o++:d<=2047?o+=2:d>=55296&&d<=57343?(o+=4,++c):o+=3}return o},Fs=(s,o,c,d)=>{if(w(typeof s=="string",`stringToUTF8Array expects a string (got ${typeof s})`),!(d>0))return 0;for(var p=c,y=c+d-1,T=0;T<s.length;++T){var A=s.codePointAt(T);if(A<=127){if(c>=y)break;o[c++]=A}else if(A<=2047){if(c+1>=y)break;o[c++]=192|A>>6,o[c++]=128|A&63}else if(A<=65535){if(c+2>=y)break;o[c++]=224|A>>12,o[c++]=128|A>>6&63,o[c++]=128|A&63}else{if(c+3>=y)break;A>1114111&&Re("Invalid Unicode code point "+_e(A)+" encountered when serializing a JS string to a UTF-8 string in wasm memory! (Valid unicode code points should be in range 0-0x10FFFF)."),o[c++]=240|A>>18,o[c++]=128|A>>12&63,o[c++]=128|A>>6&63,o[c++]=128|A&63,T++}}return o[c]=0,c-p},R=(s,o,c)=>{var d=c>0?c:Vi(s)+1,p=new Array(d),y=Fs(s,p,0,p.length);return o&&(p.length=y),p},G=()=>{if(!Ds.length){var s=null;if(a){var o=256,c=Buffer.alloc(o),d=0,p=process.stdin.fd;try{d=P.readSync(p,c,0,o)}catch(y){if(y.toString().includes("EOF"))d=0;else throw y}d>0&&(s=c.slice(0,d).toString("utf-8"))}else typeof window<"u"&&typeof window.prompt=="function"&&(s=window.prompt("Input: "),s!==null&&(s+=`
`));if(!s)return null;Ds=R(s,!0)}return Ds.shift()},ne={ttys:[],init(){},shutdown(){},register(s,o){ne.ttys[s]={input:[],output:[],ops:o},E.registerDevice(s,ne.stream_ops)},stream_ops:{open(s){var o=ne.ttys[s.node.rdev];if(!o)throw new E.ErrnoError(43);s.tty=o,s.seekable=!1},close(s){s.tty.ops.fsync(s.tty)},fsync(s){s.tty.ops.fsync(s.tty)},read(s,o,c,d,p){if(!s.tty||!s.tty.ops.get_char)throw new E.ErrnoError(60);for(var y=0,T=0;T<d;T++){var A;try{A=s.tty.ops.get_char(s.tty)}catch{throw new E.ErrnoError(29)}if(A===void 0&&y===0)throw new E.ErrnoError(6);if(A==null)break;y++,o[c+T]=A}return y&&(s.node.atime=Date.now()),y},write(s,o,c,d,p){if(!s.tty||!s.tty.ops.put_char)throw new E.ErrnoError(60);try{for(var y=0;y<d;y++)s.tty.ops.put_char(s.tty,o[c+y])}catch{throw new E.ErrnoError(29)}return d&&(s.node.mtime=s.node.ctime=Date.now()),y}},default_tty_ops:{get_char(s){return G()},put_char(s,o){o===null||o===10?(F(ve(s.output)),s.output=[]):o!=0&&s.output.push(o)},fsync(s){s.output?.length>0&&(F(ve(s.output)),s.output=[])},ioctl_tcgets(s){return{c_iflag:25856,c_oflag:5,c_cflag:191,c_lflag:35387,c_cc:[3,28,127,21,4,0,1,0,17,19,26,0,18,15,23,22,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]}},ioctl_tcsets(s,o,c){return 0},ioctl_tiocgwinsz(s){return[24,80]}},default_tty1_ops:{put_char(s,o){o===null||o===10?(D(ve(s.output)),s.output=[]):o!=0&&s.output.push(o)},fsync(s){s.output?.length>0&&(D(ve(s.output)),s.output=[])}}},ee=s=>{be("internal error: mmapAlloc called but `emscripten_builtin_memalign` native symbol not exported")},X={ops_table:null,mount(s){return X.createNode(null,"/",16895,0)},createNode(s,o,c,d){if(E.isBlkdev(c)||E.isFIFO(c))throw new E.ErrnoError(63);X.ops_table||={dir:{node:{getattr:X.node_ops.getattr,setattr:X.node_ops.setattr,lookup:X.node_ops.lookup,mknod:X.node_ops.mknod,rename:X.node_ops.rename,unlink:X.node_ops.unlink,rmdir:X.node_ops.rmdir,readdir:X.node_ops.readdir,symlink:X.node_ops.symlink},stream:{llseek:X.stream_ops.llseek}},file:{node:{getattr:X.node_ops.getattr,setattr:X.node_ops.setattr},stream:{llseek:X.stream_ops.llseek,read:X.stream_ops.read,write:X.stream_ops.write,mmap:X.stream_ops.mmap,msync:X.stream_ops.msync}},link:{node:{getattr:X.node_ops.getattr,setattr:X.node_ops.setattr,readlink:X.node_ops.readlink},stream:{}},chrdev:{node:{getattr:X.node_ops.getattr,setattr:X.node_ops.setattr},stream:E.chrdev_stream_ops}};var p=E.createNode(s,o,c,d);return E.isDir(p.mode)?(p.node_ops=X.ops_table.dir.node,p.stream_ops=X.ops_table.dir.stream,p.contents={}):E.isFile(p.mode)?(p.node_ops=X.ops_table.file.node,p.stream_ops=X.ops_table.file.stream,p.usedBytes=0,p.contents=null):E.isLink(p.mode)?(p.node_ops=X.ops_table.link.node,p.stream_ops=X.ops_table.link.stream):E.isChrdev(p.mode)&&(p.node_ops=X.ops_table.chrdev.node,p.stream_ops=X.ops_table.chrdev.stream),p.atime=p.mtime=p.ctime=Date.now(),s&&(s.contents[o]=p,s.atime=s.mtime=s.ctime=p.atime),p},getFileDataAsTypedArray(s){return s.contents?s.contents.subarray?s.contents.subarray(0,s.usedBytes):new Uint8Array(s.contents):new Uint8Array(0)},expandFileStorage(s,o){var c=s.contents?s.contents.length:0;if(!(c>=o)){var d=1024*1024;o=Math.max(o,c*(c<d?2:1.125)>>>0),c!=0&&(o=Math.max(o,256));var p=s.contents;s.contents=new Uint8Array(o),s.usedBytes>0&&s.contents.set(p.subarray(0,s.usedBytes),0)}},resizeFileStorage(s,o){if(s.usedBytes!=o)if(o==0)s.contents=null,s.usedBytes=0;else{var c=s.contents;s.contents=new Uint8Array(o),c&&s.contents.set(c.subarray(0,Math.min(o,s.usedBytes))),s.usedBytes=o}},node_ops:{getattr(s){var o={};return o.dev=E.isChrdev(s.mode)?s.id:1,o.ino=s.id,o.mode=s.mode,o.nlink=1,o.uid=0,o.gid=0,o.rdev=s.rdev,E.isDir(s.mode)?o.size=4096:E.isFile(s.mode)?o.size=s.usedBytes:E.isLink(s.mode)?o.size=s.link.length:o.size=0,o.atime=new Date(s.atime),o.mtime=new Date(s.mtime),o.ctime=new Date(s.ctime),o.blksize=4096,o.blocks=Math.ceil(o.size/o.blksize),o},setattr(s,o){for(let c of["mode","atime","mtime","ctime"])o[c]!=null&&(s[c]=o[c]);o.size!==void 0&&X.resizeFileStorage(s,o.size)},lookup(s,o){throw new E.ErrnoError(44)},mknod(s,o,c,d){return X.createNode(s,o,c,d)},rename(s,o,c){var d;try{d=E.lookupNode(o,c)}catch{}if(d){if(E.isDir(s.mode))for(var p in d.contents)throw new E.ErrnoError(55);E.hashRemoveNode(d)}delete s.parent.contents[s.name],o.contents[c]=s,s.name=c,o.ctime=o.mtime=s.parent.ctime=s.parent.mtime=Date.now()},unlink(s,o){delete s.contents[o],s.ctime=s.mtime=Date.now()},rmdir(s,o){var c=E.lookupNode(s,o);for(var d in c.contents)throw new E.ErrnoError(55);delete s.contents[o],s.ctime=s.mtime=Date.now()},readdir(s){return[".","..",...Object.keys(s.contents)]},symlink(s,o,c){var d=X.createNode(s,o,41471,0);return d.link=c,d},readlink(s){if(!E.isLink(s.mode))throw new E.ErrnoError(28);return s.link}},stream_ops:{read(s,o,c,d,p){var y=s.node.contents;if(p>=s.node.usedBytes)return 0;var T=Math.min(s.node.usedBytes-p,d);if(w(T>=0),T>8&&y.subarray)o.set(y.subarray(p,p+T),c);else for(var A=0;A<T;A++)o[c+A]=y[p+A];return T},write(s,o,c,d,p,y){if(w(!(o instanceof ArrayBuffer)),o.buffer===ke.buffer&&(y=!1),!d)return 0;var T=s.node;if(T.mtime=T.ctime=Date.now(),o.subarray&&(!T.contents||T.contents.subarray)){if(y)return w(p===0,"canOwn must imply no weird position inside the file"),T.contents=o.subarray(c,c+d),T.usedBytes=d,d;if(T.usedBytes===0&&p===0)return T.contents=o.slice(c,c+d),T.usedBytes=d,d;if(p+d<=T.usedBytes)return T.contents.set(o.subarray(c,c+d),p),d}if(X.expandFileStorage(T,p+d),T.contents.subarray&&o.subarray)T.contents.set(o.subarray(c,c+d),p);else for(var A=0;A<d;A++)T.contents[p+A]=o[c+A];return T.usedBytes=Math.max(T.usedBytes,p+d),d},llseek(s,o,c){var d=o;if(c===1?d+=s.position:c===2&&E.isFile(s.node.mode)&&(d+=s.node.usedBytes),d<0)throw new E.ErrnoError(28);return d},mmap(s,o,c,d,p){if(!E.isFile(s.node.mode))throw new E.ErrnoError(43);var y,T,A=s.node.contents;if(!(p&2)&&A&&A.buffer===ke.buffer)T=!1,y=A.byteOffset;else{if(T=!0,y=ee(o),!y)throw new E.ErrnoError(48);A&&((c>0||c+o<A.length)&&(A.subarray?A=A.subarray(c,c+o):A=Array.prototype.slice.call(A,c,c+o)),ke.set(A,y))}return{ptr:y,allocated:T}},msync(s,o,c,d,p){return X.stream_ops.write(s,o,0,d,c,!1),0}}},Ie=async s=>{var o=await b(s);return w(o,`Loading data file "${s}" failed (no arrayBuffer).`),new Uint8Array(o)},He=(...s)=>E.createDataFile(...s),Le=s=>{for(var o=s;;){if(!q[s])return s;s=o+Math.random()}},Fe=[],qe=(s,o,c,d)=>{typeof Browser<"u"&&Browser.init();var p=!1;return Fe.forEach(y=>{p||y.canHandle(o)&&(y.handle(s,o,c,d),p=!0)}),p},tt=(s,o,c,d,p,y,T,A,O,$)=>{var Q=o?zi.resolve(Et.join2(s,o)):s,re=Le(`cp ${Q}`);function ce(he){function ye($e){$?.(),A||He(s,o,$e,d,p,O),y?.(),Rt(re)}qe(he,Q,ye,()=>{T?.(),Rt(re)})||ye(he)}Dt(re),typeof c=="string"?Ie(c).then(ce,T):ce(c)},mt=s=>{var o={r:0,"r+":2,w:577,"w+":578,a:1089,"a+":1090},c=o[s];if(typeof c>"u")throw new Error(`Unknown file open mode: ${s}`);return c},We=(s,o)=>{var c=0;return s&&(c|=365),o&&(c|=146),c},ft=s=>et(Ku(s)),Vt={EPERM:63,ENOENT:44,ESRCH:71,EINTR:27,EIO:29,ENXIO:60,E2BIG:1,ENOEXEC:45,EBADF:8,ECHILD:12,EAGAIN:6,EWOULDBLOCK:6,ENOMEM:48,EACCES:2,EFAULT:21,ENOTBLK:105,EBUSY:10,EEXIST:20,EXDEV:75,ENODEV:43,ENOTDIR:54,EISDIR:31,EINVAL:28,ENFILE:41,EMFILE:33,ENOTTY:59,ETXTBSY:74,EFBIG:22,ENOSPC:51,ESPIPE:70,EROFS:69,EMLINK:34,EPIPE:64,EDOM:18,ERANGE:68,ENOMSG:49,EIDRM:24,ECHRNG:106,EL2NSYNC:156,EL3HLT:107,EL3RST:108,ELNRNG:109,EUNATCH:110,ENOCSI:111,EL2HLT:112,EDEADLK:16,ENOLCK:46,EBADE:113,EBADR:114,EXFULL:115,ENOANO:104,EBADRQC:103,EBADSLT:102,EDEADLOCK:16,EBFONT:101,ENOSTR:100,ENODATA:116,ETIME:117,ENOSR:118,ENONET:119,ENOPKG:120,EREMOTE:121,ENOLINK:47,EADV:122,ESRMNT:123,ECOMM:124,EPROTO:65,EMULTIHOP:36,EDOTDOT:125,EBADMSG:9,ENOTUNIQ:126,EBADFD:127,EREMCHG:128,ELIBACC:129,ELIBBAD:130,ELIBSCN:131,ELIBMAX:132,ELIBEXEC:133,ENOSYS:52,ENOTEMPTY:55,ENAMETOOLONG:37,ELOOP:32,EOPNOTSUPP:138,EPFNOSUPPORT:139,ECONNRESET:15,ENOBUFS:42,EAFNOSUPPORT:5,EPROTOTYPE:67,ENOTSOCK:57,ENOPROTOOPT:50,ESHUTDOWN:140,ECONNREFUSED:14,EADDRINUSE:3,ECONNABORTED:13,ENETUNREACH:40,ENETDOWN:38,ETIMEDOUT:73,EHOSTDOWN:142,EHOSTUNREACH:23,EINPROGRESS:26,EALREADY:7,EDESTADDRREQ:17,EMSGSIZE:35,EPROTONOSUPPORT:66,ESOCKTNOSUPPORT:137,EADDRNOTAVAIL:4,ENETRESET:39,EISCONN:30,ENOTCONN:53,ETOOMANYREFS:141,EUSERS:136,EDQUOT:19,ESTALE:72,ENOTSUP:138,ENOMEDIUM:148,EILSEQ:25,EOVERFLOW:61,ECANCELED:11,ENOTRECOVERABLE:56,EOWNERDEAD:62,ESTRPIPE:135},E={root:null,mounts:[],devices:{},streams:[],nextInode:1,nameTable:null,currentPath:"/",initialized:!1,ignorePermissions:!0,filesystems:null,syncFSRequests:0,readFiles:{},ErrnoError:class extends Error{name="ErrnoError";constructor(s){super(rn?ft(s):""),this.errno=s;for(var o in Vt)if(Vt[o]===s){this.code=o;break}}},FSStream:class{shared={};get object(){return this.node}set object(s){this.node=s}get isRead(){return(this.flags&2097155)!==1}get isWrite(){return(this.flags&2097155)!==0}get isAppend(){return this.flags&1024}get flags(){return this.shared.flags}set flags(s){this.shared.flags=s}get position(){return this.shared.position}set position(s){this.shared.position=s}},FSNode:class{node_ops={};stream_ops={};readMode=365;writeMode=146;mounted=null;constructor(s,o,c,d){s||(s=this),this.parent=s,this.mount=s.mount,this.id=E.nextInode++,this.name=o,this.mode=c,this.rdev=d,this.atime=this.mtime=this.ctime=Date.now()}get read(){return(this.mode&this.readMode)===this.readMode}set read(s){s?this.mode|=this.readMode:this.mode&=~this.readMode}get write(){return(this.mode&this.writeMode)===this.writeMode}set write(s){s?this.mode|=this.writeMode:this.mode&=~this.writeMode}get isFolder(){return E.isDir(this.mode)}get isDevice(){return E.isChrdev(this.mode)}},lookupPath(s,o={}){if(!s)throw new E.ErrnoError(44);o.follow_mount??=!0,Et.isAbs(s)||(s=E.cwd()+"/"+s);e:for(var c=0;c<40;c++){for(var d=s.split("/").filter($=>!!$),p=E.root,y="/",T=0;T<d.length;T++){var A=T===d.length-1;if(A&&o.parent)break;if(d[T]!=="."){if(d[T]===".."){if(y=Et.dirname(y),E.isRoot(p)){s=y+"/"+d.slice(T+1).join("/");continue e}else p=p.parent;continue}y=Et.join2(y,d[T]);try{p=E.lookupNode(p,d[T])}catch($){if($?.errno===44&&A&&o.noent_okay)return{path:y};throw $}if(E.isMountpoint(p)&&(!A||o.follow_mount)&&(p=p.mounted.root),E.isLink(p.mode)&&(!A||o.follow)){if(!p.node_ops.readlink)throw new E.ErrnoError(52);var O=p.node_ops.readlink(p);Et.isAbs(O)||(O=Et.dirname(y)+"/"+O),s=O+"/"+d.slice(T+1).join("/");continue e}}}return{path:y,node:p}}throw new E.ErrnoError(32)},getPath(s){for(var o;;){if(E.isRoot(s)){var c=s.mount.mountpoint;return o?c[c.length-1]!=="/"?`${c}/${o}`:c+o:c}o=o?`${s.name}/${o}`:s.name,s=s.parent}},hashName(s,o){for(var c=0,d=0;d<o.length;d++)c=(c<<5)-c+o.charCodeAt(d)|0;return(s+c>>>0)%E.nameTable.length},hashAddNode(s){var o=E.hashName(s.parent.id,s.name);s.name_next=E.nameTable[o],E.nameTable[o]=s},hashRemoveNode(s){var o=E.hashName(s.parent.id,s.name);if(E.nameTable[o]===s)E.nameTable[o]=s.name_next;else for(var c=E.nameTable[o];c;){if(c.name_next===s){c.name_next=s.name_next;break}c=c.name_next}},lookupNode(s,o){var c=E.mayLookup(s);if(c)throw new E.ErrnoError(c);for(var d=E.hashName(s.id,o),p=E.nameTable[d];p;p=p.name_next){var y=p.name;if(p.parent.id===s.id&&y===o)return p}return E.lookup(s,o)},createNode(s,o,c,d){w(typeof s=="object");var p=new E.FSNode(s,o,c,d);return E.hashAddNode(p),p},destroyNode(s){E.hashRemoveNode(s)},isRoot(s){return s===s.parent},isMountpoint(s){return!!s.mounted},isFile(s){return(s&61440)===32768},isDir(s){return(s&61440)===16384},isLink(s){return(s&61440)===40960},isChrdev(s){return(s&61440)===8192},isBlkdev(s){return(s&61440)===24576},isFIFO(s){return(s&61440)===4096},isSocket(s){return(s&49152)===49152},flagsToPermissionString(s){var o=["r","w","rw"][s&3];return s&512&&(o+="w"),o},nodePermissions(s,o){return E.ignorePermissions?0:o.includes("r")&&!(s.mode&292)||o.includes("w")&&!(s.mode&146)||o.includes("x")&&!(s.mode&73)?2:0},mayLookup(s){if(!E.isDir(s.mode))return 54;var o=E.nodePermissions(s,"x");return o||(s.node_ops.lookup?0:2)},mayCreate(s,o){if(!E.isDir(s.mode))return 54;try{var c=E.lookupNode(s,o);return 20}catch{}return E.nodePermissions(s,"wx")},mayDelete(s,o,c){var d;try{d=E.lookupNode(s,o)}catch(y){return y.errno}var p=E.nodePermissions(s,"wx");if(p)return p;if(c){if(!E.isDir(d.mode))return 54;if(E.isRoot(d)||E.getPath(d)===E.cwd())return 10}else if(E.isDir(d.mode))return 31;return 0},mayOpen(s,o){return s?E.isLink(s.mode)?32:E.isDir(s.mode)&&(E.flagsToPermissionString(o)!=="r"||o&576)?31:E.nodePermissions(s,E.flagsToPermissionString(o)):44},checkOpExists(s,o){if(!s)throw new E.ErrnoError(o);return s},MAX_OPEN_FDS:4096,nextfd(){for(var s=0;s<=E.MAX_OPEN_FDS;s++)if(!E.streams[s])return s;throw new E.ErrnoError(33)},getStreamChecked(s){var o=E.getStream(s);if(!o)throw new E.ErrnoError(8);return o},getStream:s=>E.streams[s],createStream(s,o=-1){return w(o>=-1),s=Object.assign(new E.FSStream,s),o==-1&&(o=E.nextfd()),s.fd=o,E.streams[o]=s,s},closeStream(s){E.streams[s]=null},dupStream(s,o=-1){var c=E.createStream(s,o);return c.stream_ops?.dup?.(c),c},doSetAttr(s,o,c){var d=s?.stream_ops.setattr,p=d?s:o;d??=o.node_ops.setattr,E.checkOpExists(d,63),d(p,c)},chrdev_stream_ops:{open(s){var o=E.getDevice(s.node.rdev);s.stream_ops=o.stream_ops,s.stream_ops.open?.(s)},llseek(){throw new E.ErrnoError(70)}},major:s=>s>>8,minor:s=>s&255,makedev:(s,o)=>s<<8|o,registerDevice(s,o){E.devices[s]={stream_ops:o}},getDevice:s=>E.devices[s],getMounts(s){for(var o=[],c=[s];c.length;){var d=c.pop();o.push(d),c.push(...d.mounts)}return o},syncfs(s,o){typeof s=="function"&&(o=s,s=!1),E.syncFSRequests++,E.syncFSRequests>1&&D(`warning: ${E.syncFSRequests} FS.syncfs operations in flight at once, probably just doing extra work`);var c=E.getMounts(E.root.mount),d=0;function p(T){return w(E.syncFSRequests>0),E.syncFSRequests--,o(T)}function y(T){if(T)return y.errored?void 0:(y.errored=!0,p(T));++d>=c.length&&p(null)}c.forEach(T=>{if(!T.type.syncfs)return y(null);T.type.syncfs(T,s,y)})},mount(s,o,c){if(typeof s=="string")throw s;var d=c==="/",p=!c,y;if(d&&E.root)throw new E.ErrnoError(10);if(!d&&!p){var T=E.lookupPath(c,{follow_mount:!1});if(c=T.path,y=T.node,E.isMountpoint(y))throw new E.ErrnoError(10);if(!E.isDir(y.mode))throw new E.ErrnoError(54)}var A={type:s,opts:o,mountpoint:c,mounts:[]},O=s.mount(A);return O.mount=A,A.root=O,d?E.root=O:y&&(y.mounted=A,y.mount&&y.mount.mounts.push(A)),O},unmount(s){var o=E.lookupPath(s,{follow_mount:!1});if(!E.isMountpoint(o.node))throw new E.ErrnoError(28);var c=o.node,d=c.mounted,p=E.getMounts(d);Object.keys(E.nameTable).forEach(T=>{for(var A=E.nameTable[T];A;){var O=A.name_next;p.includes(A.mount)&&E.destroyNode(A),A=O}}),c.mounted=null;var y=c.mount.mounts.indexOf(d);w(y!==-1),c.mount.mounts.splice(y,1)},lookup(s,o){return s.node_ops.lookup(s,o)},mknod(s,o,c){var d=E.lookupPath(s,{parent:!0}),p=d.node,y=Et.basename(s);if(!y)throw new E.ErrnoError(28);if(y==="."||y==="..")throw new E.ErrnoError(20);var T=E.mayCreate(p,y);if(T)throw new E.ErrnoError(T);if(!p.node_ops.mknod)throw new E.ErrnoError(63);return p.node_ops.mknod(p,y,o,c)},statfs(s){return E.statfsNode(E.lookupPath(s,{follow:!0}).node)},statfsStream(s){return E.statfsNode(s.node)},statfsNode(s){var o={bsize:4096,frsize:4096,blocks:1e6,bfree:5e5,bavail:5e5,files:E.nextInode,ffree:E.nextInode-1,fsid:42,flags:2,namelen:255};return s.node_ops.statfs&&Object.assign(o,s.node_ops.statfs(s.mount.opts.root)),o},create(s,o=438){return o&=4095,o|=32768,E.mknod(s,o,0)},mkdir(s,o=511){return o&=1023,o|=16384,E.mknod(s,o,0)},mkdirTree(s,o){var c=s.split("/"),d="";for(var p of c)if(p){(d||Et.isAbs(s))&&(d+="/"),d+=p;try{E.mkdir(d,o)}catch(y){if(y.errno!=20)throw y}}},mkdev(s,o,c){return typeof c>"u"&&(c=o,o=438),o|=8192,E.mknod(s,o,c)},symlink(s,o){if(!zi.resolve(s))throw new E.ErrnoError(44);var c=E.lookupPath(o,{parent:!0}),d=c.node;if(!d)throw new E.ErrnoError(44);var p=Et.basename(o),y=E.mayCreate(d,p);if(y)throw new E.ErrnoError(y);if(!d.node_ops.symlink)throw new E.ErrnoError(63);return d.node_ops.symlink(d,p,s)},rename(s,o){var c=Et.dirname(s),d=Et.dirname(o),p=Et.basename(s),y=Et.basename(o),T,A,O;if(T=E.lookupPath(s,{parent:!0}),A=T.node,T=E.lookupPath(o,{parent:!0}),O=T.node,!A||!O)throw new E.ErrnoError(44);if(A.mount!==O.mount)throw new E.ErrnoError(75);var $=E.lookupNode(A,p),Q=zi.relative(s,d);if(Q.charAt(0)!==".")throw new E.ErrnoError(28);if(Q=zi.relative(o,c),Q.charAt(0)!==".")throw new E.ErrnoError(55);var re;try{re=E.lookupNode(O,y)}catch{}if($!==re){var ce=E.isDir($.mode),he=E.mayDelete(A,p,ce);if(he)throw new E.ErrnoError(he);if(he=re?E.mayDelete(O,y,ce):E.mayCreate(O,y),he)throw new E.ErrnoError(he);if(!A.node_ops.rename)throw new E.ErrnoError(63);if(E.isMountpoint($)||re&&E.isMountpoint(re))throw new E.ErrnoError(10);if(O!==A&&(he=E.nodePermissions(A,"w"),he))throw new E.ErrnoError(he);E.hashRemoveNode($);try{A.node_ops.rename($,O,y),$.parent=O}catch(ye){throw ye}finally{E.hashAddNode($)}}},rmdir(s){var o=E.lookupPath(s,{parent:!0}),c=o.node,d=Et.basename(s),p=E.lookupNode(c,d),y=E.mayDelete(c,d,!0);if(y)throw new E.ErrnoError(y);if(!c.node_ops.rmdir)throw new E.ErrnoError(63);if(E.isMountpoint(p))throw new E.ErrnoError(10);c.node_ops.rmdir(c,d),E.destroyNode(p)},readdir(s){var o=E.lookupPath(s,{follow:!0}),c=o.node,d=E.checkOpExists(c.node_ops.readdir,54);return d(c)},unlink(s){var o=E.lookupPath(s,{parent:!0}),c=o.node;if(!c)throw new E.ErrnoError(44);var d=Et.basename(s),p=E.lookupNode(c,d),y=E.mayDelete(c,d,!1);if(y)throw new E.ErrnoError(y);if(!c.node_ops.unlink)throw new E.ErrnoError(63);if(E.isMountpoint(p))throw new E.ErrnoError(10);c.node_ops.unlink(c,d),E.destroyNode(p)},readlink(s){var o=E.lookupPath(s),c=o.node;if(!c)throw new E.ErrnoError(44);if(!c.node_ops.readlink)throw new E.ErrnoError(28);return c.node_ops.readlink(c)},stat(s,o){var c=E.lookupPath(s,{follow:!o}),d=c.node,p=E.checkOpExists(d.node_ops.getattr,63);return p(d)},fstat(s){var o=E.getStreamChecked(s),c=o.node,d=o.stream_ops.getattr,p=d?o:c;return d??=c.node_ops.getattr,E.checkOpExists(d,63),d(p)},lstat(s){return E.stat(s,!0)},doChmod(s,o,c,d){E.doSetAttr(s,o,{mode:c&4095|o.mode&-4096,ctime:Date.now(),dontFollow:d})},chmod(s,o,c){var d;if(typeof s=="string"){var p=E.lookupPath(s,{follow:!c});d=p.node}else d=s;E.doChmod(null,d,o,c)},lchmod(s,o){E.chmod(s,o,!0)},fchmod(s,o){var c=E.getStreamChecked(s);E.doChmod(c,c.node,o,!1)},doChown(s,o,c){E.doSetAttr(s,o,{timestamp:Date.now(),dontFollow:c})},chown(s,o,c,d){var p;if(typeof s=="string"){var y=E.lookupPath(s,{follow:!d});p=y.node}else p=s;E.doChown(null,p,d)},lchown(s,o,c){E.chown(s,o,c,!0)},fchown(s,o,c){var d=E.getStreamChecked(s);E.doChown(d,d.node,!1)},doTruncate(s,o,c){if(E.isDir(o.mode))throw new E.ErrnoError(31);if(!E.isFile(o.mode))throw new E.ErrnoError(28);var d=E.nodePermissions(o,"w");if(d)throw new E.ErrnoError(d);E.doSetAttr(s,o,{size:c,timestamp:Date.now()})},truncate(s,o){if(o<0)throw new E.ErrnoError(28);var c;if(typeof s=="string"){var d=E.lookupPath(s,{follow:!0});c=d.node}else c=s;E.doTruncate(null,c,o)},ftruncate(s,o){var c=E.getStreamChecked(s);if(o<0||(c.flags&2097155)===0)throw new E.ErrnoError(28);E.doTruncate(c,c.node,o)},utime(s,o,c){var d=E.lookupPath(s,{follow:!0}),p=d.node,y=E.checkOpExists(p.node_ops.setattr,63);y(p,{atime:o,mtime:c})},open(s,o,c=438){if(s==="")throw new E.ErrnoError(44);o=typeof o=="string"?mt(o):o,o&64?c=c&4095|32768:c=0;var d,p;if(typeof s=="object")d=s;else{p=s.endsWith("/");var y=E.lookupPath(s,{follow:!(o&131072),noent_okay:!0});d=y.node,s=y.path}var T=!1;if(o&64)if(d){if(o&128)throw new E.ErrnoError(20)}else{if(p)throw new E.ErrnoError(31);d=E.mknod(s,c|511,0),T=!0}if(!d)throw new E.ErrnoError(44);if(E.isChrdev(d.mode)&&(o&=-513),o&65536&&!E.isDir(d.mode))throw new E.ErrnoError(54);if(!T){var A=E.mayOpen(d,o);if(A)throw new E.ErrnoError(A)}o&512&&!T&&E.truncate(d,0),o&=-131713;var O=E.createStream({node:d,path:E.getPath(d),flags:o,seekable:!0,position:0,stream_ops:d.stream_ops,ungotten:[],error:!1});return O.stream_ops.open&&O.stream_ops.open(O),T&&E.chmod(d,c&511),t.logReadFiles&&!(o&1)&&(s in E.readFiles||(E.readFiles[s]=1)),O},close(s){if(E.isClosed(s))throw new E.ErrnoError(8);s.getdents&&(s.getdents=null);try{s.stream_ops.close&&s.stream_ops.close(s)}catch(o){throw o}finally{E.closeStream(s.fd)}s.fd=null},isClosed(s){return s.fd===null},llseek(s,o,c){if(E.isClosed(s))throw new E.ErrnoError(8);if(!s.seekable||!s.stream_ops.llseek)throw new E.ErrnoError(70);if(c!=0&&c!=1&&c!=2)throw new E.ErrnoError(28);return s.position=s.stream_ops.llseek(s,o,c),s.ungotten=[],s.position},read(s,o,c,d,p){if(w(c>=0),d<0||p<0)throw new E.ErrnoError(28);if(E.isClosed(s))throw new E.ErrnoError(8);if((s.flags&2097155)===1)throw new E.ErrnoError(8);if(E.isDir(s.node.mode))throw new E.ErrnoError(31);if(!s.stream_ops.read)throw new E.ErrnoError(28);var y=typeof p<"u";if(!y)p=s.position;else if(!s.seekable)throw new E.ErrnoError(70);var T=s.stream_ops.read(s,o,c,d,p);return y||(s.position+=T),T},write(s,o,c,d,p,y){if(w(c>=0),d<0||p<0)throw new E.ErrnoError(28);if(E.isClosed(s))throw new E.ErrnoError(8);if((s.flags&2097155)===0)throw new E.ErrnoError(8);if(E.isDir(s.node.mode))throw new E.ErrnoError(31);if(!s.stream_ops.write)throw new E.ErrnoError(28);s.seekable&&s.flags&1024&&E.llseek(s,0,2);var T=typeof p<"u";if(!T)p=s.position;else if(!s.seekable)throw new E.ErrnoError(70);var A=s.stream_ops.write(s,o,c,d,p,y);return T||(s.position+=A),A},mmap(s,o,c,d,p){if((d&2)!==0&&(p&2)===0&&(s.flags&2097155)!==2)throw new E.ErrnoError(2);if((s.flags&2097155)===1)throw new E.ErrnoError(2);if(!s.stream_ops.mmap)throw new E.ErrnoError(43);if(!o)throw new E.ErrnoError(28);return s.stream_ops.mmap(s,o,c,d,p)},msync(s,o,c,d,p){return w(c>=0),s.stream_ops.msync?s.stream_ops.msync(s,o,c,d,p):0},ioctl(s,o,c){if(!s.stream_ops.ioctl)throw new E.ErrnoError(59);return s.stream_ops.ioctl(s,o,c)},readFile(s,o={}){if(o.flags=o.flags||0,o.encoding=o.encoding||"binary",o.encoding!=="utf8"&&o.encoding!=="binary")throw new Error(`Invalid encoding type "${o.encoding}"`);var c=E.open(s,o.flags),d=E.stat(s),p=d.size,y=new Uint8Array(p);return E.read(c,y,0,p,0),o.encoding==="utf8"&&(y=ve(y)),E.close(c),y},writeFile(s,o,c={}){c.flags=c.flags||577;var d=E.open(s,c.flags,c.mode);if(typeof o=="string"&&(o=new Uint8Array(R(o,!0))),ArrayBuffer.isView(o))E.write(d,o,0,o.byteLength,void 0,c.canOwn);else throw new Error("Unsupported data type");E.close(d)},cwd:()=>E.currentPath,chdir(s){var o=E.lookupPath(s,{follow:!0});if(o.node===null)throw new E.ErrnoError(44);if(!E.isDir(o.node.mode))throw new E.ErrnoError(54);var c=E.nodePermissions(o.node,"x");if(c)throw new E.ErrnoError(c);E.currentPath=o.path},createDefaultDirectories(){E.mkdir("/tmp"),E.mkdir("/home"),E.mkdir("/home/web_user")},createDefaultDevices(){E.mkdir("/dev"),E.registerDevice(E.makedev(1,3),{read:()=>0,write:(d,p,y,T,A)=>T,llseek:()=>0}),E.mkdev("/dev/null",E.makedev(1,3)),ne.register(E.makedev(5,0),ne.default_tty_ops),ne.register(E.makedev(6,0),ne.default_tty1_ops),E.mkdev("/dev/tty",E.makedev(5,0)),E.mkdev("/dev/tty1",E.makedev(6,0));var s=new Uint8Array(1024),o=0,c=()=>(o===0&&(Ls(s),o=s.byteLength),s[--o]);E.createDevice("/dev","random",c),E.createDevice("/dev","urandom",c),E.mkdir("/dev/shm"),E.mkdir("/dev/shm/tmp")},createSpecialDirectories(){E.mkdir("/proc");var s=E.mkdir("/proc/self");E.mkdir("/proc/self/fd"),E.mount({mount(){var o=E.createNode(s,"fd",16895,73);return o.stream_ops={llseek:X.stream_ops.llseek},o.node_ops={lookup(c,d){var p=+d,y=E.getStreamChecked(p),T={parent:null,mount:{mountpoint:"fake"},node_ops:{readlink:()=>y.path},id:p+1};return T.parent=T,T},readdir(){return Array.from(E.streams.entries()).filter(([c,d])=>d).map(([c,d])=>c.toString())}},o}},{},"/proc/self/fd")},createStandardStreams(s,o,c){s?E.createDevice("/dev","stdin",s):E.symlink("/dev/tty","/dev/stdin"),o?E.createDevice("/dev","stdout",null,o):E.symlink("/dev/tty","/dev/stdout"),c?E.createDevice("/dev","stderr",null,c):E.symlink("/dev/tty1","/dev/stderr");var d=E.open("/dev/stdin",0),p=E.open("/dev/stdout",1),y=E.open("/dev/stderr",1);w(d.fd===0,`invalid handle for stdin (${d.fd})`),w(p.fd===1,`invalid handle for stdout (${p.fd})`),w(y.fd===2,`invalid handle for stderr (${y.fd})`)},staticInit(){E.nameTable=new Array(4096),E.mount(X,{},"/"),E.createDefaultDirectories(),E.createDefaultDevices(),E.createSpecialDirectories(),E.filesystems={MEMFS:X}},init(s,o,c){w(!E.initialized,"FS.init was previously called. If you want to initialize later with custom parameters, remove any earlier calls (note that one is automatically added to the generated code)"),E.initialized=!0,s??=t.stdin,o??=t.stdout,c??=t.stderr,E.createStandardStreams(s,o,c)},quit(){E.initialized=!1,Uc(0);for(var s of E.streams)s&&E.close(s)},findObject(s,o){var c=E.analyzePath(s,o);return c.exists?c.object:null},analyzePath(s,o){try{var c=E.lookupPath(s,{follow:!o});s=c.path}catch{}var d={isRoot:!1,exists:!1,error:0,name:null,path:null,object:null,parentExists:!1,parentPath:null,parentObject:null};try{var c=E.lookupPath(s,{parent:!0});d.parentExists=!0,d.parentPath=c.path,d.parentObject=c.node,d.name=Et.basename(s),c=E.lookupPath(s,{follow:!o}),d.exists=!0,d.path=c.path,d.object=c.node,d.name=c.node.name,d.isRoot=c.path==="/"}catch(p){d.error=p.errno}return d},createPath(s,o,c,d){s=typeof s=="string"?s:E.getPath(s);for(var p=o.split("/").reverse();p.length;){var y=p.pop();if(y){var T=Et.join2(s,y);try{E.mkdir(T)}catch(A){if(A.errno!=20)throw A}s=T}}return T},createFile(s,o,c,d,p){var y=Et.join2(typeof s=="string"?s:E.getPath(s),o),T=We(d,p);return E.create(y,T)},createDataFile(s,o,c,d,p,y){var T=o;s&&(s=typeof s=="string"?s:E.getPath(s),T=o?Et.join2(s,o):s);var A=We(d,p),O=E.create(T,A);if(c){if(typeof c=="string"){for(var $=new Array(c.length),Q=0,re=c.length;Q<re;++Q)$[Q]=c.charCodeAt(Q);c=$}E.chmod(O,A|146);var ce=E.open(O,577);E.write(ce,c,0,c.length,0,y),E.close(ce),E.chmod(O,A)}},createDevice(s,o,c,d){var p=Et.join2(typeof s=="string"?s:E.getPath(s),o),y=We(!!c,!!d);E.createDevice.major??=64;var T=E.makedev(E.createDevice.major++,0);return E.registerDevice(T,{open(A){A.seekable=!1},close(A){d?.buffer?.length&&d(10)},read(A,O,$,Q,re){for(var ce=0,he=0;he<Q;he++){var ye;try{ye=c()}catch{throw new E.ErrnoError(29)}if(ye===void 0&&ce===0)throw new E.ErrnoError(6);if(ye==null)break;ce++,O[$+he]=ye}return ce&&(A.node.atime=Date.now()),ce},write(A,O,$,Q,re){for(var ce=0;ce<Q;ce++)try{d(O[$+ce])}catch{throw new E.ErrnoError(29)}return Q&&(A.node.mtime=A.node.ctime=Date.now()),ce}}),E.mkdev(p,y,T)},forceLoadFile(s){if(s.isDevice||s.isFolder||s.link||s.contents)return!0;if(typeof XMLHttpRequest<"u")throw new Error("Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread.");try{s.contents=I(s.url),s.usedBytes=s.contents.length}catch{throw new E.ErrnoError(29)}},createLazyFile(s,o,c,d,p){class y{lengthKnown=!1;chunks=[];get(he){if(!(he>this.length-1||he<0)){var ye=he%this.chunkSize,$e=he/this.chunkSize|0;return this.getter($e)[ye]}}setDataGetter(he){this.getter=he}cacheLength(){var he=new XMLHttpRequest;if(he.open("HEAD",c,!1),he.send(null),!(he.status>=200&&he.status<300||he.status===304))throw new Error("Couldn't load "+c+". Status: "+he.status);var ye=Number(he.getResponseHeader("Content-length")),$e,ht=($e=he.getResponseHeader("Accept-Ranges"))&&$e==="bytes",ct=($e=he.getResponseHeader("Content-Encoding"))&&$e==="gzip",Ft=1024*1024;ht||(Ft=ye);var yt=($t,un)=>{if($t>un)throw new Error("invalid range ("+$t+", "+un+") or no bytes requested!");if(un>ye-1)throw new Error("only "+ye+" bytes available! programmer error!");var Tt=new XMLHttpRequest;if(Tt.open("GET",c,!1),ye!==Ft&&Tt.setRequestHeader("Range","bytes="+$t+"-"+un),Tt.responseType="arraybuffer",Tt.overrideMimeType&&Tt.overrideMimeType("text/plain; charset=x-user-defined"),Tt.send(null),!(Tt.status>=200&&Tt.status<300||Tt.status===304))throw new Error("Couldn't load "+c+". Status: "+Tt.status);return Tt.response!==void 0?new Uint8Array(Tt.response||[]):R(Tt.responseText||"",!0)},ln=this;ln.setDataGetter($t=>{var un=$t*Ft,Tt=($t+1)*Ft-1;if(Tt=Math.min(Tt,ye-1),typeof ln.chunks[$t]>"u"&&(ln.chunks[$t]=yt(un,Tt)),typeof ln.chunks[$t]>"u")throw new Error("doXHR failed!");return ln.chunks[$t]}),(ct||!ye)&&(Ft=ye=1,ye=this.getter(0).length,Ft=ye,F("LazyFiles on gzip forces download of the whole file when length is accessed")),this._length=ye,this._chunkSize=Ft,this.lengthKnown=!0}get length(){return this.lengthKnown||this.cacheLength(),this._length}get chunkSize(){return this.lengthKnown||this.cacheLength(),this._chunkSize}}if(typeof XMLHttpRequest<"u"){if(!r)throw"Cannot do synchronous binary XHRs outside webworkers in modern browsers. Use --embed-file or --preload-file in emcc";var T=new y,A={isDevice:!1,contents:T}}else var A={isDevice:!1,url:c};var O=E.createFile(s,o,A,d,p);A.contents?O.contents=A.contents:A.url&&(O.contents=null,O.url=A.url),Object.defineProperties(O,{usedBytes:{get:function(){return this.contents.length}}});var $={},Q=Object.keys(O.stream_ops);Q.forEach(ce=>{var he=O.stream_ops[ce];$[ce]=(...ye)=>(E.forceLoadFile(O),he(...ye))});function re(ce,he,ye,$e,ht){var ct=ce.node.contents;if(ht>=ct.length)return 0;var Ft=Math.min(ct.length-ht,$e);if(w(Ft>=0),ct.slice)for(var yt=0;yt<Ft;yt++)he[ye+yt]=ct[ht+yt];else for(var yt=0;yt<Ft;yt++)he[ye+yt]=ct.get(ht+yt);return Ft}return $.read=(ce,he,ye,$e,ht)=>(E.forceLoadFile(O),re(ce,he,ye,$e,ht)),$.mmap=(ce,he,ye,$e,ht)=>{E.forceLoadFile(O);var ct=ee(he);if(!ct)throw new E.ErrnoError(48);return re(ce,ke,ct,he,ye),{ptr:ct,allocated:!0}},O.stream_ops=$,O},absolutePath(){be("FS.absolutePath has been removed; use PATH_FS.resolve instead")},createFolder(){be("FS.createFolder has been removed; use FS.mkdir instead")},createLink(){be("FS.createLink has been removed; use FS.symlink instead")},joinPath(){be("FS.joinPath has been removed; use PATH.join instead")},mmapAlloc(){be("FS.mmapAlloc has been replaced by the top level function mmapAlloc")},standardizePath(){be("FS.standardizePath has been removed; use PATH.normalize instead")}},Ke={DEFAULT_POLLMASK:5,calculateAt(s,o,c){if(Et.isAbs(o))return o;var d;if(s===-100)d=E.cwd();else{var p=Ke.getStreamFromFD(s);d=p.path}if(o.length==0){if(!c)throw new E.ErrnoError(44);return d}return d+"/"+o},writeStat(s,o){ge[s>>2]=o.dev,ge[s+4>>2]=o.mode,Oe[s+8>>2]=o.nlink,ge[s+12>>2]=o.uid,ge[s+16>>2]=o.gid,ge[s+20>>2]=o.rdev,Lt[s+24>>3]=BigInt(o.size),ge[s+32>>2]=4096,ge[s+36>>2]=o.blocks;var c=o.atime.getTime(),d=o.mtime.getTime(),p=o.ctime.getTime();return Lt[s+40>>3]=BigInt(Math.floor(c/1e3)),Oe[s+48>>2]=c%1e3*1e3*1e3,Lt[s+56>>3]=BigInt(Math.floor(d/1e3)),Oe[s+64>>2]=d%1e3*1e3*1e3,Lt[s+72>>3]=BigInt(Math.floor(p/1e3)),Oe[s+80>>2]=p%1e3*1e3*1e3,Lt[s+88>>3]=BigInt(o.ino),0},writeStatFs(s,o){ge[s+4>>2]=o.bsize,ge[s+40>>2]=o.bsize,ge[s+8>>2]=o.blocks,ge[s+12>>2]=o.bfree,ge[s+16>>2]=o.bavail,ge[s+20>>2]=o.files,ge[s+24>>2]=o.ffree,ge[s+28>>2]=o.fsid,ge[s+44>>2]=o.flags,ge[s+36>>2]=o.namelen},doMsync(s,o,c,d,p){if(!E.isFile(o.node.mode))throw new E.ErrnoError(43);if(d&2)return 0;var y=Ee.slice(s,s+c);E.msync(o,y,p,c,d)},getStreamFromFD(s){var o=E.getStreamChecked(s);return o},varargs:void 0,getStr(s){var o=et(s);return o}};function an(s,o,c){try{var d=Ke.getStreamFromFD(s);if(w(!c),d.fd===o)return-28;if(o<0||o>=E.MAX_OPEN_FDS)return-8;var p=E.getStream(o);return p&&E.close(p),E.dupStream(d,o).fd}catch(y){if(typeof E>"u"||y.name!=="ErrnoError")throw y;return-y.errno}}var ze=()=>{w(Ke.varargs!=null);var s=ge[+Ke.varargs>>2];return Ke.varargs+=4,s},Xt=ze;function St(s,o,c){Ke.varargs=c;try{var d=Ke.getStreamFromFD(s);switch(o){case 0:{var p=ze();if(p<0)return-28;for(;E.streams[p];)p++;var y;return y=E.dupStream(d,p),y.fd}case 1:case 2:return 0;case 3:return d.flags;case 4:{var p=ze();return d.flags|=p,0}case 12:{var p=Xt(),T=0;return Je[p+T>>1]=2,0}case 13:case 14:return 0}return-28}catch(A){if(typeof E>"u"||A.name!=="ErrnoError")throw A;return-A.errno}}function Ei(s,o){try{return Ke.writeStat(o,E.fstat(s))}catch(c){if(typeof E>"u"||c.name!=="ErrnoError")throw c;return-c.errno}}function on(s,o,c){Ke.varargs=c;try{var d=Ke.getStreamFromFD(s);switch(o){case 21509:return d.tty?0:-59;case 21505:{if(!d.tty)return-59;if(d.tty.ops.ioctl_tcgets){var p=d.tty.ops.ioctl_tcgets(d),y=Xt();ge[y>>2]=p.c_iflag||0,ge[y+4>>2]=p.c_oflag||0,ge[y+8>>2]=p.c_cflag||0,ge[y+12>>2]=p.c_lflag||0;for(var T=0;T<32;T++)ke[y+T+17]=p.c_cc[T]||0;return 0}return 0}case 21510:case 21511:case 21512:return d.tty?0:-59;case 21506:case 21507:case 21508:{if(!d.tty)return-59;if(d.tty.ops.ioctl_tcsets){for(var y=Xt(),A=ge[y>>2],O=ge[y+4>>2],$=ge[y+8>>2],Q=ge[y+12>>2],re=[],T=0;T<32;T++)re.push(ke[y+T+17]);return d.tty.ops.ioctl_tcsets(d.tty,o,{c_iflag:A,c_oflag:O,c_cflag:$,c_lflag:Q,c_cc:re})}return 0}case 21519:{if(!d.tty)return-59;var y=Xt();return ge[y>>2]=0,0}case 21520:return d.tty?-28:-59;case 21531:{var y=Xt();return E.ioctl(d,o,y)}case 21523:{if(!d.tty)return-59;if(d.tty.ops.ioctl_tiocgwinsz){var ce=d.tty.ops.ioctl_tiocgwinsz(d.tty),y=Xt();Je[y>>1]=ce[0],Je[y+2>>1]=ce[1]}return 0}case 21524:return d.tty?0:-59;case 21515:return d.tty?0:-59;default:return-28}}catch(he){if(typeof E>"u"||he.name!=="ErrnoError")throw he;return-he.errno}}function Vr(s,o){try{return s=Ke.getStr(s),Ke.writeStat(o,E.lstat(s))}catch(c){if(typeof E>"u"||c.name!=="ErrnoError")throw c;return-c.errno}}function si(s,o,c,d){try{o=Ke.getStr(o);var p=d&256,y=d&4096;return d=d&-6401,w(!d,`unknown flags in __syscall_newfstatat: ${d}`),o=Ke.calculateAt(s,o,y),Ke.writeStat(c,p?E.lstat(o):E.stat(o))}catch(T){if(typeof E>"u"||T.name!=="ErrnoError")throw T;return-T.errno}}function Ti(s,o,c,d){Ke.varargs=d;try{o=Ke.getStr(o),o=Ke.calculateAt(s,o);var p=d?ze():0;return E.open(o,c,p).fd}catch(y){if(typeof E>"u"||y.name!=="ErrnoError")throw y;return-y.errno}}function vt(s,o){try{return s=Ke.getStr(s),Ke.writeStat(o,E.stat(s))}catch(c){if(typeof E>"u"||c.name!=="ErrnoError")throw c;return-c.errno}}var Jt=()=>be("native code called abort()"),bt=s=>{for(var o="";;){var c=Ee[s++];if(!c)return o;o+=String.fromCharCode(c)}},Mt={},Bt={},vn={},Gi=class extends Error{constructor(o){super(o),this.name="BindingError"}},gt=s=>{throw new Gi(s)};function zp(s,o,c={}){var d=o.name;if(s||gt(`type "${d}" must have a positive integer typeid pointer`),Bt.hasOwnProperty(s)){if(c.ignoreDuplicateRegistrations)return;gt(`Cannot register type '${d}' twice`)}if(Bt[s]=o,delete vn[s],Mt.hasOwnProperty(s)){var p=Mt[s];delete Mt[s],p.forEach(y=>y())}}function Un(s,o,c={}){if(o.argPackAdvance===void 0)throw new TypeError("registerType registeredInstance requires argPackAdvance");return zp(s,o,c)}var bu=(s,o,c)=>{switch(o){case 1:return c?d=>ke[d]:d=>Ee[d];case 2:return c?d=>Je[d>>1]:d=>It[d>>1];case 4:return c?d=>ge[d>>2]:d=>Oe[d>>2];case 8:return c?d=>Lt[d>>3]:d=>zt[d>>3];default:throw new TypeError(`invalid integer width (${o}): ${s}`)}},hr=s=>{if(s===null)return"null";var o=typeof s;return o==="object"||o==="array"||o==="function"?s.toString():""+s},wu=(s,o,c,d)=>{if(o<c||o>d)throw new TypeError(`Passing a number "${hr(o)}" from JS side to C/C++ side to an argument of type "${s}", which is outside the valid range [${c}, ${d}]!`)},Vp=(s,o,c,d,p)=>{o=bt(o);let y=d===0n,T=A=>A;if(y){let A=c*8;T=O=>BigInt.asUintN(A,O),p=T(p)}Un(s,{name:o,fromWireType:T,toWireType:(A,O)=>{if(typeof O=="number")O=BigInt(O);else if(typeof O!="bigint")throw new TypeError(`Cannot convert "${hr(O)}" to ${this.name}`);return wu(o,O,d,p),O},argPackAdvance:ai,readValueFromPointer:bu(o,c,!y),destructorFunction:null})},ai=8,Gp=(s,o,c,d)=>{o=bt(o),Un(s,{name:o,fromWireType:function(p){return!!p},toWireType:function(p,y){return y?c:d},argPackAdvance:ai,readValueFromPointer:function(p){return this.fromWireType(Ee[p])},destructorFunction:null})},Hp=s=>({count:s.count,deleteScheduled:s.deleteScheduled,preservePointerOnDelete:s.preservePointerOnDelete,ptr:s.ptr,ptrType:s.ptrType,smartPtr:s.smartPtr,smartPtrType:s.smartPtrType}),Ec=s=>{function o(c){return c.$$.ptrType.registeredClass.name}gt(o(s)+" instance already deleted")},Tc=!1,Eu=s=>{},Wp=s=>{s.smartPtr?s.smartPtrType.rawDestructor(s.smartPtr):s.ptrType.registeredClass.rawDestructor(s.ptr)},Tu=s=>{s.count.value-=1;var o=s.count.value===0;o&&Wp(s)},Au=(s,o,c)=>{if(o===c)return s;if(c.baseClass===void 0)return null;var d=Au(s,o,c.baseClass);return d===null?null:c.downcast(d)},Cu={},Xp={},qp=(s,o)=>{for(o===void 0&&gt("ptr should not be undefined");s.baseClass;)o=s.upcast(o),s=s.baseClass;return o},$p=(s,o)=>(o=qp(s,o),Xp[o]),Yp=class extends Error{constructor(o){super(o),this.name="InternalError"}},Ha=s=>{throw new Yp(s)},Wa=(s,o)=>{(!o.ptrType||!o.ptr)&&Ha("makeClassHandle requires ptr and ptrType");var c=!!o.smartPtrType,d=!!o.smartPtr;return c!==d&&Ha("Both smartPtrType and smartPtr must be specified"),o.count={value:1},Ns(Object.create(s,{$$:{value:o,writable:!0}}))};function Ru(s){var o=this.getPointee(s);if(!o)return this.destructor(s),null;var c=$p(this.registeredClass,o);if(c!==void 0){if(c.$$.count.value===0)return c.$$.ptr=o,c.$$.smartPtr=s,c.clone();var d=c.clone();return this.destructor(s),d}function p(){return this.isSmartPointer?Wa(this.registeredClass.instancePrototype,{ptrType:this.pointeeType,ptr:o,smartPtrType:this,smartPtr:s}):Wa(this.registeredClass.instancePrototype,{ptrType:this,ptr:s})}var y=this.registeredClass.getActualType(o),T=Cu[y];if(!T)return p.call(this);var A;this.isConst?A=T.constPointerType:A=T.pointerType;var O=Au(o,this.registeredClass,A.registeredClass);return O===null?p.call(this):this.isSmartPointer?Wa(A.registeredClass.instancePrototype,{ptrType:A,ptr:O,smartPtrType:this,smartPtr:s}):Wa(A.registeredClass.instancePrototype,{ptrType:A,ptr:O})}var Ns=s=>typeof FinalizationRegistry>"u"?(Ns=o=>o,s):(Tc=new FinalizationRegistry(o=>{console.warn(o.leakWarning),Tu(o.$$)}),Ns=o=>{var c=o.$$,d=!!c.smartPtr;if(d){var p={$$:c},y=c.ptrType.registeredClass,T=new Error(`Embind found a leaked C++ instance ${y.name} <${_e(c.ptr)}>.
We'll free it automatically in this case, but this functionality is not reliable across various environments.
Make sure to invoke .delete() manually once you're done with the instance instead.
Originally allocated`);"captureStackTrace"in Error&&Error.captureStackTrace(T,Ru),p.leakWarning=T.stack.replace(/^Error: /,""),Tc.register(o,p,o)}return o},Eu=o=>Tc.unregister(o),Ns(s)),Xa=[],Zp=()=>{for(;Xa.length;){var s=Xa.pop();s.$$.deleteScheduled=!1,s.delete()}},Pu,Jp=()=>{let s=qa.prototype;Object.assign(s,{isAliasOf(c){if(!(this instanceof qa)||!(c instanceof qa))return!1;var d=this.$$.ptrType.registeredClass,p=this.$$.ptr;c.$$=c.$$;for(var y=c.$$.ptrType.registeredClass,T=c.$$.ptr;d.baseClass;)p=d.upcast(p),d=d.baseClass;for(;y.baseClass;)T=y.upcast(T),y=y.baseClass;return d===y&&p===T},clone(){if(this.$$.ptr||Ec(this),this.$$.preservePointerOnDelete)return this.$$.count.value+=1,this;var c=Ns(Object.create(Object.getPrototypeOf(this),{$$:{value:Hp(this.$$)}}));return c.$$.count.value+=1,c.$$.deleteScheduled=!1,c},delete(){this.$$.ptr||Ec(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&gt("Object already scheduled for deletion"),Eu(this),Tu(this.$$),this.$$.preservePointerOnDelete||(this.$$.smartPtr=void 0,this.$$.ptr=void 0)},isDeleted(){return!this.$$.ptr},deleteLater(){return this.$$.ptr||Ec(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&gt("Object already scheduled for deletion"),Xa.push(this),Xa.length===1&&Pu&&Pu(Zp),this.$$.deleteScheduled=!0,this}});let o=Symbol.dispose;o&&(s[o]=s.delete)};function qa(){}var $a=(s,o)=>Object.defineProperty(o,"name",{value:s}),Ac=(s,o,c)=>{if(s[o].overloadTable===void 0){var d=s[o];s[o]=function(...p){return s[o].overloadTable.hasOwnProperty(p.length)||gt(`Function '${c}' called with an invalid number of arguments (${p.length}) - expects one of (${s[o].overloadTable})!`),s[o].overloadTable[p.length].apply(this,p)},s[o].overloadTable=[],s[o].overloadTable[d.argCount]=d}},Cc=(s,o,c)=>{t.hasOwnProperty(s)?((c===void 0||t[s].overloadTable!==void 0&&t[s].overloadTable[c]!==void 0)&&gt(`Cannot register public name '${s}' twice`),Ac(t,s,s),t[s].overloadTable.hasOwnProperty(c)&&gt(`Cannot register multiple overloads of a function with the same number of arguments (${c})!`),t[s].overloadTable[c]=o):(t[s]=o,t[s].argCount=c)},jp=48,Kp=57,Qp=s=>{w(typeof s=="string"),s=s.replace(/[^a-zA-Z0-9_]/g,"$");var o=s.charCodeAt(0);return o>=jp&&o<=Kp?`_${s}`:s};function em(s,o,c,d,p,y,T,A){this.name=s,this.constructor=o,this.instancePrototype=c,this.rawDestructor=d,this.baseClass=p,this.getActualType=y,this.upcast=T,this.downcast=A,this.pureVirtualFunctions=[]}var Ya=(s,o,c)=>{for(;o!==c;)o.upcast||gt(`Expected null or instance of ${c.name}, got an instance of ${o.name}`),s=o.upcast(s),o=o.baseClass;return s};function tm(s,o){if(o===null)return this.isReference&&gt(`null is not a valid ${this.name}`),0;o.$$||gt(`Cannot pass "${hr(o)}" as a ${this.name}`),o.$$.ptr||gt(`Cannot pass deleted object as a pointer of type ${this.name}`);var c=o.$$.ptrType.registeredClass,d=Ya(o.$$.ptr,c,this.registeredClass);return d}function nm(s,o){var c;if(o===null)return this.isReference&&gt(`null is not a valid ${this.name}`),this.isSmartPointer?(c=this.rawConstructor(),s!==null&&s.push(this.rawDestructor,c),c):0;(!o||!o.$$)&&gt(`Cannot pass "${hr(o)}" as a ${this.name}`),o.$$.ptr||gt(`Cannot pass deleted object as a pointer of type ${this.name}`),!this.isConst&&o.$$.ptrType.isConst&&gt(`Cannot convert argument of type ${o.$$.smartPtrType?o.$$.smartPtrType.name:o.$$.ptrType.name} to parameter type ${this.name}`);var d=o.$$.ptrType.registeredClass;if(c=Ya(o.$$.ptr,d,this.registeredClass),this.isSmartPointer)switch(o.$$.smartPtr===void 0&&gt("Passing raw pointer to smart pointer is illegal"),this.sharingPolicy){case 0:o.$$.smartPtrType===this?c=o.$$.smartPtr:gt(`Cannot convert argument of type ${o.$$.smartPtrType?o.$$.smartPtrType.name:o.$$.ptrType.name} to parameter type ${this.name}`);break;case 1:c=o.$$.smartPtr;break;case 2:if(o.$$.smartPtrType===this)c=o.$$.smartPtr;else{var p=o.clone();c=this.rawShare(c,jt.toHandle(()=>p.delete())),s!==null&&s.push(this.rawDestructor,c)}break;default:gt("Unsupporting sharing policy")}return c}function im(s,o){if(o===null)return this.isReference&&gt(`null is not a valid ${this.name}`),0;o.$$||gt(`Cannot pass "${hr(o)}" as a ${this.name}`),o.$$.ptr||gt(`Cannot pass deleted object as a pointer of type ${this.name}`),o.$$.ptrType.isConst&&gt(`Cannot convert argument of type ${o.$$.ptrType.name} to parameter type ${this.name}`);var c=o.$$.ptrType.registeredClass,d=Ya(o.$$.ptr,c,this.registeredClass);return d}function Za(s){return this.fromWireType(Oe[s>>2])}var rm=()=>{Object.assign(Ja.prototype,{getPointee(s){return this.rawGetPointee&&(s=this.rawGetPointee(s)),s},destructor(s){this.rawDestructor?.(s)},argPackAdvance:ai,readValueFromPointer:Za,fromWireType:Ru})};function Ja(s,o,c,d,p,y,T,A,O,$,Q){this.name=s,this.registeredClass=o,this.isReference=c,this.isConst=d,this.isSmartPointer=p,this.pointeeType=y,this.sharingPolicy=T,this.rawGetPointee=A,this.rawConstructor=O,this.rawShare=$,this.rawDestructor=Q,!p&&o.baseClass===void 0?d?(this.toWireType=tm,this.destructorFunction=null):(this.toWireType=im,this.destructorFunction=null):this.toWireType=nm}var Iu=(s,o,c)=>{t.hasOwnProperty(s)||Ha("Replacing nonexistent public symbol"),t[s].overloadTable!==void 0&&c!==void 0?t[s].overloadTable[c]=o:(t[s]=o,t[s].argCount=c)},Lu=[],ja,Me=s=>{var o=Lu[s];return o||(Lu[s]=o=ja.get(s)),w(ja.get(s)==o,"JavaScript-side Wasm function table mirror is out of date!"),o},oi=(s,o,c=!1)=>{w(!c,"Async bindings are only supported with JSPI."),s=bt(s);function d(){var y=Me(o);return y}var p=d();return typeof p!="function"&&gt(`unknown function pointer with signature ${s}: ${o}`),p};class sm extends Error{}var Du=s=>{var o=ju(s),c=bt(o);return Xn(o),c},ur=(s,o)=>{var c=[],d={};function p(y){if(!d[y]&&!Bt[y]){if(vn[y]){vn[y].forEach(p);return}c.push(y),d[y]=!0}}throw o.forEach(p),new sm(`${s}: `+c.map(Du).join([", "]))},Wn=(s,o,c)=>{s.forEach(A=>vn[A]=o);function d(A){var O=c(A);O.length!==s.length&&Ha("Mismatched type converter count");for(var $=0;$<s.length;++$)Un(s[$],O[$])}var p=new Array(o.length),y=[],T=0;o.forEach((A,O)=>{Bt.hasOwnProperty(A)?p[O]=Bt[A]:(y.push(A),Mt.hasOwnProperty(A)||(Mt[A]=[]),Mt[A].push(()=>{p[O]=Bt[A],++T,T===y.length&&d(p)}))}),y.length===0&&d(p)},am=(s,o,c,d,p,y,T,A,O,$,Q,re,ce)=>{Q=bt(Q),y=oi(p,y),A&&=oi(T,A),$&&=oi(O,$),ce=oi(re,ce);var he=Qp(Q);Cc(he,function(){ur(`Cannot construct ${Q} due to unbound types`,[d])}),Wn([s,o,c],d?[d]:[],ye=>{ye=ye[0];var $e,ht;d?($e=ye.registeredClass,ht=$e.instancePrototype):ht=qa.prototype;var ct=$a(Q,function(...Tt){if(Object.getPrototypeOf(this)!==Ft)throw new Gi(`Use 'new' to construct ${Q}`);if(yt.constructor_body===void 0)throw new Gi(`${Q} has no accessible constructor`);var ci=yt.constructor_body[Tt.length];if(ci===void 0)throw new Gi(`Tried to invoke ctor of ${Q} with invalid number of parameters (${Tt.length}) - expected (${Object.keys(yt.constructor_body).toString()}) parameters instead!`);return ci.apply(this,Tt)}),Ft=Object.create(ht,{constructor:{value:ct}});ct.prototype=Ft;var yt=new em(Q,ct,Ft,ce,$e,y,A,$);yt.baseClass&&(yt.baseClass.__derivedClasses??=[],yt.baseClass.__derivedClasses.push(yt));var ln=new Ja(Q,yt,!0,!1,!1),$t=new Ja(Q+"*",yt,!1,!1,!1),un=new Ja(Q+" const*",yt,!1,!0,!1);return Cu[s]={pointerType:$t,constPointerType:un},Iu(he,ct),[ln,$t,un]})},Rc=s=>{for(;s.length;){var o=s.pop(),c=s.pop();c(o)}};function Fu(s){for(var o=1;o<s.length;++o)if(s[o]!==null&&s[o].destructorFunction===void 0)return!0;return!1}function om(s,o,c,d,p){if(s<o||s>c){var y=o==c?o:`${o} to ${c}`;p(`function ${d} called with ${s} arguments, expected ${y}`)}}function lm(s,o,c,d){var p=Fu(s),y=s.length-2,T=[],A=["fn"];o&&A.push("thisWired");for(var O=0;O<y;++O)T.push(`arg${O}`),A.push(`arg${O}Wired`);T=T.join(","),A=A.join(",");var $=`return function (${T}) {
`;$+=`checkArgCount(arguments.length, minArgs, maxArgs, humanName, throwBindingError);
`,p&&($+=`var destructors = [];
`);var Q=p?"destructors":"null",re=["humanName","throwBindingError","invoker","fn","runDestructors","retType","classParam"];o&&($+=`var thisWired = classParam['toWireType'](${Q}, this);
`);for(var O=0;O<y;++O)$+=`var arg${O}Wired = argType${O}['toWireType'](${Q}, arg${O});
`,re.push(`argType${O}`);if($+=(c||d?"var rv = ":"")+`invoker(${A});
`,p)$+=`runDestructors(destructors);
`;else for(var O=o?1:2;O<s.length;++O){var ce=O===1?"thisWired":"arg"+(O-2)+"Wired";s[O].destructorFunction!==null&&($+=`${ce}_dtor(${ce});
`,re.push(`${ce}_dtor`))}return c&&($+=`var ret = retType['fromWireType'](rv);
return ret;
`),$+=`}
`,re.push("checkArgCount","minArgs","maxArgs"),$=`if (arguments.length !== ${re.length}){ throw new Error(humanName + "Expected ${re.length} closure arguments " + arguments.length + " given."); }
${$}`,[re,$]}function cm(s){for(var o=s.length-2,c=s.length-1;c>=2&&s[c].optional;--c)o--;return o}function Ka(s,o,c,d,p,y){var T=o.length;T<2&&gt("argTypes array size mismatch! Must at least get return value and 'this' types!"),w(!y,"Async bindings are only supported with JSPI.");for(var A=o[1]!==null&&c!==null,O=Fu(o),$=o[0].name!=="void",Q=T-2,re=cm(o),ce=[s,gt,d,p,Rc,o[0],o[1]],he=0;he<T-2;++he)ce.push(o[he+2]);if(!O)for(var he=A?1:2;he<o.length;++he)o[he].destructorFunction!==null&&ce.push(o[he].destructorFunction);ce.push(om,re,Q);let[ye,$e]=lm(o,A,$,y);var ht=new Function(...ye,$e)(...ce);return $a(s,ht)}var Qa=(s,o)=>{for(var c=[],d=0;d<s;d++)c.push(Oe[o+d*4>>2]);return c},Pc=s=>{s=s.trim();let o=s.indexOf("(");return o===-1?s:(w(s.endsWith(")"),"Parentheses for argument names should match."),s.slice(0,o))},hm=(s,o,c,d,p,y,T,A,O)=>{var $=Qa(c,d);o=bt(o),o=Pc(o),y=oi(p,y,A),Wn([],[s],Q=>{Q=Q[0];var re=`${Q.name}.${o}`;function ce(){ur(`Cannot call ${re} due to unbound types`,$)}o.startsWith("@@")&&(o=Symbol[o.substring(2)]);var he=Q.registeredClass.constructor;return he[o]===void 0?(ce.argCount=c-1,he[o]=ce):(Ac(he,o,re),he[o].overloadTable[c-1]=ce),Wn([],$,ye=>{var $e=[ye[0],null].concat(ye.slice(1)),ht=Ka(re,$e,null,y,T,A);if(he[o].overloadTable===void 0?(ht.argCount=c-1,he[o]=ht):he[o].overloadTable[c-1]=ht,Q.registeredClass.__derivedClasses)for(let ct of Q.registeredClass.__derivedClasses)ct.constructor.hasOwnProperty(o)||(ct.constructor[o]=ht);return[]}),[]})},um=(s,o,c,d,p,y)=>{w(o>0);var T=Qa(o,c);p=oi(d,p),Wn([],[s],A=>{A=A[0];var O=`constructor ${A.name}`;if(A.registeredClass.constructor_body===void 0&&(A.registeredClass.constructor_body=[]),A.registeredClass.constructor_body[o-1]!==void 0)throw new Gi(`Cannot register multiple constructors with identical number of parameters (${o-1}) for class '${A.name}'! Overload resolution is currently only performed using the parameter count, not actual type info!`);return A.registeredClass.constructor_body[o-1]=()=>{ur(`Cannot construct ${A.name} due to unbound types`,T)},Wn([],T,$=>($.splice(1,0,null),A.registeredClass.constructor_body[o-1]=Ka(O,$,null,p,y),[])),[]})},dm=(s,o,c,d,p,y,T,A,O,$)=>{var Q=Qa(c,d);o=bt(o),o=Pc(o),y=oi(p,y,O),Wn([],[s],re=>{re=re[0];var ce=`${re.name}.${o}`;o.startsWith("@@")&&(o=Symbol[o.substring(2)]),A&&re.registeredClass.pureVirtualFunctions.push(o);function he(){ur(`Cannot call ${ce} due to unbound types`,Q)}var ye=re.registeredClass.instancePrototype,$e=ye[o];return $e===void 0||$e.overloadTable===void 0&&$e.className!==re.name&&$e.argCount===c-2?(he.argCount=c-2,he.className=re.name,ye[o]=he):(Ac(ye,o,ce),ye[o].overloadTable[c-2]=he),Wn([],Q,ht=>{var ct=Ka(ce,ht,re,y,T,O);return ye[o].overloadTable===void 0?(ct.argCount=c-2,ye[o]=ct):ye[o].overloadTable[c-2]=ct,[]}),[]})},Nu=(s,o,c)=>(s instanceof Object||gt(`${c} with invalid "this": ${s}`),s instanceof o.registeredClass.constructor||gt(`${c} incompatible with "this" of type ${s.constructor.name}`),s.$$.ptr||gt(`cannot call emscripten binding method ${c} on deleted object`),Ya(s.$$.ptr,s.$$.ptrType.registeredClass,o.registeredClass)),fm=(s,o,c,d,p,y,T,A,O,$)=>{o=bt(o),p=oi(d,p),Wn([],[s],Q=>{Q=Q[0];var re=`${Q.name}.${o}`,ce={get(){ur(`Cannot access ${re} due to unbound types`,[c,T])},enumerable:!0,configurable:!0};return O?ce.set=()=>ur(`Cannot access ${re} due to unbound types`,[c,T]):ce.set=he=>gt(re+" is a read-only property"),Object.defineProperty(Q.registeredClass.instancePrototype,o,ce),Wn([],O?[c,T]:[c],he=>{var ye=he[0],$e={get(){var ct=Nu(this,Q,re+" getter");return ye.fromWireType(p(y,ct))},enumerable:!0};if(O){O=oi(A,O);var ht=he[1];$e.set=function(ct){var Ft=Nu(this,Q,re+" setter"),yt=[];O($,Ft,ht.toWireType(yt,ct)),Rc(yt)}}return Object.defineProperty(Q.registeredClass.instancePrototype,o,$e),[]}),[]})},pm=(s,o,c)=>{s=bt(s),Wn([],[o],d=>(d=d[0],t[s]=d.fromWireType(c),[]))},Uu=[],li=[0,1,,1,null,1,!0,1,!1,1],Ic=s=>{s>9&&--li[s+1]===0&&(w(li[s]!==void 0,"Decref for unallocated handle."),li[s]=void 0,Uu.push(s))},jt={toValue:s=>(s||gt(`Cannot use deleted val. handle = ${s}`),w(s===2||li[s]!==void 0&&s%2===0,`invalid handle: ${s}`),li[s]),toHandle:s=>{switch(s){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:{let o=Uu.pop()||li.length;return li[o]=s,li[o+1]=1,o}}}},Ou={name:"emscripten::val",fromWireType:s=>{var o=jt.toValue(s);return Ic(s),o},toWireType:(s,o)=>jt.toHandle(o),argPackAdvance:ai,readValueFromPointer:Za,destructorFunction:null},Bu=s=>Un(s,Ou),mm=(s,o,c)=>{switch(o){case 1:return c?function(d){return this.fromWireType(ke[d])}:function(d){return this.fromWireType(Ee[d])};case 2:return c?function(d){return this.fromWireType(Je[d>>1])}:function(d){return this.fromWireType(It[d>>1])};case 4:return c?function(d){return this.fromWireType(ge[d>>2])}:function(d){return this.fromWireType(Oe[d>>2])};default:throw new TypeError(`invalid integer width (${o}): ${s}`)}},gm=(s,o,c,d)=>{o=bt(o);function p(){}p.values={},Un(s,{name:o,constructor:p,fromWireType:function(y){return this.constructor.values[y]},toWireType:(y,T)=>T.value,argPackAdvance:ai,readValueFromPointer:mm(o,c,d),destructorFunction:null}),Cc(o,p)},Us=(s,o)=>{var c=Bt[s];return c===void 0&&gt(`${o} has unknown type ${Du(s)}`),c},_m=(s,o,c)=>{var d=Us(s,"enum");o=bt(o);var p=d.constructor,y=Object.create(d.constructor.prototype,{value:{value:c},constructor:{value:$a(`${d.name}_${o}`,function(){})}});p.values[c]=y,p[o]=y},vm=(s,o)=>{switch(o){case 4:return function(c){return this.fromWireType(Ut[c>>2])};case 8:return function(c){return this.fromWireType(dt[c>>3])};default:throw new TypeError(`invalid float width (${o}): ${s}`)}},ym=(s,o,c)=>{o=bt(o),Un(s,{name:o,fromWireType:d=>d,toWireType:(d,p)=>{if(typeof p!="number"&&typeof p!="boolean")throw new TypeError(`Cannot convert ${hr(p)} to ${this.name}`);return p},argPackAdvance:ai,readValueFromPointer:vm(o,c),destructorFunction:null})},xm=(s,o,c,d,p,y,T,A)=>{var O=Qa(o,c);s=bt(s),s=Pc(s),p=oi(d,p,T),Cc(s,function(){ur(`Cannot call ${s} due to unbound types`,O)},o-1),Wn([],O,$=>{var Q=[$[0],null].concat($.slice(1));return Iu(s,Ka(s,Q,null,p,y,T),o-1),[]})},Sm=(s,o,c,d,p)=>{o=bt(o);let y=d===0,T=O=>O;if(y){var A=32-8*c;T=O=>O<<A>>>A,p=T(p)}Un(s,{name:o,fromWireType:T,toWireType:(O,$)=>{if(typeof $!="number"&&typeof $!="boolean")throw new TypeError(`Cannot convert "${hr($)}" to ${o}`);return wu(o,$,d,p),$},argPackAdvance:ai,readValueFromPointer:bu(o,c,d!==0),destructorFunction:null})},Mm=(s,o,c)=>{var d=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array,BigInt64Array,BigUint64Array],p=d[o];function y(T){var A=Oe[T>>2],O=Oe[T+4>>2];return new p(ke.buffer,O,A)}c=bt(c),Un(s,{name:c,fromWireType:y,argPackAdvance:ai,readValueFromPointer:y},{ignoreDuplicateRegistrations:!0})},bm=Object.assign({optional:!0},Ou),wm=(s,o)=>{Un(s,bm)},dr=(s,o,c)=>(w(typeof c=="number","stringToUTF8(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"),Fs(s,Ee,o,c)),Em=(s,o)=>{o=bt(o);var c=!0;Un(s,{name:o,fromWireType(d){var p=Oe[d>>2],y=d+4,T;if(c)for(var A=y,O=0;O<=p;++O){var $=y+O;if(O==p||Ee[$]==0){var Q=$-A,re=et(A,Q);T===void 0?T=re:(T+="\0",T+=re),A=$+1}}else{for(var ce=new Array(p),O=0;O<p;++O)ce[O]=String.fromCharCode(Ee[y+O]);T=ce.join("")}return Xn(d),T},toWireType(d,p){p instanceof ArrayBuffer&&(p=new Uint8Array(p));var y,T=typeof p=="string";T||ArrayBuffer.isView(p)&&p.BYTES_PER_ELEMENT==1||gt("Cannot pass non-string to std::string"),c&&T?y=Vi(p):y=p.length;var A=Nc(4+y+1),O=A+4;if(Oe[A>>2]=y,T)if(c)dr(p,O,y+1);else for(var $=0;$<y;++$){var Q=p.charCodeAt($);Q>255&&(Xn(A),gt("String has UTF-16 code units that do not fit in 8 bits")),Ee[O+$]=Q}else Ee.set(p,O);return d!==null&&d.push(Xn,A),A},argPackAdvance:ai,readValueFromPointer:Za,destructorFunction(d){Xn(d)}})},ku=typeof TextDecoder<"u"?new TextDecoder("utf-16le"):void 0,Tm=(s,o)=>{w(s%2==0,"Pointer passed to UTF16ToString must be aligned to two bytes!");for(var c=s>>1,d=c+o/2,p=c;!(p>=d)&&It[p];)++p;if(p-c>16&&ku)return ku.decode(It.subarray(c,p));for(var y="",T=c;!(T>=d);++T){var A=It[T];if(A==0)break;y+=String.fromCharCode(A)}return y},Am=(s,o,c)=>{if(w(o%2==0,"Pointer passed to stringToUTF16 must be aligned to two bytes!"),w(typeof c=="number","stringToUTF16(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"),c??=2147483647,c<2)return 0;c-=2;for(var d=o,p=c<s.length*2?c/2:s.length,y=0;y<p;++y){var T=s.charCodeAt(y);Je[o>>1]=T,o+=2}return Je[o>>1]=0,o-d},Cm=s=>s.length*2,Rm=(s,o)=>{w(s%4==0,"Pointer passed to UTF32ToString must be aligned to four bytes!");for(var c="",d=0;!(d>=o/4);d++){var p=ge[s+d*4>>2];if(!p)break;c+=String.fromCodePoint(p)}return c},Pm=(s,o,c)=>{if(w(o%4==0,"Pointer passed to stringToUTF32 must be aligned to four bytes!"),w(typeof c=="number","stringToUTF32(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"),c??=2147483647,c<4)return 0;for(var d=o,p=d+c-4,y=0;y<s.length;++y){var T=s.codePointAt(y);if(T>65535&&y++,ge[o>>2]=T,o+=4,o+4>p)break}return ge[o>>2]=0,o-d},Im=s=>{for(var o=0,c=0;c<s.length;++c){var d=s.codePointAt(c);d>65535&&c++,o+=4}return o},Lm=(s,o,c)=>{c=bt(c);var d,p,y,T;o===2?(d=Tm,p=Am,T=Cm,y=A=>It[A>>1]):o===4&&(d=Rm,p=Pm,T=Im,y=A=>Oe[A>>2]),Un(s,{name:c,fromWireType:A=>{for(var O=Oe[A>>2],$,Q=A+4,re=0;re<=O;++re){var ce=A+4+re*o;if(re==O||y(ce)==0){var he=ce-Q,ye=d(Q,he);$===void 0?$=ye:($+="\0",$+=ye),Q=ce+o}}return Xn(A),$},toWireType:(A,O)=>{typeof O!="string"&&gt(`Cannot pass non-string to C++ string type ${c}`);var $=T(O),Q=Nc(4+$+o);return Oe[Q>>2]=$/o,p(O,Q+4,$+o),A!==null&&A.push(Xn,Q),Q},argPackAdvance:ai,readValueFromPointer:Za,destructorFunction(A){Xn(A)}})},Dm=(s,o)=>{Bu(s)},Fm=(s,o)=>{o=bt(o),Un(s,{isVoid:!0,name:o,argPackAdvance:0,fromWireType:()=>{},toWireType:(c,d)=>{}})},Nm=()=>{throw new W},zu=(s,o,c)=>{var d=[],p=s.toWireType(d,c);return d.length&&(Oe[o>>2]=jt.toHandle(d)),p},Um=(s,o,c)=>(s=jt.toValue(s),o=Us(o,"emval::as"),zu(o,c,s)),Om=(s,o)=>(s=jt.toValue(s),o=Us(o,"emval::as"),o.toWireType(null,s)),eo=[],Bm=(s,o,c,d)=>(s=eo[s],o=jt.toValue(o),s(null,o,c,d)),km={},Lc=s=>{var o=km[s];return o===void 0?bt(s):o},zm=(s,o,c,d,p)=>(s=eo[s],o=jt.toValue(o),c=Lc(c),s(o,o[c],d,p)),Vu=()=>globalThis,Vm=s=>s===0?jt.toHandle(Vu()):(s=Lc(s),jt.toHandle(Vu()[s])),Gm=s=>{var o=eo.length;return eo.push(s),o},Hm=(s,o)=>{for(var c=new Array(s),d=0;d<s;++d)c[d]=Us(Oe[o+d*4>>2],`parameter ${d}`);return c},Wm=(s,o,c)=>{var d=Hm(s,o),p=d.shift();s--;var y=`return function (obj, func, destructorsRef, args) {
`,T=0,A=[];c===0&&A.push("obj");for(var O=["retType"],$=[p],Q=0;Q<s;++Q)A.push(`arg${Q}`),O.push(`argType${Q}`),$.push(d[Q]),y+=`  var arg${Q} = argType${Q}.readValueFromPointer(args${T?"+"+T:""});
`,T+=d[Q].argPackAdvance;var re=c===1?"new func":"func.call";y+=`  var rv = ${re}(${A.join(", ")});
`,p.isVoid||(O.push("emval_returnValue"),$.push(zu),y+=`  return emval_returnValue(retType, destructorsRef, rv);
`),y+=`};
`;var ce=new Function(...O,y)(...$),he=`methodCaller<(${d.map(ye=>ye.name).join(", ")}) => ${p.name}>`;return Gm($a(he,ce))},Xm=(s,o)=>(s=jt.toValue(s),o=jt.toValue(o),jt.toHandle(s[o])),qm=s=>{s>9&&(li[s+1]+=1)},$m=s=>(s=jt.toValue(s),typeof s=="number"),Ym=s=>(s=jt.toValue(s),typeof s=="string"),Zm=()=>jt.toHandle([]),Jm=s=>jt.toHandle(Lc(s)),jm=s=>{var o=jt.toValue(s);Rc(o),Ic(s)},Km=(s,o)=>{s=Us(s,"_emval_take_value");var c=s.readValueFromPointer(o);return jt.toHandle(c)},Qm=s=>{throw s=jt.toValue(s),s},eg=s=>s%4===0&&(s%100!==0||s%400===0),tg=[0,31,60,91,121,152,182,213,244,274,305,335],ng=[0,31,59,90,120,151,181,212,243,273,304,334],Gu=s=>{var o=eg(s.getFullYear()),c=o?tg:ng,d=c[s.getMonth()]+s.getDate()-1;return d},ig=9007199254740992,rg=-9007199254740992,Dc=s=>s<rg||s>ig?NaN:Number(s);function sg(s,o){s=Dc(s);var c=new Date(s*1e3);ge[o>>2]=c.getSeconds(),ge[o+4>>2]=c.getMinutes(),ge[o+8>>2]=c.getHours(),ge[o+12>>2]=c.getDate(),ge[o+16>>2]=c.getMonth(),ge[o+20>>2]=c.getFullYear()-1900,ge[o+24>>2]=c.getDay();var d=Gu(c)|0;ge[o+28>>2]=d,ge[o+36>>2]=-(c.getTimezoneOffset()*60);var p=new Date(c.getFullYear(),0,1),y=new Date(c.getFullYear(),6,1).getTimezoneOffset(),T=p.getTimezoneOffset(),A=(y!=T&&c.getTimezoneOffset()==Math.min(T,y))|0;ge[o+32>>2]=A}var ag=function(s){var o=(()=>{var c=new Date(ge[s+20>>2]+1900,ge[s+16>>2],ge[s+12>>2],ge[s+8>>2],ge[s+4>>2],ge[s>>2],0),d=ge[s+32>>2],p=c.getTimezoneOffset(),y=new Date(c.getFullYear(),0,1),T=new Date(c.getFullYear(),6,1).getTimezoneOffset(),A=y.getTimezoneOffset(),O=Math.min(A,T);if(d<0)ge[s+32>>2]=+(T!=A&&O==p);else if(d>0!=(O==p)){var $=Math.max(A,T),Q=d>0?O:$;c.setTime(c.getTime()+(Q-p)*6e4)}ge[s+24>>2]=c.getDay();var re=Gu(c)|0;ge[s+28>>2]=re,ge[s>>2]=c.getSeconds(),ge[s+4>>2]=c.getMinutes(),ge[s+8>>2]=c.getHours(),ge[s+12>>2]=c.getDate(),ge[s+16>>2]=c.getMonth(),ge[s+20>>2]=c.getYear();var ce=c.getTime();return isNaN(ce)?-1:ce/1e3})();return BigInt(o)},og=(s,o,c,d)=>{var p=new Date().getFullYear(),y=new Date(p,0,1),T=new Date(p,6,1),A=y.getTimezoneOffset(),O=T.getTimezoneOffset(),$=Math.max(A,O);Oe[s>>2]=$*60,ge[o>>2]=+(A!=O);var Q=he=>{var ye=he>=0?"-":"+",$e=Math.abs(he),ht=String(Math.floor($e/60)).padStart(2,"0"),ct=String($e%60).padStart(2,"0");return`UTC${ye}${ht}${ct}`},re=Q(A),ce=Q(O);w(re),w(ce),w(Vi(re)<=16,`timezone name truncated to fit in TZNAME_MAX (${re})`),w(Vi(ce)<=16,`timezone name truncated to fit in TZNAME_MAX (${ce})`),O<A?(dr(re,c,17),dr(ce,d,17)):(dr(re,d,17),dr(ce,c,17))},Hu=()=>performance.now(),Wu=()=>Date.now(),lg=1,cg=s=>s>=0&&s<=3;function hg(s,o,c){if(o=Dc(o),!cg(s))return 28;var d;if(s===0)d=Wu();else if(lg)d=Hu();else return 52;var p=Math.round(d*1e3*1e3);return Lt[c>>3]=BigInt(p),0}var to=[],ug=(s,o)=>{w(Array.isArray(to)),w(o%16==0),to.length=0;for(var c;c=Ee[s++];){var d=String.fromCharCode(c),p=["d","f","i","p"];p.push("j"),w(p.includes(d),`Invalid character ${c}("${d}") in readEmAsmArgs! Use only [${p}], and do not specify "v" for void return argument.`);var y=c!=105;y&=c!=112,o+=y&&o%8?4:0,to.push(c==112?Oe[o>>2]:c==106?Lt[o>>3]:c==105?ge[o>>2]:dt[o>>3]),o+=y?8:4}return to},dg=(s,o,c)=>{var d=ug(o,c);return w(Ju.hasOwnProperty(s),`No EM_ASM constant found at address ${s}.  The loaded WebAssembly file is likely out of sync with the generated JavaScript.`),Ju[s](...d)},fg=(s,o,c)=>dg(s,o,c),Xu=()=>2147483648,pg=()=>Xu(),mg=(s,o)=>(w(o,"alignment argument is required"),Math.ceil(s/o)*o),gg=s=>{var o=Be.buffer,c=(s-o.byteLength+65535)/65536|0;try{return Be.grow(c),Ot(),1}catch(d){D(`growMemory: Attempted to grow heap from ${o.byteLength} bytes to ${s} bytes, but got error: ${d}`)}},_g=s=>{var o=Ee.length;s>>>=0,w(s>o);var c=Xu();if(s>c)return D(`Cannot enlarge memory, requested ${s} bytes, but the limit is ${c} bytes!`),!1;for(var d=1;d<=4;d*=2){var p=o*(1+.2/d);p=Math.min(p,s+100663296);var y=Math.min(c,mg(Math.max(s,p),65536)),T=gg(y);if(T)return!0}return D(`Failed to grow the heap from ${o} bytes to ${y} bytes, not enough memory!`),!1},Fc={},vg=()=>f||"./this.program",Os=()=>{if(!Os.strings){var s=(typeof navigator=="object"&&navigator.language||"C").replace("-","_")+".UTF-8",o={USER:"web_user",LOGNAME:"web_user",PATH:"/",PWD:"/",HOME:"/home/web_user",LANG:s,_:vg()};for(var c in Fc)Fc[c]===void 0?delete o[c]:o[c]=Fc[c];var d=[];for(var c in o)d.push(`${c}=${o[c]}`);Os.strings=d}return Os.strings},yg=(s,o)=>{var c=0,d=0;for(var p of Os()){var y=o+c;Oe[s+d>>2]=y,c+=dr(p,y,1/0)+1,d+=4}return 0},xg=(s,o)=>{var c=Os();Oe[s>>2]=c.length;var d=0;for(var p of c)d+=Vi(p)+1;return Oe[o>>2]=d,0},qu=0,$u=()=>ae||qu>0,Sg=s=>{v=s,$u()||(t.onExit?.(s),L=!0),m(s,new Pe(s))},Mg=(s,o)=>{if(v=s,H0(),$u()&&!o){var c=`program exited (with status: ${s}), but keepRuntimeAlive() is set (counter=${qu}) due to an async operation, so halting execution but not exiting the runtime or preventing further async execution (you can use emscripten_force_exit, if you want to force a true shutdown)`;De?.(c),D(c)}Sg(s)},bg=Mg;function wg(s){try{var o=Ke.getStreamFromFD(s);return E.close(o),0}catch(c){if(typeof E>"u"||c.name!=="ErrnoError")throw c;return c.errno}}var Eg=(s,o,c,d)=>{for(var p=0,y=0;y<c;y++){var T=Oe[o>>2],A=Oe[o+4>>2];o+=8;var O=E.read(s,ke,T,A,d);if(O<0)return-1;if(p+=O,O<A)break;typeof d<"u"&&(d+=O)}return p};function Tg(s,o,c,d){try{var p=Ke.getStreamFromFD(s),y=Eg(p,o,c);return Oe[d>>2]=y,0}catch(T){if(typeof E>"u"||T.name!=="ErrnoError")throw T;return T.errno}}function Ag(s,o,c,d){o=Dc(o);try{if(isNaN(o))return 61;var p=Ke.getStreamFromFD(s);return E.llseek(p,o,c),Lt[d>>3]=BigInt(p.position),p.getdents&&o===0&&c===0&&(p.getdents=null),0}catch(y){if(typeof E>"u"||y.name!=="ErrnoError")throw y;return y.errno}}var Cg=(s,o,c,d)=>{for(var p=0,y=0;y<c;y++){var T=Oe[o>>2],A=Oe[o+4>>2];o+=8;var O=E.write(s,ke,T,A,d);if(O<0)return-1;if(p+=O,O<A)break;typeof d<"u"&&(d+=O)}return p};function Rg(s,o,c,d){try{var p=Ke.getStreamFromFD(s),y=Cg(p,o,c);return Oe[d>>2]=y,0}catch(T){if(typeof E>"u"||T.name!=="ErrnoError")throw T;return T.errno}}var Pg=s=>s,Ig=s=>{var o=t["_"+s];return w(o,"Cannot call unknown function "+s+", make sure it is exported"),o},Lg=(s,o)=>{w(s.length>=0,"writeArrayToMemory array must have a length (should be an array or typed array)"),ke.set(s,o)},no=s=>nd(s),Dg=s=>{var o=Vi(s)+1,c=no(o);return dr(s,c,o),c},Yu=(s,o,c,d,p)=>{var y={string:ye=>{var $e=0;return ye!=null&&ye!==0&&($e=Dg(ye)),$e},array:ye=>{var $e=no(ye.length);return Lg(ye,$e),$e}};function T(ye){return o==="string"?et(ye):o==="boolean"?!!ye:ye}var A=Ig(s),O=[],$=0;if(w(o!=="array",'Return type should not be "array".'),d)for(var Q=0;Q<d.length;Q++){var re=y[c[Q]];re?($===0&&($=J()),O[Q]=re(d[Q])):O[Q]=d[Q]}var ce=A(...O);function he(ye){return $!==0&&Y($),T(ye)}return ce=he(ce),ce},Fg=(s,o,c,d)=>(...p)=>Yu(s,o,c,p,d),Ng=(...s)=>E.createPath(...s),Ug=(...s)=>E.unlink(...s),Og=(...s)=>E.createLazyFile(...s),Bg=(...s)=>E.createDevice(...s),kg=s=>io(s),zg=s=>Bc(s),Vg=s=>{var o=J(),c=no(4),d=no(4);rd(s,c,d);var p=Oe[c>>2],y=Oe[d>>2],T=et(p);Xn(p);var A;return y&&(A=et(y),Xn(y)),Y(o),[T,A]},Zu=s=>Vg(s);E.createPreloadedFile=tt,E.staticInit(),Jp(),rm(),w(li.length===10),t.noExitRuntime&&(ae=t.noExitRuntime),t.preloadPlugins&&(Fe=t.preloadPlugins),t.print&&(F=t.print),t.printErr&&(D=t.printErr),t.wasmBinary&&(B=t.wasmBinary),Wg(),t.arguments&&(u=t.arguments),t.thisProgram&&(f=t.thisProgram),w(typeof t.memoryInitializerPrefixURL>"u","Module.memoryInitializerPrefixURL option was removed, use Module.locateFile instead"),w(typeof t.pthreadMainPrefixURL>"u","Module.pthreadMainPrefixURL option was removed, use Module.locateFile instead"),w(typeof t.cdInitializerPrefixURL>"u","Module.cdInitializerPrefixURL option was removed, use Module.locateFile instead"),w(typeof t.filePackagePrefixURL>"u","Module.filePackagePrefixURL option was removed, use Module.locateFile instead"),w(typeof t.read>"u","Module.read option was removed"),w(typeof t.readAsync>"u","Module.readAsync option was removed (modify readAsync in JS)"),w(typeof t.readBinary>"u","Module.readBinary option was removed (modify readBinary in JS)"),w(typeof t.setWindowTitle>"u","Module.setWindowTitle option was removed (modify emscripten_set_window_title in JS)"),w(typeof t.TOTAL_MEMORY>"u","Module.TOTAL_MEMORY has been renamed Module.INITIAL_MEMORY"),w(typeof t.ENVIRONMENT>"u","Module.ENVIRONMENT has been deprecated. To force the environment, use the ENVIRONMENT compile-time option (for example, -sENVIRONMENT=web or -sENVIRONMENT=node)"),w(typeof t.STACK_SIZE>"u","STACK_SIZE can no longer be set at runtime.  Use -sSTACK_SIZE at link time"),w(typeof t.wasmMemory>"u","Use of `wasmMemory` detected.  Use -sIMPORTED_MEMORY to define wasmMemory externally"),w(typeof t.INITIAL_MEMORY>"u","Detected runtime INITIAL_MEMORY setting.  Use -sIMPORTED_MEMORY to define wasmMemory dynamically"),t.addRunDependency=Dt,t.removeRunDependency=Rt,t.ccall=Yu,t.cwrap=Fg,t.FS_createPreloadedFile=tt,t.FS_unlink=Ug,t.FS_createPath=Ng,t.FS_createDevice=Bg,t.FS=E,t.FS_createDataFile=He,t.FS_createLazyFile=Og,t.MEMFS=X;var Gg=["writeI53ToI64","writeI53ToI64Clamped","writeI53ToI64Signaling","writeI53ToU64Clamped","writeI53ToU64Signaling","readI53FromI64","readI53FromU64","convertI32PairToI53","convertI32PairToI53Checked","convertU32PairToI53","getTempRet0","zeroMemory","withStackSave","inetPton4","inetNtop4","inetPton6","inetNtop6","readSockaddr","writeSockaddr","emscriptenLog","runMainThreadEmAsm","jstoi_q","autoResumeAudioContext","getDynCaller","dynCall","handleException","runtimeKeepalivePush","runtimeKeepalivePop","callUserCallback","maybeExit","asmjsMangle","HandleAllocator","getNativeTypeSize","addOnInit","addOnPostCtor","addOnPreMain","addOnExit","STACK_SIZE","STACK_ALIGN","POINTER_SIZE","ASSERTIONS","uleb128Encode","sigToWasmTypes","generateFuncType","convertJsFunctionToWasm","getEmptyTableSlot","updateTableMap","getFunctionAddress","addFunction","removeFunction","reallyNegative","unSign","strLen","reSign","formatString","intArrayToString","stringToAscii","stringToNewUTF8","registerKeyEventCallback","maybeCStringToJsString","findEventTarget","getBoundingClientRect","fillMouseEventData","registerMouseEventCallback","registerWheelEventCallback","registerUiEventCallback","registerFocusEventCallback","fillDeviceOrientationEventData","registerDeviceOrientationEventCallback","fillDeviceMotionEventData","registerDeviceMotionEventCallback","screenOrientation","fillOrientationChangeEventData","registerOrientationChangeEventCallback","fillFullscreenChangeEventData","registerFullscreenChangeEventCallback","JSEvents_requestFullscreen","JSEvents_resizeCanvasForFullscreen","registerRestoreOldStyle","hideEverythingExceptGivenElement","restoreHiddenElements","setLetterbox","softFullscreenResizeWebGLRenderTarget","doRequestFullscreen","fillPointerlockChangeEventData","registerPointerlockChangeEventCallback","registerPointerlockErrorEventCallback","requestPointerLock","fillVisibilityChangeEventData","registerVisibilityChangeEventCallback","registerTouchEventCallback","fillGamepadEventData","registerGamepadEventCallback","registerBeforeUnloadEventCallback","fillBatteryEventData","battery","registerBatteryEventCallback","setCanvasElementSize","getCanvasElementSize","jsStackTrace","getCallstack","convertPCtoSourceLocation","wasiRightsToMuslOFlags","wasiOFlagsToMuslOFlags","safeSetTimeout","setImmediateWrapped","safeRequestAnimationFrame","clearImmediateWrapped","registerPostMainLoop","registerPreMainLoop","getPromise","makePromise","idsToPromises","makePromiseCallback","Browser_asyncPrepareDataCounter","arraySum","addDays","getSocketFromFD","getSocketAddress","FS_mkdirTree","_setNetworkCallback","heapObjectForWebGLType","toTypedArrayIndex","webgl_enable_ANGLE_instanced_arrays","webgl_enable_OES_vertex_array_object","webgl_enable_WEBGL_draw_buffers","webgl_enable_WEBGL_multi_draw","webgl_enable_EXT_polygon_offset_clamp","webgl_enable_EXT_clip_control","webgl_enable_WEBGL_polygon_mode","emscriptenWebGLGet","computeUnpackAlignedImageSize","colorChannelsInGlTextureFormat","emscriptenWebGLGetTexPixelData","emscriptenWebGLGetUniform","webglGetUniformLocation","webglPrepareUniformLocationsBeforeFirstUse","webglGetLeftBracePos","emscriptenWebGLGetVertexAttrib","__glGetActiveAttribOrUniform","writeGLArray","registerWebGlEventCallback","runAndAbortIfError","ALLOC_NORMAL","ALLOC_STACK","allocate","writeStringToMemory","writeAsciiToMemory","demangle","stackTrace","getFunctionArgsName","createJsInvokerSignature","PureVirtualError","registerInheritedInstance","unregisterInheritedInstance","getInheritedInstanceCount","getLiveInheritedInstances","setDelayFunction","count_emval_handles"];Gg.forEach(Ge);var Hg=["run","out","err","callMain","abort","wasmMemory","wasmExports","HEAPF32","HEAPF64","HEAP8","HEAPU8","HEAP16","HEAPU16","HEAP32","HEAPU32","HEAP64","HEAPU64","writeStackCookie","checkStackCookie","INT53_MAX","INT53_MIN","bigintToI53Checked","stackSave","stackRestore","stackAlloc","setTempRet0","ptrToString","exitJS","getHeapMax","growMemory","ENV","ERRNO_CODES","strError","DNS","Protocols","Sockets","timers","warnOnce","readEmAsmArgsArray","readEmAsmArgs","runEmAsmFunction","getExecutableName","keepRuntimeAlive","asyncLoad","alignMemory","mmapAlloc","wasmTable","getUniqueRunDependency","noExitRuntime","addOnPreRun","addOnPostRun","freeTableIndexes","functionsInTableMap","setValue","getValue","PATH","PATH_FS","UTF8Decoder","UTF8ArrayToString","UTF8ToString","stringToUTF8Array","stringToUTF8","lengthBytesUTF8","intArrayFromString","AsciiToString","UTF16Decoder","UTF16ToString","stringToUTF16","lengthBytesUTF16","UTF32ToString","stringToUTF32","lengthBytesUTF32","stringToUTF8OnStack","writeArrayToMemory","JSEvents","specialHTMLTargets","findCanvasEventTarget","currentFullscreenStrategy","restoreOldWindowedStyle","UNWIND_CACHE","ExitStatus","getEnvStrings","checkWasiClock","doReadv","doWritev","initRandomFill","randomFill","emSetImmediate","emClearImmediate_deps","emClearImmediate","promiseMap","uncaughtExceptionCount","exceptionLast","exceptionCaught","ExceptionInfo","findMatchingCatch","getExceptionMessageCommon","Browser","requestFullscreen","requestFullScreen","setCanvasSize","getUserMedia","createContext","getPreloadedImageData__data","wget","MONTH_DAYS_REGULAR","MONTH_DAYS_LEAP","MONTH_DAYS_REGULAR_CUMULATIVE","MONTH_DAYS_LEAP_CUMULATIVE","isLeapYear","ydayFromDate","SYSCALLS","preloadPlugins","FS_modeStringToFlags","FS_getMode","FS_stdin_getChar_buffer","FS_stdin_getChar","FS_readFile","FS_root","FS_mounts","FS_devices","FS_streams","FS_nextInode","FS_nameTable","FS_currentPath","FS_initialized","FS_ignorePermissions","FS_filesystems","FS_syncFSRequests","FS_readFiles","FS_lookupPath","FS_getPath","FS_hashName","FS_hashAddNode","FS_hashRemoveNode","FS_lookupNode","FS_createNode","FS_destroyNode","FS_isRoot","FS_isMountpoint","FS_isFile","FS_isDir","FS_isLink","FS_isChrdev","FS_isBlkdev","FS_isFIFO","FS_isSocket","FS_flagsToPermissionString","FS_nodePermissions","FS_mayLookup","FS_mayCreate","FS_mayDelete","FS_mayOpen","FS_checkOpExists","FS_nextfd","FS_getStreamChecked","FS_getStream","FS_createStream","FS_closeStream","FS_dupStream","FS_doSetAttr","FS_chrdev_stream_ops","FS_major","FS_minor","FS_makedev","FS_registerDevice","FS_getDevice","FS_getMounts","FS_syncfs","FS_mount","FS_unmount","FS_lookup","FS_mknod","FS_statfs","FS_statfsStream","FS_statfsNode","FS_create","FS_mkdir","FS_mkdev","FS_symlink","FS_rename","FS_rmdir","FS_readdir","FS_readlink","FS_stat","FS_fstat","FS_lstat","FS_doChmod","FS_chmod","FS_lchmod","FS_fchmod","FS_doChown","FS_chown","FS_lchown","FS_fchown","FS_doTruncate","FS_truncate","FS_ftruncate","FS_utime","FS_open","FS_close","FS_isClosed","FS_llseek","FS_read","FS_write","FS_mmap","FS_msync","FS_ioctl","FS_writeFile","FS_cwd","FS_chdir","FS_createDefaultDirectories","FS_createDefaultDevices","FS_createSpecialDirectories","FS_createStandardStreams","FS_staticInit","FS_init","FS_quit","FS_findObject","FS_analyzePath","FS_createFile","FS_forceLoadFile","FS_absolutePath","FS_createFolder","FS_createLink","FS_joinPath","FS_mmapAlloc","FS_standardizePath","TTY","PIPEFS","SOCKFS","tempFixedLengthArray","miniTempWebGLFloatBuffers","miniTempWebGLIntBuffers","GL","AL","GLUT","EGL","GLEW","IDBStore","SDL","SDL_gfx","allocateUTF8","allocateUTF8OnStack","print","printErr","jstoi_s","InternalError","BindingError","throwInternalError","throwBindingError","registeredTypes","awaitingDependencies","typeDependencies","tupleRegistrations","structRegistrations","sharedRegisterType","whenDependentTypesAreResolved","getTypeName","getFunctionName","heap32VectorToArray","requireRegisteredType","usesDestructorStack","checkArgCount","getRequiredArgCount","createJsInvoker","UnboundTypeError","GenericWireTypeSize","EmValType","EmValOptionalType","throwUnboundTypeError","ensureOverloadTable","exposePublicSymbol","replacePublicSymbol","createNamedFunction","embindRepr","registeredInstances","getBasestPointer","getInheritedInstance","registeredPointers","registerType","integerReadValueFromPointer","enumReadValueFromPointer","floatReadValueFromPointer","assertIntegerRange","readPointer","runDestructors","craftInvokerFunction","embind__requireFunction","genericPointerToWireType","constNoSmartPtrRawPointerToWireType","nonConstNoSmartPtrRawPointerToWireType","init_RegisteredPointer","RegisteredPointer","RegisteredPointer_fromWireType","runDestructor","releaseClassHandle","finalizationRegistry","detachFinalizer_deps","detachFinalizer","attachFinalizer","makeClassHandle","init_ClassHandle","ClassHandle","throwInstanceAlreadyDeleted","deletionQueue","flushPendingDeletes","delayFunction","RegisteredClass","shallowCopyInternalPointer","downcastPointer","upcastPointer","validateThis","char_0","char_9","makeLegalFunctionName","emval_freelist","emval_handles","emval_symbols","getStringOrSymbol","Emval","emval_get_global","emval_returnValue","emval_lookupTypes","emval_methodCallers","emval_addMethodCaller"];Hg.forEach(ut),t.incrementExceptionRefcount=kg,t.decrementExceptionRefcount=zg,t.getExceptionMessage=Zu;function Wg(){pe("fetchSettings")}var Ju={704648:()=>{typeof t<"u"&&"mjDISABLESTRING mjENABLESTRING mjFRAMESTRING mjLABELSTRING mjRNDSTRING mjTIMERSTRING mjVISSTRING".split(" ").forEach(function(s){Object.defineProperty(t,s,{get:function(){return t["get_"+s]()},set:function(o){},enumerable:!0,configurable:!0})})}},ju=j("___getTypeName"),Nc=j("_malloc"),Xg=j("___cxa_free_exception"),Uc=j("_fflush"),Xn=j("_free"),Oc=j("_emscripten_stack_get_end"),qg=j("_emscripten_stack_get_base"),Ku=j("_strerror"),Se=j("_setThrew"),Qu=j("__emscripten_tempret_set"),ed=j("_emscripten_stack_init"),$g=j("_emscripten_stack_get_free"),td=j("__emscripten_stack_restore"),nd=j("__emscripten_stack_alloc"),id=j("_emscripten_stack_get_current"),Bc=j("___cxa_decrement_exception_refcount"),io=j("___cxa_increment_exception_refcount"),rd=j("___get_exception_message"),sd=j("___cxa_can_catch"),ad=j("___cxa_get_exception_ptr");function Yg(s){ju=xt("__getTypeName",1),Nc=xt("malloc",1),Xg=xt("__cxa_free_exception",1),Uc=xt("fflush",1),Xn=xt("free",1),Oc=s.emscripten_stack_get_end,qg=s.emscripten_stack_get_base,Ku=xt("strerror",1),Se=xt("setThrew",2),Qu=xt("_emscripten_tempret_set",1),ed=s.emscripten_stack_init,$g=s.emscripten_stack_get_free,td=s._emscripten_stack_restore,nd=s._emscripten_stack_alloc,id=s.emscripten_stack_get_current,Bc=xt("__cxa_decrement_exception_refcount",1),io=xt("__cxa_increment_exception_refcount",1),rd=xt("__get_exception_message",3),sd=xt("__cxa_can_catch",3),ad=xt("__cxa_get_exception_ptr",1)}var od={__assert_fail:Xe,__cxa_begin_catch:Wt,__cxa_current_primary_exception:An,__cxa_end_catch:Rs,__cxa_find_matching_catch_2:wi,__cxa_find_matching_catch_3:Ps,__cxa_find_matching_catch_4:ka,__cxa_rethrow:Is,__cxa_rethrow_primary_exception:zr,__cxa_throw:za,__cxa_uncaught_exceptions:Va,__resumeException:cr,__syscall_dup3:an,__syscall_fcntl64:St,__syscall_fstat64:Ei,__syscall_ioctl:on,__syscall_lstat64:Vr,__syscall_newfstatat:si,__syscall_openat:Ti,__syscall_stat64:vt,_abort_js:Jt,_embind_register_bigint:Vp,_embind_register_bool:Gp,_embind_register_class:am,_embind_register_class_class_function:hm,_embind_register_class_constructor:um,_embind_register_class_function:dm,_embind_register_class_property:fm,_embind_register_constant:pm,_embind_register_emval:Bu,_embind_register_enum:gm,_embind_register_enum_value:_m,_embind_register_float:ym,_embind_register_function:xm,_embind_register_integer:Sm,_embind_register_memory_view:Mm,_embind_register_optional:wm,_embind_register_std_string:Em,_embind_register_std_wstring:Lm,_embind_register_user_type:Dm,_embind_register_void:Fm,_emscripten_throw_longjmp:Nm,_emval_as:Um,_emval_as_int64:Om,_emval_call:Bm,_emval_call_method:zm,_emval_decref:Ic,_emval_get_global:Vm,_emval_get_method_caller:Wm,_emval_get_property:Xm,_emval_incref:qm,_emval_is_number:$m,_emval_is_string:Ym,_emval_new_array:Zm,_emval_new_cstring:Jm,_emval_run_destructors:jm,_emval_take_value:Km,_emval_throw:Qm,_localtime_js:sg,_mktime_js:ag,_tzset_js:og,clock_time_get:hg,emscripten_asm_const_int:fg,emscripten_date_now:Wu,emscripten_get_heap_max:pg,emscripten_get_now:Hu,emscripten_resize_heap:_g,environ_get:yg,environ_sizes_get:xg,exit:bg,fd_close:wg,fd_read:Tg,fd_seek:Ag,fd_write:Rg,invoke_ddd:P0,invoke_dddi:z_,invoke_dddidi:V_,invoke_ddidi:k_,invoke_di:G_,invoke_didd:x0,invoke_dii:P_,invoke_diii:c_,invoke_diiii:B_,invoke_diiiidd:U_,invoke_diiiidi:d_,invoke_diiiii:i_,invoke_diiiiii:v_,invoke_diiiiiii:H_,invoke_diiiiiiiii:g_,invoke_diiiiiiiiiiii:__,invoke_fiii:k0,invoke_i:r_,invoke_id:i0,invoke_ii:jg,invoke_iid:e0,invoke_iidiii:A_,invoke_iidiiid:E_,invoke_iidiiiiidi:C_,invoke_iif:D0,invoke_iii:Zg,invoke_iiid:R_,invoke_iiididdddddd:T_,invoke_iiidiiiiiiii:w_,invoke_iiii:e_,invoke_iiiidddiiiii:X_,invoke_iiiii:l_,invoke_iiiiid:v0,invoke_iiiiii:l0,invoke_iiiiiii:n0,invoke_iiiiiiii:Q_,invoke_iiiiiiiidd:m0,invoke_iiiiiiiii:N_,invoke_iiiiiiiiid:R0,invoke_iiiiiiiiii:a0,invoke_iiiiiiiiiidddiiiiiiiii:M_,invoke_iiiiiiiiiidddiiiiiiiiii:b_,invoke_iiiiiiiiiii:r0,invoke_iiiiiiiiiiii:z0,invoke_iiiiiiiiiiiii:B0,invoke_iiij:o0,invoke_iiji:s0,invoke_j:U0,invoke_ji:C0,invoke_jiiii:c0,invoke_jij:b0,invoke_v:Qg,invoke_vi:Kg,invoke_vid:t0,invoke_viddd:h0,invoke_vidddd:u0,invoke_vidi:O_,invoke_vidiii:x_,invoke_vif:F0,invoke_vii:n_,invoke_viid:D_,invoke_viiddii:W_,invoke_viidi:L_,invoke_viidii:u_,invoke_viidiii:j_,invoke_viidiiid:Z_,invoke_viidiiiii:S_,invoke_viidiiiiidi:K_,invoke_viidiiiiiiii:y_,invoke_viii:Jg,invoke_viiid:p_,invoke_viiidd:f0,invoke_viiidi:I_,invoke_viiididdddddd:J_,invoke_viiidiiiiiiii:Y_,invoke_viiii:a_,invoke_viiiid:g0,invoke_viiiiddddii:_0,invoke_viiiidi:I0,invoke_viiiifi:L0,invoke_viiiii:t_,invoke_viiiiid:f_,invoke_viiiiidd:y0,invoke_viiiiii:s_,invoke_viiiiiii:h_,invoke_viiiiiiii:F_,invoke_viiiiiiiii:p0,invoke_viiiiiiiiii:S0,invoke_viiiiiiiiiidddiiiiiiiii:q_,invoke_viiiiiiiiiidddiiiiiiiiii:$_,invoke_viiiiiiiiiiid:m_,invoke_viiiiiiiiiiii:E0,invoke_viiiiiiiiiiiii:T0,invoke_viiiiiiiiiiiiii:w0,invoke_viiiiiiiiiiiiiii:V0,invoke_viiiiiiiiiiiiiiiiii:A0,invoke_viiij:o_,invoke_viij:N0,invoke_viijii:O0,invoke_vij:M0,invoke_vijji:d0,llvm_eh_typeid_for:Pg},fr=await Te();function Zg(s,o,c){var d=J();try{return Me(s)(o,c)}catch(p){if(Y(d),!(p instanceof N))throw p;Se(1,0)}}function Jg(s,o,c,d){var p=J();try{Me(s)(o,c,d)}catch(y){if(Y(p),!(y instanceof N))throw y;Se(1,0)}}function jg(s,o){var c=J();try{return Me(s)(o)}catch(d){if(Y(c),!(d instanceof N))throw d;Se(1,0)}}function Kg(s,o){var c=J();try{Me(s)(o)}catch(d){if(Y(c),!(d instanceof N))throw d;Se(1,0)}}function Qg(s){var o=J();try{Me(s)()}catch(c){if(Y(o),!(c instanceof N))throw c;Se(1,0)}}function e_(s,o,c,d){var p=J();try{return Me(s)(o,c,d)}catch(y){if(Y(p),!(y instanceof N))throw y;Se(1,0)}}function t_(s,o,c,d,p,y){var T=J();try{Me(s)(o,c,d,p,y)}catch(A){if(Y(T),!(A instanceof N))throw A;Se(1,0)}}function n_(s,o,c){var d=J();try{Me(s)(o,c)}catch(p){if(Y(d),!(p instanceof N))throw p;Se(1,0)}}function i_(s,o,c,d,p,y){var T=J();try{return Me(s)(o,c,d,p,y)}catch(A){if(Y(T),!(A instanceof N))throw A;Se(1,0)}}function r_(s){var o=J();try{return Me(s)()}catch(c){if(Y(o),!(c instanceof N))throw c;Se(1,0)}}function s_(s,o,c,d,p,y,T){var A=J();try{Me(s)(o,c,d,p,y,T)}catch(O){if(Y(A),!(O instanceof N))throw O;Se(1,0)}}function a_(s,o,c,d,p){var y=J();try{Me(s)(o,c,d,p)}catch(T){if(Y(y),!(T instanceof N))throw T;Se(1,0)}}function o_(s,o,c,d,p){var y=J();try{Me(s)(o,c,d,p)}catch(T){if(Y(y),!(T instanceof N))throw T;Se(1,0)}}function l_(s,o,c,d,p){var y=J();try{return Me(s)(o,c,d,p)}catch(T){if(Y(y),!(T instanceof N))throw T;Se(1,0)}}function c_(s,o,c,d){var p=J();try{return Me(s)(o,c,d)}catch(y){if(Y(p),!(y instanceof N))throw y;Se(1,0)}}function h_(s,o,c,d,p,y,T,A){var O=J();try{Me(s)(o,c,d,p,y,T,A)}catch($){if(Y(O),!($ instanceof N))throw $;Se(1,0)}}function u_(s,o,c,d,p,y){var T=J();try{Me(s)(o,c,d,p,y)}catch(A){if(Y(T),!(A instanceof N))throw A;Se(1,0)}}function d_(s,o,c,d,p,y,T){var A=J();try{return Me(s)(o,c,d,p,y,T)}catch(O){if(Y(A),!(O instanceof N))throw O;Se(1,0)}}function f_(s,o,c,d,p,y,T){var A=J();try{Me(s)(o,c,d,p,y,T)}catch(O){if(Y(A),!(O instanceof N))throw O;Se(1,0)}}function p_(s,o,c,d,p){var y=J();try{Me(s)(o,c,d,p)}catch(T){if(Y(y),!(T instanceof N))throw T;Se(1,0)}}function m_(s,o,c,d,p,y,T,A,O,$,Q,re,ce){var he=J();try{Me(s)(o,c,d,p,y,T,A,O,$,Q,re,ce)}catch(ye){if(Y(he),!(ye instanceof N))throw ye;Se(1,0)}}function g_(s,o,c,d,p,y,T,A,O,$){var Q=J();try{return Me(s)(o,c,d,p,y,T,A,O,$)}catch(re){if(Y(Q),!(re instanceof N))throw re;Se(1,0)}}function __(s,o,c,d,p,y,T,A,O,$,Q,re,ce){var he=J();try{return Me(s)(o,c,d,p,y,T,A,O,$,Q,re,ce)}catch(ye){if(Y(he),!(ye instanceof N))throw ye;Se(1,0)}}function v_(s,o,c,d,p,y,T){var A=J();try{return Me(s)(o,c,d,p,y,T)}catch(O){if(Y(A),!(O instanceof N))throw O;Se(1,0)}}function y_(s,o,c,d,p,y,T,A,O,$,Q,re){var ce=J();try{Me(s)(o,c,d,p,y,T,A,O,$,Q,re)}catch(he){if(Y(ce),!(he instanceof N))throw he;Se(1,0)}}function x_(s,o,c,d,p,y){var T=J();try{Me(s)(o,c,d,p,y)}catch(A){if(Y(T),!(A instanceof N))throw A;Se(1,0)}}function S_(s,o,c,d,p,y,T,A,O){var $=J();try{Me(s)(o,c,d,p,y,T,A,O)}catch(Q){if(Y($),!(Q instanceof N))throw Q;Se(1,0)}}function M_(s,o,c,d,p,y,T,A,O,$,Q,re,ce,he,ye,$e,ht,ct,Ft,yt,ln,$t){var un=J();try{return Me(s)(o,c,d,p,y,T,A,O,$,Q,re,ce,he,ye,$e,ht,ct,Ft,yt,ln,$t)}catch(Tt){if(Y(un),!(Tt instanceof N))throw Tt;Se(1,0)}}function b_(s,o,c,d,p,y,T,A,O,$,Q,re,ce,he,ye,$e,ht,ct,Ft,yt,ln,$t,un){var Tt=J();try{return Me(s)(o,c,d,p,y,T,A,O,$,Q,re,ce,he,ye,$e,ht,ct,Ft,yt,ln,$t,un)}catch(ci){if(Y(Tt),!(ci instanceof N))throw ci;Se(1,0)}}function w_(s,o,c,d,p,y,T,A,O,$,Q,re){var ce=J();try{return Me(s)(o,c,d,p,y,T,A,O,$,Q,re)}catch(he){if(Y(ce),!(he instanceof N))throw he;Se(1,0)}}function E_(s,o,c,d,p,y,T){var A=J();try{return Me(s)(o,c,d,p,y,T)}catch(O){if(Y(A),!(O instanceof N))throw O;Se(1,0)}}function T_(s,o,c,d,p,y,T,A,O,$,Q,re){var ce=J();try{return Me(s)(o,c,d,p,y,T,A,O,$,Q,re)}catch(he){if(Y(ce),!(he instanceof N))throw he;Se(1,0)}}function A_(s,o,c,d,p,y){var T=J();try{return Me(s)(o,c,d,p,y)}catch(A){if(Y(T),!(A instanceof N))throw A;Se(1,0)}}function C_(s,o,c,d,p,y,T,A,O,$){var Q=J();try{return Me(s)(o,c,d,p,y,T,A,O,$)}catch(re){if(Y(Q),!(re instanceof N))throw re;Se(1,0)}}function R_(s,o,c,d){var p=J();try{return Me(s)(o,c,d)}catch(y){if(Y(p),!(y instanceof N))throw y;Se(1,0)}}function P_(s,o,c){var d=J();try{return Me(s)(o,c)}catch(p){if(Y(d),!(p instanceof N))throw p;Se(1,0)}}function I_(s,o,c,d,p,y){var T=J();try{Me(s)(o,c,d,p,y)}catch(A){if(Y(T),!(A instanceof N))throw A;Se(1,0)}}function L_(s,o,c,d,p){var y=J();try{Me(s)(o,c,d,p)}catch(T){if(Y(y),!(T instanceof N))throw T;Se(1,0)}}function D_(s,o,c,d){var p=J();try{Me(s)(o,c,d)}catch(y){if(Y(p),!(y instanceof N))throw y;Se(1,0)}}function F_(s,o,c,d,p,y,T,A,O){var $=J();try{Me(s)(o,c,d,p,y,T,A,O)}catch(Q){if(Y($),!(Q instanceof N))throw Q;Se(1,0)}}function N_(s,o,c,d,p,y,T,A,O){var $=J();try{return Me(s)(o,c,d,p,y,T,A,O)}catch(Q){if(Y($),!(Q instanceof N))throw Q;Se(1,0)}}function U_(s,o,c,d,p,y,T){var A=J();try{return Me(s)(o,c,d,p,y,T)}catch(O){if(Y(A),!(O instanceof N))throw O;Se(1,0)}}function O_(s,o,c,d){var p=J();try{Me(s)(o,c,d)}catch(y){if(Y(p),!(y instanceof N))throw y;Se(1,0)}}function B_(s,o,c,d,p){var y=J();try{return Me(s)(o,c,d,p)}catch(T){if(Y(y),!(T instanceof N))throw T;Se(1,0)}}function k_(s,o,c,d,p){var y=J();try{return Me(s)(o,c,d,p)}catch(T){if(Y(y),!(T instanceof N))throw T;Se(1,0)}}function z_(s,o,c,d){var p=J();try{return Me(s)(o,c,d)}catch(y){if(Y(p),!(y instanceof N))throw y;Se(1,0)}}function V_(s,o,c,d,p,y){var T=J();try{return Me(s)(o,c,d,p,y)}catch(A){if(Y(T),!(A instanceof N))throw A;Se(1,0)}}function G_(s,o){var c=J();try{return Me(s)(o)}catch(d){if(Y(c),!(d instanceof N))throw d;Se(1,0)}}function H_(s,o,c,d,p,y,T,A){var O=J();try{return Me(s)(o,c,d,p,y,T,A)}catch($){if(Y(O),!($ instanceof N))throw $;Se(1,0)}}function W_(s,o,c,d,p,y,T){var A=J();try{Me(s)(o,c,d,p,y,T)}catch(O){if(Y(A),!(O instanceof N))throw O;Se(1,0)}}function X_(s,o,c,d,p,y,T,A,O,$,Q,re){var ce=J();try{return Me(s)(o,c,d,p,y,T,A,O,$,Q,re)}catch(he){if(Y(ce),!(he instanceof N))throw he;Se(1,0)}}function q_(s,o,c,d,p,y,T,A,O,$,Q,re,ce,he,ye,$e,ht,ct,Ft,yt,ln,$t,un){var Tt=J();try{Me(s)(o,c,d,p,y,T,A,O,$,Q,re,ce,he,ye,$e,ht,ct,Ft,yt,ln,$t,un)}catch(ci){if(Y(Tt),!(ci instanceof N))throw ci;Se(1,0)}}function $_(s,o,c,d,p,y,T,A,O,$,Q,re,ce,he,ye,$e,ht,ct,Ft,yt,ln,$t,un,Tt){var ci=J();try{Me(s)(o,c,d,p,y,T,A,O,$,Q,re,ce,he,ye,$e,ht,ct,Ft,yt,ln,$t,un,Tt)}catch(cd){if(Y(ci),!(cd instanceof N))throw cd;Se(1,0)}}function Y_(s,o,c,d,p,y,T,A,O,$,Q,re,ce){var he=J();try{Me(s)(o,c,d,p,y,T,A,O,$,Q,re,ce)}catch(ye){if(Y(he),!(ye instanceof N))throw ye;Se(1,0)}}function Z_(s,o,c,d,p,y,T,A){var O=J();try{Me(s)(o,c,d,p,y,T,A)}catch($){if(Y(O),!($ instanceof N))throw $;Se(1,0)}}function J_(s,o,c,d,p,y,T,A,O,$,Q,re,ce){var he=J();try{Me(s)(o,c,d,p,y,T,A,O,$,Q,re,ce)}catch(ye){if(Y(he),!(ye instanceof N))throw ye;Se(1,0)}}function j_(s,o,c,d,p,y,T){var A=J();try{Me(s)(o,c,d,p,y,T)}catch(O){if(Y(A),!(O instanceof N))throw O;Se(1,0)}}function K_(s,o,c,d,p,y,T,A,O,$,Q){var re=J();try{Me(s)(o,c,d,p,y,T,A,O,$,Q)}catch(ce){if(Y(re),!(ce instanceof N))throw ce;Se(1,0)}}function Q_(s,o,c,d,p,y,T,A){var O=J();try{return Me(s)(o,c,d,p,y,T,A)}catch($){if(Y(O),!($ instanceof N))throw $;Se(1,0)}}function e0(s,o,c){var d=J();try{return Me(s)(o,c)}catch(p){if(Y(d),!(p instanceof N))throw p;Se(1,0)}}function t0(s,o,c){var d=J();try{Me(s)(o,c)}catch(p){if(Y(d),!(p instanceof N))throw p;Se(1,0)}}function n0(s,o,c,d,p,y,T){var A=J();try{return Me(s)(o,c,d,p,y,T)}catch(O){if(Y(A),!(O instanceof N))throw O;Se(1,0)}}function i0(s,o){var c=J();try{return Me(s)(o)}catch(d){if(Y(c),!(d instanceof N))throw d;Se(1,0)}}function r0(s,o,c,d,p,y,T,A,O,$,Q){var re=J();try{return Me(s)(o,c,d,p,y,T,A,O,$,Q)}catch(ce){if(Y(re),!(ce instanceof N))throw ce;Se(1,0)}}function s0(s,o,c,d){var p=J();try{return Me(s)(o,c,d)}catch(y){if(Y(p),!(y instanceof N))throw y;Se(1,0)}}function a0(s,o,c,d,p,y,T,A,O,$){var Q=J();try{return Me(s)(o,c,d,p,y,T,A,O,$)}catch(re){if(Y(Q),!(re instanceof N))throw re;Se(1,0)}}function o0(s,o,c,d){var p=J();try{return Me(s)(o,c,d)}catch(y){if(Y(p),!(y instanceof N))throw y;Se(1,0)}}function l0(s,o,c,d,p,y){var T=J();try{return Me(s)(o,c,d,p,y)}catch(A){if(Y(T),!(A instanceof N))throw A;Se(1,0)}}function c0(s,o,c,d,p){var y=J();try{return Me(s)(o,c,d,p)}catch(T){if(Y(y),!(T instanceof N))throw T;return Se(1,0),0n}}function h0(s,o,c,d,p){var y=J();try{Me(s)(o,c,d,p)}catch(T){if(Y(y),!(T instanceof N))throw T;Se(1,0)}}function u0(s,o,c,d,p,y){var T=J();try{Me(s)(o,c,d,p,y)}catch(A){if(Y(T),!(A instanceof N))throw A;Se(1,0)}}function d0(s,o,c,d,p){var y=J();try{Me(s)(o,c,d,p)}catch(T){if(Y(y),!(T instanceof N))throw T;Se(1,0)}}function f0(s,o,c,d,p,y){var T=J();try{Me(s)(o,c,d,p,y)}catch(A){if(Y(T),!(A instanceof N))throw A;Se(1,0)}}function p0(s,o,c,d,p,y,T,A,O,$){var Q=J();try{Me(s)(o,c,d,p,y,T,A,O,$)}catch(re){if(Y(Q),!(re instanceof N))throw re;Se(1,0)}}function m0(s,o,c,d,p,y,T,A,O,$){var Q=J();try{return Me(s)(o,c,d,p,y,T,A,O,$)}catch(re){if(Y(Q),!(re instanceof N))throw re;Se(1,0)}}function g0(s,o,c,d,p,y){var T=J();try{Me(s)(o,c,d,p,y)}catch(A){if(Y(T),!(A instanceof N))throw A;Se(1,0)}}function _0(s,o,c,d,p,y,T,A,O,$,Q){var re=J();try{Me(s)(o,c,d,p,y,T,A,O,$,Q)}catch(ce){if(Y(re),!(ce instanceof N))throw ce;Se(1,0)}}function v0(s,o,c,d,p,y){var T=J();try{return Me(s)(o,c,d,p,y)}catch(A){if(Y(T),!(A instanceof N))throw A;Se(1,0)}}function y0(s,o,c,d,p,y,T,A){var O=J();try{Me(s)(o,c,d,p,y,T,A)}catch($){if(Y(O),!($ instanceof N))throw $;Se(1,0)}}function x0(s,o,c,d){var p=J();try{return Me(s)(o,c,d)}catch(y){if(Y(p),!(y instanceof N))throw y;Se(1,0)}}function S0(s,o,c,d,p,y,T,A,O,$,Q){var re=J();try{Me(s)(o,c,d,p,y,T,A,O,$,Q)}catch(ce){if(Y(re),!(ce instanceof N))throw ce;Se(1,0)}}function M0(s,o,c){var d=J();try{Me(s)(o,c)}catch(p){if(Y(d),!(p instanceof N))throw p;Se(1,0)}}function b0(s,o,c){var d=J();try{return Me(s)(o,c)}catch(p){if(Y(d),!(p instanceof N))throw p;return Se(1,0),0n}}function w0(s,o,c,d,p,y,T,A,O,$,Q,re,ce,he,ye){var $e=J();try{Me(s)(o,c,d,p,y,T,A,O,$,Q,re,ce,he,ye)}catch(ht){if(Y($e),!(ht instanceof N))throw ht;Se(1,0)}}function E0(s,o,c,d,p,y,T,A,O,$,Q,re,ce){var he=J();try{Me(s)(o,c,d,p,y,T,A,O,$,Q,re,ce)}catch(ye){if(Y(he),!(ye instanceof N))throw ye;Se(1,0)}}function T0(s,o,c,d,p,y,T,A,O,$,Q,re,ce,he){var ye=J();try{Me(s)(o,c,d,p,y,T,A,O,$,Q,re,ce,he)}catch($e){if(Y(ye),!($e instanceof N))throw $e;Se(1,0)}}function A0(s,o,c,d,p,y,T,A,O,$,Q,re,ce,he,ye,$e,ht,ct,Ft){var yt=J();try{Me(s)(o,c,d,p,y,T,A,O,$,Q,re,ce,he,ye,$e,ht,ct,Ft)}catch(ln){if(Y(yt),!(ln instanceof N))throw ln;Se(1,0)}}function C0(s,o){var c=J();try{return Me(s)(o)}catch(d){if(Y(c),!(d instanceof N))throw d;return Se(1,0),0n}}function R0(s,o,c,d,p,y,T,A,O,$){var Q=J();try{return Me(s)(o,c,d,p,y,T,A,O,$)}catch(re){if(Y(Q),!(re instanceof N))throw re;Se(1,0)}}function P0(s,o,c){var d=J();try{return Me(s)(o,c)}catch(p){if(Y(d),!(p instanceof N))throw p;Se(1,0)}}function I0(s,o,c,d,p,y,T){var A=J();try{Me(s)(o,c,d,p,y,T)}catch(O){if(Y(A),!(O instanceof N))throw O;Se(1,0)}}function L0(s,o,c,d,p,y,T){var A=J();try{Me(s)(o,c,d,p,y,T)}catch(O){if(Y(A),!(O instanceof N))throw O;Se(1,0)}}function D0(s,o,c){var d=J();try{return Me(s)(o,c)}catch(p){if(Y(d),!(p instanceof N))throw p;Se(1,0)}}function F0(s,o,c){var d=J();try{Me(s)(o,c)}catch(p){if(Y(d),!(p instanceof N))throw p;Se(1,0)}}function N0(s,o,c,d){var p=J();try{Me(s)(o,c,d)}catch(y){if(Y(p),!(y instanceof N))throw y;Se(1,0)}}function U0(s){var o=J();try{return Me(s)()}catch(c){if(Y(o),!(c instanceof N))throw c;return Se(1,0),0n}}function O0(s,o,c,d,p,y){var T=J();try{Me(s)(o,c,d,p,y)}catch(A){if(Y(T),!(A instanceof N))throw A;Se(1,0)}}function B0(s,o,c,d,p,y,T,A,O,$,Q,re,ce){var he=J();try{return Me(s)(o,c,d,p,y,T,A,O,$,Q,re,ce)}catch(ye){if(Y(he),!(ye instanceof N))throw ye;Se(1,0)}}function k0(s,o,c,d){var p=J();try{return Me(s)(o,c,d)}catch(y){if(Y(p),!(y instanceof N))throw y;Se(1,0)}}function z0(s,o,c,d,p,y,T,A,O,$,Q,re){var ce=J();try{return Me(s)(o,c,d,p,y,T,A,O,$,Q,re)}catch(he){if(Y(ce),!(he instanceof N))throw he;Se(1,0)}}function V0(s,o,c,d,p,y,T,A,O,$,Q,re,ce,he,ye,$e){var ht=J();try{Me(s)(o,c,d,p,y,T,A,O,$,Q,re,ce,he,ye,$e)}catch(ct){if(Y(ht),!(ct instanceof N))throw ct;Se(1,0)}}var ld;function G0(){ed(),k()}function kc(){if(Yt>0){sn=kc;return}if(G0(),Tn(),Yt>0){sn=kc;return}function s(){w(!ld),ld=!0,t.calledRun=!0,!L&&(Qt(),de?.(t),t.onRuntimeInitialized?.(),ue("onRuntimeInitialized"),w(!t._main,'compiled without a main, but one is present. if you added it from JS, use Module["onRuntimeInitialized"]'),_n())}t.setStatus?(t.setStatus("Running..."),setTimeout(()=>{setTimeout(()=>t.setStatus(""),1),s()},1)):s(),H()}function H0(){var s=F,o=D,c=!1;F=D=d=>{c=!0};try{Uc(0),["stdout","stderr"].forEach(d=>{var p=E.analyzePath("/dev/"+d);if(p){var y=p.object,T=y.rdev,A=ne.ttys[T];A?.output?.length&&(c=!0)}})}catch{}F=s,D=o,c&&Re("stdio streams had content in them that was not flushed. you should set EXIT_RUNTIME to 1 (see the Emscripten FAQ), or make sure to emit a newline when you printf etc.")}function W0(){if(t.preInit)for(typeof t.preInit=="function"&&(t.preInit=[t.preInit]);t.preInit.length>0;)t.preInit.shift()();ue("preInit")}W0(),kc(),rn?e=t:e=new Promise((s,o)=>{de=s,De=o});for(let s of Object.keys(t))s in i||Object.defineProperty(i,s,{configurable:!0,get(){be(`Access to module property ('${s}') is no longer possible via the module constructor argument; Instead, use the result of the module constructor.`)}});return e}),lp=Mb;var Ra=i=>()=>{i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296};function cp(i,e=1){let t=Ra(i*7919+5),n=(.085+.035*t())*e,r=n*(.68+.25*t()),a=n*(.36+.22*t()),l=Array.from({length:5},()=>{let m=t()*2-1,_=t()*6.283,g=Math.sqrt(1-m*m);return[g*Math.cos(_),g*Math.sin(_),m,(t()-.45)*.28]}),h=(m,_,g)=>{let x=1;for(let[I,M,S,P]of l)x+=P*Math.max(0,m*I+_*M+g*S)**3;let b=1-.12*Math.abs(g)**4;return[m*n*x,_*r*x,g*a*x*b]},u=70,f=[];for(let m=0;m<u;m++){let _=1-2*(m+.5)/u,g=Math.sqrt(1-_*_),x=m*2.399963;f.push(h(g*Math.cos(x),g*Math.sin(x),_))}return{a:n,b:r,c:a,v:f,shape:h}}var Cr=[1.35,1.2,1.12,1.02,.95,.86,.78,.7,.62];function ou(i,e,t,n){let r=i.mjtObj;return Array.from({length:t},(a,l)=>{let h=i.mj_name2id(e,r.mjOBJ_MESH.value,"s"+l),u=i.mj_name2id(e,r.mjOBJ_GEOM.value,"g"+l),f=e.mesh_vertadr[h],m=e.mesh_vertnum[h],_=Array.from(e.geom_pos.slice(u*3,u*3+3)),g=Array.from(e.geom_quat.slice(u*4,u*4+4));return Array.from({length:m},(x,b)=>{let I=n(g,[e.mesh_vert[(f+b)*3],e.mesh_vert[(f+b)*3+1],e.mesh_vert[(f+b)*3+2]]);return[I[0]+_[0],I[1]+_[1],I[2]+_[2]]})})}var rc=i=>[i[0],-i[1],-i[2],-i[3]],Ts=(i,e)=>[i[0]*e[0]-i[1]*e[1]-i[2]*e[2]-i[3]*e[3],i[0]*e[1]+i[1]*e[0]+i[2]*e[3]-i[3]*e[2],i[0]*e[2]-i[1]*e[3]+i[2]*e[0]+i[3]*e[1],i[0]*e[3]+i[1]*e[2]-i[2]*e[1]+i[3]*e[0]],ti=(i,e)=>{let[t,n,r,a]=i,l=[2*(r*e[2]-a*e[1]),2*(a*e[0]-n*e[2]),2*(n*e[1]-r*e[0])];return[e[0]+t*l[0]+r*l[2]-a*l[1],e[1]+t*l[1]+a*l[0]-n*l[2],e[2]+t*l[2]+n*l[1]-r*l[0]]},lu=(i,e,t,n)=>{let r=Math.sin(n/2);return[Math.cos(n/2),i*r,e*r,t*r]};var hp=(i,e=8)=>i.filter(t=>t.stay).sort((t,n)=>n.score-t.score).slice(0,e),up=i=>i.filter(t=>t.sure>=4).sort((t,n)=>n.sure*1.5+n.score-t.sure*1.5-t.score)[0]||null;var Vn=[-.66,0],ac=.36,Pr=.64,Pa=.6,oc=.17,Rr=[0,-.35,1.75,1.74,0,0],cu=i=>Array.from({length:i},(e,t)=>{let n=t%2?1:-1,r=t>>1,a=n*(.95+r*.42),l=.74+r%2*.16;return[Vn[0]+Math.cos(a)*l,Math.sin(a)*l]});function bb(i,e=.004){let t=i.map((h,u)=>cp(h,Cr[u])),n=cu(i.length),r=t.map((h,u)=>`<mesh name="s${u}" vertex="${h.v.flat().map(f=>f.toFixed(4)).join(" ")}"/>`).join(""),a=t.map((h,u)=>`<body name="s${u}" pos="${n[u][0]} ${n[u][1]} ${h.c+.05}" euler="0 0 ${u*40}"><freejoint/><geom name="g${u}" type="mesh" mesh="s${u}" density="2400" friction=".75 .01 .002"/></body>`).join(""),l=(h,u,f)=>`<geom type="capsule" fromto="0 0 0 0 0 ${u}" size="${f}" mass="${h}" contype="0" conaffinity="0"/>`;return`<mujoco><compiler angle="degree"/><option timestep="${e}" integrator="implicitfast" iterations="30" cone="elliptic" impratio="10" noslip_iterations="4"/><default><geom solref=".006 1" solimp=".95 .99 .001" condim="4"/><joint damping="30" armature=".6"/><position kp="9000" kv="700" forcerange="-900 900"/></default><asset>${r}</asset><worldbody><geom name="floor" type="plane" size="5 5 .1" friction=".9 .02 .002"/>${a}
<body name="turret" pos="${Vn[0]} ${Vn[1]} 0" gravcomp="1"><joint name="j0" axis="0 0 1"/><geom type="cylinder" size=".1 .14" pos="0 0 .16" mass="8" contype="0" conaffinity="0"/>
<body name="upper" pos="0 0 ${ac}" gravcomp="1"><joint name="j1" axis="0 1 0"/>${l(6,Pr,.05)}<body name="fore" pos="0 0 ${Pr}" gravcomp="1"><joint name="j2" axis="0 1 0"/>${l(4,Pa,.04)}<body name="wrist" pos="0 0 ${Pa}" gravcomp="1"><joint name="j3" axis="0 1 0"/><geom type="sphere" size=".045" mass="1" contype="0" conaffinity="0"/><body name="roll" gravcomp="1"><joint name="j4" axis="1 0 0"/><geom type="sphere" size=".04" mass=".6" contype="0" conaffinity="0"/><body name="tool" gravcomp="1"><joint name="j5" axis="0 0 1"/><geom type="cylinder" size=".03 .05" pos="0 0 .08" mass=".6" contype="0" conaffinity="0"/><site name="cup" pos="0 0 ${oc}"/></body></body></body></body></body></body></worldbody>
<equality>${t.map((h,u)=>`<weld name="w${u}" body1="tool" body2="s${u}" active="false" solref=".01 1" torquescale=".2"/>`).join("")}</equality><actuator>${[0,1,2,3,4,5].map(h=>`<position name="a${h}" joint="j${h}" ctrlrange="-7 7" ctrllimited="false"/>`).join("")}</actuator></mujoco>`}var dp=[0,1,0,0],sc=class{constructor(e,t){this.mj=e;let n=this.m=e.MjModel.from_xml_string(bb(t)),r=e.mjtObj,a=(l,h)=>e.mj_name2id(n,l.value,h);this.d=new e.MjData(n),this.k=new e.MjData(n),this.n=t.length,this.bid=t.map((l,h)=>a(r.mjOBJ_BODY,"s"+h)),this.gid=t.map((l,h)=>a(r.mjOBJ_GEOM,"g"+h)),this.tool=a(r.mjOBJ_BODY,"tool"),this.cup=a(r.mjOBJ_SITE,"cup"),this.links=["turret","upper","fore","wrist","roll","tool"].map(l=>a(r.mjOBJ_BODY,l)),this.q0=this.n*7,this.verts=ou(e,n,this.n,ti),this.ang=[...Rr];for(let l=0;l<6;l++)this.d.qpos[this.q0+l]=Rr[l],this.d.ctrl[l]=Rr[l];e.mj_forward(n,this.d),this.held=-1,this.path=null,this.time=0}pose(e){return Array.from(this.d.qpos.subarray(e*7,e*7+7))}above(e,t,n,r=this.pose(e)){let a=this.verts[e].map(h=>{let u=ti(r.slice(3),h);return[u[0]+r[0]-t,u[1]+r[1]-n,u[2]+r[2]]}),l=-9;for(let h=0;h<a.length;h++)for(let u=h+1;u<a.length;u++){let f=a[h][0]*a[u][1]-a[h][1]*a[u][0];for(let m=u+1;m<a.length;m++){let _=a[u][0]*a[m][1]-a[u][1]*a[m][0],g=a[m][0]*a[h][1]-a[m][1]*a[h][0];if(f>=0&&_>=0&&g>=0||f<=0&&_<=0&&g<=0){let x=f+_+g;Math.abs(x)>1e-9&&(l=Math.max(l,(_*a[h][2]+g*a[u][2]+f*a[m][2])/x))}}}return l}reach(e,t,n=this.ang){let{k:r,m:a,mj:l}=this,h=6,u=[...n];u[0]=Math.atan2(e[1]-Vn[1],e[0]-Vn[0]);let f=()=>{for(let I=0;I<h;I++)r.qpos[this.q0+I]=u[I];l.mj_kinematics(a,r);let g=Array.from(r.site_xpos.slice(this.cup*3,this.cup*3+3)),x=Array.from(r.xquat.slice(this.tool*4,this.tool*4+4)),b=Ts(t,rc(x));return b[0]<0&&(b=b.map(I=>-I)),{s:g,b:x,e:[e[0]-g[0],e[1]-g[1],e[2]-g[2],2*b[1]*.4,2*b[2]*.4,2*b[3]*.4]}},m=f(),_=Math.hypot(...m.e);for(let g=0;g<120&&_>2e-4;g++){let x=[];for(let F=0;F<h;F++){let B=u[F];u[F]=B+1e-4;let L=f();u[F]=B,x.push(m.e.map((v,w)=>(v-L.e[w])/1e-4))}let b=Array.from({length:h},(F,D)=>Array.from({length:h},(B,L)=>x[D].reduce((v,w,z)=>v+w*x[L][z],0)+(D===L?2e-4:0))),I=x.map(F=>F.reduce((D,B,L)=>D+B*m.e[L],0)),M=wb(b,I),S=Math.max(...M.map(Math.abs)),P=Math.min(1,.35/S);u=u.map((F,D)=>F+M[D]*P),m=f(),_=Math.hypot(...m.e)}return{a:u,er:_}}go(e,t){e=e.map((n,r)=>{if(r!==5&&r!==0)return n;for(;n-this.ang[r]>Math.PI;)n-=2*Math.PI;for(;n-this.ang[r]<-Math.PI;)n+=2*Math.PI;return n}),this.path={from:[...this.ang],to:e,t:0,T:t}}get busy(){return!!this.path}step(){let e=this.path;if(e){e.t+=this.m.opt.timestep;let t=Math.min(1,e.t/e.T),n=t*t*t*(10+t*(6*t-15));for(let r=0;r<6;r++)this.ang[r]=e.from[r]+(e.to[r]-e.from[r])*n,this.d.ctrl[r]=this.ang[r];t>=1&&(this.path=null)}this.mj.mj_step(this.m,this.d),this.time+=this.m.opt.timestep}grab(e){let t=Array.from(this.d.xpos.slice(this.tool*3,this.tool*3+3)),n=Array.from(this.d.xquat.slice(this.tool*4,this.tool*4+4)),r=this.pose(e),a=rc(n),l=ti(a,[r[0]-t[0],r[1]-t[1],r[2]-t[2]]),h=Ts(a,r.slice(3)),u=this.m.eq_data,f=e*(u.length/this.n);u.set([0,0,0,...l,...h,.2],f),this.d.eq_active[e]=1,this.held=e,this.rel={p:l,q:h}}drop(){this.held>=0&&(this.d.eq_active[this.held]=0),this.held=-1}cupFor(e){let t=Ts(e.slice(3),rc(this.rel.q)),n=ti(t,this.rel.p),r=[e[0]-n[0],e[1]-n[1],e[2]-n[2]],a=ti(t,[0,0,oc]);return{p:[r[0]+a[0],r[1]+a[1],r[2]+a[2]],q:t}}touching(e,t){let n=this.gid[e],r=t.map(h=>this.gid[h]),a=!1,l=this.d.contact;for(let h=0;h<this.d.ncon;h++){let u=l.get(h);if((u.geom1===n&&(r.includes(u.geom2)||!r.length)||u.geom2===n&&(r.includes(u.geom1)||!r.length))&&(a=!0),u.delete?.(),a)break}return l.delete?.(),a}*place(e,t,n){let r=this.pose(e),a=this.above(e,r[0],r[1],r),l=Math.atan2(r[1]-Vn[1],r[0]-Vn[0]),h=Ts(lu(0,0,1,l),dp),u=this.reach([r[0],r[1],Math.max(a+.16,.3)],h,Rr);yield*this.do(u.a,.9);let f=this.reach([r[0],r[1],a],h,u.a);if(yield*this.do(f.a,.6),yield*this.rest(.15),this.grab(e),yield*this.rest(.2),r[2]>.16)for(let m of[.008,.02,.045])yield*this.do(this.reach([r[0],r[1],a+m],h,this.ang).a,.3);yield*this.do(u.a,.7),yield*this.put(e,t,n)}*put(e,t,n){let r=this.pose(e),a=Math.atan2(t[1]-Vn[1],t[0]-Vn[0]),l=Ts(lu(0,0,1,a),dp),h={a:[...this.ang]},u=0;for(let M of n){let S=this.pose(M);for(let P of this.verts[M])u=Math.max(u,ti(S.slice(3),P)[2]+S[2])}let f=this.cupFor(t),m=this.reach([f.p[0],f.p[1],f.p[2]+.14],f.q,h.a),_=this.reach([f.p[0],f.p[1],f.p[2]+.006],f.q,m.a),g=this.reach([f.p[0],f.p[1],f.p[2]-.012],f.q,_.a);this.err=Math.max(m.er,_.er,g.er);let x=this.reach([r[0]*.55+f.p[0]*.45,r[1]*.55+f.p[1]*.45,Math.max(f.p[2]+.14,u+.3,r[2]+.16)],l,h.a);for(x.er<.02&&(yield*this.do(x.a,.8)),yield*this.do(m.a,1.1),yield*this.rest(.25),yield*this.do(_.a,.8),this.go(g.a,1.2);this.busy;){if(this.touching(e,n)){this.path=null;break}yield}yield*this.rest(.35),this.drop(),yield*this.rest(.3);let b=this.pose(e),I=this.reach([b[0],b[1],this.above(e,b[0],b[1],b)+.2],l,_.a);yield*this.do(I.a,.7),yield*this.do(Rr,1.1)}*do(e,t){for(this.go(e,t);this.busy;)yield}*rest(e){let t=this.time+e;for(;this.time<t;)yield}};function wb(i,e){let t=e.length,n=i.map((r,a)=>[...r,e[a]]);for(let r=0;r<t;r++){let a=r;for(let l=r;l<t;l++)Math.abs(n[l][r])>Math.abs(n[a][r])&&(a=l);[n[r],n[a]]=[n[a],n[r]];for(let l=0;l<t;l++)if(l!==r){let h=n[l][r]/n[r][r];for(let u=r;u<=t;u++)n[l][u]-=h*n[r][u]}}return n.map((r,a)=>r[t]/r[a])}var cc=0,Eb=1,Tb=new Z,fp=new pa,hu=new yn,pp=new Z,lc=new xr,hc=class{constructor(){this.tolerance=-1,this.faces=[],this.newFaces=[],this.assigned=new uc,this.unassigned=new uc,this.vertices=[]}setFromPoints(e){if(e.length>=4){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.vertices.push(new uu(e[t]));this._compute()}return this}setFromObject(e){let t=[];return e.updateMatrixWorld(!0),e.traverse(function(n){let r=n.geometry;if(r!==void 0){let a=r.attributes.position;if(a!==void 0)for(let l=0,h=a.count;l<h;l++){let u=new Z;u.fromBufferAttribute(a,l).applyMatrix4(n.matrixWorld),t.push(u)}}}),this.setFromPoints(t)}containsPoint(e){let t=this.faces;for(let n=0,r=t.length;n<r;n++)if(t[n].distanceToPoint(e)>this.tolerance)return!1;return!0}intersectRay(e,t){let n=this.faces,r=-1/0,a=1/0;for(let l=0,h=n.length;l<h;l++){let u=n[l],f=u.distanceToPoint(e.origin),m=u.normal.dot(e.direction);if(f>0&&m>=0)return null;let _=m!==0?-f/m:0;if(!(_<=0)&&(m>0?a=Math.min(_,a):r=Math.max(_,r),r>a))return null}return r!==-1/0?e.at(r,t):e.at(a,t),t}intersectsRay(e){return this.intersectRay(e,Tb)!==null}makeEmpty(){return this.faces=[],this.vertices=[],this}_addVertexToFace(e,t){return e.face=t,t.outside===null?this.assigned.append(e):this.assigned.insertBefore(t.outside,e),t.outside=e,this}_removeVertexFromFace(e,t){return e===t.outside&&(e.next!==null&&e.next.face===t?t.outside=e.next:t.outside=null),this.assigned.remove(e),this}_removeAllVerticesFromFace(e){if(e.outside!==null){let t=e.outside,n=e.outside;for(;n.next!==null&&n.next.face===e;)n=n.next;return this.assigned.removeSubList(t,n),t.prev=n.next=null,e.outside=null,t}}_deleteFaceVertices(e,t){let n=this._removeAllVerticesFromFace(e);if(n!==void 0)if(t===void 0)this.unassigned.appendChain(n);else{let r=n;do{let a=r.next;t.distanceToPoint(r.point)>this.tolerance?this._addVertexToFace(r,t):this.unassigned.append(r),r=a}while(r!==null)}return this}_resolveUnassignedPoints(e){if(this.unassigned.isEmpty()===!1){let t=this.unassigned.first();do{let n=t.next,r=this.tolerance,a=null;for(let l=0;l<e.length;l++){let h=e[l];if(h.mark===cc){let u=h.distanceToPoint(t.point);if(u>r&&(r=u,a=h),r>1e3*this.tolerance)break}}a!==null&&this._addVertexToFace(t,a),t=n}while(t!==null)}return this}_computeExtremes(){let e=new Z,t=new Z,n=[],r=[];for(let a=0;a<3;a++)n[a]=r[a]=this.vertices[0];e.copy(this.vertices[0].point),t.copy(this.vertices[0].point);for(let a=0,l=this.vertices.length;a<l;a++){let h=this.vertices[a],u=h.point;for(let f=0;f<3;f++)u.getComponent(f)<e.getComponent(f)&&(e.setComponent(f,u.getComponent(f)),n[f]=h);for(let f=0;f<3;f++)u.getComponent(f)>t.getComponent(f)&&(t.setComponent(f,u.getComponent(f)),r[f]=h)}return this.tolerance=3*Number.EPSILON*(Math.max(Math.abs(e.x),Math.abs(t.x))+Math.max(Math.abs(e.y),Math.abs(t.y))+Math.max(Math.abs(e.z),Math.abs(t.z))),{min:n,max:r}}_computeInitialHull(){let e=this.vertices,t=this._computeExtremes(),n=t.min,r=t.max,a=0,l=0;for(let g=0;g<3;g++){let x=r[g].point.getComponent(g)-n[g].point.getComponent(g);x>a&&(a=x,l=g)}let h=n[l],u=r[l],f,m;a=0,fp.set(h.point,u.point);for(let g=0,x=this.vertices.length;g<x;g++){let b=e[g];if(b!==h&&b!==u){fp.closestPointToPoint(b.point,!0,pp);let I=pp.distanceToSquared(b.point);I>a&&(a=I,f=b)}}a=-1,hu.setFromCoplanarPoints(h.point,u.point,f.point);for(let g=0,x=this.vertices.length;g<x;g++){let b=e[g];if(b!==h&&b!==u&&b!==f){let I=Math.abs(hu.distanceToPoint(b.point));I>a&&(a=I,m=b)}}let _=[];if(hu.distanceToPoint(m.point)<0){_.push(ni.create(h,u,f),ni.create(m,u,h),ni.create(m,f,u),ni.create(m,h,f));for(let g=0;g<3;g++){let x=(g+1)%3;_[g+1].getEdge(2).setTwin(_[0].getEdge(x)),_[g+1].getEdge(1).setTwin(_[x+1].getEdge(0))}}else{_.push(ni.create(h,f,u),ni.create(m,h,u),ni.create(m,u,f),ni.create(m,f,h));for(let g=0;g<3;g++){let x=(g+1)%3;_[g+1].getEdge(2).setTwin(_[0].getEdge((3-g)%3)),_[g+1].getEdge(0).setTwin(_[x+1].getEdge(1))}}for(let g=0;g<4;g++)this.faces.push(_[g]);for(let g=0,x=e.length;g<x;g++){let b=e[g];if(b!==h&&b!==u&&b!==f&&b!==m){a=this.tolerance;let I=null;for(let M=0;M<4;M++){let S=this.faces[M].distanceToPoint(b.point);S>a&&(a=S,I=this.faces[M])}I!==null&&this._addVertexToFace(b,I)}}return this}_reindexFaces(){let e=[];for(let t=0;t<this.faces.length;t++){let n=this.faces[t];n.mark===cc&&e.push(n)}return this.faces=e,this}_nextVertexToAdd(){if(this.assigned.isEmpty()===!1){let e,t=0,n=this.assigned.first().face,r=n.outside;do{let a=n.distanceToPoint(r.point);a>t&&(t=a,e=r),r=r.next}while(r!==null&&r.face===n);return e}}_computeHorizon(e,t,n,r){this._deleteFaceVertices(n),n.mark=Eb;let a;t===null?a=t=n.getEdge(0):a=t.next;do{let l=a.twin,h=l.face;h.mark===cc&&(h.distanceToPoint(e)>this.tolerance?this._computeHorizon(e,l,h,r):r.push(a)),a=a.next}while(a!==t);return this}_addAdjoiningFace(e,t){let n=ni.create(e,t.tail(),t.head());return this.faces.push(n),n.getEdge(-1).setTwin(t.twin),n.getEdge(0)}_addNewFaces(e,t){this.newFaces=[];let n=null,r=null;for(let a=0;a<t.length;a++){let l=t[a],h=this._addAdjoiningFace(e,l);n===null?n=h:h.next.setTwin(r),this.newFaces.push(h.face),r=h}return n.next.setTwin(r),this}_addVertexToHull(e){let t=[];return this.unassigned.clear(),this._removeVertexFromFace(e,e.face),this._computeHorizon(e.point,null,e.face,t),this._addNewFaces(e,t),this._resolveUnassignedPoints(this.newFaces),this}_cleanup(){return this.assigned.clear(),this.unassigned.clear(),this.newFaces=[],this}_compute(){let e;for(this._computeInitialHull();(e=this._nextVertexToAdd())!==void 0;)this._addVertexToHull(e);return this._reindexFaces(),this._cleanup(),this}},ni=class i{constructor(){this.normal=new Z,this.midpoint=new Z,this.area=0,this.constant=0,this.outside=null,this.mark=cc,this.edge=null}static create(e,t,n){let r=new i,a=new Ia(e,r),l=new Ia(t,r),h=new Ia(n,r);return a.next=h.prev=l,l.next=a.prev=h,h.next=l.prev=a,r.edge=a,r.compute()}getEdge(e){let t=this.edge;for(;e>0;)t=t.next,e--;for(;e<0;)t=t.prev,e++;return t}compute(){let e=this.edge.tail(),t=this.edge.head(),n=this.edge.next.head();return lc.set(e.point,t.point,n.point),lc.getNormal(this.normal),lc.getMidpoint(this.midpoint),this.area=lc.getArea(),this.constant=this.normal.dot(this.midpoint),this}distanceToPoint(e){return this.normal.dot(e)-this.constant}},Ia=class{constructor(e,t){this.vertex=e,this.prev=null,this.next=null,this.twin=null,this.face=t}head(){return this.vertex}tail(){return this.prev?this.prev.vertex:null}length(){let e=this.head(),t=this.tail();return t!==null?t.point.distanceTo(e.point):-1}lengthSquared(){let e=this.head(),t=this.tail();return t!==null?t.point.distanceToSquared(e.point):-1}setTwin(e){return this.twin=e,e.twin=this,this}},uu=class{constructor(e){this.point=e,this.prev=null,this.next=null,this.face=null}},uc=class{constructor(){this.head=null,this.tail=null}first(){return this.head}last(){return this.tail}clear(){return this.head=this.tail=null,this}insertBefore(e,t){return t.prev=e.prev,t.next=e,t.prev===null?this.head=t:t.prev.next=t,e.prev=t,this}insertAfter(e,t){return t.prev=e,t.next=e.next,t.next===null?this.tail=t:t.next.prev=t,e.next=t,this}append(e){return this.head===null?this.head=e:this.tail.next=e,e.prev=this.tail,e.next=null,this.tail=e,this}appendChain(e){for(this.head===null?this.head=e:this.tail.next=e,e.prev=this.tail;e.next!==null;)e=e.next;return this.tail=e,this}remove(e){return e.prev===null?this.head=e.next:e.prev.next=e.next,e.next===null?this.tail=e.prev:e.next.prev=e.prev,this}removeSubList(e,t){return e.prev===null?this.head=t.next:e.prev.next=t.next,t.next===null?this.tail=e.prev:t.next.prev=e.prev,this}isEmpty(){return this.head===null}};var dc=class extends cn{constructor(e=[]){super();let t=[],n=[],a=new hc().setFromPoints(e).faces;for(let l=0;l<a.length;l++){let h=a[l],u=h.edge;do{let f=u.head().point;t.push(f.x,f.y,f.z),n.push(h.normal.x,h.normal.y,h.normal.z),u=u.next}while(u!==h.edge)}this.setAttribute("position",new Nt(t,3)),this.setAttribute("normal",new Nt(n,3))}};var La=new Z;function Gn(i,e,t,n,r,a){let l=2*Math.PI*r/4,h=Math.max(a-2*r,0),u=Math.PI/4;La.copy(e),La[n]=0,La.normalize();let f=.5*l/(l+h),m=1-La.angleTo(i)/u;return Math.sign(La[t])===1?m*f:h/(l+h)+f+f*(1-m)}var nr=class i extends gi{constructor(e=1,t=1,n=1,r=2,a=.1){let l=r*2+1;if(a=Math.min(e/2,t/2,n/2,a),super(1,1,1,l,l,l),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:r,radius:a},l===1)return;let h=this.toNonIndexed();this.index=null,this.attributes.position=h.attributes.position,this.attributes.normal=h.attributes.normal,this.attributes.uv=h.attributes.uv;let u=new Z,f=new Z,m=new Z(e,t,n).divideScalar(2).subScalar(a),_=this.attributes.position.array,g=this.attributes.normal.array,x=this.attributes.uv.array,b=_.length/6,I=new Z,M=.5/l;for(let S=0,P=0;S<_.length;S+=3,P+=2)switch(u.fromArray(_,S),f.copy(u),f.x-=Math.sign(f.x)*M,f.y-=Math.sign(f.y)*M,f.z-=Math.sign(f.z)*M,f.normalize(),_[S+0]=m.x*Math.sign(u.x)+f.x*a,_[S+1]=m.y*Math.sign(u.y)+f.y*a,_[S+2]=m.z*Math.sign(u.z)+f.z*a,g[S+0]=f.x,g[S+1]=f.y,g[S+2]=f.z,Math.floor(S/b)){case 0:I.set(1,0,0),x[P+0]=Gn(I,f,"z","y",a,n),x[P+1]=1-Gn(I,f,"y","z",a,t);break;case 1:I.set(-1,0,0),x[P+0]=1-Gn(I,f,"z","y",a,n),x[P+1]=1-Gn(I,f,"y","z",a,t);break;case 2:I.set(0,1,0),x[P+0]=1-Gn(I,f,"x","z",a,e),x[P+1]=Gn(I,f,"z","x",a,n);break;case 3:I.set(0,-1,0),x[P+0]=1-Gn(I,f,"x","z",a,e),x[P+1]=1-Gn(I,f,"z","x",a,n);break;case 4:I.set(0,0,1),x[P+0]=1-Gn(I,f,"x","y",a,e),x[P+1]=1-Gn(I,f,"y","x",a,t);break;case 5:I.set(0,0,-1),x[P+0]=Gn(I,f,"x","y",a,e),x[P+1]=1-Gn(I,f,"y","x",a,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var Ab=(i,e,t)=>{let n=Math.sin(i*127.1+e*311.7+t*74.7)*43758.5453;return n-Math.floor(n)},fc=i=>i*i*(3-2*i);function Oi(i,e,t){let n=Math.floor(i),r=Math.floor(e),a=Math.floor(t),l=fc(i-n),h=fc(e-r),u=fc(t-a),f=(_,g,x)=>_+(g-_)*x,m=(_,g,x)=>Ab(n+_,r+g,a+x);return f(f(f(m(0,0,0),m(1,0,0),l),f(m(0,1,0),m(1,1,0),l),h),f(f(m(0,0,1),m(1,0,1),l),f(m(0,1,1),m(1,1,1),l),h),u)}var pc=[["#d9d4ca","#b9b3a8"],["#a9b4b8","#7f8d94"],["#e6ddcf","#cdb79c"],["#8c8f92","#6c7074"],["#cdb9a6","#a98f7c"],["#bcc4bd","#8f9b93"],["#efe9df","#d3cabd"],["#7e8a92","#5f6a72"],["#d6c3b4","#b79c8b"]];function mp(i,e,t){let n=Ra(t*31+7),r=new dc(i.map(L=>new Z(...L))),a=r.attributes.position,l=L=>L.map(v=>v.toFixed(5)).join(),h=new Map,u=[];for(let L=0;L<a.count;L+=3){let v=[0,1,2].map(H=>[a.getX(L+H),a.getY(L+H),a.getZ(L+H)]),w=v[1].map((H,N)=>H-v[0][N]),z=v[2].map((H,N)=>H-v[0][N]),k=[w[1]*z[2]-w[2]*z[1],w[2]*z[0]-w[0]*z[2],w[0]*z[1]-w[1]*z[0]];for(let H of v){let N=l(H),W=h.get(N)||[0,0,0];h.set(N,W.map((K,ie)=>K+k[ie]))}u.push(v)}let f=L=>{let v=Math.hypot(...L)||1;return L.map(w=>w/v)},m=[],_=[],g=[],[x,b]=pc[(e+t%5)%pc.length].map(L=>new Qe(L)),I=new Qe("#f6f2ea"),M=f([n()-.5,n()-.5,n()+.3]),S=(n()-.5)*.05,P=n()<.6?.006+n()*.008:0,F=11,D=new Qe;for(let L of u){let v=L.map(z=>f(h.get(l(z)))),w=(z,k)=>{let H=1-z-k,N=[0,1,2].map(j=>L[0][j]*H+L[1][j]*z+L[2][j]*k),W=f([0,1,2].map(j=>v[0][j]*H+v[1][j]*z+v[2][j]*k));m.push(...N),_.push(...W);let K=Oi(N[0]*22+e*9,N[1]*22,N[2]*30),ie=Oi(N[0]*190,N[1]*190,N[2]*190+e);D.copy(x).lerp(b,fc(Math.min(1,Math.max(0,K*1.6-.3)))).multiplyScalar(.86+ie*.24);let ue=Math.abs(N[0]*M[0]+N[1]*M[1]+N[2]*M[2]-S+(Oi(N[0]*30,N[1]*30,N[2]*30+5)-.5)*.012);P&&ue<P&&D.lerp(I,.85),g.push(D.r,D.g,D.b)};for(let z=0;z<F;z++)for(let k=0;k<F-z;k++)w(z/F,k/F),w((z+1)/F,k/F),w(z/F,(k+1)/F),z+k<F-1&&(w((z+1)/F,k/F),w((z+1)/F,(k+1)/F),w(z/F,(k+1)/F))}let B=new cn;return B.setAttribute("position",new Nt(m,3)),B.setAttribute("normal",new Nt(_,3)),B.setAttribute("color",new Nt(g,3)),B}var gp=()=>new wn({vertexColors:!0,roughness:.78});function _p(){let i=new sa({color:"#ff6426",roughness:.42,clearcoat:.5,clearcoatRoughness:.3}),e=new wn({color:"#22252c",roughness:.55}),t=new wn({color:"#f3eee6",roughness:.5}),n=new wn({color:"#c9ccd0",metalness:1,roughness:.28}),r=Array.from({length:6},()=>new Jn),a=(f,m,_,g=[0,0,0],x=[0,0,0])=>{let b=new wt(m,_);return b.position.set(...g),b.rotation.set(...x),b.castShadow=b.receiveShadow=!0,r[f].add(b),b},l=(f,m,_,g=40)=>new ds(m,f,_,g).rotateX(Math.PI/2),h=(f,m)=>new ds(f,f,m,40);a(0,l(.17,.15,.05),e,[0,0,.025]),a(0,l(.115,.105,.2),i,[0,0,.15]),a(0,l(.108,.108,.016),t,[0,0,.235]),a(0,new nr(.15,.045,.2,4,.02),i,[0,.085,ac-.03]),a(0,new nr(.15,.045,.2,4,.02),i,[0,-.085,ac-.03]),a(1,h(.068,.13),e),a(1,h(.045,.225),n),a(1,l(.056,.046,Pr-.12),i,[0,0,Pr/2]),a(1,l(.0575,.0565,.03),t,[0,0,.13]),a(1,new nr(.1,.036,.15,4,.016),i,[0,.062,Pr-.01]),a(1,new nr(.1,.036,.15,4,.016),i,[0,-.062,Pr-.01]),a(2,h(.052,.092),e),a(2,h(.034,.172),n),a(2,l(.043,.034,Pa-.1),i,[0,0,Pa/2]),a(2,l(.0445,.0435,.024),t,[0,0,.1]),a(3,h(.044,.086),e),a(4,new ps(.04,32,20),n,[0,0,.018]),a(5,l(.034,.034,.05),i,[0,0,.062]),a(5,l(.02,.02,.04),n,[0,0,.1]),a(5,l(.012,.012,.06),e,[0,0,.135]);let u=new Jn;r[5].add(u),u.position.z=oc;for(let f=0;f<3;f++){let m=new wt(l(.036-f*.002,.024,.018),e);m.position.z=-.009-f*.016,m.castShadow=!0,u.add(m)}return a(4,new nr(.05,.04,.06,3,.01),t,[.05,0,.045]),a(4,l(.014,.014,.02),e,[.05,0,.08]),{G:r,cup:u,paint:i}}function vp(i){let e=new Jn,t=document.createElement("canvas");t.width=t.height=512;let n=t.getContext("2d"),r=Ra(3);n.fillStyle="#7d7d7d",n.fillRect(0,0,512,512);for(let P=0;P<26e3;P++){let F=60+r()*150|0;n.fillStyle=`rgba(${F},${F},${F+4},.5)`;let D=.6+r()*1.5;n.fillRect(r()*512,r()*512,D,D)}let a=new na(t);a.wrapS=a.wrapT=as,a.repeat.set(46,46),a.anisotropy=8;let l=new Zi(60,60,220,220),h=l.attributes.position;for(let P=0;P<h.count;P++){let F=h.getX(P),D=h.getY(P),B=Math.hypot(F+.3,D),L=Math.min(1,Math.max(0,(B-1.7)/3));h.setZ(P,-.001+L*((Oi(F*.5,D*.5,1)-.5)*.5+(Oi(F*1.7,D*1.7,4)-.5)*.1)-Math.max(0,D-5)*.16)}l.computeVertexNormals();let u=new wt(l,new wn({color:"#4a4b54",map:a,bumpMap:a,bumpScale:.9,roughness:.88}));u.receiveShadow=!0,e.add(u);let f={t:{value:0}},m=new wt(new Zi(400,200,1,1),new bn({uniforms:f,transparent:!0,vertexShader:"varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`varying vec3 w;uniform float t;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){float d=w.y,a=n(vec2(w.x*.35,0.))*1.2+n(vec2(w.x*1.3,3.))*.35,s=sin(t*.42)*.55+.2,edge=5.9+a-s;if(d<edge)discard;float k=clamp((d-edge)/38.,0.,1.);vec3 c=mix(vec3(.30,.42,.47),vec3(.62,.66,.68),pow(k,.55));float r=n(vec2(w.x*.8,d*4.5-t*.7))*.6+n(vec2(w.x*2.7,d*13.-t*1.3))*.4;c+=(r-.5)*.16*(1.-k*.7);c=mix(c,vec3(.95,.72,.60),smoothstep(.55,.9,r)*.34*(1.-k));float f=smoothstep(.34,0.,d-edge)+smoothstep(.16,0.,abs(d-edge-1.3-a*.5-sin(t*.42+1.)*.3))*.6*n(vec2(w.x*3.,t*.2));c=mix(c,vec3(.97,.95,.92),clamp(f,0.,1.)*.85);gl_FragColor=vec4(c,smoothstep(0.,.12,d-edge));}`}));m.position.set(0,100,.012),e.add(m);let _=new wt(new ps(150,32,24),new bn({side:en,depthWrite:!1,vertexShader:"varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 d;void main(){float h=clamp(d.z,0.,1.);vec3 a=vec3(.985,.79,.66),b=vec3(.93,.83,.78),c=vec3(.60,.72,.78),x=mix(a,b,smoothstep(0.,.14,h));x=mix(x,c,smoothstep(.1,.62,h));vec3 s=normalize(vec3(.55,.82,.12));float g=max(dot(normalize(d),s),0.);x+=vec3(.30,.14,.03)*pow(g,14.)+vec3(.5,.36,.2)*pow(g,420.);if(d.z<0.)x=vec3(.62,.66,.68);gl_FragColor=vec4(x,1.);}"}));e.add(_);let g=new wn({color:"#59666f",roughness:1});for(let[P,F,D,B,L,v]of[[-26,62,5,3,5.4,1],[-19,66,2.4,2,2.4,2],[-15.5,64,1,1,1,6]]){let w=new fs(1,24),z=w.attributes.position;for(let H=0;H<z.count;H++){let N=z.getX(H),W=z.getY(H),K=z.getZ(H),ie=.6+Oi(N*1.7+v*7,W*1.7,K*1.1)*.55+Oi(N*5+v,W*5,K*3)*.2;z.setXYZ(H,N*ie*D*(1-Math.max(0,K)*.35),W*ie*B,K*ie*L)}w.computeVertexNormals();let k=new wt(w,g);k.position.set(P,F,-.2),e.add(k)}let x=new Sr(new fs(1,2),new wn({roughness:.8}),i?260:620),b=new Ct,I=new zn,M=new Sn,S=new Qe;for(let P=0;P<x.count;P++){let F,D;do{let v=r()*6.283,w=1.55+r()**1.6*6;F=Math.cos(v)*w-.3,D=Math.sin(v)*w}while(D>4.8);let B=.008+r()**3*.05;I.set(0,0,r()*6.28),M.setFromEuler(I);let L=Math.min(1,Math.max(0,(Math.hypot(F+.3,D)-1.7)/3));b.compose(new Z(F,D,B*.2+L*((Oi(F*.5,D*.5,1)-.5)*.5+(Oi(F*1.7,D*1.7,4)-.5)*.1)),M,new Z(B*1.4,B,B*.6)),x.setMatrixAt(P,b),x.setColorAt(P,S.set(pc[r()*pc.length|0][r()*2|0]).multiplyScalar(.55+r()*.4))}return x.castShadow=x.receiveShadow=!0,e.add(x),{g:e,tick:P=>{f.t.value=P}}}var mc=class{constructor(){let e=this.C=new AudioContext,t=this.out=e.createGain();t.gain.value=.7;let n=e.createDynamicsCompressor();t.connect(n).connect(e.destination);let r=this.noise=e.createBuffer(1,e.sampleRate*4,e.sampleRate),a=r.getChannelData(0);for(let _=0;_<a.length;_++)a[_]=Math.random()*2-1;let l=e.createBufferSource(),h=e.createBiquadFilter(),u=this.sea=e.createGain(),f=e.createOscillator(),m=e.createGain();l.buffer=r,l.loop=!0,h.type="lowpass",h.frequency.value=520,u.gain.value=.05,f.frequency.value=.11,m.gain.value=.03,f.connect(m).connect(u.gain),l.connect(h).connect(u).connect(t),l.start(),f.start(),this.hum=e.createGain(),this.hum.gain.value=0,this.f=e.createBiquadFilter(),this.f.type="bandpass",this.f.frequency.value=520,this.f.Q.value=1.2,this.o=[0,9].map(_=>{let g=e.createOscillator();return g.type="triangle",g.frequency.value=90,g.detune.value=_,g.connect(this.f),g.start(),g}),this.f.connect(this.hum).connect(t),this.last=0}burst(e,t,n,r,a="bandpass"){let l=this.C,h=l.currentTime,u=l.createBufferSource(),f=l.createBiquadFilter(),m=l.createGain();u.buffer=this.noise,f.type=a,f.frequency.value=e,f.Q.value=t,m.gain.setValueAtTime(n,h),m.gain.exponentialRampToValueAtTime(1e-4,h+r),u.connect(f).connect(m).connect(this.out),u.start(h,Math.random()*3),u.stop(h+r+.02)}knock(e,t=1){let n=this.C;if(n.currentTime-this.last<.02)return;this.last=n.currentTime,e=Math.min(1,e);let r=(.93+Math.random()*.14)/t;this.burst(950*r,9,e*2.2,.07),this.burst(2300*r,12,e*1.2,.035),this.burst(170,1,e*.8,.09,"lowpass")}motor(e){let t=this.C.currentTime;this.hum.gain.setTargetAtTime(Math.min(.09,e*.05),t,.06);for(let n of this.o)n.frequency.setTargetAtTime(110+90*Math.min(2.5,e),t,.08)}air(e){this.burst(e?1400:2600,.8,.16,e?.28:.16,"highpass")}tick(e){let t=this.C,n=t.currentTime,r=t.createOscillator(),a=t.createGain();r.frequency.value=e?1318:392,a.gain.setValueAtTime(e?.028:.014,n),a.gain.exponentialRampToValueAtTime(1e-4,n+.09),r.connect(a).connect(this.out),r.start(n),r.stop(n+.1)}};var ar=i=>document.querySelector(i),As=matchMedia("(pointer:coarse)").matches,Cs=(i,e,t)=>Math.max(e,Math.min(t,i)),Cb=new URLSearchParams(location.search),ki=new ec({canvas:ar("#gl"),antialias:!0,powerPreference:"high-performance"});ki.setPixelRatio(Math.min(devicePixelRatio,As?1.5:2));ki.shadowMap.enabled=!0;ki.shadowMap.type=Mr;ki.toneMapping=ma;ki.toneMappingExposure=1.02;var Fn=new yr;Fn.fog=new Zs("#d9cbc3",9,60);Fn.environment=new Ms(ki).fromScene(new ic,.04).texture;Fn.environmentIntensity=.42;var Hn=new pn(32,1,.05,400);Hn.up.set(0,0,1);var Bi=new gs("#ffd2a8",4.2);Bi.position.set(3.4,2.6,2.7);Bi.castShadow=!0;Bi.shadow.mapSize.set(As?2048:4096,As?2048:4096);Object.assign(Bi.shadow.camera,{left:-2.6,right:2.6,top:2.6,bottom:-2.6,near:.5,far:12});Bi.shadow.bias=-3e-4;Bi.shadow.normalBias=.008;Bi.shadow.radius=5;Fn.add(Bi,Bi.target,new la("#cfe2ee","#4b4048",1.1));var Ap=new gs("#ffe9dc",1.7);Ap.position.set(1.6,-4,2.4);Fn.add(Ap);var Cp=vp(As),Da=_p();Fn.add(Cp.g);for(let i of Da.G)Fn.add(i);var rr=Cr.length,we=window.__c={mode:"load",cam:Hn,R:ki,W:Fn,beach:+Cb.get("beach")||5,best:0,thinking:!0,tries:0,stay:0,log:[]},Rp,Ze;var or=[],Pt=[],ii=null,Mi=0,Ir=0,bc=0,ir=[],xu=0,Fr=0,Lr=-1,qt=null,yc=0,Nr,_u=!1,du=0,fu=0,Pp=0,vu=0,yu=1;var pu=0,mu=1,hn=(i,e="",t=0)=>{let n=ar("#say");n.replaceChildren(i,...e?[Object.assign(document.createElement("small"),{textContent:e})]:[]),n.classList.toggle("v",!!i),clearTimeout(hn.t),t&&(hn.t=setTimeout(()=>n.classList.remove("v"),t*1e3))},sr=Array.from({length:Math.max(1,Math.min(As?2:4,(navigator.hardwareConcurrency||4)-2))},()=>{let i=new Worker("worker.js",{type:"module"});return i.onmessage=e=>Rb(e.data),i}),Ip=i=>new bn({transparent:!0,depthWrite:!1,uniforms:{c:{value:new Qe(i)},o:{value:1},f:{value:.035}},vertexShader:"varying vec3 n,v;void main(){vec4 p=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;v=-p.xyz;gl_Position=projectionMatrix*p;}",fragmentShader:"varying vec3 n,v;uniform vec3 c;uniform float o,f;void main(){float r=1.-abs(dot(normalize(n),normalize(v)));gl_FragColor=vec4(c,(f+pow(r,2.6)*.6)*o);}"}),yp=new Qe("#12b4ee"),xp=new Qe("#ff3a1c"),Su=Ip("#8ff1ff");Su.uniforms.f.value=.3;var xc=Array.from({length:As?26:48},()=>{let i=new wt(new cn,Ip("#8ff1ff"));return i.visible=!1,i.renderOrder=3,Fn.add(i),{m:i,t:9,o:null}}),bi=new wt(new cn,Su);bi.visible=!1;bi.renderOrder=4;Fn.add(bi);var Lp=(i,e,t=0)=>{i.position.set(e[t],e[t+1],e[t+2]),i.quaternion.set(e[t+4],e[t+5],e[t+6],e[t+3])},Ur=()=>Array.from({length:rr},(i,e)=>Ze.pose(e)),Na=i=>{let e=Ze.pose(i),t=0;for(let n of Ze.verts[i])t=Math.max(t,ti(e.slice(3),n)[2]);return t+e[2]},ri=i=>{we.mode=i,Mi=0};function wc(i){we.beach=i;let e=Cr.map((t,n)=>i*20+n);Ze&&(Ze.d.delete(),Ze.k.delete(),Ze.m.delete()),Ze=we.bot=new sc(Rp,e);for(let t of or)Fn.remove(t),t.geometry.dispose();or=e.map((t,n)=>{let r=new wt(mp(Ze.verts[n],n,t),gp());return r.castShadow=r.receiveShadow=!0,r.userData.i=n,Fn.add(r),r}),sr.forEach((t,n)=>t.postMessage({set:e,seed:i*10+n})),Pt=we.pile=[],ii=null,Lr=-1,Ua(),Ir=1.6,we.backs=0,we.ban=-1,ri("look"),Dr()}var Ua=()=>{bc++,sr.forEach(i=>i.postMessage({stop:!0})),ir=[],Fa.length=0,xu=0,we.list=null;for(let i of xc)i.m.visible=!1,i.t=9;bi.visible=!1};function gu(){let i=[],e=-1;for(let n of Pt){let r=Ze.pose(n);if(r[2]>e+.015&&Math.hypot(r[0],r[1])<.16&&(i.length||Na(n)<.24))i.push(n),e=r[2];else break}let t=Pt.length-i.length;return Pt=we.pile=i,t}var Sp=i=>{let e=Ze.pose(i),t=Math.hypot(e[0]-Vn[0],e[1]-Vn[1]);return t>.3&&t<1.12&&e[2]<.3},Sc=()=>Array.from({length:rr},(i,e)=>e).filter(i=>!Pt.includes(i));function Oa(){let i=Sc().find(l=>{let h=Ze.pose(l);return Math.hypot(h[0],h[1])<.3&&Sp(l)});if(i!==void 0){let l=Ur(),h=Mu(i,l),u=Ze.pose(i);return ii=Ze.place(i,[h[0],h[1],u[2]+.01,...u.slice(3)],[]),we.clearing=!0,hn("This one is in the way.","",4),ri("act")}let e=Sc().filter(Sp),t=e.length>1?e.filter(l=>l!==we.ban):e;if(!t.length)return Dp();let n=Lr>=0&&t.includes(Lr)?[Lr]:Fr?t:t.slice(0,3),r=Ur();Ua(),ri("think"),we.now=n;let a=we.thinking?Math.ceil(80/sr.length):1;(we.thinking?sr:sr.slice(0,1)).forEach(l=>l.postMessage({job:bc,pose:r,pile:Pt,free:n,n:a}))}var Fa=[],gc=0;function Rb(i){i.job===bc&&we.mode==="think"&&Fa.push(i)}function Pb(i){if(i.end){xu++;return}if(i.sure!==void 0){let t=we.list[i.i];t.sure=i.sure,we.sured++;let n=xc.reduce((r,a)=>r.t>a.t?r:a);n.o=t,n.t=0,n.sure=!0,n.m.geometry=or[t.i].geometry,n.m.material.uniforms.c.value=i.sure>=4?yp:xp,Nr?.tick(i.sure>=4),we.ev?.push(["tick",i.sure>=4?2:0]);return}ir.push(i.o),we.thinking&&(we.tries++,i.o.stay&&we.stay++,Nr?.tick(i.o.stay),we.ev?.push(["tick",i.o.stay?1:0]));let e=xc.reduce((t,n)=>t.t>n.t?t:n);e.o=i.o,e.t=0,e.m.geometry=or[i.o.i].geometry,e.m.material.uniforms.c.value=i.o.stay?yp:xp,e.m.renderOrder=i.o.stay?5:3,Dr()}function Ib(){let i=Ze.held,e=Na(Pt.at(-1)??0);if(bi.visible=!1,we.clearing=!0,Ze.path=null,Ze.ang=Ze.ang.map((l,h)=>Ze.d.qpos[rr*7+h]),hn("The tower moved. It looks again.","",4),i<0){ii=Ze.do(Rr,1);return}let t=Ur(),n=Mu(i,t),r=t[i],a=0;for(let l of Ze.verts[i])a=Math.min(a,ti(r.slice(3),l)[2]);ii=(function*(){let l=[...Ze.ang];l[1]-=.25,yield*Ze.do(l,.6),yield*Ze.put(i,[n[0],n[1],.012-a,...r.slice(3)],[])})()}var Mu=(i,e)=>cu(rr).map(t=>[t,Math.min(...e.map((n,r)=>r===i?9:Math.hypot(n[0]-t[0],n[1]-t[1])))]).sort((t,n)=>n[1]-t[1])[0][0];function Lb(){let i=ir[0];if(we.thinking){if(!we.list){we.list=hp(ir),we.sured=0,we.list.forEach((n,r)=>{n.n=r});let t=Ur();sr.forEach((n,r)=>n.postMessage({job:bc,pose:t,pile:Pt,doubt:we.list.filter((a,l)=>l%sr.length===r)})),we.list.length&&hn(`${ir.filter(n=>n.stay).length} of ${ir.length} stayed up.`,"It tries the best eight again, with a shaky hand.".replace("eight",["none","one","two","three","four","five","six","seven","eight"][we.list.length]),6),Mi=0}if(we.sured<we.list.length||Mi<.9&&we.list.length)return;if(i=up(we.list),!i)return++Fr<3?(hn("Too risky. It thinks again.","",3),Oa()):Dp()}let e=ir.filter(t=>t.stay);we.last={ok:e.length,of:ir.length,best:i},Fr=0,Lr>=0&&(Lr=-1),bi.geometry=or[i.i].geometry,Lp(bi,i.start),bi.visible=!0,ii=Ze.place(i.i,i.start,Pt),we.clearing=!1,we.snap=Ur(),we.target=i,ri("act"),hn(we.thinking?"This one.":"No thinking. It takes the first idea.",we.thinking?`It stayed up ${i.sure} times out of 6 with a shaky hand.`:"",5)}function Db(){let i=Pt.at(-1),e=Ur(),t=Mu(i,e),n=e[i],r=0;for(let a of Ze.verts[i])r=Math.min(r,ti(n.slice(3),a)[2]);we.backs++,we.ban=i,Pt.pop(),Fr=0,Ua(),ii=Ze.place(i,[t[0],t[1],.012-r,...n.slice(3)],[]),we.clearing=!0,Dr(),hn("Nothing fits on that one.","It takes it off again and tries another.",6),ri("act")}function Dp(){if(we.thinking&&Pt.length>1&&we.backs<4&&Sc().length>0)return Db();Fr=0,ri("rest");let i=Pt.length?Na(Pt.at(-1)):0;if(!Pt.length)return hn("No stone is within reach.","Press New stones.");hn(`${Pt.length} stones, ${Math.round(i*100)} centimetres.`,Sc().length?"Nothing else would stay on top. Shake the beach, or pull a stone out.":"Every stone is used. Shake the beach, or pull a stone out.")}function Dr(){let i=Pt.length?Na(Pt.at(-1)):0;ar("#h").textContent=`${Math.round(i*100)} cm`,ar("#k").innerHTML=`${Pt.length} ${Pt.length===1?"stone":"stones"} up<span>, ${we.tries} dropped in its head</span>`}function Fb(i){if(yc+=i,Mi+=i,Cp.tick(yc),!Ze)return;let e=Math.min(16,Math.round((_c+=i)/.004));_c-=e*.004,_c>.05&&(_c=0);let t=Da.v0||Ze.ang;for(let r=0;r<e;r++){if(qt?.i>=0&&Ob(),we.quake>0){we.quake-=.004;for(let a=0;a<rr;a++)Ze.d.qvel[a*6]+=Math.sin(we.quake*47+a)*.035,Ze.d.qvel[a*6+1]+=Math.cos(we.quake*39+a*.3)*.035}if(we.mode==="act"&&ii){let a=Ze.held;ii.next().done&&(ii=null,ri("look"),Ir=.5,Nb()),Ze.held!==a&&(Nr?.air(Ze.held>=0),we.ev?.push(["air",Ze.held>=0?1:0]))}Ze.step(),Ub()}if(we.mode==="act"&&ii&&!we.clearing&&Pt.length&&(wp+=i)>.2){wp=0;let r=Pt.length;Pt.every((l,h)=>{let u=Ze.pose(l),f=we.snap?.[l];return!f||Math.hypot(u[0]-f[0],u[1]-f[1],u[2]-f[2])<.035})||(gu(),Dr(),Ib())}if(we.mode==="look"&&Mi>Ir){gu()&&hn("It fell. It starts again from what still stands.","",5);let r=0;for(let a=0;a<rr*6;a++)r=Math.max(r,Math.abs(Ze.d.qvel[a]));(r<.12||Mi>5)&&(Dr(),Oa())}if(we.mode==="think")for(gc=Math.min(gc+i*(we.list?9:we.rate||64),4);Fa.length&&(gc>=1||Fa[0].end);){let r=Fa.shift();r.end||gc--,Pb(r)}if(we.mode==="think"&&xu>=(we.thinking?sr.length:1)&&Mi>(we.thinking?1.6:.3)&&Lb(),we.mode==="rest"&&!qt){let r=Pt.length;gu()?(Dr(),hn("It starts again from what still stands.","",4),Ir=1.2,ri("look")):Mi>40&&!we.film&&wc(we.beach+1)}or.forEach((r,a)=>Lp(r,Ze.d.qpos,a*7)),Da.G.forEach((r,a)=>{let l=Ze.links[a],h=Ze.d.xpos,u=Ze.d.xquat;r.position.set(h[l*3],h[l*3+1],h[l*3+2]),r.quaternion.set(u[l*4+1],u[l*4+2],u[l*4+3],u[l*4])}),Da.cup.scale.z+=((Ze.held>=0?.62:1)-Da.cup.scale.z)*Math.min(1,i*14);for(let r of xc){r.t+=i;let a=r.o&&r.t<1.5;if(r.m.visible=!!a,!a)continue;let l=Cs(r.t/.9*9,0,9),h=Math.floor(l),u=Math.min(9,h+1),f=r.o.track;r.m.position.set(...[0,1,2].map(m=>f[h*7+m]+(f[u*7+m]-f[h*7+m])*(l-h))),Mp.set(f[h*7+4],f[h*7+5],f[h*7+6],f[h*7+3]),bp.set(f[u*7+4],f[u*7+5],f[u*7+6],f[u*7+3]),r.m.quaternion.slerpQuaternions(Mp,bp,l-h),r.m.material.uniforms.o.value=(r.o.stay?Pt.length?.9:.2:.55)*Math.min(1,r.t*8)*Cs((1.5-r.t)/.5,0,1)}bi.visible&&(Su.uniforms.o.value=.85+Math.sin(yc*5)*.15,(we.mode!=="act"||Ze.held<0&&Mi>4)&&(bi.visible=!1));let n=0;for(let r=0;r<6;r++)n+=Math.abs(Ze.d.qvel[rr*6+r]);Nr?.motor(n),we.mv=n,Bb(i)}var Mp=new Sn,bp=new Sn,_c=0,wp=0;function Nb(){if(we.clearing)return;let i=we.target,e=Ze.pose(i.i),t=Math.hypot(e[0]-i.end[0],e[1]-i.end[1],e[2]-i.end[2]);t<.05?(Pt.push(i.i),we.ban=-1,we.log.push([i.i,+(t*1e3).toFixed(1)]),Dr(),hn(`Down, ${Math.max(1,Math.round(t*1e3))} mm from the plan.`,"",3.5)):hn(we.thinking?"That was not the plan.":"And that is why it thinks.","",4.5)}var Ep=[];function Ub(){let i=Ze.d.qvel;for(let e=0;e<rr;e++){let t=Math.hypot(i[e*6],i[e*6+1],i[e*6+2]),n=Ep[e]??t;n-t>.11&&e!==Ze.held&&(Nr?.knock((n-t)*1.3,Cr[e]),we.ev?.push(["knock",n-t,Cr[e]])),Ep[e]=t}}var Mc=new fa,Fp=i=>new st(i.clientX/innerWidth*2-1,1-i.clientY/innerHeight*2),Np=i=>(Mc.setFromCamera(Fp(i),Hn),Mc.intersectObjects(or)[0]),Up=new yn,vc=new Z;function Ob(){let i=qt.i,e=Ze.d,t=Ze.bid[i],n=Ze.m.body_mass[t];if(qt.at){for(let r=0;r<3;r++)e.xfrc_applied[t*6+r]=Cs((qt.at[r]-e.qpos[i*7+r])*90-e.qvel[i*6+r]*16,-28,28)*n+(r===2?9.81*n:0);for(let r=3;r<6;r++)e.xfrc_applied[t*6+r]=-e.qvel[i*6+r]*.02*n}}var Or=ar("#gl");Or.addEventListener("pointerdown",i=>{Ba(),Or.setPointerCapture(i.pointerId);let e=Np(i);if(qt={i:e&&e.object.userData.i!==Ze?.held?e.object.userData.i:-1,x:i.clientX,y:i.clientY,m:0},qt.i>=0){let t=Hn.getWorldDirection(new Z);t.z=0,Up.setFromNormalAndCoplanarPoint(t.normalize(),or[qt.i].position)}});Or.addEventListener("pointermove",i=>{if(!qt){Or.style.cursor=Ze&&Np(i)?"grab":"default";return}let e=i.clientX-qt.x,t=i.clientY-qt.y;qt.m+=Math.abs(e)+Math.abs(t),qt.x=i.clientX,qt.y=i.clientY,qt.i<0?(Pp-=e*.005,vu=Cs(vu+t*.003,-.08,.9)):qt.m>6&&(Mc.setFromCamera(Fp(i),Hn),Mc.ray.intersectPlane(Up,vc)&&(qt.at=[vc.x,vc.y,Math.max(.05,vc.z)]))});var Op=()=>{if(!qt)return;let i=qt.i;i>=0&&(Ze.d.xfrc_applied.fill(0),qt.m<=6&&!Pt.includes(i)&&we.mode!=="act"?(Lr=i,hn("It will use that one next.","",3),(we.mode==="rest"||we.mode==="think")&&(Fr=0,Oa())):qt.m>6&&we.mode==="think"&&(Ua(),Ir=1,ri("look"))),qt=null};Or.addEventListener("pointerup",Op);Or.addEventListener("pointercancel",Op);Or.addEventListener("wheel",i=>{yu=Cs(yu*(1+i.deltaY*8e-4),.6,1.5)},{passive:!0});function Ba(){if(!_u){_u=!0,document.body.classList.add("on");try{we.film||(Nr=we.A=new mc)}catch{}}Nr?.C?.resume?.()}ar("#shake").onclick=()=>{Ba(),we.quake=1.1,we.mode==="think"&&(Ua(),Ir=1.6,ri("look")),we.mode==="rest"&&(Ir=1.8,ri("look")),we.backs=0};ar("#mind").onclick=i=>{Ba(),we.thinking=!we.thinking,i.currentTarget.setAttribute("aria-pressed",!we.thinking),i.currentTarget.textContent=we.thinking?"Stop it thinking":"Let it think",hn(we.thinking?"It thinks again.":"Now it takes the first idea it has.","",4),we.mode==="think"&&(Fr=0,Oa())};ar("#new").onclick=()=>{Ba(),hn(""),wc(we.beach+1)};function Bb(i){if(du+=(Pp-du)*Math.min(1,i*7),fu+=(vu-fu)*Math.min(1,i*7),pu+=((Pt.length?Na(Pt.at(-1)):0)-pu)*Math.min(1,i*1.2),we.view)return we.view(Hn,i);let e=innerWidth/innerHeight,t=Cs((e-.6)/1,0,1),n=-1.02+du+Math.sin(yc*.08)*.05,r=(2.45+(1-t)*1.75)*yu,a=-.05+fu,l=[-.27,0,.43+pu*.08+(1-t)*.1];Hn.position.set(l[0]+Math.cos(n)*Math.cos(a)*r,l[1]+Math.sin(n)*Math.cos(a)*r,Math.max(.12,l[2]+Math.sin(a)*r)),Hn.lookAt(...l);let h=we.film?0:Math.round(-innerWidth*.13*t*(_u?mu+=(.35-mu)*Math.min(1,i*1.4):mu));Hn.setViewOffset(innerWidth,innerHeight,h,0,innerWidth,innerHeight)}var Bp=()=>{ki.setSize(innerWidth,innerHeight,!1),Hn.aspect=innerWidth/innerHeight,Hn.updateProjectionMatrix()};addEventListener("resize",Bp);Bp();var Tp=0,kp=i=>{let e=Math.min(.05,(i-Tp)/1e3||0);Tp=i,Fb(e),ki.render(Fn,Hn),requestAnimationFrame(kp)};we.api={beach:wc,think:Oa,say:hn,start:Ba,stop:()=>{ii=null},get t(){return Mi}};we.poses=Ur;lp({locateFile:i=>new URL(i,location.href).href}).then(i=>{Rp=i,wc(we.beach),document.body.classList.add("ready"),requestAnimationFrame(kp)});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
