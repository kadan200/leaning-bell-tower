var er={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},nr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Td=0,Lh=1,Ad=2;var pa=1,Rd=2,co=3,ir=0,Ri=1,_i=2,gr=0,ho=1,Dh=2,Nh=3,Uh=4,Cd=5;var _r=100,Pd=101,Id=102,Ld=103,Dd=104,Nd=200,Ud=201,Fd=202,Od=203,Fh=204,Oh=205,Bd=206,zd=207,Hd=208,kd=209,Gd=210,Vd=211,Wd=212,Xd=213,qd=214,hl=0,Yr=1,ul=2,Zr=3,dl=4,fl=5,pl=6,ml=7,Bh=0,Yd=1,Zd=2,xs=0,zh=1,Hh=2,kh=3,Gh=4,Vh=5,Wh=6,ma=7;var Xh=300,xr=301,uo=302,fo=303,Gl=304,Jr=1e3,Zi=1001,Kr=1002,Xn=1003,Jd=1004;var ga=1005;var hi=1006,Vl=1007;var as=1008;var Ii=1009,qh=1010,Yh=1011,po=1012,Wl=1013,Gi=1014,$i=1015,ls=1016,Xl=1017,ql=1018,vr=1020,Zh=35902,Jh=35899,Kh=1021,$h=1022,cs=1023,Is=1026,Ns=1027,Yl=1028,Zl=1029,sr=1030,Jl=1031;var Kl=1033,_a=33776,xa=33777,va=33778,ya=33779,$l=35840,jl=35841,Ql=35842,tc=35843,ec=36196,nc=37492,ic=37496,sc=37488,rc=37489,Ma=37490,oc=37491,ac=37808,lc=37809,cc=37810,hc=37811,uc=37812,dc=37813,fc=37814,pc=37815,mc=37816,gc=37817,_c=37818,xc=37819,vc=37820,yc=37821,Mc=36492,Sc=36494,bc=36495,Ec=36283,wc=36284,Sa=36285,Tc=36286;var Oo=2300,gl=2301,ll=2302,yh=2303,Mh=2400,Sh=2401,bh=2402;var Kd=3200,Ac=3201;var Rc=0,$d=1,ji="",gi="srgb",Bo="srgb-linear",zo="linear",An="srgb";var cl=7680;var jd=519,Qd=512,tf=513,ef=514,jh=515,nf=516,sf=517,Qh=518,tu=519,rf=35044;var eu="300 es",Ji=2e3,$r=2001;function Op(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Bp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ho(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function of(){let i=Ho("canvas");return i.style.display="block",i}var qu={},jr=null;function nu(...i){let t="THREE."+i.shift();jr?jr("log",t,...i):console.log(t,...i)}function af(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Xe(...i){i=af(i);let t="THREE."+i.shift();if(jr)jr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ye(...i){i=af(i);let t="THREE."+i.shift();if(jr)jr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Lo(...i){let t=i.join(" ");t in qu||(qu[t]=!0,Xe(...i))}function lf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var cf={[hl]:hl,[ul]:pl,[dl]:dl,[Zr]:fl,[Yr]:Yr,[pl]:ul,[ml]:ml,[fl]:Zr},rs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},vi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Yu=1234567,Do=Math.PI/180,Qr=180/Math.PI;function yr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(vi[i&255]+vi[i>>8&255]+vi[i>>16&255]+vi[i>>24&255]+"-"+vi[t&255]+vi[t>>8&255]+"-"+vi[t>>16&15|64]+vi[t>>24&255]+"-"+vi[e&63|128]+vi[e>>8&255]+"-"+vi[e>>16&255]+vi[e>>24&255]+vi[n&255]+vi[n>>8&255]+vi[n>>16&255]+vi[n>>24&255]).toLowerCase()}function hn(i,t,e){return Math.max(t,Math.min(e,i))}function iu(i,t){return(i%t+t)%t}function zp(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Hp(i,t,e){return i!==t?(e-i)/(t-i):0}function No(i,t,e){return(1-e)*i+e*t}function kp(i,t,e,n){return No(i,t,1-Math.exp(-e*n))}function Gp(i,t=1){return t-Math.abs(iu(i,t*2)-t)}function Vp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Wp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Xp(i,t){return i+Math.floor(Math.random()*(t-i+1))}function qp(i,t){return i+Math.random()*(t-i)}function Yp(i){return i*(.5-Math.random())}function Zp(i){i!==void 0&&(Yu=i);let t=Yu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Jp(i){return i*Do}function Kp(i){return i*Qr}function $p(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function jp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function su(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Qp(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),f=r((t-n)/2),u=o((t-n)/2),d=r((n-t)/2),y=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*f,l*u,a*c);break;case"YZY":i.set(l*u,a*h,l*f,a*c);break;case"ZXZ":i.set(l*f,l*u,a*h,a*c);break;case"XZX":i.set(a*h,l*y,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*y,a*c);break;case"ZYZ":i.set(l*y,l*d,a*h,a*c);break;default:Xe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ru(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function hf(i,t){if(t.constructor===Float32Array)return i;let e=ru(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function uf(i,t){if(t.constructor===Float32Array)return i;let e=ru(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Cc={DEG2RAD:Do,RAD2DEG:Qr,generateUUID:yr,clamp:hn,euclideanModulo:iu,mapLinear:zp,inverseLerp:Hp,lerp:No,damp:kp,pingpong:Gp,smoothstep:Vp,smootherstep:Wp,randInt:Xp,randFloat:qp,randFloatSpread:Yp,seededRandom:Zp,degToRad:Jp,radToDeg:Kp,isPowerOfTwo:$p,ceilPowerOfTwo:jp,floorPowerOfTwo:su,setQuaternionFromProperEuler:Qp,normalize:uf,denormalize:hf},Ot=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=hn(this.x,t.x,e.x),this.y=hn(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=hn(this.x,t,e),this.y=hn(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(hn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(hn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Jn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],d=r[o+1],y=r[o+2],A=r[o+3];if(f!==A||l!==u||c!==d||h!==y){let p=l*u+c*d+h*y+f*A;p<0&&(u=-u,d=-d,y=-y,A=-A,p=-p);let m=1-a;if(p<.9995){let S=Math.acos(p),I=Math.sin(S);m=Math.sin(m*S)/I,a=Math.sin(a*S)/I,l=l*m+u*a,c=c*m+d*a,h=h*m+y*a,f=f*m+A*a}else{l=l*m+u*a,c=c*m+d*a,h=h*m+y*a,f=f*m+A*a;let S=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=S,c*=S,h*=S,f*=S}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],u=r[o+1],d=r[o+2],y=r[o+3];return t[e]=a*y+h*f+l*d-c*u,t[e+1]=l*y+h*u+c*f-a*d,t[e+2]=c*y+h*d+a*u-l*f,t[e+3]=h*y-a*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),u=l(n/2),d=l(s/2),y=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*d*y,this._y=c*d*f-u*h*y,this._z=c*h*y+u*d*f,this._w=c*h*f-u*d*y;break;case"YXZ":this._x=u*h*f+c*d*y,this._y=c*d*f-u*h*y,this._z=c*h*y-u*d*f,this._w=c*h*f+u*d*y;break;case"ZXY":this._x=u*h*f-c*d*y,this._y=c*d*f+u*h*y,this._z=c*h*y+u*d*f,this._w=c*h*f-u*d*y;break;case"ZYX":this._x=u*h*f-c*d*y,this._y=c*d*f+u*h*y,this._z=c*h*y-u*d*f,this._w=c*h*f+u*d*y;break;case"YZX":this._x=u*h*f+c*d*y,this._y=c*d*f+u*h*y,this._z=c*h*y-u*d*f,this._w=c*h*f-u*d*y;break;case"XZY":this._x=u*h*f-c*d*y,this._y=c*d*f-u*h*y,this._z=c*h*y+u*d*f,this._w=c*h*f+u*d*y;break;default:Xe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(hn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},X=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Zu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Zu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=hn(this.x,t.x,e.x),this.y=hn(this.y,t.y,e.y),this.z=hn(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=hn(this.x,t,e),this.y=hn(this.y,t,e),this.z=hn(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(hn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return $c.copy(this).projectOnVector(t),this.sub($c)}reflect(t){return this.sub($c.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(hn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},$c=new X,Zu=new Jn,Qe=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],y=n[8],A=s[0],p=s[3],m=s[6],S=s[1],I=s[4],M=s[7],O=s[2],D=s[5],v=s[8];return r[0]=o*A+a*S+l*O,r[3]=o*p+a*I+l*D,r[6]=o*m+a*M+l*v,r[1]=c*A+h*S+f*O,r[4]=c*p+h*I+f*D,r[7]=c*m+h*M+f*v,r[2]=u*A+d*S+y*O,r[5]=u*p+d*I+y*D,r[8]=u*m+d*M+y*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,u=a*l-h*r,d=c*r-o*l,y=e*f+n*u+s*d;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let A=1/y;return t[0]=f*A,t[1]=(s*c-h*n)*A,t[2]=(a*n-s*o)*A,t[3]=u*A,t[4]=(h*e-s*l)*A,t[5]=(s*r-a*e)*A,t[6]=d*A,t[7]=(n*l-c*e)*A,t[8]=(o*e-n*r)*A,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Lo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(jc.makeScale(t,e)),this}rotate(t){return Lo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(jc.makeRotation(-t)),this}translate(t,e){return Lo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(jc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},jc=new Qe,Ju=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ku=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function tm(){let i={enabled:!0,workingColorSpace:Bo,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===An&&(s.r=Ps(s.r),s.g=Ps(s.g),s.b=Ps(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===An&&(s.r=qr(s.r),s.g=qr(s.g),s.b=qr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ji?zo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Bo]:{primaries:t,whitePoint:n,transfer:zo,toXYZ:Ju,fromXYZ:Ku,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:gi},outputColorSpaceConfig:{drawingBufferColorSpace:gi}},[gi]:{primaries:t,whitePoint:n,transfer:An,toXYZ:Ju,fromXYZ:Ku,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:gi}}}),i}var vn=tm();function Ps(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function qr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Lr,_l=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Lr===void 0&&(Lr=Ho("canvas")),Lr.width=t.width,Lr.height=t.height;let s=Lr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Lr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ho("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ps(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ps(e[n]/255)*255):e[n]=Ps(e[n]);return{data:e,width:t.width,height:t.height}}else return Xe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},em=0,hr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=yr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Qc(s[o].image)):r.push(Qc(s[o]))}else r=Qc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Qc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?_l.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Xe("Texture: Unable to serialize Texture."),{})}var nm=0,th=new X,ui=class i extends rs{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Zi,s=Zi,r=hi,o=as,a=cs,l=Ii,c=i.DEFAULT_ANISOTROPY,h=ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nm++}),this.uuid=yr(),this.name="",this.source=new hr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ot(0,0),this.repeat=new Ot(1,1),this.center=new Ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(th).x}get height(){return this.source.getSize(th).y}get depth(){return this.source.getSize(th).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Xe(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Xe(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Xh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Jr:t.x=t.x-Math.floor(t.x);break;case Zi:t.x=t.x<0?0:1;break;case Kr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Jr:t.y=t.y-Math.floor(t.y);break;case Zi:t.y=t.y<0?0:1;break;case Kr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ui.DEFAULT_IMAGE=null;ui.DEFAULT_MAPPING=Xh;ui.DEFAULT_ANISOTROPY=1;var On=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],y=l[9],A=l[2],p=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-A)<.01&&Math.abs(y-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+A)<.1&&Math.abs(y+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let I=(c+1)/2,M=(d+1)/2,O=(m+1)/2,D=(h+u)/4,v=(f+A)/4,R=(y+p)/4;return I>M&&I>O?I<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(I),s=D/n,r=v/n):M>O?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=D/s,r=R/s):O<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(O),n=v/r,s=R/r),this.set(n,s,r,e),this}let S=Math.sqrt((p-y)*(p-y)+(f-A)*(f-A)+(u-h)*(u-h));return Math.abs(S)<.001&&(S=1),this.x=(p-y)/S,this.y=(f-A)/S,this.z=(u-h)/S,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=hn(this.x,t.x,e.x),this.y=hn(this.y,t.y,e.y),this.z=hn(this.z,t.z,e.z),this.w=hn(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=hn(this.x,t,e),this.y=hn(this.y,t,e),this.z=hn(this.z,t,e),this.w=hn(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(hn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},xl=class extends rs{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new On(0,0,t,e),this.scissorTest=!1,this.viewport=new On(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new ui({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:hi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new hr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ai=class extends xl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ko=class extends ui{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Xn,this.minFilter=Xn,this.wrapR=Zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var vl=class extends ui{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Xn,this.minFilter=Xn,this.wrapR=Zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ne=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,h,f,u,d,y,A,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,f,u,d,y,A,p)}set(t,e,n,s,r,o,a,l,c,h,f,u,d,y,A,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=f,m[14]=u,m[3]=d,m[7]=y,m[11]=A,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Dr.setFromMatrixColumn(t,0).length(),r=1/Dr.setFromMatrixColumn(t,1).length(),o=1/Dr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,d=o*f,y=a*h,A=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+y*c,e[5]=u-A*c,e[9]=-a*l,e[2]=A-u*c,e[6]=y+d*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,y=c*h,A=c*f;e[0]=u+A*a,e[4]=y*a-d,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=d*a-y,e[6]=A+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,y=c*h,A=c*f;e[0]=u-A*a,e[4]=-o*f,e[8]=y+d*a,e[1]=d+y*a,e[5]=o*h,e[9]=A-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,d=o*f,y=a*h,A=a*f;e[0]=l*h,e[4]=y*c-d,e[8]=u*c+A,e[1]=l*f,e[5]=A*c+u,e[9]=d*c-y,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,d=o*c,y=a*l,A=a*c;e[0]=l*h,e[4]=A-u*f,e[8]=y*f+d,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*f+y,e[10]=u-A*f}else if(t.order==="XZY"){let u=o*l,d=o*c,y=a*l,A=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+A,e[5]=o*h,e[9]=d*f-y,e[2]=y*f-d,e[6]=a*h,e[10]=A*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(im,t,sm)}lookAt(t,e,n){let s=this.elements;return Fi.subVectors(t,e),Fi.lengthSq()===0&&(Fi.z=1),Fi.normalize(),Bs.crossVectors(n,Fi),Bs.lengthSq()===0&&(Math.abs(n.z)===1?Fi.x+=1e-4:Fi.z+=1e-4,Fi.normalize(),Bs.crossVectors(n,Fi)),Bs.normalize(),za.crossVectors(Fi,Bs),s[0]=Bs.x,s[4]=za.x,s[8]=Fi.x,s[1]=Bs.y,s[5]=za.y,s[9]=Fi.y,s[2]=Bs.z,s[6]=za.z,s[10]=Fi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],y=n[2],A=n[6],p=n[10],m=n[14],S=n[3],I=n[7],M=n[11],O=n[15],D=s[0],v=s[4],R=s[8],j=s[12],V=s[1],Q=s[5],it=s[9],gt=s[13],$=s[2],ht=s[6],vt=s[10],ut=s[14],Dt=s[3],dt=s[7],Tt=s[11],Ct=s[15];return r[0]=o*D+a*V+l*$+c*Dt,r[4]=o*v+a*Q+l*ht+c*dt,r[8]=o*R+a*it+l*vt+c*Tt,r[12]=o*j+a*gt+l*ut+c*Ct,r[1]=h*D+f*V+u*$+d*Dt,r[5]=h*v+f*Q+u*ht+d*dt,r[9]=h*R+f*it+u*vt+d*Tt,r[13]=h*j+f*gt+u*ut+d*Ct,r[2]=y*D+A*V+p*$+m*Dt,r[6]=y*v+A*Q+p*ht+m*dt,r[10]=y*R+A*it+p*vt+m*Tt,r[14]=y*j+A*gt+p*ut+m*Ct,r[3]=S*D+I*V+M*$+O*Dt,r[7]=S*v+I*Q+M*ht+O*dt,r[11]=S*R+I*it+M*vt+O*Tt,r[15]=S*j+I*gt+M*ut+O*Ct,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],y=t[3],A=t[7],p=t[11],m=t[15],S=l*d-c*u,I=a*d-c*f,M=a*u-l*f,O=o*d-c*h,D=o*u-l*h,v=o*f-a*h;return e*(A*S-p*I+m*M)-n*(y*S-p*O+m*D)+s*(y*I-A*O+m*v)-r*(y*M-A*D+p*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],y=t[12],A=t[13],p=t[14],m=t[15],S=e*a-n*o,I=e*l-s*o,M=e*c-r*o,O=n*l-s*a,D=n*c-r*a,v=s*c-r*l,R=h*A-f*y,j=h*p-u*y,V=h*m-d*y,Q=f*p-u*A,it=f*m-d*A,gt=u*m-d*p,$=S*gt-I*it+M*Q+O*V-D*j+v*R;if($===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let ht=1/$;return t[0]=(a*gt-l*it+c*Q)*ht,t[1]=(s*it-n*gt-r*Q)*ht,t[2]=(A*v-p*D+m*O)*ht,t[3]=(u*D-f*v-d*O)*ht,t[4]=(l*V-o*gt-c*j)*ht,t[5]=(e*gt-s*V+r*j)*ht,t[6]=(p*M-y*v-m*I)*ht,t[7]=(h*v-u*M+d*I)*ht,t[8]=(o*it-a*V+c*R)*ht,t[9]=(n*V-e*it-r*R)*ht,t[10]=(y*D-A*M+m*S)*ht,t[11]=(f*M-h*D-d*S)*ht,t[12]=(a*j-o*Q-l*R)*ht,t[13]=(e*Q-n*j+s*R)*ht,t[14]=(A*I-y*O-p*S)*ht,t[15]=(h*O-f*I+u*S)*ht,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,u=r*c,d=r*h,y=r*f,A=o*h,p=o*f,m=a*f,S=l*c,I=l*h,M=l*f,O=n.x,D=n.y,v=n.z;return s[0]=(1-(A+m))*O,s[1]=(d+M)*O,s[2]=(y-I)*O,s[3]=0,s[4]=(d-M)*D,s[5]=(1-(u+m))*D,s[6]=(p+S)*D,s[7]=0,s[8]=(y+I)*v,s[9]=(p-S)*v,s[10]=(1-(u+A))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Dr.set(s[0],s[1],s[2]).length(),a=Dr.set(s[4],s[5],s[6]).length(),l=Dr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ns.copy(this);let c=1/o,h=1/a,f=1/l;return ns.elements[0]*=c,ns.elements[1]*=c,ns.elements[2]*=c,ns.elements[4]*=h,ns.elements[5]*=h,ns.elements[6]*=h,ns.elements[8]*=f,ns.elements[9]*=f,ns.elements[10]*=f,e.setFromRotationMatrix(ns),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=Ji,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),y,A;if(l)y=r/(o-r),A=o*r/(o-r);else if(a===Ji)y=-(o+r)/(o-r),A=-2*o*r/(o-r);else if(a===$r)y=-o/(o-r),A=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=y,c[14]=A,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Ji,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),d=-(n+s)/(n-s),y,A;if(l)y=1/(o-r),A=o/(o-r);else if(a===Ji)y=-2/(o-r),A=-(o+r)/(o-r);else if(a===$r)y=-1/(o-r),A=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=y,c[14]=A,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Dr=new X,ns=new Ne,im=new X(0,0,0),sm=new X(1,1,1),Bs=new X,za=new X,Fi=new X,$u=new Ne,ju=new Jn,zi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(hn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-hn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(hn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-hn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(hn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-hn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Xe("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return $u.makeRotationFromQuaternion(t),this.setFromRotationMatrix($u,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ju.setFromEuler(this),this.setFromQuaternion(ju,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};zi.DEFAULT_ORDER="XYZ";var to=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},rm=0,Qu=new X,Nr=new Jn,ws=new Ne,Ha=new X,wo=new X,om=new X,am=new Jn,td=new X(1,0,0),ed=new X(0,1,0),nd=new X(0,0,1),id={type:"added"},lm={type:"removed"},Ur={type:"childadded",child:null},eh={type:"childremoved",child:null},Mi=class i extends rs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rm++}),this.uuid=yr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new X,e=new zi,n=new Jn,s=new X(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ne},normalMatrix:{value:new Qe}}),this.matrix=new Ne,this.matrixWorld=new Ne,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new to,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Nr.setFromAxisAngle(t,e),this.quaternion.multiply(Nr),this}rotateOnWorldAxis(t,e){return Nr.setFromAxisAngle(t,e),this.quaternion.premultiply(Nr),this}rotateX(t){return this.rotateOnAxis(td,t)}rotateY(t){return this.rotateOnAxis(ed,t)}rotateZ(t){return this.rotateOnAxis(nd,t)}translateOnAxis(t,e){return Qu.copy(t).applyQuaternion(this.quaternion),this.position.add(Qu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(td,t)}translateY(t){return this.translateOnAxis(ed,t)}translateZ(t){return this.translateOnAxis(nd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ws.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ha.copy(t):Ha.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),wo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ws.lookAt(wo,Ha,this.up):ws.lookAt(Ha,wo,this.up),this.quaternion.setFromRotationMatrix(ws),s&&(ws.extractRotation(s.matrixWorld),Nr.setFromRotationMatrix(ws),this.quaternion.premultiply(Nr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ye("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(id),Ur.child=t,this.dispatchEvent(Ur),Ur.child=null):Ye("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(lm),eh.child=t,this.dispatchEvent(eh),eh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ws.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ws.multiply(t.parent.matrixWorld)),t.applyMatrix4(ws),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(id),Ur.child=t,this.dispatchEvent(Ur),Ur.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wo,t,om),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wo,am,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),d=o(t.animations),y=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),y.length>0&&(n.nodes=y)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Mi.DEFAULT_UP=new X(0,1,0);Mi.DEFAULT_MATRIX_AUTO_UPDATE=!0;Mi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ei=class extends Mi{constructor(){super(),this.isGroup=!0,this.type="Group"}},cm={type:"move"},eo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ei,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ei,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ei,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let A of t.hand.values()){let p=e.getJointPose(A,n),m=this._getHandJoint(c,A);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,y=.005;c.inputState.pinching&&u>d+y?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-y&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(cm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ei;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},df={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zs={h:0,s:0,l:0},ka={h:0,s:0,l:0};function nh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Me=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=gi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,vn.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=vn.workingColorSpace){return this.r=t,this.g=e,this.b=n,vn.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=vn.workingColorSpace){if(t=iu(t,1),e=hn(e,0,1),n=hn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=nh(o,r,t+1/3),this.g=nh(o,r,t),this.b=nh(o,r,t-1/3)}return vn.colorSpaceToWorking(this,s),this}setStyle(t,e=gi){function n(r){r!==void 0&&parseFloat(r)<1&&Xe("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Xe("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Xe("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=gi){let n=df[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Xe("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ps(t.r),this.g=Ps(t.g),this.b=Ps(t.b),this}copyLinearToSRGB(t){return this.r=qr(t.r),this.g=qr(t.g),this.b=qr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=gi){return vn.workingToColorSpace(yi.copy(this),t),Math.round(hn(yi.r*255,0,255))*65536+Math.round(hn(yi.g*255,0,255))*256+Math.round(hn(yi.b*255,0,255))}getHexString(t=gi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=vn.workingColorSpace){vn.workingToColorSpace(yi.copy(this),e);let n=yi.r,s=yi.g,r=yi.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=vn.workingColorSpace){return vn.workingToColorSpace(yi.copy(this),e),t.r=yi.r,t.g=yi.g,t.b=yi.b,t}getStyle(t=gi){vn.workingToColorSpace(yi.copy(this),t);let e=yi.r,n=yi.g,s=yi.b;return t!==gi?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(zs),this.setHSL(zs.h+t,zs.s+e,zs.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(zs),t.getHSL(ka);let n=No(zs.h,ka.h,e),s=No(zs.s,ka.s,e),r=No(zs.l,ka.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yi=new Me;Me.NAMES=df;var ur=class extends Mi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zi,this.environmentIntensity=1,this.environmentRotation=new zi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},is=new X,Ts=new X,ih=new X,As=new X,Fr=new X,Or=new X,sd=new X,sh=new X,rh=new X,oh=new X,ah=new On,lh=new On,ch=new On,Vs=class i{constructor(t=new X,e=new X,n=new X){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),is.subVectors(t,e),s.cross(is);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){is.subVectors(s,e),Ts.subVectors(n,e),ih.subVectors(t,e);let o=is.dot(is),a=is.dot(Ts),l=is.dot(ih),c=Ts.dot(Ts),h=Ts.dot(ih),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-a*h)*u,y=(o*h-a*l)*u;return r.set(1-d-y,y,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,As)===null?!1:As.x>=0&&As.y>=0&&As.x+As.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,As)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,As.x),l.addScaledVector(o,As.y),l.addScaledVector(a,As.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return ah.setScalar(0),lh.setScalar(0),ch.setScalar(0),ah.fromBufferAttribute(t,e),lh.fromBufferAttribute(t,n),ch.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(ah,r.x),o.addScaledVector(lh,r.y),o.addScaledVector(ch,r.z),o}static isFrontFacing(t,e,n,s){return is.subVectors(n,e),Ts.subVectors(t,e),is.cross(Ts).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return is.subVectors(this.c,this.b),Ts.subVectors(this.a,this.b),is.cross(Ts).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Fr.subVectors(s,n),Or.subVectors(r,n),sh.subVectors(t,n);let l=Fr.dot(sh),c=Or.dot(sh);if(l<=0&&c<=0)return e.copy(n);rh.subVectors(t,s);let h=Fr.dot(rh),f=Or.dot(rh);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(Fr,o);oh.subVectors(t,r);let d=Fr.dot(oh),y=Or.dot(oh);if(y>=0&&d<=y)return e.copy(r);let A=d*c-l*y;if(A<=0&&c>=0&&y<=0)return a=c/(c-y),e.copy(n).addScaledVector(Or,a);let p=h*y-d*f;if(p<=0&&f-h>=0&&d-y>=0)return sd.subVectors(r,s),a=(f-h)/(f-h+(d-y)),e.copy(s).addScaledVector(sd,a);let m=1/(p+A+u);return o=A*m,a=u*m,e.copy(n).addScaledVector(Fr,o).addScaledVector(Or,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ms=class{constructor(t=new X(1/0,1/0,1/0),e=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ss.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ss.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ss.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ss):ss.fromBufferAttribute(r,o),ss.applyMatrix4(t.matrixWorld),this.expandByPoint(ss);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ga.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ga.copy(n.boundingBox)),Ga.applyMatrix4(t.matrixWorld),this.union(Ga)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ss),ss.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(To),Va.subVectors(this.max,To),Br.subVectors(t.a,To),zr.subVectors(t.b,To),Hr.subVectors(t.c,To),Hs.subVectors(zr,Br),ks.subVectors(Hr,zr),or.subVectors(Br,Hr);let e=[0,-Hs.z,Hs.y,0,-ks.z,ks.y,0,-or.z,or.y,Hs.z,0,-Hs.x,ks.z,0,-ks.x,or.z,0,-or.x,-Hs.y,Hs.x,0,-ks.y,ks.x,0,-or.y,or.x,0];return!hh(e,Br,zr,Hr,Va)||(e=[1,0,0,0,1,0,0,0,1],!hh(e,Br,zr,Hr,Va))?!1:(Wa.crossVectors(Hs,ks),e=[Wa.x,Wa.y,Wa.z],hh(e,Br,zr,Hr,Va))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ss).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ss).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Rs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Rs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Rs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Rs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Rs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Rs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Rs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Rs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Rs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Rs=[new X,new X,new X,new X,new X,new X,new X,new X],ss=new X,Ga=new ms,Br=new X,zr=new X,Hr=new X,Hs=new X,ks=new X,or=new X,To=new X,Va=new X,Wa=new X,ar=new X;function hh(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ar.fromArray(i,r);let a=s.x*Math.abs(ar.x)+s.y*Math.abs(ar.y)+s.z*Math.abs(ar.z),l=t.dot(ar),c=e.dot(ar),h=n.dot(ar);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Qn=new X,Xa=new Ot,hm=0,Zn=class extends rs{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=rf,this.updateRanges=[],this.gpuType=$i,this.version=0,this._normalizationScale=t!==void 0?ru(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Xa.fromBufferAttribute(this,e),Xa.applyMatrix3(t),this.setXY(e,Xa.x,Xa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Qn.fromBufferAttribute(this,e),Qn.applyMatrix3(t),this.setXYZ(e,Qn.x,Qn.y,Qn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Qn.fromBufferAttribute(this,e),Qn.applyMatrix4(t),this.setXYZ(e,Qn.x,Qn.y,Qn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Qn.fromBufferAttribute(this,e),Qn.applyNormalMatrix(t),this.setXYZ(e,Qn.x,Qn.y,Qn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Qn.fromBufferAttribute(this,e),Qn.transformDirection(t),this.setXYZ(e,Qn.x,Qn.y,Qn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):hf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):uf(t,this.array)}};var Go=class extends Zn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Vo=class extends Zn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Te=class extends Zn{constructor(t,e,n){super(new Float32Array(t),e,n)}},um=new ms,Ao=new X,uh=new X,Ws=class{constructor(t=new X,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):um.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ao.subVectors(t,this.center);let e=Ao.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ao,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(uh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ao.copy(t.center).add(uh)),this.expandByPoint(Ao.copy(t.center).sub(uh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},dm=0,Yi=new Ne,dh=new Mi,kr=new X,Oi=new ms,Ro=new ms,ci=new X,gn=class i extends rs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dm++}),this.uuid=yr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Op(t)?Vo:Go)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Qe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Yi.makeRotationFromQuaternion(t),this.applyMatrix4(Yi),this}rotateX(t){return Yi.makeRotationX(t),this.applyMatrix4(Yi),this}rotateY(t){return Yi.makeRotationY(t),this.applyMatrix4(Yi),this}rotateZ(t){return Yi.makeRotationZ(t),this.applyMatrix4(Yi),this}translate(t,e,n){return Yi.makeTranslation(t,e,n),this.applyMatrix4(Yi),this}scale(t,e,n){return Yi.makeScale(t,e,n),this.applyMatrix4(Yi),this}lookAt(t){return dh.lookAt(t),dh.updateMatrix(),this.applyMatrix4(dh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(kr).negate(),this.translate(kr.x,kr.y,kr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Te(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Xe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ms);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ye("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Oi.setFromBufferAttribute(r),this.morphTargetsRelative?(ci.addVectors(this.boundingBox.min,Oi.min),this.boundingBox.expandByPoint(ci),ci.addVectors(this.boundingBox.max,Oi.max),this.boundingBox.expandByPoint(ci)):(this.boundingBox.expandByPoint(Oi.min),this.boundingBox.expandByPoint(Oi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ye('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ws);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ye("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(t){let n=this.boundingSphere.center;if(Oi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ro.setFromBufferAttribute(a),this.morphTargetsRelative?(ci.addVectors(Oi.min,Ro.min),Oi.expandByPoint(ci),ci.addVectors(Oi.max,Ro.max),Oi.expandByPoint(ci)):(Oi.expandByPoint(Ro.min),Oi.expandByPoint(Ro.max))}Oi.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)ci.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ci));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)ci.fromBufferAttribute(a,c),l&&(kr.fromBufferAttribute(t,c),ci.add(kr)),s=Math.max(s,n.distanceToSquared(ci))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ye('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ye("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Zn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let j=0;j<n.count;j++)a[j]=new X,l[j]=new X;let h=new X,f=new X,u=new X,d=new Ot,y=new Ot,A=new Ot,p=new X,m=new X;function S(j,V,Q){c[j]=c[V]=c[Q]=1,h.fromBufferAttribute(n,j),f.fromBufferAttribute(n,V),u.fromBufferAttribute(n,Q),d.fromBufferAttribute(r,j),y.fromBufferAttribute(r,V),A.fromBufferAttribute(r,Q),f.sub(h),u.sub(h),y.sub(d),A.sub(d);let it=1/(y.x*A.y-A.x*y.y);isFinite(it)&&(p.copy(f).multiplyScalar(A.y).addScaledVector(u,-y.y).multiplyScalar(it),m.copy(u).multiplyScalar(y.x).addScaledVector(f,-A.x).multiplyScalar(it),a[j].add(p),a[V].add(p),a[Q].add(p),l[j].add(m),l[V].add(m),l[Q].add(m))}let I=this.groups;I.length===0&&(I=[{start:0,count:t.count}]);for(let j=0,V=I.length;j<V;++j){let Q=I[j],it=Q.start,gt=Q.count;for(let $=it,ht=it+gt;$<ht;$+=3)S(t.getX($+0),t.getX($+1),t.getX($+2))}let M=new X,O=new X,D=new X,v=new X;function R(j){D.fromBufferAttribute(s,j),v.copy(D);let V=a[j];M.copy(V),M.sub(D.multiplyScalar(D.dot(V))).normalize(),O.crossVectors(v,V);let it=O.dot(l[j])<0?-1:1;o.setXYZW(j,M.x,M.y,M.z,it)}for(let j=0,V=n.count;j<V;++j)c[j]&&R(j);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Zn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new X,r=new X,o=new X,a=new X,l=new X,c=new X,h=new X,f=new X;if(t)for(let u=0,d=t.count;u<d;u+=3){let y=t.getX(u+0),A=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,y),r.fromBufferAttribute(e,A),o.fromBufferAttribute(e,p),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,y),l.fromBufferAttribute(n,A),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(y,a.x,a.y,a.z),n.setXYZ(A,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ci.fromBufferAttribute(t,e),ci.normalize(),t.setXYZ(e,ci.x,ci.y,ci.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),d=0,y=0;for(let A=0,p=l.length;A<p;A++){a.isInterleavedBufferAttribute?d=l[A]*a.data.stride+a.offset:d=l[A]*h;for(let m=0;m<h;m++)u[y++]=c[d++]}return new Zn(u,h,f)}if(this.index===null)return Xe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var fh=new X,fm=new X,pm=new Qe,Bi=class{constructor(t=new X(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=fh.subVectors(n,e).cross(fm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(fh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||pm.getNormalMatrix(t),s=this.coplanarPoint(fh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},mm=0,Ls=class extends rs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mm++}),this.uuid=yr(),this.name="",this.type="Material",this.blending=ho,this.side=ir,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fh,this.blendDst=Oh,this.blendEquation=_r,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Me(0,0,0),this.blendAlpha=0,this.depthFunc=Zr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=cl,this.stencilZFail=cl,this.stencilZPass=cl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Xe(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Xe(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Me().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Bi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ot().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ot().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Cs=new X,ph=new X,qa=new X,Ya=new X,dr=class{constructor(t=new X,e=new X(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Cs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Cs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Cs.copy(this.origin).addScaledVector(this.direction,e),Cs.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ph.copy(t).add(e).multiplyScalar(.5),qa.copy(e).sub(t).normalize(),Ya.copy(this.origin).sub(ph);let r=t.distanceTo(e)*.5,o=-this.direction.dot(qa),a=Ya.dot(this.direction),l=-Ya.dot(qa),c=Ya.lengthSq(),h=Math.abs(1-o*o),f,u,d,y;if(h>0)if(f=o*l-a,u=o*a-l,y=r*h,f>=0)if(u>=-y)if(u<=y){let A=1/h;f*=A,u*=A,d=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u<=-y?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=y?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(ph).addScaledVector(qa,u),d}intersectSphere(t,e){if(t.radius<0)return null;Cs.subVectors(t.center,this.origin);let n=Cs.dot(this.direction),s=Cs.dot(Cs)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Cs)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=t.x-o.x,u=t.y-o.y,d=t.z-o.z,y=e.x-o.x,A=e.y-o.y,p=e.z-o.z,m=n.x-o.x,S=n.y-o.y,I=n.z-o.z,M=Math.abs(l),O=Math.abs(c),D=Math.abs(h),v,R,j,V,Q,it,gt,$,ht,vt,ut,Dt;if(M>=O&&M>=D?(j=l,it=f,ht=y,Dt=m,l>=0?(v=c,R=h,V=u,Q=d,gt=A,$=p,vt=S,ut=I):(v=h,R=c,V=d,Q=u,gt=p,$=A,vt=I,ut=S)):O>=D?(j=c,it=u,ht=A,Dt=S,c>=0?(v=h,R=l,V=d,Q=f,gt=p,$=y,vt=I,ut=m):(v=l,R=h,V=f,Q=d,gt=y,$=p,vt=m,ut=I)):(j=h,it=d,ht=p,Dt=I,h>=0?(v=l,R=c,V=f,Q=u,gt=y,$=A,vt=m,ut=S):(v=c,R=l,V=u,Q=f,gt=A,$=y,vt=S,ut=m)),j===0)return null;let dt=v/j,Tt=R/j,Ct=1/j,ve=V-dt*it,Fe=Q-Tt*it,St=gt-dt*ht,he=$-Tt*ht,Ee=vt-dt*Dt,Le=ut-Tt*Dt,le=Ee*he-Le*St,Se=ve*Le-Fe*Ee,Pn=St*Fe-he*ve;if(s){if(le<0||Se<0||Pn<0)return null}else if((le<0||Se<0||Pn<0)&&(le>0||Se>0||Pn>0))return null;let ke=le+Se+Pn;if(ke===0)return null;let Ke=Ct*(le*it+Se*ht+Pn*Dt);return(ke>0?Ke<0:Ke>0)?null:this.at(Ke/ke,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},no=class extends Ls{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zi,this.combine=Bh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},rd=new Ne,lr=new dr,Za=new Ws,od=new X,Ja=new X,Ka=new X,$a=new X,mh=new X,ja=new X,ad=new X,Qa=new X,di=class extends Mi{constructor(t=new gn,e=new no){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){ja.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(mh.fromBufferAttribute(f,t),o?ja.addScaledVector(mh,h):ja.addScaledVector(mh.sub(e),h))}e.add(ja)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Za.copy(n.boundingSphere),Za.applyMatrix4(r),lr.copy(t.ray).recast(t.near),!(Za.containsPoint(lr.origin)===!1&&(lr.intersectSphere(Za,od)===null||lr.origin.distanceToSquared(od)>(t.far-t.near)**2))&&(rd.copy(r).invert(),lr.copy(t.ray).applyMatrix4(rd),!(n.boundingBox!==null&&lr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,lr)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let y=0,A=u.length;y<A;y++){let p=u[y],m=o[p.materialIndex],S=Math.max(p.start,d.start),I=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let M=S,O=I;M<O;M+=3){let D=a.getX(M),v=a.getX(M+1),R=a.getX(M+2);s=tl(this,m,t,n,c,h,f,D,v,R),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let y=Math.max(0,d.start),A=Math.min(a.count,d.start+d.count);for(let p=y,m=A;p<m;p+=3){let S=a.getX(p),I=a.getX(p+1),M=a.getX(p+2);s=tl(this,o,t,n,c,h,f,S,I,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let y=0,A=u.length;y<A;y++){let p=u[y],m=o[p.materialIndex],S=Math.max(p.start,d.start),I=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let M=S,O=I;M<O;M+=3){let D=M,v=M+1,R=M+2;s=tl(this,m,t,n,c,h,f,D,v,R),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let y=Math.max(0,d.start),A=Math.min(l.count,d.start+d.count);for(let p=y,m=A;p<m;p+=3){let S=p,I=p+1,M=p+2;s=tl(this,o,t,n,c,h,f,S,I,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function gm(i,t,e,n,s,r,o,a){let l;if(t.side===Ri?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===ir,a),l===null)return null;Qa.copy(a),Qa.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Qa);return c<e.near||c>e.far?null:{distance:c,point:Qa.clone(),object:i}}function tl(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Ja),i.getVertexPosition(l,Ka),i.getVertexPosition(c,$a);let h=gm(i,t,e,n,Ja,Ka,$a,ad);if(h){let f=new X;Vs.getBarycoord(ad,Ja,Ka,$a,f),s&&(h.uv=Vs.getInterpolatedAttribute(s,a,l,c,f,new Ot)),r&&(h.uv1=Vs.getInterpolatedAttribute(r,a,l,c,f,new Ot)),o&&(h.normal=Vs.getInterpolatedAttribute(o,a,l,c,f,new X),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new X,materialIndex:0};Vs.getNormal(Ja,Ka,$a,u.normal),h.face=u,h.barycoord=f}return h}var Xs=class extends ui{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Xn,h=Xn,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Pi=class extends Zn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Gr=new Ne,ld=new Ne,el=[],cd=new ms,_m=new Ne,Co=new di,Po=new Ws,Ds=class extends di{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Pi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,_m)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ms),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Gr),cd.copy(t.boundingBox).applyMatrix4(Gr),this.boundingBox.union(cd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ws),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Gr),Po.copy(t.boundingSphere).applyMatrix4(Gr),this.boundingSphere.union(Po)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Co.geometry=this.geometry,Co.material=this.material,Co.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Po.copy(this.boundingSphere),Po.applyMatrix4(n),t.ray.intersectsSphere(Po)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Gr),ld.multiplyMatrices(n,Gr),Co.matrixWorld=ld,Co.raycast(t,el);for(let o=0,a=el.length;o<a;o++){let l=el[o];l.instanceId=r,l.object=this,e.push(l)}el.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Pi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Xs(new Float32Array(s*this.count),s,this.count,Yl,$i));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},cr=new Ws,xm=new Ot(.5,.5),nl=new X,qs=class{constructor(t=new Bi,e=new Bi,n=new Bi,s=new Bi,r=new Bi,o=new Bi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ji,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],y=r[8],A=r[9],p=r[10],m=r[11],S=r[12],I=r[13],M=r[14],O=r[15];if(s[0].setComponents(c-o,d-h,m-y,O-S).normalize(),s[1].setComponents(c+o,d+h,m+y,O+S).normalize(),s[2].setComponents(c+a,d+f,m+A,O+I).normalize(),s[3].setComponents(c-a,d-f,m-A,O-I).normalize(),n)s[4].setComponents(l,u,p,M).normalize(),s[5].setComponents(c-l,d-u,m-p,O-M).normalize();else if(s[4].setComponents(c-l,d-u,m-p,O-M).normalize(),e===Ji)s[5].setComponents(c+l,d+u,m+p,O+M).normalize();else if(e===$r)s[5].setComponents(l,u,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),cr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),cr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(cr)}intersectsSprite(t){cr.center.set(0,0,0);let e=xm.distanceTo(t.center);return cr.radius=.7071067811865476+e,cr.applyMatrix4(t.matrixWorld),this.intersectsSphere(cr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(nl.x=s.normal.x>0?t.max.x:t.min.x,nl.y=s.normal.y>0?t.max.y:t.min.y,nl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(nl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},hd=new Ne,yl=class i{constructor(){this.coordinateSystem=Ji,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];hd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new qs),n[s].setFromProjectionMatrix(hd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new qs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Wo=class extends ui{constructor(t,e){super({width:t,height:e}),this.isFramebufferTexture=!0,this.magFilter=Xn,this.minFilter=Xn,this.generateMipmaps=!1,this.needsUpdate=!0}copy(t){return super.copy(t),this.source=new hr(Object.assign({},t.image)),this}};var Xo=class extends ui{constructor(t=[],e=xr,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},io=class extends ui{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var os=class extends ui{constructor(t,e,n=Gi,s,r,o,a=Xn,l=Xn,c,h=Is,f=1){if(h!==Is&&h!==Ns)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new hr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},qo=class extends os{constructor(t,e=Gi,n=xr,s,r,o=Xn,a=Xn,l,c=Is){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Yo=class extends ui{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ys=class i extends gn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,d=0;y("z","y","x",-1,-1,n,e,t,o,r,0),y("z","y","x",1,-1,n,e,-t,o,r,1),y("x","z","y",1,1,t,n,e,s,o,2),y("x","z","y",1,-1,t,n,-e,s,o,3),y("x","y","z",1,-1,t,e,n,s,r,4),y("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Te(c,3)),this.setAttribute("normal",new Te(h,3)),this.setAttribute("uv",new Te(f,2));function y(A,p,m,S,I,M,O,D,v,R,j){let V=M/v,Q=O/R,it=M/2,gt=O/2,$=D/2,ht=v+1,vt=R+1,ut=0,Dt=0,dt=new X;for(let Tt=0;Tt<vt;Tt++){let Ct=Tt*Q-gt;for(let ve=0;ve<ht;ve++){let Fe=ve*V-it;dt[A]=Fe*S,dt[p]=Ct*I,dt[m]=$,c.push(dt.x,dt.y,dt.z),dt[A]=0,dt[p]=0,dt[m]=D>0?1:-1,h.push(dt.x,dt.y,dt.z),f.push(ve/v),f.push(1-Tt/R),ut+=1}}for(let Tt=0;Tt<R;Tt++)for(let Ct=0;Ct<v;Ct++){let ve=u+Ct+ht*Tt,Fe=u+Ct+ht*(Tt+1),St=u+(Ct+1)+ht*(Tt+1),he=u+(Ct+1)+ht*Tt;l.push(ve,Fe,he),l.push(Fe,St,he),Dt+=6}a.addGroup(d,Dt,j),d+=Dt,u+=ut}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Zo=class i extends gn{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=e/2,f=Math.PI/2*t,u=e,d=2*f+u,y=n*2+r,A=s+1,p=new X,m=new X;for(let S=0;S<=y;S++){let I=0,M=0,O=0,D=0;if(S<=n){let j=S/n,V=j*Math.PI/2;M=-h-t*Math.cos(V),O=t*Math.sin(V),D=-t*Math.cos(V),I=j*f}else if(S<=n+r){let j=(S-n)/r;M=-h+j*e,O=t,D=0,I=f+j*u}else{let j=(S-n-r)/n,V=j*Math.PI/2;M=h+t*Math.sin(V),O=t*Math.cos(V),D=t*Math.sin(V),I=f+u+j*f}let v=Math.max(0,Math.min(1,I/d)),R=0;S===0?R=.5/s:S===y&&(R=-.5/s);for(let j=0;j<=s;j++){let V=j/s,Q=V*Math.PI*2,it=Math.sin(Q),gt=Math.cos(Q);m.x=-O*gt,m.y=M,m.z=O*it,a.push(m.x,m.y,m.z),p.set(-O*gt,D,O*it),p.normalize(),l.push(p.x,p.y,p.z),c.push(V+R,v)}if(S>0){let j=(S-1)*A;for(let V=0;V<s;V++){let Q=j+V,it=j+V+1,gt=S*A+V,$=S*A+V+1;o.push(Q,it,gt),o.push(it,$,gt)}}}this.setIndex(o),this.setAttribute("position",new Te(a,3)),this.setAttribute("normal",new Te(l,3)),this.setAttribute("uv",new Te(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Jo=class i extends gn{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new X,h=new Ot;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let d=n+f/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Te(o,3)),this.setAttribute("normal",new Te(a,3)),this.setAttribute("uv",new Te(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},gs=class i extends gn{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],y=0,A=[],p=n/2,m=0;S(),o===!1&&(t>0&&I(!0),e>0&&I(!1)),this.setIndex(h),this.setAttribute("position",new Te(f,3)),this.setAttribute("normal",new Te(u,3)),this.setAttribute("uv",new Te(d,2));function S(){let M=new X,O=new X,D=0,v=(e-t)/n;for(let R=0;R<=r;R++){let j=[],V=R/r,Q=V*(e-t)+t;for(let it=0;it<=s;it++){let gt=it/s,$=gt*l+a,ht=Math.sin($),vt=Math.cos($);O.x=Q*ht,O.y=-V*n+p,O.z=Q*vt,f.push(O.x,O.y,O.z),M.set(ht,v,vt).normalize(),u.push(M.x,M.y,M.z),d.push(gt,1-V),j.push(y++)}A.push(j)}for(let R=0;R<s;R++)for(let j=0;j<r;j++){let V=A[j][R],Q=A[j+1][R],it=A[j+1][R+1],gt=A[j][R+1];(t>0||j!==0)&&(h.push(V,Q,gt),D+=3),(e>0||j!==r-1)&&(h.push(Q,it,gt),D+=3)}c.addGroup(m,D,0),m+=D}function I(M){let O=y,D=new Ot,v=new X,R=0,j=M===!0?t:e,V=M===!0?1:-1;for(let it=1;it<=s;it++)f.push(0,p*V,0),u.push(0,V,0),d.push(.5,.5),y++;let Q=y;for(let it=0;it<=s;it++){let $=it/s*l+a,ht=Math.cos($),vt=Math.sin($);v.x=j*vt,v.y=p*V,v.z=j*ht,f.push(v.x,v.y,v.z),u.push(0,V,0),D.x=ht*.5+.5,D.y=vt*.5*V+.5,d.push(D.x,D.y),y++}for(let it=0;it<s;it++){let gt=O+it,$=Q+it;M===!0?h.push($,$+1,gt):h.push($+1,$,gt),R+=3}c.addGroup(m,R,M===!0?1:2),m+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ml=class i extends gn{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Te(r,3)),this.setAttribute("normal",new Te(r.slice(),3)),this.setAttribute("uv",new Te(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(S){let I=new X,M=new X,O=new X;for(let D=0;D<e.length;D+=3)d(e[D+0],I),d(e[D+1],M),d(e[D+2],O),l(I,M,O,S)}function l(S,I,M,O){let D=O+1,v=[];for(let R=0;R<=D;R++){v[R]=[];let j=S.clone().lerp(M,R/D),V=I.clone().lerp(M,R/D),Q=D-R;for(let it=0;it<=Q;it++)it===0&&R===D?v[R][it]=j:v[R][it]=j.clone().lerp(V,it/Q)}for(let R=0;R<D;R++)for(let j=0;j<2*(D-R)-1;j++){let V=Math.floor(j/2);j%2===0?(u(v[R][V+1]),u(v[R+1][V]),u(v[R][V])):(u(v[R][V+1]),u(v[R+1][V+1]),u(v[R+1][V]))}}function c(S){let I=new X;for(let M=0;M<r.length;M+=3)I.x=r[M+0],I.y=r[M+1],I.z=r[M+2],I.normalize().multiplyScalar(S),r[M+0]=I.x,r[M+1]=I.y,r[M+2]=I.z}function h(){let S=new X;for(let I=0;I<r.length;I+=3){S.x=r[I+0],S.y=r[I+1],S.z=r[I+2];let M=p(S)/2/Math.PI+.5,O=m(S)/Math.PI+.5;o.push(M,1-O)}y(),f()}function f(){for(let S=0;S<o.length;S+=6){let I=o[S+0],M=o[S+2],O=o[S+4],D=Math.max(I,M,O),v=Math.min(I,M,O);D>.9&&v<.1&&(I<.2&&(o[S+0]+=1),M<.2&&(o[S+2]+=1),O<.2&&(o[S+4]+=1))}}function u(S){r.push(S.x,S.y,S.z)}function d(S,I){let M=S*3;I.x=t[M+0],I.y=t[M+1],I.z=t[M+2]}function y(){let S=new X,I=new X,M=new X,O=new X,D=new Ot,v=new Ot,R=new Ot;for(let j=0,V=0;j<r.length;j+=9,V+=6){S.set(r[j+0],r[j+1],r[j+2]),I.set(r[j+3],r[j+4],r[j+5]),M.set(r[j+6],r[j+7],r[j+8]),D.set(o[V+0],o[V+1]),v.set(o[V+2],o[V+3]),R.set(o[V+4],o[V+5]),O.copy(S).add(I).add(M).divideScalar(3);let Q=p(O);A(D,V+0,S,Q),A(v,V+2,I,Q),A(R,V+4,M,Q)}}function A(S,I,M,O){O<0&&S.x===1&&(o[I]=S.x-1),M.x===0&&M.z===0&&(o[I]=O/2/Math.PI+.5)}function p(S){return Math.atan2(S.z,-S.x)}function m(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Hi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Xe("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(o-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Ot:new X);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new X,s=[],r=[],o=[],a=new X,l=new Ne;for(let d=0;d<=t;d++){let y=d/t;s[d]=this.getTangentAt(y,new X)}r[0]=new X,o[0]=new X;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let y=Math.acos(hn(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,y))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(hn(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let y=1;y<=t;y++)r[y].applyMatrix4(l.makeRotationAxis(s[y],d*y)),o[y].crossVectors(s[y],r[y])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},so=class extends Hi{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Ot){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Sl=class extends so{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ou(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+f)+(l-a)/f;u*=h,d*=h,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var ud=new X,dd=new X,gh=new ou,_h=new ou,xh=new ou,bl=class extends Hi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new X){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(dd.subVectors(s[0],s[1]).add(s[0]),c=dd);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(ud.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ud),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,y=Math.pow(c.distanceToSquared(f),d),A=Math.pow(f.distanceToSquared(u),d),p=Math.pow(u.distanceToSquared(h),d);A<1e-4&&(A=1),y<1e-4&&(y=A),p<1e-4&&(p=A),gh.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,y,A,p),_h.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,y,A,p),xh.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,y,A,p)}else this.curveType==="catmullrom"&&(gh.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),_h.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),xh.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(gh.calc(l),_h.calc(l),xh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new X().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function fd(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function vm(i,t){let e=1-i;return e*e*t}function ym(i,t){return 2*(1-i)*i*t}function Mm(i,t){return i*i*t}function Uo(i,t,e,n){return vm(i,t)+ym(i,e)+Mm(i,n)}function Sm(i,t){let e=1-i;return e*e*e*t}function bm(i,t){let e=1-i;return 3*e*e*i*t}function Em(i,t){return 3*(1-i)*i*i*t}function wm(i,t){return i*i*i*t}function Fo(i,t,e,n,s){return Sm(i,t)+bm(i,e)+Em(i,n)+wm(i,s)}var Ko=class extends Hi{constructor(t=new Ot,e=new Ot,n=new Ot,s=new Ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Ot){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Fo(t,s.x,r.x,o.x,a.x),Fo(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},El=class extends Hi{constructor(t=new X,e=new X,n=new X,s=new X){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new X){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Fo(t,s.x,r.x,o.x,a.x),Fo(t,s.y,r.y,o.y,a.y),Fo(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},$o=class extends Hi{constructor(t=new Ot,e=new Ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ot){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},wl=class extends Hi{constructor(t=new X,e=new X){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new X){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new X){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},jo=class extends Hi{constructor(t=new Ot,e=new Ot,n=new Ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ot){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Uo(t,s.x,r.x,o.x),Uo(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Tl=class extends Hi{constructor(t=new X,e=new X,n=new X){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new X){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Uo(t,s.x,r.x,o.x),Uo(t,s.y,r.y,o.y),Uo(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Qo=class extends Hi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ot){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(fd(a,l.x,c.x,h.x,f.x),fd(a,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Ot().fromArray(s))}return this}},Eh=Object.freeze({__proto__:null,ArcCurve:Sl,CatmullRomCurve3:bl,CubicBezierCurve:Ko,CubicBezierCurve3:El,EllipseCurve:so,LineCurve:$o,LineCurve3:wl,QuadraticBezierCurve:jo,QuadraticBezierCurve3:Tl,SplineCurve:Qo}),Al=class extends Hi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Eh[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Eh[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ta=class extends Al{constructor(t){super(),this.type="Path",this.currentPoint=new Ot,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new $o(this.currentPoint.clone(),new Ot(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new jo(this.currentPoint.clone(),new Ot(t,e),new Ot(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Ko(this.currentPoint.clone(),new Ot(t,e),new Ot(n,s),new Ot(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Qo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new so(t,e,n,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Zs=class extends ta{constructor(t){super(t),this.uuid=yr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new ta().fromJSON(s))}return this}};function Tm(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=ff(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Im(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,f=l;for(let u=e;u<s;u+=e){let d=i[u],y=i[u+1];d<a&&(a=d),y<l&&(l=y),d>h&&(h=d),y>f&&(f=y)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return ea(r,o,e,a,l,c,0),o}function ff(i,t,e,n,s){let r;if(s===Gm(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=pd(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=pd(o/n|0,i[o],i[o+1],r);return r&&ro(r,r.next)&&(ia(r),r=r.next),r}function fr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ro(e,e.next)||Yn(e.prev,e,e.next)===0)){if(ia(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ea(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Fm(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Rm(i,n,s,r):Am(i)){t.push(l.i,i.i,c.i),ia(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Cm(fr(i),t),ea(i,t,e,n,s,r,2)):o===2&&Pm(i,t,e,n,s,r):ea(fr(i),t,e,n,s,r,1);break}}}function Am(i){let t=i.prev,e=i,n=i.next;if(Yn(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),f=Math.min(a,l,c),u=Math.max(s,r,o),d=Math.max(a,l,c),y=n.next;for(;y!==t;){if(y.x>=h&&y.x<=u&&y.y>=f&&y.y<=d&&Io(s,a,r,l,o,c,y.x,y.y)&&Yn(y.prev,y,y.next)>=0)return!1;y=y.next}return!0}function Rm(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Yn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,u=o.y,d=Math.min(a,l,c),y=Math.min(h,f,u),A=Math.max(a,l,c),p=Math.max(h,f,u),m=wh(d,y,t,e,n),S=wh(A,p,t,e,n),I=i.prevZ,M=i.nextZ;for(;I&&I.z>=m&&M&&M.z<=S;){if(I.x>=d&&I.x<=A&&I.y>=y&&I.y<=p&&I!==s&&I!==o&&Io(a,h,l,f,c,u,I.x,I.y)&&Yn(I.prev,I,I.next)>=0||(I=I.prevZ,M.x>=d&&M.x<=A&&M.y>=y&&M.y<=p&&M!==s&&M!==o&&Io(a,h,l,f,c,u,M.x,M.y)&&Yn(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;I&&I.z>=m;){if(I.x>=d&&I.x<=A&&I.y>=y&&I.y<=p&&I!==s&&I!==o&&Io(a,h,l,f,c,u,I.x,I.y)&&Yn(I.prev,I,I.next)>=0)return!1;I=I.prevZ}for(;M&&M.z<=S;){if(M.x>=d&&M.x<=A&&M.y>=y&&M.y<=p&&M!==s&&M!==o&&Io(a,h,l,f,c,u,M.x,M.y)&&Yn(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Cm(i,t){let e=i;do{let n=e.prev,s=e.next.next;!ro(n,s)&&mf(n,e,e.next,s)&&na(n,s)&&na(s,n)&&(t.push(n.i,e.i,s.i),ia(e),ia(e.next),e=i=s),e=e.next}while(e!==i);return fr(e)}function Pm(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&zm(o,a)){let l=gf(o,a);o=fr(o,o.next),l=fr(l,l.next),ea(o,t,e,n,s,r,0),ea(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Im(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=ff(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Bm(c))}s.sort(Lm);for(let r=0;r<s.length;r++)e=Dm(s[r],e);return e}function Lm(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Dm(i,t){let e=Nm(i,t);if(!e)return t;let n=gf(e,i);return fr(n,n.next),fr(e,e.next)}function Nm(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(ro(i,e))return e;do{if(ro(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&pf(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);na(e,i)&&(f<h||f===h&&(e.x>o.x||e.x===o.x&&Um(o,e)))&&(o=e,h=f)}e=e.next}while(e!==a);return o}function Um(i,t){return Yn(i.prev,i,t.prev)<0&&Yn(t.next,i,i.next)<0}function Fm(i,t,e,n){let s=i;do s.z===0&&(s.z=wh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Om(s)}function Om(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function wh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Bm(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function pf(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Io(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&pf(i,t,e,n,s,r,o,a)}function zm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Hm(i,t)&&(na(i,t)&&na(t,i)&&km(i,t)&&(Yn(i.prev,i,t.prev)||Yn(i,t.prev,t))||ro(i,t)&&Yn(i.prev,i,i.next)>0&&Yn(t.prev,t,t.next)>0)}function Yn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ro(i,t){return i.x===t.x&&i.y===t.y}function mf(i,t,e,n){let s=sl(Yn(i,t,e)),r=sl(Yn(i,t,n)),o=sl(Yn(e,n,i)),a=sl(Yn(e,n,t));return!!(s!==r&&o!==a||s===0&&il(i,e,t)||r===0&&il(i,n,t)||o===0&&il(e,i,n)||a===0&&il(e,t,n))}function il(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function sl(i){return i>0?1:i<0?-1:0}function Hm(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&mf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function na(i,t){return Yn(i.prev,i,i.next)<0?Yn(i,t,i.next)>=0&&Yn(i,i.prev,t)>=0:Yn(i,t,i.prev)<0||Yn(i,i.next,t)<0}function km(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function gf(i,t){let e=Th(i.i,i.x,i.y),n=Th(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function pd(i,t,e,n){let s=Th(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ia(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Th(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Gm(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Ah=class{static triangulate(t,e,n=2){return Tm(t,e,n)}},ps=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];md(t),gd(n,t);let o=t.length;e.forEach(md);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,gd(n,e[l]);let a=Ah.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function md(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function gd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var sa=class i extends gn{constructor(t=new Zs([new Ot(.5,.5),new Ot(-.5,.5),new Ot(-.5,-.5),new Ot(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Te(s,3)),this.setAttribute("uv",new Te(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,y=e.bevelSize!==void 0?e.bevelSize:d-.1,A=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,S=e.UVGenerator!==void 0?e.UVGenerator:Vm,I,M=!1,O,D,v,R;if(m){I=m.getSpacedPoints(h),M=!0,u=!1;let Pt=m.isCatmullRomCurve3?m.closed:!1;O=m.computeFrenetFrames(h,Pt),D=new X,v=new X,R=new X}u||(p=0,d=0,y=0,A=0);let j=a.extractPoints(c),V=j.shape,Q=j.holes;if(!ps.isClockWise(V)){V=V.reverse();for(let Pt=0,Qt=Q.length;Pt<Qt;Pt++){let ie=Q[Pt];ps.isClockWise(ie)&&(Q[Pt]=ie.reverse())}}function gt(Pt){let ie=10000000000000001e-36,ye=Pt[0];for(let te=1;te<=Pt.length;te++){let $e=te%Pt.length,De=Pt[$e],mn=De.x-ye.x,un=De.y-ye.y,Mn=mn*mn+un*un,tt=Math.max(Math.abs(De.x),Math.abs(De.y),Math.abs(ye.x),Math.abs(ye.y)),Bn=ie*tt*tt;if(Mn<=Bn){Pt.splice($e,1),te--;continue}ye=De}}gt(V),Q.forEach(gt);let $=Q.length,ht=V;for(let Pt=0;Pt<$;Pt++){let Qt=Q[Pt];V=V.concat(Qt)}function vt(Pt,Qt,ie){return Qt||Ye("ExtrudeGeometry: vec does not exist"),Pt.clone().addScaledVector(Qt,ie)}let ut=V.length;function Dt(Pt,Qt,ie){let ye,te,$e,De=Pt.x-Qt.x,mn=Pt.y-Qt.y,un=ie.x-Pt.x,Mn=ie.y-Pt.y,tt=De*De+mn*mn,Bn=De*Mn-mn*un;if(Math.abs(Bn)>Number.EPSILON){let ot=Math.sqrt(tt),Ft=Math.sqrt(un*un+Mn*Mn),yt=Qt.x-mn/ot,In=Qt.y+De/ot,ze=ie.x-Mn/Ft,zt=ie.y+un/Ft,z=((ze-yt)*Mn-(zt-In)*un)/(De*Mn-mn*un);ye=yt+De*z-Pt.x,te=In+mn*z-Pt.y;let b=ye*ye+te*te;if(b<=2)return new Ot(ye,te);$e=Math.sqrt(b/2)}else{let ot=!1;De>Number.EPSILON?un>Number.EPSILON&&(ot=!0):De<-Number.EPSILON?un<-Number.EPSILON&&(ot=!0):Math.sign(mn)===Math.sign(Mn)&&(ot=!0),ot?(ye=-mn,te=De,$e=Math.sqrt(tt)):(ye=De,te=mn,$e=Math.sqrt(tt/2))}return new Ot(ye/$e,te/$e)}let dt=[];for(let Pt=0,Qt=ht.length,ie=Qt-1,ye=Pt+1;Pt<Qt;Pt++,ie++,ye++)ie===Qt&&(ie=0),ye===Qt&&(ye=0),dt[Pt]=Dt(ht[Pt],ht[ie],ht[ye]);let Tt=[],Ct,ve=dt.concat();for(let Pt=0,Qt=$;Pt<Qt;Pt++){let ie=Q[Pt];Ct=[];for(let ye=0,te=ie.length,$e=te-1,De=ye+1;ye<te;ye++,$e++,De++)$e===te&&($e=0),De===te&&(De=0),Ct[ye]=Dt(ie[ye],ie[$e],ie[De]);Tt.push(Ct),ve=ve.concat(Ct)}let Fe;if(p===0)Fe=ps.triangulateShape(ht,Q);else{let Pt=[],Qt=[];for(let ie=0;ie<p;ie++){let ye=ie/p,te=d*Math.cos(ye*Math.PI/2),$e=y*Math.sin(ye*Math.PI/2)+A;for(let De=0,mn=ht.length;De<mn;De++){let un=vt(ht[De],dt[De],$e);Se(un.x,un.y,-te),ye===0&&Pt.push(un)}for(let De=0,mn=$;De<mn;De++){let un=Q[De];Ct=Tt[De];let Mn=[];for(let tt=0,Bn=un.length;tt<Bn;tt++){let ot=vt(un[tt],Ct[tt],$e);Se(ot.x,ot.y,-te),ye===0&&Mn.push(ot)}ye===0&&Qt.push(Mn)}}Fe=ps.triangulateShape(Pt,Qt)}let St=Fe.length,he=y+A;for(let Pt=0;Pt<ut;Pt++){let Qt=u?vt(V[Pt],ve[Pt],he):V[Pt];M?(v.copy(O.normals[0]).multiplyScalar(Qt.x),D.copy(O.binormals[0]).multiplyScalar(Qt.y),R.copy(I[0]).add(v).add(D),Se(R.x,R.y,R.z)):Se(Qt.x,Qt.y,0)}for(let Pt=1;Pt<=h;Pt++)for(let Qt=0;Qt<ut;Qt++){let ie=u?vt(V[Qt],ve[Qt],he):V[Qt];M?(v.copy(O.normals[Pt]).multiplyScalar(ie.x),D.copy(O.binormals[Pt]).multiplyScalar(ie.y),R.copy(I[Pt]).add(v).add(D),Se(R.x,R.y,R.z)):Se(ie.x,ie.y,f/h*Pt)}for(let Pt=p-1;Pt>=0;Pt--){let Qt=Pt/p,ie=d*Math.cos(Qt*Math.PI/2),ye=y*Math.sin(Qt*Math.PI/2)+A;for(let te=0,$e=ht.length;te<$e;te++){let De=vt(ht[te],dt[te],ye);Se(De.x,De.y,f+ie)}for(let te=0,$e=Q.length;te<$e;te++){let De=Q[te];Ct=Tt[te];for(let mn=0,un=De.length;mn<un;mn++){let Mn=vt(De[mn],Ct[mn],ye);M?Se(Mn.x,Mn.y+I[h-1].y,I[h-1].x+ie):Se(Mn.x,Mn.y,f+ie)}}}Ee(),Le();function Ee(){let Pt=s.length/3;if(u){let Qt=0,ie=ut*Qt;for(let ye=0;ye<St;ye++){let te=Fe[ye];Pn(te[2]+ie,te[1]+ie,te[0]+ie)}Qt=h+p*2,ie=ut*Qt;for(let ye=0;ye<St;ye++){let te=Fe[ye];Pn(te[0]+ie,te[1]+ie,te[2]+ie)}}else{for(let Qt=0;Qt<St;Qt++){let ie=Fe[Qt];Pn(ie[2],ie[1],ie[0])}for(let Qt=0;Qt<St;Qt++){let ie=Fe[Qt];Pn(ie[0]+ut*h,ie[1]+ut*h,ie[2]+ut*h)}}n.addGroup(Pt,s.length/3-Pt,0)}function Le(){let Pt=s.length/3,Qt=0;le(ht,Qt),Qt+=ht.length;for(let ie=0,ye=Q.length;ie<ye;ie++){let te=Q[ie];le(te,Qt),Qt+=te.length}n.addGroup(Pt,s.length/3-Pt,1)}function le(Pt,Qt){let ie=Pt.length;for(;--ie>=0;){let ye=ie,te=ie-1;te<0&&(te=Pt.length-1);for(let $e=0,De=h+p*2;$e<De;$e++){let mn=ut*$e,un=ut*($e+1),Mn=Qt+ye+mn,tt=Qt+te+mn,Bn=Qt+te+un,ot=Qt+ye+un;ke(Mn,tt,Bn,ot)}}}function Se(Pt,Qt,ie){l.push(Pt),l.push(Qt),l.push(ie)}function Pn(Pt,Qt,ie){Ke(Pt),Ke(Qt),Ke(ie);let ye=s.length/3,te=S.generateTopUV(n,s,ye-3,ye-2,ye-1);an(te[0]),an(te[1]),an(te[2])}function ke(Pt,Qt,ie,ye){Ke(Pt),Ke(Qt),Ke(ye),Ke(Qt),Ke(ie),Ke(ye);let te=s.length/3,$e=S.generateSideWallUV(n,s,te-6,te-3,te-2,te-1);an($e[0]),an($e[1]),an($e[3]),an($e[1]),an($e[2]),an($e[3])}function Ke(Pt){s.push(l[Pt*3+0]),s.push(l[Pt*3+1]),s.push(l[Pt*3+2])}function an(Pt){r.push(Pt.x),r.push(Pt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Wm(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Eh[s.type]().fromJSON(s)),new i(n,t.options)}},Vm={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new Ot(r,o),new Ot(a,l),new Ot(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],u=t[s*3],d=t[s*3+1],y=t[s*3+2],A=t[r*3],p=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Ot(o,1-l),new Ot(c,1-f),new Ot(u,1-y),new Ot(A,1-m)]:[new Ot(a,1-l),new Ot(h,1-f),new Ot(d,1-y),new Ot(p,1-m)]}};function Wm(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var _s=class i extends Ml{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},pr=class i extends gn{constructor(t=[new Ot(0,-.5),new Ot(.5,0),new Ot(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=hn(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,f=new X,u=new Ot,d=new X,y=new X,A=new X,p=0,m=0;for(let S=0;S<=t.length-1;S++)switch(S){case 0:p=t[S+1].x-t[S].x,m=t[S+1].y-t[S].y,d.x=m*1,d.y=-p,d.z=m*0,A.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:A.normalize(),l.push(A.x,A.y,A.z);break;default:p=t[S+1].x-t[S].x,m=t[S+1].y-t[S].y,d.x=m*1,d.y=-p,d.z=m*0,y.copy(d),d.x+=A.x,d.y+=A.y,d.z+=A.z,d.normalize(),l.push(d.x,d.y,d.z),A.copy(y)}for(let S=0;S<=e;S++){let I=n+S*h*s,M=Math.sin(I),O=Math.cos(I);for(let D=0;D<=t.length-1;D++){f.x=t[D].x*M,f.y=t[D].y,f.z=t[D].x*O,o.push(f.x,f.y,f.z),u.x=S/e,u.y=D/(t.length-1),a.push(u.x,u.y);let v=l[3*D+0]*M,R=l[3*D+1],j=l[3*D+0]*O;c.push(v,R,j)}}for(let S=0;S<e;S++)for(let I=0;I<t.length-1;I++){let M=I+S*t.length,O=M,D=M+t.length,v=M+t.length+1,R=M+1;r.push(O,D,R),r.push(v,R,D)}this.setIndex(r),this.setAttribute("position",new Te(o,3)),this.setAttribute("uv",new Te(a,2)),this.setAttribute("normal",new Te(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Js=class i extends gn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=t/a,u=e/l,d=[],y=[],A=[],p=[];for(let m=0;m<h;m++){let S=m*u-o;for(let I=0;I<c;I++){let M=I*f-r;y.push(M,-S,0),A.push(0,0,1),p.push(I/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let S=0;S<a;S++){let I=S+c*m,M=S+c*(m+1),O=S+1+c*(m+1),D=S+1+c*m;d.push(I,M,D),d.push(M,O,D)}this.setIndex(d),this.setAttribute("position",new Te(y,3)),this.setAttribute("normal",new Te(A,3)),this.setAttribute("uv",new Te(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var ra=class i extends gn{constructor(t=new Zs([new Ot(0,.5),new Ot(-.5,-.5),new Ot(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Te(s,3)),this.setAttribute("normal",new Te(r,3)),this.setAttribute("uv",new Te(o,2));function c(h){let f=s.length/3,u=h.extractPoints(e),d=u.shape,y=u.holes;ps.isClockWise(d)===!1&&(d=d.reverse());for(let p=0,m=y.length;p<m;p++){let S=y[p];ps.isClockWise(S)===!0&&(y[p]=S.reverse())}let A=ps.triangulateShape(d,y);for(let p=0,m=y.length;p<m;p++){let S=y[p];d=d.concat(S)}for(let p=0,m=d.length;p<m;p++){let S=d[p];s.push(S.x,S.y,0),r.push(0,0,1),o.push(S.x,S.y)}for(let p=0,m=A.length;p<m;p++){let S=A[p],I=S[0]+f,M=S[1]+f,O=S[2]+f;n.push(I,M,O),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Xm(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function Xm(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var oa=class i extends gn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new X,u=new X,d=[],y=[],A=[],p=[];for(let m=0;m<=n;m++){let S=[],I=m/n,M=o+I*a,O=t*Math.cos(M),D=Math.sqrt(t*t-O*O),v=0;m===0&&o===0?v=.5/e:m===n&&l===Math.PI&&(v=-.5/e);for(let R=0;R<=e;R++){let j=R/e,V=s+j*r;f.x=-D*Math.cos(V),f.y=O,f.z=D*Math.sin(V),y.push(f.x,f.y,f.z),u.copy(f).normalize(),A.push(u.x,u.y,u.z),p.push(j+v,1-I),S.push(c++)}h.push(S)}for(let m=0;m<n;m++)for(let S=0;S<e;S++){let I=h[m][S+1],M=h[m][S],O=h[m+1][S],D=h[m+1][S+1];(m!==0||o>0)&&d.push(I,M,D),(m!==n-1||l<Math.PI)&&d.push(M,O,D)}this.setIndex(d),this.setAttribute("position",new Te(y,3)),this.setAttribute("normal",new Te(A,3)),this.setAttribute("uv",new Te(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var aa=class i extends gn{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],f=[],u=new X,d=new X,y=new X;for(let A=0;A<=n;A++){let p=o+A/n*a;for(let m=0;m<=s;m++){let S=m/s*r;d.x=(t+e*Math.cos(p))*Math.cos(S),d.y=(t+e*Math.cos(p))*Math.sin(S),d.z=e*Math.sin(p),c.push(d.x,d.y,d.z),u.x=t*Math.cos(S),u.y=t*Math.sin(S),y.subVectors(d,u).normalize(),h.push(y.x,y.y,y.z),f.push(m/s),f.push(A/n)}}for(let A=1;A<=n;A++)for(let p=1;p<=s;p++){let m=(s+1)*A+p-1,S=(s+1)*(A-1)+p-1,I=(s+1)*(A-1)+p,M=(s+1)*A+p;l.push(m,S,M),l.push(S,I,M)}this.setIndex(l),this.setAttribute("position",new Te(c,3)),this.setAttribute("normal",new Te(h,3)),this.setAttribute("uv",new Te(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var la=class extends Ls{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Me(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function Mr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(_d(s))s.isRenderTargetTexture?(Xe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(_d(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Si(i){let t={};for(let e=0;e<i.length;e++){let n=Mr(i[e]);for(let s in n)t[s]=n[s]}return t}function _d(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function qm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function au(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:vn.workingColorSpace}var _f={clone:Mr,merge:Si},Ym=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ki=class extends Ls{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ym,this.fragmentShader=Zm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Mr(t.uniforms),this.uniformsGroups=qm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Me().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ot().fromArray(s.value);break;case"v3":this.uniforms[n].value=new X().fromArray(s.value);break;case"v4":this.uniforms[n].value=new On().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Qe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ne().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Rl=class extends Ki{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Gn=class extends Ls{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Me(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rc,this.normalScale=new Ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ks=class extends Ls{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Kd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Cl=class extends Ls{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Vr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function rl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var $s=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Pl=class extends $s{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Mh,endingEnd:Mh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Sh:r=t,a=2*e-n;break;case bh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Sh:o=t,l=2*n-e;break;case bh:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,y=(n-e)/(s-e),A=y*y,p=A*y,m=-u*p+2*u*A-u*y,S=(1+u)*p+(-1.5-2*u)*A+(-.5+u)*y+1,I=(-1-d)*p+(1.5+d)*A+.5*y,M=d*p-d*A;for(let O=0;O!==a;++O)r[O]=m*o[h+O]+S*o[c+O]+I*o[l+O]+M*o[f+O];return r}},Il=class extends $s{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},Ll=class extends $s{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Dl=class extends $s{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let y=(n-e)/(s-e),A=1-y;for(let p=0;p!==a;++p)r[p]=o[c+p]*A+o[l+p]*y;return r}let u=a*2,d=t-1;for(let y=0;y!==a;++y){let A=o[c+y],p=o[l+y],m=d*u+y*2,S=f[m],I=f[m+1],M=t*u+y*2,O=h[M],D=h[M+1],v=Km(n,e,S,O,s);r[y]=xf(v,A,I,D,p)}return r}};function xf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Jm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Km(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=xf(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Jm(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var ki=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Vr(e,this.TimeBufferType),this.values=Vr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Vr(t.times,Array),values:Vr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),rl(t.settings)&&(n.settings={inTangents:Vr(t.settings.inTangents,Array),outTangents:Vr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ll(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Il(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Pl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Dl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Oo:e=this.InterpolantFactoryMethodDiscrete;break;case gl:e=this.InterpolantFactoryMethodLinear;break;case ll:e=this.InterpolantFactoryMethodSmooth;break;case yh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Xe("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Oo;case this.InterpolantFactoryMethodLinear:return gl;case this.InterpolantFactoryMethodSmooth:return ll;case this.InterpolantFactoryMethodBezier:return yh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;rl(this.settings)&&(xd(this.settings.inTangents,t),xd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;rl(this.settings)&&(vd(this.settings.inTangents,t),vd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ye("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ye("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Ye("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Ye("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Bp(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Ye("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ll,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*n,u=f-n,d=f+n;for(let y=0;y!==n;++y){let A=e[f+y];if(A!==e[u+y]||A!==e[d+y]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,u=o*n;for(let d=0;d!==n;++d)e[u+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,rl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function xd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function vd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}ki.prototype.ValueTypeName="";ki.prototype.TimeBufferType=Float32Array;ki.prototype.ValueBufferType=Float32Array;ki.prototype.DefaultInterpolation=gl;var js=class extends ki{constructor(t,e,n){super(t,e,n)}};js.prototype.ValueTypeName="bool";js.prototype.ValueBufferType=Array;js.prototype.DefaultInterpolation=Oo;js.prototype.InterpolantFactoryMethodLinear=void 0;js.prototype.InterpolantFactoryMethodSmooth=void 0;var Nl=class extends ki{constructor(t,e,n,s){super(t,e,n,s)}};Nl.prototype.ValueTypeName="color";var Ul=class extends ki{constructor(t,e,n,s){super(t,e,n,s)}};Ul.prototype.ValueTypeName="number";var Fl=class extends $s{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Jn.slerpFlat(r,0,o,c-a,o,c,l);return r}},ca=class extends ki{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Fl(this.times,this.values,this.getValueSize(),t)}};ca.prototype.ValueTypeName="quaternion";ca.prototype.InterpolantFactoryMethodSmooth=void 0;var Qs=class extends ki{constructor(t,e,n){super(t,e,n)}};Qs.prototype.ValueTypeName="string";Qs.prototype.ValueBufferType=Array;Qs.prototype.DefaultInterpolation=Oo;Qs.prototype.InterpolantFactoryMethodLinear=void 0;Qs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ol=class extends ki{constructor(t,e,n,s){super(t,e,n,s)}};Ol.prototype.ValueTypeName="vector";var Bl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],y=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return y}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},vf=new Bl,zl=class{constructor(t){this.manager=t!==void 0?t:vf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};zl.DEFAULT_MATERIAL_NAME="__DEFAULT";var ha=class extends Mi{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Me(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ua=class extends ha{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Mi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Me(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},vh=new Ne,yd=new X,Md=new X,Hl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ot(512,512),this.mapType=Ii,this.map=null,this.mapPass=null,this.matrix=new Ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qs,this._frameExtents=new Ot(1,1),this._viewportCount=1,this._viewports=[new On(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;yd.setFromMatrixPosition(t.matrixWorld),e.position.copy(yd),Md.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Md),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){vh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(vh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===$r||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(vh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ol=new X,al=new Jn,fs=new X,mr=class extends Mi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ne,this.projectionMatrix=new Ne,this.projectionMatrixInverse=new Ne,this.coordinateSystem=Ji,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ol,al,fs),fs.x===1&&fs.y===1&&fs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ol,al,fs.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(ol,al,fs),fs.x===1&&fs.y===1&&fs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ol,al,fs.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Gs=new X,Sd=new Ot,bd=new Ot,Ti=class extends mr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Qr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Do*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Qr*2*Math.atan(Math.tan(Do*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Gs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Gs.x,Gs.y).multiplyScalar(-t/Gs.z),Gs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Gs.x,Gs.y).multiplyScalar(-t/Gs.z)}getViewSize(t,e){return this.getViewBounds(t,Sd,bd),e.subVectors(bd,Sd)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Do*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var da=class extends mr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Rh=class extends Hl{constructor(){super(new da(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},oo=class extends ha{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Mi.DEFAULT_UP),this.updateMatrix(),this.target=new Mi,this.shadow=new Rh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Wr=-90,Xr=1,ao=class extends Mi{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ti(Wr,Xr,t,e);s.layers=this.layers,this.add(s);let r=new Ti(Wr,Xr,t,e);r.layers=this.layers,this.add(r);let o=new Ti(Wr,Xr,t,e);o.layers=this.layers,this.add(o);let a=new Ti(Wr,Xr,t,e);a.layers=this.layers,this.add(a);let l=new Ti(Wr,Xr,t,e);l.layers=this.layers,this.add(l);let c=new Ti(Wr,Xr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Ji)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===$r)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),y=t.xr.enabled;t.xr.enabled=!1;let A=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=A,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=y,n.texture.needsPMREMUpdate=!0}},kl=class extends Ti{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var lu="\\[\\]\\.:\\/",$m=new RegExp("["+lu+"]","g"),cu="[^"+lu+"]",jm="[^"+lu.replace("\\.","")+"]",Qm=/((?:WC+[\/:])*)/.source.replace("WC",cu),t0=/(WCOD+)?/.source.replace("WCOD",jm),e0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",cu),n0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",cu),i0=new RegExp("^"+Qm+t0+e0+n0+"$"),s0=["material","materials","bones","map"],Ch=class{constructor(t,e,n){let s=n||kn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},kn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace($m,"")}static parseTrackName(t){let e=i0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);s0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Xe("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ye("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ye("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ye("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ye("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Ye("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Ye("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};kn.Composite=Ch;kn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};kn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};kn.prototype.GetterByBindingType=[kn.prototype._getValue_direct,kn.prototype._getValue_array,kn.prototype._getValue_arrayElement,kn.prototype._getValue_toArray];kn.prototype.SetterByBindingTypeAndVersioning=[[kn.prototype._setValue_direct,kn.prototype._setValue_direct_setNeedsUpdate,kn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[kn.prototype._setValue_array,kn.prototype._setValue_array_setNeedsUpdate,kn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[kn.prototype._setValue_arrayElement,kn.prototype._setValue_arrayElement_setNeedsUpdate,kn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[kn.prototype._setValue_fromArray,kn.prototype._setValue_fromArray_setNeedsUpdate,kn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var vv=new Float32Array(1);var Ed=new Ne,lo=class{constructor(t,e,n=0,s=1/0){this.ray=new dr(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new to,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Ye("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Ed.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ed),this}intersectObject(t,e=!0,n=[]){return Ph(t,this,n,e),n.sort(wd),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Ph(t[s],this,n,e);return n.sort(wd),n}};function wd(i,t){return i.distance-t.distance}function Ph(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Ph(r[o],t,e,!0)}}var tr=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=hn(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(hn(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Ih=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};var fa=class extends rs{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function hu(i,t,e,n){let s=r0(n);switch(e){case Kh:return i*t;case Yl:return i*t/s.components*s.byteLength;case Zl:return i*t/s.components*s.byteLength;case sr:return i*t*2/s.components*s.byteLength;case Jl:return i*t*2/s.components*s.byteLength;case $h:return i*t*3/s.components*s.byteLength;case cs:return i*t*4/s.components*s.byteLength;case Kl:return i*t*4/s.components*s.byteLength;case _a:case xa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case va:case ya:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case jl:case tc:return Math.max(i,16)*Math.max(t,8)/4;case $l:case Ql:return Math.max(i,8)*Math.max(t,8)/2;case ec:case nc:case sc:case rc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ic:case Ma:case oc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ac:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case lc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case cc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case hc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case uc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case dc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case fc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case pc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case mc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case gc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case _c:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case xc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case vc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case yc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Mc:case Sc:case bc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ec:case wc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Sa:case Tc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function r0(i){switch(i){case Ii:case qh:return{byteLength:1,components:1};case po:case Yh:case ls:return{byteLength:2,components:1};case Xl:case ql:return{byteLength:2,components:4};case Gi:case Wl:case $i:return{byteLength:4,components:1};case Zh:case Jh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Xe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function kf(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function d0(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,h);else{f.sort((d,y)=>d.start-y.start);let u=0;for(let d=1;d<f.length;d++){let y=f[u],A=f[d];A.start<=y.start+y.count+1?y.count=Math.max(y.count,A.start+A.count-y.start):(++u,f[u]=A)}f.length=u+1;for(let d=0,y=f.length;d<y;d++){let A=f[d];i.bufferSubData(c,A.start*h.BYTES_PER_ELEMENT,h,A.start,A.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var f0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,p0=`#ifdef USE_ALPHAHASH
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
#endif`,m0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,g0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,x0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,v0=`#ifdef USE_AOMAP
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
#endif`,y0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,M0=`#ifdef USE_BATCHING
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
#endif`,S0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,b0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,E0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,w0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,T0=`#ifdef USE_IRIDESCENCE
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
#endif`,A0=`#ifdef USE_BUMPMAP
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
#endif`,R0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,C0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,P0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,I0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,L0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,D0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,N0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,U0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,F0=`#define PI 3.141592653589793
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
} // validated`,O0=`vec3 transformedNormal = objectNormal;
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
#endif`,B0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,z0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,H0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,k0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,G0="gl_FragColor = linearToOutputTexel( gl_FragColor );",V0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,W0=`#ifdef USE_ENVMAP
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
#endif`,X0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,q0=`#ifdef USE_ENVMAP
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
#endif`,Y0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Z0=`#ifdef USE_ENVMAP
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
#endif`,J0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,K0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,j0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Q0=`#ifdef USE_GRADIENTMAP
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
}`,tg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,eg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ng=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ig=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,sg=`#ifdef USE_ENVMAP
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
#endif`,rg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,og=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ag=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cg=`PhysicalMaterial material;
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
#endif`,hg=`uniform sampler2D dfgLUT;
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
}`,ug=`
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
#endif`,dg=`#if defined( RE_IndirectDiffuse )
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
#endif`,fg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,pg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,mg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_g=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Mg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Sg=`#if defined( USE_POINTS_UV )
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
#endif`,bg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Eg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Tg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ag=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rg=`#ifdef USE_MORPHTARGETS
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
#endif`,Cg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ig=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Lg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ng=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ug=`#ifdef USE_NORMALMAP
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
#endif`,Fg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Og=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Bg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Hg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,kg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Gg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Wg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Xg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Yg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Zg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Kg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$g=`float getShadowMask() {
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
}`,jg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Qg=`#ifdef USE_SKINNING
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
#endif`,t_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,e_=`#ifdef USE_SKINNING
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
#endif`,n_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,i_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,s_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,r_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,o_=`#ifdef USE_TRANSMISSION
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
#endif`,a_=`#ifdef USE_TRANSMISSION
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
#endif`,l_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,c_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,h_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,u_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,d_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,f_=`uniform sampler2D t2D;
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
}`,p_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,m_=`uniform float backgroundBlurriness;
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
}`,g_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,__=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,x_=`#include <common>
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
}`,v_=`#if DEPTH_PACKING == 3200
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
}`,y_=`#define DISTANCE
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
}`,M_=`#define DISTANCE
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
}`,S_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,b_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,E_=`uniform float scale;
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
}`,w_=`uniform vec3 diffuse;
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
}`,T_=`#include <common>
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
}`,A_=`uniform vec3 diffuse;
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
}`,R_=`#define LAMBERT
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
}`,C_=`#define LAMBERT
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
}`,P_=`#define MATCAP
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
}`,I_=`#define MATCAP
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
}`,L_=`#define NORMAL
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
}`,D_=`#define NORMAL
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
}`,N_=`#define PHONG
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
}`,U_=`#define PHONG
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
}`,F_=`#define STANDARD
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
}`,O_=`#define STANDARD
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
}`,B_=`#define TOON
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
}`,z_=`#define TOON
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
}`,H_=`uniform float size;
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
}`,G_=`#include <common>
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
}`,V_=`uniform vec3 color;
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
}`,W_=`uniform float rotation;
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
}`,X_=`uniform vec3 diffuse;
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
}`,pn={alphahash_fragment:f0,alphahash_pars_fragment:p0,alphamap_fragment:m0,alphamap_pars_fragment:g0,alphatest_fragment:_0,alphatest_pars_fragment:x0,aomap_fragment:v0,aomap_pars_fragment:y0,batching_pars_vertex:M0,batching_vertex:S0,begin_vertex:b0,beginnormal_vertex:E0,bsdfs:w0,iridescence_fragment:T0,bumpmap_pars_fragment:A0,clipping_planes_fragment:R0,clipping_planes_pars_fragment:C0,clipping_planes_pars_vertex:P0,clipping_planes_vertex:I0,color_fragment:L0,color_pars_fragment:D0,color_pars_vertex:N0,color_vertex:U0,common:F0,defaultnormal_vertex:O0,displacementmap_pars_vertex:B0,displacementmap_vertex:z0,emissivemap_fragment:H0,emissivemap_pars_fragment:k0,colorspace_fragment:G0,colorspace_pars_fragment:V0,envmap_fragment:W0,envmap_common_pars_fragment:X0,envmap_pars_fragment:q0,envmap_pars_vertex:Y0,envmap_physical_pars_fragment:sg,envmap_vertex:Z0,fog_vertex:J0,fog_pars_vertex:K0,fog_fragment:$0,fog_pars_fragment:j0,gradientmap_pars_fragment:Q0,lightmap_pars_fragment:tg,lights_lambert_fragment:eg,lights_lambert_pars_fragment:ng,lights_pars_begin:ig,lights_toon_fragment:rg,lights_toon_pars_fragment:og,lights_phong_fragment:ag,lights_phong_pars_fragment:lg,lights_physical_fragment:cg,lights_physical_pars_fragment:hg,lights_fragment_begin:ug,lights_fragment_maps:dg,lights_fragment_end:fg,lightprobes_pars_fragment:pg,logdepthbuf_fragment:mg,logdepthbuf_pars_fragment:gg,logdepthbuf_pars_vertex:_g,logdepthbuf_vertex:xg,map_fragment:vg,map_pars_fragment:yg,map_particle_fragment:Mg,map_particle_pars_fragment:Sg,metalnessmap_fragment:bg,metalnessmap_pars_fragment:Eg,morphinstance_vertex:wg,morphcolor_vertex:Tg,morphnormal_vertex:Ag,morphtarget_pars_vertex:Rg,morphtarget_vertex:Cg,normal_fragment_begin:Pg,normal_fragment_maps:Ig,normal_pars_fragment:Lg,normal_pars_vertex:Dg,normal_vertex:Ng,normalmap_pars_fragment:Ug,clearcoat_normal_fragment_begin:Fg,clearcoat_normal_fragment_maps:Og,clearcoat_pars_fragment:Bg,iridescence_pars_fragment:zg,opaque_fragment:Hg,packing:kg,premultiplied_alpha_fragment:Gg,project_vertex:Vg,dithering_fragment:Wg,dithering_pars_fragment:Xg,roughnessmap_fragment:qg,roughnessmap_pars_fragment:Yg,shadowmap_pars_fragment:Zg,shadowmap_pars_vertex:Jg,shadowmap_vertex:Kg,shadowmask_pars_fragment:$g,skinbase_vertex:jg,skinning_pars_vertex:Qg,skinning_vertex:t_,skinnormal_vertex:e_,specularmap_fragment:n_,specularmap_pars_fragment:i_,tonemapping_fragment:s_,tonemapping_pars_fragment:r_,transmission_fragment:o_,transmission_pars_fragment:a_,uv_pars_fragment:l_,uv_pars_vertex:c_,uv_vertex:h_,worldpos_vertex:u_,background_vert:d_,background_frag:f_,backgroundCube_vert:p_,backgroundCube_frag:m_,cube_vert:g_,cube_frag:__,depth_vert:x_,depth_frag:v_,distance_vert:y_,distance_frag:M_,equirect_vert:S_,equirect_frag:b_,linedashed_vert:E_,linedashed_frag:w_,meshbasic_vert:T_,meshbasic_frag:A_,meshlambert_vert:R_,meshlambert_frag:C_,meshmatcap_vert:P_,meshmatcap_frag:I_,meshnormal_vert:L_,meshnormal_frag:D_,meshphong_vert:N_,meshphong_frag:U_,meshphysical_vert:F_,meshphysical_frag:O_,meshtoon_vert:B_,meshtoon_frag:z_,points_vert:H_,points_frag:k_,shadow_vert:G_,shadow_frag:V_,sprite_vert:W_,sprite_frag:X_},ge={common:{diffuse:{value:new Me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new Ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Me(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new Me(16777215)},opacity:{value:1},center:{value:new Ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},ys={basic:{uniforms:Si([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.fog]),vertexShader:pn.meshbasic_vert,fragmentShader:pn.meshbasic_frag},lambert:{uniforms:Si([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new Me(0)},envMapIntensity:{value:1}}]),vertexShader:pn.meshlambert_vert,fragmentShader:pn.meshlambert_frag},phong:{uniforms:Si([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new Me(0)},specular:{value:new Me(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:pn.meshphong_vert,fragmentShader:pn.meshphong_frag},standard:{uniforms:Si([ge.common,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.roughnessmap,ge.metalnessmap,ge.fog,ge.lights,{emissive:{value:new Me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pn.meshphysical_vert,fragmentShader:pn.meshphysical_frag},toon:{uniforms:Si([ge.common,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.gradientmap,ge.fog,ge.lights,{emissive:{value:new Me(0)}}]),vertexShader:pn.meshtoon_vert,fragmentShader:pn.meshtoon_frag},matcap:{uniforms:Si([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,{matcap:{value:null}}]),vertexShader:pn.meshmatcap_vert,fragmentShader:pn.meshmatcap_frag},points:{uniforms:Si([ge.points,ge.fog]),vertexShader:pn.points_vert,fragmentShader:pn.points_frag},dashed:{uniforms:Si([ge.common,ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pn.linedashed_vert,fragmentShader:pn.linedashed_frag},depth:{uniforms:Si([ge.common,ge.displacementmap]),vertexShader:pn.depth_vert,fragmentShader:pn.depth_frag},normal:{uniforms:Si([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,{opacity:{value:1}}]),vertexShader:pn.meshnormal_vert,fragmentShader:pn.meshnormal_frag},sprite:{uniforms:Si([ge.sprite,ge.fog]),vertexShader:pn.sprite_vert,fragmentShader:pn.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pn.background_vert,fragmentShader:pn.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:pn.backgroundCube_vert,fragmentShader:pn.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pn.cube_vert,fragmentShader:pn.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pn.equirect_vert,fragmentShader:pn.equirect_frag},distance:{uniforms:Si([ge.common,ge.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pn.distance_vert,fragmentShader:pn.distance_frag},shadow:{uniforms:Si([ge.lights,ge.fog,{color:{value:new Me(0)},opacity:{value:1}}]),vertexShader:pn.shadow_vert,fragmentShader:pn.shadow_frag}};ys.physical={uniforms:Si([ys.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new Ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new Me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new Ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new Me(0)},specularColor:{value:new Me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new Ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:pn.meshphysical_vert,fragmentShader:pn.meshphysical_frag};var Pc={r:0,b:0,g:0},q_=new Ne,Gf=new Qe;Gf.set(-1,0,0,0,1,0,0,0,1);function Y_(i,t,e,n,s,r){let o=new Me(0),a=s===!0?0:1,l,c,h=null,f=0,u=null;function d(S){let I=S.isScene===!0?S.background:null;if(I&&I.isTexture){let M=S.backgroundBlurriness>0;I=t.get(I,M)}return I}function y(S){let I=!1,M=d(S);M===null?p(o,a):M&&M.isColor&&(p(M,1),I=!0);let O=i.xr.getEnvironmentBlendMode();O==="additive"?e.buffers.color.setClear(0,0,0,1,r):O==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||I)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function A(S,I){let M=d(I);M&&M.isCubeTexture?(c===void 0&&(c=new di(new Ys(1,1,1),new Ki({name:"BackgroundCubeMaterial",uniforms:Mr(ys.backgroundCube.uniforms),vertexShader:ys.backgroundCube.vertexShader,fragmentShader:ys.backgroundCube.fragmentShader,side:Ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(O,D,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=I.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(q_.makeRotationFromEuler(I.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Gf),c.material.toneMapped=vn.getTransfer(M.colorSpace)!==An,(h!==M||f!==M.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=M,f=M.version,u=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new di(new Js(2,2),new Ki({name:"BackgroundMaterial",uniforms:Mr(ys.background.uniforms),vertexShader:ys.background.vertexShader,fragmentShader:ys.background.fragmentShader,side:ir,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,l.material.toneMapped=vn.getTransfer(M.colorSpace)!==An,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||f!==M.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=M,f=M.version,u=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function p(S,I){S.getRGB(Pc,au(i)),e.buffers.color.setClear(Pc.r,Pc.g,Pc.b,I,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(S,I=1){o.set(S),a=I,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(S){a=S,p(o,a)},render:y,addToRenderList:A,dispose:m}}function Z_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(Q,it,gt,$,ht){let vt=!1,ut=f(Q,$,gt,it);r!==ut&&(r=ut,c(r.object)),vt=d(Q,$,gt,ht),vt&&y(Q,$,gt,ht),ht!==null&&t.update(ht,i.ELEMENT_ARRAY_BUFFER),(vt||o)&&(o=!1,M(Q,it,gt,$),ht!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(ht).buffer))}function l(){return i.createVertexArray()}function c(Q){return i.bindVertexArray(Q)}function h(Q){return i.deleteVertexArray(Q)}function f(Q,it,gt,$){let ht=$.wireframe===!0,vt=n[it.id];vt===void 0&&(vt={},n[it.id]=vt);let ut=Q.isInstancedMesh===!0?Q.id:0,Dt=vt[ut];Dt===void 0&&(Dt={},vt[ut]=Dt);let dt=Dt[gt.id];dt===void 0&&(dt={},Dt[gt.id]=dt);let Tt=dt[ht];return Tt===void 0&&(Tt=u(l()),dt[ht]=Tt),Tt}function u(Q){let it=[],gt=[],$=[];for(let ht=0;ht<e;ht++)it[ht]=0,gt[ht]=0,$[ht]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:it,enabledAttributes:gt,attributeDivisors:$,object:Q,attributes:{},index:null}}function d(Q,it,gt,$){let ht=r.attributes,vt=it.attributes,ut=0,Dt=gt.getAttributes();for(let dt in Dt)if(Dt[dt].location>=0){let Ct=ht[dt],ve=vt[dt];if(ve===void 0&&(dt==="instanceMatrix"&&Q.instanceMatrix&&(ve=Q.instanceMatrix),dt==="instanceColor"&&Q.instanceColor&&(ve=Q.instanceColor)),Ct===void 0||Ct.attribute!==ve||ve&&Ct.data!==ve.data)return!0;ut++}return r.attributesNum!==ut||r.index!==$}function y(Q,it,gt,$){let ht={},vt=it.attributes,ut=0,Dt=gt.getAttributes();for(let dt in Dt)if(Dt[dt].location>=0){let Ct=vt[dt];Ct===void 0&&(dt==="instanceMatrix"&&Q.instanceMatrix&&(Ct=Q.instanceMatrix),dt==="instanceColor"&&Q.instanceColor&&(Ct=Q.instanceColor));let ve={};ve.attribute=Ct,Ct&&Ct.data&&(ve.data=Ct.data),ht[dt]=ve,ut++}r.attributes=ht,r.attributesNum=ut,r.index=$}function A(){let Q=r.newAttributes;for(let it=0,gt=Q.length;it<gt;it++)Q[it]=0}function p(Q){m(Q,0)}function m(Q,it){let gt=r.newAttributes,$=r.enabledAttributes,ht=r.attributeDivisors;gt[Q]=1,$[Q]===0&&(i.enableVertexAttribArray(Q),$[Q]=1),ht[Q]!==it&&(i.vertexAttribDivisor(Q,it),ht[Q]=it)}function S(){let Q=r.newAttributes,it=r.enabledAttributes;for(let gt=0,$=it.length;gt<$;gt++)it[gt]!==Q[gt]&&(i.disableVertexAttribArray(gt),it[gt]=0)}function I(Q,it,gt,$,ht,vt,ut){ut===!0?i.vertexAttribIPointer(Q,it,gt,ht,vt):i.vertexAttribPointer(Q,it,gt,$,ht,vt)}function M(Q,it,gt,$){A();let ht=$.attributes,vt=gt.getAttributes(),ut=it.defaultAttributeValues;for(let Dt in vt){let dt=vt[Dt];if(dt.location>=0){let Tt=ht[Dt];if(Tt===void 0&&(Dt==="instanceMatrix"&&Q.instanceMatrix&&(Tt=Q.instanceMatrix),Dt==="instanceColor"&&Q.instanceColor&&(Tt=Q.instanceColor)),Tt!==void 0){let Ct=Tt.normalized,ve=Tt.itemSize,Fe=t.get(Tt);if(Fe===void 0)continue;let St=Fe.buffer,he=Fe.type,Ee=Fe.bytesPerElement,Le=he===i.INT||he===i.UNSIGNED_INT||Tt.gpuType===Wl;if(Tt.isInterleavedBufferAttribute){let le=Tt.data,Se=le.isInterleavedBuffer===!0?le.stride:le.itemSize,Pn=Tt.offset;if(le.isInstancedInterleavedBuffer||le.isInstancedBufferAttribute){for(let ke=0;ke<dt.locationSize;ke++)m(dt.location+ke,le.meshPerAttribute);Q.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let ke=0;ke<dt.locationSize;ke++)p(dt.location+ke);i.bindBuffer(i.ARRAY_BUFFER,St);for(let ke=0;ke<dt.locationSize;ke++)I(dt.location+ke,ve/dt.locationSize,he,Ct,Se*Ee,(Pn+ve/dt.locationSize*ke)*Ee,Le)}else{if(Tt.isInstancedBufferAttribute){for(let le=0;le<dt.locationSize;le++)m(dt.location+le,Tt.meshPerAttribute);Q.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=Tt.meshPerAttribute*Tt.count)}else for(let le=0;le<dt.locationSize;le++)p(dt.location+le);i.bindBuffer(i.ARRAY_BUFFER,St);for(let le=0;le<dt.locationSize;le++)I(dt.location+le,ve/dt.locationSize,he,Ct,ve*Ee,ve/dt.locationSize*le*Ee,Le)}}else if(ut!==void 0){let Ct=ut[Dt];if(Ct!==void 0)switch(Ct.length){case 2:i.vertexAttrib2fv(dt.location,Ct);break;case 3:i.vertexAttrib3fv(dt.location,Ct);break;case 4:i.vertexAttrib4fv(dt.location,Ct);break;default:i.vertexAttrib1fv(dt.location,Ct)}}}}S()}function O(){j();for(let Q in n){let it=n[Q];for(let gt in it){let $=it[gt];for(let ht in $){let vt=$[ht];for(let ut in vt)h(vt[ut].object),delete vt[ut];delete $[ht]}}delete n[Q]}}function D(Q){if(n[Q.id]===void 0)return;let it=n[Q.id];for(let gt in it){let $=it[gt];for(let ht in $){let vt=$[ht];for(let ut in vt)h(vt[ut].object),delete vt[ut];delete $[ht]}}delete n[Q.id]}function v(Q){for(let it in n){let gt=n[it];for(let $ in gt){let ht=gt[$];if(ht[Q.id]===void 0)continue;let vt=ht[Q.id];for(let ut in vt)h(vt[ut].object),delete vt[ut];delete ht[Q.id]}}}function R(Q){for(let it in n){let gt=n[it],$=Q.isInstancedMesh===!0?Q.id:0,ht=gt[$];if(ht!==void 0){for(let vt in ht){let ut=ht[vt];for(let Dt in ut)h(ut[Dt].object),delete ut[Dt];delete ht[vt]}delete gt[$],Object.keys(gt).length===0&&delete n[it]}}}function j(){V(),o=!0,r!==s&&(r=s,c(r.object))}function V(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:j,resetDefaultState:V,dispose:O,releaseStatesOfGeometry:D,releaseStatesOfObject:R,releaseStatesOfProgram:v,initAttributes:A,enableAttribute:p,disableUnusedAttributes:S}}function J_(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function K_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(v){return!(v!==cs&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let R=v===ls&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==Ii&&v!==$i&&!R&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Xe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Xe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Xe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),I=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),O=i.getParameter(i.MAX_SAMPLES),D=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:y,maxTextureSize:A,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:S,maxVaryings:I,maxFragmentUniforms:M,maxSamples:O,samples:D}}function $_(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Bi,a=new Qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let y=f.clippingPlanes,A=f.clipIntersection,p=f.clipShadows,m=i.get(f);if(!s||y===null||y.length===0||r&&!p)r?h(null):c();else{let S=r?0:n,I=S*4,M=m.clippingState||null;l.value=M,M=h(y,u,I,d);for(let O=0;O!==I;++O)M[O]=e[O];m.clippingState=M,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,y){let A=f!==null?f.length:0,p=null;if(A!==0){if(p=l.value,y!==!0||p===null){let m=d+A*4,S=u.matrixWorldInverse;a.getNormalMatrix(S),(p===null||p.length<m)&&(p=new Float32Array(m));for(let I=0,M=d;I!==A;++I,M+=4)o.copy(f[I]).applyMatrix4(S,a),o.normal.toArray(p,M),p[M+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=A,t.numIntersection=0,p}}var wa=class extends Ai{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Xo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ys(5,5,5),r=new Ki({name:"CubemapFromEquirect",uniforms:Mr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ri,blending:gr});r.uniforms.tEquirect.value=e;let o=new di(s,r),a=e.minFilter;return e.minFilter===as&&(e.minFilter=hi),new ao(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},yf=256,j_=3,Q_=20,Vf=256,Wf=16,tx=3,ex=new X,nx=new Me,go=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ao(1,10,null),this._boxMesh=new di(new Ys(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=ex}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,y=l.autoClearStencil,A=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,A===null&&(t.background=l.getClearColor(nx));let p=new ao(n,s,h);return p.position.copy(a),p.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=y,t.background=A,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(yf,su(t))}_fromTexture(t,e){t.mapping===xr||t.mapping===uo?this._setSize(t.image.length===0?yf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Mf(t,!1,!1),n=Math.log2(t)-j_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Mf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===xr||t.mapping===uo?(this._cubemapMaterial===null&&(this._cubemapMaterial=bf()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Sf()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ix(),this._integrationMaterial=sx());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Wf);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-tx)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Vf*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=rx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Mf(i,t,e){return new wa(i,{minFilter:as,generateMipmaps:t,type:ls,colorSpace:Bo,depthBuffer:e})}function Ta(i,t,e){return new Ki({name:i,uniforms:t,vertexShader:pn.cube_vert,fragmentShader:e,side:Ri,blending:gr,depthTest:!1,depthWrite:!1})}function ix(){return Ta("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Vf}u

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
	`)}function sx(){return Ta("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Wf}},`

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
	`)}function rx(){return Ta("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Q_}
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
	`)}function Sf(){return Ta("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function bf(){return Ta("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function ox(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?o(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===fo||d===Gl)if(t.has(u)){let y=t.get(u).texture;return a(y,u.mapping)}else{let y=u.image;if(y&&y.height>0){let A=new wa(y.height);return A.fromEquirectangularTexture(i,u),t.set(u,A),u.addEventListener("dispose",c),a(A.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,y=d===fo||d===Gl,A=d===xr||d===uo;if(y||A){let p=e.get(u),m=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new go(i)),p=y?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{let S=u.image;return y&&S&&S.height>0||A&&S&&l(S)?(n===null&&(n=new go(i)),p=y?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function a(u,d){return d===fo?u.mapping=xr:d===Gl&&(u.mapping=uo),u}function l(u){let d=0,y=6;for(let A=0;A<y;A++)u[A]!==void 0&&d++;return d===y}function c(u){let d=u.target;d.removeEventListener("dispose",c);let y=t.get(d);y!==void 0&&(t.delete(d),y.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let y=e.get(d);y!==void 0&&(e.delete(d),y.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function ax(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Lo("WebGLRenderer: "+n+" extension not supported."),s}}}function lx(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(y=>delete s[y]);function a(y){l(y.target)}function l(y){y.index!==null&&t.remove(y.index);for(let p in y.attributes)t.remove(y.attributes[p]);y.removeEventListener("dispose",a),delete s[y.id],o.unregister(y);let A=r.get(y);A&&(t.remove(A),r.delete(y)),n.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,e.memory.geometries--}function c(y,A){return s[A.id]!==void 0||(A.addEventListener("dispose",a),s[A.id]=new WeakRef(A),o.register(A,A.id,A),e.memory.geometries++),A}function h(y){let A=y.attributes;for(let p in A)t.update(A[p],i.ARRAY_BUFFER)}function f(y){let A=y.index,p=y.attributes.position,m=0;if(p===void 0)return;let S=A!==null?A.array.length:p.array.length/3-1,I=p.count>=65535?Vo:Go,M=new I(Math.ceil(S/3)*6,1),O=M.array;if(A!==null){let v=A.array;m=A.version;for(let R=0,j=0;R<S;R+=3){let V=v[R+0],Q=v[R+1],it=v[R+2];O[j++]=V,O[j++]=Q,O[j++]=Q,O[j++]=it,O[j++]=it,O[j++]=V}}else{m=p.version;for(let v=0,R=0;v<S;v+=3){let j=v+0,V=v+1,Q=v+2;O[R++]=j,O[R++]=V,O[R++]=V,O[R++]=Q,O[R++]=Q,O[R++]=j}}M.version=m;let D=r.get(y);D&&t.remove(D),r.set(y,M)}function u(y){let A=r.get(y);if(A){let p=y.index;p!==null&&A.version<p.version&&f(y)}else f(y);return r.get(y)}function d(){for(let y in s){let A=s[y].deref();A!==void 0&&l(A)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function cx(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*o),e.update(u,n,1)}function c(f,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,f*o,d),e.update(u,n,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let A=0;for(let p=0;p<d;p++)A+=u[p];e.update(A,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function hx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Ye("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function ux(i,t,e){let n=new WeakMap,s=new On;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let j=function(){v.dispose(),n.delete(a),a.removeEventListener("dispose",j)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,y=a.morphAttributes.normal!==void 0,A=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],I=0;d===!0&&(I=1),y===!0&&(I=2),A===!0&&(I=3);let M=a.attributes.position.count*I,O=1;M>t.maxTextureSize&&(O=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let D=new Float32Array(M*O*4*f),v=new ko(D,M,O,f);v.type=$i,v.needsUpdate=!0;let R=I*4;for(let V=0;V<f;V++){let Q=p[V],it=m[V],gt=S[V],$=M*O*4*V;for(let ht=0;ht<Q.count;ht++){let vt=ht*R;d===!0&&(s.fromBufferAttribute(Q,ht),D[$+vt+0]=s.x,D[$+vt+1]=s.y,D[$+vt+2]=s.z,D[$+vt+3]=0),y===!0&&(s.fromBufferAttribute(it,ht),D[$+vt+4]=s.x,D[$+vt+5]=s.y,D[$+vt+6]=s.z,D[$+vt+7]=0),A===!0&&(s.fromBufferAttribute(gt,ht),D[$+vt+8]=s.x,D[$+vt+9]=s.y,D[$+vt+10]=s.z,D[$+vt+11]=gt.itemSize===4?s.w:1)}}u={count:f,texture:v,size:new Ot(M,O)},n.set(a,u),a.addEventListener("dispose",j)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let A=0;A<c.length;A++)d+=c[A];let y=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",y),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function dx(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var fx={[zh]:"LINEAR_TONE_MAPPING",[Hh]:"REINHARD_TONE_MAPPING",[kh]:"CINEON_TONE_MAPPING",[Gh]:"ACES_FILMIC_TONE_MAPPING",[Wh]:"AGX_TONE_MAPPING",[ma]:"NEUTRAL_TONE_MAPPING",[Vh]:"CUSTOM_TONE_MAPPING"};function px(i,t,e,n,s,r){let o=new Ai(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new gn;h.setAttribute("position",new Te([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Te([0,2,0,0,2,0],2));let f=new Rl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new di(h,f),d=new da(-1,1,1,-1,0,1),y=null,A=null,p=!1,m,S=null,I=[],M=!1;this.setSize=function(O,D){o.setSize(O,D),a!==null&&a.setSize(O,D),l!==null&&l.setSize(O,D);for(let v=0;v<I.length;v++){let R=I[v];R.setSize&&R.setSize(O,D)}},this.setEffects=function(O){I=O,M=I.length>0&&I[0].isRenderPass===!0;let D=o.width,v=o.height;I.length>0&&a===null&&(a=new Ai(D,v,{type:ls,depthBuffer:!1,stencilBuffer:!1}),l=new Ai(D,v,{type:ls,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&I.some(j=>j.needsDepthTexture===!0);R!==(o.depthTexture!==null)&&(R===!0&&c===null&&(c=new os(D,v),r===!0&&(c.format=Ns,c.type=vr)),o.dispose(),o.depthTexture=R?c:null,o.resolveDepthBuffer=R,o.storeMultisampledDepthBuffer=R);for(let j=0;j<I.length;j++){let V=I[j];V.setSize&&V.setSize(D,v),R&&V.needsDepthTexture===!0&&V.setDepthTexture&&V.setDepthTexture(c)}},this.begin=function(O,D){if(p||O.toneMapping===xs&&I.length===0)return!1;if(S=D,D!==null){let v=D.width,R=D.height;(o.width!==v||o.height!==R)&&this.setSize(v,R)}return M===!1&&O.setRenderTarget(o),m=O.toneMapping,O.toneMapping=xs,!0},this.hasRenderPass=function(){return M},this.end=function(O,D){O.toneMapping=m,p=!0;let v=o,R=a;for(let j=0;j<I.length;j++){let V=I[j];V.enabled!==!1&&(V.render(O,R,v,D),V.needsSwap!==!1&&(v=R,R=R===a?l:a))}if(y!==O.outputColorSpace||A!==O.toneMapping){y=O.outputColorSpace,A=O.toneMapping,f.defines={},vn.getTransfer(y)===An&&(f.defines.SRGB_TRANSFER="");let j=fx[A];j&&(f.defines[j]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=v.texture,O.setRenderTarget(S),O.render(u,d),S=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var Xf=new ui,qf=new os(1,1),Yf=new qo(1),Zf=new ko,Jf=new vl,Kf=new Xo,Ef=[],wf=[],Tf=new Float32Array(16),Af=new Float32Array(9),Rf=new Float32Array(4);function _o(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Ef[s];if(r===void 0&&(r=new Float32Array(s),Ef[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function ni(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ii(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Dc(i,t){let e=wf[t];e===void 0&&(e=new Int32Array(t),wf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function mx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function gx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ni(e,t))return;i.uniform2fv(this.addr,t),ii(e,t)}}function _x(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ni(e,t))return;i.uniform3fv(this.addr,t),ii(e,t)}}function xx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ni(e,t))return;i.uniform4fv(this.addr,t),ii(e,t)}}function vx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ni(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ii(e,t)}else{if(ni(e,n))return;Rf.set(n),i.uniformMatrix2fv(this.addr,!1,Rf),ii(e,n)}}function yx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ni(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ii(e,t)}else{if(ni(e,n))return;Af.set(n),i.uniformMatrix3fv(this.addr,!1,Af),ii(e,n)}}function Mx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ni(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ii(e,t)}else{if(ni(e,n))return;Tf.set(n),i.uniformMatrix4fv(this.addr,!1,Tf),ii(e,n)}}function Sx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function bx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ni(e,t))return;i.uniform2iv(this.addr,t),ii(e,t)}}function Ex(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ni(e,t))return;i.uniform3iv(this.addr,t),ii(e,t)}}function wx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ni(e,t))return;i.uniform4iv(this.addr,t),ii(e,t)}}function Tx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Ax(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ni(e,t))return;i.uniform2uiv(this.addr,t),ii(e,t)}}function Rx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ni(e,t))return;i.uniform3uiv(this.addr,t),ii(e,t)}}function Cx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ni(e,t))return;i.uniform4uiv(this.addr,t),ii(e,t)}}function Nc(i){return i.version===0&&(i.compareFunction=tu,i.needsUpdate=!0),i}function Px(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Nc(qf):r=Xf,e.setTexture2D(t||r,s)}function Ix(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Jf,s)}function Lx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Nc(Yf):r=Kf,e.setTextureCube(t||r,s)}function Dx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Zf,s)}function Nx(i){switch(i){case 5126:return mx;case 35664:return gx;case 35665:return _x;case 35666:return xx;case 35674:return vx;case 35675:return yx;case 35676:return Mx;case 5124:case 35670:return Sx;case 35667:case 35671:return bx;case 35668:case 35672:return Ex;case 35669:case 35673:return wx;case 5125:return Tx;case 36294:return Ax;case 36295:return Rx;case 36296:return Cx;case 35678:case 36198:case 36298:case 36306:case 35682:return Px;case 35679:case 36299:case 36307:return Ix;case 35680:case 36300:case 36308:case 36293:return Lx;case 36289:case 36303:case 36311:case 36292:return Dx}}function Ux(i,t){i.uniform1fv(this.addr,t)}function Fx(i,t){let e=_o(t,this.size,2);i.uniform2fv(this.addr,e)}function Ox(i,t){let e=_o(t,this.size,3);i.uniform3fv(this.addr,e)}function Bx(i,t){let e=_o(t,this.size,4);i.uniform4fv(this.addr,e)}function zx(i,t){let e=_o(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Hx(i,t){let e=_o(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function kx(i,t){let e=_o(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Gx(i,t){i.uniform1iv(this.addr,t)}function Vx(i,t){i.uniform2iv(this.addr,t)}function Wx(i,t){i.uniform3iv(this.addr,t)}function Xx(i,t){i.uniform4iv(this.addr,t)}function qx(i,t){i.uniform1uiv(this.addr,t)}function Yx(i,t){i.uniform2uiv(this.addr,t)}function Zx(i,t){i.uniform3uiv(this.addr,t)}function Jx(i,t){i.uniform4uiv(this.addr,t)}function Kx(i,t,e){let n=this.cache,s=t.length,r=Dc(e,s);ni(n,r)||(i.uniform1iv(this.addr,r),ii(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Nc(qf):o=Xf;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function $x(i,t,e){let n=this.cache,s=t.length,r=Dc(e,s);ni(n,r)||(i.uniform1iv(this.addr,r),ii(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Jf,r[o])}function jx(i,t,e){let n=this.cache,s=t.length,r=Dc(e,s);ni(n,r)||(i.uniform1iv(this.addr,r),ii(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Nc(Yf):o=Kf;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Qx(i,t,e){let n=this.cache,s=t.length,r=Dc(e,s);ni(n,r)||(i.uniform1iv(this.addr,r),ii(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Zf,r[o])}function t1(i){switch(i){case 5126:return Ux;case 35664:return Fx;case 35665:return Ox;case 35666:return Bx;case 35674:return zx;case 35675:return Hx;case 35676:return kx;case 5124:case 35670:return Gx;case 35667:case 35671:return Vx;case 35668:case 35672:return Wx;case 35669:case 35673:return Xx;case 5125:return qx;case 36294:return Yx;case 36295:return Zx;case 36296:return Jx;case 35678:case 36198:case 36298:case 36306:case 35682:return Kx;case 35679:case 36299:case 36307:return $x;case 35680:case 36300:case 36308:case 36293:return jx;case 36289:case 36303:case 36311:case 36292:return Qx}}var fu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Nx(e.type)}},pu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=t1(e.type)}},mu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},uu=/(\w+)(\])?(\[|\.)?/g;function Cf(i,t){i.seq.push(t),i.map[t.id]=t}function e1(i,t,e){let n=i.name,s=n.length;for(uu.lastIndex=0;;){let r=uu.exec(n),o=uu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Cf(e,c===void 0?new fu(a,i,t):new pu(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new mu(a),Cf(e,f)),e=f}}}var mo=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);e1(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Pf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var n1=37297,i1=0;function s1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var If=new Qe;function r1(i){vn._getMatrix(If,vn.workingColorSpace,i);let t=`mat3( ${If.elements.map(e=>e.toFixed(4))} )`;switch(vn.getTransfer(i)){case zo:return[t,"LinearTransferOETF"];case An:return[t,"sRGBTransferOETF"];default:return Xe("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Lf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+s1(i.getShaderSource(t),a)}else return r}function o1(i,t){let e=r1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var a1={[zh]:"Linear",[Hh]:"Reinhard",[kh]:"Cineon",[Gh]:"ACESFilmic",[Wh]:"AgX",[ma]:"Neutral",[Vh]:"Custom"};function l1(i,t){let e=a1[t];return e===void 0?(Xe("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ic=new X;function c1(){vn.getLuminanceCoefficients(Ic);let i=Ic.x.toFixed(4),t=Ic.y.toFixed(4),e=Ic.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function h1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ea).join(`
`)}function u1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function d1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Ea(i){return i!==""}function Df(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Nf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var f1=/^[ \t]*#include +<([\w\d./]+)>/gm;function gu(i){return i.replace(f1,p1)}function p1(i,t){let e=pn[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return gu(e)}var m1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Uf(i){return i.replace(m1,g1)}function g1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ff(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var _1={[pa]:"SHADOWMAP_TYPE_PCF",[co]:"SHADOWMAP_TYPE_VSM"};function x1(i){return _1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var v1={[uo]:"ENVMAP_MODE_REFRACTION"};function y1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":v1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var M1={[Bh]:"ENVMAP_BLENDING_MULTIPLY",[Yd]:"ENVMAP_BLENDING_MIX",[Zd]:"ENVMAP_BLENDING_ADD"};function S1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":M1[i.combine]||"ENVMAP_BLENDING_NONE"}function b1(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=x1(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=y1(e),f=S1(e),u=h1(e),d=u1(r),y=s.createProgram(),A,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(A=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Ea).join(`
`),A.length>0&&(A+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Ea).join(`
`),p.length>0&&(p+=`
`)):(A=[Ff(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ea).join(`
`),p=[Ff(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==xs?"#define TONE_MAPPING":"",e.toneMapping!==xs?pn.tonemapping_pars_fragment:"",e.toneMapping!==xs?l1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",pn.colorspace_pars_fragment,o1("linearToOutputTexel",e.outputColorSpace),c1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ea).join(`
`)),o=gu(o),o=Df(o,e),o=Nf(o,e),a=gu(a),a=Df(a,e),a=Nf(a,e),o=Uf(o),a=Uf(a),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,A=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+A,p=["#define varying in",e.glslVersion===eu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===eu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let S=m+A+o,I=m+p+a,M=Pf(s,s.VERTEX_SHADER,S),O=Pf(s,s.FRAGMENT_SHADER,I);s.attachShader(y,M),s.attachShader(y,O),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function D(V){if(i.debug.checkShaderErrors){let Q=s.getProgramInfoLog(y)||"",it=s.getShaderInfoLog(M)||"",gt=s.getShaderInfoLog(O)||"",$=Q.trim(),ht=it.trim(),vt=gt.trim(),ut=!0,Dt=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(ut=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,M,O);else{let dt=Lf(s,M,"vertex"),Tt=Lf(s,O,"fragment");Ye("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+V.name+`
Material Type: `+V.type+`

Program Info Log: `+$+`
`+dt+`
`+Tt)}else $!==""?Xe("WebGLProgram: Program Info Log:",$):(ht===""||vt==="")&&(Dt=!1);Dt&&(V.diagnostics={runnable:ut,programLog:$,vertexShader:{log:ht,prefix:A},fragmentShader:{log:vt,prefix:p}})}s.deleteShader(M),s.deleteShader(O),v=new mo(s,y),R=d1(s,y)}let v;this.getUniforms=function(){return v===void 0&&D(this),v};let R;this.getAttributes=function(){return R===void 0&&D(this),R};let j=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return j===!1&&(j=s.getProgramParameter(y,n1)),j},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=i1++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=M,this.fragmentShader=O,this}var E1=0,_u=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new xu(t),e.set(t,n)),n}},xu=class{constructor(t){this.id=E1++,this.code=t,this.usedTimes=0}};function w1(i){return i===sr||i===Ma||i===Sa}function T1(i,t,e,n,s,r){let o=new to,a=new _u,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return l.add(v),v===0?"uv":`uv${v}`}function y(v,R,j,V,Q,it){let gt=V.fog,$=Q.geometry,ht=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?V.environment:null,vt=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,ut=t.get(v.envMap||ht,vt),Dt=u[v.type],dt=n.precision;v.precision!==null&&(dt=n.getMaxPrecision(v.precision),dt!==v.precision&&Xe("WebGLProgram.getParameters:",v.precision,"not supported, using",dt,"instead."));let Tt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Ct=Tt!==void 0?Tt.length:0,ve=0;$.morphAttributes.position!==void 0&&(ve=1),$.morphAttributes.normal!==void 0&&(ve=2),$.morphAttributes.color!==void 0&&(ve=3);let Fe,St,he,Ee;if(Dt){let C=ys[Dt];Fe=C.vertexShader,St=C.fragmentShader}else{Fe=v.vertexShader,St=v.fragmentShader;let C=a.getVertexShaderStage(v),Oe=a.getFragmentShaderStage(v);a.update(v,C,Oe),he=C.id,Ee=Oe.id}let Le=i.getRenderTarget(),le=i.state.buffers.depth.getReversed(),Se=Q.isInstancedMesh===!0,Pn=Q.isBatchedMesh===!0,ke=!!v.map,Ke=!!v.matcap,an=!!ut,Pt=an&&ut.isPMREMTexture===!0,Qt=!!v.aoMap,ie=!!v.lightMap,ye=!!v.bumpMap&&v.wireframe===!1,te=!!v.normalMap,$e=!!v.displacementMap,De=!!v.emissiveMap,mn=!!v.metalnessMap,un=!!v.roughnessMap,Mn=v.anisotropy>0,tt=v.clearcoat>0,Bn=v.diffuseRoughness>0,ot=v.dispersion>0,Ft=v.retroreflectivity>0,yt=v.iridescence>0,In=v.sheen>0,ze=v.transmission>0,zt=Mn&&!!v.anisotropyMap,z=tt&&!!v.clearcoatMap,b=tt&&!!v.clearcoatNormalMap,at=tt&&!!v.clearcoatRoughnessMap,Gt=Bn&&!!v.diffuseRoughnessMap,Rt=yt&&!!v.iridescenceMap,$t=yt&&!!v.iridescenceThicknessMap,oe=In&&!!v.sheenColorMap,bt=In&&!!v.sheenRoughnessMap,wt=!!v.specularMap,jt=!!v.specularColorMap,K=!!v.specularIntensityMap,Et=ze&&!!v.transmissionMap,Mt=ze&&!!v.thicknessMap,ee=!!v.gradientMap,Zt=!!v.alphaMap,se=v.alphaTest>0,Pe=!!v.alphaHash,tn=!!v.extensions,Ht=xs;v.toneMapped&&(Le===null||Le.isXRRenderTarget===!0)&&(Ht=i.toneMapping);let pe=Pt?ut.isCompressedCubeTexture?ut.image[0].mipmaps:ut.mipmaps:null,xe={shaderID:Dt,shaderType:v.type,shaderName:v.name,vertexShader:Fe,fragmentShader:St,defines:v.defines,customVertexShaderID:he,customFragmentShaderID:Ee,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:dt,batching:Pn,batchingColor:Pn&&Q._colorsTexture!==null,instancing:Se,instancingColor:Se&&Q.instanceColor!==null,instancingMorph:Se&&Q.morphTexture!==null,outputColorSpace:Le===null?i.outputColorSpace:Le.isXRRenderTarget===!0?Le.texture.colorSpace:vn.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:ke,matcap:Ke,envMap:an,envMapMode:an&&ut.mapping,envMapPMREM:Pt,envMapMaxLod:Pt?pe.length-1:null,envMapSize:Pt?pe[0].width:null,aoMap:Qt,lightMap:ie,bumpMap:ye,normalMap:te,displacementMap:$e,emissiveMap:De,normalMapObjectSpace:te&&v.normalMapType===$d,normalMapTangentSpace:te&&v.normalMapType===Rc,packedNormalMap:te&&v.normalMapType===Rc&&w1(v.normalMap.format),metalnessMap:mn,roughnessMap:un,anisotropy:Mn,anisotropyMap:zt,clearcoat:tt,clearcoatMap:z,clearcoatNormalMap:b,clearcoatRoughnessMap:at,diffuseRoughness:Bn,diffuseRoughnessMap:Gt,dispersion:ot,retroreflection:Ft,iridescence:yt,iridescenceMap:Rt,iridescenceThicknessMap:$t,sheen:In,sheenColorMap:oe,sheenRoughnessMap:bt,specularMap:wt,specularColorMap:jt,specularIntensityMap:K,transmission:ze,transmissionMap:Et,thicknessMap:Mt,gradientMap:ee,opaque:v.transparent===!1&&v.blending===ho&&v.alphaToCoverage===!1,alphaMap:Zt,alphaTest:se,alphaHash:Pe,combine:v.combine,mapUv:ke&&d(v.map.channel),aoMapUv:Qt&&d(v.aoMap.channel),lightMapUv:ie&&d(v.lightMap.channel),bumpMapUv:ye&&d(v.bumpMap.channel),normalMapUv:te&&d(v.normalMap.channel),displacementMapUv:$e&&d(v.displacementMap.channel),emissiveMapUv:De&&d(v.emissiveMap.channel),metalnessMapUv:mn&&d(v.metalnessMap.channel),roughnessMapUv:un&&d(v.roughnessMap.channel),anisotropyMapUv:zt&&d(v.anisotropyMap.channel),clearcoatMapUv:z&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:b&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:at&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Gt&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:Rt&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:$t&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:oe&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:bt&&d(v.sheenRoughnessMap.channel),specularMapUv:wt&&d(v.specularMap.channel),specularColorMapUv:jt&&d(v.specularColorMap.channel),specularIntensityMapUv:K&&d(v.specularIntensityMap.channel),transmissionMapUv:Et&&d(v.transmissionMap.channel),thicknessMapUv:Mt&&d(v.thicknessMap.channel),alphaMapUv:Zt&&d(v.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(te||Mn),vertexNormals:!!$.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:Q.isPoints===!0&&!!$.attributes.uv&&(ke||Zt),fog:!!gt,useFog:v.fog===!0,fogExp2:!!gt&&gt.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||$.attributes.normal===void 0&&te===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:le,skinning:Q.isSkinnedMesh===!0,hasPositionAttribute:$.attributes.position!==void 0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:Ct,morphTextureStride:ve,numSunLights:R.sun.length,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numSunLightShadows:R.sunShadowMap.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numLightProbeGrids:it.filter(C=>C.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&j.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ht,decodeVideoTexture:ke&&v.map.isVideoTexture===!0&&vn.getTransfer(v.map.colorSpace)===An,decodeVideoTextureEmissive:De&&v.emissiveMap.isVideoTexture===!0&&vn.getTransfer(v.emissiveMap.colorSpace)===An,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===_i,flipSided:v.side===Ri,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:tn&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(tn&&v.extensions.multiDraw===!0||Pn)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return xe.vertexUv1s=l.has(1),xe.vertexUv2s=l.has(2),xe.vertexUv3s=l.has(3),l.clear(),xe}function A(v){let R=[];if(v.shaderID?R.push(v.shaderID):(R.push(v.customVertexShaderID),R.push(v.customFragmentShaderID)),v.defines!==void 0)for(let j in v.defines)R.push(j),R.push(v.defines[j]);return v.isRawShaderMaterial===!1&&(p(R,v),m(R,v),R.push(i.outputColorSpace)),R.push(v.customProgramCacheKey),R.join()}function p(v,R){v.push(R.precision),v.push(R.outputColorSpace),v.push(R.envMapMode),v.push(R.envMapPMREM),v.push(R.envMapMaxLod),v.push(R.envMapSize),v.push(R.mapUv),v.push(R.alphaMapUv),v.push(R.lightMapUv),v.push(R.aoMapUv),v.push(R.bumpMapUv),v.push(R.normalMapUv),v.push(R.displacementMapUv),v.push(R.emissiveMapUv),v.push(R.metalnessMapUv),v.push(R.roughnessMapUv),v.push(R.anisotropyMapUv),v.push(R.clearcoatMapUv),v.push(R.clearcoatNormalMapUv),v.push(R.clearcoatRoughnessMapUv),v.push(R.diffuseRoughnessMapUv),v.push(R.iridescenceMapUv),v.push(R.iridescenceThicknessMapUv),v.push(R.sheenColorMapUv),v.push(R.sheenRoughnessMapUv),v.push(R.specularMapUv),v.push(R.specularColorMapUv),v.push(R.specularIntensityMapUv),v.push(R.transmissionMapUv),v.push(R.thicknessMapUv),v.push(R.combine),v.push(R.fogExp2),v.push(R.sizeAttenuation),v.push(R.morphTargetsCount),v.push(R.numSunLights),v.push(R.numDirLights),v.push(R.numPointLights),v.push(R.numSpotLights),v.push(R.numSpotLightMaps),v.push(R.numHemiLights),v.push(R.numRectAreaLights),v.push(R.numSunLightShadows),v.push(R.numDirLightShadows),v.push(R.numPointLightShadows),v.push(R.numSpotLightShadows),v.push(R.numSpotLightShadowsWithMaps),v.push(R.numLightProbes),v.push(R.numLightProbeGrids),v.push(R.shadowMapType),v.push(R.toneMapping),v.push(R.numClippingPlanes),v.push(R.numClipIntersection),v.push(R.depthPacking)}function m(v,R){o.disableAll(),R.instancing&&o.enable(0),R.instancingColor&&o.enable(1),R.instancingMorph&&o.enable(2),R.matcap&&o.enable(3),R.envMap&&o.enable(4),R.normalMapObjectSpace&&o.enable(5),R.normalMapTangentSpace&&o.enable(6),R.clearcoat&&o.enable(7),R.iridescence&&o.enable(8),R.alphaTest&&o.enable(9),R.vertexColors&&o.enable(10),R.vertexAlphas&&o.enable(11),R.vertexUv1s&&o.enable(12),R.vertexUv2s&&o.enable(13),R.vertexUv3s&&o.enable(14),R.vertexTangents&&o.enable(15),R.anisotropy&&o.enable(16),R.alphaHash&&o.enable(17),R.batching&&o.enable(18),R.dispersion&&o.enable(19),R.retroreflection&&o.enable(24),R.diffuseRoughness&&o.enable(25),R.batchingColor&&o.enable(20),R.gradientMap&&o.enable(21),R.packedNormalMap&&o.enable(22),R.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),R.fog&&o.enable(0),R.useFog&&o.enable(1),R.flatShading&&o.enable(2),R.logarithmicDepthBuffer&&o.enable(3),R.reversedDepthBuffer&&o.enable(4),R.skinning&&o.enable(5),R.morphTargets&&o.enable(6),R.morphNormals&&o.enable(7),R.morphColors&&o.enable(8),R.premultipliedAlpha&&o.enable(9),R.shadowMapEnabled&&o.enable(10),R.doubleSided&&o.enable(11),R.flipSided&&o.enable(12),R.useDepthPacking&&o.enable(13),R.dithering&&o.enable(14),R.transmission&&o.enable(15),R.sheen&&o.enable(16),R.opaque&&o.enable(17),R.pointsUvs&&o.enable(18),R.decodeVideoTexture&&o.enable(19),R.decodeVideoTextureEmissive&&o.enable(20),R.alphaToCoverage&&o.enable(21),R.numLightProbeGrids>0&&o.enable(22),R.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function S(v){let R=u[v.type],j;if(R){let V=ys[R];j=_f.clone(V.uniforms)}else j=v.uniforms;return j}function I(v,R){let j=h.get(R);return j!==void 0?++j.usedTimes:(j=new b1(i,R,v,s),c.push(j),h.set(R,j)),j}function M(v){if(--v.usedTimes===0){let R=c.indexOf(v);c[R]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function O(v){a.remove(v)}function D(){a.dispose()}return{getParameters:y,getProgramCacheKey:A,getUniforms:S,acquireProgram:I,releaseProgram:M,releaseShaderCache:O,programs:c,dispose:D}}function A1(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function R1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Of(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Bf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function a(u,d,y,A,p,m){let S=i[t];return S===void 0?(S={id:u.id,object:u,geometry:d,material:y,materialVariant:o(u),groupOrder:A,renderOrder:u.renderOrder,z:p,group:m},i[t]=S):(S.id=u.id,S.object=u,S.geometry=d,S.material=y,S.materialVariant=o(u),S.groupOrder=A,S.renderOrder=u.renderOrder,S.z=p,S.group=m),t++,S}function l(u,d,y,A,p,m,S){S.reversedDepth===!0&&(p=-p);let I=a(u,d,y,A,p,m);y.transmission>0?n.push(I):y.transparent===!0?s.push(I):e.push(I)}function c(u,d,y,A,p,m){let S=a(u,d,y,A,p,m);y.transmission>0?n.unshift(S):y.transparent===!0?s.unshift(S):e.unshift(S)}function h(u,d){e.length>1&&e.sort(u||R1),n.length>1&&n.sort(d||Of),s.length>1&&s.sort(d||Of)}function f(){for(let u=t,d=i.length;u<d;u++){let y=i[u];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function C1(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Bf,i.set(n,[o])):s>=r.length?(o=new Bf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function P1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new X,color:new Me};break;case"SpotLight":e={position:new X,direction:new X,color:new Me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new X,color:new Me,distance:0,decay:0};break;case"HemisphereLight":e={direction:new X,skyColor:new Me,groundColor:new Me};break;case"RectAreaLight":e={color:new Me,position:new X,halfWidth:new X,halfHeight:new X};break}return i[t.id]=e,e}}}function I1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var L1=0;function D1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function N1(i){let t=new P1,e=I1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new X);let s=new X,r=new Ne,o=new Ne;function a(c){let h=0,f=0,u=0;for(let it=0;it<9;it++)n.probe[it].set(0,0,0);let d=0,y=0,A=0,p=0,m=0,S=0,I=0,M=0,O=0,D=0,v=0,R=0,j=0,V=0;c.sort(D1);for(let it=0,gt=c.length;it<gt;it++){let $=c[it],ht=$.color,vt=$.intensity,ut=$.distance,Dt=null;if($.shadow&&$.shadow.map&&($.shadow.map.texture.format===sr?Dt=$.shadow.map.texture:Dt=$.shadow.map.depthTexture||$.shadow.map.texture),$.isAmbientLight)h+=ht.r*vt,f+=ht.g*vt,u+=ht.b*vt;else if($.isLightProbe){for(let dt=0;dt<9;dt++)n.probe[dt].addScaledVector($.sh.coefficients[dt],vt);V++}else if($.isSunLight){let dt=t.get($);if(dt.color.copy($.color).multiplyScalar($.intensity),$.castShadow){let Tt=$.shadow,Ct=e.get($);Ct.shadowIntensity=Tt.intensity,Ct.shadowBias=Tt.bias,Ct.shadowNormalBias=Tt.normalBias,Ct.shadowRadius=Tt.radius,Ct.shadowMapSize.copy(Tt.mapSize).multiply(Tt.getFrameExtents()),n.sunShadow[y]=Ct,n.sunShadowMap[y]=Dt;let ve=Tt.getViewportCount();for(let Fe=0;Fe<ve;Fe++)n.sunShadowMatrix[A+Fe]=Tt.getMatrix(Fe),n.sunShadowCascade[A+Fe]=Tt._cascadeData[Fe];A+=ve,y++}n.sun[d]=dt,d++}else if($.isDirectionalLight){let dt=t.get($);if(dt.color.copy($.color).multiplyScalar($.intensity),$.castShadow){let Tt=$.shadow,Ct=e.get($);Ct.shadowIntensity=Tt.intensity,Ct.shadowBias=Tt.bias,Ct.shadowNormalBias=Tt.normalBias,Ct.shadowRadius=Tt.radius,Ct.shadowMapSize=Tt.mapSize,n.directionalShadow[p]=Ct,n.directionalShadowMap[p]=Dt,n.directionalShadowMatrix[p]=$.shadow.matrix,O++}n.directional[p]=dt,p++}else if($.isSpotLight){let dt=t.get($);dt.position.setFromMatrixPosition($.matrixWorld),dt.color.copy(ht).multiplyScalar(vt),dt.distance=ut,dt.coneCos=Math.cos($.angle),dt.penumbraCos=Math.cos($.angle*(1-$.penumbra)),dt.decay=$.decay,n.spot[S]=dt;let Tt=$.shadow;if($.map&&(n.spotLightMap[R]=$.map,R++,Tt.updateMatrices($),$.castShadow&&j++),n.spotLightMatrix[S]=Tt.matrix,$.castShadow){let Ct=e.get($);Ct.shadowIntensity=Tt.intensity,Ct.shadowBias=Tt.bias,Ct.shadowNormalBias=Tt.normalBias,Ct.shadowRadius=Tt.radius,Ct.shadowMapSize=Tt.mapSize,n.spotShadow[S]=Ct,n.spotShadowMap[S]=Dt,v++}S++}else if($.isRectAreaLight){let dt=t.get($);dt.color.copy(ht).multiplyScalar(vt),dt.halfWidth.set($.width*.5,0,0),dt.halfHeight.set(0,$.height*.5,0),n.rectArea[I]=dt,I++}else if($.isPointLight){let dt=t.get($);if(dt.color.copy($.color).multiplyScalar($.intensity),dt.distance=$.distance,dt.decay=$.decay,$.castShadow){let Tt=$.shadow,Ct=e.get($);Ct.shadowIntensity=Tt.intensity,Ct.shadowBias=Tt.bias,Ct.shadowNormalBias=Tt.normalBias,Ct.shadowRadius=Tt.radius,Ct.shadowMapSize=Tt.mapSize,Ct.shadowCameraNear=Tt.camera.near,Ct.shadowCameraFar=Tt.camera.far,n.pointShadow[m]=Ct,n.pointShadowMap[m]=Dt,n.pointShadowMatrix[m]=$.shadow.matrix,D++}n.point[m]=dt,m++}else if($.isHemisphereLight){let dt=t.get($);dt.skyColor.copy($.color).multiplyScalar(vt),dt.groundColor.copy($.groundColor).multiplyScalar(vt),n.hemi[M]=dt,M++}}I>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ge.LTC_FLOAT_1,n.rectAreaLTC2=ge.LTC_FLOAT_2):(n.rectAreaLTC1=ge.LTC_HALF_1,n.rectAreaLTC2=ge.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let Q=n.hash;(Q.sunLength!==d||Q.directionalLength!==p||Q.pointLength!==m||Q.spotLength!==S||Q.rectAreaLength!==I||Q.hemiLength!==M||Q.numSunShadows!==y||Q.numDirectionalShadows!==O||Q.numPointShadows!==D||Q.numSpotShadows!==v||Q.numSpotMaps!==R||Q.numLightProbes!==V)&&(n.sun.length=d,n.directional.length=p,n.spot.length=S,n.rectArea.length=I,n.point.length=m,n.hemi.length=M,n.sunShadow.length=y,n.sunShadowMap.length=y,n.sunShadowMatrix.length=A,n.sunShadowCascade.length=A,n.directionalShadow.length=O,n.directionalShadowMap.length=O,n.directionalShadowMatrix.length=O,n.pointShadow.length=D,n.pointShadowMap.length=D,n.pointShadowMatrix.length=D,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+R-j,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=j,n.numLightProbes=V,Q.sunLength=d,Q.directionalLength=p,Q.pointLength=m,Q.spotLength=S,Q.rectAreaLength=I,Q.hemiLength=M,Q.numSunShadows=y,Q.numDirectionalShadows=O,Q.numPointShadows=D,Q.numSpotShadows=v,Q.numSpotMaps=R,Q.numLightProbes=V,n.version=L1++)}function l(c,h){let f=0,u=0,d=0,y=0,A=0,p=0,m=h.matrixWorldInverse;for(let S=0,I=c.length;S<I;S++){let M=c[S];if(M.isSunLight){let O=n.sun[f];O.direction.setFromMatrixPosition(M.matrixWorld),O.direction.transformDirection(m),f++}else if(M.isDirectionalLight){let O=n.directional[u];O.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),O.direction.sub(s),O.direction.transformDirection(m),u++}else if(M.isSpotLight){let O=n.spot[y];O.position.setFromMatrixPosition(M.matrixWorld),O.position.applyMatrix4(m),O.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),O.direction.sub(s),O.direction.transformDirection(m),y++}else if(M.isRectAreaLight){let O=n.rectArea[A];O.position.setFromMatrixPosition(M.matrixWorld),O.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),O.halfWidth.set(M.width*.5,0,0),O.halfHeight.set(0,M.height*.5,0),O.halfWidth.applyMatrix4(o),O.halfHeight.applyMatrix4(o),A++}else if(M.isPointLight){let O=n.point[d];O.position.setFromMatrixPosition(M.matrixWorld),O.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){let O=n.hemi[p];O.direction.setFromMatrixPosition(M.matrixWorld),O.direction.transformDirection(m),p++}}}return{setup:a,setupView:l,state:n}}function zf(i){let t=new N1(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){n.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function U1(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new zf(i),t.set(s,[a])):r>=o.length?(a=new zf(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var F1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,O1=`uniform sampler2D shadow_pass;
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
}`,B1=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],z1=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],Hf=new Ne,ba=new X,du=new X;function H1(i,t,e){let n=new qs,s=new Ot,r=new Ot,o=new On,a=new Ks,l=new Cl,c={},h=e.maxTextureSize,f={[ir]:Ri,[Ri]:ir,[_i]:_i},u=new Ki({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ot},radius:{value:4}},vertexShader:F1,fragmentShader:O1}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let y=new gn;y.setAttribute("position",new Zn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let A=new di(y,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=pa;let m=this.type;this.render=function(D,v,R){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||D.length===0)return;this.type===Rd&&(Xe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=pa);let j=i.getRenderTarget(),V=i.getActiveCubeFace(),Q=i.getActiveMipmapLevel(),it=i.state;it.setBlending(gr),it.buffers.depth.getReversed()===!0?it.buffers.color.setClear(0,0,0,0):it.buffers.color.setClear(1,1,1,1),it.buffers.depth.setTest(!0),it.setScissorTest(!1);let gt=m!==this.type;gt&&v.traverse(function($){$.material&&(Array.isArray($.material)?$.material.forEach(ht=>ht.needsUpdate=!0):$.material.needsUpdate=!0)});for(let $=0,ht=D.length;$<ht;$++){let vt=D[$],ut=vt.shadow;if(ut===void 0){Xe("WebGLShadowMap:",vt,"has no shadow.");continue}if(ut.autoUpdate===!1&&ut.needsUpdate===!1)continue;s.copy(ut.mapSize);let Dt=ut.getFrameExtents();s.multiply(Dt),r.copy(ut.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Dt.x),s.x=r.x*Dt.x,ut.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Dt.y),s.y=r.y*Dt.y,ut.mapSize.y=r.y));let dt=i.state.buffers.depth.getReversed();if(ut.camera._reversedDepth=dt,ut.map===null||gt===!0){if(ut.map!==null&&(ut.map.depthTexture!==null&&(ut.map.depthTexture.dispose(),ut.map.depthTexture=null),ut.map.dispose()),this.type===co){if(vt.isPointLight){Xe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}ut.map=new Ai(s.x,s.y,{format:sr,type:ls,minFilter:hi,magFilter:hi,generateMipmaps:!1}),ut.map.texture.name=vt.name+".shadowMap",ut.map.depthTexture=new os(s.x,s.y,$i),ut.map.depthTexture.name=vt.name+".shadowMapDepth",ut.map.depthTexture.format=Is,ut.map.depthTexture.compareFunction=null,ut.map.depthTexture.minFilter=Xn,ut.map.depthTexture.magFilter=Xn}else vt.isPointLight?(ut.map=new wa(s.x),ut.map.depthTexture=new qo(s.x,Gi)):(ut.map=new Ai(s.x,s.y),ut.map.depthTexture=new os(s.x,s.y,Gi)),ut.map.depthTexture.name=vt.name+".shadowMap",ut.map.depthTexture.format=Is,this.type===pa?(ut.map.depthTexture.compareFunction=dt?Qh:jh,ut.map.depthTexture.minFilter=hi,ut.map.depthTexture.magFilter=hi):(ut.map.depthTexture.compareFunction=null,ut.map.depthTexture.minFilter=Xn,ut.map.depthTexture.magFilter=Xn);ut.camera.updateProjectionMatrix()}ut.map.isWebGLCubeRenderTarget!==!0&&(ut.map.width!==s.x||ut.map.height!==s.y)&&ut.map.setSize(s.x,s.y);let Tt=ut.map.isWebGLCubeRenderTarget?6:ut.getViewportCount();vt.isPointLight!==!0&&ut.updateMatrices(vt,R);let Ct=(ut.camera.layers.mask&4294967294)!==0?ut.camera.layers:R.layers;for(let ve=0;ve<Tt;ve++){let Fe=ut.getCamera(ve);if(vt.isPointLight){let St=ut.camera,he=ut.matrix,Ee=vt.distance||St.far;Ee!==St.far&&(St.far=Ee,St.updateProjectionMatrix()),ba.setFromMatrixPosition(vt.matrixWorld),St.position.copy(ba),du.copy(St.position),du.add(B1[ve]),St.up.copy(z1[ve]),St.lookAt(du),St.updateMatrixWorld(),he.makeTranslation(-ba.x,-ba.y,-ba.z),Hf.multiplyMatrices(St.projectionMatrix,St.matrixWorldInverse),ut._frustum.setFromProjectionMatrix(Hf,St.coordinateSystem,St.reversedDepth)}if(ut.map.isWebGLCubeRenderTarget)i.setRenderTarget(ut.map,ve),i.clear();else{ve===0&&(i.setRenderTarget(ut.map),i.clear());let St=ut.getViewport(ve);o.set(r.x*St.x,r.y*St.y,r.x*St.z,r.y*St.w),it.viewport(o)}n=ut.getFrustum(ve),M(v,R,Fe,vt,Ct,this.type)}ut.isPointLightShadow!==!0&&this.type===co&&S(ut,R),ut.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(j,V,Q)};function S(D,v){let R=t.update(A);u.defines.VSM_SAMPLES!==D.blurSamples&&(u.defines.VSM_SAMPLES=D.blurSamples,d.defines.VSM_SAMPLES=D.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),D.mapPass===null?D.mapPass=new Ai(s.x,s.y,{format:sr,type:ls}):(D.mapPass.width!==D.map.width||D.mapPass.height!==D.map.height)&&D.mapPass.setSize(D.map.width,D.map.height),u.uniforms.shadow_pass.value=D.map.depthTexture,u.uniforms.resolution.value.set(D.map.width,D.map.height),u.uniforms.radius.value=D.radius,i.setRenderTarget(D.mapPass),i.clear(),i.renderBufferDirect(v,null,R,u,A,null),d.uniforms.shadow_pass.value=D.mapPass.texture,d.uniforms.resolution.value.set(D.map.width,D.map.height),d.uniforms.radius.value=D.radius,i.setRenderTarget(D.map),i.clear(),i.renderBufferDirect(v,null,R,d,A,null)}function I(D,v,R,j){let V=null,Q=R.isPointLight===!0?D.customDistanceMaterial:D.customDepthMaterial;if(Q!==void 0)V=Q;else if(V=R.isPointLight===!0?l:a,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let it=V.uuid,gt=v.uuid,$=c[it];$===void 0&&($={},c[it]=$);let ht=$[gt];ht===void 0&&(ht=V.clone(),$[gt]=ht,v.addEventListener("dispose",O)),V=ht}if(V.visible=v.visible,V.wireframe=v.wireframe,j===co?V.side=v.shadowSide!==null?v.shadowSide:v.side:V.side=v.shadowSide!==null?v.shadowSide:f[v.side],V.alphaMap=v.alphaMap,V.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,V.map=v.map,V.clipShadows=v.clipShadows,V.clippingPlanes=v.clippingPlanes,V.clipIntersection=v.clipIntersection,V.displacementMap=v.displacementMap,V.displacementScale=v.displacementScale,V.displacementBias=v.displacementBias,V.wireframeLinewidth=v.wireframeLinewidth,V.linewidth=v.linewidth,R.isPointLight===!0&&V.isMeshDistanceMaterial===!0){let it=i.properties.get(V);it.light=R}return V}function M(D,v,R,j,V,Q){if(D.visible===!1)return;if(D.layers.test(V)&&(D.isMesh||D.isLine||D.isPoints)&&(D.castShadow||D.receiveShadow&&Q===co)&&(!D.frustumCulled||D.intersectsFrustum(n))){D.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,D.matrixWorld);let $=t.update(D),ht=D.material;if(Array.isArray(ht)){let vt=$.groups;for(let ut=0,Dt=vt.length;ut<Dt;ut++){let dt=vt[ut],Tt=ht[dt.materialIndex];if(Tt&&Tt.visible){let Ct=I(D,Tt,j,Q);D.onBeforeShadow(i,D,v,R,$,Ct,dt),i.renderBufferDirect(R,null,$,Ct,D,dt),D.onAfterShadow(i,D,v,R,$,Ct,dt)}}}else if(ht.visible){let vt=I(D,ht,j,Q);D.onBeforeShadow(i,D,v,R,$,vt,null),i.renderBufferDirect(R,null,$,vt,D,null),D.onAfterShadow(i,D,v,R,$,vt,null)}}let gt=D.children;for(let $=0,ht=gt.length;$<ht;$++)M(gt[$],v,R,j,V,Q)}function O(D){D.target.removeEventListener("dispose",O);for(let R in c){let j=c[R],V=D.target.uuid;V in j&&(j[V].dispose(),delete j[V])}}}function k1(i,t){function e(){let K=!1,Et=new On,Mt=null,ee=new On(0,0,0,0);return{setMask:function(Zt){Mt!==Zt&&!K&&(i.colorMask(Zt,Zt,Zt,Zt),Mt=Zt)},setLocked:function(Zt){K=Zt},setClear:function(Zt,se,Pe,tn,Ht){Ht===!0&&(Zt*=tn,se*=tn,Pe*=tn),Et.set(Zt,se,Pe,tn),ee.equals(Et)===!1&&(i.clearColor(Zt,se,Pe,tn),ee.copy(Et))},reset:function(){K=!1,Mt=null,ee.set(-1,0,0,0)}}}function n(){let K=!1,Et=!1,Mt=null,ee=null,Zt=null;return{setReversed:function(se){if(Et!==se){let Pe=t.get("EXT_clip_control");se?Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.ZERO_TO_ONE_EXT):Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.NEGATIVE_ONE_TO_ONE_EXT),Et=se;let tn=Zt;Zt=null,this.setClear(tn)}},getReversed:function(){return Et},setTest:function(se){se?le(i.DEPTH_TEST):Se(i.DEPTH_TEST)},setMask:function(se){Mt!==se&&!K&&(i.depthMask(se),Mt=se)},setFunc:function(se){if(Et&&(se=cf[se]),ee!==se){switch(se){case hl:i.depthFunc(i.NEVER);break;case Yr:i.depthFunc(i.ALWAYS);break;case ul:i.depthFunc(i.LESS);break;case Zr:i.depthFunc(i.LEQUAL);break;case dl:i.depthFunc(i.EQUAL);break;case fl:i.depthFunc(i.GEQUAL);break;case pl:i.depthFunc(i.GREATER);break;case ml:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ee=se}},setLocked:function(se){K=se},setClear:function(se){Zt!==se&&(Zt=se,Et&&(se=1-se),i.clearDepth(se))},reset:function(){K=!1,Mt=null,ee=null,Zt=null,Et=!1}}}function s(){let K=!1,Et=null,Mt=null,ee=null,Zt=null,se=null,Pe=null,tn=null,Ht=null;return{setTest:function(pe){K||(pe?le(i.STENCIL_TEST):Se(i.STENCIL_TEST))},setMask:function(pe){Et!==pe&&!K&&(i.stencilMask(pe),Et=pe)},setFunc:function(pe,xe,C){(Mt!==pe||ee!==xe||Zt!==C)&&(i.stencilFunc(pe,xe,C),Mt=pe,ee=xe,Zt=C)},setOp:function(pe,xe,C){(se!==pe||Pe!==xe||tn!==C)&&(i.stencilOp(pe,xe,C),se=pe,Pe=xe,tn=C)},setLocked:function(pe){K=pe},setClear:function(pe){Ht!==pe&&(i.clearStencil(pe),Ht=pe)},reset:function(){K=!1,Et=null,Mt=null,ee=null,Zt=null,se=null,Pe=null,tn=null,Ht=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,y=[],A=null,p=!1,m=null,S=null,I=null,M=null,O=null,D=null,v=null,R=new Me(0,0,0),j=0,V=!1,Q=null,it=null,gt=null,$=null,ht=null,vt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ut=!1,Dt=0,dt=i.getParameter(i.VERSION);dt.indexOf("WebGL")!==-1?(Dt=parseFloat(/^WebGL (\d)/.exec(dt)[1]),ut=Dt>=1):dt.indexOf("OpenGL ES")!==-1&&(Dt=parseFloat(/^OpenGL ES (\d)/.exec(dt)[1]),ut=Dt>=2);let Tt=null,Ct={},ve=i.getParameter(i.SCISSOR_BOX),Fe=i.getParameter(i.VIEWPORT),St=new On().fromArray(ve),he=new On().fromArray(Fe);function Ee(K,Et,Mt,ee){let Zt=new Uint8Array(4),se=i.createTexture();i.bindTexture(K,se),i.texParameteri(K,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(K,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Pe=0;Pe<Mt;Pe++)K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?i.texImage3D(Et,0,i.RGBA,1,1,ee,0,i.RGBA,i.UNSIGNED_BYTE,Zt):i.texImage2D(Et+Pe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Zt);return se}let Le={};Le[i.TEXTURE_2D]=Ee(i.TEXTURE_2D,i.TEXTURE_2D,1),Le[i.TEXTURE_CUBE_MAP]=Ee(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Le[i.TEXTURE_2D_ARRAY]=Ee(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Le[i.TEXTURE_3D]=Ee(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),le(i.DEPTH_TEST),o.setFunc(Zr),ye(!1),te(Lh),le(i.CULL_FACE),Qt(gr);function le(K){h[K]!==!0&&(i.enable(K),h[K]=!0)}function Se(K){h[K]!==!1&&(i.disable(K),h[K]=!1)}function Pn(K,Et){return u[K]!==Et?(i.bindFramebuffer(K,Et),u[K]=Et,K===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Et),K===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Et),!0):!1}function ke(K,Et){let Mt=y,ee=!1;if(K){Mt=d.get(Et),Mt===void 0&&(Mt=[],d.set(Et,Mt));let Zt=K.textures;if(Mt.length!==Zt.length||Mt[0]!==i.COLOR_ATTACHMENT0){for(let se=0,Pe=Zt.length;se<Pe;se++)Mt[se]=i.COLOR_ATTACHMENT0+se;Mt.length=Zt.length,ee=!0}}else Mt[0]!==i.BACK&&(Mt[0]=i.BACK,ee=!0);ee&&i.drawBuffers(Mt)}function Ke(K){return A!==K?(i.useProgram(K),A=K,!0):!1}let an={[_r]:i.FUNC_ADD,[Pd]:i.FUNC_SUBTRACT,[Id]:i.FUNC_REVERSE_SUBTRACT};an[Ld]=i.MIN,an[Dd]=i.MAX;let Pt={[Nd]:i.ZERO,[Ud]:i.ONE,[Fd]:i.SRC_COLOR,[Fh]:i.SRC_ALPHA,[Gd]:i.SRC_ALPHA_SATURATE,[Hd]:i.DST_COLOR,[Bd]:i.DST_ALPHA,[Od]:i.ONE_MINUS_SRC_COLOR,[Oh]:i.ONE_MINUS_SRC_ALPHA,[kd]:i.ONE_MINUS_DST_COLOR,[zd]:i.ONE_MINUS_DST_ALPHA,[Vd]:i.CONSTANT_COLOR,[Wd]:i.ONE_MINUS_CONSTANT_COLOR,[Xd]:i.CONSTANT_ALPHA,[qd]:i.ONE_MINUS_CONSTANT_ALPHA};function Qt(K,Et,Mt,ee,Zt,se,Pe,tn,Ht,pe){if(K===gr){p===!0&&(Se(i.BLEND),p=!1);return}if(p===!1&&(le(i.BLEND),p=!0),K!==Cd){if(K!==m||pe!==V){if((S!==_r||O!==_r)&&(i.blendEquation(i.FUNC_ADD),S=_r,O=_r),pe)switch(K){case ho:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Dh:i.blendFunc(i.ONE,i.ONE);break;case Nh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Uh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ye("WebGLState: Invalid blending: ",K);break}else switch(K){case ho:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Dh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Nh:Ye("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Uh:Ye("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ye("WebGLState: Invalid blending: ",K);break}I=null,M=null,D=null,v=null,R.set(0,0,0),j=0,m=K,V=pe}return}Zt=Zt||Et,se=se||Mt,Pe=Pe||ee,(Et!==S||Zt!==O)&&(i.blendEquationSeparate(an[Et],an[Zt]),S=Et,O=Zt),(Mt!==I||ee!==M||se!==D||Pe!==v)&&(i.blendFuncSeparate(Pt[Mt],Pt[ee],Pt[se],Pt[Pe]),I=Mt,M=ee,D=se,v=Pe),(tn.equals(R)===!1||Ht!==j)&&(i.blendColor(tn.r,tn.g,tn.b,Ht),R.copy(tn),j=Ht),m=K,V=!1}function ie(K,Et){K.side===_i?Se(i.CULL_FACE):le(i.CULL_FACE);let Mt=K.side===Ri;Et&&(Mt=!Mt),ye(Mt),K.blending===ho&&K.transparent===!1?Qt(gr):Qt(K.blending,K.blendEquation,K.blendSrc,K.blendDst,K.blendEquationAlpha,K.blendSrcAlpha,K.blendDstAlpha,K.blendColor,K.blendAlpha,K.premultipliedAlpha),o.setFunc(K.depthFunc),o.setTest(K.depthTest),o.setMask(K.depthWrite),r.setMask(K.colorWrite);let ee=K.stencilWrite;a.setTest(ee),ee&&(a.setMask(K.stencilWriteMask),a.setFunc(K.stencilFunc,K.stencilRef,K.stencilFuncMask),a.setOp(K.stencilFail,K.stencilZFail,K.stencilZPass)),De(K.polygonOffset,K.polygonOffsetFactor,K.polygonOffsetUnits),K.alphaToCoverage===!0?le(i.SAMPLE_ALPHA_TO_COVERAGE):Se(i.SAMPLE_ALPHA_TO_COVERAGE)}function ye(K){Q!==K&&(K?i.frontFace(i.CW):i.frontFace(i.CCW),Q=K)}function te(K){K!==Td?(le(i.CULL_FACE),K!==it&&(K===Lh?i.cullFace(i.BACK):K===Ad?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Se(i.CULL_FACE),it=K}function $e(K){K!==gt&&(ut&&i.lineWidth(K),gt=K)}function De(K,Et,Mt){K?(le(i.POLYGON_OFFSET_FILL),($!==Et||ht!==Mt)&&($=Et,ht=Mt,o.getReversed()&&(Et=-Et,Mt=-Mt),i.polygonOffset(Et,Mt))):Se(i.POLYGON_OFFSET_FILL)}function mn(K){K?le(i.SCISSOR_TEST):Se(i.SCISSOR_TEST)}function un(K){K===void 0&&(K=i.TEXTURE0+vt-1),Tt!==K&&(i.activeTexture(K),Tt=K)}function Mn(K,Et,Mt){Mt===void 0&&(Tt===null?Mt=i.TEXTURE0+vt-1:Mt=Tt);let ee=Ct[Mt];ee===void 0&&(ee={type:void 0,texture:void 0},Ct[Mt]=ee),(ee.type!==K||ee.texture!==Et)&&(Tt!==Mt&&(i.activeTexture(Mt),Tt=Mt),i.bindTexture(K,Et||Le[K]),ee.type=K,ee.texture=Et)}function tt(){let K=Ct[Tt];K!==void 0&&K.type!==void 0&&(i.bindTexture(K.type,null),K.type=void 0,K.texture=void 0)}function Bn(){try{i.compressedTexImage2D(...arguments)}catch(K){Ye("WebGLState:",K)}}function ot(){try{i.compressedTexImage3D(...arguments)}catch(K){Ye("WebGLState:",K)}}function Ft(){try{i.texSubImage2D(...arguments)}catch(K){Ye("WebGLState:",K)}}function yt(){try{i.texSubImage3D(...arguments)}catch(K){Ye("WebGLState:",K)}}function In(){try{i.compressedTexSubImage2D(...arguments)}catch(K){Ye("WebGLState:",K)}}function ze(){try{i.compressedTexSubImage3D(...arguments)}catch(K){Ye("WebGLState:",K)}}function zt(){try{i.texStorage2D(...arguments)}catch(K){Ye("WebGLState:",K)}}function z(){try{i.texStorage3D(...arguments)}catch(K){Ye("WebGLState:",K)}}function b(){try{i.texImage2D(...arguments)}catch(K){Ye("WebGLState:",K)}}function at(){try{i.texImage3D(...arguments)}catch(K){Ye("WebGLState:",K)}}function Gt(K){return f[K]!==void 0?f[K]:i.getParameter(K)}function Rt(K,Et){f[K]!==Et&&(i.pixelStorei(K,Et),f[K]=Et)}function $t(K){St.equals(K)===!1&&(i.scissor(K.x,K.y,K.z,K.w),St.copy(K))}function oe(K){he.equals(K)===!1&&(i.viewport(K.x,K.y,K.z,K.w),he.copy(K))}function bt(K,Et){let Mt=c.get(Et);Mt===void 0&&(Mt=new WeakMap,c.set(Et,Mt));let ee=Mt.get(K);ee===void 0&&(ee=i.getUniformBlockIndex(Et,K.name),i.uniformBlockBinding(Et,ee,ee),Mt.set(K,ee))}function wt(K,Et,Mt){let Zt=c.get(Et).get(K);l[Zt]!==Mt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Zt,Mt),l[Zt]=Mt)}function jt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},Tt=null,Ct={},u={},l={},d=new WeakMap,y=[],A=null,p=!1,m=null,S=null,I=null,M=null,O=null,D=null,v=null,R=new Me(0,0,0),j=0,V=!1,Q=null,it=null,gt=null,$=null,ht=null,St.set(0,0,i.canvas.width,i.canvas.height),he.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:le,disable:Se,bindFramebuffer:Pn,drawBuffers:ke,useProgram:Ke,setBlending:Qt,setMaterial:ie,setFlipSided:ye,setCullFace:te,setLineWidth:$e,setPolygonOffset:De,setScissorTest:mn,activeTexture:un,bindTexture:Mn,unbindTexture:tt,compressedTexImage2D:Bn,compressedTexImage3D:ot,texImage2D:b,texImage3D:at,pixelStorei:Rt,getParameter:Gt,updateUBOMapping:bt,uniformBlockBinding:wt,texStorage2D:zt,texStorage3D:z,texSubImage2D:Ft,texSubImage3D:yt,compressedTexSubImage2D:In,compressedTexSubImage3D:ze,scissor:$t,viewport:oe,reset:jt}}function G1(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ot,h=new WeakMap,f=new Set,u,d=new WeakMap,y=new Set,A=new FinalizationRegistry(z=>y.delete(z)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(z,b){return p?new OffscreenCanvas(z,b):Ho("canvas")}function S(z,b,at){let Gt=1,Rt=zt(z);if((Rt.width>at||Rt.height>at)&&(Gt=at/Math.max(Rt.width,Rt.height)),Gt<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){let $t=Math.floor(Gt*Rt.width),oe=Math.floor(Gt*Rt.height);u===void 0&&(u=m($t,oe));let bt=b?m($t,oe):u;return bt.width=$t,bt.height=oe,bt.getContext("2d").drawImage(z,0,0,$t,oe),Xe("WebGLRenderer: Texture has been resized from ("+Rt.width+"x"+Rt.height+") to ("+$t+"x"+oe+")."),bt}else return"data"in z&&Xe("WebGLRenderer: Image in DataTexture is too big ("+Rt.width+"x"+Rt.height+")."),z;return z}function I(z){return z.generateMipmaps}function M(z){i.generateMipmap(z)}function O(z){return z.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?i.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function D(z,b,at,Gt,Rt,$t=!1){if(z!==null){if(i[z]!==void 0)return i[z];Xe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let oe;Gt&&(oe=t.get("EXT_texture_norm16"),oe||Xe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let bt=b;if(b===i.RED&&(at===i.FLOAT&&(bt=i.R32F),at===i.HALF_FLOAT&&(bt=i.R16F),at===i.UNSIGNED_BYTE&&(bt=i.R8),at===i.UNSIGNED_SHORT&&oe&&(bt=oe.R16_EXT),at===i.SHORT&&oe&&(bt=oe.R16_SNORM_EXT)),b===i.RED_INTEGER&&(at===i.UNSIGNED_BYTE&&(bt=i.R8UI),at===i.UNSIGNED_SHORT&&(bt=i.R16UI),at===i.UNSIGNED_INT&&(bt=i.R32UI),at===i.BYTE&&(bt=i.R8I),at===i.SHORT&&(bt=i.R16I),at===i.INT&&(bt=i.R32I)),b===i.RG&&(at===i.FLOAT&&(bt=i.RG32F),at===i.HALF_FLOAT&&(bt=i.RG16F),at===i.UNSIGNED_BYTE&&(bt=i.RG8),at===i.UNSIGNED_SHORT&&oe&&(bt=oe.RG16_EXT),at===i.SHORT&&oe&&(bt=oe.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(at===i.UNSIGNED_BYTE&&(bt=i.RG8UI),at===i.UNSIGNED_SHORT&&(bt=i.RG16UI),at===i.UNSIGNED_INT&&(bt=i.RG32UI),at===i.BYTE&&(bt=i.RG8I),at===i.SHORT&&(bt=i.RG16I),at===i.INT&&(bt=i.RG32I)),b===i.RGB_INTEGER&&(at===i.UNSIGNED_BYTE&&(bt=i.RGB8UI),at===i.UNSIGNED_SHORT&&(bt=i.RGB16UI),at===i.UNSIGNED_INT&&(bt=i.RGB32UI),at===i.BYTE&&(bt=i.RGB8I),at===i.SHORT&&(bt=i.RGB16I),at===i.INT&&(bt=i.RGB32I)),b===i.RGBA_INTEGER&&(at===i.UNSIGNED_BYTE&&(bt=i.RGBA8UI),at===i.UNSIGNED_SHORT&&(bt=i.RGBA16UI),at===i.UNSIGNED_INT&&(bt=i.RGBA32UI),at===i.BYTE&&(bt=i.RGBA8I),at===i.SHORT&&(bt=i.RGBA16I),at===i.INT&&(bt=i.RGBA32I)),b===i.RGB&&(at===i.UNSIGNED_SHORT&&oe&&(bt=oe.RGB16_EXT),at===i.SHORT&&oe&&(bt=oe.RGB16_SNORM_EXT),at===i.UNSIGNED_INT_5_9_9_9_REV&&(bt=i.RGB9_E5),at===i.UNSIGNED_INT_10F_11F_11F_REV&&(bt=i.R11F_G11F_B10F)),b===i.RGBA){let wt=$t?zo:vn.getTransfer(Rt);at===i.FLOAT&&(bt=i.RGBA32F),at===i.HALF_FLOAT&&(bt=i.RGBA16F),at===i.UNSIGNED_BYTE&&(bt=wt===An?i.SRGB8_ALPHA8:i.RGBA8),at===i.UNSIGNED_SHORT&&oe&&(bt=oe.RGBA16_EXT),at===i.SHORT&&oe&&(bt=oe.RGBA16_SNORM_EXT),at===i.UNSIGNED_SHORT_4_4_4_4&&(bt=i.RGBA4),at===i.UNSIGNED_SHORT_5_5_5_1&&(bt=i.RGB5_A1)}return(bt===i.R16F||bt===i.R32F||bt===i.RG16F||bt===i.RG32F||bt===i.RGBA16F||bt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),bt}function v(z,b){let at;return z?b===null||b===Gi||b===vr?at=i.DEPTH24_STENCIL8:b===$i?at=i.DEPTH32F_STENCIL8:b===po&&(at=i.DEPTH24_STENCIL8,Xe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Gi||b===vr?at=i.DEPTH_COMPONENT24:b===$i?at=i.DEPTH_COMPONENT32F:b===po&&(at=i.DEPTH_COMPONENT16),at}function R(z,b){return I(z)===!0||z.isFramebufferTexture&&z.minFilter!==Xn&&z.minFilter!==hi?Math.log2(Math.max(b.width,b.height))+1:z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?b.mipmaps.length:1}function j(z){let b=new WeakRef(z);n.get(z).__ref=b,y.add(b),A.register(z,b,b)}function V(z){let b=n.get(z).__ref;b!==void 0&&(y.delete(b),A.unregister(b))}function Q(z){gt(z.target)}function it(z){$(z.target)}function gt(z){z.removeEventListener("dispose",Q),V(z),vt(z),z.isVideoTexture&&h.delete(z),z.isHTMLTexture&&f.delete(z)}function $(z){z.removeEventListener("dispose",it),V(z),Dt(z)}function ht(){for(let z of y){let b=z.deref();b!==void 0&&(b.isRenderTarget===!0?$(b):gt(b))}y.clear(),f.clear()}function vt(z){let b=n.get(z);if(b.__webglInit===void 0)return;let at=z.source,Gt=d.get(at);if(Gt){let Rt=Gt[b.__cacheKey];Rt.usedTimes--,Rt.usedTimes===0&&ut(z),Object.keys(Gt).length===0&&d.delete(at)}n.remove(z)}function ut(z){let b=n.get(z);i.deleteTexture(b.__webglTexture);let at=z.source,Gt=d.get(at);delete Gt[b.__cacheKey],o.memory.textures--}function Dt(z){let b=n.get(z);b.__depthDisposeCallback&&b.__depthDisposeCallback();let at=z.depthTexture;if(at&&at.renderTarget===z&&gt(at),z.isWebGLCubeRenderTarget)for(let Rt=0;Rt<6;Rt++){if(Array.isArray(b.__webglFramebuffer[Rt]))for(let $t=0;$t<b.__webglFramebuffer[Rt].length;$t++)i.deleteFramebuffer(b.__webglFramebuffer[Rt][$t]);else i.deleteFramebuffer(b.__webglFramebuffer[Rt]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[Rt])}else{if(Array.isArray(b.__webglFramebuffer))for(let Rt=0;Rt<b.__webglFramebuffer.length;Rt++)i.deleteFramebuffer(b.__webglFramebuffer[Rt]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let Rt=0;Rt<b.__webglColorRenderbuffer.length;Rt++)b.__webglColorRenderbuffer[Rt]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[Rt]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let Gt=z.textures;for(let Rt=0,$t=Gt.length;Rt<$t;Rt++){let oe=n.get(Gt[Rt]);oe.__webglTexture&&(i.deleteTexture(oe.__webglTexture),o.memory.textures--),n.remove(Gt[Rt])}n.remove(z)}let dt=0;function Tt(){dt=0}function Ct(){return dt}function ve(z){dt=z}function Fe(){let z=dt;return z>=s.maxTextures&&Xe("WebGLTextures: Trying to use "+(z+1)+" texture units while this GPU supports only "+s.maxTextures),dt+=1,z}function St(z){let b=[];return b.push(z.wrapS),b.push(z.wrapT),b.push(z.wrapR||0),b.push(z.magFilter),b.push(z.minFilter),b.push(z.anisotropy),b.push(z.internalFormat),b.push(z.format),b.push(z.type),b.push(z.generateMipmaps),b.push(z.mipmapsAutoUpdate),b.push(z.premultiplyAlpha),b.push(z.flipY),b.push(z.unpackAlignment),b.push(z.colorSpace),b.join()}function he(z,b){let at=n.get(z);if(z.isVideoTexture&&In(z),z.isRenderTargetTexture===!1&&z.isExternalTexture!==!0&&z.version>0&&at.__version!==z.version){let Gt=z.image;if(Gt===null)Xe("WebGLRenderer: Texture marked for update but no image data found.");else if(Gt.complete===!1)Xe("WebGLRenderer: Texture marked for update but image is incomplete");else{ie(at,z,b);return}}else z.isExternalTexture&&(at.__webglTexture=z.sourceTexture?z.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,at.__webglTexture,i.TEXTURE0+b)}function Ee(z,b){let at=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&at.__version!==z.version){ie(at,z,b);return}else z.isExternalTexture&&(at.__webglTexture=z.sourceTexture?z.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,at.__webglTexture,i.TEXTURE0+b)}function Le(z,b){let at=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&at.__version!==z.version){ie(at,z,b);return}e.bindTexture(i.TEXTURE_3D,at.__webglTexture,i.TEXTURE0+b)}function le(z,b){let at=n.get(z);if(z.version>0&&at.__version!==z.version){ye(at,z,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,at.__webglTexture,i.TEXTURE0+b)}let Se={[Jr]:i.REPEAT,[Zi]:i.CLAMP_TO_EDGE,[Kr]:i.MIRRORED_REPEAT},Pn={[Xn]:i.NEAREST,[Jd]:i.NEAREST_MIPMAP_NEAREST,[ga]:i.NEAREST_MIPMAP_LINEAR,[hi]:i.LINEAR,[Vl]:i.LINEAR_MIPMAP_NEAREST,[as]:i.LINEAR_MIPMAP_LINEAR},ke={[Qd]:i.NEVER,[tu]:i.ALWAYS,[tf]:i.LESS,[jh]:i.LEQUAL,[ef]:i.EQUAL,[Qh]:i.GEQUAL,[nf]:i.GREATER,[sf]:i.NOTEQUAL};function Ke(z,b){if(b.type===$i&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===hi||b.magFilter===Vl||b.magFilter===ga||b.magFilter===as||b.minFilter===hi||b.minFilter===Vl||b.minFilter===ga||b.minFilter===as)&&Xe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(z,i.TEXTURE_WRAP_S,Se[b.wrapS]),i.texParameteri(z,i.TEXTURE_WRAP_T,Se[b.wrapT]),(z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY)&&i.texParameteri(z,i.TEXTURE_WRAP_R,Se[b.wrapR]),i.texParameteri(z,i.TEXTURE_MAG_FILTER,Pn[b.magFilter]),i.texParameteri(z,i.TEXTURE_MIN_FILTER,Pn[b.minFilter]),b.compareFunction&&(i.texParameteri(z,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(z,i.TEXTURE_COMPARE_FUNC,ke[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Xn||b.minFilter!==ga&&b.minFilter!==as||b.type===$i&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let at=t.get("EXT_texture_filter_anisotropic");i.texParameterf(z,at.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function an(z,b){let at=!1;z.__webglInit===void 0&&(z.__webglInit=!0,b.addEventListener("dispose",Q),j(b));let Gt=b.source,Rt=d.get(Gt);Rt===void 0&&(Rt={},d.set(Gt,Rt));let $t=St(b);if($t!==z.__cacheKey){Rt[$t]===void 0&&(Rt[$t]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,at=!0),Rt[$t].usedTimes++;let oe=Rt[z.__cacheKey];oe!==void 0&&(Rt[z.__cacheKey].usedTimes--,oe.usedTimes===0&&ut(b)),z.__cacheKey=$t,z.__webglTexture=Rt[$t].texture}return at}function Pt(z,b,at){return Math.floor(Math.floor(z/at)/b)}function Qt(z,b,at,Gt){let $t=z.updateRanges;if($t.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,at,Gt,b.data);else{$t.sort((K,Et)=>K.start-Et.start);let oe=0;for(let K=1;K<$t.length;K++){let Et=$t[oe],Mt=$t[K],ee=Et.start+Et.count,Zt=Pt(Mt.start,b.width,4),se=Pt(Et.start,b.width,4);Mt.start<=ee+1&&Zt===se&&Pt(Mt.start+Mt.count-1,b.width,4)===Zt?Et.count=Math.max(Et.count,Mt.start+Mt.count-Et.start):(++oe,$t[oe]=Mt)}$t.length=oe+1;let bt=e.getParameter(i.UNPACK_ROW_LENGTH),wt=e.getParameter(i.UNPACK_SKIP_PIXELS),jt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let K=0,Et=$t.length;K<Et;K++){let Mt=$t[K],ee=Math.floor(Mt.start/4),Zt=Math.ceil(Mt.count/4),se=ee%b.width,Pe=Math.floor(ee/b.width),tn=Zt,Ht=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,se),e.pixelStorei(i.UNPACK_SKIP_ROWS,Pe),e.texSubImage2D(i.TEXTURE_2D,0,se,Pe,tn,Ht,at,Gt,b.data)}z.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,bt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,wt),e.pixelStorei(i.UNPACK_SKIP_ROWS,jt)}}function ie(z,b,at){let Gt=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(Gt=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(Gt=i.TEXTURE_3D);let Rt=an(z,b),$t=b.source;e.bindTexture(Gt,z.__webglTexture,i.TEXTURE0+at);let oe=n.get($t);if($t.version!==oe.__version||Rt===!0){if(e.activeTexture(i.TEXTURE0+at),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let Ht=vn.getPrimaries(vn.workingColorSpace),pe=b.colorSpace===ji?null:vn.getPrimaries(b.colorSpace),xe=b.colorSpace===ji||Ht===pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe)}e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let wt=S(b.image,!1,s.maxTextureSize);wt=ze(b,wt);let jt=r.convert(b.format,b.colorSpace),K=r.convert(b.type),Et=D(b.internalFormat,jt,K,b.normalized,b.colorSpace,b.isVideoTexture);Ke(Gt,b);let Mt,ee=b.mipmaps,Zt=b.isVideoTexture!==!0,se=oe.__version===void 0||Rt===!0,Pe=$t.dataReady,tn=R(b,wt);if(b.isDepthTexture)Et=v(b.format===Ns,b.type),se&&(Zt?e.texStorage2D(i.TEXTURE_2D,1,Et,wt.width,wt.height):e.texImage2D(i.TEXTURE_2D,0,Et,wt.width,wt.height,0,jt,K,null));else if(b.isDataTexture)if(ee.length>0){Zt&&se&&e.texStorage2D(i.TEXTURE_2D,tn,Et,ee[0].width,ee[0].height);for(let Ht=0,pe=ee.length;Ht<pe;Ht++)Mt=ee[Ht],Zt?Pe&&e.texSubImage2D(i.TEXTURE_2D,Ht,0,0,Mt.width,Mt.height,jt,K,Mt.data):e.texImage2D(i.TEXTURE_2D,Ht,Et,Mt.width,Mt.height,0,jt,K,Mt.data);b.generateMipmaps=!1}else Zt?(se&&e.texStorage2D(i.TEXTURE_2D,tn,Et,wt.width,wt.height),Pe&&Qt(b,wt,jt,K)):e.texImage2D(i.TEXTURE_2D,0,Et,wt.width,wt.height,0,jt,K,wt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Zt&&se&&e.texStorage3D(i.TEXTURE_2D_ARRAY,tn,Et,ee[0].width,ee[0].height,wt.depth);for(let Ht=0,pe=ee.length;Ht<pe;Ht++)if(Mt=ee[Ht],b.format!==cs)if(jt!==null)if(Zt){if(Pe)if(b.layerUpdates.size>0){let xe=hu(Mt.width,Mt.height,b.format,b.type);for(let C of b.layerUpdates){let Oe=Mt.data.subarray(C*xe/Mt.data.BYTES_PER_ELEMENT,(C+1)*xe/Mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ht,0,0,C,Mt.width,Mt.height,1,jt,Oe)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ht,0,0,0,Mt.width,Mt.height,wt.depth,jt,Mt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ht,Et,Mt.width,Mt.height,wt.depth,0,Mt.data,0,0);else Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Zt?Pe&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Ht,0,0,0,Mt.width,Mt.height,wt.depth,jt,K,Mt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Ht,Et,Mt.width,Mt.height,wt.depth,0,jt,K,Mt.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{Zt&&se&&e.texStorage2D(i.TEXTURE_2D,tn,Et,ee[0].width,ee[0].height);for(let Ht=0,pe=ee.length;Ht<pe;Ht++)Mt=ee[Ht],b.format!==cs?jt!==null?Zt?Pe&&e.compressedTexSubImage2D(i.TEXTURE_2D,Ht,0,0,Mt.width,Mt.height,jt,Mt.data):e.compressedTexImage2D(i.TEXTURE_2D,Ht,Et,Mt.width,Mt.height,0,Mt.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Zt?Pe&&e.texSubImage2D(i.TEXTURE_2D,Ht,0,0,Mt.width,Mt.height,jt,K,Mt.data):e.texImage2D(i.TEXTURE_2D,Ht,Et,Mt.width,Mt.height,0,jt,K,Mt.data)}else if(b.isDataArrayTexture)if(Zt){if(se&&e.texStorage3D(i.TEXTURE_2D_ARRAY,tn,Et,wt.width,wt.height,wt.depth),Pe)if(b.layerUpdates.size>0){let Ht=hu(wt.width,wt.height,b.format,b.type);for(let pe of b.layerUpdates){let xe=wt.data.subarray(pe*Ht/wt.data.BYTES_PER_ELEMENT,(pe+1)*Ht/wt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,pe,wt.width,wt.height,1,jt,K,xe)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,wt.width,wt.height,wt.depth,jt,K,wt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Et,wt.width,wt.height,wt.depth,0,jt,K,wt.data);else if(b.isData3DTexture)Zt?(se&&e.texStorage3D(i.TEXTURE_3D,tn,Et,wt.width,wt.height,wt.depth),Pe&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,wt.width,wt.height,wt.depth,jt,K,wt.data)):e.texImage3D(i.TEXTURE_3D,0,Et,wt.width,wt.height,wt.depth,0,jt,K,wt.data);else if(b.isFramebufferTexture){if(se)if(Zt)e.texStorage2D(i.TEXTURE_2D,tn,Et,wt.width,wt.height);else{let Ht=wt.width,pe=wt.height;for(let xe=0;xe<tn;xe++)e.texImage2D(i.TEXTURE_2D,xe,Et,Ht,pe,0,jt,K,null),Ht>>=1,pe>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in i){let Ht=i.canvas;if(Ht.hasAttribute("layoutsubtree")||Ht.setAttribute("layoutsubtree","true"),wt.parentNode!==Ht){Ht.appendChild(wt),f.add(b),Ht.onpaint=pe=>{let xe=pe.changedElements;for(let C of f)xe.includes(C.image)&&(C.needsUpdate=!0)},Ht.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,wt);else{let xe=i.RGBA,C=i.RGBA,Oe=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,xe,C,Oe,wt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ee.length>0){if(Zt&&se){let Ht=zt(ee[0]);e.texStorage2D(i.TEXTURE_2D,tn,Et,Ht.width,Ht.height)}for(let Ht=0,pe=ee.length;Ht<pe;Ht++)Mt=ee[Ht],Zt?Pe&&e.texSubImage2D(i.TEXTURE_2D,Ht,0,0,jt,K,Mt):e.texImage2D(i.TEXTURE_2D,Ht,Et,jt,K,Mt);b.generateMipmaps=!1}else if(Zt){if(se){let Ht=zt(wt);e.texStorage2D(i.TEXTURE_2D,tn,Et,Ht.width,Ht.height)}Pe&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,jt,K,wt)}else e.texImage2D(i.TEXTURE_2D,0,Et,jt,K,wt);I(b)&&b.mipmapsAutoUpdate===!0&&M(Gt),oe.__version=$t.version,b.onUpdate&&b.onUpdate(b)}z.__version=b.version}function ye(z,b,at){if(b.image.length!==6)return;let Gt=an(z,b),Rt=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+at);let $t=n.get(Rt);if(Rt.version!==$t.__version||Gt===!0){e.activeTexture(i.TEXTURE0+at);let oe=vn.getPrimaries(vn.workingColorSpace),bt=b.colorSpace===ji?null:vn.getPrimaries(b.colorSpace),wt=b.colorSpace===ji||oe===bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);let jt=b.isCompressedTexture||b.image[0].isCompressedTexture,K=b.image[0]&&b.image[0].isDataTexture,Et=[];for(let C=0;C<6;C++)!jt&&!K?Et[C]=S(b.image[C],!0,s.maxCubemapSize):Et[C]=K?b.image[C].image:b.image[C],Et[C]=ze(b,Et[C]);let Mt=Et[0],ee=r.convert(b.format,b.colorSpace),Zt=r.convert(b.type),se=D(b.internalFormat,ee,Zt,b.normalized,b.colorSpace),Pe=b.isVideoTexture!==!0,tn=$t.__version===void 0||Gt===!0,Ht=Rt.dataReady,pe=R(b,Mt);Ke(i.TEXTURE_CUBE_MAP,b);let xe;if(b.isDepthTexture){if(se=v(b.format===Ns,b.type),tn)if(Pe)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,se,Mt.width,Mt.height);else for(let C=0;C<6;C++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+C,0,se,Mt.width,Mt.height,0,ee,Zt,null)}else if(jt){Pe&&tn&&e.texStorage2D(i.TEXTURE_CUBE_MAP,pe,se,Mt.width,Mt.height);for(let C=0;C<6;C++){xe=Et[C].mipmaps;for(let Oe=0;Oe<xe.length;Oe++){let jn=xe[Oe];b.format!==cs?ee!==null?Pe?Ht&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+C,Oe,0,0,jn.width,jn.height,ee,jn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+C,Oe,se,jn.width,jn.height,0,jn.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pe?Ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+C,Oe,0,0,jn.width,jn.height,ee,Zt,jn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+C,Oe,se,jn.width,jn.height,0,ee,Zt,jn.data)}}}else{if(xe=b.mipmaps,Pe&&tn){xe.length>0&&pe++;let C=zt(Et[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,pe,se,C.width,C.height)}for(let C=0;C<6;C++)if(K){Pe?Ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+C,0,0,0,Et[C].width,Et[C].height,ee,Zt,Et[C].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+C,0,se,Et[C].width,Et[C].height,0,ee,Zt,Et[C].data);for(let Oe=0;Oe<xe.length;Oe++){let Vi=xe[Oe].image[C].image;Pe?Ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+C,Oe+1,0,0,Vi.width,Vi.height,ee,Zt,Vi.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+C,Oe+1,se,Vi.width,Vi.height,0,ee,Zt,Vi.data)}}else{Pe?Ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+C,0,0,0,ee,Zt,Et[C]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+C,0,se,ee,Zt,Et[C]);for(let Oe=0;Oe<xe.length;Oe++){let jn=xe[Oe];Pe?Ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+C,Oe+1,0,0,ee,Zt,jn.image[C]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+C,Oe+1,se,ee,Zt,jn.image[C])}}}I(b)&&b.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),$t.__version=Rt.version,b.onUpdate&&b.onUpdate(b)}z.__version=b.version}function te(z,b,at,Gt,Rt,$t){let oe=r.convert(at.format,at.colorSpace),bt=r.convert(at.type),wt=D(at.internalFormat,oe,bt,at.normalized,at.colorSpace),jt=n.get(b),K=n.get(at);if(K.__renderTarget=b,!jt.__hasExternalTextures){let Et=Math.max(1,b.width>>$t),Mt=Math.max(1,b.height>>$t);Rt===i.TEXTURE_3D||Rt===i.TEXTURE_2D_ARRAY?e.texImage3D(Rt,$t,wt,Et,Mt,b.depth,0,oe,bt,null):e.texImage2D(Rt,$t,wt,Et,Mt,0,oe,bt,null)}e.bindFramebuffer(i.FRAMEBUFFER,z),yt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Gt,Rt,K.__webglTexture,0,Ft(b)):(Rt===i.TEXTURE_2D||Rt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Rt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Gt,Rt,K.__webglTexture,$t),e.bindFramebuffer(i.FRAMEBUFFER,null)}function $e(z,b,at){if(i.bindRenderbuffer(i.RENDERBUFFER,z),b.depthBuffer){let Gt=b.depthTexture,Rt=Gt&&Gt.isDepthTexture?Gt.type:null,$t=v(b.stencilBuffer,Rt),oe=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;yt(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ft(b),$t,b.width,b.height):at?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ft(b),$t,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,$t,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,z)}else{let Gt=b.textures;for(let Rt=0;Rt<Gt.length;Rt++){let $t=Gt[Rt],oe=r.convert($t.format,$t.colorSpace),bt=r.convert($t.type),wt=D($t.internalFormat,oe,bt,$t.normalized,$t.colorSpace);yt(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ft(b),wt,b.width,b.height):at?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ft(b),wt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,wt,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function De(z,b,at){let Gt=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,z),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Rt=n.get(b.depthTexture);Rt.__renderTarget=b;let $t=Gt?b.depthTexture.image[0]:b.depthTexture.image;(!Rt.__webglTexture||$t.width!==b.width||$t.height!==b.height)&&($t.width=b.width,$t.height=b.height,b.depthTexture.needsUpdate=!0),Gt?le(b.depthTexture,0):he(b.depthTexture,0);let oe=Rt.__webglTexture,bt=Ft(b),wt=Gt?i.TEXTURE_CUBE_MAP_POSITIVE_X+at:i.TEXTURE_2D,jt=b.depthTexture.format===Ns?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===Is)yt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,jt,wt,oe,0,bt):i.framebufferTexture2D(i.FRAMEBUFFER,jt,wt,oe,0);else if(b.depthTexture.format===Ns)yt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,jt,wt,oe,0,bt):i.framebufferTexture2D(i.FRAMEBUFFER,jt,wt,oe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function mn(z){let b=n.get(z),at=z.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==z.depthTexture){let Gt=z.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),Gt){let Rt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,Gt.removeEventListener("dispose",Rt)};Gt.addEventListener("dispose",Rt),b.__depthDisposeCallback=Rt}b.__boundDepthTexture=Gt}if(z.depthTexture&&!b.__autoAllocateDepthBuffer)if(at)for(let Gt=0;Gt<6;Gt++)De(b.__webglFramebuffer[Gt],z,Gt);else z.texture.mipmaps.length>0?De(b.__webglFramebuffer[0],z,0):De(b.__webglFramebuffer,z,0);else if(at){b.__webglDepthbuffer=[];for(let Gt=0;Gt<6;Gt++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[Gt]),b.__webglDepthbuffer[Gt]===void 0)b.__webglDepthbuffer[Gt]=i.createRenderbuffer(),$e(b.__webglDepthbuffer[Gt],z,!1);else{let Rt=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$t=b.__webglDepthbuffer[Gt];i.bindRenderbuffer(i.RENDERBUFFER,$t),i.framebufferRenderbuffer(i.FRAMEBUFFER,Rt,i.RENDERBUFFER,$t)}}else if(z.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),$e(b.__webglDepthbuffer,z,!1);else{let Rt=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$t=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,$t),i.framebufferRenderbuffer(i.FRAMEBUFFER,Rt,i.RENDERBUFFER,$t)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function un(z,b,at){let Gt=n.get(z);b!==void 0&&te(Gt.__webglFramebuffer,z,z.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),at!==void 0&&mn(z)}function Mn(z){let b=z.texture,at=n.get(z),Gt=n.get(b);z.addEventListener("dispose",it),j(z);let Rt=z.textures,$t=z.isWebGLCubeRenderTarget===!0,oe=Rt.length>1;if(oe||(Gt.__webglTexture===void 0&&(Gt.__webglTexture=i.createTexture()),Gt.__version=b.version,o.memory.textures++),$t){at.__webglFramebuffer=[];for(let bt=0;bt<6;bt++)if(b.mipmaps.length>0){at.__webglFramebuffer[bt]=[];for(let wt=0;wt<b.mipmaps.length;wt++)at.__webglFramebuffer[bt][wt]=i.createFramebuffer()}else at.__webglFramebuffer[bt]=i.createFramebuffer()}else{if(b.mipmaps.length>0){at.__webglFramebuffer=[];for(let bt=0;bt<b.mipmaps.length;bt++)at.__webglFramebuffer[bt]=i.createFramebuffer()}else at.__webglFramebuffer=i.createFramebuffer();if(oe)for(let bt=0,wt=Rt.length;bt<wt;bt++){let jt=n.get(Rt[bt]);jt.__webglTexture===void 0&&(jt.__webglTexture=i.createTexture(),o.memory.textures++)}if(z.samples>0&&yt(z)===!1){at.__webglMultisampledFramebuffer=i.createFramebuffer(),at.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,at.__webglMultisampledFramebuffer);for(let bt=0;bt<Rt.length;bt++){let wt=Rt[bt];at.__webglColorRenderbuffer[bt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,at.__webglColorRenderbuffer[bt]);let jt=r.convert(wt.format,wt.colorSpace),K=r.convert(wt.type),Et=D(wt.internalFormat,jt,K,wt.normalized,wt.colorSpace,z.isXRRenderTarget===!0),Mt=Ft(z);i.renderbufferStorageMultisample(i.RENDERBUFFER,Mt,Et,z.width,z.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,at.__webglColorRenderbuffer[bt])}i.bindRenderbuffer(i.RENDERBUFFER,null),z.depthBuffer&&(at.__webglDepthRenderbuffer=i.createRenderbuffer(),$e(at.__webglDepthRenderbuffer,z,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if($t){e.bindTexture(i.TEXTURE_CUBE_MAP,Gt.__webglTexture),Ke(i.TEXTURE_CUBE_MAP,b);for(let bt=0;bt<6;bt++)if(b.mipmaps.length>0)for(let wt=0;wt<b.mipmaps.length;wt++)te(at.__webglFramebuffer[bt][wt],z,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,wt);else te(at.__webglFramebuffer[bt],z,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0);I(b)?M(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(oe){for(let bt=0,wt=Rt.length;bt<wt;bt++){let jt=Rt[bt],K=n.get(jt),Et=i.TEXTURE_2D;(z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(Et=z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Et,K.__webglTexture),Ke(Et,jt),te(at.__webglFramebuffer,z,jt,i.COLOR_ATTACHMENT0+bt,Et,0),I(jt)&&M(Et)}e.unbindTexture()}else{let bt=i.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(bt=z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(bt,Gt.__webglTexture),Ke(bt,b),b.mipmaps.length>0)for(let wt=0;wt<b.mipmaps.length;wt++)te(at.__webglFramebuffer[wt],z,b,i.COLOR_ATTACHMENT0,bt,wt);else te(at.__webglFramebuffer,z,b,i.COLOR_ATTACHMENT0,bt,0);I(b)?M(bt):b.mipmaps.length>0&&i.texParameteri(bt,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}z.depthBuffer&&mn(z)}function tt(z){let b=z.textures;for(let at=0,Gt=b.length;at<Gt;at++){let Rt=b[at];if(I(Rt)&&Rt.mipmapsAutoUpdate===!0){let $t=O(z),oe=n.get(Rt).__webglTexture;e.bindTexture($t,oe),M($t),e.unbindTexture()}}}let Bn=[];function ot(z){if(z.samples>0){if(yt(z)===!1){let b=z.textures,at=z.width,Gt=z.height,Rt=i.COLOR_BUFFER_BIT,$t=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=n.get(z),bt=b.length>1;if(bt)for(let jt=0;jt<b.length;jt++)e.bindFramebuffer(i.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+jt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+jt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,oe.__webglMultisampledFramebuffer),z.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,oe.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,oe.__webglFramebuffer);for(let jt=0;jt<b.length;jt++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(Rt|=i.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(Rt|=i.STENCIL_BUFFER_BIT)),bt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,oe.__webglColorRenderbuffer[jt]);let K=n.get(b[jt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,K,0)}i.blitFramebuffer(0,0,at,Gt,0,0,at,Gt,Rt,i.NEAREST),l===!0&&(Bn.length=0,Bn.push(i.COLOR_ATTACHMENT0+jt),z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&Bn.push($t),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Bn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),bt)for(let jt=0;jt<b.length;jt++){e.bindFramebuffer(i.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+jt,i.RENDERBUFFER,oe.__webglColorRenderbuffer[jt]);let K=n.get(b[jt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+jt,i.TEXTURE_2D,K,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,oe.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&l){let b=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Ft(z){return Math.min(s.maxSamples,z.samples)}function yt(z){let b=n.get(z);return z.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function In(z){let b=o.render.frame;h.get(z)!==b&&(h.set(z,b),z.update())}function ze(z,b){let at=z.colorSpace,Gt=z.format,Rt=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||at!==Bo&&at!==ji&&(vn.getTransfer(at)===An?(Gt!==cs||Rt!==Ii)&&Xe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ye("WebGLTextures: Unsupported texture color space:",at)),b}function zt(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(c.width=z.naturalWidth||z.width,c.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(c.width=z.displayWidth,c.height=z.displayHeight):(c.width=z.width,c.height=z.height),c}this.allocateTextureUnit=Fe,this.resetTextureUnits=Tt,this.getTextureUnits=Ct,this.setTextureUnits=ve,this.setTexture2D=he,this.setTexture2DArray=Ee,this.setTexture3D=Le,this.setTextureCube=le,this.rebindTextures=un,this.setupRenderTarget=Mn,this.updateRenderTargetMipmap=tt,this.updateMultisampleRenderTarget=ot,this.setupDepthRenderbuffer=mn,this.setupFrameBufferTexture=te,this.useMultisampledRTT=yt,this.dispose=ht}function V1(i,t){function e(n,s=ji){let r,o=vn.getTransfer(s);if(n===Ii)return i.UNSIGNED_BYTE;if(n===Xl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ql)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Zh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Jh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===qh)return i.BYTE;if(n===Yh)return i.SHORT;if(n===po)return i.UNSIGNED_SHORT;if(n===Wl)return i.INT;if(n===Gi)return i.UNSIGNED_INT;if(n===$i)return i.FLOAT;if(n===ls)return i.HALF_FLOAT;if(n===Kh)return i.ALPHA;if(n===$h)return i.RGB;if(n===cs)return i.RGBA;if(n===Is)return i.DEPTH_COMPONENT;if(n===Ns)return i.DEPTH_STENCIL;if(n===Yl)return i.RED;if(n===Zl)return i.RED_INTEGER;if(n===sr)return i.RG;if(n===Jl)return i.RG_INTEGER;if(n===Kl)return i.RGBA_INTEGER;if(n===_a||n===xa||n===va||n===ya)if(o===An)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===_a)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===_a)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===xa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===va)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ya)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===$l||n===jl||n===Ql||n===tc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===$l)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===jl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ql)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===tc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ec||n===nc||n===ic||n===sc||n===rc||n===Ma||n===oc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ec||n===nc)return o===An?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ic)return o===An?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===sc)return r.COMPRESSED_R11_EAC;if(n===rc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ma)return r.COMPRESSED_RG11_EAC;if(n===oc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ac||n===lc||n===cc||n===hc||n===uc||n===dc||n===fc||n===pc||n===mc||n===gc||n===_c||n===xc||n===vc||n===yc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ac)return o===An?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===lc)return o===An?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===cc)return o===An?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===hc)return o===An?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===uc)return o===An?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===dc)return o===An?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===fc)return o===An?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===pc)return o===An?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===mc)return o===An?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===gc)return o===An?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===_c)return o===An?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===xc)return o===An?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===vc)return o===An?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===yc)return o===An?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Mc||n===Sc||n===bc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Mc)return o===An?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Sc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===bc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ec||n===wc||n===Sa||n===Tc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ec)return r.COMPRESSED_RED_RGTC1_EXT;if(n===wc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Sa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Tc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===vr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var W1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,X1=`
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

}`,vu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Yo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ki({vertexShader:W1,fragmentShader:X1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new di(new Js(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},yu=class extends rs{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,y=null,A=typeof XRWebGLBinding<"u",p=new vu,m={},S=e.getContextAttributes(),I=null,M=null,O=[],D=[],v=new Ot,R=null,j=null,V=new Ti;V.viewport=new On;let Q=new Ti;Q.viewport=new On;let it=[V,Q],gt=new kl,$=null,ht=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(St){let he=O[St];return he===void 0&&(he=new eo,O[St]=he),he.getTargetRaySpace()},this.getControllerGrip=function(St){let he=O[St];return he===void 0&&(he=new eo,O[St]=he),he.getGripSpace()},this.getHand=function(St){let he=O[St];return he===void 0&&(he=new eo,O[St]=he),he.getHandSpace()};function vt(St){let he=D.indexOf(St.inputSource);if(he===-1)return;let Ee=O[he];Ee!==void 0&&(Ee.update(St.inputSource,St.frame,c||o),Ee.dispatchEvent({type:St.type,data:St.inputSource}))}function ut(){s.removeEventListener("select",vt),s.removeEventListener("selectstart",vt),s.removeEventListener("selectend",vt),s.removeEventListener("squeeze",vt),s.removeEventListener("squeezestart",vt),s.removeEventListener("squeezeend",vt),s.removeEventListener("end",ut),s.removeEventListener("inputsourceschange",Dt);for(let St=0;St<O.length;St++){let he=D[St];he!==null&&(D[St]=null,O[St].disconnect(he))}$=null,ht=null,p.reset();for(let St in m)delete m[St];if(t.setRenderTarget(I),d=null,u=null,f=null,s=null,M=null,Fe.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(v.width,v.height,!1),j!==null){let St=j.camera;St.fov=j.fov,St.zoom=j.zoom,St.updateProjectionMatrix(),j=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(St){r=St,n.isPresenting===!0&&Xe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(St){a=St,n.isPresenting===!0&&Xe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(St){c=St},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&A&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function(St){if(s=St,s!==null){if(I=t.getRenderTarget(),s.addEventListener("select",vt),s.addEventListener("selectstart",vt),s.addEventListener("selectend",vt),s.addEventListener("squeeze",vt),s.addEventListener("squeezestart",vt),s.addEventListener("squeezeend",vt),s.addEventListener("end",ut),s.addEventListener("inputsourceschange",Dt),S.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(v),A&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ee=null,Le=null,le=null;S.depth&&(le=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ee=S.stencil?Ns:Is,Le=S.stencil?vr:Gi);let Se={colorFormat:e.RGBA8,depthFormat:le,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Se),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new Ai(u.textureWidth,u.textureHeight,{format:cs,type:Ii,depthTexture:new os(u.textureWidth,u.textureHeight,Le,void 0,void 0,void 0,void 0,void 0,void 0,Ee),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Ee={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Ee),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Ai(d.framebufferWidth,d.framebufferHeight,{format:cs,type:Ii,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Fe.setContext(s),Fe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Dt(St){for(let he=0;he<St.removed.length;he++){let Ee=St.removed[he],Le=D.indexOf(Ee);Le>=0&&(D[Le]=null,O[Le].disconnect(Ee))}for(let he=0;he<St.added.length;he++){let Ee=St.added[he],Le=D.indexOf(Ee);if(Le===-1){for(let Se=0;Se<O.length;Se++)if(Se>=D.length){D.push(Ee),Le=Se;break}else if(D[Se]===null){D[Se]=Ee,Le=Se;break}if(Le===-1)break}let le=O[Le];le&&le.connect(Ee)}}function dt(St,he){he===null?St.matrixWorld.copy(St.matrix):St.matrixWorld.multiplyMatrices(he.matrixWorld,St.matrix),St.matrixWorldInverse.copy(St.matrixWorld).invert()}this.updateCamera=function(St){if(s===null)return;let he=St.near,Ee=St.far;p.texture!==null&&(p.depthNear>0&&(he=p.depthNear),p.depthFar>0&&(Ee=p.depthFar)),gt.near=Q.near=V.near=he,gt.far=Q.far=V.far=Ee,($!==gt.near||ht!==gt.far)&&(s.updateRenderState({depthNear:gt.near,depthFar:gt.far}),$=gt.near,ht=gt.far),gt.layers.mask=St.layers.mask|6,V.layers.mask=gt.layers.mask&-5,Q.layers.mask=gt.layers.mask&-3;let Le=St.parent,le=gt.cameras;dt(gt,Le);for(let Se=0;Se<le.length;Se++)dt(le[Se],Le);gt.projectionMatrix.copy(V.projectionMatrix),gt.projectionMatrixInverse.copy(V.projectionMatrixInverse),j===null&&St.isPerspectiveCamera&&(j={camera:St,fov:St.fov,zoom:St.zoom}),Tt(St,gt,Le)};function Tt(St,he,Ee){Ee===null?St.matrix.copy(he.matrixWorld):(St.matrix.copy(Ee.matrixWorld),St.matrix.invert(),St.matrix.multiply(he.matrixWorld)),St.matrix.decompose(St.position,St.quaternion,St.scale),St.updateMatrixWorld(!0),St.projectionMatrix.copy(he.projectionMatrix),St.projectionMatrixInverse.copy(he.projectionMatrixInverse),St.isPerspectiveCamera&&(St.fov=Qr*2*Math.atan(1/St.projectionMatrix.elements[5]),St.zoom=1)}this.getCamera=function(){return gt},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(St){l=St,u!==null&&(u.fixedFoveation=St),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=St)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(gt)},this.getCameraTexture=function(St){return m[St]};let Ct=null;function ve(St,he){if(h=he.getViewerPose(c||o),y=he,h!==null){let Ee=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let Le=!1;Ee.length!==gt.cameras.length&&(gt.cameras.length=0,Le=!0);for(let ke=0;ke<Ee.length;ke++){let Ke=Ee[ke],an=null;if(d!==null)an=d.getViewport(Ke);else{let Qt=f.getViewSubImage(u,Ke);an=Qt.viewport,ke===0&&(t.setRenderTargetTextures(M,Qt.colorTexture,Qt.depthStencilTexture),t.setRenderTarget(M))}let Pt=it[ke];Pt===void 0&&(Pt=new Ti,Pt.layers.enable(ke),Pt.viewport=new On,it[ke]=Pt),Pt.matrix.fromArray(Ke.transform.matrix),Pt.matrix.decompose(Pt.position,Pt.quaternion,Pt.scale),Pt.projectionMatrix.fromArray(Ke.projectionMatrix),Pt.projectionMatrixInverse.copy(Pt.projectionMatrix).invert(),Pt.viewport.set(an.x,an.y,an.width,an.height),ke===0&&(gt.matrix.copy(Pt.matrix),gt.matrix.decompose(gt.position,gt.quaternion,gt.scale)),Le===!0&&gt.cameras.push(Pt)}let le=s.enabledFeatures;if(le&&le.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&A){f=n.getBinding();let ke=f.getDepthInformation(Ee[0]);ke&&ke.isValid&&ke.texture&&p.init(ke,s.renderState)}if(le&&le.includes("camera-access")&&A){t.state.unbindTexture(),f=n.getBinding();for(let ke=0;ke<Ee.length;ke++){let Ke=Ee[ke].camera;if(Ke){let an=m[Ke];an||(an=new Yo,m[Ke]=an);let Pt=f.getCameraImage(Ke);an.sourceTexture=Pt}}}}for(let Ee=0;Ee<O.length;Ee++){let Le=D[Ee],le=O[Ee];Le!==null&&le!==void 0&&le.update(Le,he,c||o)}Ct&&Ct(St,he),he.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:he}),y=null}let Fe=new kf;Fe.setAnimationLoop(ve),this.setAnimationLoop=function(St){Ct=St},this.dispose=function(){}}},q1=new Ne,$f=new Qe;$f.set(-1,0,0,0,1,0,0,0,1);function Y1(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,au(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,S,I,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),f(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),u(p,m),m.isMeshPhysicalMaterial&&d(p,m,M)):m.isMeshMatcapMaterial?(r(p,m),y(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),A(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,S,I):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Ri&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Ri&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let S=t.get(m),I=S.envMap,M=S.envMapRotation;I&&(p.envMap.value=I,p.envMapRotation.value.setFromMatrix4(q1.makeRotationFromEuler(M)).transpose(),I.isCubeTexture&&I.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply($f),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,S,I){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*S,p.scale.value=I*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function f(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,S){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ri&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=S.texture,p.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function y(p,m){m.matcap&&(p.matcap.value=m.matcap)}function A(p,m){let S=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(S.matrixWorld),p.nearDistance.value=S.shadow.camera.near,p.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Z1(i,t,e,n){let s={},r={};function o(S,I){let M=I.program;n.uniformBlockBinding(S,M,s[S.id])}function a(S,I){let M=s[S.id];M===void 0&&(y(S),M=l(S),s[S.id]=M,S.addEventListener("dispose",p));let O=I.program;n.updateUBOMapping(S,O);let D=t.render.frame;r[S.id]!==D&&(c(S),r[S.id]=D)}function l(S){let I=i.createBuffer(),M=S.__size,O=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,I),i.bufferData(i.UNIFORM_BUFFER,M,O),i.bindBuffer(i.UNIFORM_BUFFER,null),I}function c(S){let I=s[S.id],M=S.uniforms,O=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,I);for(let D=0,v=M.length;D<v;D++){let R=M[D];if(Array.isArray(R))for(let j=0,V=R.length;j<V;j++)h(R[j],D,j,O);else h(R,D,0,O)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(S,I,M,O){if(u(S,I,M,O)===!0){let D=S.__offset,v=S.value;if(Array.isArray(v)){let R=0;for(let j=0;j<v.length;j++){let V=v[j],Q=A(V,!0);f(V,S.__data,R),R+=Q.storage/Float32Array.BYTES_PER_ELEMENT}}else f(v,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,D,S.__data)}}function f(S,I,M){typeof S=="number"||typeof S=="boolean"?I[M]=S:S.isMatrix3?(I[M]=S.elements[0],I[M+1]=S.elements[1],I[M+2]=S.elements[2],I[M+3]=0,I[M+4]=S.elements[3],I[M+5]=S.elements[4],I[M+6]=S.elements[5],I[M+7]=0,I[M+8]=S.elements[6],I[M+9]=S.elements[7],I[M+10]=S.elements[8],I[M+11]=0):ArrayBuffer.isView(S)?I.set(S.subarray(0,I.length-M),M):S.toArray(I,M)}function u(S,I,M,O){let D=S.value,v=I+"_"+M;if(Array.isArray(D)){O[v]===void 0&&(O[v]=[]);let R=O[v],j=!1;for(let V=0;V<D.length;V++)d(D[V],R,V)===!0&&(j=!0);return j}return d(D,O,v)}function d(S,I,M){if(I[M]===void 0)return typeof S=="number"||typeof S=="boolean"?I[M]=S:ArrayBuffer.isView(S)?I[M]=S.slice():I[M]=S.clone(),!0;{let O=I[M];if(typeof S=="number"||typeof S=="boolean"){if(O!==S)return I[M]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(O.equals(S)===!1)return O.copy(S),!0}}return!1}function y(S){let I=S.uniforms,M=0,O=16;for(let v=0,R=I.length;v<R;v++){let j=Array.isArray(I[v])?I[v]:[I[v]];for(let V=0,Q=j.length;V<Q;V++){let it=j[V],gt=Array.isArray(it.value)?it.value:[it.value],$=Array.isArray(I[v])||Array.isArray(it.value),ht=M;for(let ut=0,Dt=gt.length;ut<Dt;ut++){let dt=gt[ut],Tt=A(dt,$),Ct=M%O,ve=Ct%Tt.boundary,Fe=Ct+ve;M+=ve,Fe!==0&&O-Fe<Tt.storage&&(M+=O-Fe),ut===0&&(ht=M),M+=Tt.storage}let vt=it.type==="int"?Int32Array:it.type==="uint"?Uint32Array:Float32Array;it.__data=new vt((M-ht)/Float32Array.BYTES_PER_ELEMENT),it.__offset=ht}}let D=M%O;return D>0&&(M+=O-D),S.__size=M,S.__cache={},this}function A(S,I){let M={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(M.boundary=4,M.storage=4):S.isVector2?(M.boundary=8,M.storage=8):S.isVector3||S.isColor?(M.boundary=16,M.storage=12):S.isVector4?(M.boundary=16,M.storage=16):S.isMatrix3?(M.boundary=16,M.storage=48):S.isMatrix4?(M.boundary=16,M.storage=64):S.isTexture?Xe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(M.boundary=16,M.storage=S.byteLength):Xe("WebGLRenderer: Unsupported uniform value type.",S),I===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(S){let I=S.target;I.removeEventListener("dispose",p),i.deleteBuffer(s[I.id]),delete s[I.id],delete r[I.id]}function m(){for(let S in s)i.deleteBuffer(s[S]);s={},r={}}return{bind:o,update:a,dispose:m}}var J1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),vs=null;function K1(){return vs===null&&(vs=new Xs(J1,16,16,sr,ls),vs.name="DFG_LUT",vs.minFilter=hi,vs.magFilter=hi,vs.wrapS=Zi,vs.wrapT=Zi,vs.generateMipmaps=!1,vs.needsUpdate=!0),vs}var Lc=class{constructor(t={}){let{canvas:e=of(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Ii}=t;this.isWebGLRenderer=!0;let y;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=n.getContextAttributes().alpha}else y=o;let A=d,p=new Set([Kl,Jl,Zl]),m=new Set([Ii,Gi,po,vr,Xl,ql]),S=new Uint32Array(4),I=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},O=null,D=null,v=[],R=[],j=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=xs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let V=this,Q=!1,it=null,gt=null,$=null,ht=null;this._outputColorSpace=gi;let vt=0,ut=0,Dt=null,dt=-1,Tt=null,Ct=new On,ve=new On,Fe=null,St=new Me(0),he=0,Ee=e.width,Le=e.height,le=1,Se=null,Pn=null,ke=new On(0,0,Ee,Le),Ke=new On(0,0,Ee,Le),an=!1,Pt=new qs,Qt=new yl,ie=!1,ye=!1,te=new Ne,$e=new X,De=new On,mn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},un=!1;function Mn(){return Dt===null?le:1}let tt=n;function Bn(w,J){return e.getContext(w,J)}let ot,Ft,yt,In,ze,zt,z,b,at,Gt,Rt,$t,oe,bt,wt,jt,K,Et,Mt,ee,Zt,se,Pe;try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",pe,!1),e.addEventListener("webglcontextrestored",xe,!1),e.addEventListener("webglcontextcreationerror",C,!1),tt===null){let J="webgl2";if(tt=Bn(J,w),tt===null)throw Bn(J)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}tn()}catch(w){throw e.removeEventListener("webglcontextlost",pe,!1),e.removeEventListener("webglcontextrestored",xe,!1),e.removeEventListener("webglcontextcreationerror",C,!1),Ye("WebGLRenderer: "+w.message),w}function tn(){ot=new ax(tt),ot.init(),Zt=new V1(tt,ot),Ft=new K_(tt,ot,t,Zt),yt=new k1(tt,ot),Ft.reversedDepthBuffer&&u&&yt.buffers.depth.setReversed(!0),gt=tt.createFramebuffer(),$=tt.createFramebuffer(),ht=tt.createFramebuffer(),In=new hx(tt),ze=new A1,zt=new G1(tt,ot,yt,ze,Ft,Zt,In),z=new ox(V),b=new d0(tt),se=new Z_(tt,b),at=new lx(tt,b,In,se),Gt=new dx(tt,at,b,se,In),Et=new ux(tt,Ft,zt),wt=new $_(ze),Rt=new T1(V,z,ot,Ft,se,wt),$t=new Y1(V,ze),oe=new C1,bt=new U1(ot),K=new Y_(V,z,yt,Gt,y,l),jt=new H1(V,Gt,Ft),Pe=new Z1(tt,In,Ft,yt),Mt=new J_(tt,ot,In),ee=new cx(tt,ot,In),In.programs=Rt.programs,V.capabilities=Ft,V.extensions=ot,V.properties=ze,V.renderLists=oe,V.shadowMap=jt,V.state=yt,V.info=In}A!==Ii&&(j=new px(A,e.width,e.height,a,s,r));let Ht=new yu(V,tt);this.xr=Ht,this.getContext=function(){return tt},this.getContextAttributes=function(){return tt.getContextAttributes()},this.forceContextLoss=function(){let w=ot.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=ot.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return le},this.setPixelRatio=function(w){w!==void 0&&(le=w,this.setSize(Ee,Le,!1))},this.getSize=function(w){return w.set(Ee,Le)},this.setSize=function(w,J,_t=!0){if(Ht.isPresenting){Xe("WebGLRenderer: Can't change size while VR device is presenting.");return}Ee=w,Le=J,e.width=Math.floor(w*le),e.height=Math.floor(J*le),_t===!0&&(e.style.width=w+"px",e.style.height=J+"px"),j!==null&&j.setSize(e.width,e.height),this.setViewport(0,0,w,J)},this.getDrawingBufferSize=function(w){return w.set(Ee*le,Le*le).floor()},this.setDrawingBufferSize=function(w,J,_t){Ee=w,Le=J,le=_t,e.width=Math.floor(w*_t),e.height=Math.floor(J*_t),this.setViewport(0,0,w,J)},this.setEffects=function(w){if(A===Ii){Ye("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let J=0;J<w.length;J++)if(w[J].isOutputPass===!0){Xe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}j.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(Ct)},this.getViewport=function(w){return w.copy(ke)},this.setViewport=function(w,J,_t,et){w.isVector4?ke.set(w.x,w.y,w.z,w.w):ke.set(w,J,_t,et),yt.viewport(Ct.copy(ke).multiplyScalar(Mn()).round())},this.getScissor=function(w){return w.copy(Ke)},this.setScissor=function(w,J,_t,et){w.isVector4?Ke.set(w.x,w.y,w.z,w.w):Ke.set(w,J,_t,et),yt.scissor(ve.copy(Ke).multiplyScalar(Mn()).round())},this.getScissorTest=function(){return an},this.setScissorTest=function(w){yt.setScissorTest(an=w)},this.setOpaqueSort=function(w){Se=w},this.setTransparentSort=function(w){Pn=w},this.getClearColor=function(w){return w.copy(K.getClearColor())},this.setClearColor=function(){K.setClearColor(...arguments)},this.getClearAlpha=function(){return K.getClearAlpha()},this.setClearAlpha=function(){K.setClearAlpha(...arguments)},this.clear=function(w=!0,J=!0,_t=!0){let et=0;if(w){let ct=!1;if(Dt!==null){let Yt=Dt.texture.format;ct=p.has(Yt)}if(ct){let Yt=Dt.texture.type,me=m.has(Yt),ne=K.getClearColor(),ae=K.getClearAlpha(),we=ne.r,je=ne.g,dn=ne.b;me?(S[0]=we,S[1]=je,S[2]=dn,S[3]=ae,tt.clearBufferuiv(tt.COLOR,0,S)):(I[0]=we,I[1]=je,I[2]=dn,I[3]=ae,tt.clearBufferiv(tt.COLOR,0,I))}else et|=tt.COLOR_BUFFER_BIT}J&&(et|=tt.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),_t&&(et|=tt.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),et!==0&&tt.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),it=w},this.dispose=function(){e.removeEventListener("webglcontextlost",pe,!1),e.removeEventListener("webglcontextrestored",xe,!1),e.removeEventListener("webglcontextcreationerror",C,!1),K.dispose(),oe.dispose(),bt.dispose(),zt.dispose(),ze.dispose(),z.dispose(),Gt.dispose(),at.dispose(),se.dispose(),Pe.dispose(),Rt.dispose(),Ht.dispose(),Ht.removeEventListener("sessionstart",vo),Ht.removeEventListener("sessionend",Ra),hs.stop()};function pe(w){w.preventDefault(),nu("WebGLRenderer: Context Lost."),Q=!0}function xe(){nu("WebGLRenderer: Context Restored."),Q=!1;let w=In.autoReset,J=jt.enabled,_t=jt.autoUpdate,et=jt.needsUpdate,ct=jt.type;tn(),In.autoReset=w,jt.enabled=J,jt.autoUpdate=_t,jt.needsUpdate=et,jt.type=ct}function C(w){Ye("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Oe(w){let J=w.target;J.removeEventListener("dispose",Oe),jn(J)}function jn(w){Vi(w),ze.remove(w)}function Vi(w){let J=ze.get(w).programs;J!==void 0&&(J.forEach(function(_t){Rt.releaseProgram(_t)}),w.isShaderMaterial&&Rt.releaseShaderCache(w))}this.renderBufferDirect=function(w,J,_t,et,ct,Yt){J===null&&(J=mn);let me=ct.isMesh&&ct.matrixWorld.determinantAffine()<0,ne=wr(w,J,_t,et,ct);yt.setMaterial(et,me);let ae=_t.index,we=1;if(et.wireframe===!0){if(ae=at.getWireframeAttribute(_t),ae===void 0)return;we=2}let je=_t.drawRange,dn=_t.attributes.position,be=je.start*we,sn=(je.start+je.count)*we;Yt!==null&&(be=Math.max(be,Yt.start*we),sn=Math.min(sn,(Yt.start+Yt.count)*we)),ae!==null?(be=Math.max(be,0),sn=Math.min(sn,ae.count)):dn!=null&&(be=Math.max(be,0),sn=Math.min(sn,dn.count));let qn=sn-be;if(qn<0||qn===1/0)return;se.setup(ct,et,ne,_t,ae);let Ln,Sn=Mt;if(ae!==null&&(Ln=b.get(ae),Sn=ee,Sn.setIndex(Ln)),ct.isMesh)et.wireframe===!0?(yt.setLineWidth(et.wireframeLinewidth*Mn()),Sn.setMode(tt.LINES)):Sn.setMode(tt.TRIANGLES);else if(ct.isLine){let ri=et.linewidth;ri===void 0&&(ri=1),yt.setLineWidth(ri*Mn()),ct.isLineSegments?Sn.setMode(tt.LINES):ct.isLineLoop?Sn.setMode(tt.LINE_LOOP):Sn.setMode(tt.LINE_STRIP)}else ct.isPoints?Sn.setMode(tt.POINTS):ct.isSprite&&Sn.setMode(tt.TRIANGLES);if(ct.isBatchedMesh)if(ot.get("WEBGL_multi_draw"))Sn.renderMultiDraw(ct._multiDrawStarts,ct._multiDrawCounts,ct._multiDrawCount);else{let ri=ct._multiDrawStarts,Ce=ct._multiDrawCounts,fi=ct._multiDrawCount,yn=ae?b.get(ae).bytesPerElement:1,xi=ze.get(et).currentProgram.getUniforms();for(let zn=0;zn<fi;zn++)xi.setValue(tt,"_gl_DrawID",zn),Sn.render(ri[zn]/yn,Ce[zn])}else if(ct.isInstancedMesh)Sn.renderInstances(be,qn,ct.count);else if(_t.isInstancedBufferGeometry){let ri=_t._maxInstanceCount!==void 0?_t._maxInstanceCount:1/0,Ce=Math.min(_t.instanceCount,ri);Sn.renderInstances(be,qn,Ce)}else Sn.render(be,qn)};function Aa(w,J,_t,et){it!==null&&w.isNodeMaterial&&it.setObject(et,w),ie===!0&&wt.setState(w,_t,!1),w.transparent===!0&&w.side===_i&&w.forceSinglePass===!1?(w.side=Ri,w.needsUpdate=!0,Ms(w,J,et),w.side=ir,w.needsUpdate=!0,Ms(w,J,et),w.side=_i):Ms(w,J,et)}this.compile=function(w,J,_t=null){_t===null&&(_t=w),it!==null&&it.renderStart(w,J,_t),D=bt.get(_t),D.init(J),R.push(D),_t.traverseVisible(function(ct){ct.isLight&&ct.layers.test(J.layers)&&(D.pushLight(ct),ct.castShadow&&D.pushShadow(ct))}),w!==_t&&w.traverseVisible(function(ct){ct.isLight&&ct.layers.test(J.layers)&&(D.pushLight(ct),ct.castShadow&&D.pushShadow(ct))}),D.setupLights(),it!==null&&it.updateLights(D.state.lightsArray),ye=this.localClippingEnabled,ie=wt.init(this.clippingPlanes,ye),ie===!0&&wt.setGlobalState(this.clippingPlanes,J),it!==null&&jt.render(D.state.shadowsArray,_t,J);let et=new Set;return w.traverse(function(ct){if(!(ct.isMesh||ct.isPoints||ct.isLine||ct.isSprite))return;let Yt=ct.material;if(Yt)if(Array.isArray(Yt))for(let me=0;me<Yt.length;me++){let ne=Yt[me];Aa(ne,_t,J,ct),et.add(ne)}else Aa(Yt,_t,J,ct),et.add(Yt)}),D=R.pop(),it!==null&&it.renderEnd(),et},this.compileAsync=function(w,J,_t=null){let et=this.compile(w,J,_t);return new Promise(ct=>{function Yt(){if(et.forEach(function(me){let ae=ze.get(me).currentProgram;(ae===void 0||ae.isReady())&&et.delete(me)}),et.size===0){ct(w);return}setTimeout(Yt,10)}ot.get("KHR_parallel_shader_compile")!==null?Yt():setTimeout(Yt,10)})};let xo=null;function bi(w){xo&&xo(w)}function vo(){hs.stop()}function Ra(){hs.start()}let hs=new kf;hs.setAnimationLoop(bi),typeof self<"u"&&hs.setContext(self),this.setAnimationLoop=function(w){xo=w,Ht.setAnimationLoop(w),w===null?hs.stop():hs.start()},Ht.addEventListener("sessionstart",vo),Ht.addEventListener("sessionend",Ra),this.render=function(w,J){if(J!==void 0&&J.isCamera!==!0){Ye("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(Q===!0)return;it!==null&&it.renderStart(w,J);let _t=Ht.enabled===!0&&Ht.isPresenting===!0,et=j!==null&&(Dt===null||_t)&&j.begin(V,Dt);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),Ht.enabled===!0&&Ht.isPresenting===!0&&(j===null||j.isCompositing()===!1)&&(Ht.cameraAutoUpdate===!0&&Ht.updateCamera(J),J=Ht.getCamera()),w.isScene===!0&&w.onBeforeRender(V,w,J,Dt),D=bt.get(w,R.length),D.init(J),D.state.textureUnits=zt.getTextureUnits(),R.push(D),te.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),J.isArrayCamera?Qt.setFromArrayCamera(J):Pt.setFromProjectionMatrix(te,Ji,J.reversedDepth),ye=this.localClippingEnabled,ie=wt.init(this.clippingPlanes,ye),O=oe.get(w,v.length),O.init(),v.push(O),this.info.render.frame++,Ht.enabled===!0&&Ht.isPresenting===!0){let me=V.xr.getDepthSensingMesh();me!==null&&yo(me,J,-1/0,V.sortObjects)}yo(w,J,0,V.sortObjects),O.finish(),it!==null&&it.updateLights(D.state.lightsArray),V.sortObjects===!0&&O.sort(Se,Pn),un=Ht.enabled===!1||Ht.isPresenting===!1||Ht.hasDepthSensing()===!1,un&&K.addToRenderList(O,w),this.info.autoReset===!0&&this.info.reset(),ie===!0&&wt.beginShadows();let ct=D.state.shadowsArray;if(jt.render(ct,w,J),ie===!0&&wt.endShadows(),(et&&j.hasRenderPass())===!1){let me=O.opaque,ne=O.transmissive;if(D.setupLights(),J.isArrayCamera){let ae=J.cameras;if(ne.length>0)for(let we=0,je=ae.length;we<je;we++){let dn=ae[we];Sr(me,ne,w,dn)}un&&K.render(w);for(let we=0,je=ae.length;we<je;we++){let dn=ae[we];Wi(O,w,dn,dn.viewport)}}else ne.length>0&&Sr(me,ne,w,J),un&&K.render(w),Wi(O,w,J)}Dt!==null&&ut===0&&(zt.updateMultisampleRenderTarget(Dt),zt.updateRenderTargetMipmap(Dt)),et&&j.end(V),w.isScene===!0&&w.onAfterRender(V,w,J),se.resetDefaultState(),dt=-1,Tt=null,R.pop(),R.length>0?(D=R[R.length-1],zt.setTextureUnits(D.state.textureUnits),ie===!0&&wt.setGlobalState(V.clippingPlanes,D.state.camera)):D=null,v.pop(),v.length>0?O=v[v.length-1]:O=null,it!==null&&it.renderEnd()};function yo(w,J,_t,et){if(w.visible===!1)return;if(w.layers.test(J.layers)){if(w.isGroup)_t=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(J);else if(w.isLight)D.pushLight(w),w.castShadow&&D.pushShadow(w);else if(w.isSprite){let me=J.isArrayCamera?Qt:Pt;if(!w.frustumCulled||w.intersectsFrustum(me)){et&&De.setFromMatrixPosition(w.matrixWorld).applyMatrix4(te);let ne=Gt.update(w),ae=w.material;ae.visible&&O.push(w,ne,ae,_t,De.z,null,J)}}else if(w.isMesh||w.isLine||w.isPoints){let me=J.isArrayCamera?Qt:Pt;if(!w.frustumCulled||w.intersectsFrustum(me)){let ne=Gt.update(w),ae=w.material;if(et&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),De.copy(w.boundingSphere.center)):(ne.boundingSphere===null&&ne.computeBoundingSphere(),De.copy(ne.boundingSphere.center)),De.applyMatrix4(w.matrixWorld).applyMatrix4(te)),Array.isArray(ae)){let we=ne.groups;for(let je=0,dn=we.length;je<dn;je++){let be=we[je],sn=ae[be.materialIndex];sn&&sn.visible&&O.push(w,ne,sn,_t,De.z,be,J)}}else ae.visible&&O.push(w,ne,ae,_t,De.z,null,J)}}}let Yt=w.children;for(let me=0,ne=Yt.length;me<ne;me++)yo(Yt[me],J,_t,et)}function Wi(w,J,_t,et){let{opaque:ct,transmissive:Yt,transparent:me}=w;D.setupLightsView(_t),ie===!0&&wt.setGlobalState(V.clippingPlanes,_t),et&&yt.viewport(Ct.copy(et)),ct.length>0&&br(ct,J,_t),Yt.length>0&&br(Yt,J,_t),me.length>0&&br(me,J,_t),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function Sr(w,J,_t,et){if((_t.isScene===!0?_t.overrideMaterial:null)!==null)return;if(D.state.transmissionRenderTarget[et.id]===void 0){let be=ot.has("EXT_color_buffer_half_float")||ot.has("EXT_color_buffer_float");D.state.transmissionRenderTarget[et.id]=new Ai(1,1,{generateMipmaps:!0,type:be?ls:Ii,minFilter:as,samples:Math.max(4,Ft.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:vn.workingColorSpace})}let Yt=D.state.transmissionRenderTarget[et.id],me=et.viewport||Ct;Yt.setSize(me.z*V.transmissionResolutionScale,me.w*V.transmissionResolutionScale);let ne=V.getRenderTarget(),ae=V.getActiveCubeFace(),we=V.getActiveMipmapLevel();V.setRenderTarget(Yt),V.getClearColor(St),he=V.getClearAlpha(),he<1&&V.setClearColor(16777215,.5),V.clear(),un&&K.render(_t);let je=V.toneMapping;V.toneMapping=xs;let dn=et.viewport;if(et.viewport!==void 0&&(et.viewport=void 0),D.setupLightsView(et),ie===!0&&wt.setGlobalState(V.clippingPlanes,et),br(w,_t,et),zt.updateMultisampleRenderTarget(Yt),zt.updateRenderTargetMipmap(Yt),ot.has("WEBGL_multisampled_render_to_texture")===!1){let be=!1;for(let sn=0,qn=J.length;sn<qn;sn++){let Ln=J[sn],{object:Sn,geometry:ri,material:Ce,group:fi}=Ln;if(Ce.side===_i&&Sn.layers.test(et.layers)){let yn=Ce.side;Ce.side=Ri,Ce.needsUpdate=!0,Fs(Sn,_t,et,ri,Ce,fi),Ce.side=yn,Ce.needsUpdate=!0,be=!0}}be===!0&&(zt.updateMultisampleRenderTarget(Yt),zt.updateRenderTargetMipmap(Yt))}V.setRenderTarget(ne,ae,we),V.setClearColor(St,he),dn!==void 0&&(et.viewport=dn),V.toneMapping=je}function br(w,J,_t){let et=J.isScene===!0?J.overrideMaterial:null;for(let ct=0,Yt=w.length;ct<Yt;ct++){let me=w[ct],{object:ne,geometry:ae,group:we}=me,je=me.material;je.allowOverride===!0&&et!==null&&(je=et),ne.layers.test(_t.layers)&&Fs(ne,J,_t,ae,je,we)}}function Fs(w,J,_t,et,ct,Yt){it!==null&&ct.isNodeMaterial&&it.setObject(w,ct),w.onBeforeRender(V,J,_t,et,ct,Yt),w.modelViewMatrix.multiplyMatrices(_t.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),ct.onBeforeRender(V,J,_t,et,w,Yt),ct.transparent===!0&&ct.side===_i&&ct.forceSinglePass===!1?(ct.side=Ri,ct.needsUpdate=!0,V.renderBufferDirect(_t,J,et,ct,w,Yt),ct.side=ir,ct.needsUpdate=!0,V.renderBufferDirect(_t,J,et,ct,w,Yt),ct.side=_i):V.renderBufferDirect(_t,J,et,ct,w,Yt),w.onAfterRender(V,J,_t,et,ct,Yt)}function Ei(w){let J=0;for(let _t of w)_t.texture!==null&&J++;return J}function Ms(w,J,_t){J.isScene!==!0&&(J=mn);let et=ze.get(w),ct=D.state.lights,Yt=D.state.shadowsArray,me=ct.state.version,ne=Rt.getParameters(w,ct.state,Yt,J,_t,D.state.lightProbeGridArray),ae=Rt.getProgramCacheKey(ne),we=et.programs;et.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?J.environment:null,et.fog=J.fog;let je=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;et.envMap=z.get(w.envMap||et.environment,je),et.envMapRotation=et.environment!==null&&w.envMap===null?J.environmentRotation:w.envMapRotation,we===void 0&&(w.addEventListener("dispose",Oe),we=new Map,et.programs=we,et.programVariants=new Map);let dn=we.get(ae);if(dn!==void 0){if(et.currentProgram===dn&&et.lightsStateVersion===me)return Ca(w,ne),dn}else ne.uniforms=Rt.getUniforms(w),it!==null&&w.isNodeMaterial&&it.build(w,_t,ne),w.onBeforeCompile(ne,V),dn=Rt.acquireProgram(ne,ae),we.set(ae,dn),et.uniforms=ne.uniforms;let be=et.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(be.clippingPlanes=wt.uniform),Ca(w,ne),et.needsLights=Tr(w),et.lightsStateVersion=me,et.needsLights&&(be.ambientLightColor.value=ct.state.ambient,be.lightProbe.value=ct.state.probe,be.sunLights.value=ct.state.sun,be.sunLightShadows.value=ct.state.sunShadow,be.directionalLights.value=ct.state.directional,be.directionalLightShadows.value=ct.state.directionalShadow,be.spotLights.value=ct.state.spot,be.spotLightShadows.value=ct.state.spotShadow,be.rectAreaLights.value=ct.state.rectArea,be.ltc_1.value=ct.state.rectAreaLTC1,be.ltc_2.value=ct.state.rectAreaLTC2,be.pointLights.value=ct.state.point,be.pointLightShadows.value=ct.state.pointShadow,be.hemisphereLights.value=ct.state.hemi,be.sunShadowMatrix.value=ct.state.sunShadowMatrix,be.sunShadowCascade.value=ct.state.sunShadowCascade,be.directionalShadowMatrix.value=ct.state.directionalShadowMatrix,be.spotLightMatrix.value=ct.state.spotLightMatrix,be.spotLightMap.value=ct.state.spotLightMap,be.pointShadowMatrix.value=ct.state.pointShadowMatrix),et.numLightProbeGrids=Ei(D.state.lightProbeGridArray),et.currentProgram=dn,et.uniformsList=null,dn}function Er(w,J,_t,et,ct){let Yt=ze.get(w),me=Yt.currentProgram.id+","+et+","+ct,ne=Yt.programVariants.get(me);return ne===void 0?(ne=Ms(w,J,_t),Yt.programVariants.set(me,ne)):(Yt.currentProgram=ne,Yt.uniformsList=null,Yt.outputColorSpace=et,Yt.toneMapping=ct),ne}function Mo(w){if(w.uniformsList===null){let J=w.currentProgram.getUniforms();w.uniformsList=mo.seqWithValue(J.seq,w.uniforms)}return w.uniformsList}function Ca(w,J){let _t=ze.get(w);_t.outputColorSpace=J.outputColorSpace,_t.batching=J.batching,_t.batchingColor=J.batchingColor,_t.instancing=J.instancing,_t.instancingColor=J.instancingColor,_t.instancingMorph=J.instancingMorph,_t.skinning=J.skinning,_t.morphTargets=J.morphTargets,_t.morphNormals=J.morphNormals,_t.morphColors=J.morphColors,_t.morphTargetsCount=J.morphTargetsCount,_t.numClippingPlanes=J.numClippingPlanes,_t.numIntersection=J.numClipIntersection,_t.vertexAlphas=J.vertexAlphas,_t.vertexTangents=J.vertexTangents,_t.toneMapping=J.toneMapping}function wr(w,J,_t,et,ct){J.isScene!==!0&&(J=mn),zt.resetTextureUnits();let Yt=J.fog,me=et.isMeshStandardMaterial||et.isMeshLambertMaterial||et.isMeshPhongMaterial?J.environment:null,ne=Dt===null?V.outputColorSpace:Dt.isXRRenderTarget===!0?Dt.texture.colorSpace:vn.workingColorSpace,ae=et.isMeshStandardMaterial||et.isMeshLambertMaterial&&!et.envMap||et.isMeshPhongMaterial&&!et.envMap,we=z.get(et.envMap||me,ae),je=et.vertexColors===!0&&!!_t.attributes.color&&_t.attributes.color.itemSize===4,dn=!!_t.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),be=!!_t.morphAttributes.position,sn=!!_t.morphAttributes.normal,qn=!!_t.morphAttributes.color,Ln=xs;et.toneMapped&&(Dt===null||Dt.isXRRenderTarget===!0)&&(Ln=V.toneMapping);let Sn=_t.morphAttributes.position||_t.morphAttributes.normal||_t.morphAttributes.color,ri=Sn!==void 0?Sn.length:0,Ce=ze.get(et),fi=D.state.lights;if(ie===!0&&(ye===!0||w!==Tt)){let Fn=w===Tt&&et.id===dt;wt.setState(et,w,Fn)}let yn=!1,xi=!1;et.version===Ce.__version?Ce.needsLights&&Ce.lightsStateVersion!==fi.state.version||ct.isBatchedMesh&&Ce.batching===!1||!ct.isBatchedMesh&&Ce.batching===!0||ct.isBatchedMesh&&Ce.batchingColor===!0&&ct._colorsTexture===null||ct.isBatchedMesh&&Ce.batchingColor===!1&&ct._colorsTexture!==null||ct.isInstancedMesh&&Ce.instancing===!1||!ct.isInstancedMesh&&Ce.instancing===!0||ct.isSkinnedMesh&&Ce.skinning===!1||!ct.isSkinnedMesh&&Ce.skinning===!0||ct.isInstancedMesh&&Ce.instancingColor===!0&&ct.instanceColor===null||ct.isInstancedMesh&&Ce.instancingColor===!1&&ct.instanceColor!==null||ct.isInstancedMesh&&Ce.instancingMorph===!0&&ct.morphTexture===null||ct.isInstancedMesh&&Ce.instancingMorph===!1&&ct.morphTexture!==null||Ce.envMap!==we||et.fog===!0&&Ce.fog!==Yt||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==wt.numPlanes||Ce.numIntersection!==wt.numIntersection)||Ce.vertexAlphas!==je||Ce.vertexTangents!==dn||Ce.morphTargets!==be||Ce.morphNormals!==sn||Ce.morphColors!==qn||Ce.morphTargetsCount!==ri||Ce.numLightProbeGrids!==Ei(D.state.lightProbeGridArray)?yn=!0:(Ce.outputColorSpace!==ne||Ce.toneMapping!==Ln)&&(xi=!0):(yn=!0,Ce.__version=et.version);let zn=Ce.currentProgram;(yn===!0||xi===!0)&&(zn=xi===!0?Er(et,J,ct,ne,Ln):Ms(et,J,ct),it&&et.isNodeMaterial&&it.onUpdateProgram(et,zn,Ce));let us=!1,ce=!1,Ss=!1,_n=zn.getUniforms(),$n=Ce.uniforms;if(yt.useProgram(zn.program)&&(us=!0,ce=!0,Ss=!0),et.id!==dt&&(dt=et.id,ce=!0),us||Tt!==w){yt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),_n.setValue(tt,"projectionMatrix",w.projectionMatrix),_n.setValue(tt,"viewMatrix",w.matrixWorldInverse);let wn=_n.map.cameraPosition;wn!==void 0&&wn.setValue(tt,$e.setFromMatrixPosition(w.matrixWorld)),Ft.logarithmicDepthBuffer&&_n.setValue(tt,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&_n.setValue(tt,"isOrthographic",w.isOrthographicCamera===!0),Tt!==w&&(Tt=w,ce=!0,Ss=!0)}if(Ce.needsLights&&(fi.state.sunShadowMap.length>0&&_n.setValue(tt,"sunShadowMap",fi.state.sunShadowMap,zt),fi.state.directionalShadowMap.length>0&&_n.setValue(tt,"directionalShadowMap",fi.state.directionalShadowMap,zt),fi.state.spotShadowMap.length>0&&_n.setValue(tt,"spotShadowMap",fi.state.spotShadowMap,zt),fi.state.pointShadowMap.length>0&&_n.setValue(tt,"pointShadowMap",fi.state.pointShadowMap,zt)),ct.isSkinnedMesh){_n.setOptional(tt,ct,"bindMatrix"),_n.setOptional(tt,ct,"bindMatrixInverse");let Fn=ct.skeleton;Fn&&(Fn.boneTexture===null&&Fn.computeBoneTexture(),_n.setValue(tt,"boneTexture",Fn.boneTexture,zt))}ct.isBatchedMesh&&(_n.setOptional(tt,ct,"batchingTexture"),_n.setValue(tt,"batchingTexture",ct._matricesTexture,zt),_n.setOptional(tt,ct,"batchingIdTexture"),_n.setValue(tt,"batchingIdTexture",ct._indirectTexture,zt),_n.setOptional(tt,ct,"batchingColorTexture"),ct._colorsTexture!==null&&_n.setValue(tt,"batchingColorTexture",ct._colorsTexture,zt));let Ze=_t.morphAttributes;if((Ze.position!==void 0||Ze.normal!==void 0||Ze.color!==void 0)&&Et.update(ct,_t,zn),(ce||Ce.receiveShadow!==ct.receiveShadow)&&(Ce.receiveShadow=ct.receiveShadow,_n.setValue(tt,"receiveShadow",ct.receiveShadow)),(et.isMeshStandardMaterial||et.isMeshLambertMaterial||et.isMeshPhongMaterial)&&et.envMap===null&&J.environment!==null&&($n.envMapIntensity.value=J.environmentIntensity),$n.dfgLUT!==void 0&&($n.dfgLUT.value=K1()),ce){if(_n.setValue(tt,"toneMappingExposure",V.toneMappingExposure),Ce.needsLights&&wi($n,Ss),Yt&&et.fog===!0&&$t.refreshFogUniforms($n,Yt),$t.refreshMaterialUniforms($n,et,le,Le,D.state.transmissionRenderTarget[w.id]),Ce.needsLights&&Ce.numLightProbeGrids>0){let Fn=M,wn=0;for(let oi of D.state.lightProbeGridArray)oi.texture!==null&&(Fn.textures[wn]=oi.texture,Fn.min[wn]=oi.boundingBox.min,Fn.max[wn]=oi.boundingBox.max,Fn.resolution[wn]=oi.resolution,wn++);for(let oi in Fn)Fn[oi].length=wn;$n.probesSH.value=Fn.textures,$n.probesMin.value=Fn.min,$n.probesMax.value=Fn.max,$n.probesResolution.value=Fn.resolution}mo.upload(tt,Mo(Ce),$n,zt)}if(et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(mo.upload(tt,Mo(Ce),$n,zt),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&_n.setValue(tt,"center",ct.center),_n.setValue(tt,"modelViewMatrix",ct.modelViewMatrix),_n.setValue(tt,"normalMatrix",ct.normalMatrix),_n.setValue(tt,"modelMatrix",ct.matrixWorld),et.uniformsGroups!==void 0){let Fn=et.uniformsGroups;for(let wn=0,oi=Fn.length;wn<oi;wn++){let Ar=Fn[wn];Pe.update(Ar,zn),Pe.bind(Ar,zn)}}return zn}function wi(w,J){w.ambientLightColor.needsUpdate=J,w.lightProbe.needsUpdate=J,w.sunLights.needsUpdate=J,w.sunLightShadows.needsUpdate=J,w.directionalLights.needsUpdate=J,w.directionalLightShadows.needsUpdate=J,w.pointLights.needsUpdate=J,w.pointLightShadows.needsUpdate=J,w.spotLights.needsUpdate=J,w.spotLightShadows.needsUpdate=J,w.rectAreaLights.needsUpdate=J,w.hemisphereLights.needsUpdate=J}function Tr(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return vt},this.getActiveMipmapLevel=function(){return ut},this.getRenderTarget=function(){return Dt},this.setRenderTargetTextures=function(w,J,_t){let et=ze.get(w);et.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,et.__autoAllocateDepthBuffer===!1&&(et.__useRenderToTexture=!1),ze.get(w.texture).__webglTexture=J,ze.get(w.depthTexture).__webglTexture=et.__autoAllocateDepthBuffer?void 0:_t,et.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,J){let _t=ze.get(w);_t.__webglFramebuffer=J,_t.__useDefaultFramebuffer=J===void 0},this.setRenderTarget=function(w,J=0,_t=0){Dt=w,vt=J,ut=_t;let et=null,ct=!1,Yt=!1;if(w){let ne=ze.get(w);if(ne.__useDefaultFramebuffer!==void 0){yt.bindFramebuffer(tt.FRAMEBUFFER,ne.__webglFramebuffer),Ct.copy(w.viewport),ve.copy(w.scissor),Fe=w.scissorTest,yt.viewport(Ct),yt.scissor(ve),yt.setScissorTest(Fe),dt=-1;return}else if(ne.__webglFramebuffer===void 0)zt.setupRenderTarget(w);else if(ne.__hasExternalTextures)zt.rebindTextures(w,ze.get(w.texture).__webglTexture,ze.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let je=w.depthTexture;if(ne.__boundDepthTexture!==je){if(je!==null&&ze.has(je)&&(w.width!==je.image.width||w.height!==je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");zt.setupDepthRenderbuffer(w)}}let ae=w.texture;(ae.isData3DTexture||ae.isDataArrayTexture||ae.isCompressedArrayTexture)&&(Yt=!0);let we=ze.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(we[J])?et=we[J][_t]:et=we[J],ct=!0):w.samples>0&&zt.useMultisampledRTT(w)===!1?et=ze.get(w).__webglMultisampledFramebuffer:Array.isArray(we)?et=we[_t]:et=we,Ct.copy(w.viewport),ve.copy(w.scissor),Fe=w.scissorTest}else Ct.copy(ke).multiplyScalar(le).floor(),ve.copy(Ke).multiplyScalar(le).floor(),Fe=an;if(_t!==0&&(et=gt),yt.bindFramebuffer(tt.FRAMEBUFFER,et)&&yt.drawBuffers(w,et),yt.viewport(Ct),yt.scissor(ve),yt.setScissorTest(Fe),ct){let ne=ze.get(w.texture);tt.framebufferTexture2D(tt.FRAMEBUFFER,tt.COLOR_ATTACHMENT0,tt.TEXTURE_CUBE_MAP_POSITIVE_X+J,ne.__webglTexture,_t)}else if(Yt){let ne=J;for(let ae=0;ae<w.textures.length;ae++){let we=ze.get(w.textures[ae]);tt.framebufferTextureLayer(tt.FRAMEBUFFER,tt.COLOR_ATTACHMENT0+ae,we.__webglTexture,_t,ne)}}else if(w!==null&&_t!==0){let ne=ze.get(w.texture);tt.framebufferTexture2D(tt.FRAMEBUFFER,tt.COLOR_ATTACHMENT0,tt.TEXTURE_2D,ne.__webglTexture,_t)}dt=-1};function ts(w){let J=ze.get(w);return(J.__readFormat!==w.format||J.__readType!==w.type)&&(J.__readFormat=w.format,J.__readType=w.type,J.__formatReadable=Ft.textureFormatReadable(w.format),J.__typeReadable=Ft.textureTypeReadable(w.type)),J}this.readRenderTargetPixels=function(w,J,_t,et,ct,Yt,me,ne=0){if(!(w&&w.isWebGLRenderTarget)){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ae=ze.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&me!==void 0&&(ae=ae[me],Array.isArray(ae)&&(ae=ae[0])),ae){yt.bindFramebuffer(tt.FRAMEBUFFER,ae);try{let we=w.textures[ne],je=we.format,dn=we.type;w.textures.length>1&&tt.readBuffer(tt.COLOR_ATTACHMENT0+ne);let be=ts(we);if(be.__formatReadable===!1){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(be.__typeReadable===!1){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=w.width-et&&_t>=0&&_t<=w.height-ct&&tt.readPixels(J,_t,et,ct,Zt.convert(je),Zt.convert(dn),Yt)}finally{let we=Dt!==null?ze.get(Dt).__webglFramebuffer:null;yt.bindFramebuffer(tt.FRAMEBUFFER,we)}}},this.readRenderTargetPixelsAsync=async function(w,J,_t,et,ct,Yt,me,ne=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ae=ze.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&me!==void 0&&(ae=ae[me],Array.isArray(ae)&&(ae=ae[0])),ae)if(J>=0&&J<=w.width-et&&_t>=0&&_t<=w.height-ct){yt.bindFramebuffer(tt.FRAMEBUFFER,ae);let we=w.textures[ne],je=we.format,dn=we.type;w.textures.length>1&&tt.readBuffer(tt.COLOR_ATTACHMENT0+ne);let be=ts(we);if(be.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(be.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let sn=tt.createBuffer();tt.bindBuffer(tt.PIXEL_PACK_BUFFER,sn),tt.bufferData(tt.PIXEL_PACK_BUFFER,Yt.byteLength,tt.STREAM_READ),tt.readPixels(J,_t,et,ct,Zt.convert(je),Zt.convert(dn),0),tt.bindBuffer(tt.PIXEL_PACK_BUFFER,null);let qn=Dt!==null?ze.get(Dt).__webglFramebuffer:null;yt.bindFramebuffer(tt.FRAMEBUFFER,qn);let Ln=tt.fenceSync(tt.SYNC_GPU_COMMANDS_COMPLETE,0);return tt.flush(),await lf(tt,Ln,4),tt.bindBuffer(tt.PIXEL_PACK_BUFFER,sn),tt.getBufferSubData(tt.PIXEL_PACK_BUFFER,0,Yt),tt.bindBuffer(tt.PIXEL_PACK_BUFFER,null),tt.deleteBuffer(sn),tt.deleteSync(Ln),Yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,J=null,_t=0){let et=Math.pow(2,-_t),ct=Math.floor(w.image.width*et),Yt=Math.floor(w.image.height*et),me=J!==null?J.x:0,ne=J!==null?J.y:0;zt.setTexture2D(w,0),tt.copyTexSubImage2D(tt.TEXTURE_2D,_t,0,0,me,ne,ct,Yt),yt.unbindTexture()},this.copyTextureToTexture=function(w,J,_t=null,et=null,ct=0,Yt=0){let me,ne,ae,we,je,dn,be,sn,qn,Ln=w.isCompressedTexture?w.mipmaps[Yt]:w.image;if(_t!==null)me=_t.max.x-_t.min.x,ne=_t.max.y-_t.min.y,ae=_t.isBox3?_t.max.z-_t.min.z:1,we=_t.min.x,je=_t.min.y,dn=_t.isBox3?_t.min.z:0;else{let _n=Math.pow(2,-ct);me=Math.floor(Ln.width*_n),ne=Math.floor(Ln.height*_n),w.isDataArrayTexture?ae=Ln.depth:w.isData3DTexture?ae=Math.floor(Ln.depth*_n):ae=1,we=0,je=0,dn=0}et!==null?(be=et.x,sn=et.y,qn=et.z):(be=0,sn=0,qn=0);let Sn=Zt.convert(J.format),ri=Zt.convert(J.type),Ce;J.isData3DTexture?(zt.setTexture3D(J,0),Ce=tt.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(zt.setTexture2DArray(J,0),Ce=tt.TEXTURE_2D_ARRAY):(zt.setTexture2D(J,0),Ce=tt.TEXTURE_2D),yt.activeTexture(tt.TEXTURE0),yt.pixelStorei(tt.UNPACK_FLIP_Y_WEBGL,J.flipY),yt.pixelStorei(tt.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),yt.pixelStorei(tt.UNPACK_ALIGNMENT,J.unpackAlignment);let fi=yt.getParameter(tt.UNPACK_ROW_LENGTH),yn=yt.getParameter(tt.UNPACK_IMAGE_HEIGHT),xi=yt.getParameter(tt.UNPACK_SKIP_PIXELS),zn=yt.getParameter(tt.UNPACK_SKIP_ROWS),us=yt.getParameter(tt.UNPACK_SKIP_IMAGES);yt.pixelStorei(tt.UNPACK_ROW_LENGTH,Ln.width),yt.pixelStorei(tt.UNPACK_IMAGE_HEIGHT,Ln.height),yt.pixelStorei(tt.UNPACK_SKIP_PIXELS,we),yt.pixelStorei(tt.UNPACK_SKIP_ROWS,je),yt.pixelStorei(tt.UNPACK_SKIP_IMAGES,dn);let ce=w.isDataArrayTexture||w.isData3DTexture,Ss=J.isDataArrayTexture||J.isData3DTexture;if(w.isDepthTexture){let _n=ze.get(w),$n=ze.get(J),Ze=ze.get(_n.__renderTarget),Fn=ze.get($n.__renderTarget);yt.bindFramebuffer(tt.READ_FRAMEBUFFER,Ze.__webglFramebuffer),yt.bindFramebuffer(tt.DRAW_FRAMEBUFFER,Fn.__webglFramebuffer);for(let wn=0;wn<ae;wn++)ce&&(tt.framebufferTextureLayer(tt.READ_FRAMEBUFFER,tt.COLOR_ATTACHMENT0,ze.get(w).__webglTexture,ct,dn+wn),tt.framebufferTextureLayer(tt.DRAW_FRAMEBUFFER,tt.COLOR_ATTACHMENT0,ze.get(J).__webglTexture,Yt,qn+wn)),tt.blitFramebuffer(we,je,we+me,je+ne,be,sn,be+me,sn+ne,tt.DEPTH_BUFFER_BIT,tt.NEAREST);yt.bindFramebuffer(tt.READ_FRAMEBUFFER,null),yt.bindFramebuffer(tt.DRAW_FRAMEBUFFER,null)}else if(ct!==0||w.isRenderTargetTexture||ze.has(w)){let _n=ze.get(w),$n=ze.get(J);yt.bindFramebuffer(tt.READ_FRAMEBUFFER,$),yt.bindFramebuffer(tt.DRAW_FRAMEBUFFER,ht);for(let Ze=0;Ze<ae;Ze++)ce?tt.framebufferTextureLayer(tt.READ_FRAMEBUFFER,tt.COLOR_ATTACHMENT0,_n.__webglTexture,ct,dn+Ze):tt.framebufferTexture2D(tt.READ_FRAMEBUFFER,tt.COLOR_ATTACHMENT0,tt.TEXTURE_2D,_n.__webglTexture,ct),Ss?tt.framebufferTextureLayer(tt.DRAW_FRAMEBUFFER,tt.COLOR_ATTACHMENT0,$n.__webglTexture,Yt,qn+Ze):tt.framebufferTexture2D(tt.DRAW_FRAMEBUFFER,tt.COLOR_ATTACHMENT0,tt.TEXTURE_2D,$n.__webglTexture,Yt),ct!==0?tt.blitFramebuffer(we,je,we+me,je+ne,be,sn,be+me,sn+ne,tt.COLOR_BUFFER_BIT,tt.NEAREST):Ss?tt.copyTexSubImage3D(Ce,Yt,be,sn,qn+Ze,we,je,me,ne):tt.copyTexSubImage2D(Ce,Yt,be,sn,we,je,me,ne);yt.bindFramebuffer(tt.READ_FRAMEBUFFER,null),yt.bindFramebuffer(tt.DRAW_FRAMEBUFFER,null)}else Ss?w.isDataTexture||w.isData3DTexture?tt.texSubImage3D(Ce,Yt,be,sn,qn,me,ne,ae,Sn,ri,Ln.data):J.isCompressedArrayTexture?tt.compressedTexSubImage3D(Ce,Yt,be,sn,qn,me,ne,ae,Sn,Ln.data):tt.texSubImage3D(Ce,Yt,be,sn,qn,me,ne,ae,Sn,ri,Ln):w.isDataTexture?tt.texSubImage2D(tt.TEXTURE_2D,Yt,be,sn,me,ne,Sn,ri,Ln.data):w.isCompressedTexture?tt.compressedTexSubImage2D(tt.TEXTURE_2D,Yt,be,sn,Ln.width,Ln.height,Sn,Ln.data):tt.texSubImage2D(tt.TEXTURE_2D,Yt,be,sn,me,ne,Sn,ri,Ln);yt.pixelStorei(tt.UNPACK_ROW_LENGTH,fi),yt.pixelStorei(tt.UNPACK_IMAGE_HEIGHT,yn),yt.pixelStorei(tt.UNPACK_SKIP_PIXELS,xi),yt.pixelStorei(tt.UNPACK_SKIP_ROWS,zn),yt.pixelStorei(tt.UNPACK_SKIP_IMAGES,us),Yt===0&&J.generateMipmaps===!0&&J.mipmapsAutoUpdate===!0&&tt.generateMipmap(Ce),yt.unbindTexture()},this.initRenderTarget=function(w){ze.get(w).__webglFramebuffer===void 0&&zt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?zt.setTextureCube(w,0):w.isData3DTexture?zt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?zt.setTexture2DArray(w,0):zt.setTexture2D(w,0),yt.unbindTexture()},this.resetState=function(){vt=0,ut=0,Dt=null,yt.reset(),se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ji}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=vn._getDrawingBufferColorSpace(t),e.unpackColorSpace=vn._getUnpackColorSpace()}};var jf={type:"change"},Su={type:"start"},tp={type:"end"},Uc=new dr,Qf=new Bi,j1=Math.cos(70*Cc.DEG2RAD),si=new X,Li=2*Math.PI,En={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Mu=1e-6,Fc=class extends fa{constructor(t,e=null){super(t,e),this.state=En.NONE,this.target=new X,this.cursor=new X,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:er.ROTATE,MIDDLE:er.DOLLY,RIGHT:er.PAN},this.touches={ONE:nr.ROTATE,TWO:nr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new X,this._lastQuaternion=new Jn,this._lastTargetPosition=new X,this._quat=new Jn().setFromUnitVectors(t.up,new X(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new tr,this._sphericalDelta=new tr,this._scale=1,this._panOffset=new X,this._rotateStart=new Ot,this._rotateEnd=new Ot,this._rotateDelta=new Ot,this._panStart=new Ot,this._panEnd=new Ot,this._panDelta=new Ot,this._dollyStart=new Ot,this._dollyEnd=new Ot,this._dollyDelta=new Ot,this._dollyDirection=new X,this._mouse=new Ot,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=tv.bind(this),this._onPointerDown=Q1.bind(this),this._onPointerUp=ev.bind(this),this._onContextMenu=lv.bind(this),this._onMouseWheel=sv.bind(this),this._onKeyDown=rv.bind(this),this._onTouchStart=ov.bind(this),this._onTouchMove=av.bind(this),this._onMouseDown=nv.bind(this),this._onMouseMove=iv.bind(this),this._interceptControlDown=cv.bind(this),this._interceptControlUp=hv.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=En.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(jf),this.update(),this.state=En.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;si.copy(e).sub(this.target),si.applyQuaternion(this._quat),this._spherical.setFromVector3(si),this.autoRotate&&this.state===En.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Li:n>Math.PI&&(n-=Li),s<-Math.PI?s+=Li:s>Math.PI&&(s-=Li),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(si.setFromSpherical(this._spherical),si.applyQuaternion(this._quatInverse),e.copy(this.target).add(si),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=si.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new X(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new X(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=si.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Uc.origin.copy(this.object.position),Uc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Uc.direction))<j1?this.object.lookAt(this.target):(Qf.setFromNormalAndCoplanarPoint(this.object.up,this.target),Uc.intersectPlane(Qf,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Mu||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Mu||this._lastTargetPosition.distanceToSquared(this.target)>Mu?(this.dispatchEvent(jf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Li/60*this.autoRotateSpeed*t:Li/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){si.setFromMatrixColumn(e,0),si.multiplyScalar(-t),this._panOffset.add(si)}_panUp(t,e){this.screenSpacePanning===!0?si.setFromMatrixColumn(e,1):(si.setFromMatrixColumn(e,0),si.crossVectors(this.object.up,si)),si.multiplyScalar(t),this._panOffset.add(si)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;si.copy(s).sub(this.target);let r=si.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Li*this._rotateDelta.x/e.clientHeight),this._rotateUp(Li*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Li*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Li*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Li*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Li*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Li*this._rotateDelta.x/e.clientHeight),this._rotateUp(Li*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Ot,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Q1(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function tv(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function ev(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(tp),this.state=En.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function nv(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case er.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=En.DOLLY;break;case er.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=En.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=En.ROTATE}break;case er.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=En.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=En.PAN}break;default:this.state=En.NONE}this.state!==En.NONE&&this.dispatchEvent(Su)}function iv(i){switch(this.state){case En.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case En.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case En.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function sv(i){this.enabled===!1||this.enableZoom===!1||this.state!==En.NONE||(i.preventDefault(),this.dispatchEvent(Su),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(tp))}function rv(i){this.enabled!==!1&&this._handleKeyDown(i)}function ov(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case nr.ROTATE:if(this.enableRotate===!1){this.state=En.NONE;break}this._handleTouchStartRotate(i),this.state=En.TOUCH_ROTATE;break;case nr.PAN:if(this.enablePan===!1){this.state=En.NONE;break}this._handleTouchStartPan(i),this.state=En.TOUCH_PAN;break;default:this.state=En.NONE}break;case 2:switch(this.touches.TWO){case nr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=En.TOUCH_DOLLY_PAN;break;case nr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=En.TOUCH_DOLLY_ROTATE;break;default:this.state=En.NONE}break;default:this.state=En.NONE}this.state!==En.NONE&&this.dispatchEvent(Su)}function av(i){switch(this._trackPointer(i),this.state){case En.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case En.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case En.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case En.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=En.NONE}}function lv(i){this.enabled!==!1&&i.preventDefault()}function cv(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function hv(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Qi(i,t=Math.PI/3){let e=i.index?i.toNonIndexed():i,n=e.attributes.position,s=n.count,r;if(n.isBufferAttribute===!0&&n.itemSize===3&&n.normalized===!1)r=n.array;else{r=new Float64Array(s*3);for(let M=0;M<s;M++)r[3*M+0]=n.getX(M),r[3*M+1]=n.getY(M),r[3*M+2]=n.getZ(M)}let o=Math.cos(t),a=(1+1e-10)*100,l=s/3,c=new Float64Array(l*3);for(let M=0;M<l;M++){let O=9*M,D=r[O+0],v=r[O+1],R=r[O+2],j=r[O+3],V=r[O+4],Q=r[O+5],it=r[O+6],gt=r[O+7],$=r[O+8],ht=it-j,vt=gt-V,ut=$-Q,Dt=D-j,dt=v-V,Tt=R-Q,Ct=vt*Tt-ut*dt,ve=ut*Dt-ht*Tt,Fe=ht*dt-vt*Dt,St=1/(Math.sqrt(Ct*Ct+ve*ve+Fe*Fe)||1);c[3*M+0]=Ct*St,c[3*M+1]=ve*St,c[3*M+2]=Fe*St}let h=new Int32Array(s),f=new Float64Array(s*3),u=1;for(;u<s*2;)u<<=1;let d=u-1,y=new Int32Array(u),A=0;for(let M=0;M<s;M++){let O=3*M,D=Math.trunc(r[O+0]*a),v=Math.trunc(r[O+1]*a),R=Math.trunc(r[O+2]*a),j=(Math.imul(D,73856093)^Math.imul(v,19349663)^Math.imul(R,83492791))&d;for(;;){let V=y[j];if(V===0){let it=3*A;f[it+0]=D,f[it+1]=v,f[it+2]=R,y[j]=A+1,h[M]=A++;break}let Q=3*(V-1);if(f[Q+0]===D&&f[Q+1]===v&&f[Q+2]===R){h[M]=V-1;break}j=j+1&d}}let p=new Int32Array(A+1);for(let M=0;M<s;M++)p[h[M]+1]++;for(let M=0;M<A;M++)p[M+1]+=p[M];let m=new Int32Array(s),S=p.slice(0,A);for(let M=0;M<l;M++){let O=3*M;m[S[h[O+0]]++]=M,m[S[h[O+1]]++]=M,m[S[h[O+2]]++]=M}let I=new Float32Array(s*3);for(let M=0;M<l;M++){let O=3*M,D=c[O+0],v=c[O+1],R=c[O+2];for(let j=0;j<3;j++){let V=O+j,Q=h[V],it=0,gt=0,$=0;for(let vt=p[Q],ut=p[Q+1];vt<ut;vt++){let Dt=3*m[vt],dt=c[Dt+0],Tt=c[Dt+1],Ct=c[Dt+2];D*dt+v*Tt+R*Ct>o&&(it+=dt,gt+=Tt,$+=Ct)}let ht=1/(Math.sqrt(it*it+gt*gt+$*$)||1);I[3*V+0]=it*ht,I[3*V+1]=gt*ht,I[3*V+2]=$*ht}}return e.setAttribute("normal",new Zn(I,3,!1)),e}var Us=document.getElementById("stage"),ep=document.getElementById("msg"),np={r0:["\u4E0B\u306E\u5E83\u3055",3.2,2.4,4],rw:["\u304F\u3073\u308C\u306E\u7D30\u3055",2.8,1.8,3.6],hw:["\u304F\u3073\u308C\u306E\u9AD8\u3055",.7,.3,3],rt:["\u4E0A\u306E\u5E83\u3055",3.8,2.6,5],f1:["1.5\u968E\u306E\u9AD8\u3055",2.2,1.4,3.2],f2:["2\u968E\u306E\u9AD8\u3055",4.2,2.4,5.5],h:["\u88CF\u30C6\u30E9\u30B9\u306E\u9AD8\u3055",5.2,3.2,7],sw:["\u968E\u6BB5\u306E\u5E83\u3055",.9,.4,1.2,.02],sd:["\u968E\u6BB5\u306E\u5965\u884C\u304D",.31,.17,.39,.02],rp:["\u5186\u3044\u53F0\u306E\u5E83\u3055",1.7,1,2],ht:["\u9418\u697C\u306E\u9AD8\u3055",6.6,3.5,7.5]},Re={},uv=()=>{for(let i in np)Re[i]=np[i][1]};uv();try{let Tt=function(g,_,x,E,T,N){let W=_.elements,B=Math.floor(J(W[12]*7.3,W[13]*5.1,W[14]*9.7)*64),H=g[0]==="w",q=ht[H?"wood":g](B).map((L,F)=>F<2?L+(F&&H?.003:0)+.0015:L-(F===3&&H?.008:.003));return H?(q[0]=J(W[14],W[12],3),q[2]=Math.max(x,E,T)/3.4):g==="stone"&&B%2&&(q[0]+=q[2],q[2]*=-1),N&&(q[1]+=q[3],q[3]*=-1),[q,g==="slate"?1:g==="wood"?2:g==="woodx"?3:0]},In=function(g,_,x,E,T,N=0,W=0){let B=x-_>=360,H=Math.max(2,Math.ceil((x-_)/4)),q=[E,...g===yt&&Re.hw>E+.01&&Re.hw<T-.01?[Re.hw]:[],T],L=[],F=(...P)=>{for(let G of P)L.push(...G)},k=P=>[N,P,W],U=(P,G)=>{let[Z,nt]=Ft(g(P),_+(x-_)*G/H);return[N+Z,P,W+nt]};for(let P=0;P<H;P++){for(let G=0;G<q.length-1;G++){let[Z,nt]=[q[G],q[G+1]];F(U(Z,P),U(Z,P+1),U(nt,P+1),U(Z,P),U(nt,P+1),U(nt,P))}F(k(T),U(T,P),U(T,P+1)),F(k(E),U(E,P+1),U(E,P))}if(!B)for(let P=0;P<q.length-1;P++){let[G,Z]=[q[P],q[P+1]];F(k(G),U(G,0),U(Z,0),k(G),U(Z,0),k(Z)),F(k(G),U(Z,H),U(G,H),k(G),k(Z),U(Z,H))}let Y=new gn;return Y.setAttribute("position",new Te(L,3)),Y.computeVertexNormals(),Qi(Y,.35)},ze=function(g,_,x,E,T,N=96){let W=[],B=(q,L)=>{let F=q%N*360/N,[k,U]=Ft(g(F),F);return[_+k,L,x+U]};for(let q=0;q<N;q++){let L=B(q,E),F=B(q+1,E),k=B(q+1,T),U=B(q,T);W.push(...L,...F,...k,...L,...k,...U,_,T,x,...U,...k,_,E,x,...F,...L)}let H=new gn;return H.setAttribute("position",new Te(W,3)),H.computeVertexNormals(),Qi(H,.35)},Gt=function(g,_,x,E,T,N){let W=new gs(1,1,1,4,1),B=W.attributes.position,H=at(1,1,1),q=H.attributes.position;for(let L=0;L<q.count;L++){let F=q.getY(L)>0;q.setXYZ(L,q.getX(L)*(F?x:g),F?N:T,q.getZ(L)*(F?E:_))}return W.dispose(),H.computeVertexNormals(),H},Rt=function(g,_,x,E){let T=[-g/2,x,_/2],N=[g/2,x,_/2],W=[0,x+E,_/2],B=[-g/2,x,-_/2],H=[g/2,x,-_/2],q=[0,x+E,-_/2],L=[T,N,W,H,B,q,T,W,q,T,q,B,N,H,q,N,q,W,T,B,H,T,H,N].flat(),F=new gn;return F.setAttribute("position",new Te(L,3)),F.computeVertexNormals(),F},bt=function(g,_,x,E,T,N,W,B,H=0,q=0){for(let L of W.r)zt(g,oe(new aa(x,L[1],6,B*Math.max(3,Math.ceil((T-E)/B/4)),(T-E)*ot),B,F=>[x+E,L[0]*9+g,F*3.7+1]),_===te?$e:_,F=>{F.rotation.set(-Math.PI/2,0,(E-90)*ot),F.position.set(H,N+L[0],q)});for(let L=0;L<=B;L++){let F=E+(T-E)*L/B,[k,U]=Ft(x,F);wt(g,H+k,N,q+U,F,W)}},Zt=function(g,_,x,E,T){let N=Math.max(3,Math.ceil((E-x)/2.5)),W=g.length,B=[],H=(F,k)=>{let U=x+(E-x)*F/N,[Y,P]=g[k%W],G=.005*et(U*.35+k*3,P*9,_),[Z,nt]=Ft(_+Y+G,U);return[Z,T+P+G,nt]},q=F=>{let[k,U]=Ft(_,x+(E-x)*F/N);return[k,T+g.reduce((Y,P)=>Y+P[1],0)/W,U]};for(let F=0;F<W;F++){for(let k=0;k<N;k++)B.push(...H(k,F),...H(k+1,F),...H(k+1,F+1),...H(k,F),...H(k+1,F+1),...H(k,F+1));B.push(...q(0),...H(0,F),...H(0,F+1),...q(N),...H(N,F+1),...H(N,F))}let L=new gn;return L.setAttribute("position",new Te(B,3)),L.computeVertexNormals(),Qi(L,.45)},se=function(g,_,x,E,T){let N=_*(E-x)*ot,W=Math.max(2,Math.round(N/1.28)),B=(E-x)/W,H=Math.SQRT2,q=P=>{let G=b(P.map(([Z,nt])=>[Z*H,nt]),4);return G.rotateY(Math.PI/4),G},L=(P,G)=>{let Z=new Ds(P,ee,G.length);G.forEach((nt,rt)=>Z.setMatrixAt(rt,nt)),Z.castShadow=Z.receiveShadow=!0,Z.userData.kit=1,Z.frustumCulled=!1,tt[g-1].add(Z)},F=(P,G=1)=>{let[Z,nt]=Ft(_,P);return ce([Z,T,nt],[0,P*ot]).multiply(new Ne().makeScale(G,1,G))},k=[],U=[],Y=.09/_/ot;for(let P=0;P<=W;P++)k.push(F(x+B*P));for(let P=0;P<W;P++){let G=x+B*P+Y,Z=x+B*(P+1)-Y,nt=Math.max(2,Math.round(_*(Z-G)*ot/.235));zt(g,Zt([[-.105,-.02],[.105,-.02],[.105,.08],[.082,.11],[-.082,.11],[-.105,.08]],_,G,Z,T),ee),zt(g,Zt([[-.078,.52],[.078,.52],[.082,.55],[.112,.565],[.112,.605],[.088,.63],[-.088,.63],[-.112,.605],[-.112,.565],[-.082,.55]],_,G,Z,T),ee);for(let rt=0;rt<nt;rt++){let lt=G+(Z-G)*(rt+.5)/nt;U.push(F(lt,1+.05*(J(lt,P,rt)-.5)))}}L(q([[0,-.02],[.128,-.02],[.128,.1],[.104,.125],[.104,.6],[.118,.615],[.118,.638],[.142,.655],[.142,.705],[.118,.73],[0,.742]]),k),L(z([[0,.1],[.06,.1],[.06,.135],[.04,.148],[.036,.162],[.052,.19],[.069,.235],[.067,.285],[.048,.345],[.032,.395],[.03,.43],[.045,.442],[.045,.458],[.033,.468],[.058,.485],[.058,.53],[0,.53]],14),U),L(z([[0,.72],[.062,.72],[.062,.745],[.036,.758],[.036,.772],...[...Array(9)].map((P,G)=>{let Z=(-62+152*G/8)*ot;return[Math.max(0,.096*Math.cos(Z)),.858+.096*Math.sin(Z)]})],18),[k[0],k[W]])},jn=function(g,_,x){let E=Math.min(.03,Math.min(g,_,x)*.24),T=g/2,N=_/2,W=x/2,B=[],H=(P,G,Z,nt)=>[[P*(nt===0?T:T-E),G*(nt===1?N:N-E),Z*(nt===2?W:W-E)]][0],q=(...P)=>{let G=new X(...P[1]).sub(new X(...P[0])).cross(new X(...P[2]).sub(new X(...P[0]))),Z=[0,1,2].map(nt=>P[0][nt]+P[1][nt]+P[2][nt]);G.x*Z[0]+G.y*Z[1]+G.z*Z[2]<0&&([P[1],P[2]]=[P[2],P[1]]),B.push(...P.flat())},L=(P,G,Z,nt)=>{q(P,G,Z),q(P,Z,nt)};for(let P of[1,-1]){L(H(P,-1,-1,0),H(P,1,-1,0),H(P,1,1,0),H(P,-1,1,0)),L(H(-1,P,-1,1),H(1,P,-1,1),H(1,P,1,1),H(-1,P,1,1)),L(H(-1,-1,P,2),H(1,-1,P,2),H(1,1,P,2),H(-1,1,P,2));for(let G of[1,-1]){L(H(P,G,-1,0),H(P,G,1,0),H(P,G,1,1),H(P,G,-1,1)),L(H(P,-1,G,0),H(P,1,G,0),H(P,1,G,2),H(P,-1,G,2)),L(H(-1,P,G,1),H(1,P,G,1),H(1,P,G,2),H(-1,P,G,2));for(let Z of[1,-1])q(H(P,G,Z,0),H(P,G,Z,1),H(P,G,Z,2))}}let F=[],k=Math.min(g,_,x)>.09?.013:.005,U=g*7+_*13+x*3;for(let P=0;P<B.length;P+=9){let G=[0,3,6].map(lt=>B.slice(P+lt,P+lt+3)),Z=new X(...G[1]).sub(new X(...G[0])).cross(new X(...G[2]).sub(new X(...G[0]))),nt=[Math.abs(Z.x),Math.abs(Z.y),Math.abs(Z.z)],rt=nt.indexOf(Math.max(...nt));for(let lt of G){let It=lt[0]/g+.5,Nt=lt[1]/_+.5,kt=lt[2]/x+.5;F.push(...rt===2?[It,Nt]:rt===0?[kt,Nt]:[It,kt])}}for(let P=0;P<B.length;P+=3){let[G,Z,nt]=B.slice(P,P+3);for(let rt=0;rt<3;rt++)B[P+rt]+=k*et(G*3.1+U+rt*5,Z*3.1+rt*3,nt*3.1+U)}let Y=new gn;return Y.setAttribute("position",new Te(B,3)),Y.setAttribute("uv",new Te(F,2)),Y.computeVertexNormals(),Y},bi=function(g,_,x,E,T,N,W,B){if(Et){C(),C();return}let H=Vi(_,.12),q=Vi(x,.05),L=Vi(E,.12),F=[H,q,L].map(lt=>lt.toFixed(2)).join("_"),k=g+"|"+F;Pe.has(F)||Pe.set(F,jn(H,q,L)),Ht.has(k)||Ht.set(k,{l:g,key:F,m:[],c:[],t:[],k:[]});let U=new Ne().compose(new X(...T),xo.setFromEuler(Aa.set(N[0],N[1],N[2]||0,"YXZ")),new X(_/H,x/q,E/L));B&&U.premultiply(B);let Y=Ht.get(k),[P,G]=Tt(vt,U,_,x,E,ut);Y.t.push(...P),Y.k.push(K||G),Y.m.push(U);let Z=C(-.03,.03),nt=C(-.035,.035),rt=U.elements;Y.c.push(vt[0]==="w"?Ms(Fs||Er[W]||"beam",rt[12],rt[13],rt[14]).offsetHSL(0,Z*.6,nt*.6):new Me(W).offsetHSL(0,Z,nt))},wr=function(g,_,x,E,T,N,W=1){let B=_.map(rt=>new X(...rt)),H=new X(...T),q=B.length,L=B.map((rt,lt)=>{let It=B[Math.min(q-1,lt+1)].clone().sub(B[Math.max(0,lt-1)]).normalize(),Nt=new X().crossVectors(H,It).normalize(),kt=new X().crossVectors(It,Nt).normalize(),Vt=(1+.05*Math.sin(lt*2.1+x*40))*(1+(W-1)*lt/(q-1)),_e=1+(W-1)*lt/(q-1);return[[-1,-1],[1,-1],[1,1],[-1,1]].map(([Je,Ae])=>rt.clone().addScaledVector(Nt,Je*x/2*Vt).addScaledVector(kt,Ae*E/2*_e))}),F=[],k=[],U=(rt,lt,It,Nt,kt,Vt)=>{for(let _e of[rt,lt,It,rt,It,Nt])F.push(_e.x,_e.y,_e.z);k.push(0,kt,1,kt,1,Vt,0,kt,1,Vt,0,Vt)};for(let rt=0;rt<q-1;rt++)for(let lt=0;lt<4;lt++){let It=(lt+1)%4;U(L[rt][lt],L[rt][It],L[rt+1][It],L[rt+1][lt],rt/(q-1),(rt+1)/(q-1))}U(L[0][3],L[0][2],L[0][1],L[0][0],0,.05),U(L[q-1][0],L[q-1][1],L[q-1][2],L[q-1][3],0,.05);let Y=new gn,P=F.length/3,G=B.slice(1).reduce((rt,lt,It)=>rt+lt.distanceTo(B[It]),0),Z=Math.floor(J(_[0][0]*3,_[0][1],_[0][2]*5)*4),nt=new Float32Array(P*4);for(let rt=0;rt<P;rt++)nt.set([J(_[0][0],_[0][1],_[0][2]),1-(.375+.0625*(Z+1))+.004,G/3.4,.0545],rt*4);return Y.setAttribute("position",new Te(F,3)),Y.setAttribute("uv",new Te(k,2)),Y.setAttribute("aT",new Zn(nt,4)),Y.setAttribute("aK",new Zn(new Float32Array(P).fill(2),1)),Y.computeVertexNormals(),zt(g,Y,Ca(!N||Er[N]?"#"+Ms(N?N==="#7a4a2c"?"beam":Er[N]:"brace",_[0][0],_[0][1],_[0][2]).getHexString():N))},Tr=function(g,_,x,E,T,N,{cx:W=0,cz:B=0,red:H=.17,ch:q=Re.f1/7,hide:L,n0:F}={}){let k=typeof N=="function"?N:()=>N,U=typeof N=="function"?Re.h:N,Y=F||Math.max(1,Math.round((U-T)/q)),P=(U-T)/Y;for(let G=0;G<Y;G++){let Z=T+G*P,nt=_(Z+P/2),rt=nt*(E-x)*ot,lt=[],It=0;for(E-x<359;It<rt-.22;){let Vt=Oe(Sr);lt.push(Vt),It+=Vt}let Nt=rt/It,kt=0;for(let Vt of lt){let _e=Vt*Nt,Je=x+(kt+_e/2)/nt/ot;kt+=_e;let Ae=Math.min(P,k(Je)-Z);if(Ae<.07||L&&L(Je,Z,Ae))continue;let Ge=Z+Ae/2,rn=_(Ge),Tn=(_(Z+Ae)-_(Z))/Ae,Di=C(-.012,.028),[Kn,Bt]=Ft(rn-.055+Di,Je);bi(g,_e-.022,Ae-.02,.19,[W+Kn,Ge,B+Bt],[Math.atan(Tn)+C(-.014,.014),Je*ot+C(-.016,.016),C(-.01,.01)],Wi(H))}}},ts=function(g,_,x,E,T,N,W,B,{cx:H=0,cz:q=0,red:L=.14,hide:F}={}){let k=Math.max(1,Math.round(_*(E-x)*ot/B));for(let U=0;U<k;U++){let Y=x+(E-x)*(U+.5)/k,[P,G]=Ft(_-W/2,Y);F&&F(H+P,q+G)||bi(g,2*_*Math.tan((E-x)*ot/k/2)*.985-.016,N,W+C(-.02,.03),[H+P*(1+C(-.004,.006)),T+N/2+C(-.006,.008),q+G],[C(-.012,.012),Y*ot+C(-.012,.012),C(-.01,.01)],Wi(L))}},ct=function(g){let E=[],T=q=>{for(let L=0;L<g.length-1;L++)if(q<=g[L+1][1]+1e-6){let[F,k]=[g[L],g[L+1]];return F[0]+(k[0]-F[0])*(q-F[1])/(k[1]-F[1])}return g.at(-1)[0]},N=g[0][1],W=g.at(-1)[1],B=(q,L)=>{L%=96;let F=N+(W-N)*q/30,k=L/96*Math.PI*2,U=Math.cos(k),Y=Math.sin(k),P=q===30?.2:1,G=T(F),[Z,nt,rt]=ne(G*U,F,G*Y),lt=G+P*(.1*et(U*1.4+5,F*1.1,Y*1.4)+(.17+.22*rt)*ae(0,.52,nt)-.12+.03*et(G*U*4,F*4,G*Y*4));return[lt*U,F,lt*Y]};for(let q=0;q<96;q++){for(let L=0;L<30;L++){let F=B(L,q),k=B(L,q+1),U=B(L+1,q+1),Y=B(L+1,q);E.push(...F,...U,...k,...F,...Y,...U)}E.push(0,N,0,...B(0,q),...B(0,q+1),0,W,0,...B(30,q+1),...B(30,q))}let H=new gn;return H.setAttribute("position",new Te(E,3)),H.computeVertexNormals(),Qi(H,.4)},je=function(g){let _=Re.h/5.2,x=E=>{if(E=(E%360+360)%360,E<we[0][0]||E>we.at(-1)[0])return-1;for(let T=0;T<we.length-1;T++)if(E<=we[T+1][0]){let[N,W]=[we[T],we[T+1]];return N[1]+(W[1]-N[1])*_t((E-N[0])/(W[0]-N[0]))}return-1};Yt=(E,T)=>{let N=Math.sin(E*ot)*3,W=Math.cos(E*ot)*3;return Math.min(x(E)*_,g(E)-.42)-T+.42*et(N*.95+4,T*1.25,W*.95)+.2*et(N*2.6,T*2.4+3,W*2.6)},me=(E,T)=>{let N=Yt(E,T);if(N<-.16)return 0;let W=Math.sin(E*ot)*3.2,B=Math.cos(E*ot)*3.2,H=ae(-.05,.42,N),[q,L,F]=ne(W,T,B);return Math.max(0,H*(-.02+(.14+.24*F)*ae(0,.34,L)+.08*et(W*.8+5,T*.9,B*.8)+.035*et(W*4,T*4,B*4)))}},dn=function(g,_,x=0,E=360){let T=E-x>=360,N=Math.round((E-x)/2.1),W=Math.max(4,Math.round((_-g)/.13)),B=[],H=(L,F)=>{let k=g+(_-g)*F/W,U=x+(E-x)*(T?L%N:L)/N,Y=Yt(U,k),P=ae(-.1,.4,Y),[G,Z]=Ft(yt(k)-.24*(1-P)+me(U,k)+.035*P,U);return[G,k,Z]};for(let L=0;L<N;L++){for(let F=0;F<W;F++){let k=H(L,F),U=H(L+1,F),Y=H(L+1,F+1),P=H(L,F+1);F%2?B.push(...k,...U,...Y,...k,...Y,...P):B.push(...k,...U,...P,...U,...Y,...P)}B.push(0,_,0,...H(L,W),...H(L+1,W),0,g,0,...H(L+1,0),...H(L,0))}if(!T)for(let[L,F]of[[0,1],[N,-1]])for(let k=0;k<W;k++){let U=g+(_-g)*k/W,Y=g+(_-g)*(k+1)/W,P=[0,U,0],G=[0,Y,0],Z=H(L,k),nt=H(L,k+1);F>0?B.push(...P,...Z,...nt,...P,...nt,...G):B.push(...P,...nt,...Z,...P,...G,...nt)}let q=new gn;return q.setAttribute("position",new Te(B,3)),q.computeVertexNormals(),Qi(q,.4)},qn=function(g,_,x,E,T,N,W,B){let H=sn[g]||(sn[g]={v:[],u:[],c:[],t:[]}),q=new Me(B).offsetHSL(0,C(-.03,.03),C(-.035,.035)),L=Math.max(1,Math.ceil((x-_)/5)),F=.011,k=ht.stone(Math.floor(J(_,E,N)*64)).map((Z,nt)=>nt<2?Z+.0015:Z-.003),U=(E+T)/2,Y=[[E+F,0,0],[T-F,0,0],[T-F,W-.03,0],[T-F-.03,W,.03],[E+F+.03,W,.03],[E+F,W-.03,0]],P=(Z,nt,rt=0)=>{let[lt,It,Nt]=Y[nt],kt=(F+Nt)/lt/ot,Vt=_+kt+(x-_-2*kt)*Z/L,[_e,Je]=Ft(lt,Vt);return[_e,N-W+It,Je,rt===2?(lt-E)/(T-E):Z/L,rt?It/W:(lt-E)/(T-E)]},G=(...Z)=>{for(let[nt,rt,lt,It,Nt]of Z)H.v.push(nt,rt,lt),H.u.push(It,Nt),H.c.push(q.r,q.g,q.b),H.t.push(...k)};for(let Z=0;Z<L;Z++)for(let nt=0;nt<6;nt++){let rt=(nt+1)%6,lt=nt===3?0:1;G(P(Z,nt,lt),P(Z+1,nt,lt),P(Z+1,rt,lt),P(Z,nt,lt),P(Z+1,rt,lt),P(Z,rt,lt))}for(let Z=1;Z<5;Z++)G(P(0,0,2),P(0,Z,2),P(0,Z+1,2)),G(P(L,0,2),P(L,Z+1,2),P(L,Z,2))},Ln=function(){for(let g in sn){let _=sn[g],x=new gn,E=_.v.length/3;x.setAttribute("position",new Te(_.v,3)),x.setAttribute("uv",new Te(_.u,2)),x.setAttribute("color",new Te(_.c,3)),x.setAttribute("aT",new Te(_.t,4)),x.setAttribute("aK",new Te(new Float32Array(E),1)),x.computeVertexNormals(),zt(+g,x,be)}sn={}},ri=function(g,_,x,E){Sn=[];let T=.52,N=[];for(let q=-9;q<10;q++)for(let L=-9;L<10;L++)N.push([(q+(L&1)*.5+C(-.26,.26))*T,(L*.87+C(-.24,.24))*T]);let W=[],B=[];for(let q of N){if(Math.hypot(...q)>_+.4)continue;let L=[...Array(26)].map((Z,nt)=>Ft(_,nt*360/26));for(let Z of N){let nt=Z[0]-q[0],rt=Z[1]-q[1],lt=Math.hypot(nt,rt);if(!lt||lt>1.7)continue;let It=nt/lt,Nt=rt/lt,kt=(q[0]+Z[0])/2*It+(q[1]+Z[1])/2*Nt-.02,Vt=[];for(let _e=0;_e<L.length;_e++){let Je=L[_e],Ae=L[(_e+1)%L.length],Ge=Je[0]*It+Je[1]*Nt-kt,rn=Ae[0]*It+Ae[1]*Nt-kt;if(Ge<=0&&Vt.push(Je),Ge*rn<0){let Tn=Ge/(Ge-rn);Vt.push([Je[0]+(Ae[0]-Je[0])*Tn,Je[1]+(Ae[1]-Je[1])*Tn])}}if(L=Vt,L.length<3)break}if(L.length<3)continue;let F=[L.reduce((Z,nt)=>Z+nt[0],0)/L.length,L.reduce((Z,nt)=>Z+nt[1],0)/L.length];if(!E(...F))continue;for(let Z=0;Z<L.length;Z++){let nt=L[Z],rt=L[(Z+1)%L.length],lt=Math.hypot(rt[0]-nt[0],rt[1]-nt[1]);if(lt<.02)continue;let It=(rt[1]-nt[1])/lt,Nt=-(rt[0]-nt[0])/lt,kt=(nt[0]+rt[0])/2,Vt=(nt[1]+rt[1])/2,_e=(kt-F[0])*It+(Vt-F[1])*Nt<0?-1:1,Je=Math.hypot(kt,Vt)>_-.03?-.012:.02,Ae=[nt[0]+It*_e*Je,nt[1]+Nt*_e*Je],Ge=[rt[0]+It*_e*Je,rt[1]+Nt*_e*Je],rn=[(Ae[0]+Ge[0])/2,(Ae[1]+Ge[1])/2];Sn.some(Tn=>Math.hypot(Tn.M[0]-rn[0],Tn.M[1]-rn[1])<.035)||Sn.push({A:Ae,B:Ge,M:rn,L:lt})}let k=x+.045+C(-.012,.012),U=Z=>{Y.multiplyScalar(1.32),Z(),Y.multiplyScalar(1/1.32)},Y=new Me(Oe(vo)).offsetHSL(0,0,C(-.03,.03)),P=(...Z)=>{for(let nt of Z)W.push(...nt),B.push(Y.r,Y.g,Y.b)},G=(Z,nt)=>[F[0]+(Z[0]-F[0])*nt,F[1]+(Z[1]-F[1])*nt];for(let Z=0;Z<L.length;Z++){let nt=L[Z],rt=L[(Z+1)%L.length],lt=G(nt,.93),It=G(rt,.93);Math.hypot(nt[0]-rt[0],nt[1]-rt[1])<1e-4||(P([F[0],k,F[1]],[lt[0],k,lt[1]],[It[0],k,It[1]]),U(()=>{P([lt[0],k,lt[1]],[nt[0],k-.02,nt[1]],[rt[0],k-.02,rt[1]]),P([lt[0],k,lt[1]],[rt[0],k-.02,rt[1]],[It[0],k,It[1]])}),P([nt[0],k-.02,nt[1]],[nt[0],x-.05,nt[1]],[rt[0],x-.05,rt[1]]),P([nt[0],k-.02,nt[1]],[rt[0],x-.05,rt[1]],[rt[0],k-.02,rt[1]]))}}let H=new gn;H.setAttribute("position",new Te(W,3)),H.setAttribute("color",new Te(B,3)),H.computeVertexNormals(),zt(g,H,Ce)},fi=function(){for(let g of Ht.values()){let _=Pe.get(g.key),x=new gn;for(let T in _.attributes)x.setAttribute(T,_.attributes[T].clone());x.setAttribute("aT",new Pi(new Float32Array(g.t),4)),x.setAttribute("aK",new Pi(new Float32Array(g.k),1));let E=new Ds(x,tn,g.m.length);g.m.forEach((T,N)=>{E.setMatrixAt(N,T),E.setColorAt(N,g.c[N])}),E.castShadow=E.receiveShadow=!0,E.userData.kit=1,E.frustumCulled=!1,tt[g.l-1].add(E)}},xi=function(g,_,x,E,T=5,N=.72){let W=[],B=q=>{let L=q/T,F=Math.sin(Math.PI*Math.min(1,Math.pow(L,N)))*_/2*(L<1?1:0),k=g*L,U=E*L*L;return q===0||q===T?[[0,U,k]]:[[-F,U+x*.35,k],[0,U,k],[F,U+x*.35,k],[0,U-x,k]]};for(let q=0;q<T;q++){let L=B(q),F=B(q+1);for(let k=0;k<4;k++){let U=(k+1)%4;L.length===1?W.push(...L[0],...F[k],...F[U]):F.length===1?W.push(...L[U],...L[k],...F[0]):W.push(...L[k],...F[k],...F[U],...L[k],...F[U],...L[U])}}let H=new gn;return H.setAttribute("position",new Te(W,3)),H.computeVertexNormals(),H},zc=function(g,_,x,E,T,N,W){let B=new ei;B.position.set(_,x,E),B.scale.setScalar(T),tt[g-1].add(B),zt(B,b(sp,24),ip),zt(B,b([[0,.34],[.268,.34],[.268,.375],[.15,.4],[0,.41]],24),Pa),W(g,ce([_,x,E],[0,N*ot],T).multiply(ce([0,.39,0],[0,0]))),rp(g,_,x,E,.24*T,.24*T,N)},Eu=function(g,_,x,E,T,N,W){let B=new ei;B.position.set(_,x,E),B.rotation.y=N*ot,tt[g-1].add(B);let H=ce([_,x,E],[0,N*ot]);zt(B,at(T-.02,.36,.5),Bc,k=>k.position.y=.18);for(let k of[-1,1])zt(B,at(T+.08,.1,.07),Bc,U=>U.position.set(0,.37,k*.255)),zt(B,at(.07,.1,.44),Bc,U=>U.position.set(k*(T/2+.005),.37,0));zt(B,at(T-.1,.05,.42),Pa,k=>k.position.y=.375);let q=Math.max(3,Math.round(T/.27));for(let k of[-1,1])for(let U=0;U<q;U++)Ze(g,"leaf",H.clone().multiply(ce([(U-(q-1)/2)*(T-.22)/(q-1),.42,k*.12],[0,k>0?0:Math.PI])).multiply(ce([0,0,0],[-16*ot,0],.72)),Fn[0]);let L=.19,F=Math.floor((T-.12)/L);for(let[k,U]of[[-1,0],[0,1],[1,0]]){let Y=F-U;for(let P=0;P<Y;P++){let G=(P-(Y-1)/2)*L,Z=k*.15,nt=.62-.35*(G/T)**2-1.2*Z*Z;Ze(g,"stem",H.clone().multiply(ce([G,.4,Z],[0,0],[.8,nt-.4,.8])),"#6f8a35");let rt=W[(Math.abs(2*P-(Y-1))/2|0)%2^(k!==0?1:0)];Ar(g,H.clone().multiply(ce([G,nt,Z],[k*.42,0,-G*.7])),rt[0],rt[1])}}},ap=function(g){if(Hc[g])return Hc[g];let _=window.TREES[g],x=_.v,E=_.f,T=new gn,N=new Float32Array(x.length);for(let G=0;G<x.length;G++)N[G]=x[G]*3.4/32767;T.setAttribute("position",new Zn(N,3)),T.setIndex(new Zn(E,1)),T.computeVertexNormals();let W=T.toNonIndexed(),B=W.attributes.position,H=W.attributes.normal,q=new Float32Array(B.count*3),[L,F,k]=op[g].map(G=>new Me(G)),U=new Me("#6a523d"),Y=new Me("#9b7e5c"),P=new Me;for(let G=0;G<B.count;G++){let Z=B.getX(G),nt=B.getY(G),rt=B.getZ(G),lt=H.getY(G),It=et(Z*2.3+4,nt*2.3,rt*2.3)*.18;if(G<_.leaf*3){let Nt=Math.max(0,Math.min(1,.5+.42*lt+It+(nt/_.h-.6)*.35));P.copy(L).multiplyScalar(.5).lerp(F,Math.max(0,Nt-.35)*(g==="willow"?.3:.45));let kt=lp[g];B.setXYZ(G,Z-H.getX(G)*kt,nt-lt*kt,rt-H.getZ(G)*kt)}else P.copy(U).lerp(Y,Math.max(0,Math.min(1,.45+.3*lt+It*1.6)));P.toArray(q,G*3)}return W.setAttribute("color",new Zn(q,3)),W.userData.keep=1,T.dispose(),Hc[g]=W},Vc=function(g,_,x,E,T,N,W,B,H){dt(()=>{pe=H;let q=[],L=[],F=new Me("#66503b"),k=new Me("#947757"),U=(G,Z,nt)=>new X(G,Z,nt),Y=U(0,1,0);for(let G=0;G<W;G++){let Z=(360*G/W+C(-16,16))*ot,nt=C(-.35,.35),rt=N*C(.78,1.12),lt=T*C(.34,.46),It=6,Nt=Ae=>{let Ge=Ae/It,rn=T*.55+(rt-T*.55)*Ge,Tn=Z+nt*Ge*Ge;return U(_+Math.sin(Tn)*rn,x+T*.95*Math.pow(1-Ge,2.1)-.03*Ge*Ge+.012*Math.sin(Ge*9+G),E+Math.cos(Tn)*rn)},kt=[];for(let Ae=0;Ae<=It;Ae++){let Ge=Nt(Ae),rn=Nt(Math.min(It,Ae+1)).sub(Nt(Math.max(0,Ae-1))).normalize(),Tn=U().crossVectors(rn,Y).normalize(),Di=U().crossVectors(Tn,rn),Kn=lt*(1-.8*Ae/It);kt.push([...Array(6)].map((Bt,mt)=>{let Lt=mt*Math.PI/3;return Ge.clone().addScaledVector(Tn,Math.cos(Lt)*Kn).addScaledVector(Di,Math.sin(Lt)*Kn*.8)}))}let Vt=(...Ae)=>{for(let Ge of Ae){q.push(Ge.x,Ge.y,Ge.z);let rn=F.clone().lerp(k,Math.max(0,Math.min(1,(Ge.y-x)/(T*1.2)+.35)));L.push(rn.r,rn.g,rn.b)}};for(let Ae=0;Ae<It;Ae++)for(let Ge=0;Ge<6;Ge++){let rn=(Ge+1)%6;Vt(kt[Ae][Ge],kt[Ae+1][Ge],kt[Ae+1][rn]),Vt(kt[Ae][Ge],kt[Ae+1][rn],kt[Ae][rn])}let _e=Nt(0),Je=Nt(It);for(let Ae=0;Ae<6;Ae++){let Ge=(Ae+1)%6;Vt(_e,kt[0][Ae],kt[0][Ge]),Vt(Je,kt[It][Ge],kt[It][Ae])}}let P=new gn;P.setAttribute("position",new Te(q,3)),P.setAttribute("color",new Te(L,3)),P.computeVertexNormals(),zt(g,Qi(P,.7),Tu);for(let G=0;G<46;G++){let Z=C(0,360)*ot,nt=T*.7+(N*1.05-T*.7)*Math.pow(C(),.8),rt=_+Math.sin(Z)*nt,lt=E+Math.cos(Z)*nt,It=C(.026,.052);et(rt*3+5,1,lt*3)<-.12||Ze(g,"pad"+Math.floor(C(0,2)),new Ne().compose(U(rt,x+.004,lt),new Jn().setFromAxisAngle(Y,C(0,6)),U(It,It*.55,It*1.2)),Oe(["#77853f","#5f7638","#8f9b4c","#6a7f3c"]))}for(let G=0;G<9;G++){let Z=(G*40+C(-15,15))*ot,nt=T+(N-T)*C(.15,.9),rt=_+Math.sin(Z)*nt,lt=E+Math.cos(Z)*nt;for(let It=0,Nt=4+Math.floor(C(0,3)),kt=C(0,360);It<Nt;It++)Ze(g,"grass",new Ne().makeTranslation(rt,x-.01,lt).multiply(ce([0,0,0],[0,(kt+It*360/Nt+C(-16,16))*ot])).multiply(ce([0,0,.01],[-C(48,80)*ot,0],C(.38,.72))),Oe(["#6f9440","#88a84c","#5c8440"]))}for(let G=0;G<10;G++){let Z=C(0,360)*ot,nt=T+(N*1.5-T)*C();Ze(g,"lf",new Ne().makeTranslation(_+Math.sin(Z)*nt,x+.022,E+Math.cos(Z)*nt).multiply(ce([0,0,0],[C(-.25,.25),C(0,6),C(-.2,.2)],C(.45,.75))),Oe(B))}})},fp=function(g){let x=[],E=(P,G,Z)=>{let[nt,rt]=Ft(P,G);return[nt,Z,rt]},T=P=>P%288*360/288,N=P=>.075+.055*Math.max(0,et(P*.16,3,0)*1.6)+.085*J(Math.round(P/1.25)%288,2,5),W=[[-.16,0],[-.045,-.004],[.012,-.024],[.034,-.055]];for(let P=0;P<288;P++){let G=T(P),Z=T(P+1),nt=(rt,lt)=>rt<4?E(g+rr(lt)+W[rt][0],lt,W[rt][1]):rt===4?E(g+rr(lt)+.022,lt,-N(lt)):E(g+rr(lt)-.1,lt,-N(lt)+.02);x.push(0,0,0,...nt(0,G),...nt(0,Z));for(let rt=0;rt<5;rt++)x.push(...nt(rt,G),...nt(rt+1,G),...nt(rt+1,Z),...nt(rt,G),...nt(rt+1,Z),...nt(rt,Z));x.push(0,-.05,0,...nt(5,Z),...nt(5,G))}let B=new gn;B.setAttribute("position",new Te(x,3)),B.computeVertexNormals(),zt(1,Qi(B,.8),un);let H=20,q=[],L=(P,G)=>{let Z=T(P),nt=wi(Z),rt=nt*ot,lt=.03+(So-.02)*G/H,It=.045*Math.sin(3*rt+1)+.03*Math.sin(7*rt+2)+.016*Math.sin(13*rt),Nt=(nt>14+lt*14&&nt<57-lt*12?.115:0)-(nt>-118-lt*12&&nt<-70+lt*12?.1:0),kt=lt+It+Nt,[Vt,_e]=Ft(4.4,Z),Je=kt<.15?-.035:kt<.335?-.01:kt<.43?.03:kt<.61?-.02:.05;return E(g+rr(Z)-.055+Je+.03*et(Vt*2.4,lt*7,_e*2.4)+.022*et(Vt*6,lt*12,_e*6)+.05*G/H,Z,-lt)};for(let P=0;P<288;P++){for(let G=0;G<H;G++){let Z=L(P,G),nt=L(P+1,G),rt=L(P+1,G+1),lt=L(P,G+1);q.push(...Z,...lt,...rt,...Z,...rt,...nt)}q.push(0,-.03,0,...L(P,0),...L(P+1,0),0,-So-.01,0,...L(P+1,H),...L(P,H))}B=new gn,B.setAttribute("position",new Te(q,3)),B.computeVertexNormals(),zt(1,Qi(B,.55),up);let F=g+.2,k=.44,U=.3,Y=[[0,0],[F-.05,0],[F-.035,-.004],[F-.022,-.028],[F-.004,-.03],[F+.01,-.012]];for(let P=1;P<=12;P++){let G=P/12*Math.PI/2;Y.push([F+.01+(k-.01)*Math.sin(G),-.012-(U-.012)*(1-Math.cos(G))])}Y.push([F+k-.004,-U-.022],[F+k+.03,-U-.034],[F+k+.042,-U-.052],[F+k+.042,-bo+.035],[F+k+.028,-bo+.01],[F+k+.004,-bo],[0,-bo]),zt(1,Qi(new pr(Y.slice().reverse().map(P=>new Ot(...P)),144),.42),dp,P=>P.position.y=-So),v.value=g-.05,Le.position.y=-So-bo,V.value=4.65/(F+k+.04),e()},pp=function(g){dt(()=>{pe=7719;for(let _=0;_<34;_++){let x=_*360/34+C(-5,5),E=-C(.2,.7),T=C(.035,.085)*(E<-.5?1.35:1),[N,W]=Ft(g+rr(x)-.055,x);Ze(1,"rock",new Ne().compose(new X(N,E,W),new Jn().setFromEuler(new zi(C(-.4,.4),x*ot+C(-.4,.4),C(-.5,.5))),new X(T*1.5,T*.85,T*.95)),Oe(["#a79a83","#8c8576","#b9a888","#7b756b"]))}for(let _=0;_<46;_++){let x=C(0,360)+20*Math.sin(_),[E,T]=Ft(g+rr(x)+C(0,.16),x),N=C(.012,.034);Ze(1,_%5?"crumb":"rock",new Ne().compose(new X(E,-So+N*.35,T),new Jn().setFromAxisAngle(new X(0,1,0),C(0,6)),new X(N*1.3,N*.8,N)),Oe(["#5c422d","#7a5a3c","#8c8576","#4a3424"]))}})},mp=function({Rs:g}){dt(()=>{pe=62011;let _=Math.max(Re.r0,yt(.45))+.03,x=Math.max(g,Math.min(Re.rt,4.4))+.5,E=[],T=(U,Y,P)=>new X(U,Y,P),N=U=>U>-71&&U<11.5,W=U=>N(U)?g+.06:_+me(U,.05),B=x-.24,H=(U,Y,P,G,Z,nt=1,rt=0)=>{let[lt,It]=Ft(Y,U);E.push({x:lt,z:It,cell:P,w:G,hh:Z,tint:nt,lean:rt,n:T(lt/Y*.42,1,It/Y*.42).normalize()})},q=[[60,.62,.36],[29,.5,.3],[-113,.6,.34],[-138,.62,.62],[128,.62,.68]].map(([U,Y,P])=>[...Ft(Math.max(Re.r0,yt(.45))+.02+Y,U),P]),L=[...Array(14)].map((U,Y)=>{let P=Y/13;return[...Ft(3.45+1.2*P,17+7*Math.sin(P*2.6)+3*P),.24-.03*P]}),F=(U,Y,P=0)=>q.every(G=>Math.hypot(U-G[0],Y-G[1])>G[2]+P)&&L.every(G=>Math.hypot(U-G[0],Y-G[1])>G[2]+P*.4);for(let U=0;U<760;U++){let Y=C(-180,180),P=W(Y),G=P+(B-P)*Math.pow(C(),.85),[Z,nt]=Ft(G,Y),rt=.55*et(Z*1.25+4,1,nt*1.25)+.3*et(Z*3.1,2,nt*3.1+7),lt=1-Math.min(1,(G-P)/.55),It=Math.min(1,(B-G)/.4);if(rt+.42*lt-.2*(1-It)<.02||!F(Z,nt,.05))continue;let Nt=(.24+.26*lt+.18*Math.max(0,rt))*(.58+.42*It)*C(.8,1.25),kt=C(),Vt=et(Z*.9+9,3,nt*.9);H(Y,G,kt<.42?Vt>0?1:0:kt<.74?Vt>0?0:1:kt<.88?2:3,Nt*C(1.35,1.75),Nt*(kt>.74&&kt<.88?1.45:1),1+C(-.09,.09))}let k=[[45,.3,5,.78,2,.4],[52,.66,10,.46,2,.24],[38,.74,7,.4,1,.05],[73,.28,11,.8,2,.32],[81,.6,6,.62,2,.3],[92,.34,4,.92,2,.4],[103,.7,10,.46,2,.24],[112,.28,8,1,2,.26],[148,.32,8,1.02,2,.3],[156,.7,6,.56,2,.28],[168,.34,5,.84,2,.4],[181,.62,7,.52,2,.3],[-168,.34,4,.94,2,.46],[-155,.66,11,.62,2,.28],[-124,.26,8,.98,1,.05],[-101,.36,6,.7,2,.32],[-91,.74,10,.46,2,.24],[-82,.34,4,.88,2,.36],[-74.5,.42,5,.62,1,.05],[-63,.15,11,.52,1,.04],[-50,.17,10,.4,1,.05],[-38,.16,3,.32,2,.16],[-27,.17,7,.42,1,.05],[-14,.15,3,.32,2,.16],[-4,.17,10,.42,1,.05],[66,.95,3,.3,2,.16],[120,.92,3,.32,2,.16],[-146,1,3,.32,2,.16],[88,.92,9,.3,1,.04],[-70.5,.34,9,.36,1,.03],[139,.34,9,.42,1,.05],[-106,.86,9,.3,1,.04],[23.5,.16,9,.34,1,.03],[56,.22,9,.4,1,.03]];for(let[U,Y,P,G,Z,nt]of k)for(let rt=0;rt<Z;rt++){let lt=U+(Z>1?(rt-(Z-1)/2)*nt/3.8/ot*1.05:0)+C(-.4,.4),It=Math.min(B-.05,W(lt)+Y+(Z>1?C(-.5,.5)*nt:0)),[Nt,kt]=Ft(It,lt);if(!F(Nt,kt,P===4||P===5?.02:-.04))continue;let Vt=G*C(.84,1.12),_e={4:1.12,5:1.16,6:.92,7:.95,8:.74,9:1.5,10:1,11:.98,3:1.5}[P]||1;if(H(lt,It,P,Vt*_e,Vt,1+C(-.05,.05),C(-.1,.1)),P!==3)for(let Je=0;Je<3;Je++){let Ae=lt+C(-1,1)*3.2,Ge=Math.min(B,It+C(.02,.2));H(Ae,Ge,C()<.5?0:1,C(.34,.46),C(.2,.29),1+C(-.08,.08))}}if(xe&&pp(x),xe)for(let U=-180;U<180;U+=C(1.5,2.9)){if(U>19&&U<29||et(U*.09,1,4)<-.42)continue;let Y=x+rr(U)-C(.03,.11),P=C(.1,.19)*(1+.5*Math.max(0,et(U*.12,7,1)));H(U,Y,C()<.12?3:C()<.6?0:1,P*C(1.4,1.9),P,1+C(-.08,.08))}Au(E,1,.004)})},Au=function(g,_,x){let E=g.length,T=wu.clone(),N=new Ds(T,Cr,E),W=new Float32Array(E*3),B=new Float32Array(E*4),H=new Ne,q=new Me;g.forEach((L,F)=>{N.setMatrixAt(F,H.makeTranslation(L.x,x,L.z)),L.n.toArray(W,F*3),B.set([L.w,L.hh,L.lean,(L.cell+1)*(C()<.5?-1:1)],F*4);let k=et(L.x*.8+3,5,L.z*.8)*.5;N.setColorAt(F,q.setRGB(L.tint*(1.06+.1*k),L.tint*1.06,L.tint*(1.02-.1*k)))}),T.setAttribute("aN",new Pi(W,3)),T.setAttribute("aS",new Pi(B,4)),N.customDepthMaterial=Wc,N.castShadow=N.receiveShadow=!0,N.frustumCulled=!1,N.name="meadow",tt[_-1].add(N)},gp=function({h:g}){dt(()=>{pe=5150;let _=new Ne().makeTranslation(-.47,Re.f1,-.4).multiply(new Ne().makeRotationZ(-8*ot)).multiply(new Ne().makeRotationY(-24*ot)),x=[],E=(L,F,k)=>new X(L,F,k),T=.89,N=.79,W=(L,F)=>{let k=E(L,0,F).applyMatrix4(_),U=E(L,1,F).applyMatrix4(_);return k.lerp(U,(g+.015-k.y)/(U.y-k.y))},B=(L,F)=>L<0?W(T+F,-N-L):L<2*T?W(T-L,-N-F):W(-T-F,-N+(L-2*T)),H=(L,F,k,U,Y,P=0)=>{let G=B(L,F),Z=wi(Math.atan2(G.x,G.z)/ot),nt=W(0,0),rt=E(G.x-nt.x,0,G.z-nt.z).normalize();Z<108&&Z>-149||Math.hypot(G.x,G.z)>Re.rt-.62||xe&&k>3&&Mt.some(lt=>Math.hypot(G.x-lt[0],G.z-lt[1])<lt[2]*.3)||x.push({x:G.x,z:G.z,cell:k,w:U*Y,hh:U,tint:1+C(-.05,.05),lean:P,n:E(rt.x*.5,1,rt.z*.5).normalize()})},q={4:1.12,5:1.16,6:.92,7:.95,8:.74,9:1.5,10:1,11:.98};for(let[L,F,k,U]of _p)if(H(L,F,k,U*C(.95,1.06),q[k],C(-.06,.06)),k<6||k===8)for(let Y=0;Y<2;Y++)H(L+C(-.2,.2),F+C(.05,.12),C()<.5?0:1,C(.15,.22),1.6);for(let L=0;L<84;L++){let F=C(-1,2.6),k=Math.pow(C(),1.3)*.66;H(F,k+.03,C()<.16?3:C()<.22?2:C()<.55?0:1,(.27-.2*k)*C(.8,1.25),C(1.35,1.7))}x.length&&Au(x,4,g+.012)})},vp=function(){for(let g of us.values()){let _=new Ds(zn[g.k],xp,g.m.length);g.m.forEach((x,E)=>{_.setMatrixAt(E,x),_.setColorAt(E,g.c[E])}),_.castShadow=_.receiveShadow=!0,_.frustumCulled=!1,_.name="plants",tt[g.l-1].add(_)}},Pr=function(g,_,x,E,T){let W=new Ne,B=F=>new X(...F),H=(F,k,U)=>{let P=B(g.at(F,k,U)),G=B(g.at(F+.02,k,U)).sub(P).normalize(),Z=B(g.at(F,k+.02,U)).sub(P).normalize(),nt=G.clone().cross(Z).normalize();return Z.copy(nt).cross(G),W.clone().makeBasis(G,Z,nt).setPosition(P)},q=(F,k,U,Y,P)=>{if(J(U*3.7+F.k,Y*5.1,2)>(F.fl||.1))return;let G=pe,Z=1+Math.floor(J(U,Y,5)*3);for(let nt=0;nt<Z;nt++){let rt=J(U,Y,nt+9)*360,lt=nt?.13:0,It=U+Math.sin(rt*ot)*lt,Nt=Y+Math.cos(rt*ot)*lt;if(!F.ok(It,Nt))continue;let kt=(nt?.92:1.18)*(1-.25*P),Vt=J(U*2,Y*3,1)<.28,_e=H(It,Nt,.135).multiply(ce([0,0,0],[Math.PI/2-C(.05,.45),0,C(-.3,.3)])).multiply(ce([0,0,0],[0,C(0,6)],kt));for(let Je=0;Je<5;Je++)Ze(k,"pet",_e.clone().multiply(ce([0,0,0],[0,Je*72*ot])).multiply(ce([0,0,.012],[-.22,0])),Vt?"#f0e3cf":Oe(["#dfa0a2","#d78f95","#e6b1ae"]));Ze(k,"crumb",_e.clone().multiply(ce([0,.016,0],[0,0],[.03,.02,.03])),"#e3b850")}if(P<.9){let nt=J(U,Y,20)*360,rt=U+Math.sin(nt*ot)*.17,lt=Y+Math.abs(Math.cos(nt*ot))*.17;F.ok(rt,lt)&&Ze(k,"crumb",H(rt,lt,.12).multiply(ce([0,0,0],[0,0],[.028,.04,.028])),"#c9808a")}pe=G},L=(F,k,U,Y,P)=>{let G=B(g.at(F,k,0)),Z=C()<.5?-1:1,nt=Math.round(Y/.105);for(let rt=0;rt<nt;rt++){U+=C(-.34,.34)-U*.16;let lt=F+Math.sin(U)*.105,It=k+Math.cos(U)*.105;if(!g.ok(lt,It))break;let Nt=B(g.at(lt,It,0)),kt=Nt.clone().sub(G),Vt=kt.length(),_e=rt/nt,Je=(P?.72:1.15)*(1-.5*_e),Ae=g.l(It);Ze(Ae,"vine",new Ne().compose(G,new Jn().setFromUnitVectors(new X(0,1,0),kt.normalize()),new X(Je,Vt*1.12,Je)),"#6a4a30");let Ge=.62+.75*et(lt*1.1+g.k,It*1.1,g.k)+(P?.12:0),rn=Ge>.95||rt>nt-3?2:Ge>.3||rt%2?1:0;for(let Tn=0;Tn<rn;Tn++){Z=-Z;let Di=lt+Z*C(.03,.12),Kn=It+C(-.03,.07);if(!g.ok(Di,Kn))continue;let Bt=C(.72,1.12)*(1-.38*_e),mt=_e>.72&&C()<.6;Ze(Ae,"ivy",H(Di,Kn,.036+C(0,.045)).multiply(ce([0,.05,0],[0,0,Z*C(.05,.75)])).multiply(ce([0,0,0],[-C(.1,.42),C(-.25,.25)],Bt)),Oe(mt?Mp:yp))}rn&&It>g.y0+.25&&q(g,Ae,lt,It,_e),P<2&&rt>1&&C()<(P?.1:.2)&&L(lt,It,U+(C()<.5?-1:1)*C(.7,1.25),(Y-rt*.105)*C(.35,.62)+.25,P+1),F=lt,k=It,G=Nt}};L(_,x,T??C(-.2,.2),E,0)},Sp=function({f1:g,f2:_,h:x,Rs:E}){let T=xe?.085:.02,N=U=>{let Y=wi(U);return Y>-148&&Y<-98?_+(x-_)*(Math.floor((-98-Y)/50*8)+1)/9-.22:Y>97||Y<-98?x-.2:g-.2},W=Re.rw,B={k:3,y0:0,fl:.11,l:U=>U<g?1:3,at:(U,Y,P)=>{let G=U/W/ot,[Z,nt]=Ft(yt(Y)+Math.max(T,me(G,Y)+(Yt(G,Y)>-.1?.07:0))+P,G);return[Z,Y,nt]},ok:(U,Y)=>{let P=U/W/ot,G=wi(P);return Y<N(P)&&Y>.03&&(G>17||G<-101)}};for(let[U,Y]of[[72,3],[47,2],[116,5.2],[150,3.4],[171,6],[201,4.4],[232,5]])Pr(B,U*ot*W,.05,Y*(U>97?x/5.2:g/2.2));let H=U=>{let Y=[11,4.2,-2.6,-21.4,-29.2,-37,-44.6,-52,-70];for(let P=0;P<8;P++)if(U>=Y[P+1])return Math.min(7,P+1)*g/7;return 0},q={k:11,y0:0,fl:.24,l:()=>2,at:(U,Y,P)=>{let[G,Z]=Ft(E+(xe?.07:.02)+P,U/E/ot);return[G,Y,Z]},ok:(U,Y)=>{let P=U/E/ot;return P>-68.5&&P<4&&Y<Math.min(H(P-1.5),H(P+1.5))-.2}};Pr(q,-58*ot*E,.04,2.6),Pr(q,-31*ot*E,.04,1.3);let[L,F]=Ft(1,97),k={k:23,y0:g,fl:.16,l:()=>3,at:(U,Y,P)=>{let G=(xe?.155:.03)+P;return[L*U-F*G,Y,F*U+L*G]},ok:(U,Y)=>U>1.02&&U<yt(Y)-.1&&Y>g&&Y<x-.2};for(let[U,Y]of[[1.22,3.3],[1.62,2.7],[2.3,2.4],[2.85,3]])Pr(k,U,g+.06,Y*(x-g)/3);dt(()=>{pe=2024;let U=Re.ht*.57,Y=new Ne().makeTranslation(-.47,g,-.4).multiply(new Ne().makeRotationZ(-8*ot)).multiply(new Ne().makeRotationY(-24*ot)),P=Y.clone().invert(),G=Nt=>.82+.07*(Nt+.3)/(U+.3),Z=(Nt,kt,Vt)=>Math.max(0,1-((Nt-kt)/Vt)**2),nt=Nt=>-F*Nt[0]+L*Nt[2],rt={k:31,y0:.1,fl:.045,l:()=>4,at:(Nt,kt,Vt)=>new X(G(kt)+.018+Vt+.085*Math.max(Z(kt,U*.54,.17),Z(kt,.1,.2)),kt,-Nt).applyMatrix4(Y).toArray(),ok:(Nt,kt)=>{if(Nt<-.6||Nt>.6||kt<.12||kt>U-.2)return!1;let Vt=rt.at(Nt,kt,0);return nt(Vt)>(xe?.21:.08)||Vt[1]>x+.1}},lt={...k,k:29,fl:.07,ok:(Nt,kt)=>{if(Nt>yt(kt)-.1||kt<g+.05||kt>x-.2)return!1;let Vt=new X(...k.at(Nt,kt,0)).applyMatrix4(P);return Vt.x>G(Vt.y)+.1||Vt.z<-.9}},It=Nt=>{let kt=.58;for(;kt>-.58&&!rt.ok(kt,Nt);)kt-=.02;return kt-.05};for(let[Nt,kt,Vt,_e]of[[1.26,.1,2.3,-.7],[1.55,1.45,1.6,-1.35]])Pr(lt,Nt,g+kt*(x-g)/3,Vt,_e);for(let[Nt,kt,Vt]of[[.3,3,-.25],[1.45,1.9,-1.05],[2.45,1,-.9]]){let _e=Nt*U/3.76;Pr(rt,It(_e),_e,kt,Vt)}})},Ep=function({px:g,pz:_,ex:x,ez:E,f1:T,f2:N,h:W,rp:B,Rs:H,SR:q,reach:L,n:F,ri:k}){let U=(mt,Lt,Xt)=>new Ne().makeTranslation(mt,Lt,Xt),Y=(mt,Lt,Xt,Ie=5,qt=1)=>{_n=!0;let cn=new Me(Oe(bp));Xt*=1.15;for(let At=0;At<Ie*4+4;At++){let ue=At<4,He=C(0,360),ft=Xt*(ue?At?C(.25,.62):0:Math.sqrt(C(.12,.98))),st=Xt*(ue?C(.46,.62):C(.17,.3)*(1.3-.6*ft/Xt)),pt=ue?0:Math.max(0,Xt*.12*(1-ft/Xt));Ze(mt,ue?"moss"+At%3:"crumb",Lt.clone().multiply(ce([Math.sin(He*ot)*ft*qt,pt,Math.cos(He*ot)*ft],[ue?0:C(0,3),He*ot],ue?[st*1.2,st*.46,st]:st)),cn.clone().offsetHSL(C(-.012,.012),0,C(-.035,.045)))}_n=!1},P=(mt,Lt,Xt,Ie,qt=1)=>{let cn=5+Math.floor(C(0,4));wn(cn,C(0,360),At=>Ze(mt,"grass",U(Lt,Xt-.01,Ie).multiply(ce([0,0,0],[0,(At+C(-14,14))*ot])).multiply(ce([0,0,.012],[-C(52,82)*ot,0],qt*C(.65,1.1))),Oe(Ru)))},G=(mt,Lt,Xt,Ie,qt=1,cn)=>{let At=U(Lt,Xt,Ie);if(wn(7,C(0,360),ue=>Ze(mt,"weed",At.clone().multiply(ce([0,0,0],[0,ue*ot])).multiply(ce([0,.005,.015],[-C(16,34)*ot,0],qt*C(.8,1.1))),Oe(Ru))),cn)for(let[ue,He]of[[C(0,360),.26],[C(0,360),.19]].slice(0,cn)){let[ft,st]=Ft(.05,ue);Ze(mt,"stem",At.clone().multiply(ce([ft*qt,0,st*qt],[0,0],[.7*qt,He*qt,.7*qt])),"#7d9440"),Ze(mt,"bead",At.clone().multiply(ce([ft*qt,(He+.01)*qt,st*qt],[0,0],[.045*qt,.026*qt,.045*qt])),"#e0b23c"),Ze(mt,"bead",At.clone().multiply(ce([ft*qt,(He+.028)*qt,st*qt],[0,0],[.026*qt,.018*qt,.026*qt])),"#ecc75a")}},Z=Math.max(Re.r0,yt(.45))+.02,nt=Math.max(H,Math.min(Re.rt,4.4))+.5,rt=[[60,.62],[29,.5],[-113,.6],[-138,.62],[128,.62]].map(([mt,Lt])=>Ft(Z+Lt,mt)),lt=(mt,Lt,Xt,Ie)=>Xt.every(qt=>Math.hypot(mt-qt[0],Lt-qt[1])>Ie);for(let mt=0;mt<46;mt++){let Lt=C(-180,180),Xt=Lt>-73&&Lt<13,Ie=mt%3!==0,qt=Xt?H+.1:Z+.1,cn=nt-.34,At=Ie?Math.min(cn,qt+C(0,.12)):qt+(cn-qt)*C();if(cn<qt||Lt>4&&Lt<21)continue;let[ue,He]=Ft(Ie&&!Xt?At+me(Lt,.05):At,Lt);lt(ue,He,rt,.55)&&(mt%5===1?G(1,ue,0,He,C(.85,1.15),mt%2+1):P(1,ue,0,He,C(.7,1.1)*(Ie?1.1:.8)))}for(let mt of[-160,-128,-97,22,38,83,104,142,168]){let[Lt,Xt]=Ft(Z+.03+me(mt,.05),mt);Y(1,U(Lt,.01,Xt).multiply(ce([0,0,0],[0,mt*ot])),C(.12,.19),6,1.5)}for(let mt of[-66,-44,-17]){let[Lt,Xt]=Ft(H+.07,mt);Y(2,U(Lt,.01,Xt).multiply(ce([0,0,0],[0,mt*ot])),.11,5,1.5)}dt(()=>{for(let[mt,Lt,Xt]of[[47,.1,.13],[76,.14,.2],[83,.3,.11],[101,.16,.17],[112,.12,.24],[118,.34,.12],[151,.14,.15],[178,.12,.2],[186,.32,.11],[200,.14,.25],[209,.36,.13],[238,.16,.18],[262,.2,.15],[-88,.3,.2],[-79,.55,.12]]){let[Ie,qt]=Ft(Z+me(mt,.05)+Lt,mt);lt(Ie,qt,rt,.4+Xt)&&Ze(1,"rock",ce([Ie,Xt*.22,qt],[C(-.2,.2),C(0,6)],[Xt*1.25,Xt*.72,Xt]),Oe(["#a99c7a","#9a8a68","#b3a684","#94704e"]))}}),dt(()=>{for(let[mt,Lt,Xt]of[[-67.5,.1,.33],[-64,.36,.24],[-60.5,.06,.22],[-49,.08,.26],[-45.5,.02,.17],[-14,.06,.22],[-9.5,.02,.14]]){let[Ie,qt]=Ft(H+.01,mt);Ze(2,"rock",ce([Ie,Lt,qt],[C(-.3,.3),mt*ot+C(-.4,.4)],[Xt*1.2,Xt*.92,Xt*.62]),Oe(["#a99c7a","#9a8a68","#b3a684"]))}});let It=xe?.055:0,Nt=(mt,Lt,Xt,Ie=yt(Lt)+Math.max(It,me(mt,Lt)+.02),qt=Lt<T?1:3)=>{let[cn,At]=Ft(Ie,mt);Y(qt,U(cn,Lt,At).multiply(ce([0,0,0],[0,mt*ot])).multiply(ce([0,0,0],[Math.PI/2,0])),Xt*.62,6,3.4)},kt=T/7;for(let[mt,Lt,Xt]of[[33,2,.09],[58,3,.1],[88,1,.11],[108,3,.1],[134,2,.13],[141,5,.1],[162,1,.12],[183,3,.12],[190,6,.1],[214,2,.14],[222,4,.11],[243,2,.13],[250,5,.12],[256,3,.14]])Nt(mt,kt*Lt,Xt);for(let[mt,Lt]of[[-62,.45],[-48,.3],[-24,.22]])Nt(mt,T*Lt,.09,H+It,2);let Vt=[11,4.2,-2.6,-21.4,-29.2,-37,-44.6,-52,-70],_e=xe?.012:0;for(let[mt,Lt,Xt]of[[0,1,"m"],[1,0,"t"],[2,1,"m"],[3,0,"m"],[4,1,"t"],[5,0,"t"],[6,1,"m"],[7,0,"m"]]){let Ie=T*Math.min(1,(mt+1)/7)+_e,qt=Lt?Vt[mt+1]+1.6:Vt[mt+1]+2.2,cn=Lt?H-.08:yt(Ie)+.12,[At,ue]=Ft(cn,qt);Xt==="m"?Y(2,U(At,Ie,ue),.1,5):P(2,At,Ie,ue,.58)}let Je=(mt,Lt,Xt,Ie,qt,cn,At)=>{let[ue,He]=Ft(Ie,qt);Y(mt,U(Lt+ue,cn,Xt+He).multiply(ce([0,0,0],[0,qt*ot])),At,7,1.5);let[ft,st]=Ft(Ie+(mt===2?.1:.155),qt+C(-1,1));Y(mt,U(Lt+ft,cn-.1,Xt+st).multiply(ce([0,0,0],[0,qt*ot])).multiply(ce([0,0,0],[Math.PI/2,0])),At*.62,3,1.5)};for(let mt of[-41,-12,8,31,69])Je(2,0,0,yt(T)+.02,mt,T+(xe?.04:0),C(.1,.14));for(let mt of[100,133,147,176,204])Je(3,0,0,Re.rt-.06,mt,W+(xe?.045:0),C(.1,.15));for(let mt of[-120,-82,-20,14,38])Je(3,g,_,B-.12,mt,N+(xe?.035:0),C(.1,.14));let Ae=Ft(yt(T)-.72,78),Ge=T+(xe?.045:0),rn=(mt,Lt)=>{let[Xt,Ie]=Ft(1,97);return[Xt*mt-Ie*Lt,Ie*mt+Xt*Lt]};for(let[mt,Lt,Xt]of[[1.05,.24,"t"],[1.95,.26,"b"],[2.55,.24,"t"]]){let[Ie,qt]=rn(mt,Lt);Math.hypot(Ie-Ae[0],qt-Ae[1])>.42&&(Xt==="b"?G(2,Ie,Ge,qt,.75,1):P(2,Ie,Ge,qt,.75))}for(let mt of[1.4,2.75]){let[Lt,Xt]=rn(mt,.2);Y(2,U(Lt,Ge,Xt),.13,6,1.4)}for(let[mt,Lt]of[[2.72,22],[2.7,44],[2.74,63],[1.75,58],[1.9,84],[2.3,33]]){let[Xt,Ie]=Ft(mt*yt(T)/3.13,Lt);Math.hypot(Xt-x,Ie-E)<q(0)+.12||Math.hypot(Xt-Ae[0],Ie-Ae[1])<.5||(mt>2.6?P(2,Xt,Ge,Ie,.55):Y(2,U(Xt,Ge-.012,Ie),.075,4,1.3))}dt(()=>{if(!xe)return;let[mt,Lt]=Ft(1,97),Xt=new X(-9,12,8).normalize(),Ie=(pt,Ut,Jt)=>{if(Ut<W&&pt*-Lt+Jt*mt>0==0*-Lt+-1*mt>0&&Math.hypot(pt,Jt)<yt(Math.min(Ut,W))||Math.hypot(pt+.42,Jt+.4)<1&&Ut<Re.ht||Math.hypot(pt-g,Jt-_)<B&&Ut>N-.9&&Ut<N)return 1;let Kt=Math.hypot(pt-x,Jt-E);for(let de=0;de<F;de++)if(Ut<T+k*(de+1)&&Kt<q(de))return 1;let fe=Math.hypot(pt-Ae[0],Jt-Ae[1]);return Ut>T+.75&&Ut<W&&fe<.95?.8:0},qt=[];for(let pt of[22,48])for(let Ut=0;Ut<360;Ut+=45)qt.push(new X(Math.sin(Ut*ot)*Math.cos(pt*ot),Math.sin(pt*ot),Math.cos(Ut*ot)*Math.cos(pt*ot)));let cn=(pt,Ut,Jt)=>{let Kt=0;for(let fe=.1;fe<4.6&&(Kt=Math.max(Kt,Ie(pt+Jt.x*fe,T+.05+Jt.y*fe,Ut+Jt.z*fe)),Kt!==1);fe+=.14);return Kt},At=[],ue=.046;for(let pt of Sn){let Ut=Math.max(1,Math.round(pt.L/ue));for(let Jt=0;Jt<=Ut;Jt++){let Kt=Jt/Ut,fe=pt.A[0]+(pt.B[0]-pt.A[0])*Kt,de=pt.A[1]+(pt.B[1]-pt.A[1])*Kt,qe=(Dn,Un)=>Math.pow(1-Math.min(1,Math.max(0,Dn)/Un),1.4),en=.45*cn(fe,de,Xt)+.55*qt.reduce((Dn,Un)=>Dn+cn(fe,de,Un),0)/qt.length,nn=Math.abs(-fe*Lt+de*mt)-.2,Ve=Math.hypot(fe-Ae[0],de-Ae[1]),on=Math.abs(Kt-.5)*2,fn=Math.max(qe(nn,.55),qe(Math.hypot(fe-x,de-E)-q(0),.42),.85*qe(yt(T)-.31-Math.hypot(fe,de),.36),.9*qe(Ve-.4,.35),.55*qe(Math.abs(Ve-.95),.22))+.16*on**3;At.push({x:fe,z:de,dx:(pt.B[0]-pt.A[0])/pt.L,dz:(pt.B[1]-pt.A[1])/pt.L,v:.95*en+.8*fn+.42*et(fe*1.2+4,2,de*1.2+8)+.22*et(fe*3.6+1,5,de*3.6)})}}let He=At.map(pt=>pt.v).sort((pt,Ut)=>pt-Ut),ft=He[Math.floor(At.length/3)],st=He[Math.floor(At.length*.96)];window.seam=[At.length,At.filter(pt=>pt.v>ft).length];for(let pt of At){if(pt.v<=ft)continue;let Ut=Math.min(1,(pt.v-ft)/(st-ft)),Jt=Math.atan2(pt.dx,pt.dz),Kt=new Me("#93a44c").lerp(new Me("#58753f"),Math.min(1,.15+.75*Ut+.35*et(pt.x*1.6,1,pt.z*1.6))),fe=(qe,en,nn,Ve,on,fn,Dn)=>Ze(2,qe,ce([pt.x+pt.dx*nn-pt.dz*en,fn,pt.z+pt.dz*nn+pt.dx*en],[0,Jt+C(-.35,.35)],[Ve,Dn,on]),Kt.clone().offsetHSL(C(-.012,.012),0,C(-.03,.035))),de=.028+.052*Ut*Ut+.014*Ut;fe("pad"+Math.floor(C(0,2)),C(-.008,.008)*(1+2*Ut),0,de*C(.8,1.22),.046*C(.95,1.3)+.018*Ut,T+.028+.012*Ut,.024+.03*Ut);for(let qe=0,en=Ut>.3?(Ut-.22)*3.1:0;qe<en;qe++){if(C()>.72)continue;let nn=C()<.5?-1:1,Ve=C()*C()*(.05+.17*Ut),on=(1-Ve*3.2)*(.62+.5*Ut);fe("pad"+Math.floor(C(0,2)),nn*(de*.75+Ve),C(-.03,.03),C(.032,.054)*on,C(.038,.066)*on,T+.041,C(.02,.034)*on)}C()<.08+.16*Ut&&fe("crumb",(C()<.5?-1:1)*(de+C(.01,.05+.1*Ut)),C(-.02,.02),C(.012,.02),C(.012,.02),T+.05,.012)}});for(let[mt,Lt,Xt]of[[0,30,"t"],[0,78,"m"],[1,-6,"m"],[2,52,"t"],[2,12,"m"],[3,70,"m"],[3,24,"t"]]){if(mt>=F-1)continue;let Ie=Xt==="t"?q(mt+1)+.09:q(mt)-.05;if(Ie>L(Lt)-.05)continue;let[qt,cn]=Ft(Ie,Lt),At=T+k*(mt+1)+_e;Xt==="t"?P(3,x+qt,At,E+cn,.52):Y(3,U(x+qt,At,E+cn).multiply(ce([0,0,0],[0,Lt*ot])),.085,5,1.4)}let Tn=B/1.7,Di=[[Ft(.92*Tn,-48),.34],[Ft(.9*Tn,-142),.6]].map(([mt,Lt])=>[g+mt[0],_+mt[1],Lt]).concat([[-1.69,-.58,.66],[-.4,-.4,1.25]]),Kn=(mt,Lt)=>Di.every(Xt=>Math.hypot(mt-Xt[0],Lt-Xt[1])>Xt[2]);for(let[mt,Lt,Xt]of[[1.22,-100,0],[1.25,-75,1],[1.2,-15,0],[1.25,8,0],[.55,-85,0],[1.2,62,0],[.62,25,1]]){let[Ie,qt]=Ft(mt*Tn,Lt);Kn(g+Ie,_+qt)&&(Xt?G(3,g+Ie,N+.01,_+qt,.85,2):P(3,g+Ie,N+.01,_+qt,.8))}for(let[mt,Lt]of[[0,"m"],[2,"t"],[4,"m"],[5,"t"],[7,"m"]]){let Xt=N+(W-N)*(mt+1)/9+_e,Ie=-98-50*(mt+1)/8+1.6,[qt,cn]=Ft(Lt==="t"?1.55:yt(Xt)-.32,Ie);Kn(qt,cn)&&(Lt==="t"?P(3,qt,Xt,cn,.5):Y(3,U(qt,Xt,cn),.1,5,1.3))}let Bt=[121,155,189].map(mt=>Ft(yt(W)-.62,mt));for(let mt=0;mt<17;mt++){let Lt=C(103,206),Xt=mt%2?yt(W)-C(.36,.46):C(1.75,yt(W)-.7),[Ie,qt]=Ft(Xt,Lt);!lt(Ie,qt,Bt,.4)||!Kn(Ie,qt)||(mt%5===2?G(3,Ie,W+.015,qt,.95,mt%3?1:2):P(3,Ie,W+.015,qt,C(.7,1)))}},Na=function(g,_=0){let x=g.attributes.position,E=new Float32Array(x.count*3),T=new Me(_?"#c2b493":"#a0977a"),N=new Me("#7f8d40"),W=new Me;if(_){let B=new Me("#8a6242"),H=new Me("#b08a60"),q=new Float32Array(x.count*3);for(let L=0;L<x.count;L++){let F=x.getX(L),k=x.getY(L),U=x.getZ(L),[Y,P,G]=ne(F,k,U),Z=et(F*.7+11,k*1.3,U*.7)+.3*et(F*3,k*4,U*3),nt=et(F*1.5+2,k*1.1,U*1.5+6)+.35*et(F*5,k*5,U*5);W.copy(T).offsetHSL(.02*(G-.5),.02,.12*(G-.45)).multiplyScalar(1.02),W.toArray(E,L*3),q[L*3]=Math.max(0,Math.min(1,(nt+.1)*1.25)),q[L*3+1]=Math.max(0,Math.min(1,.42+Z*.95)),q[L*3+2]=ae(0,.36,P)}return g.setAttribute("aW",new Zn(q,3)),g.setAttribute("color",new Zn(E,3)),g}for(let B=0;B<x.count;B+=3){let H=(x.getX(B)+x.getX(B+1)+x.getX(B+2))/3,q=(x.getY(B)+x.getY(B+1)+x.getY(B+2))/3,L=(x.getZ(B)+x.getZ(B+1)+x.getZ(B+2))/3,F=et(H*1.5+2,q*1.1,L*1.5+6)+.35*et(H*5,q*5,L*5);if(W.copy(T),_&&W.lerp(wp,Math.max(0,Math.min(.8,(et(H*.8+11,q*1.6,L*.8)+.4*et(H*3,q*4,L*3)+.1)*1.7))),W.lerp(N,Math.max(0,Math.min(_?.7:.85,(F-(_?.22:.12))*2.6))).offsetHSL(0,0,.03*et(H*6,q*6,L*6)),_){let[k,U,Y]=ne(H,q,L);W.offsetHSL(.015*(Y-.5),-.03*Y,.1*(Y-.45)),W.multiplyScalar(.42+.72*ae(.02,.26,U))}for(let k=0;k<3;k++)W.toArray(E,(B+k)*3)}return g.setAttribute("color",new Zn(E,3)),g},Ap=function({px:g,pz:_,ex:x,ez:E,f1:T,f2:N,h:W,rp:B,Rs:H,SR:q,reach:L,n:F,ri:k}){dt(()=>{pe=4711;let U=(ft,st,pt)=>new X(ft,st,pt),Y=[11,4.2,-2.6,-21.4,-29.2,-37,-44.6,-52,-70],P=T/7,G=B/1.7,Z=U(-9,12,8).normalize(),nt=Ft(yt(T)-.72,78),rt=Ft(.92*G,-48),lt=Ft(.9*G,-142),It=8,Nt=ft=>ft>-148&&ft<-98?N+(W-N)*(Math.min(7,Math.floor((-98-ft)/50*8))+1)/9:ft>97||ft<-98?W:T,kt=ft=>{if(ft>=11||ft<=-70)return 0;for(let st=0;st<8;st++)if(ft>=Y[st+1])return Math.min(7,st+1)*P;return 0},Vt=Math.hypot,_e=(ft,st,pt)=>{if(st<0)return 1;let Ut=Vt(ft,pt),Jt=wi(Math.atan2(ft,pt)/ot);if(st<W&&Ut<yt(st)-.03&&st<Nt(Jt)||st<T&&Ut<H-.03&&st<kt(Jt))return 1;let Kt=Vt(ft-g,pt-_);if(st<N&&st>T*.4&&Kt<(st>N-.42?B-.03:.55+(B-.7)*Math.max(0,(st-T*.4)/(N-T*.4))))return 1;let fe=Vt(ft-x,pt-E);if(st>T&&st<N){for(let de=0;de<F;de++)if(st<T+k*(de+1)&&fe<q(de)-.03)return 1}if(st>T&&st<T+3.8&&Vt(ft+.47-.14*(st-T),pt+.4)<.92||st>T+6.4&&st<T+7.6&&Vt(ft-.5,pt+.4)<1.25||st>T&&st<N+3.1&&Vt(ft+1.69,pt+.58)<(st>N+1.8?.75:.46))return 1;if(Ua){let de=Vt(ft-g-rt[0],(st-N-1.5)*1.1,pt-_-rt[1]);if(de<.92*G||(de=Vt(ft-g-lt[0],pt-_-lt[1]),st>N+1&&st<N+2.9&&de<.95*G*(N+3.1-st)/2.1)||st>T+.8&&st<W&&Vt(ft-nt[0],pt-nt[1])<.95)return .8}return 0},Je=[];for(let[ft,st]of[[20,5],[52,4]])for(let pt=0;pt<st;pt++){let Ut=(pt+.4)*360/st;Je.push(U(Math.sin(Ut*ot)*Math.cos(ft*ot),Math.sin(ft*ot),Math.cos(Ut*ot)*Math.cos(ft*ot)))}let Ae=(ft,st)=>{let pt=0;for(let Ut=.12;Ut<4.4&&(pt=Math.max(pt,_e(ft.x+st.x*Ut,ft.y+st.y*Ut,ft.z+st.z*Ut)),pt!==1);Ut+=.21);return pt},Ge=(ft,st)=>{let pt=ft.clone().addScaledVector(st,.07),Ut=0,Jt=0;for(let Kt of Je)st.dot(Kt)>.1&&(Ut+=Ae(pt,Kt),Jt++);return .5*(st.dot(Z)<=.02?1:Ae(pt,Z))+.5*(Jt?Ut/Jt:1)},rn=(ft,st)=>Math.pow(1-Math.min(1,Math.max(0,ft)/st),1.4),Tn=U(0,1,0),Di={},Kn=(ft,st,pt,{w0:Ut=.026,w1:Jt=.05,ln:Kt=.048,flat:fe=1,pre:de=0,lean:qe=0,spill:en=1,drape:nn=0}={})=>{let Ve=nn?.45:1;for(let Ue of st)Ue.v=.62*Ue.wet+.4*Ve*et(Ue.p.x*1.25+4,Ue.p.y*1.25+2,Ue.p.z*1.25+8)+.2*Ve*et(Ue.p.x*3.7,Ue.p.y*3.7,Ue.p.z*3.7+5);if(de){let Ue=st.map(ln=>ln.v).sort((ln,ai)=>ln-ai)[Math.floor(st.length*de)];st=st.filter(ln=>ln.v>=Ue),pt/=1-de}for(let Ue of st)Ue.v+=1*Ge(Ue.p,Ue.n);let on=st.map(Ue=>Ue.v).sort((Ue,ln)=>Ue-ln),fn=on[Math.floor(on.length*(1-pt))],Dn=on[Math.floor(on.length*.985)],Un=0;for(let Ue of st){if(Ue.v<=fn)continue;Un++;let ln=Math.min(1,(Ue.v-fn)/Math.max(.08,Dn-fn)),ai=Ue.n.clone().cross(Ue.d).normalize(),qi=new Me("#93a44c").lerp(new Me("#58753f"),Math.max(0,Math.min(1,.12+.7*ln+.35*et(Ue.p.x*1.6,Ue.p.y,Ue.p.z*1.6)))),xt=(We,xn,Hn,Wn,Rn,li,bn,ti=Ue.n,Ni=Ue.p)=>{let Cn=Ni.clone().addScaledVector(ai,xn).addScaledVector(Ue.d,Hn).addScaledVector(ti,li),Ci=C(-.35,.35),Ui=Ue.d.clone().multiplyScalar(Math.cos(Ci)).addScaledVector(ai,Math.sin(Ci)),es=ti.clone().cross(Ui).normalize();Ze(Ue.l,We,new Ne().makeBasis(es.multiplyScalar(Wn),ti.clone().multiplyScalar(bn),Ui.multiplyScalar(Rn)).setPosition(Cn),qi.clone().offsetHSL(C(-.012,.012),0,C(-.03,.035)))},Wt=()=>"pad"+Math.floor(C(0,2)),re=Ut+Jt*ln*ln+.012*ln;xt(Wt(),qe*re*.45+C(-.008,.008)*(1+2*ln),0,re*C(.8,1.22),Kt*C(.95,1.3)+.016*ln,0,(.02+.03*ln)*fe);for(let We=0,xn=ln>.35?(ln-.25)*2.6*en:0;We<xn;We++){if(C()>.7)continue;let Hn=qe||(C()<.5?-1:1),Wn=C()*C()*(.05+.16*ln),Rn=(1-Wn*3.2)*(.62+.5*ln);xt(Wt(),Hn*(re*.8+Wn),C(-.03,.03),C(.032,.054)*Rn,C(.038,.066)*Rn,-.002,C(.02,.034)*Rn*fe)}if(C()<.06+.12*ln&&xt("crumb",(qe||(C()<.5?-1:1))*(re+C(.01,.12)),C(-.02,.02),C(.012,.02),C(.012,.02),.004,.012),nn&&ln>.4&&C()<.55){let We=U(Ue.p.x-Ue.c[0],0,Ue.p.z-Ue.c[1]).normalize(),xn=Ue.p.clone().addScaledVector(We,Ue.lip);for(let Hn=0;Hn<2;Hn++){let Wn=C(.03,.05+.1*ln);xt(Wt(),0,C(-.03,.03),C(.034,.052),C(.03,.05),.004,.024,We,xn.clone().addScaledVector(Tn,-Wn))}}}Di[ft]=[st.length,Un]},Bt=.052,mt=(ft,st,pt,Ut,Jt,{cx:Kt=0,cz:fe=0,N:de,l:qe,step:en=Bt}={})=>{let nn=[],Ve=Math.max(1,Math.round((typeof ft=="function"?ft(st):ft)*(pt-st)*ot/en));for(let on=0;on<=Ve;on++){let fn=st+(pt-st)*on/Ve,Dn=typeof ft=="function"?ft(fn):ft,[Un,Ue]=Ft(Dn,fn),ln=Jt(fn,Kt+Un,fe+Ue);if(ln===null)continue;let ai=Ft(1,fn);nn.push({p:U(Kt+Un,typeof Ut=="function"?Ut(fn):Ut,fe+Ue),d:U(ai[1],0,-ai[0]),n:de==="out"?U(ai[0],0,ai[1]):Tn.clone(),wet:ln,l:qe,a:fn})}return nn},Lt=(ft,st,pt,Ut,Jt,Kt)=>{let fe=[],de=Ft(1,ft),qe=Math.max(1,Math.round((pt-st)/Bt));if(pt<=st)return fe;for(let en=0;en<=qe;en++){let nn=st+(pt-st)*en/qe,Ve=Jt(nn,de[0]*nn,de[1]*nn);Ve!==null&&fe.push({p:U(de[0]*nn,Ut,de[1]*nn),d:U(de[0],0,de[1]),n:Tn.clone(),wet:Ve,l:Kt,a:ft})}return fe},Xt=xe?.017:.004,Ie=Math.max(Re.r0,yt(.45))+.03;Kn("foot",mt(ft=>ft>-70&&ft<11?H+.055:Ie+me(ft,.05),-180,179,.012,ft=>.75+.25*ae(0,.6,Yt(ft,.1)),{l:1,step:.07}),.5,{lean:0,w1:.075,ln:.062});let qt=[];for(let ft=0;ft<6;ft++){let st=T*(ft+1)/7+Xt;qt.push(...Lt(Y[ft+1]+1.75,yt(st)+.07,H-.04,st,pt=>.85+.15*rn(pt-yt(st),.4),2)),qt.push(...mt(yt(st)+.062,Y[ft+1]+1.9,Y[ft]-.5,st,pt=>.8+.2*rn((pt-Y[ft+1])*ot*yt(st),.3),{l:2}))}qt.push(...mt(H-.45,-69,-53,T+Xt,()=>.35,{l:2})),Kn("stair",qt,.6);let cn=(ft,st)=>Vt(ft-g,st-_)<B-.1||st<E-.72;qt=[];for(let ft=0;ft<F-1;ft++)qt.push(...mt(q(ft+1)+.066,-180,180,T+k*(ft+1)+Xt,(st,pt,Ut)=>cn(pt,Ut)||q(ft+1)+.1>L(st)?null:.7+.3*rn(Vt(pt-g,Ut-_)-B+.05,.35),{cx:x,cz:E,l:3}));Kn("round",qt,.42,{w1:.04}),qt=[];for(let ft=0;ft<7;ft++){let st=N+(W-N)*(ft+1)/9+Xt,pt=-98-50*(ft+1)/8+2.1;qt.push(...Lt(pt,.95,yt(st)-.24,st,(Ut,Jt,Kt)=>Vt(Jt+1.69,Kt+.58)<.6||Vt(Jt+.47-.3,Kt+.4)<1?null:.7+.2*rn(Vt(Jt+1.69,Kt+.58)-.6,.4),3))}Kn("back",qt,.55),qt=[];let At=(W-T)/Math.round((W-T)/P),ue=(ft,st,pt,Ut,Jt)=>mt(Kt=>yt(ft)+.03,st,pt,ft,Kt=>Yt(Kt,ft)>-.06||!Jt(wi(Kt))?null:.95*ae(1.5,0,ft)+.45*rn(Nt(wi(Kt))-.15-ft,.35)+.55*ae(-.55,-.06,Yt(Kt,ft)),{N:"out",l:Ut,step:.1});for(let ft=1;ft<7;ft++)qt.push(...ue(ft*P,13,290,1,st=>st>13||st<-72));for(let ft=0;T+ft*At<W-.3;ft++)qt.push(...ue(T+ft*At,99,261,3,st=>T+ft*At<Nt(st)-.22));for(let ft=1;ft<7;ft++)qt.push(...mt(H+.03,-69,10,ft*P,st=>ft*P>kt(st)-.2?null:.95*ae(1.5,0,ft*P)+.4*rn(kt(st)-.15-ft*P,.3),{N:"out",l:2,step:.1}));Kn("joint",qt,.15,{w0:.02,w1:.026,ln:.08,flat:.75,pre:.45,spill:.5});let He=(ft,st,pt)=>ft.map(Ut=>({...Ut,c:st,lip:pt}));if(Kn("copeA",He(mt(yt(T)+.03,-50,96,T+.045,()=>.3,{l:2}),[0,0],.082),.2,{w0:.03,w1:.07,drape:1}),Kn("copeB",He(mt(Re.rt-.02,99,211,W+.05,()=>.3,{l:3}),[0,0],.102),.3,{w0:.03,w1:.07,drape:1}),Kn("copeC",He(mt(B-.05,-178,180,N+.043,(ft,st,pt)=>Vt(st,pt)<yt(N)+.05||Vt(st-x,pt-E)<q(F-1)+.1?null:.3,{cx:g,cz:_,l:3}),[g,_],.1),.34,{w0:.03,w1:.07,drape:1}),Mt.length){let ft=W+.017,st=new Me("#8fa246"),pt=new Me("#577a3c"),Ut=(Kt,fe,de,qe,en,nn,Ve)=>Ze(3,"pad"+Math.floor(C(0,2)),new Ne().compose(U(Kt,fe,de),new Jn().setFromAxisAngle(Tn,Ve),U(qe,nn,en)),st.clone().lerp(pt,Math.max(0,Math.min(1,.35+.5*et(Kt*1.7,1,de*1.7)+C(-.15,.15))))),Jt=(Kt,fe,de)=>{for(let qe=0,en=4+Math.floor(C(0,3)),nn=C(0,360);qe<en;qe++)Ze(3,"grass",new Ne().makeTranslation(Kt,ft-.01,fe).multiply(ce([0,0,0],[0,(nn+qe*360/en+C(-16,16))*ot])).multiply(ce([0,0,.01],[-C(50,80)*ot,0],de*C(.6,1.05))),Oe(["#6f9440","#88a84c","#5c8440"]))};Mt.forEach(([Kt,fe,de,qe,en],nn)=>{let Ve=Math.cos(en),on=Math.sin(en),fn=(Dn,Un)=>[Kt+Dn*Ve+Un*on,fe-Dn*on+Un*Ve];for(let[Dn,Un]of[[de,(Ue,ln)=>[Ue,ln*(qe/2+.012)]],[qe,(Ue,ln)=>[ln*(de/2+.012),Ue]]])for(let Ue of[-1,1])for(let ln=-Dn/2;ln<=Dn/2;ln+=.052){let[ai,qi]=fn(...Un(ln+C(-.012,.012),Ue)),xt=.5+.5*et(ai*3.4+3,2,qi*3.4)+C(-.1,.1);if(xt<.54)continue;let Wt=.62+1.5*(xt-.54);Ut(ai,ft,qi,C(.032,.056)*Wt,C(.038,.064)*Wt,C(.02,.034)*Wt,en+(Dn===de?Math.PI/2:0)+C(-.4,.4))}if(C()<.52){let[Dn,Un]=fn((C()<.5?-1:1)*(de/2+.03),(C()<.5?-1:1)*(qe/2+.02));Jt(Dn,Un,C(.42,.66))}})}window.mossLog=Di})},Rp=function(g){let{px:_,pz:x,f1:E,f2:T,h:N,rp:W,Rs:B}=g;us=new Map;let H=W/1.7;{let[F,k]=Ft(.92*H,-48),U=Gc(3,"beech",_+F,T-.05,x+k,.9*Math.min(1.1,H),12);Vc(3,_+F,T+.012,x+k,.2,.46,7,["#b3a548","#9bb04c","#c08a3c","#7d9a42"],3301)}{let[F,k]=Ft(.9*H,-142),U=_+F,Y=x+k,P=.44;zt(3,b([[0,T-.05],[P-.05,T-.05],[P-.05,T+.27],[0,T+.27]],24),Ke,G=>G.position.set(U,0,Y)),zt(3,b([[0,T+.2],[P-.14,T+.2],[P-.14,T+.3],[0,T+.31]],20),Pa,G=>G.position.set(U,0,Y)),xe&&(ts(3,P,0,360,T+.01,.155,.2,.32,{cx:U,cz:Y}),ts(3,P+.02,14,374,T+.165,.155,.24,.34,{cx:U,cz:Y})),Gc(3,"cedar",U,T+.24,Y,.86*Math.min(1.1,H),25),Vc(3,U,T+.3,Y,.15,.29,6,["#58885a","#8aa65a","#6f7f45"],3302)}{let[F,k]=Ft(yt(E)-.72,78),U=.4;xe&&ts(2,U,0,360,E+.02,.15,.18,.3,{cx:F,cz:k}),zt(2,b([[0,E-.03],[U-.08,E-.03],[U-.08,E+.12],[0,E+.14]],20),Pa,Y=>Y.position.set(F,0,k)),Gc(2,"willow",F,E+.06,k,Math.max(.7,Math.min(1.25,(N-E+.12)/2.98)),-20),Vc(2,F,E+.128,k,.16,.31,6,["#c0c660","#d8cc70","#95a648"],3303)}let q=(F,k,U,Y,P)=>{let[G,Z]=Xc(F,k);zc(1,G,0,Z,U,Y,P)},L=Math.max(Re.r0,yt(.45))+.02;q(60,L+.62,1.1,0,(F,k)=>{oi(F,k,"leaf",8,1,22),oi(F,k,"leaf",8,.85,48,22.5),wn(3,60,U=>{let[Y,P]=Ft(.13,U);Oc(F,k.clone().multiply(ce([Y,0,P],[0,U*ot])).multiply(ce([0,0,0],[9*ot,0])),.92)}),Oc(F,k,1.08)}),q(29,L+.5,.78,0,(F,k)=>{oi(F,k,"leaf",8,.8,38);let U=(Y,P,G,Z)=>{let[nt,rt]=Ft(Y,Z),lt=k.clone().multiply(ce([nt,P,rt],[0,Z*ot])).multiply(ce([0,0,0],[G*ot,0],1.25));Ze(F,"stem",k.clone().multiply(ce([nt*.4,0,rt*.4],[0,Z*ot])).multiply(ce([0,0,0],[G*.6*ot,0],[1,P+.02,1])),"#6f8a35"),Ar(F,lt,...Cu)};U(0,.27,0,0),wn(6,0,Y=>U(.14,.2,34,Y))}),q(-113,L+.6,.95,0,(F,k)=>{oi(F,k,"leaf",8,.85,32),oi(F,k,"leaf",8,.8,56,22.5),Oc(F,k,.95)});{let[F,k]=Xc(-138,L+.62);Eu(1,F,0,k,1,-138,[Pu,Iu])}{let[F,k]=Xc(128,L+.62);Eu(1,F,0,k,1.15,128,[Cu,Pu])}{let[F,k]=Ft(B-.34,-57);zc(2,F,E+.005,k,.86,0,(U,Y)=>{oi(U,Y,"blade",6,1,56),oi(U,Y,"blade",6,.85,74,30),wn(6,0,P=>{let[G,Z]=Ft(.05,P);bu(U,Y.clone().multiply(ce([G,0,Z],[0,P*ot])).multiply(ce([0,0,0],[15*ot,0])),.85,.46)}),wn(3,30,P=>{bu(U,Y.clone().multiply(ce([0,0,0],[0,P*ot])).multiply(ce([0,0,.02],[5*ot,0])),.85,.62)})})}for(let F of[121,155,189]){let[k,U]=Ft(yt(N)-.62,F);zc(3,k,N+.012,U,.82,F,(Y,P)=>{oi(Y,P,"leaf",8,.9,30);let G=(Z,nt,rt,lt)=>{let[It,Nt]=Ft(Z,lt);Ze(Y,"stem",P.clone().multiply(ce([It*.4,0,Nt*.4],[0,lt*ot])).multiply(ce([0,0,0],[rt*.6*ot,0],[1,nt+.02,1])),"#6f8a35"),Ar(Y,P.clone().multiply(ce([It,nt,Nt],[0,lt*ot])).multiply(ce([0,0,0],[rt*ot,0],1.25)),...Iu)};G(0,.3,0,0),wn(6,0,Z=>G(.14,.22,34,Z))})}Sp({f1:E,f2:T,h:N,Rs:B}),$n=!0,Ep(g),$n=!1,Ap(g),mp(g),gp(g),vp()},Lu=function(){pe=7,Ht=new Map;let g=xe?"#8c8a72":null;Pn.color.set(g||"#c9b08c"),ke.color.set(g||"#b7b58f"),Ke.color.set(g||"#a9b6ae"),an.color.set(xe?"#f3e7c8":"#ecdfc2"),Mt.length=0;for(let Bt of tt)Bt.traverse(mt=>{mt.isInstancedMesh?(mt.dispose(),mt.userData.kit&&mt.geometry.dispose()):mt.geometry&&!mt.geometry.userData.keep&&mt.geometry.dispose()}),Bt.clear();let{f1:_,f2:x,h:E,rp:T,ht:N}=Re,W=Re.r0+.85,B=[11,4.2,-2.6,-21.4,-29.2,-37,-44.6,-52,-70],H=xe?.036:0;zt(1,In(yt,0,360,0,_),Pn);let q=Math.max(W,Math.min(Re.rt,4.4))+.5;le.scale.set(q,1,q),le.position.y=-.275,le.material=Fe,le.visible=!xe,xe?fp(q):(Le.position.y=-.55,V.value=1);for(let Bt=0;Bt<8;Bt++)zt(2,In(()=>W,B[Bt+1],B[Bt],0,_*Math.min(1,(Bt+1)/7)+(Bt>5?-.004:0)-H),ke);se(2,yt(_)-.16,12,86,_+.03);let L=yt(_)-.05,[F,k]=Ft(L,-83),U=5,Y=(x-_)/(U+1);xe?(zt(3,Na(ct([[.55,_*.3],[.85,_*.8],[1,_+.2],[T-.25,x-.75],[T-.1,x-.4]]),1),Da,Bt=>Bt.position.set(F,0,k)),zt(3,b([[0,x-.45],[T-.06,x-.45],[T-.06,x-.03],[0,x-.03]]),Ke,Bt=>Bt.position.set(F,0,k)),zt(3,b([[0,x-.1],[T-.26,x-.1],[T-.26,x+.01],[0,x+.01]]),un,Bt=>Bt.position.set(F,0,k))):zt(3,b([[0,_*.45],[.35,_*.45],[.7,_],[T-.06,x-.42],[T,x-.38],[T,x],[0,x]]),Ke,Bt=>Bt.position.set(F,0,k));let P=F*(1-T/L),G=k*(1-T/L)+.1;{let Bt=T-.15,mt=st=>{let[pt,Ut]=Ft(Bt,st);return[F+pt,k+Ut]},Lt=-83,Xt=-83;for(;Lt>-250;){let[st,pt]=mt(Lt-2),Ut=Math.atan2(st,pt)/ot;if((Ut<-97||Ut>90)&&Math.hypot(st,pt)<yt(x)+.16)break;Lt-=2}for(;Xt<90;){let[st,pt]=mt(Xt+2);if(Math.hypot(st-P,pt-G)<Re.sw+.38)break;Xt+=2}let Ie=Math.max(5,Math.round(Bt*(Xt-Lt)*ot/.7)),qt=3;bt(3,te,Bt,Lt,Xt-(Xt-Lt)*qt/Ie,x+.02,$t,Ie-qt,F,k);let[cn,At]=mt(Lt),ue=Math.atan2(cn,At)/ot,He=[[cn,x+.02,At]],ft=(st,pt,Ut)=>{let[Jt,Kt]=Ft(pt,st);return He.push([Jt,Ut,Kt]),[Jt,Kt]};for(let st=0;st<8;st++){let pt=-98-50*(st+.5)/8;if(pt>ue-5||st%2&&st<7||st===6)continue;let Ut=x+(E-x)*(st+1)/9,[Jt,Kt]=ft(pt,yt(Ut)-.13,Ut);wt(3,Jt,Ut,Kt,pt,$t)}ft(206,Re.rt-.18,E);for(let st=1;st<He.length;st++)for(let[pt,Ut]of $t.r){let Jt=new X(...He[st-1]),Kt=new X(...He[st]);Jt.y+=pt,Kt.y+=pt;let fe=Kt.clone().sub(Jt),de=fe.length();zt(3,oe((qe=>{let en=qe.attributes.uv;for(let nn=0;nn<en.count;nn++)en.setX(nn,en.getY(nn));return qe})(new gs(Ut,Ut,de,6,3)),1,()=>[st*2.3,pt*9,st*5.1+2]),$e,qe=>{qe.position.copy(Jt).add(Kt).multiplyScalar(.5),qe.quaternion.setFromUnitVectors(new X(0,1,0),fe.normalize())})}window.railA=[Lt,Xt]}let Z=Bt=>Re.sw+Re.sd*(U-1-Bt),nt=yt(_)-.04,rt=Bt=>{let mt=Math.sin(Bt*ot),Lt=Math.cos(Bt*ot),Xt=P*mt+G*Lt;return-Xt+Math.sqrt(Math.max(0,Xt*Xt+nt*nt-P*P-G*G))};for(let Bt=0;Bt<U;Bt++)zt(3,ze(mt=>Math.min(Z(Bt),rt(mt)),P,G,_-.05,_+Y*(Bt+1)-H),Ke);for(let Bt=0;Bt<8;Bt++)zt(3,In(yt,-98-50*(Bt+1)/8,-98-50*Bt/8,_-.05,x+(E-x)*(Bt+1)/9-H),Ke);zt(3,In(yt,97,212,_-.05,E),Ke),bt(3,te,Re.rt-.18,104,206,E,$t,9);let[lt,It]=[-1.69,-.58],Nt=x+2.1;zt(4,b([[0,_],[.46,_],[.42,x+1],[.46,Nt],[0,Nt]],10),ye,Bt=>Bt.position.set(lt,0,It)),xe||zt(4,b([[0,Nt-.06],[.7,Nt-.06],[.36,Nt+.55],[.15,Nt+1.15],[0,Nt+1.5]],10),De,Bt=>Bt.position.set(lt,0,It));let kt=new ei,Vt=new ei;kt.position.set(-.47,_,-.4),kt.rotation.z=-8*ot,Vt.rotation.y=-24*ot,kt.add(Vt),tt[3].add(kt);let _e=N*.57;{let Bt=Gt(1.64,1.5,1.78,1.56,-.3,_e),mt=Bt.attributes.uv;for(let Lt=0;Lt<mt.count;Lt++)mt.setX(Lt,mt.getX(Lt)*.49+(Math.floor(Lt/4)===4||Math.floor(Lt/4)===1?.005:.505));zt(Vt,Bt,xe?ie:an)}zt(Vt,at(1.96,.2,1.76),te,Bt=>Bt.position.y=_e);let Je=2.62,Ae=1.36;if(!xe){for(let Bt of[-1,1])for(let mt of[-1,1])zt(Vt,at(.24,N-_e,.24),te,Lt=>Lt.position.set(Bt*.8,(N+_e)/2,mt*.68));zt(Vt,at(1.94,.18,1.7),te,Bt=>Bt.position.y=N),zt(Vt,Rt(1.78,1.5,N+.05,1.08),an);for(let Bt of[-1,1]){let mt=Math.hypot(Je/2,Ae*.98);zt(Vt,at(mt+.06,.13,2.25),De,Lt=>{Lt.position.set(Bt*Je/4,N-.1+Ae/2+.05,0),Lt.rotation.z=-Bt*Math.atan2(Ae*.98,Je/2)})}}let Ge=(N-_e)*.42,rn=new ei,Tn=new ei;rn.position.y=N-.05,Tn.position.y=-.3,rn.add(Tn),Vt.add(rn),zt(rn,z([[0,.6],[.29,.585],[.36,.3],[.5,.035],[.565,-.03],[.605,-.045],[.645,-.02],[.655,.02],[.64,.055],[.605,.085],[.575,.115],[.583,.128],[.583,.15],[.56,.165],[.515,.235],[.475,.33],[.448,.44],[.432,.54],[.44,.552],[.44,.585],[.428,.597],[.417,.67],[.424,.68],[.424,.7],[.412,.712],[.385,.8],[.335,.89],[.255,.955],[.15,.99],[0,1]],72),mn,Bt=>{Bt.scale.setScalar(Ge),Bt.position.y=-.11-Ge}),zt(Tn,new _s(.1,1),Qt,Bt=>Bt.position.y=.15-Ge*1.02),zt(rn,new gs(.035,.035,.3,8),te,Bt=>Bt.position.y=-.07),Be.hang=rn,Be.clap=Tn,Be.size=Ge,rn.traverse(Bt=>Bt.layers.set(1));{let Bt=mt=>{let Lt=wi(mt);return Lt>-148&&Lt<-98?x+(E-x)*(Math.floor((-98-Lt)/50*8)+1)/9:Lt>97||Lt<-98?E:_};xe?(sn={},je(Bt),zt(1,Na(dn(0,_),1),Da),zt(3,Na(dn(_,E-.2,99,211),1),Da),zt(3,Na(dn(_,x,210,264),1),Da)):(Yt=()=>-9,me=()=>0)}if(xe){kt.updateWorldMatrix(!0,!0);let Bt=Vt.matrixWorld.clone(),mt=_/7,Lt=At=>{if(At=wi(At),At>B[0]||At<-70)return 0;for(let ue=0;ue<8;ue++)if(At>=B[ue+1])return Math.min(7,ue+1)*mt;return 0};Tr(1,yt,0,360,0,_,{ch:mt,hide:(At,ue,He)=>{let ft=wi(At),st=Math.min(Lt(ft-3),Lt(ft+3));return Yt(At,ue+He/2)>.24||ue+He<=st+.01||ft<-52&&ft>-70}}),ts(1,yt(_)+.09,-52,97,_-.13,.16,.4,.62,{red:.08});for(let At=0;At<7;At++)Tr(2,()=>W,-70,B[Math.max(0,At)]-0,At*mt,ue=>Math.min((At+1)*mt,Lt(ue)-.14),{ch:mt,n0:1,hide:(ue,He,ft)=>Lt(ue)-.14-He<.05});for(let At=0;At<8;At++){let ue=_*Math.min(1,(At+1)/7),He=(B[At]+B[At+1])/2,ft=(B[At]-B[At+1])*ot,st=yt(ue)-.05,pt=2,Ut=(W+.05-st)/pt;for(let Jt=0;Jt<pt;Jt++){let Kt=st+Ut*(Jt+.5),fe=ft*Kt>.95?2:1;for(let de=0;de<fe;de++){let qe=(B[At]-B[At+1])/fe,en=ue+.005+C(-.004,.006);C(),C(),qn(2,B[At+1]+qe*de,B[At+1]+qe*(de+1)+(de===fe-1?1.5:0),st+Ut*Jt,st+Ut*(Jt+1)+(Jt===pt-1?.02:0),en,.15,Wi(.12))}}if(At<7)for(let Jt=0;Jt<3;Jt++){let Kt=(W-st)/3,[fe,de]=Ft(st+Kt*(Jt+.5),B[At]-.35);bi(2,.12,mt-.17,Kt-.02,[fe,ue-.145-(mt-.15)/2,de],[0,B[At]*ot,0],Wi())}}for(let At=0;At<7;At++){let ue=yt(At*mt)-.05,He=W-ue,ft=0;for(;ft<He-.1;){let st=Math.min(He-ft,Oe(Sr)),[pt,Ut]=Ft(ue+ft+st/2,-70);bi(2,.16,mt-.02-(At===6?.14:0),st-.02,[pt+.03*Math.sin(-160*ot),(At+.5)*mt-(At===6?.07:0),Ut+.03*Math.cos(-160*ot)],[0,-70*ot,0],Wi()),ft+=st}}let Xt=(E-_)/Math.round((E-_)/mt),Ie=At=>{let ue=wi(At);return ue>-148&&ue<-98?x+(E-x)*(Math.floor((-98-ue)/50*8)+1)/9:E};Tr(3,yt,97,262,_,At=>Ie(At)-.13,{ch:Xt,red:.09,hide:(At,ue,He)=>Yt(At,ue+He/2)>.24}),ts(3,Re.rt+.06,97,212,E-.13,.17,.38,.6,{red:.08});for(let At=0;At<8;At++){let ue=x+(E-x)*(At+1)/9,He=-98-50*(At+1)/8,ft=-98-50*At/8,st=yt(ue)+.05,pt=5,Ut=(st-.75)/pt;for(let Jt=0;Jt<pt;Jt++){let Kt=ue+.005+C(-.004,.006);C(),C(),qn(3,He,ft+1.5,.75+Ut*Jt,.75+Ut*(Jt+1),Kt,.15,Wi(.1))}}{let[At,ue]=Ft(1,97),He=Re.rt-.05;for(let st=0,pt=Math.round((E-_)/mt);st<pt;st++){let Ut=(E-.13-_)/pt,Jt=_+(st+.5)*Ut,Kt=yt(Jt)-.02,fe=.35;for(;fe<Kt-.08;){let de=Math.min(Kt-fe,Oe(Sr));bi(3,de-.02,Ut-.02,.17,[At*(fe+de/2)+.035*Math.sin(7*ot)*-1+-0,Jt,ue*(fe+de/2)+.045+C(-.008,.016)],[C(-.012,.012),7*ot,C(-.008,.008)],Wi(.1)),fe+=de}}let ft=.4;for(;ft<He;){let st=Math.min(He-ft,.62);bi(3,st-.018,.17,.36,[At*(ft+st/2),E-.045,ue*(ft+st/2)-.08],[0,7*ot,0],Wi(.08)),ft+=st}}zt(3,In(At=>Re.rt-.3,99,212.6,E-.05,E+.015),un),dt(()=>{pe=9127;let At=Ft(1,212),ue=[-At[1],At[0]],He=Re.rt/3.8,ft=E+.015,st=(pt,Ut,Jt,Kt,fe,de,qe=.12,en=.034)=>{let nn=At[0]*pt+ue[0]*Ut,Ve=At[1]*pt+ue[1]*Ut;if(Math.hypot(nn,Ve)+Jt*.4>Re.rt-.36||Math.hypot(nn+.05,Ve+.4)<1+Jt*.5)return;let fn=Math.atan2(-At[1],At[0])+fe;K=.7,bi(3,Jt,qe,Kt,[nn,ft+en-qe/2+C(-.006,.008),Ve],[C(-.022,.022),fn,C(-.022,.022)],de||Oe(["#d8d3c0","#dccfae","#c4c7bc","#e2d9bf"])),K=0,Mt.push([nn,Ve,Jt,Kt,fn])};for(let pt=1.16;pt<Re.rt-.44;){let Ut=Math.min(Oe([.4,.52,.64]),Re.rt-.4-pt);if(Ut<.16)break;let Jt=C(.22,.4);st(pt+Ut/2,Jt/2-.055,Ut-.024,Jt,C(-.025,.025),0,.14),pt+=Ut}for(let[pt,Ut,Jt]of[[.47,.74,.05],[.74,.46,.09]])for(let Kt=1.22+pt*.55;Kt<Re.rt-.5;){let fe=Oe([.34,.44,.54]);C()<Ut&&st(Kt+fe/2+C(-Jt,Jt),pt+C(-Jt,Jt),fe-.05,C(.19,.25),C(-Jt,Jt)*2.4),Kt+=fe+C(0,.1)}for(let[pt,Ut,Jt,Kt,fe,de]of[[1.02,1.72,.44,.26,.24],[1.06,2.3,.4,.24,-.18],[1.42,1.98,.42,.26,.12,"#b8694c"],[1.8,1.78,.4,.25,-.36],[2.16,2.02,.38,.25,.22],[2.58,1.84,.34,.23,-.2],[3.02,1.98,.3,.21,.3]])st(Ut*He,pt*He,Jt,Kt,fe,de,.12,.026)}),Tr(3,()=>T-.03,0,360,x-.42,x-.14,{cx:F,cz:k,n0:1,red:.2}),ts(3,T+.03,0,360,x-.14,.17,.36,.52,{cx:F,cz:k,red:.14});let qt=(At,ue)=>Math.hypot(At-F,ue-k)<T-.25||ue<G-.75,cn=(At,ue,He,ft,st,pt)=>{let Ut=[],Jt=null;for(let Kt=0;Kt<=240;Kt++){let fe=-180+Kt*1.5,[de,qe]=Ft(At(fe),fe),en=[P+de,G+qe];if(qt(...en)){Jt=null;continue}Jt||Ut.push(Jt=[]),Jt.push(en)}for(let Kt of Ut){let fe=[0];for(let on=1;on<Kt.length;on++)fe.push(fe[on-1]+Math.hypot(Kt[on][0]-Kt[on-1][0],Kt[on][1]-Kt[on-1][1]));let de=fe.at(-1);if(de<.2)continue;let qe=on=>{let fn=1;for(;fn<fe.length-1&&fe[fn]<on;)fn++;let Dn=(on-fe[fn-1])/(fe[fn]-fe[fn-1]||1);return[Kt[fn-1][0]+(Kt[fn][0]-Kt[fn-1][0])*Dn,Kt[fn-1][1]+(Kt[fn][1]-Kt[fn-1][1])*Dn]},en=Math.max(1,Math.round(de/.46)),nn=de/en,Ve=pt?nn/2:0;for(let on=0;on<en+(pt?1:0);on++){let fn=Math.max(0,on*nn-Ve),Dn=Math.min(de,(on+1)*nn-Ve);if(Dn-fn<.08)continue;let Un=qe(fn),Ue=qe(Dn),ln=Ue[0]-Un[0],ai=Ue[1]-Un[1],qi=Math.hypot(ln,ai),xt=Math.min(.09,qi*qi/8/Math.max(.3,Math.hypot((Un[0]+Ue[0])/2-P,(Un[1]+Ue[1])/2-G))),Wt=ai/qi,re=-ln/qi,We=((Un[0]+Ue[0])/2-P)*Wt+((Un[1]+Ue[1])/2-G)*re<0?-1:1,xn=Wt*We,Hn=re*We;bi(3,qi-.018,He,ft,[(Un[0]+Ue[0])/2+xn*(st+xt-ft/2),ue+He/2+C(-.004,.005),(Un[1]+Ue[1])/2+Hn*(st+xt-ft/2)],[C(-.008,.008),Math.atan2(xn,Hn)+C(-.008,.008),C(-.006,.006)],Wi(.14))}}};for(let At=0;At<U;At++){let ue=Z(At),He=_+Y*(At+1),ft=st=>Math.min(ue,rt(st));if(cn(ft,He-.15,.155,Math.min(.44,ue*.9),.04,At%2),cn(ft,He-Y+.005,Y-.165,.17,.02,!(At%2)),At===U-1)for(let st=1;ue-st*.42>.12;st++)cn(pt=>Math.min(ue,rt(pt))-st*.42,He-.155,.155,.44,.03,st%2)}zt(2,b([[0,_-.06],[yt(_)-.29,_-.06],[yt(_)-.29,_+.012],[0,_+.012]],72),Tp),ri(2,yt(_)-.3,_,(At,ue)=>{let He=wi(Math.atan2(At,ue)/ot);return!(He>97||He<-98)&&Math.hypot(At-P,ue-G)>Z(0)-.12&&Math.hypot(At+.47,ue+.4)>.75&&!(Ua&&Math.hypot(At-Ft(yt(_)-.72,78)[0],ue-Ft(yt(_)-.72,78)[1])<.36)}),dt(()=>{let ft=N+Ae+.1,st=xt=>.17*(xt/1.2)**2-.05,pt=xt=>ft-1.62*(.46*xt+.54*(1-Math.pow(Math.max(0,1-xt),1.65))),Ut=xt=>Math.atan2(pt(xt-.01)-pt(Math.min(1,xt+.01)),1.46*(Math.min(1,xt+.01)-xt+.01)),Jt=(xt,Wt,re,We,xn,Hn,Wn=9,Rn=[0,0,1])=>wr(Vt,[...Array(Wn+1)].map((li,bn)=>{let ti=bn/Wn,Ni=Math.sin(Math.PI*ti)*re,Cn=Wt[0]-xt[0],Ci=Wt[1]-xt[1],Ui=Math.hypot(Cn,Ci)||1;return[xt[0]+Cn*ti-Ci/Ui*Ni,xt[1]+Ci*ti+Cn/Ui*Ni,xt[2]+(Wt[2]-xt[2])*ti]}),We,xn,Rn,Hn),Kt="#a9793f";Dt("wood",()=>{for(let xt of[-1,1])for(let Wt of[-1,1])Ei("low",()=>w(4,[xt*.86,-.05,Wt*.78],[xt*.92,_e-.05,Wt*.8],.25,.25,Bt)),Ei("sunpost",()=>w(4,[xt*.83,_e+.05,Wt*.7],[xt*.79,N+.02,Wt*.68],.23,.23,Bt));for(let xt of[-1,1])Ei("lowbeam",()=>{w(4,[-.9,.1,xt*.82],[.9,.1,xt*.82],.2,.15,Bt),w(4,[-1.1,_e-.02,xt*.9],[1.1,_e+.02,xt*.9],.26,.2,Bt)}),Ei("sunbeam",()=>w(4,[-1.04,N+.03,xt*.74],[1.04,N-.01,xt*.74],.22,.2,Bt)),Et=xt<0,Ei("lowbrace",()=>w(4,[-.3,_e-.74,xt*.815],[.3,_e-.74,xt*.815],.1,.08,Bt)),Et=!1;for(let xt of[-1,1])Ei("lowbeam",()=>w(4,[xt*.98,_e,-.84],[xt*.98,_e,.84],.24,.2,Bt)),Ei("sunbeam",()=>w(4,[xt*.9,N+.01,-.72],[xt*.9,N+.01,.72],.2,.18,Bt)),Ei("lowbeam",()=>{w(4,[xt*.88,.1,-.7],[xt*.88,.1,.7],.18,.13,Bt),w(4,[xt*.905,_e*.54,-.7],[xt*.905,_e*.54,.7],.14,.1,Bt)});for(let xt=0;xt<6;xt++)bi(4,1.86,.05,.265,[0,_e+.1+.006*(xt%2),-.7+.28*xt],[0,.01*(xt%3-1),0],"#8a5633",Bt)});for(let xt of[-1,1])for(let Wt of[-1,1])Jt([Wt*.82,_e-1.02,xt*.82],[Wt*.16,_e-.1,xt*.82],Wt*.12,.15,.11,"#7a5030"),Jt([Wt*.76,N-.74,xt*.7],[Wt*.24,N-.06,xt*.7],Wt*.13,.13,.12),wr(Vt,[[.52,0],[.4,.02],[.27,.07],[.17,.15],[.11,.22]].map(([re,We])=>[Wt*.88,_e-re,xt*(.86+We)]),.16,.16,[1,0,0],"#7a5030");let fe=new Zs,de=9;fe.moveTo(-.9,N);for(let xt=de;xt>=-de;xt--){let Wt=Math.abs(xt)/de*.62;fe.lineTo(-Math.sign(xt)*1.46*Wt,Math.max(N+.02,pt(Wt)-.1))}fe.lineTo(.9,N),zt(Vt,new sa(fe,{depth:1.44,bevelEnabled:!1}),an,xt=>xt.position.z=-.72),Dt("wood",()=>{for(let xt of[-1,1]){Ei("sunpost",()=>w(4,[0,N+.05,xt*.735],[0,ft-.22,xt*.735],.15,.09,Bt));for(let Wt of[-1,1])w(4,[Wt*.62,N+.06,xt*.735],[Wt*.08,N+.62,xt*.735],.11,.08,Bt)}});let qe=[],en=10,nn=8,Ve=(xt,Wt,re,We)=>{let xn=Wt/en,Hn=-1.2+2*1.2*re/nn,Wn=Ut(xn);return[xt*(1.46*xn+Math.sin(Wn)*We*(Wt?1:0)),pt(xn)+st(Hn)+Math.cos(Wn)*We,Hn]},on=(xt,...Wt)=>{let[re,We,xn,Hn]=xt?Wt:[Wt[0],Wt[3],Wt[2],Wt[1]];qe.push(...re,...We,...xn,...re,...xn,...Hn)};for(let xt of[-1,1]){let Wt=xt>0;for(let re=0;re<en;re++)for(let We=0;We<nn;We++)on(Wt,Ve(xt,re,We,.03),Ve(xt,re,We+1,.03),Ve(xt,re+1,We+1,.03),Ve(xt,re+1,We,.03)),on(Wt,Ve(xt,re,We,-.07),Ve(xt,re+1,We,-.07),Ve(xt,re+1,We+1,-.07),Ve(xt,re,We+1,-.07));for(let re=0;re<en;re++)on(Wt,Ve(xt,re,0,-.07),Ve(xt,re,0,.03),Ve(xt,re+1,0,.03),Ve(xt,re+1,0,-.07)),on(Wt,Ve(xt,re,nn,.03),Ve(xt,re,nn,-.07),Ve(xt,re+1,nn,-.07),Ve(xt,re+1,nn,.03));for(let re=0;re<nn;re++)on(Wt,Ve(xt,en,re,.03),Ve(xt,en,re+1,.03),Ve(xt,en,re+1,-.07),Ve(xt,en,re,-.07)),on(Wt,Ve(xt,0,re,.03),Ve(xt,0,re,-.07),Ve(xt,0,re+1,-.07),Ve(xt,0,re+1,.03))}let fn=new gn;fn.setAttribute("position",new Te(qe,3)),fn.computeVertexNormals(),zt(Vt,fn,Qt);let Dn=10,Un=9;for(let xt of[-1,1])Dt("slate",()=>{for(let Wt=0;Wt<Dn;Wt++){let re=-1.23,We=0;for(;re<1.2-.02;){let xn=Math.min(1.23-re,2.4/Un*C(.72,1.28)),Hn=1.2+.03-re-xn<.12?1.2+.03-re:xn,Wn=re+Hn/2;re+=Hn;let Rn=Math.min(1,(Wt+.55+C(-.05,.09))/Dn),li=Ut(Math.min(.97,Rn)),bn=.085+C(0,.03),ti=1-Rn,Ni=Math.max(0,Math.min(.92,(ti-.5)*1.6+C(-.35,.35)+.25*et(Wn*1.6+xt,Wt*.5,4))),Cn=new Me(Oe(hs));C()<.16&&Cn.lerp(new Me("#8fc4bd"),.5),Ni>0&&Cn.lerp(new Me(Oe(["#a9b545","#8a9a3a","#c0c558"])),Ni),bi(4,.268+(Wt===Dn-1?.03:0),.052,Hn-.014,[xt*(1.46*Rn+Math.sin(li)*bn),pt(Rn)+st(Wn)+Math.cos(li)*bn,Wn],[C(-.03,.03),C(-.035,.035),-xt*(li-.1)+C(-.02,.02)],"#"+Cn.getHexString(),Bt)}}},xt<0?1:0);for(let xt=0;xt<9;xt++)Dt("stone",()=>{let Wt=-1.2+2.4*(xt+.5)/9,re=(st(Wt+.13)-st(Wt-.13))/.26;bi(4,.3,.13,.285,[C(-.012,.012),ft+st(Wt)+.105+C(-.01,.012),Wt],[-Math.atan(re),C(-.04,.04),C(-.05,.05)],Oe(xt>2&&xt<7?["#a9b545","#b9c052","#93a23e"]:["#2f8a80","#46a091","#2b7086"]),Bt)});for(let xt of[-1,1])wr(Vt,[[-.05,.2],[.07,.09],[.19,.01],[.31,-.04],[.42,-.05]].map(([Wt,re])=>[0,ft+st(1.2)+Wt,xt*(1.2-re)]),.23,.23,[1,0,0],"#3f9f8f",.38);Dt("wood",()=>{for(let xt of[-1,1])for(let Wt of[-1,1]){let re=We=>[Wt*1.46*We*1.012,pt(We)+st(1.2)-.075,xt*(1.165+.004*Wt)];wr(Vt,[...Array(11)].map((We,xn)=>re(xn/10*1.015)),.22,.11,[0,0,1],"#8a5a30");for(let We of[.3,.6,.88]){let xn=re(We);w(4,[xn[0]-Wt*.05,xn[1]-.17,xt*(1.2-.42)],[xn[0]-Wt*.05,xn[1]-.17+.01,xt*(1.2+.05)],.13,.12,Bt,Kt)}}for(let xt of[-1,1])for(let Wt=0;Wt<6;Wt++){let re=-.92+.368*Wt;w(4,[xt*1.46*.6,pt(.6)+st(re)-.16,re],[xt*1.46*.985,pt(.985)+st(re)-.13,re],.1,.11,Bt,Kt)}});let Ue=(xt,Wt,re,We=1,xn="#7a4a2c")=>{let Hn=.018+.036*Wt,Wn=(bn,ti,Ni,Cn,Ci)=>{let Ui=bn.length>2,es=Cn<.7?.05:.08*(We>1?1.7:1),ds=Hn*Cn*(Cn<.7?1:We)-es/2;Ei(Ci==="#7a4a2c"?"frame":null,()=>w(4,[bn[0],bn[1],ds],[ti[0],ti[1],ds],Ni,es,xt,Ci))},Rn=Wt/2,li=re-Rn;zt(tt[3],at(1,1,1),Pt,bn=>{bn.matrixAutoUpdate=!1,bn.matrix.copy(xt.clone().multiply(new Ne().makeTranslation(0,(li+Rn*.4)/2,-.01)).multiply(new Ne().makeScale(Wt,li+Rn*.4,.03)))}),zt(tt[3],new gs(Rn,Rn,.03,14).rotateX(Math.PI/2),Pt,bn=>{bn.matrixAutoUpdate=!1,bn.matrix.copy(xt.clone().multiply(new Ne().makeTranslation(0,li,-.01)))}),Dt("wood",()=>{let bn=Wt*.2;for(let Cn of[-1,1])Wn([Cn*(Rn+bn*.3),-.02],[Cn*(Rn+bn*.3),li+.02],bn,1,xn);let ti=5;for(let Cn=0;Cn<ti;Cn++){let Ci=180*Cn/ti-4,Ui=180*(Cn+1)/ti+4,es=ds=>[Math.cos(ds*ot)*(Rn+bn*.3),li+Math.sin(ds*ot)*(Rn+bn*.3)];Wn(es(Ci),es(Ui),bn*1.05,1.12,Cn===2?Kt:xn)}Wn([-Rn-bn*1.3,-bn*.4],[Rn+bn*1.3,-bn*.4],bn*1.1,1.7,xn);let Ni=Wt*.055;for(let Cn=-3;Cn<=3;Cn++)for(let Ci of[-1,1]){let Ui=[];for(let es=0;es<=24;es++){let ds=re*es/24,Xu=Ci*(ds-re/2)*.62+Cn*Wt*.3,Fp=ds<li?Rn:Math.sqrt(Math.max(0,Rn*Rn-(ds-li)**2));Math.abs(Xu)<Fp&&Ui.push([Xu,ds])}Ui.length>3&&Wn(Ui[0],Ui.at(-1),Ni,Ci>0?.5:.42,"#9a6a40")}})};Ue(Bt.clone().multiply(ce([0,_e-1.92,.766],[.0074,0])),.5,.86,2.15),Et=!0,Ue(Bt.clone().multiply(ce([0,_e-1.92,-.766],[.0074,Math.PI])),.5,.86,2.15),Ue(Bt.clone().multiply(ce([.87,_e-1.15,0],[.0172,Math.PI/2])),.42,.62),Et=!1;{let xt;for(let Wt of[-18,162]){xt=pe;let[re,We]=Ft(.405,Wt);Ue(ce([lt+re,x+1.16,It+We],[.0346,Wt*ot]),.19,.42)}pe=pe+(pe-xt)|0}let ln=[[.86,Nt-.1],[.6,Nt+.16],[.4,Nt+.56],[.25,Nt+1.05],[.12,Nt+1.55],[0,Nt+2]],ai=xt=>{for(let Wt=0;Wt<ln.length-1;Wt++)if(xt<=ln[Wt+1][1]){let[re,We]=[ln[Wt],ln[Wt+1]];return re[0]+(We[0]-re[0])*(xt-re[1])/(We[1]-re[1])}return 0},qi=[15,14,12,11,9,8,7,5];zt(4,b([[0,Nt-.1],[.8,Nt-.1],...ln.slice(1).map(([xt,Wt])=>[Math.max(0,xt-.03),Wt])],14),Qt,xt=>xt.position.set(lt,0,It)),Dt("slate",()=>qi.forEach((xt,Wt)=>{let re=Nt-.13+[0,.16,.35,.56,.78,1.02,1.26,1.48][Wt],We=.3,xn=ai(re),Hn=ai(re+We),Wn=(Hn-xn)/We,Rn=(xn+Hn)/2+.045;for(let li=0;li<xt;li++){let bn=360*(li+Wt%2*.5+C(-.06,.06))/xt,[ti,Ni]=Ft(Rn+C(0,.016),bn),Cn=new Me(Oe(hs));C()<.16&&Cn.lerp(new Me("#8fc4bd"),.5),bi(4,2*(xn+.05)*Math.tan(Math.PI/xt)*C(.92,1.02),We*Math.hypot(1,Wn)*.98,.055,[lt+ti,re+We/2+C(-.025,.012),It+Ni],[Math.atan(Wn)-.07,bn*ot,C(-.03,.03)],"#"+Cn.getHexString())}}),0),zt(4,b([[0,Nt+1.6],[.155,Nt+1.6],[.17,Nt+1.66],[.085,Nt+1.8],[.04,Nt+2.14],[.034,Nt+2.18],[.062,Nt+2.23],[.062,Nt+2.28],[0,Nt+2.33]],10),Qt,xt=>xt.position.set(lt,0,It)),Dt("wood",()=>{for(let xt=0;xt<8;xt++){let[Wt,re]=Ft(.47,xt*45+15),[We,xn]=Ft(.66,xt*45+15);w(4,[lt+Wt,Nt-.42,It+re],[lt+We,Nt-.12,It+xn],.09,.09,null,Kt)}}),ts(4,.5,0,360,x,.17,.16,.3,{cx:lt,cz:It}),ts(4,.49,0,360,x+.17,.15,.14,.3,{cx:lt,cz:It})})}for(let Bt=0;Bt<Q;Bt++)for(let mt=0;mt<Q;mt++){let Lt=((mt+.5)/Q-.5)*9,Xt=((Bt+.5)/Q-.5)*9,Ie=(()=>{let qt=Math.hypot(Lt,Xt),cn=wi(Math.atan2(Lt,Xt)/ot);if(qt<Re.rt){if(cn>97||cn<=-148)return E;if(cn<-98)return x+(E-x)*(Math.min(7,Math.floor((-98-cn)/50*8))+1)/9}if(Math.hypot(Lt-F,Xt-k)<T)return x;let At=Math.hypot(Lt-P,Xt-G);for(let ue=U-1;ue>=0;ue--)if(At<Z(ue)&&qt<yt(_))return _+Y*(ue+1);return qt<yt(_)?_:0})();it[(Bt*Q+mt)*4]=Math.round(Ie/8*255),it[(Bt*Q+mt)*4+3]=255}gt.value.needsUpdate=!0,Ln(),pe=1760306975,M.value=Math.max(Re.r0,yt(.45)),O.value.set(xe?1:0,x),D.value=_,R.value.set(P,G,Z(0)+.07,Re.sd),j.value.set(_,Y,x),Ua&&Rp({px:F,pz:k,ex:P,ez:G,f1:_,f2:x,h:E,rp:T,Rs:W,SR:Z,reach:rt,n:U,ri:Y}),fi(),e(),tt.forEach((Bt,mt)=>Bt.visible=mt<Bn),mi.stale=!0;let[Di,Kn]=Ft(Re.r0+.36,-12);jt.position.set(Di,_*3/7,Kn),Bn<2&&jt.position.set(...(([Bt,mt])=>[Bt,_,mt])(Ft(1.4,10)))},Nu=function(g,_){let x=Du(0,g==="top"?Re.h:(Re.f1+Re.ht+1.2)*.46-.42,0),E=Us.clientWidth/Us.clientHeight,T=Du(...Cp[g]).normalize().multiplyScalar(Math.max(29.92,Math.min(23.8/E,34.2),20.6/E)*(Re.f1+Re.ht+4)/11.5),N=x.clone().add(T);_?(pi.target.copy(x),Vn.position.copy(N)):bs=[x,N]},Pp=function(){mi.stale=!1,tt.forEach(B=>B.updateWorldMatrix(!0,!0));let g=new lo,_=new X(0,-1,0),x=[];n.traverse(B=>{B.name==="plants"&&x.push(B)});let E=Math.max(Re.r0,yt(.45))+.02,T=Re.r0+.85,N=[[60,E+.62,3],[155,yt(Re.h)-.62,9],[-57,T-.34,5],[-138,E+.62,3]],W=0;for(let B of mi.list){if(B.kind!=="f")continue;let[H,q,L]=N[W++],[F,k]=Ft(q,H),[U,Y]=Ft(1,H),P=-9;for(let[Z,nt]of[[0,0],[.05,0],[-.05,0],[0,.05],[0,-.05]]){g.set(new X(F+Z,L===9?Re.h+2.2:L===5?Re.f1+2:2.6,k+nt),_);let rt=g.intersectObjects(x,!1)[0];rt&&rt.point.y>P&&(P=rt.point.y,B.perch=rt.point.clone().setY(P+.015))}B.on=P>-9,B.out=[U,Y];let G=L===5?.62:L===9?.1:.26;B.amp=L===5?.5:.56,B.home=B.on&&B.perch.clone().add(new X(U*G,L===5?.16:.34,Y*G)),B.face=new X(Y*.75+U*.5,0,-U*.75+Y*.5).normalize()}},Fu=function(g){mi.stale&&Pp();let _=Ua&&Bn===4;if(mi.scene.visible=_,!!_)for(let x of mi.list){let E=x.g;if(E.visible=x.kind!=="f"||x.on,!E.visible)continue;let T=0;if(x.kind==="f"){let L=(g+x.sd*2.3)/(17+x.sd%5)%1;T=qc(.5,.6,L)*(1-qc(.93,1,L))}mi.calm&&x.kind==="f"&&(T=1),Fa(x,g,Oa),Fa(x,g+.05,Uu),Es.copy(Uu).sub(Oa);let N=Math.max(-.6,Math.min(.6,Es.y/Math.max(.004,Math.hypot(Es.x,Es.z))));Es.y=0,Es.normalize(),T>0&&(Oa.lerp(x.perch,T),Es.lerp(x.face,T).normalize()),E.position.copy(Oa),E.rotation.set(-N*.35*(1-T)-.12*T,Math.atan2(Es.x,Es.z),0,"YXZ");let W=qc(-.55,.15,Math.sin(g*.9+x.sd)),B=.18+(.12+.88*W)*(.52+.62*Math.sin(g*33+x.sd*3)),H=1.16+.3*Math.sin(g*1.3+x.sd),q=Math.max(-.45,B*(1-T)+H*T);x.R.rotation.z=q,x.L.rotation.z=-q;for(let L of x.m)L.color.copy(L.userData.c).multiplyScalar(1.04-.12*Math.abs(Math.sin(q)));for(let L of x.lm)L.color.copy(L.userData.c).multiplyScalar(1.03-.27*Math.max(0,Math.sin(q)))}},Lp=function(){let g=i.getDrawingBufferSize(new Ot);if(Nn.q||(Nn.q=new di(new Js(2,2),new Ki({uniforms:{a:{value:null},b:{value:null}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"uniform sampler2D a;uniform highp sampler2D b;varying vec2 v;void main(){gl_FragColor=vec4(texture2D(a,v).rgb,1.);gl_FragDepth=texture2D(b,v).r;}",depthFunc:Yr,toneMapped:!1})),Nn.q.frustumCulled=!1,Nn.s=new ur,Nn.s.add(Nn.q),Nn.c=new mr),!Nn.t||Nn.t.image.width!==g.x||Nn.t.image.height!==g.y){Nn.t?.dispose(),Nn.d?.dispose(),Nn.t=new Wo(g.x,g.y),Nn.t.minFilter=Nn.t.magFilter=Xn,Nn.d=new Ai(g.x,g.y,{depthTexture:new os(g.x,g.y,Gi),minFilter:Xn,magFilter:Xn});let E=Nn.q.material.uniforms;E.a.value=Nn.t,E.b.value=Nn.d.depthTexture}Vn.layers.set(0),i.render(n,Vn),i.copyFramebufferToTexture(Nn.t);let _=[],x=n.background;n.traverse(E=>{E.isMesh&&(_.push([E,E.material]),E.material=E.customDepthMaterial||Ip)}),n.background=null,i.setRenderTarget(Nn.d),i.clear(),i.render(n,Vn),i.setRenderTarget(null);for(let[E,T]of _)E.material=T;n.background=x,Vn.layers.enable(1),Nn.ok=!0},Zc=function(){if(Eo)return Eo;let g=430,_=8.5,x=Math.floor(Os*_),E=[[.56,1,1],[.563,.67,.9],[.92,1,.65],[.926,1.6,.55],[1.19,2.2,.46],[1.7,1.3,.36],[2,1.4,.3],[2.74,1.15,.2],[3,1.1,.16],[3.76,.75,.11],[4.07,.8,.08]],T=0;return Eo=[0,1].map(N=>{let W=new Float32Array(x);E.forEach(([q,L,F],k)=>{let U=2*Math.PI*g*q*(1+(N?7e-4:-7e-4)*(k%2?1:-1))/Os,Y=Math.exp(-5.8/(Os*_*F)),P=2*Math.cos(U),G=-Math.sin(U),Z=0,nt=L;for(let rt=0;rt<x;rt++){W[rt]+=Z*nt;let lt=P*Z-G;G=Z,Z=lt,nt*=Y}});let B=91+N,H=0;for(let q=0;q<Os*.05;q++)B=B*16807%2147483647,H+=.35*(B/1073741823-1-H),W[q]+=H*5*Math.exp(-q/(Os*.006));for(let q=0;q<90;q++)W[q]*=q/90;for(let q=0;q<Os*.4;q++)W[x-1-q]*=q/(Os*.4);for(let q=0;q<x;q++)T=Math.max(T,Math.abs(W[q]));return W}),Eo.forEach(N=>{for(let W=0;W<x;W++)N[W]/=T}),Eo},Np=function(){try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}try{if(!Ir){let x=new DataView(new ArrayBuffer(16044)),E=(T,N)=>{for(let W=0;W<N.length;W++)x.setUint8(T+W,N.charCodeAt(W))};E(0,"RIFF"),x.setUint32(4,36+8e3*2,!0),E(8,"WAVEfmt "),x.setUint32(16,16,!0),x.setUint16(20,1,!0),x.setUint16(22,1,!0),x.setUint32(24,8e3,!0),x.setUint32(28,16e3,!0),x.setUint16(32,2,!0),x.setUint16(34,16,!0),E(36,"data"),x.setUint32(40,8e3*2,!0),Ir=new Audio(URL.createObjectURL(new Blob([x.buffer],{type:"audio/wav"}))),Ir.loop=!0,Ir.setAttribute("playsinline","")}let g=Ir.play();g&&g.catch(()=>{}),clearTimeout(zu),zu=setTimeout(()=>Ir.pause(),12e3)}catch{}},Jc=function(g){try{if(!Xi){let B=new(window.AudioContext||window.webkitAudioContext),H=B.createDynamicsCompressor(),q=B.createGain(),L=B.createAnalyser();H.threshold.value=-10,H.ratio.value=12,H.attack.value=.002,q.gain.value=1.25,L.fftSize=2048,H.connect(q).connect(L).connect(B.destination),Xi={C:B,out:H,an:L,buf:null};let F=window.BELL_FILE;F&&(Xi.wait=F.then(k=>B.decodeAudioData(k)).then(k=>{let U=k.getChannelData(0),Y=0;for(;Y<U.length&&Math.abs(U[Y])<.02;)Y++;Xi.skip=Math.max(0,Y/k.sampleRate-.002),Xi.buf=k}).catch(()=>{}).then(()=>{Xi.wait=null}))}let{C:_,out:x}=Xi;if(_.state!=="running"&&_.resume(),Xi.wait){Xi.wait.then(()=>Jc(g));return}let E=Xi.buf;if(!E){let B=Zc();E=_.createBuffer(2,B[0].length,Os),E.copyToChannel(B[0],0),E.copyToChannel(B[1],1),Xi.buf=E}let T=_.createBufferSource(),N=_.createGain(),W=_.createBiquadFilter();W.type="lowpass",W.frequency.value=1400+9e3*g,N.gain.value=g,T.buffer=E,T.connect(W).connect(N).connect(x),T.start(0,Xi.skip||0),Be.count=(Be.count||0)+1}catch(_){console.warn(_)}},Kc=function(){if(Np(),Jc(1),Be.hits=0,mi.calm)return;let g=Be.v>=0?1:-1;Be.v=g*Math.min(Be.W*Be.MAX,Math.abs(Be.v)+Be.W*Be.MAX),Be.on=!0,Be.cv-=g*1.2},Hu=function(g){if(Be.on){for(let _=0,x=Math.max(1,Math.ceil(g/.008));_<x;_++){let E=g/x,T=Be.v;Be.v+=(-Be.W*Be.W*Be.a-2*.42*Be.v)*E,Be.a+=Be.v*E,Be.cv+=(-52*Be.ca-1.5*Be.cv-(Be.v-T)/E*.9)*E,Be.ca+=Be.cv*E;let N=.17;if(Math.abs(Be.ca)>N&&(Be.ca=N*Math.sign(Be.ca),Be.cv*=-.35),T*Be.v<0&&Math.abs(Be.a)>.004){let W=Math.abs(Be.a)/Be.MAX;Be.hits++>0&&W>.28&&Jc(.62*W*W+.04)}}Math.abs(Be.a)<6e-4&&Math.abs(Be.v)<.004&&(Be.a=Be.v=Be.ca=Be.cv=0,Be.on=!1),Be.hang&&(Be.hang.rotation.x=Be.a,Be.clap.rotation.x=Be.ca)}},Gu=function(){let g=Us.clientWidth,_=Us.clientHeight;i.setSize(g,_),Vn.aspect=g/_,Vn.updateProjectionMatrix(),t=!0},i=new Lc({antialias:!0});i.setPixelRatio(Math.min(devicePixelRatio,2)),i.shadowMap.enabled=!0,i.shadowMap.autoUpdate=!1;let t=!0,e=()=>{i.shadowMap.needsUpdate=!0,t=!0};i.toneMapping=ma,i.toneMappingExposure=1.06,Us.prepend(i.domElement);let n=new ur;{let g=document.createElement("canvas");g.width=g.height=256;let _=g.getContext("2d"),x=_.createRadialGradient(118,84,10,128,120,200);x.addColorStop(0,"#faf3dc"),x.addColorStop(.5,"#efe6cf"),x.addColorStop(1,"#d8ccb0"),_.fillStyle=x,_.fillRect(0,0,256,256);let E=new io(g);E.colorSpace=gi,n.background=E}n.add(new ua("#9dbdff","#aeb8d6",2.35));for(let[g,_,x,E]of[[7,9,8,1.15],[-8,9,-6,1.35],[8,8,-8,1.5],[-1,15,2,.7]]){let T=new oo("#94b9fa",E);T.position.set(g,_,x),T.castShadow=!0,T.shadow.mapSize.set(1024,1024),Object.assign(T.shadow.camera,{left:-8,right:8,top:9,bottom:-8,near:1,far:34}),T.shadow.bias=-8e-4,T.shadow.normalBias=.05,T.shadow.radius=5,T.target.position.set(0,3.5,0),n.add(T,T.target)}let s=new oo("#ffcf86",5);s.position.set(-9,12,8),s.castShadow=!0,s.shadow.mapSize.set(4096,4096),s.shadow.radius=1.2,Object.assign(s.shadow.camera,{left:-10,right:10,top:11,bottom:-10,near:1,far:44}),s.shadow.bias=-4e-4,s.shadow.normalBias=.03,n.add(s);let r=g=>new Promise(_=>{let x=new Image;x.onload=()=>x.decode?x.decode().then(()=>_(x),()=>_(x)):_(x),x.onerror=()=>_(null),x.src=g||""}),o=(g,_)=>{let x=g?new ui(g):new Xs(new Uint8Array([200,200,200,255]),1,1);return x.colorSpace=gi,x.wrapS=_||Zi,x.generateMipmaps=!0,x.minFilter=as,x.magFilter=hi,x.anisotropy=8,x.needsUpdate=!0,x},a=async g=>{window.progress&&progress(g),await new Promise(_=>setTimeout(_,16))},[l,c,h,f,u]=await Promise.all([r(window.PAINT&&PAINT.sheet),r(window.PAINT&&PAINT.plaster),r(window.GRASS),r(window.DAB),r(window.HERB)]),d=o(l,Jr),y=o(c),A=o(h,Kr);A.flipY=!1,A.anisotropy=8;let p=o(f);p.colorSpace=ji;let m=o(u);m.colorSpace=ji;let S=`varying vec3 vWp; uniform float uG; uniform vec2 uM;uniform vec3 uJ;uniform float uF;uniform float uB; uniform vec4 uE; uniform vec3 uEy;uniform sampler2D uGT;
float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);} float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
vec2 rot(vec2 p,float a){float s=sin(a),c=cos(a);return vec2(c*p.x-s*p.y,s*p.x+c*p.y);}
float h3(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}
float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec2 e=vec2(0.,1.);return mix(mix(mix(h3(i),h3(i+e.yxx),f.x),mix(h3(i+e.xyx),h3(i+e.yyx),f.x),f.y),mix(mix(h3(i+e.xxy),h3(i+e.yxy),f.x),mix(h3(i+e.xyy),h3(i+e.yyy),f.x),f.y),f.z);}
float gnd(vec3 p,vec3 n){return texture2D(uGT,(p.xz+n.xz*.15)/9.+.5).r*8.;}
// bristles : hairs of a nearly dry brush along p.y, breaking up on the tooth of the paper
float bris(vec2 p){float f=1.-smoothstep(.010,.030,fwidth(p.x)+fwidth(p.y));return .5+f*(n2(vec2(p.x*46.,p.y*2.4))*.60+n2(vec2(p.x*98.+3.,p.y*6.))*.24+n2(p*vec2(64.,40.))*.16-.5);}
// separate strokes, each with its own load of paint (0..1), ragged where the brush lifts
float strk(vec2 p,float br){vec2 i=floor(p);float b=.08;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=i+vec2(x,y);float k=h2(g);vec2 d=rot(p-g-vec2(h2(g+3.1),h2(g+7.7)),(k-.5)*.55);float e=length(d*vec2(1.75,1.))+(br-.5)*(.22+1.15*abs(d.y));b=mix(b,h2(g+1.7),smoothstep(.62,.57,e));}return b;}
// cov 0..1 : how much of the wall the strokes take. The edge is always hard
float dry(vec2 p,vec2 s,float cov,float k){float br=bris(p+k),v=.72*strk(p*s+k*7.,br)+.75*(br-.5),t=mix(.92,-.06,clamp(cov,0.,1.)),aa=max(.022,fwidth(v)*.55);return cov<=0.?0.:smoothstep(t-aa,t+aa,v);}
// paint flicked off the brush : round hard drops, many small, few large
float spat(vec2 p,float dens){vec2 i=floor(p);float m=0.,aa=max(.02,(fwidth(p.x)+fwidth(p.y))*.45);for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=i+vec2(x,y);if(h2(g+5.3)>dens)continue;vec2 o=p-g-vec2(h2(g+.7),h2(g+2.9));float R_=.045+.27*pow(h2(g+9.1),3.2);m=max(m,smoothstep(R_+aa,R_-aa,length(o*vec2(1.,.78+.35*h2(g+4.)))));}return m;}
float peel(vec3 p){return n3(p*4.0+3.)*.62+n3(p*10.+9.)*.27+n3(p*25.)*.11;}
float mossy(vec3 p){return n3(p*3.1+17.)*.60+n3(p*10.+5.)*.40;}
float dab(vec2 p){vec2 i=floor(p);float b=.35;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=i+vec2(x,y);float r=h2(g);vec2 d=rot(p-g-vec2(h2(g+3.1),h2(g+7.7)),r*3.+.4)*vec2(1.,2.1);float m=smoothstep(.62,.50,length(d));b=mix(b,h2(g+1.7),m);}return b;}`,I=(g,{a:_=.22,b:x=.16,kind:E=0,mortar:T=0,age:N=0,rock:W=0,leaf:B=0}={})=>(g.onBeforeCompile=H=>{H.uniforms.uG=M,H.uniforms.uM=O,H.uniforms.uJ=$,H.uniforms.uF=D,H.uniforms.uB=v,H.uniforms.uE=R,H.uniforms.uEy=j,H.uniforms.uGT=gt,E===1&&(H.uniforms.uLW={value:A}),H.vertexShader=`varying vec3 vWp;
`+(B?`varying vec3 vLf;
`:"")+(W?`attribute vec3 aW; varying vec3 vW;
`:"")+(E>4?`varying vec3 vLo;
`:"")+H.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
  vec4 wq=vec4(transformed,1.);
  #ifdef USE_INSTANCING
   wq=instanceMatrix*wq;
  #endif
  vWp=(modelMatrix*wq).xyz;`+(E>4?`
 vLo=position;`:"")+(W?`
 vW=aW;`:"")+(B?`
#ifdef USE_INSTANCING
 vLf=vec3(position.xy,fract(dot(instanceMatrix[3].xyz,vec3(7.3,3.1,5.7))));
#else
 vLf=vec3(0.);
#endif`:"")),g.userData.cell&&(H.vertexShader=`attribute vec4 aT; attribute float aK; varying float vK; varying vec2 vU;
`+H.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
 vK=aK; vU=aK>.5&&aK<2.5?uv.yx:uv; vMapUv=aT.xy+(aK>.5&&aK<2.5?uv.yx:uv)*aT.zw;`)),H.fragmentShader=S+(B?`
varying vec3 vLf;
`:"")+(E===1?`
uniform sampler2D uLW;
`:"")+(W?`
varying vec3 vW;
`:"")+(E>4?`
varying vec3 vLo;
`:"")+(g.userData.cell?`
varying float vK; varying vec2 vU;`:"")+`
`+H.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
  {vec3 wn=inverseTransformDirection(normal,viewMatrix),w=abs(wn);vec2 q=w.y>max(w.x,w.z)?vWp.xz:(w.x>w.z?vWp.zy:vWp.xy);vec3 c=diffuseColor.rgb;
  float lo=n2(q*.9+5.);
  ${g.userData.cell?"float ky=floor((vWp.y-uEy.x-.012)/uEy.y),mk=1.-step(length(vWp.xz-uE.xy),uE.z-uE.w*max(ky,0.))*step(uEy.x+.05,vWp.y)*step(vWp.y,uEy.z+.03);":""}
  ${T?`if(uM.x>.5){c=${T===2?"mix(uJ,vec3(.755,.757,.745),step(.6,wn.y))":"vec3(.755,.757,.745)"}+.04*(n2(q*2.2+8.)-.5);c*=c;}`:""}
  ${E===1?"c=texture2D(uLW,vWp.xz/9.4+.5).rgb;c*=mix(.72,1.,smoothstep(.2,.8,wn.y));if(vWp.y<.2){float r=length(vWp.xz);c*=mix(vec3(.50,.55,.66),vec3(1.),smoothstep(uG-.1,uG+.55,r));}":E===2?`float leaf=step(c.r,c.g);float bw=q.x*15.+2.6*n2(q*vec2(2.2,1.3)+4.)+q.y*1.1;float b1=n2(vec2(bw,q.y*1.5)),b2=n2(vec2(bw*2.3+7.,q.y*2.6));float d=mix(b1*.72+b2*.28,dab(q*vec2(6.2,6.2)),leaf);if(leaf<.5){vec2 p=vec2((w.x>w.z?vWp.z:vWp.x)+.10*sin(vWp.y*3.1),vWp.y);float e=dab(p*vec2(9.,4.)),h_=vWp.y-gnd(vWp,wn)-.02; c*=.90+.20*e; c=mix(c,c*vec3(.44,.43,.48),dry(p,vec2(11.,1.7),.46,2.1)*.85); c=mix(c,c*vec3(1.62,1.46,1.18),dry(p,vec2(13.,2.),.34,7.3)*.80);
   float ug=clamp(1.-h_/(.30+.60*n3(vWp*3.+8.)),0.,1.); c=mix(c,vec3(.10,.070,.043),dry(p,vec2(10.,3.),.85*ug*ug,3.7)*.85); c=mix(c,mix(vec3(.14,.19,.05),vec3(.31,.38,.11),step(.5,e)),dry(p,vec2(9.,3.2),.80*ug*smoothstep(.36,.60,n3(vWp*2.6+31.)),9.4)*.92);}else c*=.58+.86*d;c=mix(c,c*vec3(1.20,1.06,.70),leaf*smoothstep(.62,.9,d));`:E===7?`float an=atan(vWp.x,vWp.z),s=an*4.4,y=-vWp.y,wv=.045*sin(3.*an+1.)+.030*sin(7.*an+2.)+.016*sin(13.*an);
  // two blocks have slipped : the layers do not meet across the fault
  float dg=an*57.2958,e1=dg-(14.+y*14.),e2=dg-(57.-y*12.),e3=dg+(118.+y*12.),e4=dg+(70.-y*12.),slip=.115*step(0.,e1)*step(e2,0.)-.10*step(0.,e3)*step(e4,0.),fl=min(min(abs(e1),abs(e2)),min(abs(e3),abs(e4)))/13.;
  vec2 p=vec2(s,y),pb_=vec2(y,s); float d=dab(p*vec2(4.,11.)),e=dab(p*vec2(9.,20.)+4.),br=bris(pb_*vec2(1.,.6)),t=y+wv+slip+(n2(p*vec2(3.,2.)+3.)-.5)*.045+(br-.5)*.028;
  vec3 hum=mix(vec3(.060,.036,.022),vec3(.125,.078,.046),d),lo_=mix(vec3(.215,.125,.062),vec3(.335,.205,.105),d),sa=mix(vec3(.50,.36,.20),vec3(.64,.48,.285),d),cl=mix(vec3(.215,.090,.052),vec3(.33,.150,.085),d),st_=mix(vec3(.165,.155,.145),vec3(.29,.275,.25),d);
  float a_=max(.004,fwidth(t)*.8); c=mix(hum,lo_,smoothstep(.150-a_,.150+a_,t)); c=mix(c,sa,smoothstep(.335-a_,.335+a_,t)); c=mix(c,cl,smoothstep(.430-a_,.430+a_,t)); c=mix(c,lo_*.80,smoothstep(.515-a_,.515+a_,t)*step(t,.545)); c=mix(c,st_,smoothstep(.610-a_,.610+a_,t));
  // a dark line under each bed, a dragged light one on its shoulder
  float ln=0.,lt=0.; ln=max(ln,1.-smoothstep(.0,.016,abs(t-.340)));ln=max(ln,1.-smoothstep(.0,.014,abs(t-.436)));ln=max(ln,1.-smoothstep(.0,.018,abs(t-.618)));ln=max(ln,.7*(1.-smoothstep(.0,.014,abs(t-.157)))); c*=1.-.42*ln*step(.35,e);
  c=mix(c,c*vec3(.60,.62,.70),dry(pb_,vec2(11.,1.6),.30,2.3)*.75); c=mix(c,c*vec3(1.55,1.42,1.18),dry(pb_,vec2(13.,1.9),.26,7.9)*.75);
  // cracks between the blocks of the lowest bed
  float ck=min(abs(fract(s*1.25+.35*sin(y*9.)+floor(t*9.)*.37)-.5),1.); c*=1.-.55*step(.612,t)*(1.-smoothstep(.010,.030,ck));
  // pebbles, paler than the soil, with their own small shadow
  float pz=smoothstep(.17,.20,t)*step(t,.60); vec2 pp=p*vec2(6.5,8.5); c=mix(c,c*.50,spat(pp+vec2(.05,-.09),.30*pz)); c=mix(c,mix(vec3(.27,.24,.20),vec3(.43,.38,.31),step(.5,h2(floor(pp)+3.))),spat(pp,.30*pz)); c=mix(c,c*.62,spat(p*vec2(19.,23.),.34));
  // roots come down out of the turf
  float rc=floor(s*3.1),rr=h2(vec2(rc,7.)),rl=.13+.30*rr,rx=fract(s*3.1)-.5-(h2(vec2(rc,3.))-.5)*.5-.13*sin(y*15.+rr*9.)*smoothstep(.0,.2,y); c=mix(c,vec3(.40,.28,.16)*(.7+.5*e),step(.42,rr)*step(y,rl)*(1.-smoothstep(.75,1.15,abs(rx)/(.075*(1.-.75*y/rl)))));
  c=mix(c,vec3(.035,.022,.016),(1.-smoothstep(.006,.030,fl+(e-.5)*.012))*.92); c*=1.-.50*(1.-smoothstep(.02,.15,y)); c*=1.-.45*smoothstep(.66,.80,y);`:E===8?`vec3 P=vLo;float rd=length(P.xz),tp=step(rd,uB+.24)*step(.5,wn.y),v=P.y*1.3-rd;vec3 Q=mix(vec3(P.x*.55,v,P.z*.55),vec3(P.x*.9,P.z,3.),tp);float gr=n3(vec3(Q.x,Q.y*17.,Q.z)),g2=n3(vec3(Q.x*2.4+4.,Q.y*52.,Q.z*2.4)),bw=n3(vec3(Q.x*.5+7.,Q.y*4.5,Q.z*.5)),d=dab(vec2((Q.x+Q.z)*2.2,Q.y*13.));
  c*=.72+.40*gr+.22*bw; c*=mix(.62,1.,smoothstep(.30,.42,g2)); c=mix(c,c*vec3(1.34,1.22,1.10),smoothstep(.60,.68,gr)*.60); c=mix(c,c*vec3(1.10,.90,.84),smoothstep(.45,.62,bw)*.7); c*=.92+.16*d;
  float sh=smoothstep(.35,.62,wn.y)*(1.-smoothstep(.80,.97,wn.y)); c=mix(c,c*vec3(1.55,1.46,1.40)+vec3(.012,.010,.011),sh*dry(vec2(v*1.6,P.x+P.z),vec2(9.,1.1),.62,3.1)*.60);   // the shoulder catches the light in broad strokes
  c*=1.-.62*(1.-smoothstep(uB-.02,uB+.22,rd))*step(.9,wn.y); c*=mix(vec3(.62,.58,.62),vec3(1.),smoothstep(-.74,-.56,P.y));`:E===5||E===6?`vec3 P=vWp*${E===5?"1.":".92"};float y=${E===5?"vLo.y":"vWp.y"},d=dab(q*vec2(9.,6.)),e=dab(rot(q,.8)*17.+5.),up=max(wn.y,0.),hi=.32;
  float al=${E===5?"atan(vLo.z,vLo.x)*.27":"(w.x>w.z?P.z:P.x)"};vec2 pp=vec2(y,al); c*=.90+.26*d+.10*(e-.5); float hu=step(.5,d);c*=mix(${E===5?"vec3(1.10,.86,.74),vec3(.98,1.12,1.16)":"vec3(.86,1.06,.92),vec3(1.06,1.00,1.10)"},hu*.85+.08);
  // chalky bloom where water dries on the wall of the pot
  float ch=n3(P*vec3(4.,3.,4.)+13.); c=mix(c,${E===5?"vec3(.70,.55,.42)":"vec3(.36,.50,.45)"}*(.88+.24*d),dry(pp,vec2(15.,5.),(smoothstep(.38,.62,ch)*.52)*(1.-step(hi,y)),3.3)*.85);
  // chips along the rim and the corners
  float cp_=n3(P*19.+7.)*.65+n3(P*43.)*.35+.10*smoothstep(hi+.05,hi+.10,y),cw=max(.012,fwidth(cp_)*.8); c=mix(c,${E===5?"vec3(.74,.36,.19)":"vec3(.33,.21,.12)"}*(.8+.4*e),smoothstep(.79-cw,.79+cw,cp_)*.85);
  c*=1.-.28*smoothstep(hi-.075,hi-.005,y)*(1.-smoothstep(hi-.005,hi+.01,y));
  // soil washed over the rim, running down in tongues that thin out
  float tg=n3(vec3(P.x*8.,P.y*1.3,P.z*8.)+21.)*.78+n3(P*vec3(26.,6.,26.))*.22, dn=clamp((hi+.12-y)/(hi+.12),0.,1.), dr=tg-.34*dn+.06*up, dw=max(.014,fwidth(dr)*.8);
  vec3 mud=mix(vec3(.135,.085,.048),vec3(.27,.18,.105),clamp(.15+.7*d+.4*(e-.5),0.,1.)); c=mix(c,mud,smoothstep(.560-dw,.560+dw,dr)*.84); c=mix(c,mud*1.5,dry(pp.yx,vec2(15.,6.),.55*smoothstep(.38,.56,dr),5.5)*.80);
  // mud splashed up from the ground : solid at the foot, a ragged edge, then loose spots
  float sp=n3(P*8.+31.)*.55+n3(P*21.+3.)*.45, ed=y-(.030+.30*(sp-.36)), ew=max(.010,fwidth(ed)*.8); c=mix(c,mix(mud,c,.16),(1.-smoothstep(-ew,ew,ed))*.94);
  float dn_=1.-smoothstep(.05,.36,y); c=mix(c,mud,spat(pp*21.,.46*dn_)*.92); c=mix(c,mud,spat(pp*44.+3.,.42*dn_+.06)*.88);
  // a little green at the damp foot
  c=mix(c,mix(vec3(.13,.19,.05),vec3(.32,.39,.12),step(.5,e)),dry(pp.yx,vec2(16.,8.),.75*smoothstep(.40,.62,n3(P*5.+51.))*(1.-smoothstep(.02,.20,y)),9.1)*.9);
  c*=1.-.22*(1.-smoothstep(.0,.05,y));`:E===4?`vec3 P=vWp;float y=P.y-uF,d=dab(q*vec2(5.,3.2)),e=dab(rot(q,.6)*11.+3.),up=max(wn.y,0.),t=n2(q*2.1+7.),px=max(.010,fwidth(P.y)*1.2);
  c*=.86+.18*d+.08*(e-.5); float br_=bris(vec2(q.x,q.y)); c=mix(c,c*vec3(.80,.84,.89),dry(q,vec2(7.,4.),smoothstep(.44,.70,t)*.62,2.7)*.75); c=mix(c,c*vec3(1.05,.95,.74),dry(q,vec2(8.,4.5),smoothstep(.54,.28,t)*.60,6.1)*.80);
  float foot=smoothstep(.34,-.02,y), lip=smoothstep(.50,.56,y)*smoothstep(.70,.60,y);
  // rain marks running down from the caps
  float dr=n3(vec3(P.x*17.,P.y*1.6,P.z*17.));c=mix(c,vec3(.45,.38,.26)*(.85+.3*d),dry(q,vec2(12.,2.6),smoothstep(.52,.74,dr)*(1.-up)*.62*smoothstep(-.05,.35,y),4.4)*.62); c=mix(c,vec3(.33,.25,.15),spat(q*24.,(.10+.50*foot)*smoothstep(.40,.62,n3(P*2.9+3.))+.03)*.85);
  // the white coat has flaked : bare stone, a dark line under the upper edge, a pale lip on the lower
  float bias=.085*foot+.055*lip+.035*up, f=peel(P)+bias, pw=max(.008,fwidth(f)*.8), th=.655, pe=smoothstep(th-pw,th+pw,f), ab=smoothstep(th-pw,th+pw,peel(P+vec3(-.006,px*1.3,.006))+bias), be=smoothstep(th-pw,th+pw,peel(P-vec3(-.006,px*1.2,.006))+bias);
  vec3 st=mix(vec3(.40,.345,.255),vec3(.58,.51,.385),clamp(.15+.75*d+.35*(e-.5),0.,1.)); st=mix(st,st*vec3(.82,.92,1.10),smoothstep(.4,.7,t));
  c=mix(c,c*vec3(1.16,1.13,1.06),(1.-pe)*be*.9); c=mix(c,st,pe); c*=1.-.40*pe*(1.-ab);
  // hair cracks, only near the flakes
  float cr=abs(n3(P*5.2+31.)-.5);c*=1.-.42*(1.-pe)*smoothstep(.016,.004,cr)*smoothstep(th-.16,th-.05,f);
  // moss painted where water stands : on top of the rail and caps, over the lip, and up from the foot
  float mb=.30*up+.20*foot*foot+.10*lip-.02, m=mossy(P)+mb, mw=max(.010,fwidth(m)*.8), mk=smoothstep(.80-mw,.80+mw,m), ma=smoothstep(.80-mw,.80+mw,mossy(P+vec3(0.,px*1.6,0.))+mb);
  c*=1.-.34*(1.-mk)*ma; vec3 mc=mix(vec3(.115,.175,.045),vec3(.40,.47,.13),clamp(.10+.62*dab(q*13.)+.30*up+.25*(m-.80)*3.,0.,1.)); c=mix(c,mc,mk*.94);
  c*=mix(vec3(.80,.80,.88),vec3(1.),smoothstep(-.55,.10,wn.y));`:E===3?"float t=n3(vec3(vWp.x*1.7,vWp.y*26.,vWp.z*1.7)),b=n3(vWp*vec3(1.4,2.,1.4)+6.);c*=mix(.76,1.18,smoothstep(.25,.75,t));c*=mix(vec3(1.12,.95,.80),vec3(.92,1.03,1.12),smoothstep(.3,.7,b));":`float st=mix(n2(rot(q,.5)*vec2(2.4,12.)),n2(rot(q,-1.)*vec2(2.6,10.)),smoothstep(.42,.58,n2(q*1.5+9.)));st=mix(st,floor(st*4.+.5)/4.,.6);c*=1.+(st-.5)*${_.toFixed(2)}+(lo-.5)*${x.toFixed(2)};c*=mix(vec3(1.03,1.,.94),vec3(.95,.99,1.07),lo);`}
  ${g.userData.tread?"if(wn.y>.5){vec2 p=rot(q,.35);float wetp=n3(vWp*1.9+23.),e=dab(q*vec2(8.,5.));c=mix(c,mix(vec3(.165,.225,.055),vec3(.30,.375,.095),step(.5,e)),dry(p,vec2(6.,2.6),smoothstep(.50,.72,wetp)*.55*mk,5.7)*(c.r>c.g*1.7?.80:.88));c=mix(c,vec3(.21,.27,.07),spat(q*15.,.14*smoothstep(.45,.65,wetp))*.85*mk);}":""}
  ${g.userData.cell?`if(vK<1.5&&!(${g.userData.tread?"true":"false"}&&wn.y>.5)){float up=smoothstep(.25,.95,wn.y),mm=n2(q*1.25+3.)*.62+n2(q*5.5+1.)*.38,wet=smoothstep(1.3,-.1,vWp.y),k=smoothstep(.55,.72,mm+.13*up+.17*wet-.06)*(.30+.62*up)*(vK>.5?.45:1.);float g=dab(q*9.);if(c.r>c.g*1.7)k=smoothstep(.30,.44,k)*.95;k*=mk;c=mix(c,mix(vec3(.23,.29,.07),vec3(.50,.56,.15),clamp(.25+.7*g*(.55+.45*up),0.,1.)),k*.82);}
  else{float al=vU.x,n=n2(q*1.3+4.),st=n2(vec2(al*3.+vWp.x+vWp.z,vU.y*7.+vWp.y*.0));float g=smoothstep(.0,.95,al+.45*(n-.5));c*=mix(vec3(.82,.75,.80),vec3(1.12,1.10,1.02),g);c*=mix(vec3(1.10,.95,.80),vec3(.93,1.03,1.10),smoothstep(.30,.72,n2(q*.9+11.)));c=mix(c,c*vec3(1.30,1.24,1.08),smoothstep(.56,.74,st)*.55);
  float L=dot(c,vec3(.3,.55,.15));c=mix(c,vec3(1.22,1.08,.86)*L*1.12,max(wn.y,0.)*.42*smoothstep(.30,.65,n));}`:""}
  ${B===1?`{vec2 p=vLf.xy*vec2(1.5,1.)+vLf.z*vec2(9.,4.);float br=bris(p),lw=n2(p*vec2(13.,6.)+3.),k=(br-.5)*.95+(lw-.5)*.75,aa=max(.03,fwidth(k)*.6),tp=clamp(vLf.y/.40,0.,1.),far=smoothstep(.020,.045,fwidth(vWp.x)+fwidth(vWp.y));
   float dk=smoothstep(-aa,aa,k+.20-.95*tp),lt=smoothstep(-aa,aa,-k-.62+.95*tp); dk=mix(dk,.25,far); lt=mix(lt,.22,far);
   c=mix(c,c*vec3(.56,.70,.76),dk*.80); c=mix(c,c*vec3(1.26,1.20,.96)+vec3(.012,.012,.0),lt*.80);}`:""}
  ${B===2?"{vec2 p=rot(q,.7);float k=(bris(p*1.2)-.5)*.95+(n2(p*9.+vLf.z*7.)-.5)*.8,aa=max(.03,fwidth(k)*.6),far=smoothstep(.020,.045,fwidth(vWp.x)+fwidth(vWp.y));c=mix(c,c*vec3(.70,.78,.84),mix(smoothstep(-aa,aa,k-.17),.2,far)*.75); c=mix(c,c*vec3(1.20,1.15,.98),mix(smoothstep(-aa,aa,-k-.17),.2,far)*.75);}":""}
  ${W?`{vec2 p=rot(q,.45);float br=bris(p),S=strk(p*vec2(5.5,2.6),br),e=dab(q*vec2(6.,4.)),k=(S-.5)*.34+(br-.5)*.55,aa=max(.02,fwidth(k)*.55);
   c*=.96+.10*step(.5,e);
   c=mix(c,vec3(.44,.275,.125)*(.88+.24*e),smoothstep(-aa,aa,vW.y+k-.50)*.80);
   c*=1.-.30*smoothstep(aa,-aa,vW.z+k*.55-.34); c=mix(c,c*vec3(1.22,1.18,1.08),smoothstep(-aa,aa,vW.z*.45+max(wn.y,0.)*.40+k*.9-.72)*.8);
   c=mix(c,mix(vec3(.165,.22,.060),vec3(.34,.41,.12),step(.48,e)),smoothstep(-aa,aa,vW.x+k*1.1-.46)*.92);
   c=mix(c,vec3(.30,.37,.11),spat(q*11.,.30*smoothstep(.10,.40,vW.x))*.9); c=mix(c,vec3(.20,.14,.09),spat(q*17.+4.,.34*smoothstep(.50,.68,n3(vWp*1.7+5.)))*.7);}`:""}
  ${N?`{vec3 c0=c,A=vWp;float h_=A.y-gnd(A,wn)-${N>1?".24":"0."};vec2 p=vec2(w.x>w.z?A.z:A.x,A.y);float n1=n3(vec3(A.x*2.6,A.y*.5,A.z*2.6)+40.),gn=n3(A*vec3(2.6,1.4,2.6)+77.),e=dab(p*vec2(8.,5.)),u1=clamp(1.-h_/(.75+1.35*n1),0.,1.),u2=clamp(1.-h_/(.38+.95*n1),0.,1.),u3=clamp(1.-h_/(.25+1.0*gn),0.,1.),cl=smoothstep(.46,.66,n3(A*2.3+61.));
   c=mix(c,vec3(.60,.455,.275)*(.92+.16*e),dry(p,vec2(7.,2.2),.98*pow(u1,1.05),1.3)*.80);          // thin ochre, dragged upward
   c=mix(c,vec3(.335,.235,.140)*(.84+.32*e),dry(p,vec2(8.5,2.7),1.02*pow(u2,1.05),4.1)*.90);          // earth
   c=mix(c,mix(vec3(.175,.235,.070),vec3(.36,.43,.135),step(.5,e)),dry(p,vec2(9.5,3.6),smoothstep(.36,.60,gn)*.92*pow(u3,1.15),8.7)*.94);   // green
   float dn=clamp(1.-h_/1.55,0.,1.); c=mix(c,vec3(.29,.20,.115),spat(p*11.,.46*dn*dn*cl)*.92); c=mix(c,vec3(.29,.20,.115),spat(p*26.+5.,.62*dn*(.10+cl))*.88); c=mix(c,vec3(.25,.32,.095),spat(p*16.+11.,.40*dn*dn*cl)*.92);
   // what is left of the dirt is dragged sideways too, so that no upright hairs cross the strokes
   vec2 sw=vec2(A.y,${N>1?"dot(A.xz,normalize(vec2(wn.z,-wn.x)+1e-4))+floor(atan(wn.z,-wn.x)*1.3+.5)*1.7":"p.x"}); float br_=bris(sw+1.7),ft=smoothstep(-.03,.03,h_+.06-.13*n1+(br_-.5)*.16),k_=u1*.85+(br_-.5)*.55+(strk(sw*vec2(7.,1.5)+3.,br_)-.5)*.35,ak=max(.03,fwidth(k_)*.6);
   vec3 sm=mix(c0,mix(vec3(.50,.40,.27),vec3(.40,.35,.21),step(.55,gn)),smoothstep(.42-ak,.42+ak,k_)*.62); c=mix(c,sm,ft);
   float s1=dry(sw,vec2(6.,1.15),mix(.46,.68,ft),2.6),s2=dry(sw+vec2(.07,.4),vec2(8.5,1.6),mix(.16,.46,ft),9.8),tn=h2(floor(sw*vec2(6.,1.15)+5.));
   vec3 wh=max(c0,vec3(.70,.66,.57)); c=mix(c,wh*(.93+.06*tn),s1*.95); c=mix(c,wh*1.02,s2*.92); c=mix(c,c0,max(smoothstep(1.32,1.55,c0.r/max(c0.g,.001)),1.-smoothstep(.36,.50,c0.g)));   // bare brick stays bare
  }`:""}
  ${g.userData.cell?`if(vK>1.5){vec3 A=vWp;if(length(A.xz-vec2(-.35,-.40))<1.42){float h_=A.y-gnd(A,wn);if(h_<1.5){vec2 p=vec2(w.x>w.z?A.z:A.x,A.y);float n1=n3(A*vec3(3.,.8,3.)+15.),e=dab(p*vec2(10.,6.));
   c=mix(c,vec3(.085,.050,.030),dry(p,vec2(11.,2.6),.80*pow(clamp(1.-h_/(.40+.70*n1),0.,1.),1.2),2.2)*.80); c=mix(c,mix(vec3(.12,.165,.045),vec3(.29,.35,.11),step(.5,e)),dry(p,vec2(12.,3.6),.85*pow(clamp(1.-h_/(.22+.60*n1),0.,1.),1.2),6.4)*.92);
   float dn=clamp(1.-h_/1.1,0.,1.);c=mix(c,vec3(.075,.045,.027),spat(p*20.,.40*dn*smoothstep(.45,.65,n3(A*3.1+9.)))*.8);}}}`:""}
  c*=mix(vec3(.76,.86,1.04),vec3(1.),smoothstep(-1.,.25,wn.y)); c=mix(c,c*vec3(1.13,1.05,.86),max(wn.y,0.)*.6);
  c*=mix(vec3(.91,.94,1.0),vec3(1.04,1.03,1.02),smoothstep(-.4,4.2,vWp.y));
  diffuseColor.rgb=c;}`)},g.customProgramCacheKey=()=>"p"+_+"_"+x+"_"+E+"_"+T+"_"+N+"_"+W+"_"+B+(g.userData.tread?"t":"")+(g.userData.cell?1:0),g),M={value:3.2},O={value:new Ot(0,4.4)},D={value:2.2},v={value:4.55},R={value:new On(0,0,0,0)},j={value:new X(2.2,.3,4.4)},V={value:1},Q=128,it=new Uint8Array(Q*Q*4),gt={value:(()=>{let g=new Xs(it,Q,Q);return g.magFilter=g.minFilter=hi,g})()},$={value:new X(.482,.494,.48)},ht={stone:g=>{let _=g%8;return[_%4*.25,1-(Math.floor(_/4)+1)*.125,.25,.125]},slate:g=>[g%8*.125,1-.375,.125,.125],wood:g=>[0,1-(.375+.0625*(g%4+1)),1,.0625]},vt="stone",ut=0,Dt=(g,_,x=0)=>{let E=vt,T=ut;vt=g,ut=x,_(),vt=E,ut=T},dt=g=>{let _=pe;g(),pe=_},Ct=(()=>{let g=document.createElement("canvas");g.width=1024,g.height=512;let _=g.getContext("2d"),x=_.createLinearGradient(0,0,0,512);for(let[B,H]of[[0,"#fff6dc"],[.24,"#d8caa4"],[.4,"#8f8062"],[.45,"#2c2318"],[.58,"#17130e"],[.64,"#4a3b22"],[.8,"#74603a"],[1,"#2e2415"]])x.addColorStop(B,H);_.fillStyle=x,_.fillRect(0,0,1024,512);let E=(B,H,q,L,F,k)=>{_.save(),_.translate(B*1024,H*512),_.scale(q,L);let U=_.createRadialGradient(0,0,0,0,0,1);U.addColorStop(0,F),U.addColorStop(.55,F),U.addColorStop(1,"rgba(255,240,200,0)"),_.globalAlpha=k,_.fillStyle=U,_.fillRect(-1,-1,2,2),_.restore()};for(let B of[-1,0,1]){E(.36+B,.3,70,130,"#ffffff",1),E(.36+B,.52,34,120,"#fff1c8",.9),E(.8+B,.34,90,60,"#cfe3ee",.9),E(.1+B,.36,30,110,"#fff3d4",.7);for(let H=0;H<9;H++)E(H/9+.03+B,.47,30+H%3*14,18+H%4*9,"#1d1810",.7)}let T=new io(g);T.mapping=fo,T.colorSpace=gi;let N=new go(i),W=N.fromEquirectangular(T).texture;return T.dispose(),W})(),ve=new Gn({color:"#cdbca4",roughness:.92}),Fe=new Gn({color:"#b9a68c",roughness:.95}),St=new Gn({color:"#2f5d57",roughness:.9}),he=(g,_)=>{let x=new di(g,_);return x.castShadow=x.receiveShadow=!0,n.add(x),x},Ee=new la({color:"#7aa2e0",opacity:.4});Ee.onBeforeCompile=g=>{g.uniforms.uFK=V,g.vertexShader=`varying vec2 vFl;
`+g.vertexShader.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
 vFl=(modelMatrix*vec4(position,1.)).xz;`),g.fragmentShader=`varying vec2 vFl; uniform float uFK;
`+g.fragmentShader.replace("opacity * ( 1.0 - getShadowMask() )","max(opacity*(1.-getShadow(directionalShadowMap[4],directionalLightShadows[4].shadowMapSize,directionalLightShadows[4].shadowIntensity,directionalLightShadows[4].shadowBias,directionalLightShadows[4].shadowRadius,vDirectionalShadowCoord[4])),.34*pow(1.-smoothstep(4.2,6.6,length(vFl)*uFK),1.8))")};let Le=he(new Jo(60,48),Ee);Le.rotation.x=-Math.PI/2,Le.position.y=-.55,Le.castShadow=!1;let le=he(new gs(1,1,.55,96),Fe);le.position.y=-.275;let Se=(g,_)=>I(new Gn({color:g,roughness:.92,flatShading:!1}),_),Pn=Se("#c9b08c",{mortar:2}),ke=Se("#b7b58f",{mortar:2}),Ke=Se("#a9b6ae",{mortar:1}),an=Se("#ecdfc2"),Pt=Se("#231f28"),Qt=Se("#6b4630",{a:.34}),ie=I(new Gn({map:y,roughness:.92}),{a:.06,age:1}),ye=Se("#ecdfc2",{age:2}),te=Se("#6f4430",{a:.36,kind:3}),$e=I(new Gn({vertexColors:!0,roughness:.92}),{a:.2,kind:3}),De=Se("#3f7f78"),mn=I(new Gn({color:"#b9975a",roughness:.23,metalness:1,envMap:Ct,envMapIntensity:1.15}),{a:.3,b:.55}),un=Se("#9aab5c",{kind:1}),Mn=I(new Gn({color:"#8f876a",roughness:.95,flatShading:!0}),{a:.3}),tt=[1,2,3,4].map(()=>{let g=new ei;return n.add(g),g}),Bn=4,ot=Math.PI/180,Ft=(g,_)=>[g*Math.sin(_*ot),g*Math.cos(_*ot)],yt=g=>g<=Re.hw?Re.r0+(Re.rw-Re.r0)*g/Re.hw:Re.rw+(Re.rt-Re.rw)*(g-Re.hw)/Math.max(.1,Re.h-Re.hw),zt=(g,_,x,E)=>{if(Et)return;let T=new di(_,x);return T.castShadow=T.receiveShadow=!0,E&&E(T),(g.isObject3D?g:tt[g-1]).add(T),T},z=(g,_)=>{let x=new pr(g.map(E=>new Ot(...E)),_);return Qi(x,.75)},b=(g,_=48)=>Qi(new pr(g.map(x=>new Ot(...x)),_),.35),at=(g,_,x)=>new Ys(g,_,x),$t={r:[[.62,.045],[.34,.045]],p:.13,h:.8},oe=(g,_,x)=>{g=g.toNonIndexed();let E=g.attributes.uv,T=new Float32Array(E.count*3);for(let N=0;N<E.count;N+=3){let W=(E.getX(N)+E.getX(N+1)+E.getX(N+2))/3,B=Math.min(_-1,Math.floor(W*_)),H=Ms("fence",...x(B));for(let q=0;q<3;q++){let L=E.getX(N+q)*_-B,F=.8+.24*Math.pow(Math.sin(Math.PI*Math.max(0,Math.min(1,L))),.6);T.set([H.r*F,H.g*F*(.97+.03*F),H.b*F],(N+q)*3)}}return g.setAttribute("color",new Zn(T,3)),g},wt=(g,_,x,E,T,N)=>dt(()=>Dt("wood",()=>Ei("fence",()=>{let W=J(_,x,E)-.5;w(g,[0,-.02,0],[W*.03,N.h-.02+W*.06,0],N.p*1.14,N.p*1.1,ce([_,x,E],[0,T*ot+W*.2]))}))),jt=new ei;for(let[g,_]of[[new Zo(.42,.95,6,20),.9],[new oa(.5,24,16),2.17]]){let x=he(g,St);x.position.y=_,jt.add(x)}n.add(jt),jt.visible=!1;let K=0,Et=!1,Mt=[],ee=I(new Gn({color:"#efe7d2",roughness:.94}),{a:.16,b:.1,kind:4}),Pe=new Map,tn=new Gn({map:d,roughness:.88,flatShading:!0});tn.color.setRGB(1.62,1.6,1.55),tn.userData.cell=1,I(tn,{a:.05,b:.14});let Ht,pe=7,xe=!0,C=(g=0,_=1)=>{pe=pe+1831565813|0;let x=Math.imul(pe^pe>>>15,1|pe);return x=x+Math.imul(x^x>>>7,61|x)^x,g+(_-g)*(((x^x>>>14)>>>0)/4294967296)},Oe=g=>g[Math.floor(C(0,g.length))],Vi=(g,_)=>Math.max(_,Math.round(g/_)*_),Aa=new zi,xo=new Jn,vo=["#b4b7a8","#cdc09c","#a9b08c","#a5aaa0","#dacfac"],Ra=["#a8553c","#b8694c","#93493a"],hs=["#1d6a63","#28857a","#36a088","#4bb39a","#256f78","#6cc4ae"],yo=["#6b4027","#7a4a2c","#8a5633"],Wi=(g=.17)=>C()<g*.62?Oe(Ra):Oe(vo),Sr=[.44,.6,.78],br={low:["#6f452a","#744a2d","#6b4028","#784d30"],lowbeam:["#75482b","#6e4228","#7b4d2f"],lowbrace:["#83522f","#7a4b2c","#8a5934"],sunpost:["#a3743a","#96683a","#ac7d40","#9c6f34"],sunbeam:["#ab7a3c","#9b6c36","#b58645","#a27238"],post:["#6e4a38","#83583a","#8d5f3c","#74503f"],beam:["#9a5731","#87482d","#a86b38","#8e5834"],brace:["#a9713a","#94602f","#b5813f","#8a5a38"],honey:["#b98842","#a4713a","#c4964e","#96683c"],fence:["#9a7850","#84664a","#a98a5c","#7a5a40","#8f6a44","#94805f"],board:["#a87242","#7a4e36","#bd8c54","#93603f","#a07a55"],bench:["#b98a4e","#a06a3c","#c49a62","#ab7c4a"],leg:["#75492f","#825638"],frame:["#7d3f2a","#8c4a2e","#74402f"],lat:["#b98d55","#a67844"]},Fs=null,Ei=(g,_)=>{let x=Fs;Fs=g,_(),Fs=x},Ms=(g,_,x,E)=>{let T=br[g];return new Me(T[Math.floor(J(_*11.3+1,x*7.7+2,E*9.1+3)*T.length)%T.length]).offsetHSL((J(E*5+1,_*9,x*3)-.5)*.016,(J(x*9,E*4+2,_*7)-.5)*.08,(J(_*3+5,E*8,x*6)-.5)*.05)},Er={"#a9793f":"honey","#8a5633":"board","#8a5a30":"sunbeam","#7a5030":"lowbrace","#7a4a2c":"board","#9a6a40":"lat","#8f5f3a":"bench","#a06d44":"bench","#7a4e2e":"leg"},Mo={},Ca=g=>Mo[g]||(Mo[g]=(()=>{let _=new Gn({map:d,roughness:.88,flatShading:!0});return _.color.set(g),_.color.r*=1.62,_.color.g*=1.6,_.color.b*=1.55,_.userData.cell=1,I(_,{a:.05,b:.14})})()),wi=g=>((g+180)%360+360)%360-180,w=(g,_,x,E,T,N,W)=>{let B=new X(..._),H=new X(...x),q=H.clone().sub(B),L=q.length(),F=B.clone().add(H).multiplyScalar(.5),k=new Ne().compose(F,new Jn().setFromUnitVectors(new X(0,1,0),q.normalize()),new X(1,1,1));N&&k.premultiply(N);let U=W||Oe(yo),Y=Math.abs(q.y);Ei(Fs||(W?Er[W]:Math.max(E,T)<.13||Y>.25&&Y<.93?"brace":Y>.8?"post":"beam"),()=>bi(g,E,L,T,[0,0,0],[0,0,0],U,k))},J=(g,_,x)=>{let E=Math.sin(g*127.1+_*311.7+x*74.7)*43758.5453;return E-Math.floor(E)},_t=g=>g*g*(3-2*g),et=(g,_,x)=>{let E=Math.floor(g),T=Math.floor(_),N=Math.floor(x),W=_t(g-E),B=_t(_-T),H=_t(x-N),q=(F,k,U)=>F+(k-F)*U,L=(F,k,U)=>J(E+F,T+k,N+U);return q(q(q(L(0,0,0),L(1,0,0),W),q(L(0,1,0),L(1,1,0),W),B),q(q(L(0,0,1),L(1,0,1),W),q(L(0,1,1),L(1,1,1),W),B),H)*2-1},Yt=()=>-9,me=()=>0,ne=(g,_,x)=>{g*=1.18,_*=1.18*1.25,x*=1.18,g+=.35*et(g*1.3,_*1.3,x*1.3+2),_+=.3*et(g*1.2+7,_*1.4,x*1.2);let T=Math.floor(g),N=Math.floor(_),W=Math.floor(x),B=9,H=9,q=0,L=0;for(let F=-1;F<2;F++)for(let k=-1;k<2;k++)for(let U=-1;U<2;U++){let Y=T+F,P=N+k,G=W+U,Z=Y+J(Y,P,G)-g,nt=P+J(P+3,G,Y)-_,rt=G+J(G,Y+5,P)-x,lt=Math.hypot(Z,nt,rt);lt<B?(H=B,B=lt,q=J(Y+2,P+8,G+4),L=-nt):lt<H&&(H=lt)}return[B,H-B,q,L]},ae=(g,_,x)=>{let E=Math.max(0,Math.min(1,(x-g)/(_-g)));return E*E*(3-2*E)},we=[[14,-1],[24,-.5],[33,.45],[45,1.25],[57,1.65],[70,1.5],[81,1.05],[92,1.35],[104,2.1],[117,3.3],[130,3.9],[143,3.2],[155,2],[168,1.45],[180,1.9],[192,3.1],[206,4.1],[219,3.9],[231,2.9],[243,2.7],[254,3.4],[268,3.6],[279,2.4],[290,1.5],[300,-1]],be=new Gn({map:d,vertexColors:!0,roughness:.88,flatShading:!0});be.color.setRGB(1.62,1.6,1.55),be.userData.cell=1,be.userData.tread=1,I(be,{a:.05,b:.14});let sn={},Sn=[],Ce=I(new Gn({vertexColors:!0,roughness:.9,flatShading:!0,side:_i}),{a:.26,b:.22}),yn=(g,_,x,E=6)=>new gs(_,g,x,E).translate(0,x/2,0),zn={leaf:xi(.36,.16,.018,.07),blade:xi(.44,.12,.018,.05),petal:xi(.108,.112,.016,.012,5,1.5),cup:xi(.25,.2,.03,-.1,5,.85),bead:new _s(1,1),stem:yn(.016,.013,1,5)},us,ce=(g,_,x=1)=>new Ne().compose(new X(...g),new Jn().setFromEuler(new zi(_[0],_[1],_[2]||0,"YXZ")),Array.isArray(x)?new X(...x):new X(x,x,x)),Ss={leaf:1,blade:1,ivy:1,weed:1,grass:1},_n=!1,$n=!1,Ze=(g,_,x,E)=>{if(_n||g===1&&(_==="grass"||_==="weed"||_==="blade"&&$n)){C();return}let T=g+"|"+_;us.has(T)||us.set(T,{l:g,k:_,m:[],c:[]});let N=us.get(T);N.m.push(x);let W=new Me(E).offsetHSL(0,0,C(-.02,.02));if(Ss[_]){let B=x.elements,H=et(B[12]*1.4+3,B[13]*1.4,B[14]*1.4+9)*.9+(J(B[12]*9,B[13]*7,B[14]*8)-.5)*1.1;W.offsetHSL(Math.max(-.045,Math.min(.105,H*(H>0?.1:.05))),H>0?.02:.04,H>0?-.012:.018)}N.c.push(W)},Fn=["#6f8a35","#87a043","#5d7a35"],wn=(g,_,x)=>{for(let E=0;E<g;E++)x(360*E/g+_,E)},oi=(g,_,x,E,T,N,W=0,B)=>wn(E,W,H=>Ze(g,x,_.clone().multiply(ce([0,0,0],[0,H*ot])).multiply(ce([0,0,.05*T],[-N*ot,0],T)),B||Fn[E%3])),Ar=(g,_,x,E)=>{wn(5,0,T=>Ze(g,"petal",_.clone().multiply(ce([0,0,0],[0,T*ot])).multiply(ce([0,0,.018],[-.1,0])),x)),Ze(g,"bead",_.clone().multiply(ce([0,.016,0],[0,0],[.036,.022,.036])),E)},Oc=(g,_,x)=>{let E=_.clone().multiply(ce([0,0,0],[0,0],x));Ze(g,"stem",E.clone().multiply(ce([0,0,0],[0,0],[1,.78,1])),"#6f8a35");for(let T=0;T<8;T++){let N=.082*(1-T/9.5),W=.041*(1-T/14),B=.27+T*.066;wn(T<6?7:5,T*26,H=>{let[q,L]=Ft(N,H);Ze(g,"bead",E.clone().multiply(ce([q,B,L],[0,H*ot],[W,W*.95,W*1.12])),T<2?"#8e79bd":T<6?"#9f8ccb":"#b7a8d8")})}Ze(g,"bead",E.clone().multiply(ce([0,.8,0],[0,0],[.022,.034,.022])),"#c2b6de")},bu=(g,_,x,E)=>{let T=_.clone().multiply(ce([0,0,0],[0,0],x));Ze(g,"stem",T.clone().multiply(ce([0,0,0],[0,0],[1.2,E,1.2])),"#6f8a35");for(let[N,W]of[[0,0],[60,.012]])wn(3,N,B=>Ze(g,"cup",T.clone().multiply(ce([0,E-.01,0],[0,B*ot])).multiply(ce([0,0,.03+W],[-84*ot,0])),W?"#c23f31":"#a9322b"));Ze(g,"bead",T.clone().multiply(ce([0,E+.03,0],[0,0],[.05,.06,.05])),"#8b2a26")},ip=Se("#c06a42",{kind:5}),Pa=Se("#4f3a2a"),Bc=Se("#2f6f69",{kind:6}),sp=[[0,0],[.195,0],[.21,.015],[.275,.315],[.31,.315],[.325,.33],[.325,.415],[.31,.43],[.275,.43],[.265,.37],[0,.37]],rp=(g,_,x,E,T,N,W)=>dt(()=>{pe=Math.floor(J(_*3,E*5,x)*9e6);let B=C(0,360);for(let H=0;H<9;H++){let q=(H<6?B+C(-48,48):C(0,360))*ot,L=1+C(.06,.62)*(H<6?1:.7),F=Math.sin(q)*T*L,k=Math.cos(q)*N*L,U=Math.cos(W*ot),Y=Math.sin(W*ot),P=C(.012,.03);Ze(g,"crumb",new Ne().compose(new X(_+F*U+k*Y,x+(g>1?.004:.012),E-F*Y+k*U),new Jn().setFromAxisAngle(new X(0,1,0),C(0,6)),new X(P*1.25,P*.62,P)),Oe(["#4a3424","#5c422d","#3d2b1e"]))}}),op={beech:["#3f5520","#758c33","#b3bd52"],cedar:["#29452f","#4c6e3e","#869b50"],willow:["#4a611f","#82962f","#bcc757"]},Hc={},dv=g=>Uint8Array.from(atob(g),_=>_.charCodeAt(0)).buffer,lp={beech:.24,cedar:.05,willow:.1},Ia=(g,_)=>{let x=[],E=[],T=(B,...H)=>{for(let q of H)x.push(q.x,q.y,q.z),E.push(...B)},N=(B,H,q)=>new X(B,H,q);for(let[B,H,q,L,F,k,U,Y,P,G]of g){let Z=new Ne().makeTranslation(B,H,q).multiply(new Ne().makeRotationZ(-L*ot)).multiply(new Ne().makeRotationX(F*ot)).multiply(new Ne().makeRotationY((G||0)*ot)),nt=4,rt=It=>Math.sin(Math.PI*Math.pow(It,P))*U/2,lt=(It,Nt)=>N(Nt*rt(It),It*k,-k*.22*It*It-(Nt?0:U*.16)*Math.sin(Math.PI*It)).applyMatrix4(Z);for(let It=0;It<nt;It++){let Nt=It/nt,kt=(It+1)/nt;for(let Vt of[-1,1]){let _e=[.94,.97,1].map(Je=>Je*Y*(Vt>0?1.07:.93)*(.86+.18*(Nt+kt)/2));It<nt-1&&T(_e,lt(Nt,0),lt(kt,0),lt(kt,Vt)),It>0&&It<nt&&T(_e,lt(Nt,0),lt(kt,Vt),lt(Nt,Vt)),nt-1}}}if(_){let[B,H]=_;for(let q of[0,120,240]){let L=F=>N(Math.sin(F*ot)*B,0,Math.cos(F*ot)*B-.01);T([.62,.5,.4],L(q),L(q+120),N(0,H,-.02))}}let W=new gn;return W.setAttribute("position",new Te(x,3)),W.setAttribute("color",new Te(E,3)),W.computeVertexNormals(),W},fv={beech:[Ia([[0,.02,-.02,-78,8,.27,.17,.8,.72],[0,.02,-.02,74,6,.26,.165,.86,.72],[0,.07,0,-34,-4,.3,.185,.96,.72],[0,.08,.01,30,-8,.29,.18,1.04,.72],[0,.05,.035,-2,14,.25,.165,1.14,.72]]),Ia([[0,.02,-.02,-62,4,.28,.175,.84,.72],[0,.02,-.02,86,10,.25,.16,.78,.72],[0,.07,0,-12,-6,.31,.19,1,.72],[0,.06,.03,46,12,.27,.175,1.12,.72]])],cedar:[Ia([[0,.02,0,-64,2,.21,.085,.8,.8],[0,.03,0,62,2,.21,.085,.86,.8],[0,.12,0,-48,0,.2,.082,.94,.8],[0,.13,0,46,0,.2,.082,1,.8],[0,.22,0,-32,0,.18,.078,1.04,.8],[0,.23,0,30,0,.18,.078,1.1,.8],[0,.28,.005,0,0,.18,.08,1.16,.8]],[.016,.34])],willow:[Ia([[0,.04,0,-46,8,.23,.075,.82,.8],[0,.1,0,42,4,.24,.078,.9,.8],[0,.2,0,-38,6,.24,.076,.98,.8],[0,.28,0,36,2,.23,.074,1.04,.8],[0,.38,0,-32,4,.22,.072,1.08,.8],[0,.45,0,26,2,.2,.068,1.12,.8],[0,.5,0,-4,0,.19,.066,1.14,.8]],[.013,.56])]},La=I(new Gn({vertexColors:!0,roughness:.85,side:_i}),{a:.1,b:.1,leaf:1});{let g=La.onBeforeCompile,_=La.customProgramCacheKey;La.customProgramCacheKey=()=>_()+"leaf",La.onBeforeCompile=x=>{g(x),x.vertexShader=`attribute vec3 aN;
`+x.vertexShader.replace("#include <defaultnormal_vertex>",`#include <defaultnormal_vertex>
 {vec3 fn=normalize(mat3(instanceMatrix)*normal); fn*=dot(fn,aN)<0.?-1.:1.; transformedNormal=normalMatrix*normalize(fn*.62+aN*.55);}`),x.fragmentShader=x.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
 normal=normalize(vNormal);`)}}let pv={beech:{n:330,h:.36,gap:.105,s:[.86,1.18],pal:["#446b3b","#698a42","#8ea34c"],warm:"#97a246",cool:"#3f8466",odd:["#c4b04a"]},cedar:{n:440,h:.44,gap:.09,s:[.8,1.15],pal:["#33684f","#58885a","#8aa65a"],warm:"#8fa244",cool:"#2f7a80",odd:["#a3a650"]},willow:{n:500,h:.66,gap:.066,s:[.78,1.12],pal:["#5c7d40","#889b49","#adb75c"],warm:"#b9b554",cool:"#5a9c6e",odd:["#d8cc70"]}},mv={},Rr=I(new Gn({roughness:.95,alphaMap:p,alphaTest:.5}),{a:0,b:.05}),kc=new Ks({depthPacking:Ac,alphaMap:p,alphaTest:.5});Rr.shadowSide=_i;{let g=`attribute vec3 aN; attribute vec3 aD; attribute vec4 aS; varying vec3 vBn;
`,_=`#include <begin_vertex>
  {vec3 cr=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]),cu=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]);vec2 g=vec2(dot(aD,cr),dot(aD,cu));float gl=length(g);g=gl>.04?g/gl:vec2(0.,1.);
   vec2 o=vec2(position.x*aS.x,(position.y+aS.z)*aS.y*mix(.62,1.,gl)),k=vec2(g.y*o.x+g.x*o.y,g.y*o.y-g.x*o.x);transformed=cr*k.x+cu*k.y;}`,x=`
 vAlphaMapUv=vec2((uv.x+mod(aS.w,4.))*.25,1.-(floor(aS.w/4.)+1.-uv.y)*.5);`,E=Rr.onBeforeCompile,T=Rr.customProgramCacheKey;Rr.customProgramCacheKey=()=>T()+"bunch",Rr.onBeforeCompile=N=>{E(N),N.vertexShader=g+N.vertexShader.replace("#include <uv_vertex>","#include <uv_vertex>"+x).replace("#include <defaultnormal_vertex>",`#include <defaultnormal_vertex>
 transformedNormal=normalMatrix*aN; vBn=aN;`).replace("#include <begin_vertex>",_).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
#if defined(USE_SHADOWMAP)
 worldPosition=vec4(instanceMatrix[3].xyz+aN*.30+vec3(-.12,.16,.10),1.);
#endif`),N.fragmentShader=`varying vec3 vBn;
`+N.fragmentShader.replace("#include <alphamap_fragment>","vec3 dabT=texture2D(alphaMap,vAlphaMapUv).rgb; diffuseColor.a*=dabT.g;").replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
  {vec3 c=diffuseColor.rgb;float t=(dabT.r-.5)*2.,far=smoothstep(.030,.075,fwidth(vWp.x)+fwidth(vWp.y));t*=mix(1.,.7,far);c*=t<0.?mix(vec3(1.),vec3(.34,.50,.60),-t*1.15):mix(vec3(1.),vec3(1.62,1.50,1.02),t*1.10);
   c=mix(c,vec3(.62,.36,.16)*(.7+.6*dabT.r),dabT.b*step(.5,dabT.b)*step(.80,fract(vWp.x*1.7+vWp.y*2.3+vWp.z*1.1))*.55);diffuseColor.rgb=c;}`)},kc.onBeforeCompile=N=>{N.vertexShader=g+N.vertexShader.replace("#include <uv_vertex>","#include <uv_vertex>"+x).replace("#include <begin_vertex>",_)},kc.customProgramCacheKey=()=>"bunchdepth"}let wu=new Js(1,1),gv={beech:{sh:"#234f4b",lo:"#3c6a48",mi:"#6f9047",hi:"#a6b355"},cedar:{sh:"#1d474a",lo:"#2c5a4b",mi:"#487247",hi:"#738f4f"},willow:{sh:"#33594a",lo:"#557a48",mi:"#86994c",hi:"#b9bb60"}},_v={},cp=g=>window.TREES[g].crown,hp=(g,_,x)=>dt(()=>{let E=cp(_),T=E.p.length/3,N=wu.clone(),W=new Ds(N,Rr,T),B=new Float32Array(T*3),H=new Float32Array(T*3),q=new Float32Array(E.s),L=new X,F=new Ne,k=new Me,U=x.scale.x;x.updateMatrix();for(let Y=0;Y<T;Y++)L.fromArray(E.p,Y*3).applyMatrix4(x.matrix),W.setMatrixAt(Y,F.makeTranslation(L.x,L.y,L.z)),L.fromArray(E.n,Y*3).applyQuaternion(x.quaternion).toArray(B,Y*3),L.fromArray(E.d,Y*3).applyQuaternion(x.quaternion).toArray(H,Y*3),q[Y*4]*=U,q[Y*4+1]*=U,W.setColorAt(Y,k.fromArray(E.c,Y*3));return N.setAttribute("aN",new Pi(B,3)),N.setAttribute("aD",new Pi(H,3)),N.setAttribute("aS",new Pi(q,4)),W.customDepthMaterial=kc,W.castShadow=W.receiveShadow=!0,W.frustumCulled=!1,W.name=_,tt[g-1].add(W),x}),Tu=I(new Gn({vertexColors:!0,roughness:.92}),{kind:2}),Gc=(g,_,x,E,T,N,W)=>{let B;return zt(g,ap(_),Tu,H=>{H.position.set(x,E,T),H.scale.setScalar(N),H.rotation.y=W*ot,H.name=_,B=H,H.geometry.setDrawRange(window.TREES[_].leaf*3,1/0)}),hp(g,_,B),B},Cr=I(new Gn({roughness:.95,alphaMap:m,alphaTest:.5}),{a:0,b:.05}),Wc=new Ks({depthPacking:Ac,alphaMap:m,alphaTest:.5});Cr.shadowSide=_i;{let g=`attribute vec3 aN; attribute vec4 aS; varying float vHy; varying vec2 vHb; varying vec2 vCe;
`,_=`#include <begin_vertex>
  {vec3 cr=normalize(vec3(viewMatrix[0][0],0.,viewMatrix[2][0])),cu=normalize(mix(vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]),vec3(0.,1.,0.),.62));
   transformed=cr*(position.x*aS.x+aS.z*(position.y+.5)*aS.y)+cu*(position.y+.5)*aS.y;}`,x=`
 vCe=uv; {float fl=aS.w<0.?1.:0.,ce=abs(aS.w)-1.;vAlphaMapUv=vec2((mix(uv.x,1.-uv.x,fl)*.985+.0075+mod(ce,4.))*.25,.5-(floor(ce/4.)+1.-uv.y*.99-.005)/6.);}`,E=Cr.onBeforeCompile,T=Cr.customProgramCacheKey;Cr.customProgramCacheKey=()=>T()+"herb",Cr.onBeforeCompile=N=>{E(N),N.uniforms.uLw2={value:A},N.vertexShader=g+N.vertexShader.replace("#include <uv_vertex>","#include <uv_vertex>"+x).replace("#include <defaultnormal_vertex>",`#include <defaultnormal_vertex>
 transformedNormal=normalMatrix*aN;`).replace("#include <begin_vertex>",_+`
 vHy=(position.y+.5)*aS.y; vHb=instanceMatrix[3].xz+transformed.xz*.8;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
#if defined(USE_SHADOWMAP)
 worldPosition=vec4(instanceMatrix[3].xyz+vec3(0.,aS.y*mix(.45,.85,position.y+.5),0.)+aN*.10,1.);
#endif`),N.fragmentShader=`uniform sampler2D uLw2; varying float vHy; varying vec2 vHb; varying vec2 vCe;
`+N.fragmentShader.replace("#include <alphamap_fragment>",`vec2 ce_w=max(vec2(.004),.5*fwidth(vCe));float ce_k=step(vCe.y,1.-ce_w.y)*step(ce_w.x,vCe.x)*step(vCe.x,1.-ce_w.x); float hbA=ce_k*texture2D(alphaMap,vAlphaMapUv).g,far=smoothstep(.006,.022,fwidth(vHb.x)+fwidth(vHb.y)+fwidth(vHy)); diffuseColor.a*=hbA*mix(1.,1.35,far);
   {vec3 k=pow(texture2D(alphaMap,vAlphaMapUv+vec2(0.,.5)).rgb,vec3(2.2)); k*=diffuseColor.rgb; vec3 g=textureLod(uLw2,vHb/9.4+.5,3.).rgb; g=mix(g,vec3(g.g*.80,g.g,g.g*.42),.85*smoothstep(.92,1.04,g.r/max(g.g,.001))); float nb=n2(vec2((vHb.x+vHb.y)*38.,(vHb.x-vHb.y)*9.)),up_=smoothstep(.0,.105,vHy-.055*nb); diffuseColor.a*=step(.030*nb,vHy); diffuseColor.rgb=mix(g*1.02,k*mix(vec3(.70,.80,.80),vec3(1.),smoothstep(.04,.20,vHy)),up_);}`)},Wc.onBeforeCompile=N=>{N.fragmentShader=`varying vec2 vCe;
`+N.fragmentShader.replace("#include <alphamap_fragment>",`#include <alphamap_fragment>
 {vec2 ce_w=max(vec2(.004),.5*fwidth(vCe));float ce_k=step(vCe.y,1.-ce_w.y)*step(ce_w.x,vCe.x)*step(vCe.x,1.-ce_w.x);diffuseColor.a*=ce_k;}`),N.vertexShader=g+N.vertexShader.replace("#include <uv_vertex>","#include <uv_vertex>"+x).replace("#include <begin_vertex>",_+`
 {float ce_=abs(aS.w)-1.;if(ce_<1.5||abs(ce_-3.)<.5)transformed*=0.;}`)},Wc.customProgramCacheKey=()=>"herbdepth"}let up=Se("#7a5a3c",{kind:7}),dp=I(new Gn({color:"#4b2b22",roughness:.55}),{kind:8}),So=.78,bo=.72,rr=g=>{let _=g*ot;return-.15+.05*Math.sin(3*_+1)+.04*Math.sin(5*_+2.2)+.028*Math.sin(11*_+.5)+.016*Math.sin(23*_)},_p=[[-.8,.22,4,.46],[-.5,.22,5,.56],[-.18,.3,4,.6],[.08,.42,5,.56],[.3,.34,4,.5],[.2,.6,10,.32],[.26,.6,6,.34],[.44,.15,8,.68],[.64,.17,8,.62],[.6,.42,6,.38],[.88,.2,4,.66],[1.18,.26,4,.56],[1,.5,11,.4],[1.42,.22,11,.54],[1.34,.48,10,.32],[1.62,.36,5,.56],[1.84,.34,4,.5],[1.7,.58,11,.36],[1.99,.24,5,.46],[2.2,.16,6,.36],[2.42,.14,10,.3],[-.44,.46,6,.32]],xp=I(new Gn({color:"#fff",roughness:.85}),{a:.16,b:.12,leaf:2});for(let g=0;g<2;g++)zn["pad"+g]=(()=>{let _=new _s(1,1),x=_.attributes.position,E=[];for(let N=0;N<x.count;N+=3){let W=[0,1,2].map(B=>[x.getX(N+B),x.getY(N+B),x.getZ(N+B)]);if(!(W[0][1]+W[1][1]+W[2][1]<-.6))for(let[B,H,q]of W){let L=1+.2*et(B*1.6+g*7,H*1.6,q*1.6+3);E.push(B*L,H*L,q*L)}}let T=new gn;return T.setAttribute("position",new Te(E,3)),T.computeVertexNormals(),T})();zn.rock=(()=>{let g=new _s(1,1),_=g.attributes.position;for(let x=0;x<_.count;x++){let E=[_.getX(x),_.getY(x),_.getZ(x)],T=1+.22*et(E[0]*1.7+3,E[1]*1.7,E[2]*1.7+8);_.setXYZ(x,...E.map(N=>N*T))}return g.computeVertexNormals(),g})(),zn.lf=xi(.13,.075,.008,.015,2,1),zn.pet=xi(.122,.1,.014,.016,4,1.7),zn.vine=yn(.017,.014,1,4),zn.ivy=(()=>{let g=[[0,.012],[.075,.055],[.128,.03],[.098,-.04],[.172,-.095],[.08,-.14],[0,-.275]],_=[...g,...g.slice(1,-1).reverse().map(([B,H])=>[-B,H])],x=[],E=[0,-.085,.04],T=[0,-.085,-.014],N=_.length;for(let B=0;B<N;B++){let H=[..._[B],0],q=[..._[(B+1)%N],0];x.push(...E,...q,...H,...T,...H,...q)}let W=new gn;return W.setAttribute("position",new Te(x,3)),W.computeVertexNormals(),W})();let yp=["#566f3a","#66803f","#758f4a","#4b6235"],Mp=["#93a955","#a2b562"];Object.assign(zn,(()=>{let g={};for(let x=0;x<3;x++){let E=new _s(1,1),T=E.attributes.position;for(let N=0;N<T.count;N++){let W=T.getX(N),B=T.getY(N),H=T.getZ(N),q=1+.26*et(W*1.9+x*9,B*1.9,H*1.9);T.setXYZ(N,W*q,B*q,H*q)}E.computeVertexNormals(),g["moss"+x]=E}let _=new _s(1,0);return g.crumb=_,g})(),{grass:xi(.34,.042,.012,-.1,4,.6),weed:xi(.22,.085,.012,-.05,4,1.2)});let bp=["#77853f","#87934a","#697739","#8f9850"],Ru=["#7d9440","#91a64c","#6a8138"],wp=new Me("#a57f5a"),Tp=Se("#56643a",{a:.3,b:.55}),Da=I(new Gn({vertexColors:!0,roughness:.95}),{a:.24,b:.1,rock:1}),xv=I(new Gn({vertexColors:!0,roughness:.95,flatShading:!0}),{a:.42,b:.3}),Ua=!0,Cu=["#d98b3a","#6b3d22"],Pu=["#a08fcb","#e0b64a"],Iu=["#efe8d6","#e0b64a"],Xc=(g,_)=>Ft(_,g),Vn=new Ti(28,1,.8,160),pi=new Fc(Vn,i.domElement);pi.enableDamping=!0,pi.enablePan=!1,pi.minDistance=8,pi.maxDistance=60,pi.maxPolarAngle=1.56;let bs=null,Du=(g,_,x)=>new X(g,_,x),Cp={all:[.1034,.509,.8546],side:[0,.03,1],back:[.35,.5,-1],top:[0,1,.02]};pi.addEventListener("start",()=>{bs=null,document.body.classList.add("touched")}),pi.maxDistance=60,Us.addEventListener("keydown",g=>{if((g.key==="Enter"||g.key===" ")&&!g.repeat){g.preventDefault(),Kc();return}let _={ArrowLeft:[-.14,0],ArrowRight:[.14,0],ArrowUp:[0,-.08],ArrowDown:[0,.08]}[g.key];if(!_)return;g.preventDefault(),bs=null;let x=new tr().setFromVector3(Vn.position.clone().sub(pi.target));x.theta+=_[0],x.phi=Math.min(pi.maxPolarAngle,Math.max(.05,x.phi+_[1])),Vn.position.setFromSpherical(x).add(pi.target),t=!0,document.body.classList.add("touched")});let mi={stale:!0,list:[],scene:new ur,calm:matchMedia("(prefers-reduced-motion:reduce)").matches};{let g=[[0,.05],[.08,.21,.19,.31,.265,.265],[.315,.225,.31,.11,.26,.035],[.19,-.015,.09,-.02,0,-.02]],_=[[0,.03],[.1,.04,.225,.045,.25,-.045],[.268,-.15,.2,-.222,.125,-.215],[.065,-.205,.02,-.14,0,-.05]],x=(W,B)=>{let H=new Zs;H.moveTo(...W[0]);for(let F of W.slice(1))H.bezierCurveTo(...F);let q=new ra(H,7),L=q.attributes.position;for(let F=0;F<L.count;F++){let k=L.getX(F),U=L.getY(F);L.setXYZ(F,k,B+.1*k*k,U)}return q},E=x(g,.006),T=x(_,0),N=[["#93a7cf","#8296c1"],["#edca55","#dfb945"],["#efe8d2","#e2d9be"]];for(let[W,B,H,q]of[[1,"f",3,.54],[0,"f",11,.45],[0,"f",23,.46],[2,"f",37,.52]]){let L=new ei,F=new ei,k=new ei,U=()=>N[W].map(G=>{let Z=new no({color:G,side:_i});return Z.userData.c=Z.color.clone(),Z}),Y=U(),P=U();[E,T].forEach((G,Z)=>{F.add(new di(G,Y[Z])),k.add(new di(G,P[Z]))}),k.scale.x=-1,L.add(F,k),L.scale.setScalar(q),mi.scene.add(L),mi.list.push({g:L,R:F,L:k,m:Y,lm:P,kind:B,sd:H})}}let Fa=(g,_,x)=>{let E=g.sd,T=Math.sin;if(g.kind==="o"){let W=E===5?1:-1,B=(E===5?-40:150)*ot+W*(_*.125+.35*T(_*.19+E)),H=6.05+.38*T(_*.41+E)+.12*T(_*1.7+E);return x.set(H*Math.sin(B),Re.f1+3.1+1.55*T(_*.23+E*2)+.42*T(_*.83+E)+.1*T(_*3.3+E),H*Math.cos(B))}if(g.kind==="h"){let W=(70+13*T(_*.31+1)+5*T(_*.9))*ot,B=Re.rt+.95+.3*T(_*.47+2);return x.set(B*Math.sin(W),Re.f1+1.55+.95*T(_*.37)+.28*T(_*1.1+3)+.07*T(_*3.7),B*Math.cos(W))}let N=g.amp;return x.set(g.home.x+N*(.55*T(_*.61+E)+.17*T(_*1.63+E*3)),g.home.y+N*(.3*T(_*.79+E*2)+.09*T(_*3.1+E)),g.home.z+N*(.55*Math.cos(_*.53+E*1.7)+.17*T(_*1.41+E)))},qc=(g,_,x)=>(x=Math.max(0,Math.min(1,(x-g)/(_-g))),x*x*(3-2*x)),Oa=new X,Uu=new X,Es=new X,Nn={ok:!1,q:null},Ip=new Ks({side:_i}),Ou=()=>{i.autoClear=!1,i.render(mi.scene,Vn),i.autoClear=!0},Yc=g=>{Fu(g),i.render(n,Vn),Ou(),Nn.ok=!1},Bu=g=>{Fu(g),Nn.ok||Lp(),i.render(Nn.s,Nn.c),Dp(),Ou()},Be={hang:null,clap:null,size:1,a:0,v:0,ca:0,cv:0,hits:0,last:0,on:!1,MAX:.15},Dp=()=>{let g=n.background;n.background=null,Vn.layers.set(1),i.autoClear=!1,i.render(n,Vn),i.autoClear=!0,Vn.layers.enable(0),n.background=g},Eo=null,Xi=null,Os=44100,Ir=null,zu=0;Be.W=2*Math.PI/1.3;let ku=(g,_)=>{if(!Be.hang||Bn<4)return!1;let x=Us.getBoundingClientRect(),E=new X(0,-.11-Be.size*.45,0).applyMatrix4(Be.hang.matrixWorld),T=Vn.position.distanceTo(E);E.project(Vn);let N=Be.size*.68/(T*Math.tan(Vn.fov*ot/2))*x.height/2;return Math.hypot(g-x.left-(E.x+1)/2*x.width,_-x.top-(1-E.y)/2*x.height)<Math.max(24,N+8)};{let g=i.domElement,_=null;g.addEventListener("pointerdown",x=>{_=x.isPrimary?[x.clientX,x.clientY]:null}),g.addEventListener("click",x=>{_&&Math.hypot(x.clientX-_[0],x.clientY-_[1])<9&&ku(x.clientX,x.clientY)&&Kc()}),g.addEventListener("pointermove",x=>{x.pointerType==="mouse"&&!x.buttons&&(Us.style.cursor=ku(x.clientX,x.clientY)?"pointer":"")})}new ResizeObserver(Gu).observe(Us),await a(.9),Gu(),Lu(),Nu("all",!0),await a(.95),window.hold||await Promise.race([i.compileAsync(n,Vn).catch(()=>{}),new Promise(g=>setTimeout(g,6e3))]),await a(.97),pi.update(),Yc(0),t=!1,await a(1),ep.textContent="",document.body.classList.add("ready"),window.ready=1,window.go=Nu,window.S=Re,window.cam=Vn,window.UJ=$,window.view=(g,_)=>{bs=null,Vn.position.set(...g),pi.target.set(..._),pi.maxPolarAngle=3,pi.update()},window.stat=()=>{let g=0,_=0;return n.traverse(x=>{x.isInstancedMesh?(g+=x.count,_+=x.count*x.geometry.attributes.position.count/3):x.isMesh&&(_+=(x.geometry.index?x.geometry.index.count:x.geometry.attributes.position.count)/3)}),{copies:g,kinds:Pe.size,tris:Math.round(_),calls:i.info.render.calls}},window.build=Lu,window.all=()=>{let g=[];return n.traverse(_=>{_.isMesh&&_!==Le&&!_.geometry.attributes.color&&g.push(_.geometry)}),g};let Vu=()=>(bs&&(pi.target.lerp(bs[0],.12),Vn.position.lerp(bs[1],.12),Vn.position.distanceTo(bs[1])<.02&&(bs=null),t=!0),pi.update());window.frame=(g=0,_)=>{Vu(),(_?Bu:Yc)(g),t=!1},window.FLY=mi,window.BELL=Be,window.toll=Kc,window.cast=Zc,window.swing=Hu,Vn.layers.enable(1),n.traverse(g=>{g.isLight&&g.layers.enable(1)}),window.BELL_FILE=fetch("bell.m4a").then(g=>{if(!g.ok)throw 0;return g.arrayBuffer()}),window.BELL_FILE.catch(()=>{window.BELL_FILE=null}),(window.requestIdleCallback||(g=>setTimeout(g,900)))(()=>{window.BELL_FILE||Zc()}),window.fhit=(g,_,x,E)=>{let T=mi.list[g],N=[],W=new lo,B=new X,H=new X;n.traverse(L=>{L.isMesh&&L.name!=="meadow"&&L.name!=="plants"&&!L.customDepthMaterial&&L.visible&&L!==Le&&L!==le&&N.push(L)}),n.updateMatrixWorld(!0);let q=[];Fa(T,_,B);for(let L=_+E;L<x;L+=E){Fa(T,L,H);let F=H.clone().sub(B),k=F.length();W.set(B,F.normalize()),W.far=k,W.intersectObjects(N,!1).length&&q.push([+L.toFixed(1),...H.toArray().map(U=>+U.toFixed(2))]),B.copy(H)}return q};let Ba=-99,Up=performance.now(),Wu=0;(function g(_=0){if(!window.hold){let x=Math.min(.05,(_-Wu)/1e3);Wu=_;let E=Be.on;Hu(x);let T=Vu()||t,N=(performance.now()-Up)/1e3;T?(Yc(mi.calm?0:N),t=!1,Ba=_):(E||!mi.calm&&_-Ba>30||!Nn.ok&&mi.calm&&_-Ba>200)&&(Bu(mi.calm?0:N),Ba=_)}window.hold||requestAnimationFrame(g)})()}catch(i){ep.textContent="\u3053\u306E\u7AEF\u672B\u3067\u306F\u7ACB\u4F53\u3092\u8868\u793A\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002",console.error(i)}
